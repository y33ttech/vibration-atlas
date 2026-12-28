// Each skill includes a memory cue, model example, plausible mistake, explanation and independent exercise.
const pairs=s=>s.trim().split(/\r?\n/).map(line=>line.split('|'));
const skills=String.raw`Choose coordinates|בחירת קואורדינטות
Freeze one motion. Count what can still move independently.|קבעו תנועה אחת. ספרו מה עדיין יכול לנוע באופן עצמאי.
Lock the pulley. The spring still lets the mass move, so we need $x$ as well as $\theta$.|נעלו את הגלגלת. הקפיץ עדיין מאפשר תנועה ולכן דרוש $x$ נוסף על $\theta$.
No slip means the hanging mass must follow the pulley rim.|ללא החלקה המסה חייבת לעקוב אחרי שפת הגלגלת.
The cable fixes only the upper end. A deformable spring separates that end from the mass.|הכבל קובע רק את הקצה העליון. קפיץ גמיש מפריד בינו לבין המסה.
A sliding pendulum is pinned at its top. Count freedoms before and after the mass is clamped.|מטוטלת עם מסה מחליקה מחוברת לציר עליון. ספרו דרגות חופש לפני ואחרי קיבוע המסה.
Two, then one. Clamping removes radial travel.|שתיים ואז אחת. הקיבוע מבטל את ההחלקה.

Spring stretch|התארכות קפיץ
Project both endpoint motions onto one axis. Subtract them in a consistent order.|הקרינו את תנועות שני הקצוות על ציר אחד וחסרו בסדר קבוע.
A spring spans two moving supports. They move 8 and 3 mm in the same direction. Its extension is 5 mm when the first is the leading end.|שני קצות קפיץ זזים באותו כיוון. הקצה הקדמי נע 8 מ״מ והאחורי 3 מ״מ. ההתארכות היא 5 מ״מ.
For base excitation the stretch is always the absolute mass displacement $x$.|בעירור בסיס ההתארכות תמיד שווה להעתק המוחלט $x$.
A base motion $y$ changes the separation to $x-y$. Equal travel gives zero change.|תנועת בסיס $y$ משנה את המרחק ל־$x-y$. בתנועה זהה אין שינוי.
The leading end moves +2 cm, the other −3 cm. Find the extension.|הקצה הקדמי נע 2 ס״מ והאחורי מינוס 3 ס״מ. חשבו התארכות.
$2-(-3)=5$ cm.|$2-(-3)=5$ ס״מ.

Build energies|בניית אנרגיות
Write position, differentiate, square speed. Add an energy term for each physical element.|כתבו מקום, גזרו והעלו מהירות בריבוע. הוסיפו אנרגיה לכל רכיב.
For $x=r\sin\theta,y=-r\cos\theta$, squaring both derivatives cancels mixed terms and gives $2T=m(\dot r^2+r^2\dot\theta^2)$.|עבור $x=r\sin\theta,y=-r\cos\theta$ סכום ריבועי הנגזרות מבטל איברים מעורבים ונותן $2T=m(\dot r^2+r^2\dot\theta^2)$.
A sliding point mass has only the kinetic term $m\dot r^2/2$.|למסה נקודתית מחליקה יש רק אנרגיה קינטית $m\dot r^2/2$.
Rotation adds perpendicular speed $r\dot\theta$. Holding $r$ fixed still permits motion.|סיבוב מוסיף מהירות ניצבת $r\dot\theta$. גם ברדיוס קבוע תיתכן תנועה.
Find $T$ for 2 kg, radial speed 3 m/s, tangential speed 4 m/s.|מצאו אנרגיה למסה 2 ק״ג במהירות רדיאלית 3 ומשיקית 4 במטרים לשנייה.
$T=25$ J.|$T=25$ ג׳ול.

Generalized forces|כוחות מוכללים
Nudge one coordinate. The work per unit nudge gives its generalized force.|שנו קואורדינטה אחת מעט. העבודה ליחידת שינוי נותנת את הכוח המוכלל.
If $u=x+a\sin\theta$, then $F\delta u=F\delta x+Fa\cos\theta\,\delta\theta$.|אם $u=x+a\sin\theta$ אז $F\delta u=F\delta x+Fa\cos\theta\,\delta\theta$.
Any force applied to the rotating bar gives generalized torque $Fa$ at every angle.|כל כוח על המוט המסתובב יוצר מומנט מוכלל $Fa$ בכל זווית.
For the horizontal force the perpendicular lever is $a\cos\theta$.|עבור הכוח האופקי הזרוע הניצבת היא $a\cos\theta$.
An upward 6 N force acts 0.3 m left of G. Positive rotation lifts the right end. Find torque.|כוח של 6 ניוטון כלפי מעלה פועל 0.3 מטר משמאל למרכז. סיבוב חיובי מרים את צד ימין. מצאו מומנט.
$-1.8$ N m.|$-1.8$ ניוטון מטר.

Equations of motion|משוואות תנועה
For each coordinate balance the momentum derivative, energy gradients and applied work.|לכל קואורדינטה אזנו את נגזרת התנע, נגזרות האנרגיה והעבודה החיצונית.
For $T=m\dot x^2/2,V=kx^2/2$, the momentum is $m\dot x$ and the gradient is $kx$, giving $m\ddot x+kx=Q_x$.|עבור $T=m\dot x^2/2,V=kx^2/2$ התנע הוא $m\dot x$ ונגזרת הפוטנציאל $kx$, לכן $m\ddot x+kx=Q_x$.
Include the same spring in $V$ and again as $-kx$ in $Q_x$.|כוללים אותו קפיץ בפוטנציאל ושוב ככוח $-kx$ באגף ימין.
That doubles the restoring force. Count each force once.|זה מכפיל את הכוח המחזיר. ספרו כל כוח פעם אחת.
Add a damper to ground and a time-dependent push. Write the equation.|הוסיפו מרסן לקרקע ודחיפה משתנה בזמן. רשמו משוואה.
$m\ddot x+c\dot x+kx=F(t)$.|$m\ddot x+c\dot x+kx=F(t)$.

Equilibrium and stability|שיווי משקל ויציבות
Find zero slope first. Then test curvature. If it vanishes, inspect higher orders.|תחילה מצאו שיפוע אפס. בדקו עקמומיות. אם היא מתאפסת בדקו סדרים גבוהים.
For $V=(x-2)^2$, $V'=2(x-2)$ vanishes at 2. Positive $V''=2$ gives a stable conservative minimum.|עבור $V=(x-2)^2$ הנגזרת מתאפסת בשתיים. עקמומיות חיובית נותנת מינימום משמר יציב.
Positive curvature alone proves the chosen point is a stable equilibrium.|עקמומיות חיובית לבדה מוכיחה שהנקודה היא שיווי משקל יציב.
A slope can be nonzero even on a convex curve. Check balance first.|גם לעקומה קמורה יכול להיות שיפוע שאינו אפס. בדקו איזון תחילה.
Classify zero for $V=x^4$.|סווגו את האפס עבור $V=x^4$.
Strict minimum despite zero quadratic stiffness.|מינימום ממש למרות קשיחות ריבועית אפס.

Linearization|לינאריזציה
Name the reference state. Substitute a small deviation and count total powers.|זהו את מצב הייחוס. הציבו הפרעה קטנה וספרו דרגה כוללת.
For $f=x^2-4$ near $x_e=2$, write $x=2+z$. Then $f=4z+z^2\simeq4z$.|עבור $f=x^2-4$ ליד $x_e=2$ הציבו $x=2+z$. אז $f=4z+z^2\simeq4z$.
A term $\theta^2\theta'$ belongs in a first-order model because it has just one time derivative.|האיבר $\theta^2\theta'$ שייך למודל מסדר ראשון כי יש בו רק נגזרת אחת בזמן.
Both angle and rate are small. Their product here has degree three.|גם הזווית וגם המהירות קטנות. למכפלה דרגה שלוש.
Linearize $x^2-4$ at $-2$.|בצעו לינאריזציה ל־$x^2-4$ סביב מינוס שתיים.
$x=-2+z$ gives $-4z$.|$x=-2+z$ נותן $-4z$.

Gain and phase|הגבר ומופע
Use $i\omega$ for each time derivative. Divide complex amplitudes before taking the magnitude.|החליפו כל גזירה בכפל ב־$i\omega$. חלקו משרעות מרוכבות לפני ערך מוחלט.
For $H=1/(1+i)$, magnitude is $1/\sqrt2$ and phase is $-\pi/4$.|עבור $H=1/(1+i)$ הגודל הוא $1/\sqrt2$ והמופע $-\pi/4$.
Increasing viscous damping always improves base isolation.|הגדלת ריסון צמיג משפרת תמיד בידוד בסיס.
Above $\sqrt2$ the damper transmits additional motion and raises the gain.|מעל $\sqrt2$ המרסן מעביר יותר תנועה ומעלה את ההגבר.
Find gain and phase of $H=2i$.|מצאו הגבר ומופע של $H=2i$.
Gain 2, phase $+\pi/2$.|הגבר 2 ומופע $+\pi/2$.

Natural modes|אופנים טבעיים
Choose a shape whose components keep fixed ratios and solve $(K-\omega^2M)v=0$.|חפשו צורה ביחסי רכיבים קבועים ופתרו $(K-\omega^2M)v=0$.
For a free cart, $K(1,0,0)^T=0$ identifies rigid translation at zero frequency.|בעגלה חופשית $K(1,0,0)^T=0$ מזהה הזזה קשיחה בתדר אפס.
A singular stiffness matrix always signals an algebra error.|מטריצת קשיחות סינגולרית תמיד מצביעה על טעות אלגברית.
A free translation stores no energy and gives a physically meaningful zero mode.|הזזה חופשית אינה אוגרת אנרגיה ויוצרת אופן אפס פיזיקלי.
Find a node for $w=3s/L-2$.|מצאו צומת עבור $w=3s/L-2$.
$s=2L/3$.|$s=2L/3$.

Modal superposition|סופרפוזיציה מודאלית
Split the initial state into mode shapes. Evolve each coefficient, then add the responses.|פרקו את מצב ההתחלה לאופנים. קדמו כל מקדם וחברו תגובות.
$(1,0)=\tfrac12(1,1)+\tfrac12(1,-1)$. One-sided release excites both symmetries.|$(1,0)=\tfrac12(1,1)+\tfrac12(1,-1)$. שחרור צד אחד מעורר שתי סימטריות.
A sensor sees every excited mode at every location.|חיישן רואה כל אופן מעורר בכל מיקום.
A sensor at a mode’s node has zero response to that mode.|חיישן בצומת האופן אינו מגיב לאופן הזה.
Split $(3,1)$ into the same two shapes.|פרקו את $(3,1)$ באותן שתי צורות.
$2(1,1)+(1,-1)$.|$2(1,1)+(1,-1)$.

Energy and periodic coefficients|אנרגיה ומקדמים מחזוריים
Compare energy or state at the same phase one cycle apart. Restore any removed decay.|השוו אנרגיה או מצב באותו מופע בהפרש מחזור. החזירו כל דעיכה שהוסרה.
For $u=e^{-\lambda\tau/2}v$, one $2\pi$ period multiplies the transformed growth factor by $e^{-\pi\lambda}$.|עבור $u=e^{-\lambda\tau/2}v$ מחזור באורך $2\pi$ מכפיל את גורם הגידול המותמר ב־$e^{-\pi\lambda}$.
Growth of the transformed variable always means physical instability.|גידול המשתנה המותמר מעיד תמיד על אי־יציבות פיזיקלית.
The removed envelope may decay faster than the transformed growth.|המעטפת שהוסרה עשויה לדעוך מהר יותר מהגידול המותמר.
A transformed multiplier is 1.1 and the envelope factor is 0.8. Does this component grow?|מכפיל מותמר הוא 1.1 ומקדם המעטפת 0.8. האם הרכיב גדל?
No. Its magnitude factor is 0.88.|לא. גורם הגודל הוא 0.88.`.split(/\r?\n\r?\n/).map(pairs);
const givens=pairs(String.raw`Uniform bar of length $2L$ and mass $m$. Horizontal springs $k_1,k_2$ attach at $+b,-b$ from G. A rightward force $F$ acts at $+a$. Take clockwise rotation positive. Use exact geometry until task 7.|מוט אחיד באורך $2L$ ומסה $m$. קפיצים אופקיים $k_1,k_2$ מחוברים בגבהים $+b,-b$ ביחס למרכז. כוח ימינה $F$ פועל בגובה $+a$. סיבוב חיובי עם השעון. שמרו גאומטריה מדויקת עד סעיף 7.
Fixed pulley with inertia $I$, radius $r$, clockwise moment $M(t)$ and no slip. The left spring $k_1$ is grounded. The right spring $k_2$ supports mass $m$ with ground damper $c$. Measure down from static equilibrium.|גלגלת בציר קבוע, התמד $I$, רדיוס $r$, מומנט $M(t)$ עם השעון וללא החלקה. קפיץ שמאלי $k_1$ לקרקע. קפיץ ימני $k_2$ מחזיק מסה $m$ עם מרסן $c$ לקרקע. מדדו מטה משיווי משקל סטטי.
Measure $x$ downhill from the foot of the perpendicular of length $a$. Use SI values $m=a=1$, $g=9.81$, $k=4$, $\theta=30^\circ$, $c_1=0.1$, $c_3=0.001$, $\ell_0=0.2$ unless changed. The along-guide force is $c_1\dot x-c_3\dot x^3$.|מדדו במורד מהיטל העוגן על התיל במרחק ניצב $a$. ביחידות תקניות $m=a=1$, $g=9.81$, $k=4$, $\theta=30^\circ$, $c_1=0.1$, $c_3=0.001$, $\ell_0=0.2$ אלא אם שונה. הכוח לאורך התיל הוא $c_1\dot x-c_3\dot x^3$.
Mass $m$ sits above a spring $k$ and damper $c$ in parallel. Both connect to the base $y=Y\cos\omega t$. The mass displacement $x$ is absolute. Use $r=\omega/\omega_n$ and damping ratio $\zeta$.|מסה $m$ מחוברת לקפיץ $k$ ומרסן $c$ במקביל על בסיס נע $y=Y\cos\omega t$. העתק המסה $x$ מוחלט. השתמשו ביחס $r=\omega/\omega_n$ וביחס ריסון $\zeta$.
Uniform rod of length $R$, mass $m$ and central inertia $J$. A spring $k$ at the lower pivot resists tilt from upright. A viscous damper connects the tip to a point $a>0$ above its upright position. Use $B=mgR/2$, $I=J+mR^2/4$. No drive or damping in tasks 1–4.|מוט אחיד באורך $R$, מסה $m$ והתמד מרכזי $J$. קפיץ פיתול $k$ בציר התחתון מתנגד להטיה מהאנך. מרסן מחובר לנקודה בגובה $a>0$ מעל הקצה הזקוף. נסמן $B=mgR/2$, $I=J+mR^2/4$. בסעיפים 1–4 אין ריסון או עירור.
A mass $m$ moves vertically with damper $c$. Two identical springs $k,\ell_0$ reach bases at $\pm(X_0+Af)$ with $X_0>\ell_0$, $A,\lvert y\rvert\ll X_0$. The square wave $f$ switches from +1 to −1 after $\pi$ in $\tau=\omega t$ and repeats every $2\pi$. The sheet defines $\delta=\omega_n^2/\omega^2$ and $\varepsilon=\delta\ell_0 A/X_0^2$.|מסה $m$ נעה אנכית עם מרסן $c$. קפיצים זהים $k,\ell_0$ מגיעים לבסיסים ב־$\pm(X_0+Af)$ עם $X_0>\ell_0$ ו־$A,\lvert y\rvert\ll X_0$. הגל עובר מאחת למינוס אחת אחרי $\pi$ בזמן $\tau=\omega t$ וחוזר כל $2\pi$. בדף מוגדרים $\delta=\omega_n^2/\omega^2$ ו־$\varepsilon=\delta\ell_0 A/X_0^2$.
A body $M$ moves vertically. The two wing angles are positive when the tips rise. Massless wings of length $\ell$ carry tip masses $m_i$ and torsion springs $K_i$. Ignore weight. From task 4 use equal masses $m$, equal stiffnesses $K$ and equal angles.|גוף $M$ נע אנכית. זוויות חיוביות כאשר הקצוות עולים. כנפיים חסרות מסה באורך $\ell$ נושאות מסות קצה $m_i$ וקפיצי פיתול $K_i$. הזניחו משקל. מסעיף 4 המסות, הקשיחויות והזוויות שוות.
A point mass $m$ slides freely on a uniform top-pinned rod of mass $M$ and length $\ell$. Measure $r$ from the pin and $\theta$ from downward vertical. The figure shows a stop at the lower end, $r=\ell$.|מסה $m$ מחליקה ללא חיכוך על מוט אחיד במסה $M$ ואורך $\ell$ התלוי מציר עליון. מדדו $r$ מהציר ואת הזווית מהאנך מטה. באיור מופיע מעצור בקצה התחתון, $r=\ell$.
A frictionless cart $2m$ carries two identical pendulums of length $\ell$ with massless rods and bobs $m$. Positive angles move the bobs right. For small motion use $q=(x,\ell\theta_1,\ell\theta_2)^T$.|עגלה חופשית במסה $2m$ נושאת שתי מטוטלות זהות באורך $\ell$ עם מוטות חסרי מסה ומשקולות $m$. זוויות חיוביות מסיטות ימינה. בתנועה קטנה השתמשו ב־$q=(x,\ell\theta_1,\ell\theta_2)^T$.
Uniform platform AB of mass $m$, length $L$ and inertia $mL^2/12$. Springs $k$ at A and $4k$ at G. Measure $s$ from A, upward displacement from static equilibrium. Force $F(t)$ acts downward at P, as drawn in the figure, with $F=F_0\cos\omega_f t$ when harmonic. Sensor at S, no damping.|פלטפורמה אחידה במסה $m$, אורך $L$ והתמד $mL^2/12$. קפיצים בקשיחויות $k$ בקצה השמאלי ו־$4k$ במרכז. מדדו $s$ מהקצה השמאלי והעתק מעלה משיווי משקל סטטי. כוח $F(t)$ פועל כלפי מטה בנקודה P, כמו באיור, ובעירור הרמוני $F=F_0\cos\omega_f t$. חיישן בנקודה S, ללא ריסון.`);
const guesses=String.raw`At zero center shift, which spring shortens in a clockwise tilt?|כשהמרכז קבוע איזה קפיץ מתקצר בהטיה עם השעון?
Lower|התחתון
Upper|העליון
The upper point moves right and stretches its spring. The lower point moves left.|הנקודה העליונה נעה ימינה ומותחת את הקפיץ. התחתונה נעה שמאלה.

If both ends descend equally, how much extra stretch appears on the right?|אם שני הקצוות יורדים יחד מהי תוספת ההתארכות מימין?
Zero|אפס
Twice the travel|פי שניים מההעתק
Subtract the two endpoint displacements. Watch the second reading.|חסרו את העתקי שני הקצוות. עקבו אחרי הקריאה השנייה.

At free length 5 m, how many valleys will appear?|באורך רפוי 5 מטר כמה עמקים יופיעו?
Two|שניים
One|אחד
Try 5 m. A hill separates the two stable points.|נסו 5 מטר. גבעה מפרידה בין שתי הנקודות היציבות.

At $r=3$, what does increasing damping do to mass amplitude?|ב־$r=3$ מה עושה הגדלת הריסון למשרעת המסה?
Increases it|מגדילה
Decreases it|מקטינה
The damper transmits more motion above the crossover. Compare at resonance.|המרסן מעביר יותר תנועה מעל נקודת המעבר. השוו לתהודה.

Double a small swing. How does leading equivalent damping change?|מכפילים משרעת קטנה. כיצד משתנה הריסון השקול המוביל?
Fourfold|פי ארבעה
Twofold|פי שניים
The tip moves across the damper at zero tilt. Look for the squared projection in task 8.|באפס הטיה הקצה נע בניצב למרסן. חפשו את ריבוע ההיטל בסעיף 8.

At the default settings, will a small disturbance grow?|בנתוני הפתיחה האם הפרעה קטנה תגדל?
Yes|כן
No|לא
Compare the trace magnitude to the threshold. Try changing δ to 2.|השוו את גודל העקבה לסף. נסו לשנות את דלתא לשתיים.

Both tips rise relative to the body. Where does the body move in this mode?|שני הקצוות עולים ביחס לגוף. לאן נע הגוף באופן הזה?
Down|מטה
Up|מעלה
The center of mass stays fixed. Switch to opposite motion to compare.|מרכז המסה קבוע. עברו לתנועה מנוגדת להשוואה.

Can the free slider rest halfway down the hanging rod?|האם מסה חופשית יכולה לנוח באמצע המוט התלוי?
No|לא
Yes|כן
Gravity acts along the rod. The model holds the mass at the selected radius.|הכבידה פועלת לאורך המוט. במודל המסה מוחזקת ברדיוס הנבחר.

Which swing keeps the cart still?|איזו תנודה משאירה את העגלה במקום?
Opposite|מנוגדת
Together|משותפת
Equal opposite bob momenta cancel. Compare both patterns.|תנעי משקולות שווים ומנוגדים מתבטלים. השוו בין התבניות.

Which mode is invisible to a sensor at B?|איזה אופן נסתר מחיישן בקצה B?
Mode 2|אופן 2
Mode 1|אופן 1
Move the sensor to the right endpoint. A node has zero local displacement.|העבירו את החיישן לקצה הימני. בצומת ההעתק המקומי אפס.`.split(/\r?\n\r?\n/).map(pairs);
