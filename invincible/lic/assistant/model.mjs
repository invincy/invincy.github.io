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
 const goal=/flexi|utsav|ઉત્સવ|lifelong|lifetime|આજીવન/.test(s)?'flexi':/platinum|maturity|પ્લેટિનમ|મેચ્યોરિટી/.test(s)?'term':/emergency|withdraw|ઉપાડ|ઇમરજન્સી/.test(s)?'cash':'compare';
 const target=s.match(/(?:retire\w*|target|નિવૃત્તિ|upto|upato|up to|સુધીની ઉંમર)[^\d\n]{0,14}(\d{2})(?:\s*[-–]\s*(\d{2}))?/);
 return {age:one(ages),budget:one(amounts),goal,target:target?Number(target[2]||target[1]):''};
}
export function compare({age,budget,target,goal}){
 if(!Number.isInteger(age)||age<18||age>65||!Number.isInteger(budget)||budget<1||budget>1000000||!Number.isInteger(target)||target<=age||target>90)return [];
 const b=globalThis.BimaPlatinumBenefits,choices=[];
 // Compare minimum cover at the longest available payment period for each example.
 const terms=b.validPpts(age).flatMap(ppt=>b.validTerms(age,ppt).map(term=>({ppt,term})));
 terms.sort((a,b)=>Math.abs(age+a.term-target)-Math.abs(age+b.term-target)||b.ppt-a.ppt);
 if(terms.length){
  const p=b.calculate({...b.defaults,...terms[0],age,mode:'monthly',bsa:300000});
  choices.push({...p,id:'term',name:'Bima Platinum',end:age+p.term,source:'LIC rate book · 770',gap:p.installment-budget});
 }
 const ppt=validPpts(age).at(-1);
 if(ppt){
  const p=planFor(age,ppt,500000),rate=premiumFor(age,ppt,p.bsa);
  if(rate){
   const installment=Math.round(rate.annual*1.0325/12);
   const drawAge=Math.max(p.startAge,target-5),end=Math.max(target,drawAge+1);
   const ledger={firstYear:p.startYear,lastYear:end-age,annualIncome:p.annualIncome};
   const before=flexiLedger(ledger).find(r=>r.year===drawAge-age);
   const draw=Math.floor(before.maxDraw/1000)*1000;
   const rows=flexiLedger({...ledger,goals:[{id:'example',year:drawAge-age,requested:draw}]});
   const death=protectionAmounts({bsa:p.bsa,ppt,year:ppt,annualizedPremium:rate.annual});
   choices.push({...p,id:'flexi',name:'Jeevan Utsav Flexi',end,drawAge,draw,rows,before,after:rows.find(r=>r.year===drawAge-age),last:rows.at(-1),death:death.deathBenefit,installment,annualPremium:rate.annual,totalPremium:installment*12*ppt,source:rate.source,indicative:rate.status!=='source-backed',gap:installment-budget});
  }
 }
 const preferred=goal==='cash'?'flexi':goal;
 return choices.sort((a,b)=>Number(a.gap>0)-Number(b.gap>0)||Number(b.id===preferred)-Number(a.id===preferred)||a.gap-b.gap);
}
