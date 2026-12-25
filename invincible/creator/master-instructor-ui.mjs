import {TASKS,FEEDBACK_TYPES,planPreflight,loadPreflight,preflightText,feedbackRoute} from './master-instructor.mjs';
export async function publishedSource(s,fetcher=fetch){
 if(!s.publicFile)throw Error('Repository-only instruction; use the authenticated MCP or repository checkout.');
 const response=await fetcher(new URL('../'+s.path,import.meta.url),{cache:'no-cache',redirect:'error',signal:AbortSignal.timeout(8000)});
 if(!response.ok||response.headers.get('content-type')?.includes('text/html'))throw Error('Published source unavailable: '+response.status);
 return {text:await response.text(),origin:'current published site'};
}
export function mountMasterInstructor(root,{current,copyText,stageFeedback}){
 const q=x=>root.querySelector(x),task=q('[data-mi-task]'),request=q('[data-mi-request]'),status=q('[data-mi-status]'),output=q('[data-mi-output]'),load=q('[data-mi-load]'),copy=q('[data-mi-copy]'),feedback=q('[data-mi-feedback]'),type=q('[data-mi-type]');
 for(const [id,label] of Object.entries(TASKS))task.add(new Option(label,id));
 for(const [id,value] of Object.entries(FEEDBACK_TYPES))type.add(new Option(id.replaceAll('-',' '),id));
 let latest=null,sequence=0;
 const invalidate=()=>{sequence++;latest=null;copy.disabled=true;status.textContent='Run preflight for the current task.';output.value='';};
 const run=async()=>{
  const count=++sequence;load.disabled=true;copy.disabled=true;status.textContent='Retrieving applicable public instructions…';
  const project=current(),plan=planPreflight({request:request.value|| (project?'Refine existing animation ' + project.title:''),task:task.value,project});
  try{
   const received=await loadPreflight(plan,publishedSource);
   if(count!==sequence)return;
   const now=current();
   if(now?.id!==project?.id||now?.writeRevision!==project?.writeRevision)throw Error('Project changed. Reload preflight.');
   latest=received;output.value=preflightText(received,{includeProject:true,includeContent:false});
   status.textContent=received.sources.filter(s=>s.status==='retrieved').length+' sources retrieved · '+received.unresolved.length+' missing/partial · reviews not yet performed';
   copy.disabled=false;
  }catch(error){if(count===sequence)status.textContent=error.message}
  finally{load.disabled=false}
 };
 root.addEventListener('toggle',()=>{if(root.open){invalidate();void run()}});
 task.onchange=invalidate;request.oninput=invalidate;load.onclick=run;
 copy.onclick=async()=>{
  if(!latest)return;
  const now=current();
  if(now?.id!==latest.project?.id||now?.writeRevision!==latest.project?.writeRevision){invalidate();return}
  try{await copyText(preflightText(latest,{includeProject:true}));status.textContent='Preflight copied; actual review and QA still required.'}catch(error){status.textContent=error.message}
 };
 feedback.onclick=async()=>{
  try{
   const candidate=feedbackRoute({type:type.value,text:q('[data-mi-text]').value,evidence:q('[data-mi-evidence]').value,confirmed:q('[data-mi-confirmed]').checked});
   if(!candidate.requiresReviewedDiff){stageFeedback(candidate);status.textContent='Staged in existing shared handoff. Review and Save handoff.';}
   else{await copyText(JSON.stringify(candidate,null,2));status.textContent='Feedback proposal copied for reviewed canonical change. Not saved as a global rule.'}
  }catch(error){status.textContent=error.message}
 };
}
