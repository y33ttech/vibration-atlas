// Live mechanical views share their parameters and clock with the plotted response.
function mechanism(i,[a,b],t){
 let s='';
 if(i===2){
  const p=PI/6, ox=128,oy=72, x=ox+19*b*cos(p),y=oy+19*b*sin(p);
  const bx=ox-19*sin(p),by=oy+19*cos(p);
  s=line(ox-105*cos(p),oy-105*sin(p),ox+145*cos(p),oy+145*sin(p),ink,4)+line(ox,oy,bx,by,muted,2,'3 3')+
   spring(bx,by,x,y,blue)+dot(bx,by,5)+dot(x,y,8,orange)+label(x,y-14,'m')+label(ox+14,oy-12,'O',muted)+label(108,111,'k',blue);
 }else if(i===3){
  const H=hypot(1,2*a*b)/hypot(1-a*a,2*a*b),phase=Math.atan2(2*b*a,1)-Math.atan2(2*b*a,1-a*a);
  const amp=18/Math.max(1,H),base=150-amp*cos(a*t*2),mass=48-(isFinite(H)?amp*H*cos(a*t*2+phase):0);
  s=line(48,base,216,base,teal,8)+spring(99,base,99,mass+15,blue)
   +line(81,mass,185,mass,ink,32)+label(133,mass+5,'m','var(--inverse)')
   +line(163,mass+15,163,98)+line(151,98,175,98,ink,4)+path('M149 82v30h28V82',ink,3)+line(163,112,163,base,ink,3)
   +label(224,mass+5,'x',blue)+label(231,base+4,'y',teal)+label(71,101,'k',blue)+label(198,102,'c');
  if(!isFinite(H))s=label(135,93,T('No bounded response','אין תגובה חסומה'),orange,15)
 }else if(i===4){
  const X=134+64*sin(b),Y=106-64*cos(b);
  s=line(134,106,134,15,muted,1,'4 4')+line(134,106,X,Y,blue,8)+dot(134,106,8)+dot(X,Y,6,orange)+dot(134,12,5)
   +line(134,12,X,Y,teal,3)+line(134+.32*(X-134),12+.32*(Y-12),134+.65*(X-134),12+.65*(Y-12),teal,10)
   +label(134+.5*(X-134)+17,12+.5*(Y-12),'c',teal)+label(114,112,'O');
 }else if(i===5){
  const {sample,side}=switchFrame;
  const x=99+side*16*Math.min(1,b/.7),y=94-42*sample;
  s=line(135,15,135,173,muted,2,'4 4')+wall(135-x,24,135-x,158)+wall(135+x,24,135+x,158)
   +spring(135-x,94,135,y,blue)+spring(135+x,94,135,y,blue)+dot(135,y,13,teal)
   +label(135,y+5,'m','var(--inverse)')+label(135,18,side>0?'δ + h':'δ − h',ink,14);
 }
 return s
}
function svgBox(s,caption,view='0 0 500 260'){
 return '<figure class="sketch"><svg viewBox="'+view+'" dir="ltr" role="img" aria-label="'+caption+'">'+s+'</svg><figcaption>'+caption+'</figcaption></figure>'
}
function fbd(){
 let s=line(238,21,268,236,ink,9)+dot(253,129,7,orange)+label(275,130,'G');
 for(let [x,y,end,n,c] of [[243,53,82,'−k₁u₁',blue],[263,201,82,'−k₂u₂',teal],[248,91,422,'F',orange]]){
  let d=end>x?1:-1;s+=line(x,y,end,y,c,3)+path('M'+(end-10*d)+' '+(y-6)+'L'+end+' '+y+'L'+(end-10*d)+' '+(y+6),c,3)+label((end+x)/2,y-12,n,c)
 }
 s+=line(45,129,450,129,muted,1,'5 5')+label(186,121,'x →',muted,14)+label(302,48,'θ ↻');
 return svgBox(s,T('Free body · arrows show spring directions for positive extensions. Reverse a negative force.','גוף חופשי · החצים לקפיצים מתוחים. הפכו כיוון לכוח שלילי.'))
}
function chart(fn,xmin,xmax,ymin,ymax,xt,yt,xlabel,ylabel,series,marks=[],breaks=[]){
 const X=x=>59+402*(x-xmin)/(xmax-xmin),Y=y=>210-174*(y-ymin)/(ymax-ymin);
 let s=label(62,21,ylabel,ink,14)+label(452,249,xlabel,ink,14);
 for(const y of yt)s+=line(59,Y(y),461,Y(y),'var(--grid)',1)+label(31,Y(y)+4,fmt(y,2),muted,13);
 for(const x of xt)s+=label(X(x),229,fmt(x,2),muted,13);
 s+=line(59,36,59,210,muted,1)+line(59,210,461,210,muted,1);
 for(const x of marks)s+=line(X(x),36,X(x),210,muted,1.3,'4 4');
 series.forEach(([v,col],j)=>{
 let d='',pen=false;
 for(let k=0;k<=800;k++){
  const x=xmin+k*(xmax-xmin)/800,y=fn(x,v);
  if(breaks.some(z=>x>=z&&x-(xmax-xmin)/800<z))pen=false;
  if(!isFinite(y)){pen=false;continue}
  d+=(pen?'L':'M')+fmt(X(x))+' '+fmt(Y(Math.min(ymax,Math.max(ymin,y))));pen=true
 }
 s+=path(d,col,2.2)
 });
 return s
}
const dampings=[[0,ink],[.05,orange],[.2,blue],[.5,teal]];
function legend(series){
 return '<div class="legend" dir="ltr">'+series.map(([n,c])=>'<span style="color:'+c+'">━ '+n+'</span>').join('')+'</div>'
}
let boundaries='';
function overlay(){
 const levels=[[0,blue],[.01,teal],[.05,orange]];
 if(!boundaries){
  boundaries=chart(()=>0,0,3,0,2,[0,.5,1,1.5,2,2.5,3],[0,.5,1,1.5,2],'δ','h',[]);
  for(const [l,col] of levels){
   let d='';
   const sign=(x,h)=>abs(trace(x,h,l))>2*Math.cosh(PI*l);
   for(let j=0;j<=230;j++){
    let h=2*j/230,prev=sign(0,h);
    for(let k=1;k<=480;k++){
     let x=3*k/480,b=sign(x,h);
     if(b!==prev){
      let lo=x-3/480,hi=x;
      for(let r=0;r<9;r++){const mid=(lo+hi)/2;if(sign(mid,h)===b)hi=mid;else lo=mid}
      d+='M'+fmt(59+134*hi)+' '+fmt(210-87*h)+'v.9';prev=b
     }
    }
   }
   boundaries+=path(d,col,l===0?3.8:l===.01?2.4:1.35)
  }
 }
 return svgBox(boundaries,T('Boundary overlay · curves nearly coincide in places. The horizontal axis is δ.','גבולות אי־יציבות · חלק מהעקומות כמעט חופפות. הציר האופקי הוא דלתא.'))+legend(levels.map(([n,c])=>['λ = '+n,c]))
}
function compareWaves(){
 // Integrate the physical equation independently of the closed-form half-period propagator.
 const values=[2,2.3].map(d=>{
  let u=1,v=0,dt=PI/100,out=[1];
  for(let j=0;j<4000;j++){
   const z=d+(Math.floor(j/100)%2?-.7:.7),f=(u,v)=>-z*u-.05*v;
   let k=f(u,v),a=v+dt*k/2,b=f(u+dt*v/2,a),c=v+dt*b/2,e=f(u+dt*a/2,c),g=v+dt*e,h=f(u+dt*c,g);
   u+=dt*(v+2*a+2*c+g)/6;v+=dt*(k+2*b+2*e+h)/6;out.push(u)
  }
  return out
 });
 return values.map((arr,i)=>{
  let mx=Math.ceil(Math.max(...arr.map(abs)));
  return svgBox(chart(x=>arr[Math.round(x*200)],0,20,-mx,mx,[0,5,10,15,20],[-mx,0,mx],'τ / 2π','u',[[0,i?orange:blue]]),
   (i?'δ = 2.30':'δ = 2.00')+' · '+T('RK4 over 20 periods. Peak magnitude ','שיטת רונגה קוטה על פני 20 מחזורים. שיא ')+fmt(Math.max(...arr.map(abs)),3))
 }).join('')
}
function taskArt(id){
 if(id==='1.1.1')return fbd();
 if(id==='2.1.7'||id==='2.1.8'){
  let phase=id.endsWith('8');
  const fn=(r,z)=>phase?(r===1&&z===0?NaN:180*(Math.atan2(2*z*r,1)-Math.atan2(2*z*r,1-r*r))/PI):hypot(1,2*z*r)/hypot(1-r*r,2*z*r);
  return svgBox(chart(fn,0,4,phase?-180:0,phase?0:5,[0,1,2,3,4],phase?[-180,-135,-90,-45,0]:[0,1,2,3,4,5],'r',phase?'φ (°)':'Td',dampings,[1,sqrt(2)],[1]),phase?T('Phase of mass relative to base. The undamped jump skips resonance.','מופע המסה ביחס לבסיס. ללא ריסון יש דילוג בתהודה.'):T('Gain clipped at 5. Guides mark 1 and √2.','הגבר מוצג עד 5. הקווים מסמנים אחת ושורש שתיים.'))+legend(dampings.map(([n,c])=>['ζ = '+n,c]))
 }
 if(id==='2.3.4')return overlay();
 if(id==='2.3.5')return compareWaves();
 if(id==='3.4.3')return svgBox(chart((x,j)=>j?2-2*x:6*x-2,0,1,-2,4,[0,1/3,.5,1],[-2,0,2,4],'s/L','w/y',[[0,blue],[1,teal]],[1/3,1]),T('Mode 1 crosses zero at one third. Mode 2 reaches zero at B.','האופן הראשון מתאפס בשליש. השני מתאפס בקצה B.'))+legend([[1,blue],[2,teal]]);
 if(id==='3.4.8')return svgBox(chart((b,j)=>Math.log10(abs(j?4/(2-b):4*(3-b)/((2-b)*(6-b)))),0,9,-3,3,[0,2,3,6,9],[-3,-2,-1,0,1,2,3],'mω²/k','log₁₀ |kH|',[[0,blue],[1,teal]],[2,3,6],[2,3,6]),T('Log magnitude versus squared frequency. True poles go to +∞ and the zero to −∞.','לוגריתם הגודל מול ריבוע התדר. הקטבים שואפים לפלוס אינסוף והאפס למינוס אינסוף.'))+legend([['A',blue],['B',teal]]);
 return ''
}
