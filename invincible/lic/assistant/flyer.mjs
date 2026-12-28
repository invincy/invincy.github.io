export const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
export const themes=['Saffron & Pine','Midnight Mulberry','Lagoon'];
const palettes=[
 ['#f2e2bb','#e5c47d','#143932','#193f67','#005440','#883b18'],
 ['#211c3b','#422439','#fff5e6','#9acbff','#82e8c2','#ffb97e'],
 ['#e6f3f1','#b7d9dc','#0c3245','#154c91','#006655','#973f22']
];
// Each row of art.webp holds payment, stop, income, booster, benefit and family.
export function render(canvas,p,budget,theme=0,art=null){
 const g=canvas.getContext('2d'),[base,end,ink,blue,green,rust]=palettes[theme];
 const flex=p.id==='flexi',stop=p.age+p.ppt,night=theme===1,lagoon=theme===2;
 const family=p.id==='family',regular=p.id==='regular',special=family||regular||flex;
 const plan=p.name+'  /  '+(family?'733':flex||regular?'771':'770');
 const cover=flex||regular?'આજીવન કવર':p.term+' વર્ષ જીવન વીમો';
 const sum='મૂળ વીમો '+rs(p.bsa),price=rs(p.installment);
 canvas.width=1200;canvas.height=1680;
 const bg=g.createLinearGradient(0,0,800,1680);
 bg.addColorStop(0,base);bg.addColorStop(1,end);
 g.fillStyle=bg;g.fillRect(0,0,1200,1680);
 function text(s,x,y,size,color=ink,max=1080,align='left',font='system-ui'){
  g.font='700 '+size+'px '+font+', "Noto Sans Gujarati", sans-serif';
  g.fillStyle=color;g.textAlign=align;g.fillText(String(s),x,y,max);
 }
 const mid=(s,x,y,n,c,w)=>text(s,x,y,n,c,w,'center');
 function shape(points,c){
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
  g.closePath();g.fillStyle=c;g.fill();
 }
 function down(x,y,h,w,c){
  const b=y+h,a=b-Math.min(h*.43,w*.74);
  shape([[x-w/2,y],[x+w/2,y],[x+w/2,a],[x+w*.86,a],[x,b],[x-w*.86,a],[x-w/2,a]],c);
 }
 function ticks(x,right,n,y,c){
  const step=(right-x)/n;
  for(let i=0;i<n;i++)down(x+i*step,y,63,Math.min(13,step*.42),c);
 }
 function axis(y,xs,c=ink){
  g.fillStyle=c;g.fillRect(xs[0],y-2,xs.at(-1)-xs[0],4);
  for(const x of xs){g.beginPath();g.arc(x,y,10,0,Math.PI*2);g.fill()}
 }
 function icon(i,x,y,w){
  if(art)g.drawImage(art,i*360,theme*360,360,360,x-w/2,y-w/2,w,w);
 }
 function shield(x,y,k,edge){
  if(!art)return;
  g.save();g.translate(x,y);g.scale(k,k);g.beginPath();g.moveTo(0,-224);
  g.quadraticCurveTo(102,-165,221,-156);g.lineTo(213,-14);
  g.quadraticCurveTo(206,145,0,229);g.quadraticCurveTo(-206,145,-213,-14);
  g.lineTo(-221,-156);g.quadraticCurveTo(-102,-165,0,-224);
  g.fillStyle=lagoon?'#e3f5f3':night?'#d9daed':'#f9edcb';g.fill();
  g.save();g.clip();icon(5,0,36,441);g.restore();g.strokeStyle=edge;g.lineWidth=12;g.stroke();g.restore();
 }
 // Shared policy lanes. All cash labels originate in the policy model.
 if(p.story){
  const {lines,title,year,total,accident,event}=p.story,pair=lines.length===2;
  const accent=night?'#ffcf88':lagoon?'#157672':'#926222';
  shield(962,217,.84,night?'#f3c38a':lagoon?'#438582':'#c49344');
  text(pair?'જીવનસાથી   /   બે અલગ પૉલિસી':'LIC   /   '+plan,64,86,37,blue,665);
  text(title,60,194,67,ink,673);
  text(event==='survive'?'બંનેની પૉલિસી ચાલુ રહે તો':'પૉલિસી વર્ષ '+year+' પૂરું થાય તે પહેલાં',64,267,38,ink,668);
  text('શરૂઆતમાં દર મહિને',64,350,31,blue);
  text('≈ '+rs(total),62,426,66,blue,400);
  if(total>budget)text('બજેટથી '+rs(total-budget)+' વધુ',472,413,29,rust,393);
  function marker(x,y){
   g.save();g.translate(x,y);g.fillStyle=rust;
   if(accident){
    shape([[-35,21],[0,-39],[35,21]],rust);
    g.fillStyle=base;g.fillRect(-3,-17,6,19);g.fillRect(-3,7,6,6);
   }else{
    g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-62,-21,-14,-44,0,-20);
    g.bezierCurveTo(14,-44,62,-21,0,22);g.fill();
    g.strokeStyle=base;g.lineWidth=4;g.beginPath();g.moveTo(-21,-6);g.lineTo(-7,-6);g.lineTo(-3,-15);g.lineTo(4,2);g.lineTo(8,-6);g.lineTo(20,-6);g.stroke();
   }
   g.restore();
  }
  function lane(r,top){
   const q=r.p,start=92,right=1090,y=top+181;
   const span=q.term||Math.max(q.startYear+5,year+2),x=t=>start+(right-start)*t/span;
   const at=x(r.at),hit=x(year-.25);
   text(r.role+'  /  '+q.name,62,top+43,39,ink,700);
   text('ઉંમર '+q.age+'  •  '+rs(q.bsa),1138,top+42,30,ink,406,'right');
   text('≈ '+rs(q.installment)+' દર મહિને  ·  PPT '+q.ppt,64,top+103,33,blue,545);
   text(r.died?'અવસાન પછી પ્રીમિયમ નહીં':event==='survive'?'વર્ષ '+q.ppt+' પછી પ્રીમિયમ પૂરું':r.remaining?'આગળ '+r.remaining+' વર્ષ પ્રીમિયમ ચાલુ':'પ્રીમિયમ પૂરું',1137,top+103,33,r.died?rust:blue,510,'right');
   const end=r.component?hit:right;
   axis(y,[start,end],ink);
   for(let j=0;j<r.paid;j++)down(x(j),y-52,43,Math.min(11,(right-start)/span*.34),blue);
   if(r.died)marker(hit,y);
   else if(event!=='survive'){g.fillStyle=rust;g.fillRect(hit-3,y-51,6,70)}
   if(r.income)for(let j=r.from;j<=r.to;j++)down(x(j),y+15,55,Math.min(13,(right-start)/span*.42),green);
   if(r.booster)down(x(r.boostYear),y+12,100,26,accent);
   if(r.lifetime)for(let j=q.startYear;j<=span;j++)down(x(j),y+15,61,10,green);
   if(!r.lifetime)down(at,y+24,107,44,green);
   icon(r.died?1:0,128,top+385,129);
   const timing=r.component?'મૃત્યુ સમયે':r.lifetime?'વર્ષ '+r.at+'થી':'વર્ષ '+r.at;
   text(timing+'  ·  '+r.caption,1138,top+366,32,ink,526,'right');
   text(rs(r.amount),1138,top+444,61,green,490,'right');
   const annual=r.income&&r.from<=r.to;
   const detail=r.component?'વધારામાં':annual?'વર્ષ '+r.from+'–'+r.to+' દર વર્ષે':r.lifetime?'કવર':r.died?'વાર્ષિક હપ્તા':'કુલ પ્રીમિયમ';
   text(detail,222,top+365,31,ink,370);
   text(r.component?'જમા થયેલા GA':annual?rs(r.income):r.lifetime?'આજીવન':r.died?'બાકી નથી':rs(q.totalPremium),222,top+424,42,green,355);
   if(r.booster)text('વર્ષ '+r.boostYear+' • બૂસ્ટર '+rs(r.booster),222,top+475,28,accent,535);
   if(r.flexi)text('+ બાકી Flexi રિઝર્વ',222,top+471,28,green,400);
  }
  lane(lines[0],pair?474:530);
  if(pair){
   g.fillStyle=accent;g.fillRect(64,981,1072,2);
   lane(lines[1],1001);
  }else{
   const r=lines[0];
   icon(2,212,1270,253);
   text(accident?'DAB હોય તો શું બદલાય?':r.component?'પરિવારને શું મળશે?':'પરિવારને ક્યારે મળશે?',389,1200,44,ink,743);
   text(accident?'અહીં માત્ર મૂળ પ્લાનનો લાભ છે.':r.component?'મૃત્યુ વીમા રકમ સાથે જમા થયેલા GA.':'વાર્ષિક લાભ લાગુ પડે તો વર્ષગાંઠે મળે.',389,1284,36,green,744);
   text(accident?'રાઇડર અને તેની શરતો LIC પાસે તપાસો.':r.component?'અંતિમ રકમ માટે LICની ગણતરી જરૂરી.':'મુદતની રકમ મૂળ તારીખે મળે.',389,1351,34,ink,744);
  }
  g.fillStyle=accent;g.fillRect(64,1521,1072,2);
  text(accident?'DAB સહિત કોઈ રાઇડરનો લાભ કે ખર્ચ સામેલ નથી.':p.riders?p.riders+' સામેલ નથી • LIC પાસે તપાસો.':'માત્ર મૂળ પ્લાન • રાઇડર, લોન અને વધારાના ચાર્જ સિવાય',64,1581,32,rust,1072);
  text('સૂચક ઉદાહરણ • બધી પૉલિસી ચાલુ હોવી જરૂરી • અંતિમ લાભ અને પાત્રતા LIC પાસે તપાસો.',64,1636,28,ink,1072);
  return;
 }
 const first=flex?p.startAge:stop;
 if(lagoon){
  g.beginPath();g.moveTo(0,0);g.lineTo(1200,0);g.lineTo(1200,335);
  g.quadraticCurveTo(660,510,0,388);g.fillStyle='#103d50';g.fill();
  text('LIC’s '+plan,68,85,40,'#c1ebdf',850);
  text(family?p.end+' વર્ષે મૂળ મેચ્યોરિટી':regular?p.startAge+' વર્ષથી વાર્ષિક આવક':flex?p.end+' વર્ષે અંદાજિત રિઝર્વ':'સમગ્ર મુદતની કુલ ચુકવણી',68,181,47,'#ffffff',730);
  text(rs(family?p.guaranteedMaturity:regular?p.annualIncome:flex?p.last.remaining:p.totalBenefits),63,304,107,'#a2efd3',745);
  text(family?'ભવિષ્યના બોનસ વગર':regular?'Regular Income':flex?'ઉદાહરણ મુજબ ઉપાડ પછી':'વાર્ષિક આવક + બૂસ્ટર + મેચ્યોરિટી',70,365,32,'#e3f2ef',770);
  if(special)shield(960,194,.71,"#a2efd3");else icon(4,965,206,275);icon(0,145,558,165);
  text(price+' દર મહિને',260,553,49,blue,490);
  text(p.ppt+' વર્ષમાં કુલ '+rs(p.totalPremium),260,615,35,ink,490);
  icon(1,831,563,103);text(stop+' વર્ષે',905,553,36,rust);text('પ્રીમિયમ પૂરું',905,609,34);
  if(!special){shield(266,1255,.84,'#267989');mid(cover,266,1488,33,ink,435);text(sum,1120,1488,30,ink,490,'right')}
  else mid(cover+'   •   '+sum,570,479,31);
 }else{
  if(!night){
   g.beginPath();g.moveTo(627,0);g.lineTo(1200,0);g.lineTo(1200,605);
   g.quadraticCurveTo(735,825,663,335);g.fillStyle='#17453d';g.fill();
  }
  text('LIC   /   PLAN '+(family?733:flex||regular?771:770),66,83,31,night?rust:ink);
  text(p.name,62,181,72,ink,560,'left',night?'system-ui':'Georgia,serif');
  text('ઉંમર '+p.age+' વર્ષ',66,268,44);
  if(night){
   text('કુલ પ્રીમિયમ '+rs(p.totalPremium),68,329,34,ink,570);
   icon(0,141,432,150);text(price,248,433,68,blue,345);
   text('મહિને • '+p.ppt+' વર્ષ સુધી',249,491,33,ink,365);icon(1,655,416,110);
  }else{
   text(p.ppt+' વર્ષ પ્રીમિયમ ભરો.',66,350,43,ink,560);
   text(family?p.end+' વર્ષે મેચ્યોરિટી.':regular?p.startAge+' વર્ષથી વાર્ષિક આવક.':flex?first+' વર્ષથી આવક જમા થાય.':'પછી '+p.regularCount+' વર્ષ આવક મેળવો.',66,420,40,ink,570);
   icon(0,142,544,152);text(price,244,552,59,blue);text('દર મહિને',245,607,34);
  }
  shield(933,249,.91,night?'#ecb68b':'#d8ae61');
  mid(cover,965,527,34,'#fff4dc',394);mid(sum,965,579,30,'#fff4dc',370);
 }
 if(night||special){
  const y=night?625:757,right=night?692:lagoon?1100:730;
  ticks(92,right,p.ppt,y-86,blue);axis(y,[92,right],blue);
  text(p.age+' વર્ષે શરૂઆત',68,y+59,33,blue,270);
  text(stop+' વર્ષે પ્રીમિયમ પૂરું',right+15,y+59,33,blue,343,'right');
 }
 if(family||regular){
  const milestone=regular?p.startAge:p.end;
  mid(regular?'આજીવન વાર્ષિક આવક':'મુદત પૂરી થાય ત્યારે',600,912,47,green);
  axis(1000,regular?[123,598,1077]:[123,1077]);
  mid(stop+' વર્ષ',123,976,30);mid(milestone+' વર્ષ',regular?598:1077,976,30);
  if(regular){
   ticks(598,1090,7,1022,green);
   icon(2,805,1190,179);icon(1,158,1117,128);
   text('પ્રીમિયમ પૂરું',60,1252,34,blue);
   mid(p.startAge+' વર્ષથી દર વર્ષે',806,1333,38);
   mid(rs(p.annualIncome),806,1427,81,green);
   text('કુલ પ્રીમિયમ',60,1351,34);text(rs(p.totalPremium),60,1423,54,blue);
   text('જીવિત હોય અને તમામ પ્રીમિયમ ભર્યાં હોય તો • Regular Income વિકલ્પ • Flexi રિઝર્વ નથી',60,1531,30,ink,1080);
  }else{
   icon(1,158,1121,132);text('પ્રીમિયમ પૂરું',62,1253,34,blue);
   down(1077,1022,232,105,green);icon(4,796,1123,184);
   text('કુલ પ્રીમિયમ',62,1344,35);text(rs(p.totalPremium),62,1428,53,blue);
   mid('મૂળ મેચ્યોરિટી',840,1317,39);mid(rs(p.guaranteedMaturity),840,1412,73,green);
   text('મૃત્યુ થાય તો શરતો મુજબ પરિવારને બાકીની પાત્ર વર્ષગાંઠે '+rs(p.annualIncome)+' અને મુદત પૂરી થતાં '+rs(p.deathMaturity),60,1490,29,ink,1080);
   text('મૃત્યુ લાભ અને જીવિત વ્યક્તિની મેચ્યોરિટી અલગ છે • બોનસની ખાતરી નથી',60,1532,29,ink,1080);
  }
 }else if(flex){
  mid(first+' વર્ષથી દર વર્ષે '+rs(p.annualIncome)+' જમા',600,913,48,green);
  mid('બાકી રિઝર્વ પર 5.5% વાર્ષિક ચક્રવૃદ્ધિ',600,973,34);
  axis(1035,[166,600,1034]);
  down(166,1056,72,42,green);down(600,1056,132,75,rust);down(1034,1056,188,88,green);
  icon(2,166,1202,136);icon(0,600,1255,124);icon(4,1034,1303,108);
  mid(p.drawAge+' વર્ષે રિઝર્વ',195,1310,33,ink,330);
  mid(rs(p.before.available),195,1376,49,green,337);
  mid('ઉપાડનું ઉદાહરણ',600,1355,34,rust);
  mid(rs(p.draw),600,1423,52,rust,350);
  mid('બાકી '+rs(p.after.remaining),600,1477,33,ink,358);
  mid(p.end+' વર્ષે રિઝર્વ',1000,1410,32);
  mid(rs(p.last.remaining),1000,1473,50,green,330);
  text('લેખિત વિનંતીથી પૉલિસી વર્ષમાં એક વાર 75% સુધી ઉપાડ • '+stop+' વર્ષે મૃત્યુ લાભ '+rs(p.death)+' + બાકી રિઝર્વ',60,1532,28,ink,1080);
 }else{
  // Anchor the booster to its own annual tick. Timeline spacing is illustrative.
  const y=night?948:760,x=night?102:lagoon?680:391,last=night?1090:lagoon?1090:1030;
  const boost=p.age+p.boosterYear,bx=night?527:lagoon?834:643;
  if(night)text(stop+' વર્ષથી આવક શરૂ',68,827,47,green);
  else{ticks(82,x-35,p.ppt,y-89,blue);text(p.age+' વર્ષ',64,y+60,33)}
  axis(y,night?[x,bx,last]:[82,x,bx,last]);
  for(const [a,v] of [[x,stop],[bx,boost],[last,p.end]])mid(v,a,y-34,36);
  ticks(x,bx,boost-stop,y+21,green);
  ticks(bx,last-48,p.end-boost,y+21,green);
  const years=stop+' થી '+(p.end-1)+' વર્ષ';
  const booster=boost+' વર્ષે બૂસ્ટર',maturity=p.end+' વર્ષે મેચ્યોરિટી';
  if(lagoon){
   icon(2,146,970,143);text(rs(p.regular),243,955,56,green);text(years+', દર વર્ષે',243,1018,34,ink,385);
   down(x,868,135,45,green);down(bx,868,233,71,rust);down(last,782,503,103,green);
   icon(3,876,1196,149);text(rs(p.booster),507,1168,50,rust,278);text(booster,507,1222,33);
   text(maturity,507,1344,35);text(rs(p.maturity),507,1432,73,green,635);
  }else{
   if(!night){
    icon(1,151,1001,109);mid('પ્રીમિયમ પૂરું',151,1115,30,blue);mid(stop+' વર્ષે',151,1164,32,blue);
    text('કુલ પ્રીમિયમ',68,1377,33);text(rs(p.totalPremium),68,1456,57);
   }
   const ax=night?199:385,by=night?1251:1082,cx=night?532:660;
   icon(2,ax,y+182,158);mid(rs(p.regular),ax,y+335,56,green,285);
   mid('દર વર્ષે',ax,y+389,33);mid(years,ax,y+439,30);
   down(bx,y+103,128,72,rust);icon(3,cx,by,143);
   mid(rs(p.booster),cx,by+148,51,rust,296);mid(booster,cx,by+202,32);
   down(last,y+21,night?280:332,108,green);
   icon(4,night?882:990,night?1170:1225,190);
   const mx=night?927:975;
   mid(rs(p.maturity),mx,1382,60,green,360);mid(maturity,mx,1445,34);
  }
  text('તમામ પ્રીમિયમ સમયસર ભર્યાનું અને '+boost+' વર્ષે બૂસ્ટર લીધાનું ઉદાહરણ • સમયરેખા પ્રમાણસર નથી.',60,1540,29);
 }
 g.fillStyle=ink;g.fillRect(60,1560,1080,1);
 text((p.gap>0?'બજેટ '+rs(budget)+' કરતાં '+rs(p.gap)+' વધુ દર મહિને • ':'')+(p.indicative?'સૂચક દર • ':'')+'અંતિમ ક્વોટ LIC પાસેથી લો.',60,1606,30,p.gap>0?rust:ink);
 text(p.riders?'માત્ર મૂળ પ્લાન • '+p.riders+' સામેલ નથી • પાત્રતા અને વધારાનું પ્રીમિયમ LIC પાસે તપાસો':'ઉદાહરણ માત્ર • પૉલિસી ચાલુ હોવી જરૂરી • વધારાના ચાર્જ અને રાઇડર સામેલ નથી',60,1652,28);
}
