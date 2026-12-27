// Shares the finished episode file itself, so it can go to a chat or a WhatsApp Status.
// Links contain only the episode page, never query strings or account data.
const canShareFiles=()=>{
 try{return navigator.canShare?.({files:[new File([''],'test.mp4',{type:'video/mp4'})]})===true}catch{return false}
};
async function download(url,onProgress){
 const response=await fetch(url);
 if(!response.ok)throw new Error('Video download failed: '+response.status);
 const total=Number(response.headers.get('content-length')),reader=response.body.getReader(),parts=[];
 for(let done=0;;){
  const {value,done:end}=await reader.read();
  if(end)return new Blob(parts,{type:'video/mp4'});
  parts.push(value);done+=value.length;
  if(total)onProgress(Math.min(100,Math.round(done/total*100)));
 }
}
for(const card of document.querySelectorAll('.episode')){
 const share=card.querySelector('.share'),status=card.querySelector('.status'),video=card.dataset.video,number=card.dataset.episode;
 let file;
 const send=async()=>{
  try{
   await navigator.share({files:[file]});
   status.textContent='';
  }catch(error){
   if(error.name==='AbortError')return;
   // Android and iOS need a fresh tap once a long download has finished.
   if(error.name==='NotAllowedError')status.textContent='Video is ready. Tap Share now.';
   else status.textContent='Sharing did not open. Use Save video, then pick it in WhatsApp.';
  }
 };
 share.addEventListener('click',async()=>{
  if(!canShareFiles()){
   status.textContent='This browser cannot share video files. Use Save video, then pick it in WhatsApp.';
   return;
  }
  if(file)return send();
  share.disabled=true;
  share.textContent='Getting video…';
  status.textContent='';
  try{
   const blob=await download(video,percent=>{share.style.setProperty('--done',percent+'%');share.textContent=`Getting video ${percent}%`});
   file=new File([blob],`LIC-Diary-Episode-${number}.mp4`,{type:'video/mp4'});
   share.dataset.ready='';
   share.textContent='Share now';
  }catch{
   share.textContent='Share video';
   status.textContent='Video did not download. Check the internet and try again.';
  }finally{
   share.disabled=false;
  }
  if(!file)return;
  if(navigator.userActivation?.isActive)await send();
  else status.textContent='Video is ready. Tap Share now.';
 });
 card.querySelector('.copy').addEventListener('click',async()=>{
  const link=new URL(number+'/',location.href.split(/[?#]/)[0]).href;
  try{
   await navigator.clipboard.writeText(link);
   status.textContent='Link copied. Paste it in WhatsApp.';
  }catch{
   const field=document.createElement('input');
   field.readOnly=true;field.value=link;field.setAttribute('aria-label','Episode link');
   status.replaceChildren('Select and copy this link.',field);
   field.select();
  }
 });
}
