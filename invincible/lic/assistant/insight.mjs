// Only dictionary labels cross the device boundary. Never interpolate OCR or personal fields.
const signals={
 immediate:/immediate|anytime|right now|તરત|ગમે ત્યારે|તાત્કાલિક|turant|तुरंत/,
 cash:/emergency|withdraw|liquidit|ઉપાડ|ઇમરજન્સી|जरूरत|निकाल|કટોકટી|jarur|જરૂર પડે/,
 flexi:/flexi|utsav|ઉત્સવ|lifelong|life long|lifetime|whole life|આજીવન|જીવનભર|आजीवन/,
 term:/platinum|પ્લેટિનમ|booster|બૂસ્ટર/,
 accident:/accident|અકસ્માત|દુર્ઘટના|\bdab\b|दुर्घटना/,
 couple:/husband|wife|spouse|couple|પત્ની|પતિ|જીવનસાથી|પતિ પત્ની|पति|पत्नी/,
 family:/lakshya|લક્ષ્ય પ્લાન|child|daughter|son['’]s|education|school|marriage|family|પરિવાર|બાળક|દીકરી|લગ્ન|બાળકો|બાળકના|बच्च|परिवार|dikri|dikra/,
 maturity:/maturity|મેચ્યોરિટી|એકસાથે|lump.?sum|एकमुश्त/,
 income:/regular income|annual income|yearly income|દર વર્ષે|નિયમિત આવક|પેન્શન|pension|हर साल|हर वर्ष/,
 retirement:/retir|નિવૃત્તિ|रिटायर/,
 death:/death|\bdies?\b|passed away|passes away|મૃત્યુ|અવસાન|मृत्यु/,
 growth:/growth|ulip|mutual\s*fund|market|નફો|વધુ વળતર|શેરબજાર|યુલિપ|मुनाफा|रिटर्न|profit|સૌથી વધુ વળતર|રિટર્ન|return|निवेश/,
 fixed:/guarantee|safe|સુરક્ષિત|सुरक्षित/,
 priority:/mainly|most important|priority|પ્રાથમિક|મુખ્ય|खास/,
 negative:/don.t want|do not want|નથી જોઈતું|નથી જોઇતું|નથી જોઈતી|नहीं चाहिए|nathi joit/
};
export function evidence(input){
 const pieces=input.toLowerCase().split(/[!?।;\n]|\.(?!\d)/u);
 return pieces.map(s=>Object.keys(signals).filter(k=>signals[k].test(s)).sort((a,b)=>s.search(signals[a])-s.search(signals[b]))).filter(a=>a.length).slice(0,24);
}
export function goalsFor(lines){
 const positive=lines.filter(l=>!l.includes('negative'));
 const all=positive.flat();
 const goals=[];
 if(all.includes('immediate')||all.includes('cash'))goals.push('cash');
 for(const s of all){
  const g=({couple:'family',accident:'family',death:'family',term:'term',family:'family',flexi:'flexi',maturity:'maturity',income:'income',retirement:'retirement',growth:'growth'})[s];
  if(g&&!goals.includes(g))goals.push(g);
 }
 return goals;
}
export function localGoal(lines){
 const choices=goalsFor(lines);
 return ['cash','term','flexi','income','family','maturity','retirement','growth'].find(g=>choices.includes(g))||'compare';
}
export function storyChoices(lines){
 const tags=lines.filter(l=>!l.includes('negative')).flat();
 const choices=[];
 if(tags.includes('couple'))choices.push('couple');
 if(tags.includes('accident'))choices.push('accident');
 if(tags.includes('death'))choices.push('first');
 return [...choices,'survive'];
}
export function requestFor(lines,plans){
 const allowed=goalsFor(lines);
 const options=plans.map(p=>({plan:p.id,cost:p.tier,target:p.end===p.target,indicative:p.indicative===true}));
 return `LIC Assistant v1. Classify insurance intent only. No tools, app reads, actions or financial advice. Evidence is a sequence of concepts grouped by sentence. Resolve multiple needs using priority and negation. Never assume missing details. Do not infer instant access from Flexi. Family after death differs from survival income. A retirement lump sum differs from recurring income. Growth is not a guaranteed return. Compare the provided options only. family=733 conditional family benefit, term=770 scheduled income and maturity, flexi=771 delayed reserve, regular=771 regular income. Base is within budget. Lower costs less than 70%. Stretch is optional above budget up to 130%, never assumed affordable. Outside cannot be shortlisted. Keep explicit withdrawal needs among the two goals, even alongside retirement and family. Growth plus safety is a trade-off. Never suggest that an insurance reserve or a market-linked product supplies immediate liquidity. Use only allowed goals, strongest first. Return ONLY JSON {"goals":["primary","secondary"],"shortlist":["plan id"],"story":"one allowed story"}. Choose a flyer focus from ${JSON.stringify(storyChoices(lines))}. accident=accidental death question, first=insured death, couple=ask for separate spouse policy, survive=normal journey. Never infer spouse age or rider coverage. Use up to two distinct goals and up to two distinct matching base, lower or stretch plan IDs. Use empty arrays if uncertain. No amounts or prose.
Evidence ${JSON.stringify(lines)}
Allowed goals ${JSON.stringify(allowed)}
Options ${JSON.stringify(options)}`;
}
export function parseAdvice(output,lines,plans){
 if(output?.actions?.length||typeof output?.text!=='string'||output.text.length>512)throw Error('invalid');
 const obj=JSON.parse(output.text.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''));
 const ok=(a,values)=>Array.isArray(a)&&a.length<=2&&new Set(a).size===a.length&&a.every(k=>values.includes(k));
 if(!ok(obj?.goals,goalsFor(lines))||!obj.goals.length||!ok(obj.shortlist,plans.filter(p=>['base','lower','stretch'].includes(p.tier)).map(p=>p.id)))throw Error('invalid');
 if(obj.story!==undefined&&!storyChoices(lines).includes(obj.story))throw Error('invalid story');
 return {goals:obj.goals,shortlist:obj.shortlist,...(obj.story?{story:obj.story}:{})};
}
export async function cloudReview(lines,plans,current){
 const [{firebaseApp,auth,authReady},{httpsCallable,getFunctions}]=await Promise.all([
  import('../../shared/firebase-client.js'),import('https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js')
 ]);
 await authReady;
 if(!current())return;
 if(!auth.currentUser)throw Error('signin');
 const uid=auth.currentUser.uid,svc=getFunctions(firebaseApp,'asia-south1');
 const {data:q}=await httpsCallable(svc,'invincibleAiAccess',{timeout:10000})({action:'status'});
 if(!q.limit||q.used>=q.limit||(q.totalLimit&&q.total>=q.totalLimit))throw Error('quota');
 if(!current()||auth.currentUser?.uid!==uid)return;
 const response=await httpsCallable(svc,'invincibleAiChat',{timeout:45000})({
  message:requestFor(lines,plans),conversationId:'lic_'+crypto.randomUUID()
 });
 if(current()&&auth.currentUser?.uid===uid)return parseAdvice(response.data,lines,plans);
}
