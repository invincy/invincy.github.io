// Only the handoff and project revision change. The film has a separate revision.
export function mountMemory(root,{current,write}){
 const inputs=[...root.querySelectorAll('[data-memory]')];
 const status=root.querySelector('[data-memory-status]');
 const save=root.querySelector('[data-memory-save]');
 const reload=root.querySelector('[data-memory-load]');
 const copy=root.querySelector('[data-memory-copy]');
 let base,dirty=false,busy=false;
 function load(){
  if(busy)return;
  base=current();
  const record=base?.memory;
  for(const input of inputs)input.value=record?.[input.dataset.memory]??'';
  dirty=false;
  status.textContent=!base?'Save the project first.':record?'Saved '+record.updatedAt+' · Shared with project editors':'No handoff yet. Visible to project editors.';
  save.disabled=!base;
  copy.disabled=!record;
 }
 root.addEventListener('toggle',()=>{if(root.open&&!dirty)load()});
 root.addEventListener('input',()=>{dirty=true;status.textContent='Unsaved handoff'});
 reload.onclick=()=>{if(!dirty||confirm('Discard your unsaved handoff?'))load()};
 copy.onclick=async()=>{
  const state=current();
  if(!state?.memory)return;
  try{
   await navigator.clipboard.writeText(JSON.stringify({projectId:state.id,title:state.title,writeRevision:state.rev,productionMemory:state.memory},null,2));
   status.textContent='Saved handoff copied';
  }catch{status.textContent='Clipboard unavailable. Select the text manually.'}
 };
 save.onclick=async()=>{
  if(!base||busy)return;
  const data=Object.fromEntries(inputs.map(el=>[el.dataset.memory,el.value.trim()]));
  if(!Object.values(data).some(Boolean)){status.textContent='Enter a progress update.';return}
  busy=true;
  for(const el of [...inputs,save,reload,copy])el.disabled=true;
  try{
   const result=await write(base,data);
   base={...base,rev:result.rev,memory:result.memory};
   dirty=false;
   status.textContent='Saved to Creator Studio · '+result.memory.updatedAt;
  }catch(error){status.textContent=error.message;dirty=true}
  finally{
   busy=false;
   for(const el of [...inputs,save,reload])el.disabled=false;
   copy.disabled=!base.memory;
  }
 };
}
