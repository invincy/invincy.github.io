import {readNeeds,compare} from './model.mjs?v=3';
import {render,rs,themes} from './flyer.mjs?v=3';
const $=id=>document.getElementById(id);
let serial=0,active,worker,engine,theme=0,revision=0;
const sheet=new Image();
let art;
const styles=themes.map((name,index)=>{
 const b=document.createElement('button'),thumb=document.createElement('canvas'),label=document.createElement('span');
 thumb.setAttribute('aria-hidden','true');label.textContent=name;b.append(thumb,label);
 b.onclick=()=>{if(theme!==index){theme=index;showDesign()}};
 $('styles').append(b);return {b,thumb};
});
function showDesign(){
 const checked=$('ok').checked;
 revoke();
 styles.forEach(({b},i)=>b.setAttribute('aria-pressed',String(i===theme)));
 $('flyer').getContext('2d').drawImage(styles[theme].thumb,0,0);
 $('flyer').setAttribute('aria-label',active.name+' • '+themes[theme]);
 if(checked){$('ok').checked=true;$('ok').onchange()}
}
function drawAll(){
 for(const [i,{thumb}] of styles.entries())render(thumb,active,+$('budget').value,i,art);
 showDesign();
}
sheet.onload=()=>{art=sheet;if(active)drawAll()};
sheet.src=new URL('./art.webp',import.meta.url).href;
const say=msg=>$('status').textContent=msg;
function revoke(){
 revision++;
 if($('save').hasAttribute('href'))URL.revokeObjectURL($('save').href);
 $('save').removeAttribute('href');$('save').hidden=true;
 $('preview').removeAttribute('src');$('preview').hidden=true;$('flyer').hidden=false;
 $('notice').textContent='';$('share').disabled=true;$('ok').checked=false;
}
function clear(){
 revoke();theme=0;
 for(const {thumb} of styles)thumb.width=1;
 serial++;worker?.terminate();worker=null;
 $('details').reset();$('result').hidden=true;$('photo').value='';
 $('flyer').getContext('2d').clearRect(0,0,1200,1680);
 $('offers').replaceChildren();$('ok').checked=false;active=null;
 for(const id of ['warning','reason','numbers','notice'])$(id).textContent='';
 say('ઉંમર કે બજેટ ન લખ્યું હોય તો નીચે ભરો.');
}
$('reset').onclick=clear;
$('details').onsubmit=e=>e.preventDefault();
function select(p,{age,target,budget,goal}){
 revoke();active=p;
 for(const b of $('offers').children)b.setAttribute('aria-pressed',String(b.dataset.id===p.id));
 const flex=p.id==='flexi';
 $('warning').textContent=[p.gap>0?'બજેટ કરતાં '+rs(p.gap)+' વધુ દર મહિને.':'',p.indicative?'સૂચક દર છે. LIC ક્વોટથી ચકાસો.':'',goal==='cash'||flex?(flex?'ઉંમર '+p.startAge+' પહેલાં Flexi રિઝર્વ ઉપલબ્ધ નથી.':'નિયત ચુકવણી એ ગમે ત્યારે ઉપાડી શકાય તેવી રકમ નથી.'):'',target!==p.end?'લક્ષ્ય '+target+' વર્ષ છે. આ ઉદાહરણ '+p.end+' વર્ષ સુધીનું છે.':''].filter(Boolean).join(' ');
 $('reason').textContent=flex?'આજીવન કવર અને જમા થતી આવક. ઉપાડ ફક્ત એક ઉદાહરણ છે.':'નિયત વાર્ષિક આવક, બૂસ્ટર અને મેચ્યોરિટી. આજીવન કવર નથી.';
 $('numbers').textContent=[
 'ઉંમર '+age+' • બજેટ '+rs(budget)+' • લક્ષ્ય '+target+(!$('target').value?' (ધારેલું)':''),
 'મૂળ વીમો '+rs(p.bsa)+' • '+p.ppt+' વર્ષ પ્રીમિયમ',
 'વાર્ષિક આધાર '+rs(p.annualPremium)+(flex?' × 1.0325 ÷ 12':' × 0.0861')+' ≈ '+rs(p.installment),
 rs(p.installment)+' × 12 × '+p.ppt+' = '+rs(p.totalPremium),
 flex?'ઉપાડની મર્યાદા '+rs(Math.floor(p.before.maxDraw))+' • પછી બાકી '+rs(p.after.remaining):rs(p.regular)+' × '+p.regularCount+' + '+rs(p.booster)+' + '+rs(p.maturity)+' = '+rs(p.totalBenefits),
 'Agent • standard life • no riders or extra charges • '+p.source,
 'બંને પ્લાન માટે ન્યૂનતમ વીમા રકમ. 770 માટે લક્ષ્યની નજીકની મેચ્યોરિટી અને લાંબી ચુકવણી મુદત, 771 માટે સૌથી લાંબી ચુકવણી મુદત.'].join('\n');
 drawAll();
}
function update(){
 revoke();
 $('result').hidden=true;active=null;
 if(!$('details').checkValidity())return;
 const age=+$('age').value,budget=+$('budget').value,target=+$('target').value||Math.max(60,age+20),goal=$('goal').value;
 if(target<=age){say('લક્ષ્ય ઉંમર હાલની ઉંમર કરતાં વધુ હોવી જોઈએ.');return}
 const inputs={age,budget,target,goal},plans=compare(inputs);
 $('offers').replaceChildren();
 if(!plans.length){say('આ ઉંમરે આ બે પ્લાન માટે ગણતરી ઉપલબ્ધ નથી. LIC ક્વોટ લો.');return}
 say(plans.every(p=>p.gap>0)?'બતાવેલ કોઈ ઉદાહરણ બજેટમાં નથી.':'પ્લાન પસંદ કરો અને વાંચેલી વિગતો તપાસો.');
 for(const p of plans){
  const b=document.createElement('button'),price=document.createElement('b');
  b.dataset.id=p.id;b.textContent=p.name;price.textContent='≈ '+rs(p.installment);b.append(price);b.onclick=()=>select(p,inputs);$('offers').append(b);
 }
 $('result').hidden=false;select(plans[0],inputs);
}
$('details').oninput=()=>{serial++;if(worker){worker.terminate();worker=null}update()};
function load(){
 if(!engine)engine=new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';
  s.onload=resolve;s.onerror=()=>{engine=null;reject(Error('OCR'))};document.head.append(s);
 });
 return engine;
}
async function scan(file){
 clear();const id=serial,lang=$('lang').value;
 let reader,timer;
 say('ફોટો વાંચીએ છીએ…');
 try{
  if(file.size>16000000||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error('file');
  const img=await createImageBitmap(file),c=document.createElement('canvas');
  const scale=Math.min(2,1440/img.width,3600/img.height);
  c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);
  const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);img.close();
  const pixels=ctx.getImageData(0,0,c.width,c.height),data=pixels.data;
  let dark=0;
  for(let i=0;i<data.length;i+=16)if(data[i+1]<100)dark++;
  const invert=dark>data.length/32;
  for(let i=0;i<data.length;i+=4){
   let v=(data[i]+2*data[i+1]+data[i+2])/4;if(invert)v=255-v;
   data[i]=data[i+1]=data[i+2]=128+(v-128)*1.45;
  }
  ctx.putImageData(pixels,0,0);
  if(id!==serial)return;
  timer=setTimeout(()=>{if(id===serial){serial++;reader?.terminate();worker=null;say('સમય પૂરો થયો. ફરી પ્રયત્ન કરો અથવા વિગતો ભરો.')}},90000);
  await load();if(id!==serial)return;
  reader=await window.Tesseract.createWorker(lang.split('+'),1,{logger:m=>{
   if(id===serial&&m.status==='recognizing text')say('ફોટો વાંચીએ છીએ… '+Math.round(m.progress*100)+'%');
  }});
  if(id!==serial)return;worker=reader;
  await reader.setParameters({tessedit_pageseg_mode:'6'});
  const {data:{text}}=await reader.recognize(c);
  if(id!==serial)return;
  const needs=readNeeds(text);
  for(const key in needs)$(key).value=needs[key];
  say('ફોટો વાંચ્યો. ખૂટતી ઉંમર અથવા માસિક બજેટ ભરો.');update();
 }catch{if(id===serial)say('ફોટો વાંચી શકાયો નથી. નેટવર્ક તપાસો, ચેટ ક્રોપ કરો અથવા વિગતો ભરો.')}
 finally{clearTimeout(timer);if(id===serial)worker=null;reader?.terminate()}
}
$('photo').onchange=e=>{const file=e.target.files[0];if(file)scan(file)};
$('sample').onclick=()=>{
 const c=document.createElement('canvas');c.width=780;c.height=300;
 const g=c.getContext('2d');g.fillStyle='#222';g.fillRect(0,0,780,300);g.fillStyle='white';g.font='36px sans-serif';
 ['Age 30','Monthly budget 2000','Retirement age 60','Emergency withdrawal'].forEach((s,i)=>g.fillText(s,38,58+i*65));
 c.toBlob(scan);
};
$('ok').onchange=()=>{
 if(!$('ok').checked){revoke();return}
 const current=active,token=revision;
 $('flyer').toBlob(blob=>{
  if(token!==revision||!blob||!$('ok').checked||current!==active||!$('save').hidden)return;
  const url=URL.createObjectURL(blob);
  $('save').href=url;$('save').download='LIC-'+current.id+'-'+themes[theme].replace(/[^a-z]+/gi,'-')+'.png';$('save').hidden=false;
  $('preview').src=url;$('preview').hidden=false;$('flyer').hidden=true;
  $('notice').textContent='ફોટો સેવ કરવા ઉપરના ચિત્રને દબાવી રાખી શકો છો.';
  $('share').disabled=false;
  $('share').onclick=async()=>{
   const files=[new File([blob],$('save').download,{type:'image/png'})];
   try{if(navigator.canShare({files}))await navigator.share({files});else $('save').click()}catch(e){if(e.name!=='AbortError')$('notice').textContent='PNG ડાઉનલોડ કરો.'}
  };
 },'image/png');
};
$('share').hidden=!navigator.canShare;
