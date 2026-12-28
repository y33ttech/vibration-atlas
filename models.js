const ranges=[
[['Center shift','הזזת המרכז','x',-15,15,1,5,'cm'],['Rotation','זווית סיבוב','θ',-30,30,1,16,'°'],['Spring offset','מרחק הקפיצים מהמרכז','b',20,60,1,50,'cm']],
[['Mass travel','העתק המסה','x',-10,15,1,10,'cm'],['Pulley angle','זווית הגלגלת','θ',-.6,.6,.05,.3,'rad'],['Radius','רדיוס','r',10,25,1,20,'cm']],
[['Free length','אורך רפוי','ℓ₀',.2,5,.1,.2,'m'],['Position','מיקום','x',-5,7,.01,1.39,'m']],
[['Frequency ratio','יחס תדרים','r',0,4,.01,2,''],['Damping ratio','יחס ריסון','ζ',0,.5,.01,.2,'']],
[['Gravity / spring','כבידה חלקי קשיחות','κ',.2,3,.05,1.5,''],['Angle','זווית','θ',-3,3,.01,.5,'rad']],
[['Frequency parameter','פרמטר תדר','δ',.01,3,.01,2.3,''],['Stiffness change','שינוי בקשיחות','h',0,2,.01,.7,''],['Damping','ריסון','λ',0,.1,.01,.05,'']],
[['Wing motion','תנועת כנפיים','',0,1,1,0,[['Together','יחד'],['Opposite','מנוגדות']]],['Mass ratio','יחס מסות','M/m',1,8,.5,4,'']],
[['Held position','מיקום מקובע','r/ℓ',0,1,.01,1,''],['Rod / slider mass','יחס מסות','M/m',.5,4,.1,1,'']],
[['Swing pattern','דפוס תנודה','',0,2,1,0,[['Together','יחד'],['Opposite','מנוגדות'],['Release','שחרור']]],['Length','אורך','ℓ',.5,2,.1,1,'m']],
[['Natural mode','אופן טבעי','',0,1,1,0,[['Mode 1','אופן 1'],['Mode 2','אופן 2']]],['Sensor position','מיקום החיישן','s/L',0,1,1/300,.7,'']]
];
const {sin,cos,sqrt,PI,abs,exp,hypot}=Math, blue='var(--curve)',teal='var(--spring)',orange='var(--force)',ink='var(--diagram)',muted='var(--axis)';
const fmt=(v,d=2)=>Number.isFinite(v)?String(+v.toFixed(d)):'∞';
const line=(x,y,X,Y,c=ink,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
const path=(p,c=ink,w=2,f='none')=>'<path d="'+p+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
const dot=(x,y,r=5,c=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const label=(x,y,s,c=ink,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-weight="600" fill="'+c+'">'+s+'</text>';
function spring(x,y,X,Y,c){
 const n=hypot(X-x,Y-y),a=(X-x)/n,b=(Y-y)/n;
 let p='M'+x+' '+y;
 for(let j=0;j<=16;j++){const s=n*(.17+.66*j/16),h=j===0||j===16?0:j%2?8:-8;p+='L'+(x+a*s-b*h)+' '+(y+b*s+a*h)}
 return path(p+'L'+X+' '+Y,c,2.8)+dot(X,Y,4,c)
}
function wall(x,y,X,Y){
 let s=line(x,y,X,Y,ink,3);
 for(let i=0;i<hypot(X-x,Y-y);i+=9){let u=x+(X===x?0:i),v=y+(Y===y?0:i);s+=line(u,v,u-7,v+7,muted,1.3)}
 return s
}
function plot(fn,lo,hi,y0,y1,t,axis,name,extra=[],marks=[]){
 let X=x=>46+410*(x-lo)/(hi-lo),Y=y=>233-196*(y-y0)/(y1-y0);
 let s='<clipPath id="crop"><rect x="45" y="36" width="413" height="199"/></clipPath>';
 for(let i=0;i<=4;i++){
 let y=y0+(y1-y0)*i/4,x=lo+(hi-lo)*i/4;
 s+=line(46,Y(y),456,Y(y),'var(--grid)',1)+label(23,Y(y)+5,fmt(y,1),muted,12)+label(X(x),254,fmt(x,1),muted,12)
 }
 s+=label(60,23,name,ink,14)+label(463,273,axis,ink,14)+line(X(0),37,X(0),233,muted,1.2)+line(46,Y(0),456,Y(0),muted,1.2);
 for(let [x,col] of marks)s+=line(X(x),37,X(x),233,col,1.5,'5 4');
 for(let [f,c,w] of [...extra,[fn,blue,3]]){
 let p='';for(let j=0;j<=500;j++){let x=lo+(hi-lo)*j/500;p+=(j?'L':'M')+fmt(X(x))+' '+fmt(Math.max(-500,Math.min(600,Y(f(x)))))}
 s+='<g clip-path="url(#crop)">'+path(p,c,w)+'</g>'
 }
 let y=Math.max(37,Math.min(233,Y(fn(t))));
 return s+line(X(t),233,X(t),y,orange,1.5,'4 3')+dot(X(t),y,8,'var(--inverse)')+dot(X(t),y,5,orange)
}
function half(p,t=PI){
 let q=sqrt(abs(p)),c=p>=0?cos(t*q):Math.cosh(t*q),s=q<1e-8?t:p>0?sin(t*q)/q:Math.sinh(t*q)/q;
 return [c,s,-p*s,c]
}
function trace(d,h,l){
 let [a,b,c]=half(d+h-l*l/4),[e,f,g]=half(d-h-l*l/4);return 2*a*e+b*g+c*f
}
let switchFrame={sample:1,side:1};
let mapKey='',mapSVG='';
function stability(d,h,l,t){
 if(mapKey!==l){
 mapKey=l;let p='';
 for(let j=0;j<100;j++)for(let i=0;i<210;i++)if(abs(trace((i+.5)/70,(99.5-j)/50,l))>2*Math.cosh(PI*l))p+='M'+(45+2*i)+' '+(23+j)+'h2';
 mapSVG=path(p,'var(--unstable)',1.1);
 }
 let s=mapSVG+line(45,23,45,123)+line(45,123,465,123)+label(25,30,'h')+label(479,128,'δ')+label(15,28,'2',muted,12);
 for(let j=0;j<=3;j++)s+=label(45+j*140,140,j,muted,12)
 s+=dot(45+140*d,123-50*h,7,'var(--inverse)')+dot(45+140*d,123-50*h,5,blue)
 let u=1,v=l/2,arr=[1],N=20;
 for(let j=0;j<2*N;j++){
 let p=d+(j%2?-h:h)-l*l/4;
 for(let i=1;i<=20;i++){
 let [a,b,c]=half(p,i*PI/20);arr.push((a*u+b*v)*exp(-l*PI*(j+i/20)/2));
 if(i===20)[u,v]=[a*u+b*v,c*u+a*v]
 }}
 let scale=43/Math.max(...arr.map(abs)),n=Math.floor(t*40%800);
 switchFrame={sample:arr[n]*scale/43,side:Math.floor(n/20)%2?-1:1};
 s+=line(45,209,465,209,muted,1)+label(24,202,'u')+label(255,276,T('20 periods · scaled to peak','20 מחזורים · מנורמל לשיא'),ink,13);
 s+=path(arr.map((z,i)=>(i?'L':'M')+fmt(45+420*i/(arr.length-1))+' '+fmt(209-z*scale)).join(''),blue,1.6)+dot(45+420*n/(arr.length-1),209-arr[n]*scale,4,orange);
 return s
}
function model(id,[a,b,c],t,active){
 let s='',read=[],note='',f=active?cos(t*1.65):1;
 const add=(n,v,col=blue)=>read.push([n,v,col]);
 if(id===0){
 let x=a*f,r=b*f*PI/180,X=290+x*1.45,Y=141,S=sin(r),C=cos(r),D=1.45*c;
 s+=wall(63,30,63,250)+line(290,10,290,272,muted,1.5,'5 5')+line(81,Y,458,Y,muted,1,'5 5');
 s+=line(X-115*S,Y+115*C,X+115*S,Y-115*C,ink,19)+line(X-115*S,Y+115*C,X+115*S,Y-115*C,'var(--beam)',13)
 for(let j of [1,-1]){
 let u=X+j*D*S,v=Y-j*D*C,col=j===1?blue:teal;
 s+=spring(63,v,u,v,col)+label(148,v-17,j===1?'k₁':'k₂',col,18)+dot(u,v,5,col);
 let ext=x+j*c*S;add(j===1?'Δ₁':'Δ₂',fmt(ext,1)+' cm',col)
 }
 s+=dot(X,Y,8,'var(--inverse)')+dot(X,Y,4,ink)+label(X-22,Y+6,'G')+line(X+33*S,Y-33*C,438,Y-33*C,orange,3)+path('M431 '+(Y-40*C)+'L446 '+(Y-33*C)+'L431 '+(Y-26*C)+'Z',orange,1,orange)+label(420,Y-33*C-12,'F',orange,19);
 s+=line(X,Y,X,21,muted,1.5,'4 4')+label(X+(r>=0?-20:20),24,'θ',blue,18)+label(415,164,'x →',muted,14);
 note=T('Prescribed motion · horizontal springs','תנועה נתונה · קפיצים אופקיים')
 }else if(id===1){
 let r=c*2,A=250-r,B=250+r,u=c*b*f,v=a*f;
 s+=dot(250,76,r+2,ink)+dot(250,76,r,'var(--wheel)')+dot(250,76,6)+line(250,76,250+r*sin(b*f),76-r*cos(b*f),blue,4);
 s+=line(A,76,A,133-u*2)+spring(A,133-u*2,A,248,blue)+wall(152,248,350,248)+line(B,76,B,103+u*2)+spring(B,103+u*2,B,171+v*2,teal)+line(B,186+v*2,B,248,ink,3)+path('M'+(B-9)+' 231v14h18v-14',ink,2)+line(B-7,236,B+7,236,ink,3)+line(B-19,186+v*2,B+19,186+v*2,ink,30)+label(B,192+v*2,'m','var(--inverse)')+label(A-33,179,'k₁',blue)+label(B+42,145,'k₂',teal)+label(344,78,'θ ↻',blue)+label(372,198,'x ↓')+label(B+20,235,'c');
 add('rθ',fmt(u)+' cm');add('x − rθ',fmt(v-u)+' cm',teal);note=T('Prescribed motion · static reference','תנועה נתונה · ביחס לשיווי משקל סטטי')
 }else if(id===2||id===4){
 let bead=id===2,x=active?(bead?1+6*cos(t):3*cos(t)):b;
 let V=bead?z=>2*(hypot(1,z)-a)**2-4.905*z:z=>z*z/2+a*(cos(z)-1);
 let F=bead?4*x*(1-a/hypot(1,x))-4.905:x-a*sin(x);
 let K=bead?4*(1-a/hypot(1,x)**3):1-a*cos(x);
 let values=Array.from({length:101},(_,i)=>V(bead?i*.12-5:i*.06-3));
 s=plot(V,bead?-5:-3,bead?7:3,Math.min(...values,0)-.15,Math.max(...values)+.15,x,bead?'x (m)':'θ',bead?'V (J)':'V/k');
 add(bead?'V′':'V′/k',fmt(F,3));add(bead?'V″':'V″/k',fmt(K,3),teal);note=T('Position scan · minima are stable without damping','סריקת מיקום · מינימום יציב ללא ריסון')
 }else if(id===3){
 let x=active?2-2*cos(.65*t):a,H=z=>r=>hypot(1,2*z*r)/hypot(1-r*r,2*z*r);
 s=plot(H(b),0,4,0,4,x,'r','Tᵈ',[...[0,.05,.2,.5].map((z,i)=>[H(z),['#adb6c8','#ed996c','#00a58d','#9b75db'][i],1.6]),[()=>1,ink,1]],[[sqrt(2),teal]]);
 let p= Math.atan2(2*b*x,1)-Math.atan2(2*b*x,1-x*x);
 add('Tᵈ',fmt(H(b)(x),3));add('φ',isFinite(H(b)(x))?fmt(180*p/PI,1)+'°':'—',teal);
 note=T('Blue is selected ζ · guides 0, .05, .2, .5 · clipped at 4','כחול מציין את הבחירה · להשוואה 0, 0.05, 0.2, 0.5 · עד 4')
 }else if(id===5){
 s=stability(a,b,c,t);add('|D|',fmt(abs(trace(a,b,c)),3));add(T('Threshold','סף'),fmt(2*Math.cosh(PI*c),3),teal);note=T('Orange marks instability · u(0) = 1, u′(0) = 0','כתום מציין אי־יציבות · u(0) = 1, u′(0) = 0')
 }else if(id===6){
 let w=sqrt(a?1:1+2/b),z=44*cos(w*t*2),y=143+(a?0:2*z/(b+2));
 s+=line(31,143,465,143,muted,1,'6 5');
 for(let i of [-1,1]){let Y=y-z*(a?i:1),X=250+i*177;s+=line(250,y,X,Y,blue,9)+dot(X,Y,16,teal)+label(X,Y+5,'m','var(--inverse)')}
 s+=dot(250,y,32,ink)+label(250,y+6,'M','var(--inverse)',20)+label(250,255,T('Fixed center of mass','מרכז מסה קבוע'),muted,14);
 add('ω²mℓ²/K',fmt(w*w));add('y / ℓ',fmt((143-y)/177,3),teal);note=T('Small angles · displacement enlarged','זוויות קטנות · ההעתק מוגדל')
 }else if(id===7){
 let w=sqrt(9.81*(b/2+a)/(b/3+a*a)),r=.26*cos(t*w),X=250+193*sin(r),Y=40+193*cos(r);
 s+=wall(170,38,330,38)+line(250,40,250,245,muted,1,'5 5')+line(250,40,X+18*sin(r),Y+18*cos(r),blue,10)+line(X+18*sin(r)-22*cos(r),Y+18*cos(r)+22*sin(r),X+18*sin(r)+22*cos(r),Y+18*cos(r)-22*sin(r),ink,6)+dot(250,40,8)+dot(250+a*(X-250),40+a*(Y-40),16,teal)+label(250+a*(X-250),45+a*(Y-40),'m','var(--inverse)')+label(144,152,'ℓ = 1 m');
 add('ω',fmt(w)+' rad/s');add('T',fmt(2*PI/w)+' s',teal);note=T('Mass held fixed · linear pendulum','מסה מקובעת · מטוטלת לינארית')
 }else if(id===8){
 let w=sqrt(9.81/b),u=cos(w*t),v=cos(sqrt(2)*w*t),d=27;
 let x=250+d*[-v/2,0,(1-v)/4][a],L=84+35*b;
 s+=wall(48,246,452,246)+line(x-150,224,x+150,224,ink,20)+label(x,230,'2m','var(--inverse)')+line(x-137,50,x+137,50,ink,8)
 for(let i of [-1,1]){
 let p=x+i*71,D=d*[v,-i*u,(v-i*u)/2][a];
 s+=line(x+137*i,50,x+137*i,223,ink,5)+dot(x+107*i,236,10)+line(p,50,p,50+L,muted,1,'4 4')+line(p,50,p+D,50+sqrt(L*L-D*D),blue,4)+dot(p,50,6)+dot(p+D,50+sqrt(L*L-D*D),13,i<0?blue:teal)
 }
 add('ωₐ',fmt(w)+' rad/s');add('ωₛ',fmt(sqrt(2)*w)+' rad/s',teal);note=T('Linear modes · bob offsets enlarged','אופנים לינאריים · ההעתקים מוגדלים')
 }else{
 let m=x=>a?2-2*x:6*x-2,w=sqrt(a?6:2),Y=x=>142-17*m(x)*cos(t*w),X=68+364*b;
 s+=wall(35,242,300,242)+spring(68,242,68,Y(0),blue)+spring(250,242,250,Y(.5),teal)+line(40,142,465,142,muted,1,'4 5')+line(68,Y(0),432,Y(1),ink,11)+dot(68+364*(a?1:1/3),142,11,orange)+dot(X,Y(b),8,teal)+label(X,Y(b)-18,'S',teal)+label(42,Y(0),'A')+label(455,Y(1),'B')+label(99,212,'k',blue)+label(282,212,'4k',teal);
 add('wₛ / y',fmt(m(b)));add('ω²m/k',a?6:2,teal);note=T('Orange is the node · green is the sensor','כתום מסמן צומת · ירוק מסמן חיישן')
 }
 return [s,read,note]
}
