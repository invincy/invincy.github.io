// A review copy never overwrites the timed production script.
export function reviewState(p,d){
 if(!d.review)return '';
 if(d.review.base!==(p.script||'')&&d.review.text!==p.script)return 'Changed';
 return d.review.decision;
}
export function change(p,d,event,now){
 const {agent,state,task,next,text}=event;
 if(event.revision!==(d.revision||0)||event.projectRevision!==(p.writeRevision||0))
  throw Error('Updated elsewhere. Reopen this project before saving.');
 const out={revision:event.revision+1};
 if(state==='Review'){
  if(!text?.trim()||text.length>100000)throw Error('Full script required.');
  out.review={text,base:p.script||'',version:out.revision,decision:'Review',at:now};
 }else if(['Approved','Revise'].includes(state)){
  const review=d.review;
  if(!review||reviewState(p,d)!=='Review'||review.version!==event.version||review.text!==text)
   throw Error('Review the current version first.');
  out.review={...review,decision:state,at:now};
 }
 if(agent)out.activity={...d.activity,[agent]:{state,task,next,at:now}};
 return out;
}
export function classify(p,d,now=Date.now()){
 const review=reviewState(p,d);
 const activities=Object.entries(d.activity||{}).sort((a,b)=>b[1].at-a[1].at);
 const stale=activities.some(([,a])=>a.state==='Working'&&now-a.at>86400000);
 const blocked=activities.some(([,a])=>a.state==='Blocked');
 const status=['Changed','Review'].includes(review)?'Review':blocked||stale||review==='Revise'?'Attention':p.stage==='Published'?'Published':'Open';
 return {review,activities,stale,blocked,status};
}
export function queue(rows){
 const published=new Set(rows.filter(r=>r.p.stage==='Published').map(r=>r.p.id));
 return rows.filter(r=>r.p.stage!=='Published'&&r.status==='Open'&&(!r.d.depends||published.has(r.d.depends)))
 .sort((a,b)=>(a.p.publishDate||'9999').localeCompare(b.p.publishDate||'9999')||(a.d.order||999)-(b.d.order||999)||a.p.title.localeCompare(b.p.title));
}
export function compared(row,rows){
 const {p,d}=row;
 const peers=rows.filter(x=>x!==row&&x.p.format===p.format&&x.d.window===d.window&&x.d.views>0);
 if(!peers.length)return '';
 const avg=peers.reduce((sum,x)=>sum+Number(x.d.views),0)/peers.length;
 return Math.round(100*d.views/avg)+'% of average views across '+peers.length+' other '+p.format+' uploads in this window';
}
export function dependency(d,rows){
 if(!d.depends)return '';
 const source=rows.find(r=>r.p.id===d.depends);
 if(!source)return 'Missing prerequisite';
 if(d.sourceRevision!=null&&Number(source.p.writeRevision||0)!==d.sourceRevision)return 'Source updated · check reuse';
 return source.p.stage==='Published'?'':'Waiting for '+source.p.title;
}
