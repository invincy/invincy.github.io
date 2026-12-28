import {computePlan,eligibleTerms} from '../jeevan-lakshya/benefits.mjs';
import {evidence,localGoal} from './insight.mjs?v=4';
import '../bima-platinum/premium-rates.js';
import '../bima-platinum/benefits.js';
import {premiumFor} from '../jeevan-utsav/premium.mjs';
import {planFor,validPpts} from '../jeevan-utsav/eligibility.mjs';
import {flexiLedger} from '../jeevan-utsav/flexiLedger.mjs';
import {protectionAmounts} from '../jeevan-utsav/protection-model.mjs';

const one=values=>new Set(values).size===1?values[0]:'';
export function readNeeds(input){
 const s=input.toLowerCase().replace(/(retirement|upato|upto|up to|retire at|target)\s+age\b/g,'$1').replace(/[૦-૯०-९]/g,d=>String(d.charCodeAt(0)-(d>='૦'?0xae6:0x966))).replace(/(?<=\d),(?=\d)/g,'');
 const ages=[...s.matchAll(/(?:\bage\b|ઉંમર|ઉમર|उम्र|i am|i'm|મારી ઉંમર)\s*(?:is|છે|:|-)?\s*(\d{2})(?!\d|\s*[-–]\s*\d)/g)].map(m=>+m[1]);
 if(!ages.length)for(const m of s.matchAll(/\b(\d{2})\s*(?:years? old|yrs? old|y\/o|વર્ષનો|વર્ષની|साल का)/g))ages.push(+m[1]);
 const monthly='(?:every month|monthly|per month|/mo|p\\.?m\\.?\\b|mahine|mahina|દર મહિને|મહિને|માસિક|महीने|महीना|मासिक)';
 const amounts=[];
 for(const m of s.matchAll(/(?:^|[^\d.])(\d{1,7}(?:\.\d+)?)\s*(k\b|thousand|હજાર|हजार)?(?![\d.])/g)){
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
export function compare({age,budget,target,goal,secondary,shortlist=[]}){
 if(!Number.isInteger(age)||age<18||age>65||!Number.isInteger(budget)||budget<1||budget>1000000||!Number.isInteger(target)||target<=age||target>90)return [];
 const b=globalThis.BimaPlatinumBenefits,choices=[];
 function best(rows){
  const fit=rows.filter(r=>r.installment<=budget);
  return (fit.length?fit:rows).sort((a,b)=>Math.abs(a.end-target)-Math.abs(b.end-target)||a.installment-b.installment)[0];
 }
 function add(p){if(p)choices.push({...p,target,gap:p.installment-budget})}
 const terms=[];
 for(const ppt of b.validPpts(age))for(const term of b.validTerms(age,ppt)){
  if(!globalThis.BIMA_PREMIUM_RATES?.[ppt]?.[age]?.[term])continue;
  const p=b.calculate({...b.defaults,ppt,term,age,mode:'monthly',bsa:300000});
  terms.push({...p,id:'term',name:'Bima Platinum',end:age+term,source:'LIC rate book · 770'});
 }
 add(best(terms));
 const family=[];
 for(const term of eligibleTerms(age)){
  const p=computePlan({age,term,sumAssured:200000});
  if(!p.modes?.monthly)continue;
  family.push({...p,id:'family',name:'Jeevan Lakshya',bsa:p.sumAssured,installment:p.modes.monthly,
   totalPremium:p.modes.monthly*12*p.ppt,end:age+term,indicative:true,source:'733 • indicative monthly matrix'});
 }
 add(best(family));
 const options=validPpts(age).map(ppt=>{
  const rate=premiumFor(age,ppt,500000);
  if(!rate)return null;
  return {...planFor(age,ppt,500000),rate,installment:Math.round(rate.annual*1.0325/12)};
 }).filter(Boolean).sort((a,b)=>Number(a.installment>budget)-Number(b.installment>budget)||
   Number(a.startAge>target)-Number(b.startAge>target)||a.installment-b.installment);
 if(options.length){
  const {rate,...p}=options[0],ppt=p.ppt;
  const common={...p,annualPremium:rate.annual,totalPremium:p.installment*12*ppt,source:rate.source,indicative:rate.status!=='source-backed'};
  const death=protectionAmounts({bsa:p.bsa,ppt,year:ppt,annualizedPremium:rate.annual}).deathBenefit;
  if(goal==='income'&&secondary!=='cash'){
   add({...common,id:'regular',name:'Jeevan Utsav Regular',end:p.startAge,death});
  }else{
   const drawAge=Math.max(p.startAge,target-5),end=Math.max(target,drawAge+1);
   const ledger={firstYear:p.startYear,lastYear:end-age,annualIncome:p.annualIncome};
   const before=flexiLedger(ledger).find(r=>r.year===drawAge-age);
   const draw=Math.floor(before.maxDraw/1000)*1000;
   const rows=flexiLedger({...ledger,goals:[{id:'example',year:drawAge-age,requested:draw}]});
   add({...common,id:'flexi',name:'Jeevan Utsav Flexi',end,drawAge,draw,rows,before,after:rows.find(r=>r.year===drawAge-age),last:rows.at(-1),death});
  }
 }
 // The model can break ties only between affordable goal matches.
 const preference=p=>shortlist.includes(p.id)&&p.gap<=0&&matches(p.id,goal)?shortlist.indexOf(p.id):3;
 return choices.sort((a,b)=>Number(a.gap>0)-Number(b.gap>0)||Number(matches(b.id,goal))-Number(matches(a.id,goal))||
  Number(matches(b.id,secondary))-Number(matches(a.id,secondary))||preference(a)-preference(b)||
  Math.abs(a.end-target)-Math.abs(b.end-target)||a.installment-b.installment);
}
