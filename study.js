const allTasks=tasks.flatMap((rows,i)=>rows.map((task,j)=>({...task,i,j,id:code(i)+'.'+(j+1)})));
const taskById=Object.fromEntries(allTasks.map(t=>[t.id,t]));
const record=read('mastery',{}),drafts={},predicted={},activeTasks={};
const day=86400000;
const dueTask=t=>record[t.id]?.first&&Date.now()-record[t.id].first>=day&&!record[t.id].solved;
const mastered=id=>!!record[id]?.solved;
const solvedCount=i=>allTasks.filter(t=>(i===undefined||i===t.i)&&mastered(t.id)).length;
const lessonDone=i=>solvedCount(i)===tasks[i].length;
const rich=pair=>txt(tr(pair));
const draft=id=>drafts[id]??(drafts[id]={hints:0});
const safe=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const taskLabel=id=>'<bdi class="key">'+id+'</bdi>';
const noteField=(id,value,caption)=>'<label class="notes">'+caption+'<textarea rows="2" dir="auto" data-note="'+id+'">'+safe(value)+'</textarea></label>';
const entry=i=>T('Given data','נתוני השאלה')+' · '+title(i);
function prediction(){
 const g=guesses[idx],answer=predicted[idx],order=[0,3,4,7,9].includes(idx)?[2,1]:[1,2];
 if(answer)return '<div class="hint">'+icon('bulb')+'<div><strong>'+T(answer===1?'Correct.':'Look again.',answer===1?'נכון.':'בדקו שוב.')+'</strong>'+rich(g[3])+' '+btn('repredict',T('Predict again','חיזוי חוזר'),'clear')+'</div></div>';
 return '<div class="prediction"><div><strong>'+T('Predict to unlock the controls','חזו את התוצאה כדי לפתוח את הבקרים')+'</strong><p>'+rich(g[0])+'</p></div><div class="row">'+order.map(n=>btn('predict'+n,rich(g[n]))).join('')+'</div></div>'
}
function questionIntro(i){
 return '<div class="given"><strong>'+entry(i)+'</strong><p>'+rich(givens[i])+'</p></div>'
}
function lessonTasks(){
 let list=allTasks.filter(t=>t.i===idx);
 return '<section class="task-list"><div class="row between section"><h2>'+T('Homework tasks','סעיפי התרגיל')+'</h2><span class="muted">'+solvedCount(idx)+' / '+list.length+'</span></div>'+questionIntro(idx)+
 '<p class="muted directions">'+T('Work on paper first. Each task has three optional hints. Solve a changed case without help at least 24 hours later to count it as solved.','פתרו קודם על דף. לכל סעיף יש שלושה רמזים לבחירה. כדי לסמן הצלחה פתרו גרסה שונה ללא עזרה כעבור 24 שעות לפחות.')+'</p>'+
 list.map(t=>'<article class="task" id="task-'+t.id+'">'+taskRow(t)+'</article>').join('')+'</section><div class="actions">'+btn('recall',T('Recall practice','תרגול שליפה'))+btn('topic',T('Quiz this topic','בוחן בנושא הזה'),'primary')+btn('plan',T('Study plan','תוכנית למידה'))+'</div>'
}
function taskRow(t){
 const open=activeTasks[t.id],mark=mastered(t.id)?icon('check'):dueTask(t)?T('Due','לחזרה'):record[t.id]?.first?'↻':'';
 return btn('toggle:'+t.id,taskLabel(t.id)+'<span>'+rich(t.ask)+'</span><b class="state">'+mark+'</b><span class="plus">'+(open?'−':'+')+'</span>','task-head','aria-expanded="'+!!open+'"')+(open?'<div class="work">'+taskBody(t)+'</div>':'')
}
function lineWork(t){
 return t.lines.map(([eq,...reason],i)=>'<div class="operation"><span class="num">'+(i+1)+'</span><div class="opbody"><div class="eq">'+math(eq,true)+'</div><p>'+rich(reason)+'</p></div></div>').join('')+taskArt(t.id)
}
function taskBody(t){
 const id=t.id,d=draft(id),s=skills[t.skill-1],f=record[id],later=d.later;
 const doBtn=(a,label,cl='',props='')=>btn(a+':'+id,label,cl,props);
 let info=later?'<div class="variation"><b>'+T('Changed case · solve the original and this variation','מקרה שונה · פתרו את המקור ואת השינוי')+'</b><p>'+rich(t.variant)+'</p></div>':
 '<div class="row between wrap"><span class="muted">'+T('Method','שיטה')+' '+t.skill+'</span>'+doBtn('skill',tr(s[0])+' ↗','clear')+'</div>';
 if(f?.first&&!later&&!mastered(id)){
  info+='<div class="review-note">'+(dueTask(t)?doBtn('redo',T('Start unaided retry','התחלת ניסיון עצמאי'),'primary'):T('Unaided retry opens ','ניסיון עצמאי ייפתח ב־')+new Date(f.first+day).toLocaleString(he?'he-IL':'en-GB',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}))+'</div>'
 }
 if(mastered(id))info+='<p class="success">'+icon('check')+T(' Solved without hints',' נפתר ללא רמזים')+' '+doBtn('undo',T('Undo','ביטול'),'clear')+'</p>';
 if(!d.shown){
  if(id==='1.3.9')info+='<p>'+T('First write the substitution that measures a deviation from the actual equilibrium.','כתבו תחילה הצבה המודדת הפרעה משיווי המשקל האמיתי.')+'</p>';
  info+=noteField(id,d.note,T('Write your first line here or solve on paper.','כתבו כאן שורה ראשונה או פתרו על דף.'));
  if(!d.tried)info+='<div class="actions">'+doBtn('attempt',T('I made an attempt','ניסיתי לפתור'),'primary')+'</div>';
  else{
   const hints=taskHints(t,s);
   for(let k=0;k<d.hints;k++)info+='<div class="clue"><b>'+T('Hint ','רמז ')+(k+1)+'</b> '+hints[k]+'</div>';
   if(later)info+='<p class="muted">'+T('Asking for help changes this to a practice attempt.','פתיחת רמז תהפוך ניסיון זה לתרגול בלבד.')+'</p>';
   info+='<div class="actions">'+(d.hints<3?doBtn('hint',T('Hint ','רמז ')+(d.hints+1)+' / 3'):'')+doBtn('compare',T('Compare my solution','השוואת הפתרון שלי'),'primary')+'</div>';
  }
 }else{
  if(d.note)info+='<blockquote dir="auto">'+safe(d.note)+'</blockquote>';
  info+='<h3>'+T('Worked solution','פתרון מנומק')+'</h3>'+lineWork(t);
  if(later)info+='<div class="variation">'+rich(t.check)+'</div>';
  info+='<fieldset class="checks"><legend>'+T('Check your reasoning','בדיקת הדרך')+'</legend>'+[T('I verified units or dimensions.','בדקתי יחידות או ממדים.'),T('I tested a limiting case.','בדקתי מקרה גבולי.'),T('I explained the signs and physical direction.','הסברתי את הסימנים והכיוון הפיזיקלי.')].map((v,k)=>'<label><input type="checkbox" data-test="'+id+'" value="'+k+'" '+(d.tests?.[k]?'checked':'')+'> '+v+'</label>').join('')+'</fieldset>';
  const eligible=later&&!d.hints&&dueTask(t);
  if(!mastered(id))info+='<div class="actions">'+doBtn('finish',eligible?T('Solved without hints','פתרתי ללא רמזים'):T('Schedule a fresh attempt','קביעת ניסיון חוזר'),'primary',d.tests?.filter(Boolean).length===3?'':'disabled')+(eligible?doBtn('retry',T('I need more practice','דרוש לי עוד תרגול')):'')+'</div>';
  info+='<p class="muted">'+T('Check the derivation yourself. The quiz grades numerical answers and judgments about methods.','בדקו בעצמכם את הפיתוח. בבוחן נבדקות אוטומטית תשובות מספריות והערכות של טענות.')+'</p>'
 }
 return info
}
function refreshTask(id,focus=false){
 const row=document.getElementById('task-'+id);
 if(!row)return;
 row.innerHTML=taskRow(taskById[id]);
 if(focus)row.scrollIntoView({block:'start'})
}
function storeStudy(){save('mastery',record)}
function openTask(id,redo=false){
 const t=taskById[id];if(!t)return;
 activeTasks[id]=true;
 if(redo)drafts[id]={later:true,hints:0};
 go(t.i);refreshTask(id,true)
}
function handleTask(action,id){
 let t=taskById[id],d=draft(id);
 switch(action){
 case 'toggle':activeTasks[id]=!activeTasks[id];break;
 case 'skill':return methodView(t.skill);
 case 'attempt':d.tried=true;break;
 case 'hint':d.hints=Math.min(3,d.hints+1);break;
 case 'compare':if(d.tried)d.shown=true;break;
 case 'redo':if(dueTask(t))drafts[id]={later:true,hints:0};break;
 case 'undo':delete record[id];drafts[id]={hints:0};storeStudy();shell();break;
 case 'finish':case 'retry':
  if(!d.shown||d.tests?.filter(Boolean).length!==3)return;
  if(action==='finish'&&d.later&&!d.hints&&dueTask(t))record[id].solved=Date.now();
  else record[id]={first:Date.now()};
  drafts[id]={hints:0};storeStudy();shell();
  $('.task-list .section .muted').textContent=solvedCount(idx)+' / '+tasks[idx].length;
  break;
 }
 if(action==='undo')$('.task-list .section .muted').textContent=solvedCount(idx)+' / '+tasks[idx].length;
 refreshTask(id,['compare','redo','finish','retry'].includes(action))
}
document.addEventListener('input',e=>{
 const u=e.target;
 if(u.dataset.note&&u.dataset.note!=='mixed')draft(u.dataset.note).note=u.value;
 if(u.dataset.test){
  const d=draft(u.dataset.test);(d.tests??=[])[+u.value]=u.checked;
  const b=u.closest('.task').querySelector('[data-a^="finish:"]');if(b)b.disabled=d.tests.filter(Boolean).length!==3
 }
});
function dialogPage(name,body){
 const dia=$('dialog');
 dia.innerHTML='<div class="row between"><h2>'+name+'</h2>'+btn('close',icon('close'),'','aria-label="'+T('Close','סגירה')+'"')+'</div>'+body;
 if(!dia.open)dia.showModal();dia.scrollTop=0
}
function methodView(n){
 const s=skills[n-1];
 const group=allTasks.filter(t=>t.skill===n);
 dialogPage(n+' · '+tr(s[0]),'<p>'+rich(s[1])+'</p><h3>'+T('1. Worked example','1. דוגמה פתורה')+'</h3><p>'+rich(s[2])+'</p><h3>'+T('2. Explain it aloud','2. הסבירו בקול')+'</h3><p>'+T('Which condition allows the first step? Point to the term that would change if the condition failed.','איזה תנאי מאפשר את הצעד הראשון? הצביעו על האיבר שהיה משתנה בלעדיו.')+'</p><h3>'+T('3. Find the error','3. מצאו את הטעות')+'</h3><p>'+rich(s[3])+'</p><details><summary>'+T('Check the correction','בדקו את התיקון')+'</summary>'+rich(s[4])+'</details><h3>'+T('4. Solve independently','4. פתרו לבד')+'</h3><p>'+rich(s[5])+'</p><details><summary>'+T('Check the result','בדיקת התוצאה')+'</summary>'+rich(s[6])+'</details><h3>'+T('Related tasks','סעיפים קשורים')+'</h3><div class="actions">'+group.map(t=>btn('jump:'+t.id,taskLabel(t.id))).join('')+'</div>')
}
const sequence=[
 ['1.1 1.2',''],['1.3','1.1.6'],['2.1','1.2.2 1.2.6'],['2.2.1-7','1.3.9'],['2.2.8-9 3.1.1-3','2.1.3'],['3.1.4-8 3.2','1.3.7 1.3.8'],['3.3.1-5','2.1.6 2.1.8'],['3.3.6-9','3.1.4 3.1.7'],['3.4.1-5','2.2.8'],['3.4.6-8 2.3.1-3','3.3.7'],['2.3.4-5','mix']
];
function planView(){
 function links(key){
  if(key==='mix')return btn('mix10',T('One from each problem','אחד מכל שאלה'));
  if(!key)return '—';
  return key.split(' ').map(id=>btn('jump:'+id.split('-')[0],'<bdi>'+id.replace('-','–')+'</bdi>')).join(' ')
 }
 const due=allTasks.filter(dueTask);
 dialogPage(T('Study plan','תוכנית למידה'),'<p>'+T('Use these 11 sessions in order or follow the suggested dates. Tap a number to open the first task in a range.','למדו לפי סדר 11 המפגשים או לפי התאריכים המוצעים. לחצו על מספר לפתיחת הסעיף הראשון בטווח.')+'</p><h3>'+T('Ready for an unaided retry','מוכנים לניסיון עצמאי')+'</h3><div class="actions">'+(due.map(t=>btn('due:'+t.id,taskLabel(t.id))).join('')||T('No retries due yet.','עדיין אין סעיפים לחזרה.'))+'</div><table><thead><tr><th>'+T('Day','יום')+'</th><th>'+T('New work','חומר חדש')+'</th><th>'+T('Blank page','מדף ריק')+'</th></tr></thead><tbody>'+sequence.map(([fresh,again],j)=>'<tr><td>'+new Date(2026,11,28+j).toLocaleDateString(he?'he-IL':'en-GB',{day:'numeric',month:'short'})+'</td><td>'+links(fresh)+'</td><td>'+links(again)+'</td></tr>').join('')+'</tbody></table><h3>'+T('11 transferable skills','11 מיומנויות')+'</h3><div class="actions">'+skills.map((s,j)=>btn('method:'+(j+1),tr(s[0]))).join('')+'</div>')
}
let mixed=null,lastTopic=-1;
const pick=list=>list[Math.floor(Math.random()*list.length)];
function mixStart(round=false,changed=false,whole=false){
 const pool=allTasks.filter(t=>choice<0||t.i===choice);
 const seq=round?lessons.map((_,i)=>pick(allTasks.filter(t=>t.i===i))).sort(()=>Math.random()-.5):[pick(choice<0?pool.filter(t=>t.i!==lastTopic):pool)];
 mixed={seq,pos:0,changed,whole,marks:{}};mixQuestion()
}
function mixQuestion(){
 const m=mixed,t=m.seq[m.pos];lastTopic=t.i;
 Object.assign(m,{submitted:false,good:Math.random()<.5,note:'',answer:null,end:timed?Date.now()+900000:0,expired:false});
 page='quiz';render(true)
}
function mixedView(){
 if(mixed.whole)return wholeView();
 const m=mixed,t=m.seq[m.pos],s=skills[t.skill-1];
 return '<div class="row between">'+badge(t.i)+'<bdi id="clock"></bdi></div><h1>'+T('Method practice','תרגול שיטה')+' '+taskLabel(t.id)+'</h1>'+(m.seq.length>1?'<p>'+(m.pos+1)+' / '+m.seq.length+'</p>':'')+questionIntro(t.i)+
 '<div class="card"><h3>'+rich(t.ask)+'</h3>'+(m.changed?'<p>'+rich(t.variant)+'</p>':'')+
 '<p>'+T('Work on paper first. Identify the principle and justify your first equation. Then judge the following claim about the same skill.','פתרו קודם על דף. זהו את העיקרון ונמקו את המשוואה הראשונה. אחר כך העריכו את הטענה הבאה על אותה מיומנות.')+'</p>'+
 (m.submitted?(m.note?'<blockquote dir="auto">'+safe(m.note)+'</blockquote>':''):noteField('mixed',m.note,T('Your reasoning (optional if written on paper)','הנימוק שלכם (אפשר גם על דף)')))+
 '<div class="claim">'+rich(s[m.good?2:3])+'</div>'+
 (!m.submitted?'<div class="actions">'+btn('judge1',T('Valid reasoning','נימוק תקין'),'primary')+btn('judge0',T('There is an error','יש טעות'))+btn('endmix',T('End attempt','סיום הניסיון'),'clear')+'</div>':
 '<div class="feedback '+(m.answer===m.good?'good':'')+'"><strong>'+(m.expired?T('Time is up. ','הזמן נגמר. '):m.answer===m.good?T('Correct judgment. ','הערכה נכונה. '):T('Reconsider the claim. ','בדקו שוב את הטענה. '))+'</strong>'+rich(s[m.good?1:4])+'</div><h3>'+T('Compare your derivation','השוו את הפיתוח')+'</h3>'+lineWork(t)+(m.changed?'<p>'+rich(t.check)+'</p>':'')+'<p>'+T('Only the judgment is graded. Check your signs, units and one limiting case on paper.','רק הערכת הטענה נבדקת אוטומטית. בדקו על הדף סימנים, יחידות ומקרה גבולי.')+'</p><div class="actions">'+(m.pos+1<m.seq.length?btn('nextmix',T('Next problem','שאלה הבאה'),'primary'):btn('endmix',T('Finish round','סיום הסבב'),'primary'))+btn('jump:'+t.id,T('Study this task','ללימוד הסעיף'))+'</div>')+'</div>'
}
function mixClock(){
 if(!mixed?.end||mixed.submitted)return;
 let left=Math.max(0,Math.ceil((mixed.end-Date.now())/1000));
 if(!left){mixed.expired=mixed.submitted=true;if(page==='quiz')render();return}
 if(page==='quiz'&&$('#clock'))$('#clock').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
setInterval(mixClock,500);
function mixMenu(){
 return '<div class="method-menu"><h3>'+T('Practice the method','תרגול דרך הפתרון')+'</h3><p>'+T('Draw from 78 numbered tasks using the pool and timer above. Mixed practice can feel harder because you choose the method yourself.','הגרילו מתוך 78 סעיפים לפי המאגר והזמן שבחרתם. תרגול מעורב עשוי להרגיש קשה יותר כי עליכם לבחור שיטה בעצמכם.')+'</p><div class="actions">'+btn('whole',T('Full homework problem','שאלה מלאה מתרגיל הבית'),'primary')+btn('mix',T('One written task','סעיף אחד בכתב'),'primary')+btn('changed',T('Changed case','מקרה שונה'))+btn('mix10',T('Mix all 10 problems','ערבוב כל 10 השאלות'))+'</div></div>'
}
function courseClick(act){
 const [a,id]=act.split(':');
 if(a==='jump'||a==='due'){
  if($('dialog').open)$('dialog').close();
  mixed=null;
  if(id.length===3)return go(lessons.findIndex((_,i)=>code(i)===id));
  return openTask(id,a==='due')
 }
 if(a==='method')return methodView(+id);
 if(a==='ref')return refJump(id);
 if(id)return handleTask(a,id);
 if(a==='plan')return planView();
 if(a.startsWith('predict')||a==='repredict'){
  predicted[idx]=a==='repredict'?0:Number(a.at(-1));render();return
 }
 if(a==='examdone'){mixed.submitted=true;render(true);return}
 if(a==='whole'||a==='mix'||a==='mix10'||a==='changed'){
  if($('dialog').open)$('dialog').close();
  quiz=null;mixStart(a==='mix10',a==='changed',a==='whole');return
 }
 if(a==='judge1'||a==='judge0'){mixed.answer=a==='judge1';mixed.submitted=true;render();return}
 if(a==='nextmix'){mixed.pos++;mixQuestion();return}
 if(a==='endmix'){mixed=null;render(true);return}
}
document.addEventListener('input',e=>{if(e.target.dataset.note==='mixed'&&mixed)mixed.note=e.target.value});


function examFigure(i){
 const values=ranges[i].map(r=>r[6]);
 const small=i>=2&&i<=5;
 let image;
 if(small){
  const frame=switchFrame;
  switchFrame={side:1,sample:0.55};
  image=mechanism(i,values,0);
  switchFrame=frame
 }else{
  image=model(i,values,0,false)[0];
  if(i===9)image=line(68,140,432,140,ink,12)+spring(68,240,68,140,blue)+spring(250,240,250,140,teal)+wall(35,240,300,240)+label(50,145,'A')+label(454,145,'B')+label(250,119,'G')+label(100,195,'k',blue)+label(284,195,'4k',teal)+dot(162,140,7,orange)+label(162,119,'P',orange)+dot(350,140,7,teal)+label(350,119,'S',teal)
 }
 return '<svg class="exam-figure" dir="ltr" role="img" aria-label="'+title(i)+'" viewBox="'+(small?'0 0 270 184':'0 0 500 282')+'">'+image+'</svg>'
}
function wholeView(){
 const m=mixed,i=m.seq[0].i,rows=allTasks.filter(t=>t.i===i);
 const n=rows.filter(t=>m.marks[t.id]).length;
 const list=rows.map(t=>{
  const title=taskLabel(t.id)+'<span>'+rich(t.ask)+'</span>';
  if(!m.submitted)return '<li>'+title+'</li>';
  return '<details><summary>'+title+'</summary>'+lineWork(t)+'<label><input type="checkbox" data-grade="'+t.id+'" '+(m.marks[t.id]?'checked':'')+'> '+T('My method and result agree. I checked units, signs and a limit.','הדרך והתוצאה תואמות. בדקתי יחידות, סימנים ומקרה גבולי.')+'</label></details>'
 }).join('');
 return '<div class="row between">'+badge(i)+'<bdi id="clock"></bdi></div><h1>'+title(i)+'</h1><div class="exam-setup">'+examFigure(i)+questionIntro(i)+'</div>'+
 '<p class="lead">'+(m.submitted?T('Open each part to check your written work. Your self-assessment is separate from delayed practice.','פתחו כל סעיף ובדקו את הפתרון שכתבתם. ההערכה העצמית נפרדת מהחזרה המאוחרת.'):T('Solve the whole problem on paper without hints. Label each part and explain one physical check.','פתרו את כל השאלה על דף בלי רמזים. סמנו כל סעיף והסבירו בדיקה פיזיקלית אחת.'))+'</p>'+
 (m.expired?'<p class="review-note">'+T('Time is up.','הזמן נגמר.')+'</p>':'')+
 '<div class="exam">'+(m.submitted?list:'<ol>'+list+'</ol>')+'</div>'+
 (m.submitted?'<strong>'+T('Self-checked parts','סעיפים שנבדקו בהצלחה')+' <bdi id="grade">'+n+' / '+rows.length+'</bdi></strong>':'')+
 '<div class="actions">'+(m.submitted?btn('endmix',T('Finish','סיום'),'primary'):btn('examdone',T('Finish and compare','סיום והשוואה'),'primary')+btn('endmix',T('End attempt','סיום הניסיון')))+
 (m.submitted?btn('jump:'+code(i),T('Review model','חזרה למודל')):'')+'</div>'
}
document.addEventListener('change',e=>{
 const id=e.target.dataset.grade;
 if(!id||!mixed?.whole)return;
 mixed.marks[id]=e.target.checked;
 $('#grade').textContent=Object.values(mixed.marks).filter(Boolean).length+' / '+tasks[mixed.seq[0].i].length
});
function taskHints(t,s){
 if(t.id==='2.2.8')return [
  T('Match the work removed in one cycle. First state what survives at strict first order.','השוו את האנרגיה האובדת במחזור. קודם קבעו מה נשאר בסדר ראשון ממש.'),
  math(String.raw`E_d=\int_0^{2\pi/\Omega}\frac{\lambda\theta^2\theta'^2}{1-\eta}\,d\tau`),
  math(String.raw`\theta=A\cos(\Omega\tau-\phi),\quad E_{\rm eq}=\pi\lambda_{\rm eq}A^2\Omega`)];
 if(t.id==='1.3.9')return [rich(s[1]),T('The load shifts the minimum downhill. Which point has zero slope?','העומס מזיז את המינימום במורד. באיזו נקודה השיפוע אפס?'),math('x=x_e+z,\\quad V\'(x_e)=0')];
 if(t.id==='3.2.6')return [T('A reference trajectory can replace a stationary equilibrium.','אפשר להחליף נקודת מנוחה במסלול ייחוס.'),T('Take the hanging direction and integrate the radial acceleration until contact.','בחרו בכיוון האנכי ובצעו אינטגרציה לתאוצה הרדיאלית עד למגע.'),math(String.raw`\ddot r_b=g,\quad\theta_b=0`)];
 return [rich(s[1]),rich(t.lines[0].slice(1)),'<div class="eq">'+math(t.lines[0][0],true)+'</div>']
}

init();render();
