import {classify,queue,change,compared,dependency} from './desk-model.mjs';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const date=t=>new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
export function mountDesk(root,modal,save){
 let rows=[],tab='Overview',filter='',warning='';
 const counts=k=>rows.filter(r=>r.status===k).length;
 function draw(){
  const ready=queue(rows),next=ready[0];
  const card=r=>{
   const {p,d,status,review,stale,blocked,activities}=r;
   const [agent,a]=activities[0]||[];
   const detail=r.issue|| (review==='Changed'?'Script changed':status==='Review'?'Review script v'+d.review.version:blocked?'Blocked':stale?'Check activity':review==='Revise'?'Changes requested':review==='Approved'?'Script approved':p.stage);
   return '<button class="job" data-row="'+rows.indexOf(r)+'"><span><b>'+esc(p.title)+'</b><small>'+esc([p.format,agent,a?date(a.at):d.lastWrite?date(d.lastWrite.at):p.productionMemory?.next].filter(Boolean).join(' · '))+'</small></span><em data-kind="'+status+'">'+esc(detail)+'</em></button>';
  };
  const section=(label,list)=>list.length?'<h4>'+esc(label)+'</h4>'+list.map(card).join(''):'';
  let html='<nav>'+['Overview','Planner','Results','Projects'].map(t=>'<button data-tab="'+t+'" aria-pressed="'+(tab===t)+'">'+t+'</button>').join('')+'</nav>';
  if(tab!=='Projects')html+='<small role="status">'+esc(warning)+'</small>';
  if(tab==='Overview'){
   html+='<div class="stats">'+['Review','Attention','Open','Published'].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(filter===k)+'"><strong>'+counts(k)+'</strong>'+k+'</button>').join('')+'</div>';
   if(filter)html+=section(filter,rows.filter(r=>r.status===filter))||'<p>No matching projects.</p>';
   else html+=section('Needs your decision',rows.filter(r=>r.status==='Review'))+section('Needs attention',rows.filter(r=>r.status==='Attention'))+
    section('Next in queue',ready.slice(0,1))+section('Other work',rows.filter(r=>r.status==='Open'&&r!==next))+section('Published',rows.filter(r=>r.status==='Published'));
  }
  if(tab==='Planner'){
   html+=section('Suggested order · date, then lesson number',ready)+section('Check prerequisites',rows.filter(r=>r.issue));
   for(const topic of new Set(rows.map(r=>r.d.topic||r.p.series||'Unassigned'))){
    const group=rows.filter(r=>(r.d.topic||r.p.series||'Unassigned')===topic);
    html+=section(topic+' · '+group.filter(r=>r.p.stage==='Published').length+'/'+group.length+' published',group);
   }
  }
  if(tab==='Results'){
   const measured=rows.filter(r=>r.p.stage==='Published'&&r.d.views>0);
   html+='<h4>Reported performance</h4>';
   if(!measured.length)html+='<p>Open a published project to add YouTube Studio figures.</p>';
   for(const r of measured.sort((a,b)=>b.d.views-a.d.views)){
    const d=r.d;
    html+=card(r)+'<p>'+esc(d.window)+' · '+Number(d.views).toLocaleString('en-IN')+' views · '+(100*d.likes/d.views).toFixed(1)+'% likes · '+esc(d.retention)+'% viewed</p><small>'+esc(compared(r,measured))+'</small>';
   }
   html+=section('Awaiting figures',rows.filter(r=>r.p.stage==='Published'&&!r.d.views));
  }
  if(!rows.length&&tab!=='Projects'&&!warning)html+='<p>No projects yet. Start with New project.</p>';
  root.innerHTML=html;
  root.parentElement.classList.toggle('desk-visible',tab!=='Projects');
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.row!=null)return open(rows[+b.dataset.row]);
  if(b.dataset.tab){tab=b.dataset.tab;filter='';}
  else filter=filter===b.dataset.filter?'':b.dataset.filter;
  draw();
 };
 function open(r){
  const {p,d,activities,review}=r,m=p.productionMemory||{};
  const line=(k,v)=>v?'<p><small>'+esc(k)+'</small>'+esc(v)+'</p>':'';
  const field=(k,label,type='text',extra='')=>'<label>'+label+'<input name="'+k+'" type="'+type+'" maxlength="150" '+extra+' value="'+esc(d[k])+'"></label>';
  const owned=r.owned;
  modal.innerHTML='<button class="exit" aria-label="Close">×</button><h3>'+esc(p.title)+'</h3><small>'+esc([p.stage,p.format,p.publishDate].filter(Boolean).join(' · '))+'</small>'+
   activities.map(([name,a])=>line(name+' · '+a.state+' · '+date(a.at),[a.task,a.next].filter(Boolean).join(' → '))).join('')+
   (d.lastWrite?line('Last tool · '+date(d.lastWrite.at),d.lastWrite.tool):'')+
   line('Dependency',r.issue)+line('Done',m.done)+line('Pending',m.pending)+line('Next',m.next)+line('Source',m.source)+
   (d.review?'<h4>Script v'+d.review.version+' · '+esc(review)+'</h4><pre>'+esc(d.review.text)+'</pre>':'')+
   (owned&&review==='Review'?'<button data-action="Approved">Approve script</button> <button data-action="Revise">Request changes</button>':'')+
   (owned&&p.script?.trim()&&(!review||review==='Changed'||review==='Revise'||d.review.text!==p.script)?'<button data-action="Review">Review saved script</button>':'')+
   '<p role="status"></p><a href="project.html?id='+encodeURIComponent(p.id)+'">Open Studio project →</a>'+
   (owned?'<form><h4>Curriculum</h4>'+field('topic','Topic')+field('exam','Exam / syllabus reference')+field('order','Lesson number','number','min="1" max="999"')+
   '<label>Publish after<select name="depends"><option value="">No prerequisite</option>'+rows.filter(x=>x!==r).map(x=>'<option value="'+esc(x.p.id)+'" '+(d.depends===x.p.id?'selected':'')+'>'+esc(x.p.title)+'</option>').join('')+'</select></label>'+
   field('outputs','Linked outputs / reuse notes')+(p.stage==='Published'?'<h4>YouTube Studio</h4>'+field('window','Measurement period')+field('views','Views','number','min="1"')+field('likes','Likes','number','min="0"')+field('retention','Average viewed %','number','min="0" step="any"')+field('lesson','Lesson for the next upload'):'')+'<button>Save details</button><p role="status"></p></form>':'');
  modal.querySelector('.exit').onclick=()=>modal.close();
  async function submit(action,details){
   const msg=modal.querySelector((details?'form ':'')+'[role=status]');
   msg.textContent='Saving…';
   try{
    const revision=d.revision||0;
    let patch;
    if(details){
     let id=details.depends,seen=new Set([p.id]);
     while(id){if(seen.has(id))throw Error('Circular prerequisite. Choose another lesson.');seen.add(id);id=rows.find(x=>x.p.id===id)?.d.depends;}
     if(['views','likes','retention','window'].some(k=>details[k])&&!['views','likes','retention','window'].every(k=>details[k]?.trim()))throw Error('Enter the period and all three figures together.');
     patch={...details,sourceRevision:rows.find(x=>x.p.id===details.depends)?.p.writeRevision||0,revision:revision+1};
    }else patch=change(p,d,{state:action,revision,projectRevision:p.writeRevision||0,text:action==='Review'?p.script:d.review.text,version:d.review?.version},Date.now());
    const updated=await save(p,revision,patch);
    if(!msg.isConnected)return;
    if(action==='Review')open({...r,d:updated,...classify(p,updated)});
    else modal.close();
   }catch(error){msg.textContent='Save unconfirmed · '+error.message;}
  }
  modal.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>submit(b.dataset.action));
  const form=modal.querySelector('form');
  if(form)form.onsubmit=e=>{e.preventDefault();submit('',Object.fromEntries(new FormData(form)));};
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
 }
 return (items,data,uid,message)=>{
  warning=message;
  rows=items.map(p=>{const d=data.get(p.id)||{};return {p,d,owned:p.ownerUid===uid,...classify(p,d)};});
  for(const r of rows){
   r.issue=dependency(r.d,rows);
   if(r.issue&&r.status!=='Review')r.status='Attention';
   if(r.status==='Review')r.issue='';
  }
  draw();
 };
}
