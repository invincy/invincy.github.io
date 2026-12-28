import {estimate733,eligibleTerms} from '../jeevan-lakshya/benefits.mjs?v=10';
import {evidence,localGoal} from './insight.mjs?v=10';
import '../bima-platinum/premium-rates.js';
import '../bima-platinum/benefits.js';
import {premiumFor} from '../jeevan-utsav/premium.mjs';
import {planFor,validPpts} from '../jeevan-utsav/eligibility.mjs';
import {flexiLedger} from '../jeevan-utsav/flexiLedger.mjs';
import {protectionAmounts} from '../jeevan-utsav/protection-model.mjs';

const one=values=>new Set(values).size===1?values[0]:'';
export function band(budget){
 return {low:Math.ceil(budget*7/10),high:Math.floor(budget*13/10)};
}
export function tier(price,budget){
 const {low,high}=band(budget);
 return price>high?'outside':price>budget?'stretch':price<low?'lower':'base';
}
export function costLabel(p,budget){
 const gap=p.installment-budget;
 if(gap<=0)return gap===0?'બજેટ મુજબ':'₹'+(-gap).toLocaleString('en-IN')+' ઓછું';
 return '+₹'+gap.toLocaleString('en-IN')+' (+'+(Math.round(gap*10000/budget)/100).toFixed(2)+'%)'+(p.tier==='outside'?' • મર્યાદા બહાર':'');
}
export function readNeeds(input){
 const s=input.toLowerCase().replace(/(retirement|upato|upto|up to|retire at|target)\s+age\b/g,'$1').replace(/[૦-૯०-९]/g,d=>String(d.charCodeAt(0)-(d>='૦'?0xae6:0x966))).replace(/(?<=\d),(?=\d)/g,'');
 const ages=[...s.matchAll(/(?:\bage\b|ઉંમર|ઉમર|उम्र|i am|i'm|મારી ઉંમર)\s*(?:is|છે|:|-)?\s*(\d{2})(?!\d|\s*[-–]\s*\d)/g)].map(m=>+m[1]);
 if(!ages.length)for(const m of s.matchAll(/\b(\d{2})\s*(?:years? old|yrs? old|y\/o|વર્ષનો|વર્ષની|साल का)/g))ages.push(+m[1]);
 const monthly='(?:every month|monthly|per month|/mo|p\\.?m\\.?\\b|mahine|mahina|દર મહિને|મહિને|માસિક|महीने|महीना|मासिक)';
 const amounts=[];
 for(const m of s.matchAll(/(?:^|[^\d.])(\d{1,7}(?:\.\d+)?)\s*(k\b|thousand|હજાર|हजार)?(?!\d|\.\d)/g)){
  const n=Number(m[1])*(m[2]?1000:1);
  const pre=s.slice(Math.max(0,m.index-32),m.index+1),post=s.slice(m.index+m[0].length,m.index+m[0].length+30);
  if(n>=100&&n<=1000000&&(new RegExp(monthly+'[^0-9\\n]{0,16}$').test(pre)||new RegExp('^[^0-9\\n]{0,11}'+monthly).test(post)))amounts.push(n);
 }
 const goal=localGoal(evidence(s));
 const target=s.match(/(?:retire\w*|target|નિવૃત્તિ|upto|upato|up to|સુધીની ઉંમર)[^\d\n]{0,14}(\d{2})(?:\s*[-–]\s*(\d{2}))?/);
 return {age:one(ages),budget:one(amounts),goal,target:target?Number(target[2]||target[1]):''};
}
// One representative estimate per calculator, with the closest affordable term first.
export function matches(id,goal){
 return ({cash:['flexi'],family:['family'],term:['term'],flexi:['flexi'],income:['regular','term'],maturity:['term','family'],retirement:['term','family','regular','flexi']})[goal]?.includes(id)||false;
}
export function compare({age,budget,target,goal,secondary,shortlist=[],needs=[],bsa=0,policyTerm=0,payTerm=0}){
 if(!Number.isInteger(age)||age<18||age>65||!Number.isInteger(budget)||budget<1||budget>1000000||!Number.isInteger(target)||target<=age||target>90)return [];
 const {high}=band(budget);
 if(bsa!==0&&(!Number.isSafeInteger(bsa)||bsa<200000||bsa>100000000))return [];
 const fixed=(term,ppt)=>(!policyTerm||policyTerm===term)&&(!payTerm||payTerm===ppt);
 const b=globalThis.BimaPlatinumBenefits,choices=[];
 function best(rows){
  const fit=rows.filter(r=>r.installment<=high);
  return (fit.length?fit:rows).sort((a,b)=>Math.abs(a.end-target)-Math.abs(b.end-target)||a.installment-b.installment)[0];
 }
 function add(p){if(p)choices.push({...p,fixedCover:!!bsa,tier:tier(p.installment,budget),target,gap:p.installment-budget})}
 const terms=[];
 for(const ppt of b.validPpts(age))for(const term of b.validTerms(age,ppt)){
  if(!fixed(term,ppt)||(bsa&&(bsa<300000||bsa%10000)))continue;
  if(!globalThis.BIMA_PREMIUM_RATES?.[ppt]?.[age]?.[term])continue;
  const p=b.calculate({...b.defaults,ppt,term,age,mode:'monthly',bsa:bsa||300000});
  terms.push({...p,id:'term',name:'Bima Platinum',end:age+term,source:'LIC rate book · 770'});
 }
 add(best(terms));
 const family=[];
 for(const term of eligibleTerms(age)){
  if(!fixed(term,term-3)||bsa%(bsa<=400000?10000:50000))continue;
  const p=estimate733({age,term,sumAssured:bsa||200000});
  if(!p.modes?.monthly)continue;
  family.push({...p,id:'family',name:'Jeevan Lakshya',bsa:p.sumAssured,installment:p.modes.monthly,
   totalPremium:p.modes.monthly*12*p.ppt,end:age+term,indicative:true,source:'733 • indicative monthly matrix'});
 }
 add(best(family));
 const options=validPpts(age).filter(ppt=>fixed('life',ppt)).map(ppt=>{
  const rate=premiumFor(age,ppt,bsa||500000);
  if(!rate)return null;
  return {...planFor(age,ppt,bsa||500000),rate,installment:Math.round(rate.annual*1.0325/12)};
 }).filter(Boolean).sort((a,b)=>Number(a.installment>high)-Number(b.installment>high)||
   Number(a.startAge>target)-Number(b.startAge>target)||a.installment-b.installment);
 if(options.length){
  const {rate,...p}=options[0],ppt=p.ppt;
  const common={...p,annualPremium:rate.annual,totalPremium:p.installment*12*ppt,source:rate.source,indicative:rate.status!=='source-backed'};
  const death=protectionAmounts({bsa:p.bsa,ppt,year:ppt,annualizedPremium:rate.annual}).deathBenefit;
  if(goal==='income'&&secondary!=='cash'&&!needs.includes('cash')){
   add({...common,id:'regular',name:'Jeevan Utsav Regular',end:p.startAge,death});
  }else{
   add({...common,id:'flexi',name:'Jeevan Utsav Flexi',...reserve(p,target),death});
  }
 }
 // Retain every observed goal even when AI returns only two priorities.
 const goals=new Set([goal,secondary,...needs]);
 function score(p){
  let value=matches(p.id,goal)?6:0;
  for(const g of goals)if(g!==goal&&matches(p.id,g))value+=2;
  if(goals.has('cash')&&p.id==='flexi')value+=5;
  if(['retirement','maturity'].some(g=>goals.has(g))&&p.end===target&&p.id==='term')value+=3;
  if(p.tier==='base')value+=2;
  if(p.tier==='stretch')value+=1;
  if(p.tier!=='outside'&&shortlist.includes(p.id)&&matches(p.id,goal))value+=1;
  return value;
 }
 return choices.sort((a,b)=>Number(a.tier==='outside')-Number(b.tier==='outside')||
  score(b)-score(a)||Number(a.gap>0)-Number(b.gap>0)||
  Math.abs(a.end-target)-Math.abs(b.end-target)||a.installment-b.installment);
}

// If all examples miss the optional upper band, look for higher cover with
// the same term and payment period. Use the real calculator for every trial.
export function extraCover(plans,budget){
 if(plans.some(p=>p.fixedCover||p.tier==='stretch'))return null;
 const {high}=band(budget);
 for(const p of plans){
  if(p.gap>0)continue;
  function quote(sa){
   if(p.id==='term'){
    const v=globalThis.BimaPlatinumBenefits.calculate({...p,bsa:sa});
    return {...p,...v};
   }
   if(p.id==='family'){
    const v=estimate733({age:p.age,term:p.term,sumAssured:sa});
    return {...p,...v,bsa:sa,installment:v.modes.monthly,totalPremium:v.modes.monthly*12*p.ppt};
   }
   const v=planFor(p.age,p.ppt,sa),rate=premiumFor(p.age,p.ppt,sa);
   if(!rate)return null;
   const installment=Math.round(rate.annual*1.0325/12);
   const death=protectionAmounts({bsa:sa,ppt:p.ppt,year:p.ppt,annualizedPremium:rate.annual}).deathBenefit;
   const r={...p,...v,death,installment,annualPremium:rate.annual,totalPremium:installment*12*p.ppt};
   if(p.id==='flexi')Object.assign(r,reserve(v,p.target));
   return r;
  }
  const grids=p.id==='family'?[[200000,400000,10000],[450000,100000000,50000]]:
   p.id==='term'?[[300000,100000000,10000]]:[[500000,2400000,25000],[2500000,100000000,100000]];
  let best;
  for(const [min,max,step] of grids){
   let lo=0,hi=(max-min)/step;
   while(lo<=hi){
    const m=Math.floor((lo+hi)/2),r=quote(min+m*step);
    if(!r||r.installment>high)hi=m-1;
    else{if(r.installment>budget)best=r;lo=m+1}
   }
  }
  if(best)return {...best,gap:best.installment-budget,tier:'stretch',extra:true};
 }
 return null;
}

function reserve(p,target){
 const age=p.age;
   const drawAge=Math.max(p.startAge,target-5),end=Math.max(target,drawAge+1);
   const ledger={firstYear:p.startYear,lastYear:end-age,annualIncome:p.annualIncome};
   const before=flexiLedger(ledger).find(r=>r.year===drawAge-age);
   const draw=Math.floor(before.maxDraw/1000)*1000;
   const rows=flexiLedger({...ledger,goals:[{id:'example',year:drawAge-age,requested:draw}]});
 return {end,drawAge,draw,rows,before,after:rows.find(r=>r.year===drawAge-age),last:rows.at(-1)};
}

// Two independent new policies starting together. Event occurs immediately
// before the chosen anniversary, with all instalments paid up to that point.
// LIC Parts C, plans 733, 770, 771. Show benefit components, never a settled claim.
export function storyFor(policies,event,year,budget){
 const pair=policies.length===2;
 const titles=pair?{survive:'બંને જીવિત રહે તો',first:'પતિનું અવસાન થાય તો',second:'પત્નીનું અવસાન થાય તો',both:'બંનેનું અવસાન થાય તો',accident:'પતિનું અકસ્માતે અવસાન',otherAccident:'પત્નીનું અકસ્માતે અવસાન'}:
 {survive:'પૉલિસીની સફર',first:'અવસાન થાય તો',accident:'અકસ્માતે અવસાન થાય તો'};
 const maxYear=Math.min(...policies.map(p=>p.term||Math.min(100-p.age,40)));
 if(![1,2].includes(policies.length)||!Object.hasOwn(titles,event)||!Number.isInteger(year)||year<1||year>maxYear)throw RangeError('Unsupported story');
 const accident=['accident','otherAccident'].includes(event);
 const lines=policies.map((p,i)=>{
  const died=event==='both'||(i===0?['first','accident']:['second','otherAccident']).includes(event);
  const paid=died?Math.min(year,p.ppt):p.ppt;
  const row={p,died,paid,role:pair?(i?'પત્ની':'પતિ'):'વીમાધારક',remaining:died?0:Math.max(0,p.ppt-year)};
  if(p.id==='family'){
   return {...row,at:p.term,amount:died?p.deathMaturity:p.guaranteedMaturity,
    caption:'મુદતના અંતે • બોનસ સિવાય',income:died?p.annualIncome:0,from:year,to:p.term-1};
  }
  if(p.id==='term'&&!died)return {...row,at:p.term,amount:p.maturity,caption:'મેચ્યોરિટી',income:p.regular,from:p.ppt,to:p.term-1,booster:p.booster,boostYear:p.boosterYear};
  if(died){
   const amount=p.id==='term'?p.deathSA:protectionAmounts({bsa:p.bsa,ppt:p.ppt,year,annualizedPremium:p.annualPremium}).sumAssuredOnDeath;
   return {...row,at:year,amount,caption:'મૃત્યુ વીમા રકમ',component:true,flexi:p.id==='flexi'&&year>p.startYear};
  }
  return {...row,at:p.startYear,amount:p.annualIncome,caption:p.id==='flexi'?'દર વર્ષે Flexi જમા':'દર વર્ષે આવક',lifetime:true};
 });
 const total=policies.reduce((s,p)=>s+p.installment,0);
 return {event,year,accident,lines,title:titles[event],total,budget,maxYear};
}
