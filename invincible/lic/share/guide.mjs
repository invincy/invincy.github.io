// Share only this guide's path, never incoming query strings or account data.
const url=new URL('./',location.href).href;
const share=document.querySelector('#share');
const manual=document.querySelector('input');
const status=document.querySelector('[role=status]');
async function copy(){
 manual.hidden=true;
 try{
  await navigator.clipboard.writeText(url);
  status.textContent='Link copied.';
 }catch{
  manual.value=url;
  manual.hidden=false;
  manual.select();
  status.textContent='Select and copy this link.';
 }
}
document.querySelector('#copy').addEventListener('click',copy);
share.hidden=typeof navigator.share!=='function';
share.addEventListener('click',async()=>{
 manual.hidden=true;
 status.textContent='';
 try{
  await navigator.share({title:document.title,url});
 }catch(error){
  if(error.name!=='AbortError')await copy();
 }
});
document.querySelector('.actions').hidden=false;
