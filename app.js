const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('atlas-'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('atlas-'+k,JSON.stringify(v))}catch{}};
let he=read('he',false),idx=read('lesson',0),page='learn',done=read('done',[]),deck=read('deck',{}),card=idx,revealed=false,quiz=null,choice=-1,timed=false;
const T=(a,b)=>he?b:a,tr=a=>a[+he],hw=i=>i<3?1:i<6?2:3,code=i=>hw(i)+'.'+(i%3+1+(i===9?3:0));
const glyphs={
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 moon:'M20.5 14.6A9 9 0 0 1 9.4 3.5a9 9 0 1 0 11.1 11.1Z',
 book:'M12 6C9 4 6 4 2 4v15q6-1 10 1 4-2 10-1V4q-6 0-10 2v14',
 cards:'M3 5h14v12H3z M7 21h14V9 M7 9h6 M7 13h3',
 quiz:'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 14l3 3 5-6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.2',
 play:'M6 4l13 8-13 8z',pause:'M8 5v14m8-14v14',reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
 bulb:'M9 18h6c0-4 4-4 4-9a7 7 0 1 0-14 0c0 5 4 5 4 9M10 21h4',
 next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',check:'M4 12l5 5 11-11',close:'M6 6l12 12M6 18 18 6'
};
function icon(k){return '<svg aria-hidden="true" class="icon '+(['next','prev'].includes(k)?'arrow':'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>'}
const math=(s,displayMode=false)=>'<bdi dir="ltr">'+katex.renderToString(s,{displayMode,throwOnError:true,strict:false})+'</bdi>';
const txt=s=>s.replace(/\$([^$]+)\$/g,(_,x)=>math(x));
const btn=(act,text,css='',props='')=>'<button type="button" data-a="'+act+'" class="'+css+'" '+props+'>'+text+'</button>';
const group=g=>[T('Modeling motion','מידול תנועה'),T('Forced vibrations','תנודות מאולצות'),T('Coupled systems','מערכות מצומדות')][g-1];
const title=i=>tr(lessons[i][0]);
function themePicker(){
 const label=T('Theme','ערכת נושא');
 const modes=[['system',T('System','מערכת')],['light',T('Light','בהיר')],['dark',T('Dark','כהה')]];
 const options=modes.map(([key,name])=>'<option value="'+key+'" '+(key===document.documentElement.dataset.mode?'selected':'')+'>'+name+'</option>').join('');
 return '<label class="theme-picker" title="'+label+'">'+icon('sun')+icon('moon')+'<select id="theme" aria-label="'+label+'">'+options+'</select></label>'
}
window.addEventListener('storage',e=>{
 if((e.key==='atlas-theme'||e.key===null)&&$('#theme'))$('#theme').value=document.documentElement.dataset.mode
});
function options(sel){return lessons.map((_,i)=>'<option value="'+i+'" '+(sel===i?'selected':'')+'>'+code(i)+' · '+title(i)+'</option>').join('')}
function shell(){
 document.documentElement.lang=he?'he':'en';document.documentElement.dir=he?'rtl':'ltr';
 const labels=[T('Lessons','שיעורים'),T('Recall','שליפה'),T('Practice quiz','בוחן תרגול')];
 document.title=(page==='learn'?title(idx):labels[page==='recall'?1:2])+' · Vibration Atlas';
 $('header').innerHTML='<div class="bar"><div class="brand"><svg width="37" height="37" viewBox="0 0 38 38" aria-hidden="true"><rect width="38" height="38" rx="11" fill="#434bd7"/><path d="M5 20h4C13 20 12 7 16 7S19 31 23 31s3-13 7-13h3" fill="none" stroke="white" stroke-width="2.6" stroke-linecap="round"/><circle cx="30" cy="18" r="3" fill="#71f2d3"/></svg>Vibration Atlas</div><nav>'+['learn','recall','quiz'].map((p,i)=>btn(p,icon(['book','cards','quiz'][i])+labels[i],page===p?'on':'',page===p?'aria-current="page"':'')).join('')+'</nav><div class="tools">'+btn('about',icon('info')+'<span>'+T('Study guide','מדריך למידה')+'</span>','','aria-label="'+T('Study guide','מדריך למידה')+'"')+themePicker()+btn('lang',T('עברית','English'))+'</div></div>';
 $('aside').innerHTML='<h2 class="row between">'+T('Lessons reviewed','שיעורים שנלמדו')+'<bdi>'+done.length+' / 10</bdi></h2><div class="progress"><div style="width:'+10*done.length+'%"></div></div>'+[1,2,3].map(g=>'<div class="group"><h2>'+T('HW ','תרגיל ')+g+' · '+group(g)+'</h2>'+lessons.map((_,i)=>hw(i)===g?btn('go'+i,'<span class="index">'+code(i)+'</span>'+title(i)+(done.includes(i)?'<span class="check">'+icon('check')+'</span>':''),idx===i&&page==='learn'?'on':''):'').join('')+'</div>').join('');
}
let params=[],time=0,playing=false,scanning=false,last=0,frame=0;
function init(){params=ranges[idx].map(r=>r[6]);time=0;playing=scanning=false}
function steps(i,open=false){
 let l=lessons[i];return '<div class="steps">'+[4,7,10,13].map((j,k)=>'<details '+(open||!k?'open':'')+'><summary><span class="num">'+(k+1)+'</span>'+tr(l[j])+'</summary><div class="explain">'+txt(tr(l[j+1]))+'<div class="eq">'+math(l[j+2].join('|'),true)+'</div></div></details>').join('')+'</div>'
}
function badge(i){return '<div class="eyebrow">'+T('Homework ','תרגיל בית ')+hw(i)+'<span class="sep">/</span>'+T('Problem ','שאלה ')+(i-3*(hw(i)-1)+1)+'</div>'}
function controls(){
 return ranges[idx].map((r,j)=>{let name=tr(r)+(r[2]?' · <bdi>'+r[2]+'</bdi>':'');
 return Array.isArray(r[7])?'<div><div class="tag">'+name+'</div><div class="seg">'+r[7].map((a,k)=>btn('mode'+k,tr(a),params[j]===k?'on':'','aria-pressed="'+(params[j]===k)+'"')).join('')+'</div></div>':'<div><label class="row between" for="p'+j+'"><span>'+name+'</span><output dir="ltr" id="v'+j+'"></output></label><input id="p'+j+'" type="range" min="'+r[3]+'" max="'+r[4]+'" step="'+r[5]+'" value="'+params[j]+'"></div>'
 }).join('')
}
function playLabel(){return playing?icon('pause')+T('Pause','השהיה'):icon('play')+(idx<=4?T('Sweep','סריקה'):T('Play','הפעלה'))}
function lesson(){
 let l=lessons[idx];
 return '<select class="mobile" id="jump" aria-label="'+T('Lesson','שיעור')+'">'+options(idx)+'</select><div class="row between">'+badge(idx)+'<div class="row">'+['prev','next'].map((k,i)=>btn(k,icon(k),'square','aria-label="'+(i?T('Next','הבא'):T('Previous','הקודם'))+'" '+(idx===(i?9:0)?'disabled':''))).join('')+'</div></div><h1>'+tr(l[1])+'</h1><p class="lead">'+tr(l[2])+'</p><section class="sim"><div class="figure"><svg class="scene" viewBox="0 0 500 282" dir="ltr" role="img" aria-label="'+title(idx)+'"></svg><div class="figtools"><div class="row">'+btn('play',playLabel(),'primary')+btn('reset',icon('reset'),'','title="'+T('Reset','איפוס')+'" aria-label="'+T('Reset','איפוס')+'"')+'</div><small id="caption"></small></div></div><div class="control"><h3>'+T('Explore the model','חקירת המודל')+'</h3>'+controls()+'<div class="values"></div></div></section><div class="hint">'+icon('bulb')+'<div><strong>'+T('Try it','נסו בעצמכם')+'</strong>'+txt(tr(l[3]))+'</div></div><div class="row between section"><h2>'+T('Step-by-step solution','פתרון בשלבים')+'</h2>'+btn('expand',T('Expand all','הצגת הכול'),'clear')+'</div>'+steps(idx)+'<div class="actions">'+btn('review',done.includes(idx)?icon('check')+T('Reviewed','נלמד'):T('Mark reviewed','סימון כנלמד'))+btn('recall',T('Test your memory','בדיקת זיכרון'),'primary')+btn('topic',T('Quiz this topic','בוחן בנושא הזה'))+'</div>'
}
function draw(){
 if(playing&&idx<=4){
  const j=idx===3?0:1,r=ranges[idx][j],w=idx===3?.65:1;
  let v=(r[3]+r[4])/2+(r[4]-r[3])*Math.sin(time*w)/2;
  const slider=$('#p'+j);slider.value=v;params[j]=+slider.value
 }
 let [scene,vals,note]=model(idx,params,time,false);
 $('.scene').innerHTML=scene;$('.values').innerHTML=vals.map(([n,v,c])=>'<div><small>'+n+'</small><b style="color:'+c+'">'+v+'</b></div>').join('');
 $('#caption').textContent=note;
 ranges[idx].forEach((r,j)=>{if($('#v'+j))$('#v'+j).textContent=fmt(params[j],3)+' '+r[7]})
}
function tick(now){
 if(!playing||page!=='learn')return;
 if(now-last>=32){time+=Math.min(.08,(now-last)/1000);last=now;draw()}
 frame=requestAnimationFrame(tick)
}
function due(){return lessons.map((_,i)=>i).filter(i=>!deck[i]||deck[i].at<=Date.now())}
function recall(){
 const l=lessons[card],count=due().length;
 return '<h1>'+T('Recall practice','תרגול שליפה')+'</h1><p class="lead">'+T('Close your notes. Sketch the system, say the rule aloud and state when it applies. Then check your explanation.','סגרו את המחברת. שרטטו את המערכת, אמרו בקול את הכלל ומתי הוא תקף. אחר כך בדקו את ההסבר.')+'</p><div class="card">'+badge(card)+'<h2>'+txt(tr(l[16]))+'</h2>'+(revealed?'<p>'+txt(tr(l[17]))+'</p><div class="actions">'+btn('again',T('Review again','חזרה נוספת'))+btn('known',T('I recalled it','זכרתי'),'primary')+'</div>':btn('reveal',T('Show explanation','הצגת הסבר'),'primary'))+'</div><p>'+T(count+' cards due or new. ',count+' כרטיסים חדשים או ממתינים לחזרה. ')+T('Missed cards return in this round. Correct recalls return after 1, 3, then 7 days. Progress stays in this browser.','כרטיסים שלא זכרתם חוזרים בסבב הזה. לאחר הצלחה חוזרים כעבור יום, שלושה ימים ואז שבוע. ההתקדמות נשמרת בדפדפן זה.')+'</p><div class="actions">'+btn('backcard',T('Open lesson','פתיחת שיעור'))+btn('skip',T('Next card','לכרטיס הבא'))+'</div>'
}
function nextCard(){
 let list=due();revealed=false;
 card=list.find(i=>i>card)??list.find(i=>i!==card)??(list.length?card:(card+1)%10)
}
function quizView(){
 if(!quiz)return '<h1>'+T('One-question quiz','בוחן בשאלה אחת')+'</h1><p class="lead">'+T('Solve a new version of a homework problem on paper. Enter the numerical result, then check your derivation against the worked steps.','פתרו על דף גרסה חדשה של שאלה מתרגילי הבית. הזינו את התוצאה המספרית והשוו את הפיתוח לשלבי הפתרון.')+'</p><div class="card"><label for="choice">'+T('Question pool','מאגר שאלות')+'</label><select id="choice"><option value="-1">'+T('All 10 problems · random draw','כל 10 השאלות · הגרלה')+'</option>'+options(choice)+'</select><label><input type="checkbox" id="timed" '+(timed?'checked':'')+'> '+T('Use a 15-minute timer','הקצבת 15 דקות')+'</label><div class="actions">'+btn('start',T('Start quiz','התחלת הבוחן'),'primary')+'</div></div>';
 const {i,n,submitted,answer,expired}=quiz,[setup,prompt,question,key,calc,why]=quizData(i,n);
 const correct=answer!==''&&abs(Number(answer)-key)<=(i===5?.00006:Math.max(.005,abs(key)*.01));
 return '<div class="row between">'+badge(i)+'<bdi id="clock"></bdi></div><h1>'+T('Practice quiz','בוחן תרגול')+'</h1><div class="card"><h2>'+title(i)+'</h2><p>'+setup+'</p><p>'+prompt+'</p><label for="answer">'+question+'</label><form class="row"><input id="answer" type="number" step="any" required value="'+answer+'" '+(submitted?'disabled':'')+'>'+(submitted?'':'<button class="primary">'+T('Check answer','בדיקת תשובה')+'</button>')+'</form>'+(submitted?'<div class="feedback '+(correct?'good':'')+'"><strong>'+(expired?T('Time is up. ','הזמן נגמר. '):'')+(correct?T('Correct numerical result','תוצאה מספרית נכונה'):T('Check your calculation','בדקו את החישוב'))+'</strong><p dir="ltr">'+calc+' ≈ '+fmt(key,4)+'</p>'+why+'</div><h3>'+T('Check your written work','בדיקת הדרך')+'</h3><p>'+T('Only the number is graded. Compare your coordinates, signs and assumptions with the derivation below. Explain one limiting case from memory.','רק המספר נבדק אוטומטית. השוו את הקואורדינטות, הסימנים וההנחות לפיתוח למטה. הסבירו מקרה גבולי אחד מהזיכרון.')+'</p>':'')+'<div class="actions">'+btn('quit',submitted?T('Another question','שאלה נוספת'):T('End attempt','סיום הניסיון'))+(submitted?btn('study',T('Review model','חזרה למודל'),'primary'):'')+'</div></div>'+(submitted?steps(i,true):'')
}
function updateClock(){
 if(!quiz?.end||quiz.submitted)return;
 let s=Math.max(0,Math.ceil((quiz.end-Date.now())/1000));
 if(!s){quiz.expired=quiz.submitted=true;render();return}
 if($('#clock'))$('#clock').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
}
setInterval(updateClock,500);
function render(top=false){
 cancelAnimationFrame(frame);shell();
 $('main').innerHTML=page==='learn'?lesson():page==='recall'?recall():quizView();
 if(page==='learn'){draw();if(playing){last=performance.now();frame=requestAnimationFrame(tick)}}
 if(page==='quiz')updateClock();
 if(top)window.scrollTo(0,0)
}
function go(i){idx=i;save('lesson',i);page='learn';init();render(true)}
function expandText(){
 let u=$('[data-a=expand]');if(u)u.textContent=$$('main details').every(d=>d.open)?T('Collapse all','סגירת הכול'):T('Expand all','הצגת הכול')
}
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS')expandText()},true);
function foundation(){
 return '<h3>'+T('First example · one spring','דוגמה ראשונה · קפיץ יחיד')+'</h3><p>'+txt(T('A mass slides horizontally. A spring connects it to a wall. Choose one coordinate $x$ to the right from equilibrium. You can describe every allowed position with that one number. This is one degree of freedom.','מסה מחליקה אופקית ומחוברת לקיר בקפיץ. בוחרים קואורדינטה אחת $x$ ימינה משיווי משקל. מספר אחד מתאר כל מצב מותר, לכן יש דרגת חופש אחת.'))+'</p><p>'+txt(T('A dot means a time derivative. The kinetic energy $T=m\\dot x^2/2$ depends on speed and the potential $V=kx^2/2$ on extension. For any coordinate $q$, Lagrange’s equation is','נקודה מעל אות מסמנת נגזרת בזמן. האנרגיה הקינטית $T=m\\dot x^2/2$ תלויה במהירות והפוטנציאל $V=kx^2/2$ בהתארכות. לכל קואורדינטה $q$ משוואת לגרנז׳ היא'))+'</p><div class="eq">'+math(String.raw`\frac{d}{dt}\frac{\partial T}{\partial\dot q}-\frac{\partial T}{\partial q}+\frac{\partial V}{\partial q}=Q_q`,true)+'</div><p>'+txt(T('Differentiate $T$ by velocity to get momentum $m\\dot x$. Its time derivative is $m\\ddot x$. Here $T$ has no explicit position dependence and $V$ contributes $kx$. With no other applied forces, $Q_x=0$. Counting the spring again in $Q_x$ would double its effect.','נגזרת $T$ לפי המהירות נותנת תנע $m\\dot x$. נגזרתו בזמן היא $m\\ddot x$. כאן אין ל־$T$ תלות מפורשת במקום ו־$V$ תורם $kx$. אין כוחות נוספים ולכן $Q_x=0$. הכנסת הקפיץ גם ל־$Q_x$ תספור את השפעתו פעמיים.'))+'</p><div class="eq">'+math(String.raw`m\ddot x+kx=0,\qquad\omega_n=\sqrt{k/m}`,true)+'</div><p>'+txt(T('Try $x=A\\cos(\\omega t)$. Each second derivative contributes $-\\omega^2x$. With $m=2$ kg and $k=18$ N/m you get 3 rad/s. Now cover the equation and predict what happens if you quadruple the mass.','נסו $x=A\\cos(\\omega t)$. הנגזרת השנייה היא $-\\omega^2x$. עבור $m=2$ ק״ג ו־$k=18$ ניוטון למטר מקבלים 3 רדיאנים לשנייה. הסתירו את המשוואה וחזו מה יקרה אם המסה תגדל פי ארבעה.'))+'</p><details><summary>'+T('Check the prediction','בדיקת התחזית')+'</summary>'+T('The frequency halves to 1.5 rad/s. The period doubles.','התדר קטן לחצי, ל־1.5 רדיאנים לשנייה. זמן המחזור מוכפל.')+'</details>'
}
function guide(){
 $('dialog').innerHTML='<div class="row between"><h2>'+T('Study guide','מדריך למידה')+'</h2>'+btn('close',icon('close'),'','aria-label="'+T('Close','סגירה')+'"')+'</div><p>'+T('Start with one model. Before touching a control, predict the direction of change. Vary one quantity and explain the result.','התחילו במודל אחד. לפני הזזת מחוון חזו את כיוון השינוי. שנו גודל אחד והסבירו את התוצאה.')+'</p><ol><li>'+T('Sketch the constraints and choose positive directions. Count independent motions.','שרטטו את האילוצים ובחרו כיוונים חיוביים. ספרו תנועות בלתי תלויות.')+'</li><li>'+T('Write positions, then velocities, then energies. Use virtual work for external forces.','כתבו מיקומים, אחר כך מהירויות ואז אנרגיות. השתמשו בעבודה וירטואלית לכוחות חיצוניים.')+'</li><li>'+T('Cover the next step. Derive it yourself. Check dimensions and a simple limit before revealing it.','הסתירו את השלב הבא. פתחו אותו בעצמכם. בדקו ממדים ומקרה גבולי פשוט לפני החשיפה.')+'</li><li>'+T('Recall the principle tomorrow. Mix topics and try a random quiz without notes.','שחזרו מחר את העיקרון. ערבבו נושאים ונסו בוחן אקראי בלי חומר עזר.')+'</li></ol>'+foundation()+'<h3>'+T('Further reading','לקריאה נוספת')+'</h3>'+sources.map(([n,url])=>'<p><a target="_blank" rel="noopener" href="'+url+'">'+tr(n)+' ↗</a></p>').join('')+'<small>'+T('Independent study companion · Dynamics and Mechanics of Vibrations 00340051. Examples use radians unless marked otherwise.','עזר לימוד עצמאי · דינמיקה ומכניקה של תנודות 00340051. הזוויות ברדיאנים אלא אם צוין אחרת.')+'</small>';
 $('dialog').showModal()
}
const sources=[
 [['IES · Spacing and worked examples','IES · ריווח ודוגמאות פתורות'],'https://ies.ed.gov/ncee/wwc/PracticeGuide/1'],
 [['APS · Retrieval and explanation in physics','APS · שליפה והסבר בפיזיקה'],'https://journals.aps.org/prper/abstract/10.1103/PhysRevPhysEducRes.18.010136'],
 [['PhET · Guided inquiry','PhET · חקר מודרך'],'https://phet.colorado.edu/publications/activities-guide/contribution-guidelines.pdf'],
 [['MIT · Normal modes','MIT · אופני תנודה'],'https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/29afe7e96aadefce1bd80486771aeae9_MIT8_03SCF16_Text_Ch3.pdf'],
 [['myPhysicsLab · Double spring','myPhysicsLab · קפיצים'],'https://www.myphysicslab.com/springs/double-spring-en.html']
];
document.addEventListener('input',e=>{
 let u=e.target;
 if(u.id==='theme')return atlasTheme(u.value);
 if(u.type==='range'){params[+u.id[1]]=+u.value;if(idx<=4){playing=scanning=false;time=0;$('[data-a=play]').innerHTML=playLabel()}draw()}
 if(u.id==='choice')choice=+u.value;
 if(u.id==='timed')timed=u.checked;
 if(u.id==='answer')quiz.answer=u.value;
 if(u.id==='jump')go(+u.value)
});
document.addEventListener('submit',e=>{e.preventDefault();if(page==='quiz'&&quiz){quiz.submitted=true;render()}});
document.addEventListener('click',e=>{
 let act=e.target.closest('button')?.dataset.a;if(!act)return;
 if(act.startsWith('go'))return go(+act.slice(2));
 if(act.startsWith('mode')){params[0]=+act.slice(4);time=0;return render()}
 switch(act){
 case 'about':return guide();
 case 'close':return $('dialog').close();
 case 'lang':{const open=$$('main details').map(d=>d.open);he=!he;save('he',he);render();$$('main details').forEach((d,j)=>d.open=open[j]);expandText();return}
 case 'next':return go(idx+1);
 case 'prev':return go(idx-1);
 case 'play':playing=!playing;if(idx<=4&&!scanning){let j=idx===3?0:1,r=ranges[idx][j];time=Math.asin(Math.max(-1,Math.min(1,(2*params[j]-r[3]-r[4])/(r[4]-r[3]))))/(idx===3?.65:1)}scanning=true;cancelAnimationFrame(frame);last=performance.now();if(playing)frame=requestAnimationFrame(tick);$('[data-a=play]').innerHTML=playLabel();return;
 case 'reset':init();return render();
 case 'expand':{let open=$$('main details').some(d=>!d.open);$$('main details').forEach(d=>d.open=open);$('[data-a=expand]').textContent=open?T('Collapse all','סגירת הכול'):T('Expand all','הצגת הכול');return}
 case 'review':done=done.includes(idx)?done.filter(i=>i!==idx):[...done,idx];save('done',done);shell();$('[data-a=review]').innerHTML=done.includes(idx)?icon('check')+T('Reviewed','נלמד'):T('Mark reviewed','סימון כנלמד');return;
 case 'learn':page='learn';break;
 case 'recall':card=page==='learn'?idx:due()[0]??idx;revealed=false;page='recall';break;
 case 'backcard':return go(card);
 case 'reveal':revealed=true;return render();
 case 'again':case 'known':{let stage=act==='again'?0:Math.min(3,(deck[card]?.stage||0)+1);deck[card]={stage,at:Date.now()+[0,1,3,7][stage]*86400000};save('deck',deck);nextCard();break}
 case 'skip':card=(card+1)%10;revealed=false;break;
 case 'topic':choice=idx;quiz=null;page='quiz';break;
 case 'quiz':page='quiz';break;
 case 'start':quiz={i:choice<0?Math.floor(Math.random()*10):choice,n:2+Math.floor(Math.random()*4),answer:'',end:timed?Date.now()+900000:0};break;
 case 'quit':quiz=null;break;
 case 'study':{let i=quiz.i;quiz=null;return go(i)}
 }
 render(true)
});
init();render();
