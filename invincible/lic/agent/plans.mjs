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
