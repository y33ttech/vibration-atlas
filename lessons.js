// EN | HE. Each step links a physical decision to its mathematical consequence.
const lessons = [
String.raw`Rigid bar & springs|מוט ושני קפיצים
A rigid bar on two springs|מוט קשיח על שני קפיצים
Can a sideways push make the bar rotate? Move the center and tilt the bar to see what each spring feels.|האם דחיפה אופקית יכולה לסובב את המוט? הזיזו את המרכז והטו את המוט כדי לראות איך משתנה אורכו של כל קפיץ.
Set $x=0$ and tilt clockwise. Which spring shortens? Then try making both extensions equal.|קבעו $x=0$ והטו עם כיוון השעון. איזה קפיץ מתקצר? נסו גם להשוות את ההתארכויות.
Start with the points that move|מתחילים בנקודות שזזות
Use the two motions in the question. The center slides right by $x$ and the bar turns clockwise by $\theta$. A point a signed distance $s$ above the center moves horizontally by $x+s\sin\theta$. The springs sense horizontal displacement. Free vertical translation would add a third coordinate if the center were unconstrained.|במודל שבשאלה המרכז נע ימינה מרחק $x$ והמוט מסתובב בזווית $\theta$ עם כיוון השעון. נקודה במרחק מכוון $s$ מעל המרכז נעה אופקית ב־$x+s\sin\theta$. הקפיצים מגיבים להעתק האופקי. אילו המרכז היה חופשי לנוע גם אנכית, הייתה נדרשת קואורדינטה שלישית.
u_1=x+b\sin\theta,\quad u_2=x-b\sin\theta
Turn motion into energy|מהתנועה לאנרגיה
For a uniform bar of length $2L$, $J=mL^2/3$. Translation moves both ends together. Rotation moves them in opposite directions. Square each extension separately to count the energy stored in that spring.|במוט אחיד באורך $2L$ מתקיים $J=mL^2/3$. הזזה מניעה את שני הקצוות יחד וסיבוב מניע אותם בכיוונים מנוגדים. מעלים כל התארכות בריבוע בנפרד כדי לחשב את האנרגיה באותו קפיץ.
T=\tfrac12 m\dot x^2+\tfrac12 J\dot\theta^2,\quad V=\tfrac12 k_1u_1^2+\tfrac12 k_2u_2^2
Take forces and moments|כוחות ומומנטים
Use $d(\partial T/\partial\dot q)/dt-\partial T/\partial q+\partial V/\partial q=Q_q$ for each coordinate. The force point moves by $x+a\sin\theta$, so virtual work gives $Q_x=F$ and $Q_\theta=Fa\cos\theta$. Newton gives the same rows by summing forces and taking moments about the center with vertical lever arms $\pm b\cos\theta$.|לכל קואורדינטה נשתמש ב־$d(\partial T/\partial\dot q)/dt-\partial T/\partial q+\partial V/\partial q=Q_q$. נקודת הפעלת הכוח נעה ב־$x+a\sin\theta$, ולכן מעבודה וירטואלית מתקבלים $Q_x=F$ ו־$Q_\theta=Fa\cos\theta$. בשיטת ניוטון נסכם כוחות ומומנטים סביב המרכז עם זרועות אנכיות $\pm b\cos\theta$ ונקבל אותן משוואות.
\begin{aligned}m\ddot x+k_1u_1+k_2u_2&=F\\J\ddot\theta+b\cos\theta(k_1u_1-k_2u_2)&=Fa\cos\theta\end{aligned}
Read the coupling term|מזהים את איבר הצימוד
For small angles put $\sin\theta\simeq\theta$ and $\cos\theta\simeq1$. With $b>0$, equal stiffnesses cancel the cross term. Even then a force above the center directly drives rotation. Check with $b=0.5$ m and $k_1=30,\ k_2=10$ N/m. A pure shift of 0.1 m creates a restoring moment of $-1$ N m.|לזוויות קטנות נציב $\sin\theta\simeq\theta$ ו־$\cos\theta\simeq1$. כאשר $b>0$ וקשיחויות הקפיצים שוות, איבר הצימוד מתאפס. גם אז כוח מעל המרכז מעורר סיבוב ישירות. למשל עבור $b=0.5$ מ׳ ו־$k_1=30,\ k_2=10$ ניוטון למטר, הזזה של 0.1 מ׳ יוצרת מומנט מחזיר של $-1$ ניוטון מטר.
K=\begin{bmatrix}k_1+k_2&b(k_1-k_2)\\ b(k_1-k_2)&b^2(k_1+k_2)\end{bmatrix}
What cancels coupling? What cancels the applied moment?|מה מבטל את הצימוד ומה מבטל את מומנט הכוח החיצוני?
Equal springs cancel $b(k_1-k_2)$. A centered push sets $a=0$. Remember “sum for translation, difference for rotation” by imagining the two spring forces acting on opposite sides.|קפיצים שווים מאפסים את $b(k_1-k_2)$. דחיפה במרכז נותנת $a=0$. זכרו ״סכום להזזה, הפרש לסיבוב״ ודמיינו את הכוחות משני צדי המרכז.`,
String.raw`Pulley & damper|גלגלת ומרסן
A pulley with a moving mass|גלגלת ומסה נעה
If the cable follows the rim exactly, can the mass still move independently? Watch the two ends of the right spring.|אם הכבל נע בדיוק עם שפת הגלגלת, האם המסה עדיין יכולה לנוע באופן עצמאי? עקבו אחרי שני קצות הקפיץ הימני.
Move the mass down by the same distance as the right cable end. What happens to the spring force increment?|הזיזו את המסה מטה באותו מרחק כמו קצה הכבל הימני. מה יקרה לתוספת לכוח הקפיץ?
Count independent motions|סופרים תנועות בלתי תלויות
Measure clockwise rotation and downward mass travel from static equilibrium. No slip fixes cable travel, but the right spring can stretch. Lock the pulley and you can still move the mass, so there are two degrees of freedom.|מודדים סיבוב עם כיוון השעון והעתק מסה כלפי מטה משיווי משקל סטטי. ללא החלקה תנועת הכבל נקבעת לפי הסיבוב, אבל הקפיץ הימני יכול להתארך. גם כשהגלגלת נעולה אפשר להזיז את המסה, ולכן יש שתי דרגות חופש.
u_1=r\theta,\qquad u_2=x-r\theta
Write incremental energies|כותבים אנרגיות סביב שיווי המשקל
The left spring stretches as its upper end rises. On the right subtract the top displacement from the bottom displacement. Gravity cancels the static spring forces. Only the mass drives the ground damper.|הקפיץ השמאלי נמתח כשהקצה העליון עולה. מימין מחסרים מהעתק הקצה התחתון את העתק הקצה העליון. הכבידה מתאזנת עם הכוחות הסטטיים. רק תנועת המסה מפעילה את המרסן המחובר לקרקע.
\begin{aligned}T&=(I\dot\theta^2+m\dot x^2)/2\\ V&=[k_1r^2\theta^2+k_2(x-r\theta)^2]/2\\(Q_\theta,Q_x)&=(M(t),-c\dot x)\end{aligned}
Differentiate the same stretch twice|גוזרים את אותה התארכות לפי שתי הקואורדינטות
The derivative of $u_2$ with respect to $\theta$ is $-r$ and with respect to $x$ is $1$. Multiply each by $k_2u_2$ in Lagrange’s equations. Both off-diagonal stiffness entries must be $-k_2r$.|הנגזרת של $u_2$ לפי $\theta$ היא $-r$ ולפי $x$ היא $1$. במשוואות לגרנז׳ כופלים כל אחת ב־$k_2u_2$. שני האיברים מחוץ לאלכסון מטריצת הקשיחות צריכים להיות $-k_2r$.
\begin{aligned}I\ddot\theta+(k_1+k_2)r^2\theta-k_2rx&=M(t)\\m\ddot x+c\dot x+k_2(x-r\theta)&=0\end{aligned}
Check a moving endpoint|בודקים קצה נע
Take $r=0.2$ m, $\theta=0.3$ rad and $x=0.1$ m. Only 4 cm of the 10 cm motion stretch the spring. With $k_2=50$ N/m the extra upward force is 2 N.|נציב $r=0.2$ מ׳, $\theta=0.3$ רדיאן ו־$x=0.1$ מ׳. רק 4 מתוך 10 ס״מ מותחים את הקפיץ. אם $k_2=50$ ניוטון למטר, תוספת הכוח כלפי מעלה היא 2 ניוטון.
50(0.10-0.20\cdot0.30)=2
What exactly does no slip constrain?|מה בדיוק קובע אילוץ אי־ההחלקה?
Trace the cable to the top of the spring. The rim fixes that end at $r\theta$. The lower end moves by $x$, so the stretch is $x-r\theta$.|עקבו אחרי הכבל עד לקצה העליון של הקפיץ. השפה קובעת שם העתק $r\theta$. הקצה התחתון נע ב־$x$ ולכן ההתארכות היא $x-r\theta$.`,
String.raw`Bead on a slope|חרוז במדרון
A bead on an inclined guide|חרוז על מסילה משופעת
The spring is linear along its axis. Why is the force along the guide nonlinear? Look at the slope of the potential energy curve.|הקפיץ לינארי לאורך צירו. מדוע הכוח לאורך המסילה אינו לינארי? בחנו את שיפוע גרף האנרגיה הפוטנציאלית.
Change the free length from 0.2 m to 5 m. Count the valleys and peaks. Where could the bead rest after a tiny disturbance without damping?|שנו את האורך הרפוי מ־0.2 ל־5 מטר. ספרו עמקים ופסגות. ליד אילו נקודות יישאר החרוז אחרי הפרעה קטנה ללא ריסון?
Project the spring force|מקרינים את כוח הקפיץ
Measure $x$ downhill from the foot of the perpendicular of length $a$. One coordinate determines the triangle. The spring length changes at the rate $d\ell/dx=x/\ell$, so only that fraction of the axial force acts along the wire.|מודדים $x$ במורד מנקודת המפגש עם האנך שאורכו $a$. קואורדינטה אחת קובעת את המשולש. קצב שינוי האורך הוא $d\ell/dx=x/\ell$, ולכן רק חלק זה מהכוח הצירי פועל לאורך התיל.
\begin{aligned}\ell&=\sqrt{a^2+x^2},\quad T=m\dot x^2/2\\V&=\tfrac12 k(\ell-\ell_0)^2-mgx\sin\theta\end{aligned}
Use virtual work for the moment|מחשבים עבודת מומנט
Take positive torque in the direction of increasing $\varphi=\arctan(x/a)$. Its generalized force is $M\,d\varphi/dx$. Differentiate $V$ to get the restoring term. The given positive linear velocity term supplies energy at small speeds.|נבחר מומנט חיובי בכיוון הגדלת $\varphi=\arctan(x/a)$. הכוח המוכלל הוא $M\,d\varphi/dx$. נגזור את $V$ לקבלת האיבר המחזיר. האיבר החיובי הלינארי במהירות מוסיף אנרגיה במהירויות קטנות.
\begin{aligned}V'&=kx(1-\ell_0/\ell)-mg\sin\theta\\m\ddot x+V'&=c_1\dot x-c_3\dot x^3+\frac{Ma}{a^2+x^2}\end{aligned}
Locate and classify each root|מאתרים ומסווגים כל שורש
Switch off all nonconservative forces. Solve $V'=0$ with $m=a=1$, $k=4$, $g=9.81$, $\theta=30^\circ$. For $\ell_0=0.2$ the sole root is 1.389 m. For 5 m the roots are −3.590, −0.327 and 6.162 m. Positive curvature means a stable minimum. Only the middle root in the second case has negative curvature.|מכבים את כל הכוחות הלא משמרים. פותרים $V'=0$ עבור $m=a=1$, $k=4$, $g=9.81$, $\theta=30^\circ$. כאשר $\ell_0=0.2$ השורש היחיד הוא 1.389 מ׳. עבור 5 מ׳ השורשים הם $-3.590,-0.327,6.162$ מ׳. עקמומיות חיובית מציינת מינימום יציב. רק לשורש האמצעי במקרה השני יש עקמומיות שלילית.
K_e=V''(x_e)=k(1-\ell_0 a^2/\ell_e^3)
Linearize in two ways|מבצעים לינאריזציה בשתי דרכים
Write $x=x_e+z$. The quadratic energy gives $V^*=K_e z^2/2$, $T^*=m\dot z^2/2$. Equivalently expand $V'$ directly as $0+K_e z$. Both give the same local equation. For the short spring $\omega_n\simeq1.96$ rad/s. Restoring the velocity force adds $-c_1\dot z$ on the left and destabilizes the minimum.|מציבים $x=x_e+z$. בקירוב ריבועי מתקבלים $V^*=K_e z^2/2$ ו־$T^*=m\dot z^2/2$. לחלופין מפתחים ישירות $V'\simeq0+K_e z$. שתי הדרכים מובילות לאותה משוואה מקומית. לקפיץ הקצר $\omega_n\simeq1.96$ רדיאן לשנייה. החזרת כוח המהירות מוסיפה $-c_1\dot z$ באגף שמאל ומערערת את היציבות.
m\ddot z+K_e z=0
Which derivative finds equilibrium, and which checks stability?|איזו נגזרת מאתרת שיווי משקל ואיזו בודקת יציבות?
Slope finds the rest point. Curvature tests it. Sketch a bowl with $V'=0,\ V''>0$. If $V''=0$, inspect higher orders.|השיפוע מאתר את נקודת המנוחה והעקמומיות בודקת אותה. ציירו קערה שבה $V'=0,\ V''>0$. אם $V''=0$, בדקו סדרים גבוהים יותר.`,
String.raw`Base isolation|בידוד רעידות
When does a moving base isolate vibration?|מתי בסיס נע מבודד רעידות?
A base shakes beneath a mass. The ratio of their amplitudes tells you whether the suspension helps.|בסיס רועד מתחת למסה. היחס בין המשרעות שלהם מגלה אם המתלה מועיל.
Increase damping near $r=1$, then again at $r=3$. Does the mass always move less?|הגדילו את הריסון ליד $r=1$ ואז שוב ב־$r=3$. האם משרעת המסה תמיד קטנה?
Track relative motion|עוקבים אחר תנועה יחסית
The base moves by $y=Y\cos\omega t$ and the mass by $x$. The spring stretches by their difference. The damper senses relative velocity. Inertia uses absolute acceleration.|הבסיס נע לפי $y=Y\cos\omega t$ והמסה לפי $x$. הקפיץ מתארך לפי ההפרש ביניהם והמרסן מגיב למהירות היחסית. בהתמד משתמשים בתאוצה המוחלטת.
m\ddot x+c(\dot x-\dot y)+k(x-y)=0
Replace derivatives with frequency|עוברים לתחום התדר
For the harmonic particular solution replace each derivative by $i\omega$. Divide by $k$ and use $\omega_n=\sqrt{k/m}$, $r=\omega/\omega_n$, $\zeta=c/(2m\omega_n)$. Take the magnitude for gain and subtract the denominator angle for phase. Use atan2 to keep the quadrant.|לפתרון הפרטי ההרמוני מחליפים כל גזירה בכפל ב־$i\omega$. מחלקים ב־$k$ ומציבים $\omega_n=\sqrt{k/m}$, $r=\omega/\omega_n$, $\zeta=c/(2m\omega_n)$. הערך המוחלט נותן הגבר. למופע מחסרים את זווית המכנה מזווית המונה בעזרת atan2 לשמירה על הרביע.
\begin{aligned}H&=\frac{1+i2\zeta r}{1-r^2+i2\zeta r}\\ T_d&=\sqrt{\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2}}\\ x_p&=Y T_d\cos(\omega t+\arg H)\end{aligned}
Find the crossover|מוצאים את נקודת המעבר
Square the condition $T_d<1$. The damping terms cancel. At $r=2$ and $\zeta=0.2$ the gain is $\sqrt{1.64/9.64}\approx0.412$. A 10 mm base motion gives just 4.12 mm at the mass.|מעלים בריבוע את התנאי $T_d<1$. איברי הריסון מצטמצמים. עבור $r=2$ ו־$\zeta=0.2$ ההגבר הוא $\sqrt{1.64/9.64}\approx0.412$. משרעת של 10 מ״מ בבסיס יוצרת רק 4.12 מ״מ במסה.
1<(1-r^2)^2\quad\Rightarrow\quad r>\sqrt2
Check the extremes|בודקים מקרי קצה
At low frequency the mass follows the base. At high frequency it barely moves. Positive damping lowers the resonant peak but transmits more motion above the crossover, with phase tending to $-90^\circ$. Without damping the phase jumps to $-180^\circ$ above resonance and no bounded harmonic solution exists at resonance.|בתדר נמוך המסה עוקבת אחרי הבסיס ובתדר גבוה כמעט אינה זזה. ריסון חיובי מקטין את שיא התהודה אך מעביר יותר תנועה מעל נקודת המעבר, והמופע שואף ל־$-90^\circ$. ללא ריסון המופע קופץ ל־$-180^\circ$ מעל התהודה ובתהודה אין פתרון הרמוני חסום.
T_d(0)=1,\quad T_d(1)=\frac{\sqrt{1+4\zeta^2}}{2\zeta}\ (\zeta>0),\quad T_d(\infty)=0
What number separates amplification from isolation? Rebuild it without a formula sheet.|איזה מספר מפריד בין הגברה לבידוד? שחזרו אותו בלי דף נוסחאות.
Compare squared numerator and denominator. Both contain $(2\zeta r)^2$, leaving $1=(1-r^2)^2$. The nonzero crossing is $\sqrt2$.|השוו בין ריבועי המונה והמכנה. בשניהם מופיע $(2\zeta r)^2$, ונשאר $1=(1-r^2)^2$. נקודת החיתוך שאינה אפס היא $\sqrt2$.`,
String.raw`Upright rod|מוט זקוף
Balancing an upright rod|איזון מוט זקוף
Gravity tips the rod over. A torsion spring pulls it upright. Which wins after a small tilt?|הכבידה מפילה את המוט וקפיץ פיתול מחזיר אותו למצב זקוף. מי גובר אחרי הטיה קטנה?
Raise the gravity-to-spring ratio through one. Where do the new minima appear?|הגדילו את היחס בין הכבידה לקשיחות מעבר לאחת. היכן מופיעות נקודות המינימום החדשות?
Move inertia to the pivot|מעבירים את ההתמד לציר
Let $I=J+mR^2/4$ and $B=mgR/2$. The center is highest when upright, so gravity contributes $+B\cos\theta$ to the potential. A torsional spring adds $k\theta^2/2$. Differentiating explains the destabilizing sign.|נסמן $I=J+mR^2/4$ ו־$B=mgR/2$. המרכז בשיא גובהו כשהמוט זקוף ולכן תרומת הכבידה לפוטנציאל היא $+B\cos\theta$. קפיץ הפיתול מוסיף $k\theta^2/2$. הגזירה מסבירה את הסימן המערער.
I\ddot\theta+k\theta-B\sin\theta=0
Test the potential well|בודקים את באר הפוטנציאל
With $\kappa=B/k$, zero is stable for $\kappa<1$. At equality the quadratic term vanishes but the positive quartic term still stabilizes the conservative system. Above one the origin is unstable and two stable roots appear. On $(0,\pi)$, $\sin\theta/\theta$ decreases from one to zero, allowing just one positive root.|עבור $\kappa=B/k$ הראשית יציבה אם $\kappa<1$. בשוויון האיבר הריבועי נעלם, אך האיבר החיובי מסדר רביעי עדיין מייצב את המערכת המשמרת. מעל אחת הראשית אינה יציבה ומופיעים שני שורשים יציבים. בקטע $(0,\pi)$ הפונקציה $\sin\theta/\theta$ יורדת מאחת לאפס ולכן יש שורש חיובי אחד בלבד.
\theta_e=\kappa\sin\theta_e,\qquad V''/k=1-\kappa\cos\theta_e
Project the damper and scale time|מקרינים את הריסון ומנרמלים זמן
The anchor height is $h=R+a$. Its distance to the tip is $D=\sqrt{h^2+R^2-2hR\cos\theta}$. The torque is $-c(D')^2\dot\theta$ where $D'=dD/d\theta$. Divide the driven equation by $k$ and use $\tau=\omega_0 t$ with $\omega_0=\sqrt{k/I}$.|גובה העוגן הוא $h=R+a$. מרחקו מקצה המוט הוא $D=\sqrt{h^2+R^2-2hR\cos\theta}$. מומנט המרסן הוא $-c(D')^2\dot\theta$ כאשר $D'=dD/d\theta$. מחלקים את המשוואה המאולצת ב־$k$ ומגדירים $\tau=\omega_0 t$ עם $\omega_0=\sqrt{k/I}$.
\begin{aligned}\eta&=\frac{2hR}{h^2+R^2},\quad\lambda=\frac{c\omega_0 h^2R^2}{k(h^2+R^2)}\\\theta''+\theta-\kappa\sin\theta+\lambda\frac{\sin^2\theta}{1-\eta\cos\theta}\theta'&=M/k\end{aligned}
Keep the first nonzero correction|שומרים את התיקון הראשון שאינו אפס
For $a>0$ the damping starts at order $\theta^2\theta'$, so linear damping is zero and the linear stiffness is $1-\kappa$. For small free oscillations with $0<\kappa<1$, the cubic term is $+\kappa\theta^3/6$. Insert $A\cos\Omega\tau$ and keep the fundamental using $\cos^3 z=(3\cos z+\cos 3z)/4$. Frequency increases with amplitude, a hardening response.|אם $a>0$ הריסון מתחיל בסדר $\theta^2\theta'$ ולכן הריסון הלינארי אפס והקשיחות הלינארית היא $1-\kappa$. בתנודות חופשיות קטנות עם $0<\kappa<1$ האיבר ממעלה שלישית הוא $+\kappa\theta^3/6$. מציבים $A\cos\Omega\tau$ ושומרים את ההרמוניה היסודית בעזרת $\cos^3 z=(3\cos z+\cos 3z)/4$. העלייה בתדר עם המשרעת נקראת התקשות.
\Omega^2\simeq1-\kappa+\kappa A^2/8
Why can a physical damper disappear from a linear equation?|כיצד מרסן ממשי נעלם ממשוואה לינארית?
At zero tilt the tip moves perpendicular to the damper. The length derivative vanishes, so the projected damping coefficient is zero there.|במצב זקוף קצה המוט נע בניצב למרסן. נגזרת האורך מתאפסת ולכן מקדם הריסון המוקרן מתאפס שם.`,
String.raw`Parametric resonance|תהודה פרמטרית
Switching the stiffness|מיתוג הקשיחות
A periodic change in stiffness can amplify a tiny displacement even with no additive force. Follow one full switching cycle.|שינוי מחזורי בקשיחות יכול להגביר העתק זעיר גם ללא כוח חיצוני ישיר. עקבו אחר מחזור מיתוג שלם.
Keep $h=0.7$ and $\lambda=0.05$. Compare $\delta=2$ with $2.30$. Does a small disturbance die out?|השאירו $h=0.7$ ו־$\lambda=0.05$. השוו בין $\delta=2$ ל־$2.30$. האם הפרעה קטנה דועכת?
Expand the vertical projection|מפתחים את ההיטל האנכי
For $X=X_0+Af$ the two springs exert $-2ky(1-\ell_0/\sqrt{X^2+y^2})$. Keep $y$ and $Ay$ through total degree two. The $y^2$ inside the root first contributes at degree three. Here $f$ switches between +1 and −1 every $\pi$ in $\tau=\omega t$.|עבור $X=X_0+Af$ שני הקפיצים מפעילים $-2ky(1-\ell_0/\sqrt{X^2+y^2})$. עד דרגה כוללת שתיים נשמרים $y$ ו־$Ay$. האיבר $y^2$ בשורש תורם לראשונה בדרגה שלוש. הפונקציה $f$ מתחלפת בין 1 למינוס 1 כל $\pi$ בזמן $\tau=\omega t$.
m\ddot y+c\dot y+2k(1-\ell_0/X_0+\ell_0 Af/X_0^2)y=0
Distinguish the two scales|מבחינים בין שני הנרמולים
Put $u=y/X_0$, $\lambda=c/(m\omega)$ and $\delta=\omega_n^2/\omega^2$ with $\omega_n^2=2k(1-\ell_0/X_0)/m$. The plot uses $h$, the actual coefficient multiplying the square wave. With the printed $\varepsilon=\delta\ell_0 A/X_0^2$, convert before plotting. The ratio $\ell_0/X_0$ is needed to interpret a numerical printed $\varepsilon$.|מציבים $u=y/X_0$, $\lambda=c/(m\omega)$ ו־$\delta=\omega_n^2/\omega^2$ כאשר $\omega_n^2=2k(1-\ell_0/X_0)/m$. בגרף משתמשים ב־$h$, המקדם שמכפיל בפועל את הגל הריבועי. לפי ההגדרה המודפסת $\varepsilon=\delta\ell_0 A/X_0^2$ יש לבצע המרה לפני השרטוט. לפירוש ערך מספרי של $\varepsilon$ דרוש היחס $\ell_0/X_0$.
u''+\lambda u'+(\delta+hf)u=0,\qquad h=\frac{\varepsilon}{1-\ell_0/X_0}
Build one period from two halves|בונים מחזור משני חצאים
Set $u=e^{-\lambda\tau/2}v$ to get $v''+p_\pm v=0$ with $p_\pm=\delta\pm h-\lambda^2/4$. Each half lasts $\pi$. Propagate displacement and velocity with the matrix below, using $C=\cos(\pi\sqrt p)$, $S=\sin(\pi\sqrt p)/\sqrt p$. For negative $p$ use cosh and sinh with $\sqrt{-p}$, and at zero use $S=\pi$.|מציבים $u=e^{-\lambda\tau/2}v$ ומקבלים $v''+p_\pm v=0$ עם $p_\pm=\delta\pm h-\lambda^2/4$. כל חצי מחזור נמשך $\pi$. מקדמים העתק ומהירות בעזרת המטריצה שלמטה כאשר $C=\cos(\pi\sqrt p)$, $S=\sin(\pi\sqrt p)/\sqrt p$. עבור $p$ שלילי משתמשים בפונקציות ההיפרבוליות עם $\sqrt{-p}$ ובאפס מציבים $S=\pi$.
P(p)=\begin{bmatrix} C&S\\-pS&C\end{bmatrix},\qquad D=\mathrm{tr}(P_-P_+)
Compare growth to decay|משווים צמיחה לדעיכה
The determinant is one, so the two multipliers for $v$ are reciprocal. Undo the substitution by multiplying them by $e^{-\lambda\pi}$. Growth requires one magnitude above one. For the suggested settings the threshold is 2.025. At $\delta=2$ the absolute trace is 1.604, and at 2.30 it is 2.055. Damping narrows the unstable bands.|הדטרמיננטה היא אחת ולכן שני המכפילים של $v$ הופכיים. בחזרה ל־$u$ כופלים אותם ב־$e^{-\lambda\pi}$. צמיחה דורשת ערך מוחלט גדול מאחת. בהגדרות המוצעות הסף הוא 2.025. עבור $\delta=2$ ערך העקבה המוחלט הוא 1.604 ועבור 2.30 הוא 2.055. ריסון מצר את תחומי אי־היציבות.
\lvert D\rvert>2\cosh(\lambda\pi)\quad\Longrightarrow\quad\text{growth}
Why is $\lvert D\rvert>2$ insufficient with damping?|מדוע התנאי $\lvert D\rvert>2$ אינו מספיק עם ריסון?
The transformed variable can grow while the physical motion decays. Remember to undo the exponential over a full period. Equality at the threshold needs a separate boundary check.|המשתנה המותמר יכול לגדול בזמן שהתנועה הפיזיקלית דועכת. זכרו להחזיר את הגורם המעריכי לאורך מחזור שלם. בשוויון לסף נדרשת בדיקה נפרדת.`,
String.raw`Aircraft wings|כנפי מטוס
Coupled motion of two wings|תנועה מצומדת של שתי כנפיים
When both tips rise relative to the fuselage, why does the fuselage move down? Track the center of mass.|כששני הקצוות עולים ביחס לגוף המטוס, מדוע הגוף יורד? עקבו אחר מרכז המסה.
Compare symmetric and opposite wing motion. Which motion disappears if the two angles are set equal?|השוו בין תנועה סימטרית לתנועה מנוגדת. איזו תנועה נעלמת אם משווים את שתי הזוויות?
Write tip velocities before simplifying|כותבים מהירויות לפני הפישוט
The fuselage moves up by $y$ and each wing tip rises by $\ell\sin\theta_i$ relative to it. Include horizontal tip speeds too. Three coordinates are independent. Let $M_T=M+m_1+m_2$. Gravity is balanced by lift.|גוף המטוס עולה ב־$y$ וכל קצה כנף עולה ביחס אליו ב־$\ell\sin\theta_i$. כוללים גם את המהירויות האופקיות של הקצוות. שלוש הקואורדינטות בלתי תלויות. נסמן $M_T=M+m_1+m_2$. העילוי מאזן את הכבידה.
\begin{aligned}2T&=M_T\dot y^2+\sum_i m_i(\ell^2\dot\theta_i^2+2\ell\dot y\dot\theta_i\cos\theta_i)\\2V&=\sum_i K_i\theta_i^2\end{aligned}
Find the coupling|מוצאים את הצימוד
Differentiate the vertical momentum. In each angular equation the two velocity products from Lagrange’s derivatives cancel. With equal masses, stiffnesses and matched initial angles and rates, both angular equations coincide.|גוזרים את התנע האנכי. בכל משוואה זוויתית שתי מכפלות המהירויות בנגזרות לגרנז׳ מתבטלות. במסות ובקשיחויות שוות ובתנאי התחלה זוויתיים זהים שתי המשוואות הזוויתיות מתלכדות.
\begin{aligned}0&=M_T\ddot y+\sum_i m_i\ell(\ddot\theta_i\cos\theta_i-\dot\theta_i^2\sin\theta_i)\\0&=m_i\ell^2\ddot\theta_i+m_i\ell\ddot y\cos\theta_i+K_i\theta_i\end{aligned}
Reduce and linearize|מצמצמים ומבצעים לינאריזציה
Use $q=(y-y_e,\theta)$ with $\theta_1=\theta_2=\theta$. Sum the two angular rows for a symmetric matrix. Drop products of small variables and replace cosine by one. There is no vertical spring.|בוחרים $q=(y-y_e,\theta)$ עם $\theta_1=\theta_2=\theta$. מחברים את שתי השורות הזוויתיות לקבלת מטריצה סימטרית. משמיטים מכפלות קטנות ומחליפים קוסינוס באחת. אין קפיץ אנכי.
\mathbf M=\begin{bmatrix}M+2m&2m\ell\\2m\ell&2m\ell^2\end{bmatrix},\quad\mathbf K=\begin{bmatrix}0&0\\0&2K\end{bmatrix}
Read the mode shapes|מפרשים את צורות האופנים
Try $q=v\cos\omega t$. A uniform shift has zero frequency with $v=(1,0)$. For nonzero frequency the first row fixes $y-y_e=-2m\ell\theta/(M+2m)$. Insert into the second row. With $M=4m$ the center moves one third of the relative tip motion in the opposite direction. Opposite angles instead keep the body still.|מציבים $q=v\cos\omega t$. להזזה אחידה תדר אפס עם $v=(1,0)$. בתדר שאינו אפס השורה הראשונה קובעת $y-y_e=-2m\ell\theta/(M+2m)$. מציבים בשורה השנייה. עבור $M=4m$ המרכז נע בכיוון ההפוך בשליש מתנועת הקצה היחסית. בזוויות מנוגדות הגוף נשאר במקום.
\omega_s^2=\frac{K(M+2m)}{Mm\ell^2},\qquad \omega_a^2=\frac{K}{m\ell^2}
Does identical hardware guarantee symmetric motion?|האם רכיבים זהים מבטיחים תנועה סימטרית?
Check the initial state and forcing too. Opposite angles excite an antisymmetric mode that the equal-angle reduction removes.|בדקו גם את תנאי ההתחלה ואת העירור. זוויות מנוגדות מעוררות אופן אנטי־סימטרי שנעלם בצמצום לזוויות שוות.`,
String.raw`Sliding pendulum|מטוטלת עם מסה נעה
A sliding mass on a pendulum|מסה מחליקה על מטוטלת
Can a frictionless mass rest halfway down a vertical rod? Check the radial equation before choosing an equilibrium.|האם מסה ללא חיכוך יכולה לנוח באמצע מוט אנכי? בדקו את המשוואה הרדיאלית לפני בחירת שיווי משקל.
Move the mass outward. Compare the gravitational torque and the inertia. Does the frequency always decrease for a held mass?|הרחיקו את המסה מהציר. השוו בין מומנט הכבידה להתמד. האם התדר תמיד יורד כאשר מקבעים את המסה?
Separate radial and angular speed|מפרידים מהירות רדיאלית וזוויתית
The slider moves along the rod at $\dot r$ and across it at $r\dot\theta$. These velocities are perpendicular. Measure $\theta$ from the downward vertical. The rod inertia about the pin is $J=M\ell^2/3$.|המסה נעה לאורך המוט במהירות $\dot r$ ובניצב לו במהירות $r\dot\theta$. מודדים את $\theta$ מהאנך כלפי מטה. מומנט ההתמד של המוט סביב הציר הוא $J=M\ell^2/3$.
\begin{aligned}2T&=m\dot r^2+(J+mr^2)\dot\theta^2\\V&=-g(M\ell/2+mr)\cos\theta\end{aligned}
Follow the changing inertia|עוקבים אחרי התמד משתנה
Differentiate $(J+mr^2)\dot\theta$ by the product rule to obtain the velocity coupling. The radial equation includes the outward $r\dot\theta^2$. Both equations apply while the mass slides freely.|גוזרים את $(J+mr^2)\dot\theta$ לפי כלל המכפלה לקבלת צימוד המהירויות. במשוואה הרדיאלית מופיע האיבר $r\dot\theta^2$ כלפי חוץ. שתי המשוואות תקפות בהחלקה חופשית.
\begin{aligned}\ddot r&=r\dot\theta^2+g\cos\theta\\(J+mr^2)\ddot\theta+2mr\dot r\dot\theta&=-g(M\ell/2+mr)\sin\theta\end{aligned}
Check the end condition|בודקים מה קורה בקצה
At rest inside the rod, the first row demands $\cos\theta=0$ while the second demands $\sin\theta=0$. No such angle exists. At $r=\ell$ the stop shown in the figure supplies the missing reaction. Impact requires a collision law. The next step takes the mass resting on the stop.|במנוחה בתוך המוט השורה הראשונה דורשת $\cos\theta=0$ והשנייה $\sin\theta=0$. אין זווית כזו. ב־$r=\ell$ המעצור שבאיור מפעיל את כוח התגובה החסר. לתיאור פגיעה דרוש חוק התנגשות. בשלב הבא המסה נחה על המעצור.
N=m(\ell\dot\theta^2+g\cos\theta)\ge 0
Solve the constrained motion|פותרים את התנועה עם מעצור
With the mass held at $r=r_0$ (the stop gives $r_0=\ell$), only the angle is free. Near zero replace sine by the angle. For $M=m$ and $r_0=\ell$ the squared frequency is $9g/(8\ell)$.|כשהמסה מקובעת ב־$r=r_0$ (במעצור $r_0=\ell$), רק הזווית חופשית. ליד האפס מחליפים סינוס בזווית. עבור $M=m$ ו־$r_0=\ell$ ריבוע התדר הוא $9g/(8\ell)$.
\begin{aligned}\omega^2&=\frac{g(M\ell/2+mr_0)}{J+mr_0^2}\\\theta(t)&=\theta_0\cos\omega t+\dot\theta_0\sin(\omega t)/\omega\end{aligned}
What must you check before linearizing about rest?|מה בודקים לפני לינאריזציה סביב מנוחה?
Set all rates and accelerations to zero in every free equation. An end reaction can supply the missing radial balance.|מאפסים מהירויות ותאוצות בכל המשוואות החופשיות. תגובת מעצור יכולה להשלים את מאזן הכוחות הרדיאלי.`,
String.raw`Cart & pendulums|עגלה ומטוטלות
Two pendulums on a free cart|שתי מטוטלות על עגלה חופשית
Which motion can a sensor on the cart never detect? Compare the swinging masses and the cart beneath them.|איזו תנועה חיישן על העגלה לעולם לא יזהה? השוו בין תנועת המסות לתנועת העגלה.
Switch between equal and opposite angles. Where does the horizontal momentum go in each mode?|עברו בין זוויות שוות למנוגדות. מה קורה לתנע האופקי בכל אופן?
Find the conserved quantity|מוצאים את הגודל הנשמר
The cart has mass $2m$ and each bob has mass $m$. Their horizontal positions are $x+\ell\sin\theta_i$ plus constant offsets. There are three coordinates. Since $x$ is absent from $T-V$, $p_x=\partial T/\partial\dot x$ is conserved without forcing.|מסת העגלה $2m$ ומסת כל משקולת $m$. המיקומים האופקיים הם $x+\ell\sin\theta_i$ בתוספת קבועים. יש שלוש קואורדינטות. מאחר ש־$x$ נעדר מ־$T-V$, התנע $p_x=\partial T/\partial\dot x$ נשמר ללא אילוץ חיצוני.
\begin{aligned}2T/m&=4\dot x^2+\sum_i(\ell^2\dot\theta_i^2+2\ell\dot x\dot\theta_i\cos\theta_i)\\V&=mg\ell\sum_i(1-\cos\theta_i)\\\dot p_x&=\frac{d}{dt}(4m\dot x+m\ell\sum_i\dot\theta_i\cos\theta_i)=F\\\ell\ddot\theta_i&=-\ddot x\cos\theta_i-g\sin\theta_i\end{aligned}
Split by symmetry|מפרידים לפי סימטריה
Use $q=(x,\ell\theta_1,\ell\theta_2)$ and $a=g/\ell$. Linearization gives the matrices below. Try pure translation, opposite angles and equal angles. The respective vectors $(1,0,0),(0,1,-1),(-1/2,1,1)$ have squared frequencies $0,a,2a$. Divide them by $2\sqrt m,\sqrt{2m},\sqrt m$ respectively to obtain unit modal mass. Check $v_i^TMv_j=v_i^TKv_j=0$ for distinct modes.|נסמן $q=(x,\ell\theta_1,\ell\theta_2)$ ו־$a=g/\ell$. לאחר לינאריזציה ננסה הזזה טהורה, זוויות מנוגדות וזוויות שוות. לווקטורים $(1,0,0),(0,1,-1),(-1/2,1,1)$ ריבועי תדרים $0,a,2a$ בהתאמה. מחלקים בהתאמה ב־$2\sqrt m,\sqrt{2m},\sqrt m$ לנרמול לפי מסה. לאופנים שונים בדקו $v_i^TMv_j=v_i^TKv_j=0$.
M=m\begin{bmatrix}4&1&1\\1&1&0\\1&0&1\end{bmatrix},\quad K=ma\,\mathrm{diag}(0,1,1)
Release one bob or strike the cart|משחררים משקולת או מכים בעגלה
For release from $(0,d,0)$ at rest let $d=\ell\theta_0$ and $\nu=\sqrt{2a}$. Split the initial swings into half sum and half difference. The horizontal center of mass stays at $d/4$ relative to the reference. The cart ranges from 0 to $d/2$ for positive $d$. A cart impulse $I$ instead gives $\dot x(0^+)=I/(2m)$, with equal opposite relative bob velocities so the bobs initially stay still in the room.|בשחרור ממנוחה מ־$(0,d,0)$ נסמן $d=\ell\theta_0$ ו־$\nu=\sqrt{2a}$. נפרק לחצי סכום ולחצי הפרש. מרכז המסה האופקי נשאר ב־$d/4$ ביחס לראשית והעגלה נעה מאפס עד $d/2$ עבור $d$ חיובי. מתקף $I$ לעגלה נותן $\dot x(0^+)=I/(2m)$ ומהירויות יחסיות הפוכות כך שהמשקולות במנוחה רגעית ביחס לחדר.
\begin{aligned}x_{\rm release}&=\tfrac d4(1-\cos\nu t)\\\ell\theta_{1,2}&=\tfrac d2(\cos\nu t\pm\cos\sqrt a t)\\x_{\rm hit}&=\tfrac I{4m}(t+\sin(\nu t)/\nu)\\\ell\theta_{1,2}^{\rm hit}&=-I\sin(\nu t)/(2m\nu)\end{aligned}
Drive and measure|מעוררים ומודדים
The cart accelerometer sees only $\nu$ in both tests. The difference $\theta_1-\theta_2$ sees the opposite mode, excited by opposite initial angles alone. For a cart force $F_0\cos\omega t$ set $s=\omega^2$ and solve the symmetric rows. At $s=a$ the cart is still and $\Theta=-F_0/(2mg)$ balances the drive. At $s=2a$ there is resonance. As $s\to0$ free translation prevents a finite static limit.|מד התאוצה בעגלה מזהה רק את $\nu$ בשתי הבדיקות. ההפרש $\theta_1-\theta_2$ מזהה את האופן המנוגד שאפשר לעורר בזוויות התחלה מנוגדות בלבד. לכוח $F_0\cos\omega t$ מציבים $s=\omega^2$ ופותרים את השורות הסימטריות. ב־$s=a$ העגלה במנוחה ו־$\Theta=-F_0/(2mg)$ מאזנת את העירור. ב־$s=2a$ יש תהודה. כש־$s\to0$ ההזזה החופשית מונעת גבול סטטי סופי.
X=\frac{F_0(s-a)}{2ms(2a-s)},\quad \ell\Theta_1=\ell\Theta_2=-\frac{F_0}{2m(2a-s)}
Why does a cart impulse miss the opposite mode?|מדוע מתקף לעגלה אינו מעורר את האופן המנוגד?
Project the impulse onto $(0,1,-1)$. Its cart component is zero. Translation carries the average drift $I/(4m)$ and the symmetric mode supplies the oscillation.|מקרינים את המתקף על $(0,1,-1)$. רכיב העגלה אפס. ההזזה תורמת מהירות ממוצעת $I/(4m)$ והאופן הסימטרי תורם את התנודה.`,
String.raw`Platform nodes|צמתים בפלטפורמה
Where to place a sensor|היכן למקם חיישן
A rigid platform rests on springs at its left end and center. Can one point stay still while the platform rocks?|פלטפורמה קשיחה נשענת על קפיצים בקצה השמאלי ובמרכז. האם נקודה אחת יכולה להישאר במנוחה בזמן שהתנועה נמשכת?
Move the sensor along the platform until the reading vanishes. Switch modes and repeat.|הזיזו את החיישן לאורך הפלטפורמה עד שהקריאה מתאפסת. החליפו אופן וחזרו על הבדיקה.
Measure from static equilibrium|מודדים משיווי משקל סטטי
Let $s$ run from the left end A to B. Define $q=(y,z)$ with $z=L\theta$ positive when B rises. Then $w=y+(s/L-1/2)z$. Static reactions already balance gravity. The spring at A couples the coordinates through its stretch. A downward force gives $Q_y=-F$. Its moment is positive left of G, zero at G and negative right of G.|מודדים את $s$ מהקצה השמאלי A אל B. מגדירים $q=(y,z)$ עם $z=L\theta$ חיובי כשקצה B עולה. לכן $w=y+(s/L-1/2)z$. התגובות הסטטיות כבר מאזנות את הכבידה. הקפיץ בנקודה A מצמד בין הקואורדינטות דרך התארכותו. לכוח כלפי מטה מתקבל $Q_y=-F$. המומנט שלו חיובי משמאל למרכז המסה, אפס במרכז ושלילי מימינו.
\begin{aligned}2T&=m(\dot y^2+\dot z^2/12),\quad 2V=k(y-z/2)^2+4ky^2\\M&=m\,\mathrm{diag}(1,1/12),\quad K=k\begin{bmatrix}5&-1/2\\-1/2&1/4\end{bmatrix}\\Q&=-F(1,s_P/L-1/2)^T\end{aligned}
Find the zeros of each shape|מוצאים את האפסים של צורות האופנים
Set $b=m\omega^2/k$. Expanding the determinant gives $(5-b)(3-b)-3=0$. The shapes for $b=2,6$ are $(1,6)$ and $(1,-2)$. Substitute into $w$ to find nodes at $L/3$ and $L$. At each signed offset $d$ check the frequency by dividing rotational stiffness $k(L/2+d)^2+4kd^2$ by $J_G+md^2$.|מציבים $b=m\omega^2/k$. פיתוח הדטרמיננטה נותן $(5-b)(3-b)-3=0$. צורות האופנים עבור $b=2,6$ הן $(1,6)$ ו־$(1,-2)$. הצבה ב־$w$ נותנת צמתים ב־$L/3$ וב־$L$. לכל היסט מכוון $d$ בדקו את ריבוע התדר בחלוקת הקשיחות הסיבובית $k(L/2+d)^2+4kd^2$ ב־$J_G+md^2$.
\phi_1(s)=\frac{6s/L-2}{2\sqrt m},\quad \phi_2(s)=\frac{2-2s/L}{\sqrt{4m/3}}
Use orthogonality and release|משתמשים באורתוגונליות ובשחרור
In coordinates $(y,\theta)$ each rotating mode is proportional to $(-d_i,1)$. Mass orthogonality gives $md_1d_2+J_G=0$. Releasing B from height $\Delta$ while A starts at zero gives $q_0=(\Delta/2,\Delta)$ in scaled coordinates. Each unnormalized mode gets coefficient $\Delta/4$. B misses the second one.|בקואורדינטות $(y,\theta)$ כל אופן סיבובי פרופורציוני ל־$(-d_i,1)$. מאורתוגונליות לפי מסה מתקבל $md_1d_2+J_G=0$. שחרור B מגובה $\Delta$ כאשר A מתחיל באפס נותן $q_0=(\Delta/2,\Delta)$ בקואורדינטות המנורמלות לאורך. מקדם כל אופן לפני נרמול הוא $\Delta/4$. ב־B האופן השני אינו נראה.
w_A=\tfrac\Delta2(\cos\omega_2 t-\cos\omega_1 t),\quad w_B=\Delta\cos\omega_1 t
Separate a node from cancellation|מבחינים בין צומת לביטול
Swap sensor and force in the modal sum to see reciprocity. Placing the motor at $L/3$ removes mode one and B is already a node of mode two. Then $W_A=-2F_0/(6k-m\omega^2)$ off resonance. At A both modes contribute, with weights $-1$ and $-3$ divided by $m$. Their sum vanishes at $\omega^2=3k/m$, the pinned-A value $4k(L/2)^2/(mL^2/3)$. B has only the first pole and no finite zero.|החלפת החיישן והכוח בסכום ממחישה הדדיות. מנוע ב־$L/3$ אינו מעורר את האופן הראשון ו־B כבר צומת של השני. אז $W_A=-2F_0/(6k-m\omega^2)$ מחוץ לתהודה. ב־A שני האופנים תורמים במשקלים $-1$ ו־$-3$ חלקי $m$. הסכום מתאפס ב־$\omega^2=3k/m$, כמו בריתום בציר ב־A לפי $4k(L/2)^2/(mL^2/3)$. ב־B יש רק קוטב ראשון ואין אפס סופי.
H_{SP}=-\sum_{j=1}^2\frac{\phi_j(S)\phi_j(P)}{\omega_j^2-\omega^2}
How can a mode disappear from a measurement?|כיצד אופן יכול להיעלם מהמדידה?
Picture two gates. A force at a node cannot excite the mode and a sensor at a node cannot see it. Either zero removes the product $\phi_j(S)\phi_j(P)$.|חשבו על שתי תחנות. כוח בצומת אינו מעורר את האופן וחיישן בצומת אינו מזהה אותו. כל אחד מהאפסים מאפס את המכפלה $\phi_j(S)\phi_j(P)$.`,
].map(s=>s.split('\n').map(line=>line.split('|')));
