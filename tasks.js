// Each block has a skill number and prompt, reasoned algebra lines, then a changed case and check.
const tasks=[];
function parseTasks(s){
 return s.trim().split(/\r?\n\r?\n/).map(block=>{
  const lines=block.split(/\r?\n/).map(r=>r.split('|'));
  const [skill,...ask]=lines.shift(),[en,he,...check]=lines.pop();
  if(ask.length!==2||check.length!==2||!lines.length||lines.some(l=>l.length!==3))throw Error('Malformed task '+ask);
  return {skill:+skill,ask,lines,variant:[en,he],check};
 })
}
tasks.push(parseTasks(String.raw`5|Derive the bar’s equations of motion using Newton’s laws.|גזרו את משוואות התנועה של המוט בעזרת חוקי ניוטון.
u_{1,2}=x\pm b\sin\theta|Choose rightward translation and clockwise rotation. Project each signed attachment radius horizontally.|בחרו הזזה ימינה וסיבוב עם השעון. הקרינו את מרחקי החיבורים על הציר האופקי.
f_1=-k_1u_1,\quad f_2=-k_2u_2|A stretched spring pulls to the left. Keep the signs of the extensions.|קפיץ מתוח מושך שמאלה. שמרו על סימני ההתארכויות.
m\ddot x=F+f_1+f_2|Sum the three horizontal forces.|סכמו את שלושת הכוחות האופקיים.
J_G=\frac{m(2L)^2}{12}=\frac{mL^2}{3}|Use the inertia of a uniform bar about its center.|השתמשו בהתמד מוט אחיד סביב מרכזו.
J_G\ddot\theta=[aF+b(f_1-f_2)]\cos\theta|Take moments about G. Each vertical lever arm is shortened by the cosine.|סכמו מומנטים סביב מרכז המסה. כל זרוע אנכית מתקצרת בגורם הקוסינוס.
Move the push below G by $a$. Which term changes?|העבירו את הכוח למרחק $a$ מתחת למרכז. מה משתנה?|Only the drive moment reverses to $-aF\cos\theta$. Its units are N m.|רק מומנט העירור מתהפך ל־$-aF\cos\theta$. היחידות הן ניוטון מטר.

1|Determine the degrees of freedom and choose generalized coordinates.|קבעו את מספר דרגות החופש ובחרו קואורדינטות מוכללות.
q_1=x,\quad q_2=\theta|Freeze the center. The bar can still turn. Prevent rotation and it can still translate.|קבעו את המרכז. המוט עדיין יכול להסתובב. עצרו את הסיבוב ועדיין תיתכן הזזה.
n=2|Use the horizontal and angular motions specified. If vertical motion is free there is also a third, uncoupled coordinate in this horizontal-force model.|במודל הנתון נכללות הזזה אופקית וזווית. אם גם התנועה האנכית חופשית יש קואורדינטה שלישית בלתי מצומדת במודל הכוחות האופקיים.
Pin G. How many freedoms remain?|מקבעים את המרכז בציר. כמה דרגות חופש נשארות?|One rotation. The horizontal displacement is now prescribed.|סיבוב אחד. ההעתק האופקי מוכתב כעת.

2|Find the exact horizontal displacements of the upper and lower attachments in terms of $x,\theta$.|מצאו את ההעתקים האופקיים המדויקים של שני החיבורים כתלות ב־$x,\theta$.
u(s)=x+s\sin\theta|A point at signed height $s$ traces a circle around the translating center.|נקודה בגובה מכוון $s$ מתארת מעגל סביב המרכז הנע.
u_1=x+b\sin\theta,\quad u_2=x-b\sin\theta|Substitute the two signed distances before approximating anything.|הציבו את שני המרחקים המכוונים לפני כל קירוב.
Let $b=0.4$ m, $x=0$, $\theta=30^\circ$. Find both extensions.|הציבו $b=0.4$ מ׳, $x=0$, $\theta=30^\circ$. מהן ההתארכויות?|$+0.2,-0.2$ m. Pure rotation gives opposite signs.|$+0.2,-0.2$ מ׳. סיבוב טהור נותן סימנים הפוכים.

3|Write the exact kinetic energy and the potential energy stored in the springs.|רשמו אנרגיה קינטית מדויקת ואנרגיה פוטנציאלית בקפיצים.
T=\tfrac12m\dot x^2+\tfrac12(mL^2/3)\dot\theta^2|Split rigid-body motion at the center of mass.|הפרידו בין הזזת מרכז המסה לסיבוב סביבו.
V=\tfrac12 k_1(x+b\sin\theta)^2+\tfrac12 k_2(x-b\sin\theta)^2|Square the stretch of each spring separately and add its energy.|העלו כל התארכות בריבוע בנפרד וחברו את האנרגיות.
Double both stiffnesses at fixed position. What changes?|הכפילו את שתי הקשיחויות במצב נתון. מה משתנה?|$V$ doubles. For unchanged velocities $T$ stays fixed. Both have units of joules.|$V$ מוכפלת. באותן מהירויות $T$ נשארת קבועה. שתיהן בג׳ול.

4|Determine the generalized forces associated with $x$ and $\theta$.|חשבו את הכוחות המוכללים המתאימים ל־$x$ ול־$\theta$.
\delta u_F=\delta x+a\cos\theta\,\delta\theta|Nudge the point of application at signed height $a$.|תנו העתק וירטואלי לנקודת ההפעלה בגובה $a$.
\delta W=F\delta u_F\Rightarrow (Q_x,Q_\theta)=(F,Fa\cos\theta)|Read the coefficients. Springs already appear in $V$.|קראו את המקדמים. הקפיצים כבר נכללו בפוטנציאל.
At $\theta=60^\circ$ how large is the moment?|מהו המומנט כאשר $\theta=60^\circ$?|$Fa/2$ in N m. At $90^\circ$ it vanishes.|$Fa/2$ בניוטון מטר. בתשעים מעלות הוא מתאפס.

5|Use Lagrange’s equations to derive both nonlinear equations.|גזרו בשיטת לגרנז׳ את שתי המשוואות הלא לינאריות.
\frac{d}{dt}T_{\dot q}-T_q+V_q=Q_q|Use each independent coordinate once. Subscripts here denote partial derivatives.|כתבו משוואה לכל קואורדינטה. אינדקס תחתון כאן מסמן נגזרת חלקית.
V_x=k_1u_1+k_2u_2,\quad V_\theta=b\cos\theta(k_1u_1-k_2u_2)|Apply the chain rule to the extensions from task 3.|הפעילו את כלל השרשרת על ההתארכויות מסעיף 3.
m\ddot x+k_1u_1+k_2u_2=F|Translation has constant inertia and $T_x=0$.|המסה קבועה והאנרגיה הקינטית אינה תלויה במקום.
J_G\ddot\theta+b\cos\theta(k_1u_1-k_2u_2)=Fa\cos\theta|Insert the angular momentum derivative and the external moment. Compare with task 1.|הציבו את נגזרת התנע הזוויתי ואת המומנט החיצוני והשוו לסעיף 1.
Set $b=0$. What remains in the rotation equation?|הציבו $b=0$. מה נשאר במשוואת הסיבוב?|$J_G\ddot\theta=Fa\cos\theta$. The springs have no moment arm.|$J_G\ddot\theta=Fa\cos\theta$. לקפיצים אין זרוע.

7|Derive both approximate equations for small rotations.|גזרו את שתי המשוואות המקורבות לסיבובים קטנים.
\sin\theta\simeq\theta,\quad\cos\theta\simeq1|Expand about zero in radians. Drop products of perturbations.|פתחו סביב אפס ברדיאנים. השמיטו מכפלות של הפרעות.
m\ddot x+(k_1+k_2)x+b(k_1-k_2)\theta=F|Collect translation terms in the force sum.|אספו את איברי ההזזה בסכום הכוחות.
J_G\ddot\theta+b(k_1-k_2)x+b^2(k_1+k_2)\theta=Fa|In the moment difference the two rotational contributions add.|בהפרש המומנטים שתי תרומות הסיבוב מתחברות.
Swap $k_1,k_2$. Which coefficients reverse?|החליפו בין $k_1,k_2$. אילו מקדמים מתהפכים?|Both cross terms reverse. The two diagonal stiffnesses are unchanged.|שני איברי הצימוד מחליפים סימן. הקשיחויות באלכסון נשמרות.

5|When do translation and rotation decouple in the small-angle model? Explain.|מתי ההזזה והסיבוב אינם מצומדים במודל הלינארי? הסבירו.
K_{x\theta}=K_{\theta x}=b(k_1-k_2)|Inspect both cross terms. The mass matrix is already diagonal.|בדקו את שני איברי הצימוד. מטריצת המסה כבר אלכסונית.
b\ne0\Rightarrow k_1=k_2|Equal spring forces from a pure translation give equal and opposite moments.|בהזזה טהורה כוחות שווים יוצרים מומנטים שווים ומנוגדים.
What if the attachment heights are $+b$ and $-2b$?|מה אם גובהי החיבורים הם $+b$ ו־$-2b$?|Require $k_1b=2k_2b$, hence $k_1=2k_2$.|דרוש $k_1b=2k_2b$ ולכן $k_1=2k_2$.

4|Explain the role of the load eccentricity $a$.|הסבירו את תפקיד האקסצנטריות $a$ של הכוח.
Q_\theta=Fa\cos\theta\simeq Fa|Follow the line of action. A longer perpendicular lever amplifies the input torque.|עקבו אחרי קו הפעולה. זרוע ניצבת גדולה יותר מגבירה את מומנט העירור.
\partial K/\partial a=0|For a prescribed force in this linear model, $a$ changes the input only. A centered force can still cause rotation through unequal springs.|במודל הלינארי לכוח נתון, המרחק משנה רק את העירור. גם כוח במרכז יכול ליצור סיבוב דרך קפיצים שונים.
Double $a$ with equal springs. Does the natural frequency change?|הכפילו את $a$ בקפיצים שווים. האם התדר הטבעי משתנה?|No. The torque doubles while mass and stiffness stay fixed.|לא. המומנט מוכפל והמסה והקשיחות קבועות.`));
tasks.push(parseTasks(String.raw`1|Count the degrees of freedom and choose coordinates.|קבעו את מספר דרגות החופש ובחרו קואורדינטות.
s=r\theta|No slip fixes the cable travel from clockwise rotation.|ללא החלקה תנועת הכבל נקבעת מהסיבוב עם השעון.
q=(\theta,x),\quad n=2|The right spring stretches independently. Measure $x$ downward from static equilibrium.|הקפיץ הימני נמתח בנפרד. מדדו את $x$ מטה משיווי משקל סטטי.
Replace the right spring by a taut cable. How many freedoms remain?|החליפו את הקפיץ הימני בכבל מתוח. כמה דרגות חופש נשארות?|One, since $x=r\theta$.|אחת, כי $x=r\theta$.

2|Express both spring elongations in the chosen coordinates.|בטאו את התארכויות שני הקפיצים בקואורדינטות שנבחרו.
u_1=r\theta|The left cable end rises relative to the fixed lower support.|הקצה השמאלי עולה ביחס לעוגן התחתון הקבוע.
u_2=x-r\theta|Subtract downward top travel from downward bottom travel.|החסירו את ירידת הקצה העליון מירידת התחתון.
The cable descends 7 cm and the mass descends 4 cm. Find $u_2$.|הכבל יורד 7 ס״מ והמסה יורדת 4 ס״מ. מצאו $u_2$.|$-3$ cm relative to the static stretch.|$-3$ ס״מ ביחס להתארכות הסטטית.

3|Write the total kinetic energy.|רשמו את האנרגיה הקינטית הכוללת.
T_p=I\dot\theta^2/2|The fixed axle permits pure rotation.|הציר הקבוע מאפשר סיבוב טהור.
T=T_p+m\dot x^2/2|Add translation of the mass. The cable is massless.|הוסיפו את תנועת המסה. הכבל חסר מסה.
Use $s=r\theta$ instead. What inertia multiplies $\dot s^2/2$?|עברו אל $s=r\theta$. מהו מקדם $\dot s^2/2$?|$I/r^2$, measured in kg.|$I/r^2$ בק״ג.

3|Write the total potential energy.|רשמו את האנרגיה הפוטנציאלית הכוללת.
V_1=\tfrac12 k_1r^2\theta^2|Square the left elongation.|העלו את ההתארכות השמאלית בריבוע.
V=V_1+\tfrac12k_2(x-r\theta)^2|Static preload cancels the linear gravity term in these incremental coordinates.|המתיחה הסטטית מבטלת את איבר הכבידה הלינארי בקואורדינטות אלה.
Take $x=r\theta$. Is all elastic energy zero?|עבור $x=r\theta$ האם כל האנרגיה האלסטית מתאפסת?|Only the right increment vanishes. $V_1$ remains.|רק התרומה הימנית מתאפסת. $V_1$ נשארת.

4|Find the generalized forces for $x$ and $\theta$.|מצאו את הכוחות המוכללים עבור $x$ ו־$\theta$.
\delta W=M(t)\delta\theta-c\dot x\,\delta x|The ground damper resists mass velocity. The motor acts on the axle.|המרסן לקרקע מתנגד למהירות המסה. המנוע פועל על הציר.
Q_x=-c\dot x,\quad Q_\theta=M(t)|Read the independent virtual displacement coefficients.|קראו את מקדמי ההעתקים הווירטואליים.
Reverse the mass velocity. Does damper power change sign?|הפכו את מהירות המסה. האם הספק המרסן משנה סימן?|$-c\dot x^2\le0$ in both directions.|בשני הכיוונים $-c\dot x^2\le0$.

5|Derive the equations of motion using Lagrange’s equations.|גזרו את משוואות התנועה בשיטת לגרנז׳.
V_x=k_2(x-r\theta),\quad V_\theta=k_1r^2\theta-rV_x|Take the two partial derivatives of the same potential.|גזרו את אותו פוטנציאל לפי שתי הקואורדינטות.
m\ddot x+c\dot x+k_2(x-r\theta)=0|Add the mass acceleration and move damping to the left.|הוסיפו את איבר ההתמד והעבירו את הריסון שמאלה.
I\ddot\theta+(k_1+k_2)r^2\theta-k_2rx=M(t)|The second row balances torque. Check both cross terms are $-k_2r$.|השורה השנייה היא מאזן מומנטים. שני איברי הצימוד שווים ל־$-k_2r$.
Disconnect $k_2$. What is the pulley frequency?|נתקו את $k_2$. מהו תדר הגלגלת?|$\omega=r\sqrt{k_1/I}$ in rad/s.|$\omega=r\sqrt{k_1/I}$ ברדיאנים לשנייה.`));
tasks.push(parseTasks(String.raw`1|Determine and justify the number of degrees of freedom.|קבעו ונמקו את מספר דרגות החופש.
\mathbf r=\mathbf r_0+x\mathbf e_x|The straight guide fixes the direction. Measure $x$ downhill from the closest point.|המסילה קובעת כיוון. מודדים $x$ במורד מהנקודה הקרובה לעוגן.
n=1|One distance fixes the bead, actuator length and angle.|מרחק יחיד קובע את מיקום החרוז, אורך הבוכנה וזוויתה.
If the base can slide independently along a second rail, how many coordinates are needed?|אם העוגן מחליק עצמאית על מסילה שנייה, כמה קואורדינטות דרושות?|Two independent positions.|שני מיקומים בלתי תלויים.

2|Derive the instantaneous actuator length $\ell(x)$.|גזרו את אורך הבוכנה הרגעי $\ell(x)$.
\ell^2=a^2+x^2|The shortest distance to a line is perpendicular to it.|המרחק הקצר ביותר לישר ניצב לו.
\ell=\sqrt{a^2+x^2},\quad u=\ell-\ell_0|Choose the positive length. Subtract free length for spring stretch.|בחרו באורך החיובי וחסרו את האורך הרפוי לקבלת ההתארכות.
Take $a=3$, $x=-4$, $\ell_0=6$ in metres. Find stretch.|עבור $a=3$, $x=-4$, $\ell_0=6$ במטרים, מצאו התארכות.|$5-6=-1$ m, a compression.|$5-6=-1$ מ׳, כלומר כיווץ.

3|Write the kinetic energy $T(x,\dot x)$.|רשמו את האנרגיה הקינטית $T(x,\dot x)$.
\dot{\mathbf r}=\dot x\mathbf e_x|Differentiate along the fixed straight wire.|גזרו לאורך התיל הישר הקבוע.
T=\tfrac12m\dot x^2|The unit direction has length one. Ignore actuator mass.|אורך וקטור היחידה הוא אחת. מזניחים את מסת הבוכנה.
Triple the speed. How does $T$ change?|הגדילו את המהירות פי שלושה. כיצד משתנה $T$?|It grows ninefold, independent of direction.|האנרגיה גדלה פי תשעה בלי תלות בכיוון.

3|Write $V(x)$ including gravity and spring deformation.|רשמו $V(x)$ כולל כבידה ועיוות הקפיץ.
h(x)=-x\sin\theta|Choose zero height at the closest point. Downhill motion reduces height.|בחרו גובה אפס בנקודה הקרובה. תנועה במורד מורידה גובה.
V=\tfrac12 k(\ell-\ell_0)^2-mgx\sin\theta|Add elastic and gravitational energies in joules.|חברו אנרגיה אלסטית וכבידתית בג׳ול.
Turn the wire horizontal. Is $V$ even in $x$?|הפכו את התיל לאופקי. האם הפוטנציאל זוגי?|Yes. Only the even spring term remains.|כן. נשאר רק איבר הקפיץ הזוגי.

4|Determine the generalized force from the velocity law and moment $M(t)$.|מצאו את הכוח המוכלל מחוק המהירות ומהמומנט $M(t)$.
\varphi=\arctan(x/a),\quad \varphi'=\frac a{a^2+x^2}|Choose positive moment toward increasing actuator angle.|בחרו מומנט חיובי בכיוון הגדלת זווית הבוכנה.
Q_x=c_1\dot x-c_3\dot x^3+M(t)\varphi'|Divide virtual work by $\delta x$. The cubic coefficient needs units $\mathrm{N\,s^3/m^3}$.|חלקו עבודה וירטואלית ב־$\delta x$. יחידות המקדם המעוקב הן $\mathrm{N\,s^3/m^3}$.
At $x=0$ double $a$. How does the torque contribution change?|ב־$x=0$ הכפילו את $a$. כיצד משתנה תרומת המומנט?|$M/a$ halves and has units of force.|$M/a$ קטן לחצי ויחידותיו כוח.

5|Derive the nonlinear equation for $x(t)$ using Lagrange’s equation.|גזרו את המשוואה הלא לינארית עבור $x(t)$ בשיטת לגרנז׳.
\ell'=x/\ell,\quad V'=k(\ell-\ell_0)x/\ell-mg\sin\theta|Differentiate the spring energy through its changing length.|גזרו את אנרגיית הקפיץ דרך שינוי האורך.
m\ddot x+kx(1-\ell_0/\ell)-mg\sin\theta=c_1\dot x-c_3\dot x^3+\frac{Ma}{a^2+x^2}|Use constant mass and the work term from task 5. Positive $c_1$ injects energy near rest.|השתמשו במסה הקבועה ובאיבר העבודה מסעיף 5. מקדם חיובי $c_1$ מוסיף אנרגיה ליד מנוחה.
Set $\ell_0=0$ and remove all nonconservative loads. Is the spring term linear?|אפסו את האורך הרפוי ואת הכוחות הלא משמרים. האם איבר הקפיץ לינארי?|Yes, it reduces to $kx$.|כן, מתקבל $kx$.

6|For $\ell_0=0.2$ m and $M=0$, find all conservative equilibria.|עבור $\ell_0=0.2$ מ׳ וללא מומנט מצאו את כל נקודות שיווי המשקל המשמרות.
f(x)=4x(1-0.2/\sqrt{1+x^2})-4.905|Set acceleration and velocity to zero. Insert the given parameters in $V'$.|אפסו תאוצה ומהירות. הציבו את הנתונים בנגזרת הפוטנציאל.
f'(x)=4[1-0.2/(1+x^2)^{3/2}]\ge3.2|The slope is positive everywhere, so at most one root exists.|השיפוע חיובי בכל מקום ולכן יש לכל היותר שורש אחד.
f(1)<0<f(2),\quad x_{j+1}=x_j-f(x_j)/f'(x_j)|Bracket the sign change. Use Newton steps from the midpoint or bisect repeatedly.|תחמו את שינוי הסימן. הפעילו את שיטת ניוטון מאמצע התחום או חצו אותו שוב ושוב.
1.5\to1.38887\to1.38854\ \mathrm m|Stop when the residual is below $10^{-4}$ N.|עצרו כשגודל השארית קטן מ־$10^{-4}$ ניוטון.
Reverse the slope of the wire, keeping the positive axis rightward. Where is the root?|הפכו את שיפוע התיל ושמרו על כיוון חיובי ימינה. היכן השורש?|$-1.38854$ m because the gravity component reverses.|$-1.38854$ מ׳ כי רכיב הכבידה מתהפך.

6|Analyze local stability using the potential.|בדקו יציבות מקומית בעזרת הפוטנציאל.
V''=k(1-\ell_0a^2/\ell^3)|Differentiate $x/\ell$ by the quotient rule.|גזרו את $x/\ell$ לפי כלל המנה.
V''(1.38854)=3.84033\ \mathrm{N/m}>0|A small displacement raises potential on either side. This is conservative stability.|העתק קטן לשני הצדדים מעלה את הפוטנציאל. זו יציבות במערכת המשמרת.
Restore the positive linear velocity force. Is the minimum still stable?|החזירו את הכוח הלינארי החיובי במהירות. האם המינימום עדיין יציב?|No. $\dot E\simeq c_1\dot x^2>0$ during small nonzero motion.|לא. בתנועה קטנה שאינה אפס $\dot E\simeq c_1\dot x^2>0$.

7|Linearize by quadratic energies and by direct Taylor expansion. Show agreement.|בצעו לינאריזציה בעזרת אנרגיות ריבועיות ובפיתוח טיילור ישיר. הראו התאמה.
x=x_e+z,\quad x_e=1.38854\ \mathrm m|Shift to the stable equilibrium first. Expanding at zero leaves a constant residual.|הזיזו תחילה את הראשית לנקודת שיווי המשקל היציבה. פיתוח באפס משאיר שארית קבועה.
T^*=m\dot z^2/2,\quad V^*=K_e z^2/2|In the energy expansion discard the constant. The linear term vanishes because $V'(x_e)=0$.|השמיטו את הקבוע בפיתוח האנרגיה. האיבר הלינארי נעלם כי $V'(x_e)=0$.
m\ddot z+K_e z=0,\quad K_e=V''(x_e)|Differentiate the quadratic energies in Lagrange’s equation.|גזרו את האנרגיות הריבועיות במשוואת לגרנז׳.
V'(x_e+z)=0+K_e z+O(z^2)|Alternatively expand force directly. Substitution into $m\ddot x+V'=0$ gives the same equation.|לחלופין פתחו ישירות את הכוח. הצבה ב־$m\ddot x+V'=0$ נותנת אותה משוואה.
\omega_n=\sqrt{K_e/m}=1.960\ \mathrm{rad/s}|Use the conservative model. Keeping the given velocity law adds $-c_1\dot z$ on the left.|זהו המודל המשמר. עם חוק המהירות הנתון מתווסף $-c_1\dot z$ משמאל.
With horizontal wire and short spring, which expansion point and stiffness apply?|בתיל אופקי עם הקפיץ הקצר, מהן נקודת הפיתוח והקשיחות?|$x_e=0$, $K_e=3.2$ N/m.|$x_e=0$, $K_e=3.2$ ניוטון למטר.

6|Repeat the equilibrium and stability analysis with $\ell_0=5$ m.|חזרו על בדיקת שיווי המשקל והיציבות עם $\ell_0=5$ מ׳.
f=4x(1-5/\sqrt{1+x^2})-4.905|Replace only the free length in the force residual.|החליפו רק את האורך הרפוי בשארית הכוח.
f'=0\Rightarrow x=\pm\sqrt{5^{2/3}-1}|These turning points split the line into three monotone intervals.|נקודות הקיצון מחלקות את הישר לשלושה תחומים מונוטוניים.
[-4,-3],\quad[-1,0],\quad[6,7]|Evaluate both ends of each bracket. Keep the half with opposite signs at each bisection.|חשבו ערכים בקצות כל קטע. בכל חצייה שמרו את החצי שבקצותיו סימנים מנוגדים.
x_e\approx(-3.59042,-0.32676,6.16167)\ \mathrm m|After 17 halvings each bracket is narrower than $10^{-5}$ m.|אחרי 17 חציות רוחב כל תחום קטן מ־$10^{-5}$ מ׳.
V''\approx(3.614,-13.177,3.918)\ \mathrm{N/m}|The outer roots are stable minima. The middle root is an unstable maximum.|השורשים החיצוניים הם נקודות מינימום יציבות. האמצעי הוא מקסימום לא יציב.
Remove the incline. Where are the three roots now?|בטלו את השיפוע. היכן שלושת השורשים כעת?|$0,\pm\sqrt{24}$ m. The origin remains unstable.|$0,\pm\sqrt{24}$ מ׳. הראשית עדיין אינה יציבה.`));
tasks.push(parseTasks(String.raw`5|Derive the equation in the absolute mass displacement $x(t)$.|גזרו את המשוואה בהעתק המוחלט של המסה $x(t)$.
F_s=-k(x-y),\quad F_d=-c(\dot x-\dot y)|Subtract the base motion at the other end of each element.|החסירו את תנועת הבסיס בקצה השני של כל רכיב.
m\ddot x+c\dot x+kx=c\dot y+ky|Sum forces using absolute acceleration, then collect the prescribed terms.|סכמו כוחות בעזרת התאוצה המוחלטת והעבירו את האיברים הנתונים לימין.
Use $z=x-y$ instead. What drives $z$?|עברו אל $z=x-y$. מה מעורר את $z$?|$m\ddot z+c\dot z+kz=-m\ddot y$. The input has units of force.|$m\ddot z+c\dot z+kz=-m\ddot y$. יחידות העירור הן כוח.

8|Find the steady-state solution for $y=Y\cos\omega t$.|מצאו את הפתרון המתמיד עבור $y=Y\cos\omega t$.
x_p=\Re(\hat X e^{i\omega t}),\quad y=\Re(Ye^{i\omega t})|Use complex amplitudes. Each time derivative multiplies by $i\omega$.|עבדו עם משרעות מרוכבות. כל גזירה בזמן מכפילה ב־$i\omega$.
(k-m\omega^2+ic\omega)\hat X=(k+ic\omega)Y|Cancel the common exponential.|צמצמו את הגורם המעריכי המשותף.
H=\frac{\hat X}{Y}=\frac{k+ic\omega}{k-m\omega^2+ic\omega}|Divide by dynamic stiffness away from its zeros.|חלקו בקשיחות הדינמית מחוץ לאפסים שלה.
x_p=Y\lvert H\rvert\cos(\omega t+\arg H)|Take the real part. Without damping transients need not disappear.|קחו חלק ממשי. ללא ריסון התגובה החופשית אינה בהכרח דועכת.
Double the base amplitude. Does the phase change?|הכפילו את משרעת הבסיס. האם המופע משתנה?|No. Only the output amplitude doubles by linearity.|לא. מלינאריות רק משרעת המוצא מוכפלת.

8|Derive the displacement transmissibility $T_d=\lvert X/Y\rvert$ in terms of $r,\zeta$.|גזרו את יחס התמסורת של ההעתק כתלות ב־$r,\zeta$.
\omega_n=\sqrt{k/m},\quad r=\omega/\omega_n,\quad\zeta=c/(2m\omega_n)|Choose frequency and damping scales.|בחרו סולמות לתדר ולריסון.
H=\frac{1+i2\zeta r}{1-r^2+i2\zeta r}|Divide the phasor equation by stiffness.|חלקו את משוואת הפאזורים בקשיחות.
T_d=\sqrt{\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2}}|Use the magnitude of each complex number.|חשבו את הערך המוחלט של כל מספר מרוכב.
Use $r=2$, $\zeta=0.2$ and $Y=10$ mm. Find $X$.|עבור $r=2$, $\zeta=0.2$ ו־$Y=10$ מ״מ, מצאו את $X$.|$10\sqrt{1.64/9.64}\approx4.12$ mm. Gain is dimensionless.|$10\sqrt{1.64/9.64}\approx4.12$ מ״מ. ההגבר חסר ממד.

8|Evaluate and interpret the limits at zero, infinity and $r=1$.|חשבו ופרשו את הגבולות באפס, באינסוף וב־$r=1$.
T_d(0)=1|At low frequency the suspension moves almost rigidly with the base.|בתדר נמוך המתלה עוקב כמעט כגוף קשיח אחרי הבסיס.
T_d\sim 2\zeta/r\to0\quad(\zeta>0)|At high frequency inertia dominates. With zero damping the decay is $1/r^2$.|בתדר גבוה ההתמד שולט. ללא ריסון הדעיכה היא $1/r^2$.
T_d(1)=\sqrt{1+4\zeta^2}/(2\zeta)|At resonance the denominator is purely viscous. For zero damping no bounded periodic solution exists.|בתהודה המכנה צמיג בלבד. באפס ריסון אין פתרון מחזורי חסום.
Find the resonant gain for $\zeta=0.5$.|מצאו הגבר בתהודה עבור $\zeta=0.5$.|$\sqrt2>1$, still amplified.|$\sqrt2>1$, עדיין יש הגברה.

8|Explain how damping changes the resonant peak and the isolation region.|הסבירו כיצד הריסון משפיע על שיא התהודה ובתחום הבידוד.
s=(2\zeta r)^2,\quad B=(1-r^2)^2|Group the damping contribution shared by numerator and denominator.|קבצו את תרומת הריסון המשותפת למונה ולמכנה.
\frac{\partial T_d^2}{\partial s}=\frac{B-1}{(B+s)^2}|Differentiate the quotient $(1+s)/(B+s)$.|גזרו את המנה $(1+s)/(B+s)$.
B<1\Rightarrow T_d\downarrow,\quad B>1\Rightarrow T_d\uparrow|More damping lowers the peak but transmits more motion at high frequency through the damper.|ריסון מוגבר מקטין את השיא אך מעביר יותר תנועה בתדר גבוה דרך המרסן.
Compare increasing damping at $r=1.2$ and $r=3$.|השוו הגדלת ריסון ב־$r=1.2$ וב־$r=3$.|Gain decreases at 1.2 and increases at 3.|ההגבר קטן ב־1.2 וגדל ב־3.

8|Find the frequency range for isolation. Does it depend on damping?|מצאו את תחום התדרים לבידוד. האם הוא תלוי בריסון?
T_d^2<1\iff 1<(1-r^2)^2|Cancel the same nonnegative damping term on both sides.|צמצמו את אותו איבר ריסון אי־שלילי משני הצדדים.
r^2(r^2-2)>0\Rightarrow r>\sqrt2|Expand and use nonnegative frequency. The threshold is independent of damping.|פתחו סוגריים והשתמשו בתדר אי־שלילי. הסף בלתי תלוי בריסון.
If $\omega_n=10$ rad/s, does 14 rad/s isolate?|אם התדר הטבעי 10 רדיאנים לשנייה, האם 14 רדיאנים לשנייה מספיקים לבידוד?|No. $14<10\sqrt2$.|לא. $14<10\sqrt2$.

8|Plot $T_d$ on $0\le r\le4$ for $\zeta=0,0.05,0.2,0.5$. Identify resonance, isolation and the effect of damping.|שרטטו תמסורת בתחום $0\le r\le4$ עבור $\zeta=0,0.05,0.2,0.5$. זהו תהודה, בידוד והשפעת ריסון.
r_j=j/100,\quad j=0,\ldots,400|Sample each curve on a common grid. Break the undamped curve at one.|דגמו כל עקומה על אותה רשת. פצלו את העקומה ללא ריסון באחת.
T_d(\sqrt2)=1,\quad T_d(r>\sqrt2)<1|Mark the shared crossover. Read the peak near one and compare the ordering on either side of the crossover.|סמנו את נקודת החיתוך המשותפת. השוו את סדר העקומות ליד השיא ובשני צדי החיתוך.
Which of the four curves lies lowest at $r=4$?|איזו מארבע העקומות הנמוכה ביותר ב־$r=4$?|The undamped curve, $T_d=1/15$.|העקומה ללא ריסון, $T_d=1/15$.

8|Derive the mass phase relative to the base and sketch its variation with frequency.|גזרו את מופע המסה ביחס לבסיס ושרטטו את תלותו בתדר.
\phi=\arg(1+i2\zeta r)-\arg(1-r^2+i2\zeta r)|Subtract denominator angle from numerator angle for $x=X\cos(\omega t+\phi)$.|החסירו את זווית המכנה מזווית המונה עבור $x=X\cos(\omega t+\phi)$.
\phi=\operatorname{atan2}(2\zeta r,1)-\operatorname{atan2}(2\zeta r,1-r^2)|Keep both signs when the denominator crosses into quadrant two.|שמרו על שני הסימנים כשהמכנה עובר לרביע השני.
\phi(0)=0,\quad\phi(1)=\arctan(2\zeta)-\pi/2,\quad\phi(\infty)=-\pi/2|These limits assume positive damping. At zero damping the phase jumps from zero to $-\pi$ across the singularity.|הגבולות לריסון חיובי. ללא ריסון יש קפיצה מאפס ל־$-\pi$ מעבר לנקודה הסינגולרית.
Evaluate $\phi$ at $\zeta=0.5,r=1$.|חשבו את המופע עבור $\zeta=0.5,r=1$.|$-\pi/4$. The mass lags by $45^\circ$.|$-\pi/4$. המסה מפגרת ב־$45^\circ$.`));
tasks.push(parseTasks(String.raw`5|With $c=M=0$, derive the equation for $\theta$ using Lagrange’s equation.|ללא ריסון ומומנט גזרו את המשוואה לזווית בשיטת לגרנז׳.
I=J+mR^2/4,\quad T=I\dot\theta^2/2|Move inertia from the center to the pivot.|העבירו את ההתמד ממרכז המסה לציר.
B=mgR/2,\quad V=k\theta^2/2+B\cos\theta|The center is highest at zero. Its height decreases with tilt.|המרכז בשיא גובהו באפס. גובהו יורד בהטיה.
I\ddot\theta+k\theta-B\sin\theta=0|Differentiate the momentum and potential. Gravity opposes the restoring torque.|גזרו את התנע ואת הפוטנציאל. הכבידה מנוגדת למומנט המחזיר.
Measure tilt from the downward vertical with a relaxed spring there. Which sign changes?|מדדו מהאנך כלפי מטה עם קפיץ רפוי שם. מה משנה סימן?|Gravity becomes $+B\sin\theta$ on the left.|הכבידה הופכת ל־$+B\sin\theta$ באגף שמאל.

6|When is the upright equilibrium stable? Discuss the threshold.|מתי שיווי המשקל הזקוף יציב? דונו בסף.
V''(0)=k-B,\quad\omega_{\rm lin}^2=(k-B)/I|Check the curvature at the equilibrium. Positive inertia rescales time only.|בדקו את העקמומיות בשיווי משקל. ההתמד החיובי משנה רק את סולם הזמן.
k>mgR/2|This gives positive linear stiffness. Below threshold the origin is unstable. Gravity enters the test even though the parameter list omits it.|זהו תנאי לקשיחות לינארית חיובית. מתחת לסף הראשית לא יציבה. הכבידה דרושה גם אם לא נרשמה ברשימת הפרמטרים.
k=B:\quad V-V(0)=B\theta^4/24+O(\theta^6)|At equality the conservative minimum persists but the linear frequency vanishes.|בשוויון נשמר מינימום במערכת המשמרת, אך התדר הלינארי מתאפס.
Double $I$ at fixed $k,B$. Does the threshold move?|הכפילו את ההתמד תוך שמירת הקשיחות והכבידה. האם הסף זז?|No. Above threshold the frequency falls by a factor $\sqrt2$.|לא. מעל הסף התדר קטן פי $\sqrt2$.

6|When do additional equilibria exist? Find the maximum number in $(-\pi,\pi)$.|מתי קיימות נקודות שיווי משקל נוספות? מצאו את המספר המרבי בקטע $(-\pi,\pi)$.
k\theta_e=B\sin\theta_e|Set torque to zero. Keep the zero root before dividing.|אפסו מומנט. שמרו את פתרון האפס לפני חלוקה.
\frac{\sin\theta_e}{\theta_e}=\frac{k}{B}|On the positive half interval the left side decreases strictly from one to zero.|במחצית החיובית אגף שמאל יורד ממש מאחת לאפס.
0<k<B\Rightarrow\{0,\pm\theta_*\}|One positive intersection gives one negative mirror. The maximum is three.|לחיתוך חיובי יחיד יש תמונת ראי שלילית. המספר המרבי הוא שלוש.
Count equilibria for $k=1.2B$.|ספרו נקודות שיווי משקל עבור $k=1.2B$.|Only zero. The ratio cannot exceed one.|רק אפס. היחס אינו יכול לעלות על אחת.

6|Prove the stability classification of each equilibrium.|הוכיחו את סיווג היציבות של כל נקודה.
V''(\theta_*)=B\frac{\sin\theta_*-\theta_*\cos\theta_*}{\theta_*}|Insert the nonzero equilibrium relation into the curvature.|הציבו את תנאי שיווי המשקל שאינו אפס בעקמומיות.
g(z)=\sin z-z\cos z,\quad g(0)=0,\quad g'(z)=z\sin z>0|For $0<z<\pi$ the numerator grows from zero.|בקטע החיובי עד פאי המונה גדל מאפס.
V''(\pm\theta_*)>0,\quad V''(0)<0|Even curvature makes both side minima stable. In this regime the center is a maximum.|העקמומיות זוגית ולכן שני המינימומים הצדדיים יציבים. בתחום הזה המרכז מקסימום.
For $k/B=2/\pi$ test the positive root.|עבור $k/B=2/\pi$ בדקו את השורש החיובי.|$\theta_*=\pi/2$, $V''=k>0$.|$\theta_*=\pi/2$, $V''=k>0$.

4|Include the viscous damper and external torque in the equation.|הוסיפו למשוואה מרסן צמיג ומומנט חיצוני.
h=R+a,\quad D^2=h^2+R^2-2hR\cos\theta|Join the tip and the anchor by the cosine law.|חברו את הקצה והעוגן בעזרת משפט הקוסינוסים.
D_\theta=hR\sin\theta/D,\quad\dot D=D_\theta\dot\theta|Differentiate the length to get axial speed.|גזרו את האורך לקבלת המהירות הצירית.
Q_d=-c\dot D D_\theta=-cD_\theta^2\dot\theta|Project axial force back into torque by virtual work.|הקרינו את הכוח הצירי חזרה למומנט בעבודה וירטואלית.
I\ddot\theta+k\theta-B\sin\theta+cD_\theta^2\dot\theta=M(t)|Insert the two applied torques.|הכניסו את שני המומנטים החיצוניים.
Reverse the swing velocity. What happens to dissipated power?|הפכו את מהירות התנודה. מה קורה להספק המתבזבז?|$c\dot D^2$ stays nonnegative and unchanged.|$c\dot D^2$ נשאר אי־שלילי וללא שינוי.

7|Normalize using $\tau=\omega_0t$ and define $\omega_0,\kappa,\lambda,\eta$.|נרמלו באמצעות $\tau=\omega_0t$ והגדירו את $\omega_0,\kappa,\lambda,\eta$.
\omega_0=\sqrt{k/I},\quad\dot\theta=\omega_0\theta',\quad\ddot\theta=\omega_0^2\theta''|Set the scaled inertia coefficient to one after division by $k$.|אחרי חלוקה בקשיחות בחרו סולם זמן שנותן מקדם התמד יחידה.
\kappa=B/k,\quad\eta=\frac{2hR}{h^2+R^2},\quad\lambda=\frac{c\omega_0h^2R^2}{k(h^2+R^2)}|Factor $h^2+R^2$ out of $D^2$ with $h=R+a$.|הוציאו גורם משותף מריבוע האורך עם $h=R+a$.
\theta''+\theta-\kappa\sin\theta+\lambda\frac{\sin^2\theta}{1-\eta\cos\theta}\theta'=M/k|Primes denote derivatives in scaled time.|גרש מציין נגזרת לפי הזמן המנורמל.
Set $h=2R$. Find $\eta$.|עבור $h=2R$ מצאו את $\eta$.|$\eta=4/5<1$, so the upright denominator is positive.|$\eta=4/5<1$ ולכן המכנה במצב הזקוף חיובי.

7|Linearize near stable $\theta=0$ and retain only first-order terms.|בצעו לינאריזציה סביב אפס יציב ושמרו רק איברים מסדר ראשון.
\sin\theta=\theta+O(\theta^3),\quad\cos\theta=1+O(\theta^2)|Here the expansion point really is zero, unlike the inclined bead.|כאן נקודת הפיתוח היא באמת אפס, בשונה מהחרוז במדרון.
\frac{\lambda\sin^2\theta}{1-\eta\cos\theta}\theta'\sim\frac{\lambda}{1-\eta}\theta^2\theta'|For $a>0$ the leading damping term has total degree three.|עבור $a>0$ איבר הריסון המוביל מדרגה כוללת שלוש.
\theta''+(1-\kappa)\theta=M/k|Remove all products of small quantities. Linear damping is zero.|השמיטו מכפלות של גדלים קטנים. הריסון הלינארי אפס.
Use $\kappa=0.75$. What is the linear frequency in scaled time?|אם $\kappa=0.75$, מה התדר הלינארי בזמן המנורמל?|$\sqrt{1-0.75}=0.5$.|$\sqrt{1-0.75}=0.5$.

11|For $M/k=M_0\cos(\Omega\tau)$ calculate equivalent damping for the linearized equation. Then retain the leading damping correction.|עבור $M/k=M_0\cos(\Omega\tau)$ חשבו ריסון שקול במשוואה הלינארית ואז עם תיקון הריסון המוביל.
\lambda_{\rm lin}=0|Strict first order gives zero. To estimate finite-amplitude losses equate energy removed over one cycle.|בסדר ראשון ממש הריסון אפס. להערכת הפסדים במשרעת סופית השוו אנרגיה המתבזבזת במחזור.
\beta=\lambda/(1-\eta),\quad Q_d\simeq-\beta\theta^2\theta'|Retain the first nonzero damping term for $a>0$.|שמרו את איבר הריסון הראשון שאינו אפס עבור $a>0$.
\psi=\Omega\tau-\phi,\quad\theta=A\cos\psi,\quad\theta'=-A\Omega\sin\psi|Assume a nearly sinusoidal swing at the driving frequency.|הניחו תנודה כמעט הרמונית בתדר העירור.
E_d=\beta A^4\Omega\int_0^{2\pi}\cos^2\psi\sin^2\psi\,d\psi|Integrate dissipated power. Use $d\tau=d\psi/\Omega$.|בצעו אינטגרציה להספק האבוד והציבו $d\tau=d\psi/\Omega$.
E_d=\pi\beta A^4\Omega/4,\quad E_{\rm eq}=\pi\lambda_{\rm eq}A^2\Omega|The averages of the product and of $\sin^2\psi$ are $1/8$ and $1/2$.|ממוצעי המכפלה ושל ריבוע הסינוס הם שמינית וחצי בהתאמה.
\boxed{\lambda_{\rm eq}=\frac{\lambda A^2}{4(1-\eta)}}|Equate losses. This is the coefficient of velocity. Divide by twice the scaled natural frequency for the damping ratio.|השוו הפסדים. זהו מקדם המהירות המנורמל. לקבלת יחס ריסון דרוש נרמול נוסף.
A^2[(1-\kappa-\Omega^2)^2+(\lambda_{\rm eq}\Omega)^2]=M_0^2|For linear restoring stiffness, take the squared magnitude of the harmonic balance. Solve for amplitude consistently.|עם קשיחות מחזירה לינארית קחו את ריבוע הערך המוחלט של המאזן ההרמוני. פתרו למשרעת באופן עקבי.
Replace the loss term by $+\gamma(\theta')^3$ on the left. Find its equivalent coefficient.|החליפו את איבר הריסון באגף שמאל ב־$+\gamma(\theta')^3$. מצאו מקדם שקול.|$\langle\sin^4\rangle=3/8$ gives $3\gamma A^2\Omega^2/4$. Both models vanish as $A\to0$ and quadruple when $A$ doubles.|ממוצע החזקה הרביעית הוא $3/8$ ולכן מתקבל $3\gamma A^2\Omega^2/4$. שני המקדמים מתאפסים במשרעת אפס וגדלים פי ארבעה בהכפלתה.

11|Without drive or damping use two nonzero restoring terms to derive the backbone curve and classify hardening or softening.|ללא עירור וריסון השתמשו בשני איברים מחזירים לא אפסיים לגזירת עקומת התדר מול המשרעת וסיווג התקשות או התרככות.
\theta''+(1-\kappa)\theta+\kappa\theta^3/6\simeq0|Expand sine through the cubic term for $0<\kappa<1$.|פתחו סינוס עד האיבר המעוקב עבור $0<\kappa<1$.
\cos^3 z=(3\cos z+\cos3z)/4|Insert $\theta=A\cos\Omega\tau$ and keep only the fundamental.|הציבו תנודה הרמונית ושמרו רק את ההרמוניה היסודית.
\Omega^2\simeq1-\kappa+\kappa A^2/8|Divide the fundamental balance by $A$. The positive correction indicates hardening.|חלקו את מאזן ההרמוניה היסודית במשרעת. תיקון חיובי מצביע על התקשות.
For $\kappa=0.8,A=0.2$ find $\Omega^2$.|עבור $\kappa=0.8,A=0.2$ מצאו $\Omega^2$.|$0.204$, larger than the linear value 0.2.|$0.204$, גדול מהערך הלינארי 0.2.`));
tasks.push(parseTasks(String.raw`7|Expand the vertical spring force about $y=0$ through total degree two in $y/X_0,A/X_0$ and write the equation of motion.|פתחו את הכוח האנכי סביב אפס עד דרגה כוללת שתיים ב־$y/X_0,A/X_0$ ורשמו משוואת תנועה.
X=X_0+Af,\quad L=\sqrt{X^2+y^2}|Each spring forms a right triangle. The square wave takes values $\pm1$.|כל קפיץ יוצר משולש ישר זווית. הגל הריבועי מקבל ערכים $\pm1$.
F_y=-2k(L-\ell_0)y/L|Project both tensile forces onto the vertical direction.|הקרינו את שני כוחות המתיחה על הציר האנכי.
1/L\simeq1/X_0-Af/X_0^2|The force already contains $y$, so quadratic corrections here enter at degree three.|הכוח כבר מכיל $y$ ולכן תיקונים ריבועיים כאן תורמים בדרגה שלוש.
m\ddot y+c\dot y+2k(1-\ell_0/X_0+\ell_0Af/X_0^2)y\simeq0|Keep the mixed term $Ay$. Use the prescribed zero equilibrium with no static vertical bias.|שמרו את האיבר המעורב $Ay$. השתמשו בשיווי המשקל הנתון באפס ללא הטיה אנכית קבועה.
What if $\ell_0=0$?|מה קורה אם $\ell_0=0$?|The modulation disappears and the vertical stiffness is $2k$.|האפנון נעלם והקשיחות האנכית היא $2k$.

11|Normalize using the sheet’s $\tau,u,\delta,\varepsilon,\lambda$.|נרמלו בעזרת ההגדרות של $\tau,u,\delta,\varepsilon,\lambda$ בדף.
u=y/X_0,\quad\tau=\omega t,\quad\lambda=c/(m\omega)|Divide by $mX_0\omega^2$ after changing time.|לאחר החלפת הזמן חלקו ב־$mX_0\omega^2$.
\delta=\frac{2k(1-\ell_0/X_0)}{m\omega^2},\qquad\varepsilon=\delta\ell_0A/X_0^2|Use the printed definitions without cancelling the preload factor.|השתמשו בהגדרות המודפסות בלי לצמצם את גורם המתיחה המוקדמת.
h=\frac{2k\ell_0 A}{m\omega^2 X_0^2}=\frac{\varepsilon}{1-\ell_0/X_0}|Read the actual square-wave coefficient from the expanded equation. The plots label this coefficient $h$.|קראו את מקדם הגל הריבועי מהמשוואה המפותחת. בגרפים מקדם זה מסומן $h$.
u''+\lambda u'+(\delta+hf)u=0|If the intended convention calls the entire modulation epsilon, use $h=\varepsilon$ under that convention only.|אם הכוונה היא לסמן את כל מקדם האפנון באפסילון, רק במוסכמה זו $h=\varepsilon$.
If $\ell_0/X_0=0.2$ and the printed $\varepsilon=0.4$, find $h$.|עבור $\ell_0/X_0=0.2$ ו־$\varepsilon=0.4$ לפי ההגדרה המודפסת מצאו $h$.|$0.4/0.8=0.5$, dimensionless.|$0.4/0.8=0.5$, חסר ממד.

11|Derive the analytical instability boundaries and the effect of damping. Transform back to the physical coordinate.|גזרו גבולות אי־יציבות אנליטיים ואת השפעת הריסון. חזרו לקואורדינטה הפיזיקלית.
u=e^{-\lambda\tau/2}v,\quad u'=e^{-\lambda\tau/2}(v'-\lambda v/2)|Remove the first derivative with an exponential envelope.|סלקו את הנגזרת הראשונה בעזרת מעטפת מעריכית.
v''+p_\pm v=0,\quad p_\pm=\delta\pm h-\lambda^2/4|Differentiate again and cancel the velocity terms on each half period.|גזרו שוב וצמצמו איברי מהירות בכל חצי מחזור.
C_p=\cos(\pi\sqrt p),\quad S_p=\sin(\pi\sqrt p)/\sqrt p|For $p<0$ use cosh and sinh with $\sqrt{-p}$, and take $S_0=\pi$.|עבור ערך שלילי השתמשו בקוסינוס ובסינוס היפרבוליים עם $\sqrt{-p}$ ובאפס קחו $S_0=\pi$.
P_p=\begin{bmatrix}C_p&S_p\\-pS_p&C_p\end{bmatrix},\quad P=P_-P_+|Advance $(v,v')$ by $\pi$ twice. Match displacement and velocity at switching.|קדמו את המצב פעמיים במשך $\pi$. שמרו רציפות העתק ומהירות במיתוג.
D=2C_+C_--(p_++p_-)S_+S_-|Multiply the matrices and add the diagonal entries.|כפלו את המטריצות וחברו את איברי האלכסון.
\mu_\pm=e^{-\lambda\pi}(D\pm\sqrt{D^2-4})/2|The transformed determinant is one. Restore decay over $2\pi$ to get the physical multipliers.|דטרמיננטת המטריצה המותמרת היא אחת. החזירו דעיכה על פני מחזור לקבלת המכפילים הפיזיקליים.
\boxed{2C_+C_--(p_++p_-)S_+S_-=\pm2\cosh(\pi\lambda)}|Set the largest multiplier modulus to one. Above this absolute trace threshold disturbances grow. Damping shifts $p$ and raises the threshold.|השוו את הערך המוחלט המרבי של המכפילים לאחת. מעל סף העקבה המוחלטת ההפרעה גדלה. הריסון מזיז את $p$ ומעלה את הסף.
For $\lambda=0.05$ and $D=-2.01$ does the physical solution grow?|עבור $\lambda=0.05$ ו־$D=-2.01$ האם הפתרון הפיזיקלי גדל?|No. $2.01<2\cosh(0.05\pi)\approx2.0247$.|לא. $2.01<2\cosh(0.05\pi)\approx2.0247$.

11|Overlay the instability boundaries for $\lambda=0,0.01,0.05$ on $0<\delta<3$, modulation from 0 to 2.|שרטטו יחד את גבולות אי־היציבות עבור $\lambda=0,0.01,0.05$ בתחום $0<\delta<3$ ועוצמת אפנון בין אפס לשתיים.
G(\delta,h)=D^2-4\cosh^2(\pi\lambda)|For each damping level sample the boundary residual on the same grid.|לכל רמת ריסון דגמו את שארית משוואת הגבול על אותה רשת.
G=0\ \Rightarrow\ \text{boundary},\qquad G>0\ \Rightarrow\ \text{growth}|Trace sign changes. Damping lifts the tips and generally narrows the unstable bands. To use the printed vertical scale multiply $h$ by $1-\ell_0/X_0$.|עקבו אחרי שינויי סימן. הריסון מעלה את הקצוות ובדרך כלל מצר את תחומי אי־היציבות. להמרה לסולם המודפס הכפילו ב־$1-\ell_0/X_0$.
At zero modulation and positive damping can $\delta>0$ grow?|ללא אפנון ועם ריסון חיובי האם עבור $\delta>0$ תיתכן צמיחה?|No. This is a damped oscillator with constant positive stiffness.|לא. זהו מתנד מרוסן בעל קשיחות חיובית קבועה.

11|Verify bounded and growing motion below and inside the band starting at $\delta=9/4$. Use $\lambda=0.05$ and modulation 0.7.|אמתו תגובה חסומה וגדלה מתחת לתחום המתחיל ב־$\delta=9/4$ ובתוכו. השתמשו בריסון 0.05 ובאפנון 0.7.
D(h=0,\lambda=0)=2\cos(2\pi\sqrt\delta)|Without switching the oscillator accumulates one phase over $2\pi$.|ללא מיתוג המתנד צובר מופע במשך מחזור שלם.
2\pi\sqrt\delta=n\pi\Rightarrow\delta=n^2/4|Multipliers meet at $+1$ or $-1$. The third candidate gives $9/4$ and the square wave has a third harmonic.|המכפילים נפגשים בפלוס או מינוס אחת. המועמד השלישי נותן $9/4$ ובגל הריבועי קיימת הרמוניה שלישית.
h=0.7,\quad 2\cosh(\pi\lambda)=2.0247|Here 0.7 means the full coefficient. The literal sheet definition needs the geometry ratio in task 2.|כאן 0.7 הוא המקדם המלא. לפי ההגדרה המודפסת נדרש היחס הגאומטרי מסעיף 2.
\delta=2.00:\quad\lvert D\rvert=1.6043<2.0247|Start at $(u,u')=(1,0)$ and propagate each half period. The envelope decays.|התחילו ב־$(u,u')=(1,0)$ וקדמו כל חצי מחזור. המעטפת דועכת.
\delta=2.30:\quad\lvert D\rvert=2.0548>2.0247|The same initial state grows in the linear model. Compare the two histories below.|אותו מצב התחלתי גדל במודל הלינארי. השוו בין שתי התגובות למטה.
Where does the first candidate band start?|היכן מתחיל התחום המועמד הראשון?|$n=1$ gives $\delta=1/4$.|$n=1$ נותן $\delta=1/4$.`));
tasks.push(parseTasks(String.raw`1|Choose generalized coordinates for the aircraft and count its degrees of freedom.|זהו מערכת מתאימה של קואורדינטות מוכללות וקבעו את מספר דרגות החופש של המערכת.
y_i=y+\ell\sin\theta_i|Measure body height upward and each tip angle upward from its local horizontal.|מדדו את גובה הגוף כלפי מעלה ואת זווית כל כנף כלפי מעלה מהאופק המקומי.
q=(y,\theta_1,\theta_2),\quad n=3|The two joints can rotate independently even with the body held.|שני החיבורים יכולים להסתובב עצמאית גם כשהגוף מקובע.
Lock one joint to the body. How many freedoms remain?|נעלו חיבור אחד לגוף. כמה דרגות חופש נשארות?|Two, translation and the other wing angle.|שתיים, הזזה וזווית הכנף השנייה.

3|Write the exact total kinetic and potential energies.|רשמו ביטויים לאנרגיה הקינטית הכוללת ולאנרגיה הפוטנציאלית הכוללת.
x_i=\pm\ell\cos\theta_i,\quad y_i=y+\ell\sin\theta_i|Include horizontal tip motion before squaring velocities.|כללו תנועה אופקית של הקצה לפני העלאת המהירויות בריבוע.
v_i^2=\dot y^2+2\ell\dot y\dot\theta_i\cos\theta_i+\ell^2\dot\theta_i^2|The two squared trigonometric terms sum to one.|ריבועי הסינוס והקוסינוס מסתכמים באחת.
T=\tfrac12M\dot y^2+\tfrac12\sum_i m_iv_i^2,\quad V=\tfrac12\sum_i K_i\theta_i^2|Only the tips and body carry mass. Lift balances weight.|רק הגוף והקצוות נושאים מסה. העילוי מאזן משקל.
Lock both angles at zero. Which mass moves vertically?|נעלו את שתי הזוויות באפס. איזו מסה נעה אנכית?|$M+m_1+m_2$.|$M+m_1+m_2$.

5|Derive the aircraft equations using Lagrange’s equations.|גזרו את משוואות התנועה של המערכת בעזרת משוואות לגרנז׳.
p_y=M_T\dot y+\sum_i m_i\ell\dot\theta_i\cos\theta_i|Differentiate kinetic energy by vertical speed. $M_T=M+m_1+m_2$.|גזרו אנרגיה קינטית לפי מהירות אנכית. $M_T=M+m_1+m_2$.
M_T\ddot y+\sum_i m_i\ell(\ddot\theta_i\cos\theta_i-\dot\theta_i^2\sin\theta_i)=0|Height is cyclic, so differentiate conserved momentum.|הגובה ציקלי ולכן גוזרים את התנע הנשמר.
p_i=m_i\ell^2\dot\theta_i+m_i\ell\dot y\cos\theta_i|Differentiate by angular speed for each wing.|גזרו לפי המהירות הזוויתית של כל כנף.
m_i\ell^2\ddot\theta_i+m_i\ell\ddot y\cos\theta_i+K_i\theta_i=0|The velocity product in $\dot p_i$ cancels $T_{\theta_i}$.|מכפלת המהירויות בנגזרת התנע מתבטלת מול $T_{\theta_i}$.
Hold the body fixed. Which frequency does wing 1 have?|קבעו את הגוף. מה תדר כנף 1?|$\sqrt{K_1/(m_1\ell^2)}$ in rad/s.|$\sqrt{K_1/(m_1\ell^2)}$ ברדיאנים לשנייה.

5|Reduce the nonlinear system for equal tip masses, stiffnesses and angles.|בעזרת הנחת הסימטריה צמצמו את המערכת למערכת קטנה יותר של משוואות תנועה.
m_i=m,\quad K_i=K,\quad\theta_i=\theta|Equate both histories before simplifying. Retain the trigonometric terms.|השוו את התנועות לפני הפישוט. שמרו את האיברים הטריגונומטריים.
(M+2m)\ddot y+2m\ell(\ddot\theta\cos\theta-\dot\theta^2\sin\theta)=0|The two vertical contributions add.|שתי התרומות האנכיות מתחברות.
2m\ell^2\ddot\theta+2m\ell\ddot y\cos\theta+2K\theta=0|Sum the identical angular rows to retain mass symmetry.|חברו את השורות הזוויתיות הזהות לשמירת סימטריית המסה.
May the last row be divided by two?|האם מותר לחלק את השורה האחרונה בשתיים?|Yes for the equation. Use the summed row for a symmetric energy matrix.|כן למשוואה. למטריצה סימטרית מהאנרגיה השתמשו בשורה המחוברת.

7|Linearize the reduced equations near $y=y_e,\theta=0$.|בצעו לינאריזציה של המשוואות המצומצמות סביב שיווי משקל בגובה נתון ובזווית אפס.
z=y-y_e,\quad \cos\theta\simeq1,\quad\dot\theta^2\sin\theta=O(\epsilon^3)|Scale angle and rate as small perturbations of order $\epsilon$.|התייחסו לזווית ולמהירות כהפרעות קטנות מסדר $\epsilon$.
(M+2m)\ddot z+2m\ell\ddot\theta=0|Drop the higher order vertical terms.|השמיטו איברים אנכיים מסדר גבוה.
2m\ell\ddot z+2m\ell^2\ddot\theta+2K\theta=0|The inertial coupling survives at first order.|הצימוד האינרציאלי נשאר בסדר ראשון.
Raise the reference height by 1 m. Does the frequency change?|הגביהו את נקודת הייחוס במטר. האם התדר משתנה?|No. Only height derivatives appear.|לא. מופיעות רק נגזרות הגובה.

5|Write $\mathbf M\ddot q+\mathbf Kq=0$ and identify both matrices and the coordinate vector.|רשמו את המשוואות הלינאריות בצורה מטריצית תוך זיהוי מטריצות המסה והקשיחות ווקטור הקואורדינטות.
q=(z,\theta)^T|Order the coordinates as in the two linear rows.|סדרו את הקואורדינטות לפי שתי השורות הלינאריות.
\mathbf M=\begin{bmatrix}M+2m&2m\ell\\2m\ell&2m\ell^2\end{bmatrix}|Collect acceleration coefficients. The cross terms are equal.|אספו מקדמי תאוצות. מקדמי הצימוד שווים.
\mathbf K=\begin{bmatrix}0&0\\0&2K\end{bmatrix}|The springs store no energy under uniform vertical translation.|בהזזה אנכית אחידה הקפיצים אינם אוגרים אנרגיה.
Add a vertical body spring of stiffness $k_b$. What changes?|הוסיפו לגוף קפיץ אנכי בקשיחות $k_b$. מה משתנה?|Only $\mathbf K_{11}=k_b$ changes about equilibrium.|רק $\mathbf K_{11}=k_b$ משתנה סביב שיווי המשקל.

9|Find the natural frequencies and mode shapes of the symmetric linear system.|מצאו את התדירויות הטבעיות ואת צורות האופנים של המערכת הסימטרית הלינארית.
(\mathbf K-\omega^2\mathbf M)v=0|Try a harmonic motion with fixed shape.|הציבו תנועה הרמונית בצורה קבועה.
\omega_0=0,\quad v_0=(1,0)^T|The first stiffness column is zero, giving rigid translation.|עמודת הקשיחות הראשונה אפס ולכן מתקבלת הזזה קשיחה.
v_s=(-2m\ell/(M+2m),1)^T|For nonzero frequency divide the first row by $-\omega^2$ and set angular amplitude to one.|בתדר שונה מאפס חלקו את השורה הראשונה ב־$-\omega^2$ וקבעו משרעת זוויתית אחת.
\omega_s^2=\frac{K(M+2m)}{Mm\ell^2}|Substitute the body component in the angular row.|הציבו את רכיב הגוף בשורה הזוויתית.
Take $M\to\infty$. What remains?|קחו $M\to\infty$. מה נשאר?|The body amplitude vanishes and $\omega_s^2\to K/(m\ell^2)$.|משרעת הגוף נעלמת ומתקבל $\omega_s^2\to K/(m\ell^2)$.

9|When is symmetric motion reasonable, and which motion does it exclude?|דונו במשמעות הפיזיקלית של הנחת התנועה הסימטרית. באילו תנאים היא סבירה ואיזו תנועה היא שוללת?
\theta_-=(\theta_1-\theta_2)/2|Take half the difference to isolate the excluded motion.|קחו מחצית ההפרש כדי לבודד את התנועה המושמטת.
m\ell^2\ddot\theta_-+K\theta_-=0|Subtract equal-wing linear rows. Matched initial angles, rates and symmetric loads keep this coordinate zero.|חסרו את המשוואות הלינאריות. זוויות ומהירויות התחלתיות זהות ועומסים סימטריים משאירים רכיב זה באפס.
\omega_-^2=K/(m\ell^2)|Opposite wings cancel their net vertical reaction and can leave the body still.|כנפיים מנוגדות מבטלות את התגובה האנכית הכוללת והגוף יכול להישאר במנוחה.
Release equal angles with opposite nonzero rates. Is reduction valid?|שחררו מזוויות שוות עם מהירויות הפוכות שאינן אפס. האם הצמצום תקף?|No. $\dot\theta_-(0)\ne0$ excites the excluded mode.|לא. $\dot\theta_-(0)\ne0$ מעורר את האופן שהושמט.`));
tasks.push(parseTasks(String.raw`1|Identify generalized coordinates and the number of degrees of freedom.|זהו מערכת מתאימה של קואורדינטות מוכללות וקבעו את מספר דרגות החופש של המערכת.
x=r\sin\theta,\quad y=-r\cos\theta|Measure distance from the pin and tilt from downward vertical.|מדדו מרחק מהציר והטיה מהאנך כלפי מטה.
q=(r,\theta),\qquad n=2|While sliding, the mass can move along the rod even if the angle is held fixed.|במהלך ההחלקה המסה יכולה לנוע לאורך המוט גם כשהזווית קבועה.
Clamp the slider to the rod. How many freedoms remain?|קבעו את המסה למוט. כמה דרגות חופש נשארות?|One rotation.|סיבוב אחד.

5|Derive the equations in $r(t),\theta(t)$ using Lagrange’s equations.|בעזרת משוואות לגרנז׳ גזרו את משוואות התנועה במונחי $r(t),\theta(t)$.
J=M\ell^2/3,\quad 2T=m\dot r^2+(J+mr^2)\dot\theta^2|The slider velocities along and perpendicular to the rod are orthogonal.|מהירויות המסה לאורך המוט ובניצב אליו מאונכות.
V=-g(M\ell/2+mr)\cos\theta|Sum the two gravitational potentials relative to the pin.|חברו את שתי אנרגיות הכבידה ביחס לציר.
m\ddot r=mr\dot\theta^2+mg\cos\theta|The radial derivative of kinetic energy is $mr\dot\theta^2$.|הנגזרת הרדיאלית של האנרגיה הקינטית היא $mr\dot\theta^2$.
\frac{d}{dt}[(J+mr^2)\dot\theta]=-g(M\ell/2+mr)\sin\theta|The angular momentum changes by gravity torque.|התנע הזוויתי משתנה עקב מומנט הכבידה.
(J+mr^2)\ddot\theta+2mr\dot r\dot\theta+g(M\ell/2+mr)\sin\theta=0|Expand the time derivative with the product rule.|פתחו את הנגזרת בזמן לפי כלל המכפלה.
At horizontal release from rest, find the initial radial acceleration.|בשחרור אופקי ממנוחה מצאו תאוצה רדיאלית התחלתית.|Zero at that instant because $\cos(\pi/2)=0$ and $\dot\theta=0$.|אפס באותו רגע כי $\cos(\pi/2)=0$ ו־$\dot\theta=0$.

5|Identify and interpret the radial and angular coupling terms.|דונו בצימוד בין התנועה הרדיאלית לתנועה הזוויתית וזהו את האיברים האחראים לו.
\ddot r=r\dot\theta^2+g\cos\theta|Spin and gravity projection both affect sliding.|גם הסיבוב וגם היטל הכבידה משפיעים על ההחלקה.
I(r)=J+mr^2,\quad\dot I\dot\theta=2mr\dot r\dot\theta|Sliding changes inertia and the gravity lever arm. The velocity product transfers angular motion as inertia changes.|ההחלקה משנה התמד וזרוע כבידה. מכפלת המהירויות מופיעה בעקבות שינוי ההתמד.
In zero gravity the mass moves outward. What happens to angular speed?|ללא כבידה המסה נעה החוצה. מה קורה למהירות הזוויתית?|It decreases in magnitude because $I\dot\theta$ is constant.|גודלה קטן כי $I\dot\theta$ קבוע.

4|What happens at $r=\ell$, where the figure shows a stop?|מה קורה כאשר $r=\ell$, במקום שבו מופיע באיור מעצור?
r=\ell,\quad\dot r=\ddot r=0|The stop at the end of the rod blocks further sliding. These constraints hold during sustained contact. Without a stop the mass would leave the rod.|המעצור שבקצה המוט חוסם את המשך ההחלקה. האילוצים תקפים במגע רציף. ללא מעצור המסה הייתה עוזבת את המוט.
N=m(\ell\dot\theta^2+g\cos\theta)|Balance the outward radial acceleration terms by an inward reaction. A unilateral stop requires $N\ge0$.|אזנו את האיברים הרדיאליים בכוח תגובה פנימה. מעצור חד־צדדי דורש $N\ge0$.
(J+m\ell^2)\ddot\theta+g(M\ell/2+m\ell)\sin\theta=0|During contact only the angle moves. A collision with nonzero approach speed requires an impact law.|במגע רק הזווית נעה. לפגיעה במהירות גישה שאינה אפס נדרש חוק התנגשות.
Can a unilateral stop retain a stationary mass when inverted?|האם מעצור חד־צדדי יכול להחזיק מסה נייחת במצב הפוך?|No. $N=-mg$ would require pulling.|לא. $N=-mg$ היה דורש משיכה.

6|Can the free equations be linearized? Under which conditions?|האם ניתן לבצע לינאריזציה של משוואות התנועה? באילו תנאים?
\dot r=\dot\theta=\ddot r=\ddot\theta=0|Test a static state in both free equations before expanding.|בדקו מצב סטטי בשתי המשוואות החופשיות לפני הפיתוח.
\cos\theta_e=0,\qquad(M\ell/2+mr_e)\sin\theta_e=0|For positive masses and nonnegative radius the requirements conflict. No interior rest point exists.|למסות חיוביות ורדיוס אי־שלילי הדרישות סותרות. אין נקודת מנוחה פנימית.
r_e=\ell,\ \theta_e=0,\ N=mg;\qquad\theta_b=0,\ \ddot r_b=g|Yes at the stop. With the mass resting there, $r=\ell,\theta=0$ is a constrained equilibrium. Before contact, linearize about the sliding trajectory instead.|כן, במעצור. כשהמסה נחה עליו, $r=\ell,\theta=0$ הוא שיווי משקל מאולץ. לפני המגע בצעו לינאריזציה סביב מסלול ההחלקה.
With zero gravity can a stationary interior configuration exist?|האם ללא כבידה ייתכן מצב מנוחה פנימי?|Yes. At zero rates both free equations then balance.|כן. במהירויות אפס שתי המשוואות מתאזנות אז.

7|Linearize and solve for small swings, distinguishing sliding from sustained contact.|בצעו לינאריזציה ופתרו את משוואות התנועה. הבחינו בין החלקה לבין מגע רציף.
r_b(t)=r_0+v_0t+gt^2/2,\quad\theta_b=0|During free sliding integrate the vertical reference trajectory until it reaches an end.|בהחלקה חופשית בצעו אינטגרציה למסלול האנכי עד הגעה לקצה.
r=r_b+\rho,\quad\ddot\rho=0,\quad \rho=\rho_0+\dot\rho_0t|Expand cosine at zero. Angular contributions in the radial equation are second order.|פתחו קוסינוס סביב אפס. התרומות הזוויתיות במשוואה הרדיאלית מסדר שני.
I_b=J+mr_b^2,\quad B_b=g(M\ell/2+mr_b)|Evaluate changing coefficients along the reference motion.|חשבו את המקדמים המשתנים לאורך מסלול הייחוס.
(I_b\dot\theta)'=-B_b\theta,\quad p=I_b\dot\theta|Retain changing inertia. The prime now denotes physical time.|שמרו את שינוי ההתמד. כאן גרש מציין זמן פיזיקלי.
\theta(t)=\theta_0+\int_0^t\frac{p_0-\int_0^s B_b(u)\theta(u)\,du}{I_b(s)}\,ds|Integrate twice. Starting with the constant initial angle, repeatedly insert the last function on the right to obtain the convergent integral solution before contact.|בצעו אינטגרציה פעמיים. התחילו בזווית ההתחלה הקבועה והציבו שוב ושוב את הפונקציה הקודמת בימין לקבלת פתרון אינטגרלי מתכנס לפני המגע.
\omega_c^2=\frac{g(M\ell/2+m\ell)}{J+m\ell^2}|Once the mass rests on the stop in the figure, contact is sustained and the inertia is constant.|כשהמסה נחה על המעצור שבאיור המגע רציף וההתמד קבוע.
\theta=\theta_c\cos(\omega_cs)+\dot\theta_c\sin(\omega_cs)/\omega_c|Here $s=t-t_c$ and the initial data are just after capture. A fixed-frequency sine does not generally solve the sliding case.|כאן $s=t-t_c$ והנתונים הם מיד אחרי הלכידה. סינוס בתדר קבוע אינו פותר בדרך כלל את מקרה ההחלקה.
Start vertically at $r_0=\ell/2$ from rest. When is first contact?|התחילו אנכית ב־$r_0=\ell/2$ ממנוחה. מתי המגע הראשון?|$t_c=\sqrt{\ell/g}$ seconds, from the sliding solution.|$t_c=\sqrt{\ell/g}$ שניות, מפתרון ההחלקה.`));
tasks.push(parseTasks(String.raw`5|Count freedoms, write exact energies and derive the nonlinear equations for the cart and both pendulums.|קבעו את מספר דרגות החופש. רשמו אנרגיות מדויקות וגזרו את משוואות התנועה הלא לינאריות בשיטת לגרנז׳.
q=(x,\theta_1,\theta_2),\quad n=3|The cart slides independently. Each bob moves to the right for positive angle.|העגלה חופשית לנוע. בכל מטוטלת זווית חיובית מסיטה את המשקולת ימינה.
v_i^2=(\dot x+\ell\dot\theta_i\cos\theta_i)^2+(\ell\dot\theta_i\sin\theta_i)^2|Differentiate bob coordinates in the ground frame.|גזרו את מיקום המשקולת ביחס לקרקע.
2T=2m\dot x^2+m\sum_i v_i^2,\quad V=mg\ell\sum_i(1-\cos\theta_i)|Add the cart and both bobs. Choose zero potential at the bottom.|חברו את העגלה ושתי המשקולות. בחרו אפס פוטנציאל בתחתית.
4m\ddot x+m\ell\sum_i(\ddot\theta_i\cos\theta_i-\dot\theta_i^2\sin\theta_i)=0|Differentiate the horizontal momentum in the absence of drive.|גזרו את התנע האופקי ללא עירור.
\ell\ddot\theta_i+\ddot x\cos\theta_i+g\sin\theta_i=0,\quad i=1,2|Cancel the velocity products in each angular row and divide by $m\ell$.|צמצמו מכפלות מהירויות בכל שורה זוויתית וחלקו ב־$m\ell$.
Change the cart mass to $3m$. What changes?|שנו את מסת העגלה ל־$3m$. מה משתנה?|The horizontal inertia becomes $5m$. Angular equations are unchanged.|ההתמד האופקי נעשה $5m$. המשוואות הזוויתיות אינן משתנות.

5|Show that the $x$ equation conserves horizontal momentum. Which Lagrangian property guarantees this?|הראו שהמשוואה עבור $x$ היא חוק שימור התנע הקווי האופקי. איזו תכונה של הלגרנז׳יאן מבטיחה זאת?
\mathcal L=T-V,\quad \partial\mathcal L/\partial x=0|Moving all positions together changes no velocity or height. The coordinate is cyclic.|הזזת כל המערכת אינה משנה מהירות או גובה. הקואורדינטה ציקלית.
p_x=4m\dot x+m\ell\sum_i\dot\theta_i\cos\theta_i|Take the derivative with respect to cart velocity.|גזרו לפי מהירות העגלה.
\dot p_x=0,\quad p_x=4m\dot x_{\rm CM}|With no external horizontal force the center of mass moves uniformly.|בהיעדר כוח חיצוני אופקי מרכז המסה נע במהירות קבועה.
Attach a wall spring $k$ to the cart. What is $\dot p_x$?|חברו את העגלה לקפיץ קיר בקשיחות $k$. מהו $\dot p_x$?|$-kx$. Translation symmetry is lost.|$-kx$. סימטריית ההזזה נשברת.

7|Linearize at zero angles using length coordinates. Write the matrices and explain why stiffness is singular.|בצעו לינאריזציה סביב זוויות אפס בקואורדינטות אורך. כתבו את המטריצות והסבירו מדוע הקשיחות סינגולרית.
u_i=\ell\theta_i,\quad q=(x,u_1,u_2)^T,\quad a=g/\ell|Use common units and replace sine by angle and cosine by one.|השתמשו ביחידות אחידות והחליפו סינוס בזווית וקוסינוס באחת.
4\ddot x+\ddot u_1+\ddot u_2=0,\quad\ddot x+\ddot u_i+au_i=0|Discard velocity squares and collect first-order terms.|השמיטו ריבועי מהירויות ואספו איברים מסדר ראשון.
M=m\begin{bmatrix}4&1&1\\1&1&0\\1&0&1\end{bmatrix},\quad K=ma\,\mathrm{diag}(0,1,1)|Read off the coefficients in $M\ddot q+Kq=0$.|קראו מקדמים במשוואה $M\ddot q+Kq=0$.
K(1,0,0)^T=0|A uniform shift costs no potential energy. The nonzero null vector forces zero determinant and a rigid mode.|הזזה אחידה אינה עולה באנרגיה. וקטור שאינו אפס נמצא בגרעין מטריצת הקשיחות ולכן הדטרמיננטה אפס ויש אופן קשיח.
A weak wall spring is added. Does the zero eigenvalue survive?|מוסיפים קפיץ קיר חלש. האם הערך העצמי אפס נשמר?|No. $K_{11}>0$ now penalizes translation.|לא. כעת $K_{11}>0$ והזזה עולה באנרגיה.

9|Find and interpret all natural frequencies and shapes. When does the cart stay still, and why is momentum conserved?|מצאו תדירויות טבעיות וצורות אופנים. תארו כל אופן והסבירו בעזרת שימור תנע מתי העגלה עומדת.
a=g/\ell,\quad v_0=(1,0,0),\quad\omega_0=0|A pure shift is rigid motion. Write $u_i=\ell\theta_i$.|הזזה טהורה היא תנועה קשיחה. נסמן $u_i=\ell\theta_i$.
4x+u_1+u_2=0|For a nonzero-frequency mode the oscillating part of horizontal center of mass must vanish.|באופן בתדר שאינו אפס החלק המתנודד של מרכז המסה האופקי חייב להתאפס.
u_1=-u_2\Rightarrow x=0,\quad v_a=(0,1,-1),\quad\omega_a^2=a|Opposite bob momenta cancel. The cart requires no recoil. Substitute in the angular row.|תנעי המשקולות המנוגדים מתבטלים. אין צורך ברתע העגלה. הציבו בשורה הזוויתית.
u_1=u_2=u\Rightarrow x=-u/2,\quad v_s=(-1/2,1,1),\quad\omega_s^2=2a|Together the bobs force recoil. The angular row becomes $\ddot u/2+au=0$.|בתנועה משותפת המשקולות יוצרות רתע. המשוואה היא $\ddot u/2+au=0$.
Quadruple the lengths. What happens to both nonzero frequencies?|הגדילו את האורכים פי ארבעה. מה קורה לשני התדרים שאינם אפס?|Both halve, preserving the ratio $\sqrt2$.|שניהם קטנים לחצי והיחס $\sqrt2$ נשמר.

9|Mass-normalize the modes and check orthogonality against both matrices.|נרמלו את האופנים לפי מסה ובדקו אורתוגונליות ביחס לשתי המטריצות.
V=[v_0,v_a,v_s],\quad MV=m\begin{bmatrix}4&0&0\\1&1&1/2\\1&-1&1/2\end{bmatrix}|Use the three columns from task 4 in the same order.|השתמשו בשלוש העמודות מסעיף 4 באותו סדר.
V^TMV=m\,\mathrm{diag}(4,2,1)|Take column dot products. All mixed products vanish.|חשבו מכפלות פנימיות של העמודות. כל המכפלות המעורבות מתאפסות.
\Phi=[v_0/(2\sqrt m),v_a/\sqrt{2m},v_s/\sqrt m]|Divide each vector by the square root of its modal mass.|חלקו כל וקטור בשורש המסה המודאלית שלו.
\Phi^TM\Phi=I,\qquad\Phi^TK\Phi=\mathrm{diag}(0,a,2a)|Use $K\phi_j=\omega_j^2M\phi_j$ to verify stiffness orthogonality.|השתמשו במשוואת הערכים העצמיים לבדיקת אורתוגונליות לפי קשיחות.
Reverse the sign of one shape. Does normalization change?|הפכו את סימן אחד האופנים. האם הנרמול משתנה?|No. The sign occurs twice in the norm.|לא. הסימן מופיע פעמיים בנורמה.

10|Release one pendulum from $\theta_0$ with everything else at rest and $x=0$. Find the motion, center of mass and cart range.|משחררים ממנוחה כאשר $\theta_1=\theta_0$, $\theta_2=0$ ו־$x=0$. מצאו תנועה, מרכז מסה ותחום תנועת העגלה.
d=\ell\theta_0,\quad \nu=\sqrt{2g/\ell},\quad w=\sqrt{g/\ell}|Use length coordinates and distinguish the two frequencies.|עבדו בקואורדינטות אורך והבחינו בין שני התדרים.
(0,d,0)=\tfrac d4v_0+\tfrac d2v_a+\tfrac d2v_s|Use half sum and difference for the bobs, then cancel initial cart displacement.|פרקו לחצי סכום והפרש ואז בטלו את העתק העגלה ההתחלתי.
x=\tfrac d4(1-\cos\nu t),\quad\theta_{1,2}=\tfrac{\theta_0}2(\cos\nu t\pm\cos wt)|Zero starting velocities leave cosine terms and a constant translation.|מהירויות התחלה אפס משאירות איברי קוסינוס והזזה קבועה.
x_{\rm CM}=x+\ell(\theta_1+\theta_2)/4=d/4,\quad 0\le x\le d/2|The symmetric terms cancel in the center of mass. Bounds assume $d>0$.|האיברים הסימטריים מתבטלים במרכז המסה. התחום עבור $d>0$.
Release only the second bob at the same angle. How does $x$ change?|שחררו רק את המשקולת השנייה באותה זווית. מה משתנה בעגלה?|The cart motion is unchanged. The opposite mode changes sign.|תנועת העגלה זהה. האופן המנוגד מחליף סימן.

10|A rightward impulse $I$ strikes the cart at rest with both pendulums vertical. Find immediate velocities, full motion, modal participation and mean cart velocity.|מתקף אופקי $I$ ימינה פוגע בעגלה כשהמערכת במנוחה בשיווי משקל. מצאו מהירויות מיד לאחר המכה, תנועה מלאה, השתתפות האופנים ומהירות ממוצעת.
M\Delta\dot q=(I,0,0)^T\Rightarrow\dot u_i=-\dot x|Integrate the rows through the impact. Vertical rods give no horizontal impulse to the bobs.|בצעו אינטגרציה לאורך המכה. מוטות אנכיים אינם מעבירים מתקף אופקי למשקולות.
\dot x(0^+)=I/(2m),\quad\dot\theta_i(0^+)=-I/(2m\ell)|Substitute into the first row. Both absolute bob speeds are initially zero.|הציבו בשורה הראשונה. מהירויות המשקולות המוחלטות אפס ברגע הראשון.
v_a^T(I,0,0)^T=0,\quad \nu=\sqrt{2g/\ell}|Only translation and the symmetric mode receive impulse.|רק ההזזה והאופן הסימטרי מקבלים מתקף.
x=\frac{I}{4m}(t+\sin(\nu t)/\nu),\quad\theta_i=-\frac{I\sin(\nu t)}{2m\ell\nu}|Integrate the uniform drift and the symmetric oscillation.|בצעו אינטגרציה למהירות הסחיפה ולתנודה הסימטרית.
\overline{\dot x}=I/(4m)|The oscillatory velocity averages to zero. Total mass times drift equals impulse.|ממוצע המהירות התנודתית אפס. המסה הכוללת כפול הסחיפה שווה למתקף.
Reverse the impulse. Which modes are excited?|הפכו את המתקף. אילו אופנים מתעוררים?|The same two, with reversed amplitudes.|אותם שניים במשרעות הפוכות.

10|Which frequencies reach a cart accelerometer in tasks 6 and 7? Identify the hidden mode, a suitable measurement and pure initial conditions.|אילו תדירויות מופיעות במד תאוצה בעגלה בסעיפים 6 ו־7? זהו אופן נסתר, מדידה מתאימה ותנאי התחלה לעירורו בלבד.
\ddot x_6=d\nu^2\cos(\nu t)/4,\quad\ddot x_7=-I\nu\sin(\nu t)/(4m)|Differentiate the cart responses twice after release or impact. Constant drift contributes no acceleration.|גזרו פעמיים אחרי השחרור או המכה. סחיפה קבועה אינה תורמת תאוצה.
\nu=\sqrt{2g/\ell},\quad (v_a)_x=0|Only the symmetric frequency appears. The opposite mode has zero cart component for any excitation.|רק התדר הסימטרי מופיע. לאופן המנוגד רכיב עגלה אפס בכל עירור.
s=\theta_1-\theta_2,\quad q(0)=(0,d,-d),\quad\dot q(0)=0|Subtract the two angles to isolate opposite motion. Release equal and opposite deviations.|חסרו את הזוויות לבידוד התנועה המנוגדת. שחררו מסטיות שוות ומנוגדות.
Which signal cancels the opposite mode using both angles?|איזה אות משתי הזוויות מבטל את האופן המנוגד?|$\theta_1+\theta_2$.|$\theta_1+\theta_2$.

8|For cart force $F_0\cos\omega_f t$ find steady amplitudes, resonances, the stationary-cart frequency, bob response and low-frequency limit.|לכוח $F_0\cos\omega_f t$ על העגלה מצאו משרעות, תהודות, תדר עצירת העגלה, תגובת המטוטלות והגבול בתדר נמוך.
a=g/\ell,\quad s=\omega_f^2,\quad U=\ell\Theta_1=\ell\Theta_2|Use the symmetric particular response. Homogeneous free modes are omitted.|בחרו פתרון פרטי סימטרי ללא האופנים החופשיים.
-4sX-2sU=F_0/m,\qquad -sX+(a-s)U=0|Insert harmonic amplitudes into the cart and pendulum rows.|הציבו משרעות הרמוניות בשורות העגלה והמטוטלת.
X=\frac{F_0(s-a)}{2ms(2a-s)},\qquad U=-\frac{F_0}{2m(2a-s)}|Solve the two rows. Signs indicate phase. The driven positive-frequency pole is $s=2a$.|פתרו את שתי השורות. הסימנים מציינים מופע. הקוטב המעורר בתדר חיובי הוא $s=2a$.
s=a:\quad X=0,\quad\Theta_i=-F_0/(2mg)|The two bob reactions balance the forcing. The opposite mode has zero drive projection.|תגובות המשקולות מאזנות את העירור. היטל העירור על האופן המנוגד הוא אפס.
X\sim-F_0/(4ms)\quad(s\to0)|The rigid translation pole prevents a finite static limit.|קוטב ההזזה הקשיחה מונע גבול סטטי סופי.
Double $F_0$. Does the cancellation frequency change?|הכפילו את הכוח. האם תדר הביטול משתנה?|No. The particular bob amplitudes double.|לא. משרעות הפתרון הפרטי של המשקולות מוכפלות.`));
tasks.push(parseTasks(String.raw`2|Express $w(s,t)$ using center displacement and rotation positive when B rises. Why does gravity disappear?|בטאו את ההעתק בעזרת הזזת המרכז וסיבוב חיובי כאשר קצה B עולה. הסבירו מדוע הכבידה נעלמת.
d=s-L/2,\quad w=y+d\theta|A small rotation adds signed distance times angle to translation.|סיבוב קטן מוסיף להזזה מרחק מכוון כפול זווית.
w_A=y-L\theta/2,\quad w_C=y,\quad w_B=y+L\theta/2|Insert each location. Static spring reactions already balance the weight, so constant forces cancel in incremental coordinates.|הציבו כל מיקום. התגובות הסטטיות מאזנות את המשקל ולכן הכוחות הקבועים מתבטלים בקואורדינטות התוספתיות.
Where is $w=y$ regardless of rotation?|היכן מתקיים $w=y$ לכל סיבוב?|At $s=L/2$, the center of mass.|ב־$s=L/2$, מרכז המסה.

4|Write both energies, derive $\mathbf M\ddot q+\mathbf K q=Q$ with $Q_y,Q_\theta$ from the force at P, and identify the coupling.|רשמו אנרגיות וגזרו את משוואות התנועה כולל הכוחות המוכללים בנקודה P. מהו סוג הצימוד?
2T=m\dot y^2+J_G\dot\theta^2,\quad J_G=mL^2/12|Choose the center so inertia has no cross term.|בחרו במרכז כדי שלא יהיה איבר התמד מעורב.
2V=k(y-L\theta/2)^2+4ky^2|The first spring mixes translation and rotation. Coupling is elastic.|הקפיץ הראשון מערב הזזה וסיבוב. זהו צימוד אלסטי.
\delta W=-F(\delta y+d_P\delta\theta),\quad d_P=s_P-L/2|The figure draws $F$ downward while $y$ is positive upward, so its work on an upward displacement is negative.|באיור $F$ פועל כלפי מטה ואילו $y$ חיובי כלפי מעלה, ולכן עבודתו בהעתק מעלה שלילית.
\begin{bmatrix}m&0\\0&J_G\end{bmatrix}\ddot q+k\begin{bmatrix}5&-L/2\\-L/2&L^2/4\end{bmatrix}q=\binom{-F}{-Fd_P}|Differentiate energies with $q=(y,\theta)^T$. The second row is a moment balance.|גזרו את האנרגיות עם $q=(y,\theta)^T$. השורה השנייה היא מאזן מומנטים.
Apply the force at A. Find its moment.|הפעילו כוח בנקודה A. מצאו מומנט.|$+FL/2$ because pushing A down raises B, which is positive rotation.|$+FL/2$ כי דחיפת A מטה מרימה את B, כלומר סיבוב חיובי.

9|Find frequencies, mode shapes and nodes. Sketch both shapes and check each frequency by rotation about its node.|מצאו תדירויות, צורות אופנים וצמתים. שרטטו ובדקו כל תדירות בסיבוב סביב הצומת.
z=L\theta,\quad b=m\omega^2/k,\quad (5-b)(3-b)-3=0|Scale the second coordinate to length. Set the dynamic stiffness determinant to zero and multiply by 12.|העבירו את הקואורדינטה השנייה ליחידות אורך. אפסו את הדטרמיננטה והכפילו ב־12.
(b-2)(b-6)=0,\quad z=2(5-b)y|Solve the quadratic and read the shape ratio from row one.|פתרו את המשוואה הריבועית וקראו את יחס הרכיבים מהשורה הראשונה.
v_1=(1,6),\quad v_2=(1,-2),\quad \omega_{1,2}^2=(2,6)k/m|Set center amplitude to one in coordinates $(y,z)$.|קבעו משרעת מרכז אחת בקואורדינטות $(y,z)$.
w=y+(s/L-1/2)z=0\Rightarrow s_1=L/3,\quad s_2=L|Find each zero of the straight-line shape.|מצאו את האפס של כל צורה ישרה.
\omega^2=\frac{k(L/2+d)^2+4kd^2}{J_G+md^2}|Divide rotational stiffness about the node by shifted inertia. Use $d=s-L/2$.|חלקו את הקשיחות הסיבובית סביב הצומת בהתמד המועבר. הציבו $d=s-L/2$.
d=-L/6:\ \frac{2/9}{1/9}\frac{k}{m},\qquad d=L/2:\ \frac{2}{1/3}\frac{k}{m}|Both independent checks reproduce the eigenvalues.|שתי הבדיקות משחזרות את הערכים העצמיים.
If both springs double, what happens to nodes and frequencies?|אם קשיחויות שני הקפיצים מוכפלות מה קורה לצמתים ולתדרים?|Nodes stay fixed. Both frequencies gain a factor $\sqrt2$.|הצמתים קבועים ושני התדרים גדלים פי $\sqrt2$.

9|Prove $d_1d_2=-J_G/m$ by mass orthogonality for rotating modes and verify it here.|הוכיחו מאורתוגונליות לפי מסה את הקשר $d_1d_2=-J_G/m$ בין המרחקים המכוונים מהמרכז עבור אופנים סיבוביים ובדקו במקרה הנתון.
v_i=(-d_i,1)^T|Return to $(y,\theta)$. Set angular amplitude to one and use the node constraint.|חזרו לקואורדינטות הזוויתיות. קבעו משרעת זווית אחת והשתמשו באילוץ הצומת.
v_1^TMv_2=md_1d_2+J_G=0|Use orthogonality of distinct normal modes with diagonal inertia at G.|השתמשו באורתוגונליות של אופנים שונים עם התמד אלכסוני במרכז.
d_1d_2=(-L/6)(L/2)=-L^2/12=-J_G/m|The proof contains no spring parameters. A pure translation has no finite node.|ההוכחה אינה כוללת פרמטרי קפיץ. להזזה טהורה אין צומת סופי.
If one signed node is at $-L/4$, find the other for the same inertia.|אם צומת אחד במרחק מכוון $-L/4$ מצאו את השני לאותו התמד.|$+L/3$ relative to G.|$+L/3$ ביחס למרכז.

9|Mass-normalize both modes and write the point displacement functions $\phi_r(s)$.|נרמלו את האופנים לפי מסה ורשמו את פונקציות הצורה להעתק הנקודה.
M_z=m\,\mathrm{diag}(1,1/12),\quad v_1=(1,6),\quad v_2=(1,-2)|Use the same coordinate scaling $z=L\theta$ in the shapes and mass matrix.|השתמשו באותו סולם $z=L\theta$ בצורות ובמטריצת המסה.
v_1^TM_zv_1=4m,\quad v_2^TM_zv_2=4m/3|Compute each modal mass before dividing by its square root.|חשבו כל מסה מודאלית לפני חלוקה בשורשה.
\phi_1=\frac{6s/L-2}{2\sqrt m},\qquad\phi_2=\frac{2-2s/L}{\sqrt{4m/3}}|Evaluate $w$ using the normalized components.|חשבו את ההעתק המקומי בעזרת הרכיבים המנורמלים.
Find both values at A.|מצאו את שני הערכים בקצה A.|$\phi_1(A)=-1/\sqrt m,\ \phi_2(A)=\sqrt{3/m}$.|$\phi_1(A)=-1/\sqrt m,\ \phi_2(A)=\sqrt{3/m}$.

10|Release from rest with $w_A(0)=0,w_B(0)=\Delta$. Find both endpoint motions and explain the single frequency at B.|משחררים ממנוחה כאשר $w_A(0)=0$ ו־$w_B(0)=\Delta$. מצאו את שתי התנועות והסבירו את הופעתו של תדר יחיד בקצה B.
q_0=(\Delta/2,\Delta)^T|Average endpoint heights for $y$ and subtract for $z=L\theta$.|ממוצע גובהי הקצוות נותן את ההזזה והפרשם את $z=L\theta$.
q_0=\tfrac{\Delta}{4}(1,6)^T+\tfrac{\Delta}{4}(1,-2)^T|Solve the two initial displacement equations for unnormalized coefficients.|פתרו את שתי משוואות ההעתק ההתחלתי למקדמים לפני נרמול.
w_A=\tfrac{\Delta}2(\cos\omega_2t-\cos\omega_1t)|At A the two unnormalized shapes are $-2,2$. Initial velocities vanish.|בקצה A ערכי הצורות הם $-2,2$. מהירויות ההתחלה אפס.
w_B=\Delta\cos\omega_1t|Mode two is excited but has a node at B.|האופן השני מעורר אך יש לו צומת בקצה B.
Reverse the test, lifting only A. Does B move?|הפכו את הניסוי והרימו רק את A. האם B נע?|No. This initial straight line is pure mode two.|לא. הצורה הישרה ההתחלתית היא האופן השני בלבד.

10|Derive $H_{SP}$, show reciprocity, and place the motor to keep B still for any working frequency. Find the amplitude at A.|גזרו את פונקציית התגובה $H_{SP}=W_S/F_0$, הראו הדדיות ומקמו מנוע כך שקצה B לא ירעד בכל תדר עבודה. מצאו את משרעת A.
(\omega_j^2-\omega_f^2)\hat q_j=-\phi_j(P)F_0|Project the downward harmonic force on each unit-mass mode. Shapes are positive upward.|הקרינו את הכוח ההרמוני, הפועל מטה, על כל אופן מנורמל. הצורות חיוביות כלפי מעלה.
H_{SP}=-\sum_{j=1}^2\frac{\phi_j(S)\phi_j(P)}{\omega_j^2-\omega_f^2}=H_{PS}|Reconstruct the output. Exchanging input and output preserves each product.|שחזרו את המוצא. החלפת הכניסה והיציאה משמרת כל מכפלה.
\phi_2(B)=0,\quad\phi_1(P)=0\Rightarrow s_P=L/3|B already misses mode two. Prevent excitation of mode one at its node.|קצה B אינו רואה את האופן השני. מנעו עירור האופן הראשון בצומת שלו.
W_A=-\frac{2F_0}{6k-m\omega_f^2}|Use $\phi_2(A)\phi_2(P)=2/m$. The minus sign means A moves with the downward force below the second resonance. Take absolute value for amplitude. At the second resonance A has no bounded steady amplitude, while B remains a node from rest.|השתמשו במכפלה $2/m$. סימן המינוס מציין ש־A נע עם הכוח כלפי מטה מתחת לתהודה השנייה. למשרעת קחו ערך מוחלט. בתהודה השנייה אין משרעת מתמידה חסומה בקצה A וקצה B נשאר צומת בשחרור ממנוחה.
Set the motor frequency to zero. Find $W_A$.|אפסו את תדר המנוע. מצאו $W_A$.|$-F_0/(3k)$, a length. A sinks under the downward force.|$-F_0/(3k)$ ביחידות אורך. הקצה A שוקע תחת הכוח.

8|Find and sketch $\lvert H_{AA}\rvert$ on a logarithmic scale. Find the antiresonance, verify by pinning A and compare with $H_{BB}$.|מצאו ושרטטו את גודל התגובה הצמודה בקצה A בסקאלה לוגריתמית. מצאו אנטי־תהודה, בדקו בציר בקצה A והשוו לקצה B.
b=m\omega_f^2/k,\quad kH_{AA}=-\left(\frac1{2-b}+\frac3{6-b}\right)|Square the two mass-normalized values at A. The common minus sign comes from the downward force. Both residues share one sign, so the terms cancel between the poles.|העלו בריבוע את שתי הצורות המנורמלות בנקודה A. המינוס המשותף נובע מהכוח כלפי מטה. לשתי השאריות אותו סימן ולכן האיברים מתבטלים בין הקטבים.
kH_{AA}=-\frac{4(3-b)}{(2-b)(6-b)}|Combine fractions. The poles at 2 and 6 straddle a cancellation at 3.|חברו שברים. בין הקטבים בשתיים ובשש יש ביטול בשלוש.
\omega_{\rm ar}^2=\frac{4k(L/2)^2}{mL^2/3}=\frac{3k}{m}|With A pinned its own spring cannot stretch. Only the central spring supplies torque.|כשנקודה A מקובעת הקפיץ שלה אינו מתארך. רק הקפיץ המרכזי תורם מומנט.
kH_{BB}=-\frac4{2-b}|The second shape is zero at B. There is one pole and no finite antiresonance.|הצורה השנייה מתאפסת בקצה B. יש קוטב יחיד ואין אנטי־תהודה סופית.
Compare static compliances at A and B.|השוו את הגמישויות הסטטיות בקצות A ו־B.|$\lvert H_{AA}(0)\rvert=1/k$ and $\lvert H_{BB}(0)\rvert=2/k$. Both ends move down with the force.|$\lvert H_{AA}(0)\rvert=1/k$ ו־$\lvert H_{BB}(0)\rvert=2/k$. שני הקצוות נעים מטה עם הכוח.`));
