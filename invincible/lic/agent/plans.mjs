// Topic tags group existing presentations for discussion. No eligibility checks.
const search=document.getElementById('planSearch');
const topic=document.getElementById('planTopic');
const cards=[...document.querySelectorAll('.plan-card')];
const status=document.getElementById('planResultCount');
const empty=document.getElementById('noPlans');
const questions={
 start:'First salary se kitna regularly save kar sakte hain?',
 settle:'Joint expenses aur savings ko kaise balance karenge?',
 family:'Family ka agla bada kharcha kya hoga?',
 retire:'Retirement ke baad regular income kab se chahiye?'
};
function filterPlans(){
 const query=search.value.toLocaleLowerCase('en-IN').trim().split(/\s+/).filter(Boolean);
 let count=0;
 for(const card of cards){
  const text=card.dataset.search.toLocaleLowerCase('en-IN');
  const matches=!topic.value||card.dataset.topics.split(' ').includes(topic.value);
  card.hidden=!matches||!query.every(word=>text.includes(word));
  card.parentElement.hidden=card.hidden;
  if(!card.hidden)count++;
 }
 empty.hidden=count!==0;
 status.textContent=count+' '+(count===1?'plan':'plans')+(query.length||topic.value?' found':' available');
 document.getElementById('topicPrompt').textContent=questions[topic.value]||'';
}
search.addEventListener('input',filterPlans);
topic.addEventListener('change',filterPlans);
document.getElementById('clearPlanSearch').addEventListener('click',()=>{
 search.value='';topic.value='';filterPlans();search.focus();
});
document.getElementById('catalogSearch').hidden=false;
document.getElementById('planTopics').hidden=false;
window.addEventListener('pageshow',filterPlans);
filterPlans();

const params=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
const narrated=new Set([...document.querySelectorAll('.plan-entry a[href^="?pitch="]')].map(a=>new URL(a.href).searchParams.get('pitch')));
async function openPlan(){
 const video=narrated.has(params.get('pitch'));
 if(!video&&!params.has('plan'))return;
 $('browsePlans').hidden=true;
 $('planView').hidden=false;
 document.querySelector('.catalog-back').href='./';
 document.querySelector('.catalog-back').setAttribute('aria-label','Back to LIC Plans');
 document.querySelector('.catalog-header h1').textContent=video?'Presentation':'Plans & riders';
 document.querySelector('.catalog-builder').hidden=true;
 const panel=$(video?'pitches':'library12');
 panel.hidden=false;panel.open=true;
 await import('../assistant/interface.mjs?v=17');
 if(video){
  await import('../assistant/pitches.mjs?v=16');
  const select=$('pitch-choices');
  const sync=()=>{
   const id=select.selectedOptions[0].textContent.split(' ')[0];
   $('detailsLink').href='?plan='+id;
   const url=new URL(location.href);
   url.searchParams.set('pitch',id);
   url.searchParams.set('lang',$('pitch-language').value);
   history.replaceState(null,'',url);
  };
  select.addEventListener('change',sync);
  $('pitch-language').addEventListener('change',sync);
  $('pitch-next').addEventListener('click',sync);
  sync();
 }else{
  const [{initShelf},{archive}]=await Promise.all([import('../assistant/catalogue.mjs?v=12'),import('../shared/flyer-zip.mjs')]);
  const sheet=new Image();
  sheet.src=new URL('../assistant/art.webp',import.meta.url).href;
  const refresh=initShelf($,sheet,archive,n=>'₹'+Math.round(n).toLocaleString('en-IN'));
  const updateLink=()=>{
   const id=$('plan12').value;
   $('watchPlan').hidden=!narrated.has(id);
   $('watchPlan').href='?pitch='+id;
  };
  panel.addEventListener('change',updateLink);
  $('related12').addEventListener('click',updateLink);
  updateLink();
  for(const id of ['age','term','ppt','bsa'])$(id).addEventListener('input',()=>refresh());
 }
}
openPlan().catch(()=>{$('planView').textContent='Unable to open this plan. Reload the page or return to LIC Plans.'});
