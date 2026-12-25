// Owner-private relief for archived Company charts. The style contains only
// an opaque page-session key. Missing tiles expose the paper layers below.
const SCHEME='creator-chart';
const EMPTY=Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mNgAAIAAAUAAen63NgAAAAASUVORK5CYII='),c=>c.charCodeAt(0));
const blank=()=>({data:EMPTY.slice().buffer});
const SHA=/^[a-f0-9]{64}$/;
const MAX_BYTES=512*1024, CACHE_BYTES=40*1024*1024;

export function validKey(key){
 const match=/^([2-7])-(0|[1-9]\d{0,2})-(0|[1-9]\d{0,2})$/.exec(key);
 return !!match&&Number(match[2])<2**match[1]&&Number(match[3])<2**match[1];
}
function registry(tiles){
 if(!tiles||typeof tiles!=='object'||Array.isArray(tiles))return null;
 const rows=Object.entries(tiles);
 if(!rows.length||rows.length>1024)return null;
 const valid=new Map(rows.filter(([key,id])=>validKey(key)&&typeof id==='string'&&SHA.test(id)));
 return valid.size?valid:null;
}
// Bound both the compressed bytes and the decoded dimensions before MapLibre
// sees the JPEG. Read the frame header without decoding a second bitmap.
export function jpeg512(b){
 if(!(b instanceof Uint8Array)||b.length>MAX_BYTES||b[0]!==255||b[1]!==216||
    b.at(-2)!==255||b.at(-1)!==217)return false;
 for(let p=2;p+9<b.length&&b[p]===255;){
  const marker=b[p+1],size=b[p+2]*256+b[p+3];
  if(size<2||p+2+size>b.length-2||marker===218)return false;
  if(marker>=192&&marker<=194)return size>=11&&b[p+4]===8&&
   b[p+5]*256+b[p+6]===512&&b[p+7]*256+b[p+8]===512;
  p+=2+size;
 }
 return false;
}

export function createChartProvider({auth,read,addProtocol}){
 let session=null;
 const active=s=>!!s&&session===s&&auth.currentUser===s.user;
 auth.onAuthStateChanged(user=>{if(session?.user!==user)session=null;});

 async function load(s,id){
  const row=await read(s.user.uid,'creatorMapTiles',id);
  if(!active(s))return null;
  const bytes=row?.data?.toUint8Array();
  if(!jpeg512(bytes))return null;
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  if(!active(s)||hash.some((v,i)=>v!==parseInt(id.slice(i*2,i*2+2),16)))return null;
  while(s.size+bytes.length>CACHE_BYTES){
   const oldest=s.cache.keys().next().value;
   s.size-=s.cache.get(oldest).length;
   s.cache.delete(oldest);
  }
  s.cache.set(id,bytes);s.size+=bytes.length;
  return bytes;
 }
 addProtocol(SCHEME,async({url},controller)=>{
  const s=session,match=/^creator-chart:\/\/([a-f0-9-]+)\/([2-7])\/(\d{1,3})\/(\d{1,3})\.jpg$/.exec(url);
  if(!match||!active(s)||match[1]!==s.key||controller?.signal.aborted)return blank();
  const id=s.tiles?.get(match.slice(2).join('-'));
  if(!id)return blank();
  // Never transfer the cached buffer itself: each request owns its response.
  let bytes=s.cache.get(id);
  if(!bytes){
   if(!s.pending.has(id))s.pending.set(id,load(s,id).catch(()=>null).finally(()=>s.pending.delete(id)));
   bytes=await s.pending.get(id);
  }
  return bytes&&active(s)&&!controller?.signal.aborted?{data:bytes.slice().buffer}:blank();
 });
 return async function tileTemplate(){
  const user=auth.currentUser;
  if(!user?.uid||user.isAnonymous){session=null;return null;}
  if(!active(session)){
   const s=session={user,key:crypto.randomUUID(),cache:new Map(),pending:new Map(),size:0};
   s.ready=read(user.uid,'creatorAtlases','company-chart').then(row=>registry(row?.tiles)).catch(()=>null);
  }
  const s=session;
  s.tiles=await s.ready;
  return active(s)&&s.tiles?SCHEME+'://'+s.key+'/{z}/{x}/{y}.jpg':null;
 };
}

let provider;
async function connect(){
 const [{auth,db,authReady},{doc,getDocFromServer},{addProtocol}]=await Promise.all([
  import('../shared/firebase-client.js'),
  import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
  import('./vendor/maplibre-gl.mjs')
 ]);
 await authReady;
 async function read(uid,collection,id){
  if(auth.currentUser?.uid!==uid)return null;
  const snap=await getDocFromServer(doc(db,'users',uid,collection,id));
  return snap.exists()?snap.data():null;
 }
 return createChartProvider({auth,read,addProtocol});
}

export async function companyChartTiles(){
 if(typeof document==='undefined')return null;
 try{
  provider??=connect();
  return await (await provider)();
 }catch{return null;}
}
