import {auth,db,observeAuth} from '../shared/firebase-client.js';
import * as firestore from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const {Bytes,collection,doc,getDocFromServer,getDocsFromServer,runTransaction,serverTimestamp}=firestore;
import {createMediaClient,inspectMedia} from './media-library.js?v=2026112201';
import {validateManifest} from './video-studio/model.js?v=2026122601';
import {parseSource,restore,importOriginals} from './source-model.mjs';

const el=id=>document.getElementById(id);
const node=(tag,value)=>{const n=document.createElement(tag);n.textContent=value;return n;};
const say=msg=>{el('status').textContent=msg;};
let uid,client,versions,index,media=[],missing=[],busy=false;
function check(){if(!uid||auth.currentUser?.uid!==uid)throw Error('Account changed. Reopen the source library.');}
function enable() {
  for(const id of ['pack','files','upload','save','search','refresh','atlas','saveAtlas'])el(id).disabled=busy||!uid;
  el('saveAtlas').disabled ||= !el('atlas').files.length;
  el('upload').disabled ||= !el('files').files.length;
  el('save').disabled ||= !index||missing.length>0;
}
function summary() {
  const known=new Set(media.map(a=>a.id));
  missing=index?index.meta.mediaIds.filter(k=>!known.has(k)):[];
  el('detail').textContent=index?[index.meta.title,index.meta.parts.length+' chapters',
    index.meta.parts.reduce((sum,p)=>sum+p.sceneCount,0)+' scenes',
    (index.names.size-missing.length)+' of '+index.names.size+' originals verified',
    missing.length+' missing'].join(' · '):'';
  el('count').textContent=media.length+' originals';
}
function download(blob,name) {
  const a=node('a','');a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function action(label,fn){
  const btn=node('button',label);btn.type='button';btn.onclick=()=>run(fn);return btn;
}
function search(){
  const words=el('search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list=el('matches');list.replaceChildren();
  const hits=media.filter(a=>words.every(w=>[a.name,a.credit,a.id,a.kind,index?.names.get(a.id)].join(' ').toLowerCase().includes(w)));
  for(const a of hits.slice(0,30)){
    const row=node('li','');
    row.append(node('strong',a.name),node('span',a.kind+' · '+(a.width?a.width+' × '+a.height:((a.duration||0).toFixed(1)+' s'))),
      action('Download',async()=>{const blob=await client.file(a.id);check();download(blob,a.name);say('Downloaded '+a.name);}));
    list.append(row);
  }
  el('count').textContent=hits.length+' of '+media.length+' originals'+(hits.length>30?' · showing 30':'');
  if(!hits.length)list.append(node('li','No matching originals.'));
}
async function chapter(ref,part,i) {
  const saved=await getDocFromServer(doc(ref,'chapters',String(i+1)));check();
  if(!saved.exists())throw Error('Chapter '+(i+1)+' is unavailable.');
  return restore(saved.data().data.toUint8Array(),part);
}
async function verify(ref,meta) {
  const saved=await getDocFromServer(ref);check();
  const copy=saved.data();
  if(!copy||copy.versionId!==meta.versionId||copy.projectId!==meta.projectId||
    copy.masterSha256!==meta.masterSha256||copy.parts.length!==meta.parts.length||
    !copy.parts.every((p,i)=>p.sha256===meta.parts[i].sha256)||
    JSON.stringify(copy.mediaIds)!==JSON.stringify(meta.mediaIds))throw Error('Source metadata verification failed.');
  const available=new Set(media.map(a=>a.id));
  if(meta.mediaIds.some(k=>!available.has(k)))throw Error('One or more source media files are missing.');
  for(const [i,p] of meta.parts.entries())await chapter(ref,p,i);
  say('Verified from cloud · '+meta.parts.length+' chapters · '+meta.mediaIds.length+' originals · '+meta.versionId);
}
async function showVersions() {
  const saved=await getDocsFromServer(versions);check();
  const list=el('versions');list.replaceChildren();
  for(const snapshot of saved.docs.sort((a,b)=>b.data().createdAt?.seconds-a.data().createdAt?.seconds)){
    const v=snapshot.data(),li=node('li','');
    li.append(node('strong',v.title),node('p',v.parts.length+' chapters · '+v.mediaCount+' originals · '+v.versionId.slice(0,12)));
    li.append(action('Verify source',()=>verify(snapshot.ref,v)));
    for(const [i,p] of v.parts.entries())li.append(action('Chapter '+(i+1),async()=>{
      const bytes=await chapter(snapshot.ref,p,i);
      download(new Blob([bytes],{type:'application/json'}),p.name);say('Downloaded verified source · '+p.name);
    }));
    list.append(li);
  }
  if(!saved.size)list.append(node('li','No saved versions yet.'));
}
async function refresh() {
  const list=await client.list();check();media=list;summary();search();
}
async function run(fn){
  if(busy)return;
  busy=true;enable();el('failures').textContent='';
  try {check();await fn();}
  catch(e){say('Could not complete this step.');el('failures').textContent=String(e.message).replace(/https?:\/\/\S+/g,'[link]').slice(0,420);}
  finally{busy=false;enable();}
}
async function load(){
  say('Checking private originals and saved versions…');await refresh();await showVersions();
  say('Private library ready · '+media.length+' originals');
}
el('refresh').onclick=()=>run(load);
const atlasStatus=msg=>{el('atlas-status').textContent=msg;};
el('atlas').onchange=()=>{
  enable();
  atlasStatus(el('atlas').files.length?'Ready to validate and save.':'Choose an atlas file to begin.');
};
el('saveAtlas').onclick=()=>run(async()=>{
  try{
    const file=el('atlas').files[0];
    if(!file||file.size>64*1024*1024)throw Error('Choose an atlas JSON file up to 64 MiB.');
    say('Checking private atlas…');atlasStatus('Reading the atlas file…');
    const {saveAtlas}=await import('./atlas-upload.mjs');
    const pack=JSON.parse(await file.text());
    const result=await saveAtlas({pack,firestore,db,uid,check,progress:atlasStatus});
    const message='Verified atlas · '+result.tiles+' positions · '+result.unique+' unique tiles · '+result.added+' uploaded · '+result.reused+' reused';
    atlasStatus(message+'. Reload any open Studio tabs.');say(message);el('atlas').value='';
  }catch(error){
    atlasStatus('Atlas verification stopped. '+String(error.message).replace(/https?:\/\/\S+/g,'[link]').slice(0,240));
    throw error;
  }
});
el('search').oninput=search;
el('files').onchange=()=>{enable();say(el('files').files.length+' files selected · existing originals will be skipped.');};
el('pack').onchange=()=>run(async()=>{
  index=null;summary();const file=el('pack').files[0];if(!file)return;
  if(file.size>40*1024*1024)throw Error('Choose a source index under 40 MB.');
  const next=await parseSource(JSON.parse(await file.text()),validateManifest);
  const project=await getDocFromServer(doc(db,'creatorProjects',next.meta.projectId));check();
  if(project.data()?.ownerUid!==uid)throw Error('Only a project owner can archive a version.');
  index=next;summary();search();
  say('Source index checked · '+project.data().title);
});
el('upload').onclick=()=>run(async()=>{
  const files=Array.from(el('files').files),bar=el('progress');
  bar.max=files.length;bar.value=0;say('Checking for existing originals…');
  await refresh();
  const progress=(done,r)=>{
    bar.value=done;
    say(done+' / '+files.length+' checked · '+r.added+' uploaded · '+r.reused+' reused · '+r.failed.length+' failed');
  };
  const result=await importOriginals({files,client,names:index?.names,existing:media,inspect:inspectMedia,check,progress});
  el('failures').textContent=result.failed.join('\n');
  await refresh();
  progress(files.length,result);
  if(!result.failed.length)el('files').value='';
});
el('save').onclick=()=>run(async()=>{
  say('Verifying private originals…');await refresh();
  if(!index||missing.length)throw Error('Upload all missing originals before saving.');
  const {meta,data}=index,ref=doc(versions,meta.versionId);
  await runTransaction(db,async tx=>{
    const project=await tx.get(doc(db,'creatorProjects',meta.projectId));check();
    if(project.data()?.ownerUid!==uid)throw Error('Project ownership changed.');
    if((await tx.get(ref)).exists())return;
    tx.set(ref,{...meta,createdAt:serverTimestamp()});
    data.forEach((bytes,i)=>tx.set(doc(ref,'chapters',String(i+1)),{
      sha256:meta.parts[i].sha256,data:Bytes.fromUint8Array(bytes)
    }));
  });
  say('Reading the archived chapters back from the server…');
  await showVersions();await verify(ref,meta);
});
observeAuth(user=>{
  if(uid&&uid!==user?.uid){location.reload();return;}
  if(!user){enable();say('Sign in to Creator Studio to open your private library.');return;}
  uid=user.uid;client=createMediaClient(uid);
  versions=collection(db,'users',uid,'creatorSources');
  run(load);
});
