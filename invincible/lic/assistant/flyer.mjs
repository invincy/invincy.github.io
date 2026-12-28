export const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
export function render(canvas,p,budget){
 const g=canvas.getContext('2d'),ink='#102f51',blue='#105db5',green='#00816b',red='#b93829',soft='#425e77';
 const flex=p.id==='flexi',stop=p.age+p.ppt;
 g.fillStyle='white';g.fillRect(0,0,1080,1440);
 function text(str,x,y,n,c=ink,a='left',weight=650,w=950){
  g.font=weight+' '+n+'px system-ui, "Noto Sans Gujarati", sans-serif';g.textAlign=a;g.fillStyle=c;g.fillText(str,x,y,w);
 }
 function line(x,y,X,Y,c,width=4){
  g.beginPath();g.strokeStyle=c;g.lineWidth=width;g.lineCap='round';g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
 }
 function arrow(x,y,X,Y,c,size=12){
  line(x,y,X,Y,c,size*.32);const a=Math.atan2(Y-y,X-x);
  for(const dir of [-1,1])line(X,Y,X-size*Math.cos(a+dir*.56),Y-size*Math.sin(a+dir*.56),c,size*.32);
 }
 function node(x,y){g.fillStyle=ink;g.beginPath();g.arc(x,y,10,0,Math.PI*2);g.fill()}
 const center=(s,y,n,c)=>text(s,540,y,n,c,'center');
 text('LIC  /  '+(flex?'771':'770'),64,78,31,blue);text('ઉંમર '+p.age+' વર્ષ',1016,78,31,soft,'right');
 text(p.name,64,160,62);text('મૂળ વીમો '+rs(p.bsa),64,217,34,soft);
 center('અંદાજે '+rs(p.installment)+' મહિને  ×  '+p.ppt+' વર્ષ',310,46,blue);
 line(90,436,990,436,ink);
 for(let i=0;i<p.ppt;i++)arrow(90+i*430/p.ppt,356,90+i*430/p.ppt,418,blue);
 node(90,436);node(520,436);node(990,436);
 text(p.age+' વર્ષે શરૂઆત',70,499,32);
 text(stop+' વર્ષે પ્રીમિયમ પૂરું',520,499,32,ink,'center');
 text((flex?p.startAge:p.end)+' વર્ષે',1012,499,32,ink,'right');
 text(flex?'પ્રથમ જમા':'મેચ્યોરિટી',986,399,34,green,'right');
 if(flex){
  center(p.startAge+' વર્ષથી દર વર્ષે '+rs(p.annualIncome)+' જમા',600,45,green);
  center('બાકી રિઝર્વ પર 5.5% વાર્ષિક ચક્રવૃદ્ધિ',658,33,soft);
  center(p.drawAge+' વર્ષે રિઝર્વ  '+rs(p.before.available),754,44,ink);
  arrow(490,790,280,872,red,24);arrow(590,790,800,872,green,15);
  text('ઉપાડનું ઉદાહરણ',270,929,33,red,'center');text(rs(p.draw),270,997,53,red,'center');
  text('બાકી રિઝર્વ',810,929,33,green,'center');text(rs(p.after.remaining),810,997,53,green,'center');
  arrow(810,1022,810,1070,green,14);
  center('બીજો ઉપાડ ન કરો તો '+p.end+' વર્ષે રિઝર્વ '+rs(p.last.remaining),1136,39,green);
  center('લેખિત વિનંતીથી પૉલિસી વર્ષમાં એક વાર 75% સુધી ઉપાડ',1198,29,soft);
  arrow(70,1246,1006,1246,blue,17);
  center('આજીવન કવર • '+p.ppt+' વર્ષનાં પ્રીમિયમ પછી '+rs(p.death)+' + બાકી રિઝર્વ',1303,32,blue);
 }else{
  center(stop+' થી '+(p.end-1)+' વર્ષ સુધી દર વર્ષે '+rs(p.regular),618,44,green);
  line(100,683,972,683,green);
  for(let i=0;i<p.regularCount;i++){const x=100+872*i/p.regularCount;arrow(x,690,x,746,green,12)}
  const bx=100+872*5/p.regularCount;
  arrow(bx,763,bx,850,blue,21);arrow(972,693,972,1000,green,30);
  text((p.age+p.boosterYear)+' વર્ષે વધારાનું બૂસ્ટર',90,930,37,blue);text(rs(p.booster),90,999,56,blue);
  text(p.end+' વર્ષે મેચ્યોરિટી',985,1071,36,green,'right');text(rs(p.maturity),985,1140,57,green,'right');
  center('કુલ પ્રીમિયમ '+rs(p.totalPremium)+'    •    કુલ ચુકવણી '+rs(p.totalBenefits),1227,34,ink);
  center('મુદત દરમિયાન જીવન વીમો • તમામ પ્રીમિયમ સમયસર ભર્યાનું ઉદાહરણ',1300,30,soft);
 }
 center((p.gap>0?'બજેટ '+rs(budget)+' કરતાં '+rs(p.gap)+' વધુ દર મહિને  •  ':'')+(p.indicative?'સૂચક દર • ':'')+'અંતિમ ક્વોટ LIC પાસેથી લો.',1364,28,p.gap>0?red:soft);
 center('ઉદાહરણ માત્ર • પૉલિસી ચાલુ હોવી જરૂરી • વધારાના ચાર્જ અને રાઇડર સામેલ નથી',1410,25,soft);
}
