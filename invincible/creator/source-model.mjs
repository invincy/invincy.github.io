// Private Creator Studio sources. Only native JSON and references go into the archive.
const enc = new TextEncoder();
export async function sha(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('');
}
export async function compress(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
export async function restore(bytes, part) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const reader = stream.getReader(), blocks = [];
  let size = 0;
  for (;;) {
    const {value,done} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 1024*1024) {await reader.cancel();throw Error('Chapter exceeds the native size limit.');}
    blocks.push(value);
  }
  const content = new Uint8Array(await new Blob(blocks).arrayBuffer());
  if (size !== part.size || await sha(content) !== part.sha256) throw Error('Saved chapter does not match its source.');
  return content;
}
export async function parseSource(source,validate) {
  const {title,projectId,masterSha256,chapters,media} = source;
  if (source.format !== 'invincible-creator-source-v1' || !/^[a-z0-9_-]{1,128}$/i.test(projectId||'') ||
      !/^[a-f0-9]{64}$/.test(masterSha256||'') || typeof title !== 'string' || !title.trim() || title.length>160 ||
      !Array.isArray(chapters) || !chapters.length || chapters.length>50 ||
      !Array.isArray(media) || media.length>2500) throw Error('Choose a valid Studio source index.');
  const names = new Map(), refs = new Set(), parts = [], data = [];
  for (const item of media) {
    if (!/^cloud-[a-f0-9]{64}$/.test(item.id) || names.has(item.id) ||
        typeof item.name!=='string' || !item.name.trim() || item.name.length>200 || /[\\/\x00-\x1f]/.test(item.name))
      throw Error('Invalid or repeated media identity in the source index.');
    names.set(item.id,item.name);
  }
  for (const [i,raw] of chapters.entries()) {
    if (typeof raw !== 'string' || /(?:file:\/\/|GoogleAccessId=|X-Goog-Signature=|[?&]token=)/i.test(raw))
      throw Error('Use portable native chapter JSON without private download links.');
    const bytes = enc.encode(raw);
    if (bytes.length>1024*1024) throw Error('Chapter '+(i+1)+' exceeds the native size limit.');
    const m = validate(JSON.parse(raw));
    if (!m.scenes.length) throw Error('Empty chapter '+(i+1));
    for(const id of raw.match(/cloud-[0-9a-f]{64}/g)||[])refs.add(id);
    const zipped = await compress(bytes);
    if (zipped.length>880000) throw Error('Split large chapters before saving.');
    parts.push({name:'Chapter-'+String(i+1).padStart(2,'0')+'.native.json',sha256:await sha(bytes),size:bytes.length,sceneCount:m.scenes.length});
    data.push(zipped);
  }
  for(const id of refs) if(!names.has(id))throw Error('A native chapter refers to an unlisted original.');
  if(data.reduce((n,d)=>n+d.length,0)>7500000)throw Error('Use smaller sets of chapters.');
  const ids = [...names.keys()].sort();
  const versionId = await sha(enc.encode(JSON.stringify([projectId,masterSha256,parts.map(p=>p.sha256),ids])));
  return {names,data,meta:{title,projectId,versionId,masterSha256,parts,mediaCount:ids.length,mediaIds:ids}};
}
export async function importOriginals({files,client,names,existing,inspect,check,progress}) {
  const known = new Set(existing.map(x=>x.id)), active = new Map();
  const result={added:0,reused:0,failed:[]};
  let next=0, done=0;
  async function one(file) {
    check();
    if (file.size>100*1024*1024) throw Error('File exceeds 100 MB.');
    const info = await inspect(file);
    if (names && !names.has(info.id)) throw Error('Outside the selected source index.');
    if (known.has(info.id)) {result.reused++;return;}
    if (active.has(info.id)) {await active.get(info.id);result.reused++;return;}
    if (names) info.name=names.get(info.id);
    const task = (async()=>{
      let last;
      for(let i=0;i<3;i++) {
        check();
        try {
          const saved=await client.upload(file,info);
          if (saved.id!==info.id)throw Error('Library returned a different original.');
          known.add(info.id);
          result.added++;
          return;
        } catch(e) {
          last=e;
          if (i<2)await new Promise(resolve=>setTimeout(resolve,1200*(i+1)));
        }
      }
      throw last;
    })();
    active.set(info.id,task);
    await task;
  }
  async function worker(){
    while(next<files.length) {
      const file=files[next++];
      try {await one(file);}
      catch(e){result.failed.push(file.name+' · '+String(e.message).replace(/https?:\/\/\S+/g,'[link]').slice(0,185));}
      progress(++done,result);
    }
  }
  await Promise.all(Array.from({length:3},worker));
  return result;
}
