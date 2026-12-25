import {sha} from './source-model.mjs';
import {validKey,jpeg512} from './private-chart.mjs';

async function validate(pack,check,progress){
  if(pack?.format!=='invincible-creator-atlas-v1'||typeof pack.name!=='string'||!pack.name.trim()||
      pack.name.length>160||!Array.isArray(pack.tiles)||!pack.tiles.length||pack.tiles.length>1024)
    throw Error('Choose a valid Company chart atlas.');
  const tiles={},originals=new Map();
  for(const [i,row] of pack.tiles.entries()){
    check();
    const {key,sha256,bytes}=row||{};
    if(typeof key!=='string'||!validKey(key)||Object.hasOwn(tiles,key)||
        typeof sha256!=='string'||!/^[0-9a-f]{64}$/.test(sha256)||
        typeof bytes!=='string'||bytes.length>699052||!/^[a-zA-Z0-9+/]+={0,2}$/.test(bytes))
      throw Error('Invalid or repeated atlas entry '+(i+1)+'.');
    const raw=Uint8Array.fromBase64?Uint8Array.fromBase64(bytes):Uint8Array.from(atob(bytes),c=>c.charCodeAt(0));
    if(!jpeg512(raw)||await sha(raw)!==sha256)throw Error('Invalid image or checksum for tile '+key+'.');
    if(!originals.has(sha256)){
      if(typeof createImageBitmap==='function'){
        const bitmap=await createImageBitmap(new Blob([raw],{type:'image/jpeg'}));
        const valid=bitmap.width===512&&bitmap.height===512;
        bitmap.close();
        if(!valid)throw Error('Expected a 512 × 512 tile at '+key+'.');
      }
      originals.set(sha256,raw);
    }
    tiles[key]=sha256;
    if(i%20===0)progress('Checking tile '+(i+1)+' of '+pack.tiles.length+'…');
  }
  return {tiles,originals};
}

export async function saveAtlas({pack,firestore,db,uid,check,progress=()=>{}}){
  const {Bytes,collection,doc,documentId,where,query,getDocFromServer,getDocsFromServer,runTransaction,serverTimestamp}=firestore;
  const {tiles,originals}=await validate(pack,check,progress);
  check();
  const ref=doc(db,'users',uid,'creatorAtlases','company-chart');
  const library=collection(db,'users',uid,'creatorMapTiles');
  function matches(snap){
    check();
    if(!snap.exists())return false;
    const saved=snap.data().tiles;
    if(!saved||Object.keys(saved).length!==pack.tiles.length||pack.tiles.some(t=>saved[t.key]!==t.sha256))
      throw Error('A different Company chart already exists. It was left unchanged.');
    return true;
  }
  matches(await getDocFromServer(ref));

  async function missing(ids){
    check();
    const response=await getDocsFromServer(query(library,where(documentId(),'in',ids)));
    check();
    const absent=new Set(ids);
    for(const row of response.docs){
      const raw=row.data().data?.toUint8Array();
      if(!absent.delete(row.id)||!jpeg512(raw)||await sha(raw)!==row.id)
        throw Error('A stored tile failed verification. No existing tile was replaced.');
    }
    return [...absent];
  }

  const ids=[...originals.keys()];
  let added=0;
  for(let i=0;i<ids.length;i+=20){
    const batch=ids.slice(i,i+20);
    const needed=await missing(batch);
    // Keep even worst-case transaction payloads below 5 MiB and recheck
    // existence in the same transaction to handle concurrent uploads.
    for(let j=0;j<needed.length;j+=8){
      const group=needed.slice(j,j+8);
      added+=await runTransaction(db,async tx=>{
        check();
        const snapshots=await Promise.all(group.map(id=>tx.get(doc(library,id))));
        check();
        const fresh=snapshots.filter(s=>!s.exists());
        for(const s of fresh)tx.set(s.ref,{data:Bytes.fromUint8Array(originals.get(s.id))});
        return fresh.length;
      });
    }
    if(needed.length&&(await missing(needed)).length)throw Error('Some tiles are missing. Retry with the same file.');
    check();
    progress(Math.min(i+20,ids.length)+' / '+ids.length+' unique tiles verified · '+added+' uploaded');
  }
  await runTransaction(db,async tx=>{
    check();
    if(!matches(await tx.get(ref)))tx.set(ref,{tiles,name:pack.name,createdAt:serverTimestamp()});
  });
  check();
  if(!matches(await getDocFromServer(ref)))throw Error('Atlas verification failed. Retry with the same file.');
  return {tiles:pack.tiles.length,unique:ids.length,added,reused:ids.length-added};
}
