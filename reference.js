// Reference page: step map, terms, notation, reused letters and formulas. Every row is EN|HE and links to task ids.
const rows=s=>s.trim().split(/\r?\n/).map(l=>l.split('|'));
// Ask in this order. The first "yes" names the method. Numbers point into goals below.
const forks=rows(String.raw`Are the equations of motion still missing?|עדיין אין משוואות תנועה?|1 2
Are you asked to identify coupling?|התבקשתם לזהות צימוד?|6
Are you asked to make the equation dimensionless?|התבקשתם לנרמל את המשוואה?|12
Does the stiffness switch periodically between two values?|הקשיחות מתחלפת באופן מחזורי בין שני ערכים?|15
Is the question about a rest point?|השאלה עוסקת בנקודת מנוחה?|3 4
Does the question link frequency or damping to amplitude?|השאלה קושרת תדר או ריסון למשרעת?|13 14
Is the motion small while the equations are nonlinear?|התנועה קטנה אבל המשוואות לא לינאריות?|5
Is there a harmonic force or a moving base?|יש כוח הרמוני או בסיס נע?|10 11
Is the system released or struck?|המערכת משוחררת ממצב נתון או מקבלת מכה?|9
Are you looking for natural frequencies or mode shapes?|מחפשים תדירויות טבעיות או צורות אופנים?|7 8`);
// Block: title EN|HE|skill|tasks, then steps, then the common trap on the last line.
const goals=String.raw`Derive equations with Lagrange|גזירת משוואות בשיטת לגרנז׳|5|1.1.6 1.2.6 1.3.6 2.2.1 3.1.3 3.2.2 3.3.1 3.4.2
Count independent motions and choose one coordinate for each.|ספרו תנועות בלתי תלויות ובחרו קואורדינטה לכל אחת.
Write positions, then velocities. Write the stretch of every spring.|כתבו מיקומים ואז מהירויות. כתבו את ההתארכות של כל קפיץ.
Build $T$ and $V$.|בנו את $T$ ואת $V$.
Find $Q_q$ from the virtual work of dampers and external loads.|מצאו את $Q_q$ מהעבודה הווירטואלית של מרסנים ועומסים חיצוניים.
Apply $\frac{d}{dt}T_{\dot q}-T_q+V_q=Q_q$ once per coordinate.|הפעילו $\frac{d}{dt}T_{\dot q}-T_q+V_q=Q_q$ פעם אחת לכל קואורדינטה.
Check units, signs and one limiting case.|בדקו יחידות, סימנים ומקרה גבולי אחד.
A spring or weight already in $V$ must not appear again in $Q_q$.|קפיץ או משקל שכבר נכללו ב־$V$ לא יופיעו שוב ב־$Q_q$.

Derive equations with Newton|גזירת משוואות בשיטת ניוטון|5|1.1.1 2.1.1
Draw the free body in a displaced position and mark positive directions.|שרטטו גוף חופשי במצב מוסט וסמנו כיוונים חיוביים.
Write each force from its own stretch or relative velocity.|כתבו כל כוח לפי ההתארכות או המהירות היחסית שלו.
Sum forces for the center of mass.|סכמו כוחות עבור מרכז המסה.
Sum moments about the center of mass or a fixed pivot.|סכמו מומנטים סביב מרכז המסה או סביב ציר קבוע.
Inertia uses absolute acceleration, even when the spring uses relative motion.|בהתמד משתמשים בתאוצה מוחלטת גם כשהקפיץ תלוי בתנועה יחסית.

Find equilibrium points|מציאת נקודות שיווי משקל|6|1.3.7 1.3.10 2.2.3 3.2.5
Set every velocity and acceleration to zero in every equation.|אפסו את כל המהירויות והתאוצות בכל המשוואות.
For a free conservative coordinate, solve $V'=0$. Test zero before dividing by the coordinate.|בקואורדינטה חופשית במערכת משמרת פתרו $V'=0$. בדקו את האפס לפני חלוקה בקואורדינטה.
Count the roots from the slope or a sketch, then bracket each sign change.|ספרו שורשים לפי השיפוע או סקיצה ותחמו כל שינוי סימן.
Refine numerically and substitute back.|חדדו נומרית והציבו חזרה.
If the equations contradict each other there is no rest point. Look for a stop or constraint.|אם המשוואות סותרות זו את זו אין נקודת מנוחה. חפשו מעצור או אילוץ.

Decide stability|קביעת יציבות|6|1.3.8 1.3.10 2.2.2 2.2.4
Confirm that the point satisfies $V'=0$.|ודאו שהנקודה מקיימת $V'=0$.
Evaluate $V''$. Positive is a stable minimum, negative is unstable.|חשבו $V''$. חיובי הוא מינימום יציב, שלילי אינו יציב.
If $V''=0$, inspect the next nonzero derivative.|אם $V''=0$ בדקו את הנגזרת הבאה שאינה אפס.
Then check velocity forces. A term that adds energy can destabilize a minimum.|בדקו גם כוחות תלויי מהירות. איבר שמוסיף אנרגיה יכול לערער מינימום.
$V''>0$ at a point with $V'\ne0$ says nothing about equilibrium.|כאשר $V'\ne0$, הסימן $V''>0$ אינו מעיד על שיווי משקל.

Linearize|לינאריזציה|7|1.1.7 1.3.9 2.2.7 2.3.1 3.1.5 3.2.6 3.3.3
Name the reference state $x_e$, usually an equilibrium.|זהו את מצב הייחוס $x_e$, בדרך כלל שיווי משקל.
Substitute $x=x_e+z$.|הציבו $x=x_e+z$.
Expand and keep terms of total degree one in $z,\dot z$.|פתחו ושמרו איברים מדרגה כוללת אחת ב־$z,\dot z$.
Confirm that the constant terms cancel.|ודאו שהאיברים הקבועים מתבטלים.
Collect the coefficients into $\mathbf M$ and $\mathbf K$.|אספו את המקדמים למטריצות $\mathbf M$ ו־$\mathbf K$.
$\theta^2\dot\theta$ has degree three. It is not a linear damping term.|הדרגה של $\theta^2\dot\theta$ היא שלוש. זה אינו איבר ריסון לינארי.

Identify coupling|זיהוי צימוד|5|1.1.8 3.2.3 3.4.2
Write the linear equations in matrix form.|כתבו את המשוואות הלינאריות בצורה מטריצית.
Off-diagonal terms in $\mathbf K$ mean elastic coupling.|איברים מחוץ לאלכסון ב־$\mathbf K$ מציינים צימוד אלסטי.
Off-diagonal terms in $\mathbf M$ mean inertial coupling.|איברים מחוץ לאלכסון ב־$\mathbf M$ מציינים צימוד אינרציאלי.
Set the cross terms to zero to find the decoupling condition.|אפסו את איברי הצימוד לקבלת תנאי ההפרדה.
Coupling depends on the coordinates. Another choice can move it from $\mathbf K$ to $\mathbf M$.|הצימוד תלוי בקואורדינטות. בחירה אחרת יכולה להעבירו מ־$\mathbf K$ ל־$\mathbf M$.

Find natural frequencies and modes|תדירויות טבעיות וצורות אופנים|9|3.1.7 3.3.4 3.4.3
Write $(\mathbf K-\omega^2\mathbf M)v=0$.|כתבו $(\mathbf K-\omega^2\mathbf M)v=0$.
Use symmetry first. Try equal and opposite motions.|נצלו סימטריה תחילה. נסו תנועות שוות ותנועות מנוגדות.
Otherwise solve $\det(\mathbf K-\omega^2\mathbf M)=0$.|אחרת פתרו $\det(\mathbf K-\omega^2\mathbf M)=0$.
Substitute each $\omega^2$ and solve the independent rows for the shape ratios.|הציבו כל $\omega^2$ ופתרו את השורות הבלתי תלויות לקבלת יחסי הרכיבים.
Find the nodes and explain each shape physically.|מצאו צמתים והסבירו כל צורה פיזיקלית.
A zero frequency is real. It is a rigid motion that stores no energy.|תדר אפס הוא תוצאה תקינה. זו תנועה קשיחה שאינה אוגרת אנרגיה.

Normalize modes and check orthogonality|נרמול אופנים ובדיקת אורתוגונליות|9|3.3.5 3.4.4 3.4.5
Compute the modal mass $m_r=v_r^T\mathbf Mv_r$.|חשבו מסה מודאלית $m_r=v_r^T\mathbf Mv_r$.
Divide the shape by $\sqrt{m_r}$.|חלקו את הצורה ב־$\sqrt{m_r}$.
Check that $\Phi^T\mathbf M\Phi$ is the identity.|בדקו ש־$\Phi^T\mathbf M\Phi$ היא מטריצת היחידה.
Check that $\Phi^T\mathbf K\Phi$ is diagonal with entries $\omega_r^2$.|בדקו ש־$\Phi^T\mathbf K\Phi$ אלכסונית עם איברים $\omega_r^2$.
Orthogonality needs $\mathbf M$ or $\mathbf K$ in the middle. A plain dot product is usually not zero.|באורתוגונליות מופיעה $\mathbf M$ או $\mathbf K$ באמצע. מכפלה סקלרית רגילה בדרך כלל אינה אפס.

Release or impulse response|תגובה לשחרור או למכה|10|3.3.6 3.3.7 3.4.6
For an impulse, first find the velocities just after it from $\mathbf M\Delta\dot q=\hat Q$.|במכה מצאו תחילה את המהירויות מיד אחריה מתוך $\mathbf M\Delta\dot q=\hat Q$.
Split the initial state into mode shapes.|פרקו את מצב ההתחלה לצורות האופנים.
Evolve each part. Displacement gives $\cos\omega_rt$ and velocity gives $\sin(\omega_rt)/\omega_r$.|קדמו כל רכיב. העתק נותן $\cos\omega_rt$ ומהירות נותנת $\sin(\omega_rt)/\omega_r$.
Add the parts and check $t=0$ and the conserved quantities.|חברו את הרכיבים ובדקו $t=0$ וגדלים נשמרים.
For a zero-frequency mode the sine part becomes uniform drift $t$.|באופן בתדר אפס איבר הסינוס הופך לסחיפה אחידה $t$.

Harmonic response, one coordinate|תגובה הרמונית, קואורדינטה אחת|8|2.1.2 2.1.3 2.1.4 2.1.6 2.1.8
Use complex amplitudes. Each derivative multiplies by $i\omega$.|השתמשו במשרעות מרוכבות. כל גזירה מכפילה ב־$i\omega$.
Solve for $H$, output over input.|פתרו עבור $H$, מוצא חלקי כניסה.
Divide by $k$ and write in $r$ and $\zeta$.|חלקו ב־$k$ ורשמו בעזרת $r$ ו־$\zeta$.
Take $\lvert H\rvert$ for gain and $\arg H$ for phase.|קחו $\lvert H\rvert$ להגבר ו־$\arg H$ למופע.
Check $r\to0$, $r=1$ and $r\to\infty$.|בדקו $r\to0$, $r=1$ ו־$r\to\infty$.
Use atan2 for the phase. A plain arctangent loses the quadrant above resonance.|השתמשו ב־atan2 למופע. ארקטנגנס רגיל מאבד את הרביע מעל התהודה.

Harmonic response, several coordinates|תגובה הרמונית, כמה קואורדינטות|10|3.3.8 3.3.9 3.4.7 3.4.8
Substitute harmonic amplitudes and solve the rows, or use the modal sum.|הציבו משרעות הרמוניות ופתרו את השורות, או השתמשו בסכום המודאלי.
Cancel common factors first. In an undamped system the remaining positive-frequency poles give resonances in this response.|צמצמו תחילה גורמים משותפים. במערכת ללא ריסון הקטבים שנותרו בתדרים חיוביים נותנים את התהודות בתגובה זו.
Zeros of the numerator are antiresonances, where that point stays still.|אפסי המונה הם אנטי־תהודות, שבהן אותה נקודה עומדת.
A force or sensor at a node removes that mode.|כוח או חיישן בצומת מבטלים את אותו אופן.
Check the force direction against positive displacement. In 3.4 the drawn force points down and $w$ is up.|השוו את כיוון הכוח לכיוון ההעתק החיובי. ב־3.4 הכוח באיור פועל מטה ו־$w$ חיובי מעלה.

Make an equation dimensionless|נרמול משוואה|7|2.1.3 2.2.6 2.3.2
Choose a time scale and set $\tau=\omega_0t$.|בחרו סולם זמן והגדירו $\tau=\omega_0t$.
Replace $\frac{d}{dt}$ by $\omega_0\frac{d}{d\tau}$, twice for acceleration.|החליפו $\frac{d}{dt}$ ב־$\omega_0\frac{d}{d\tau}$, ופעמיים בתאוצה.
Divide until the leading coefficient is one.|חלקו עד שהמקדם המוביל הוא אחת.
Name each remaining group and check that it has no units.|תנו שם לכל קבוצה שנותרה ובדקו שאין לה יחידות.
Compare with the sheet’s definitions. In 2.3 the printed $\varepsilon$ differs from the coefficient $h$.|השוו להגדרות בדף. ב־2.3 הגודל המודפס $\varepsilon$ שונה מהמקדם $h$.

Find equivalent damping|ריסון שקול|11|2.2.8
Assume a steady swing $\theta=A\cos(\Omega\tau-\phi)$.|הניחו תנודה מתמידה $\theta=A\cos(\Omega\tau-\phi)$.
Integrate the power lost by the real damper over one cycle.|בצעו אינטגרציה להספק שהמרסן האמיתי מבזבז במחזור.
Equate it to the viscous loss $\pi\lambda_{\rm eq}\Omega A^2$.|השוו להפסד הצמיג $\pi\lambda_{\rm eq}\Omega A^2$.
Solve for $\lambda_{\rm eq}$. It may depend on $A$ and $\Omega$.|חלצו את $\lambda_{\rm eq}$. הוא עשוי להיות תלוי ב־$A$ וב־$\Omega$.
At strict first order the damping in 2.2 is zero. Say so before giving the correction.|בסדר ראשון ממש הריסון ב־2.2 הוא אפס. ציינו זאת לפני התיקון.

Find the backbone curve|עקומת תדר־משרעת|11|2.2.9
Expand the restoring force to its first two nonzero terms.|פתחו את הכוח המחזיר עד שני האיברים הראשונים שאינם אפס.
Insert $\theta=A\cos\Omega\tau$.|הציבו $\theta=A\cos\Omega\tau$.
Use the $\cos^3$ identity and keep only the fundamental.|השתמשו בזהות של $\cos^3$ ושמרו רק את ההרמוניה היסודית.
Read $\Omega^2(A)$. Rising means hardening, falling means softening.|קראו את $\Omega^2(A)$. עלייה היא התקשות וירידה היא התרככות.
In 2.2 gravity enters with a minus sign, so its cubic term hardens the system.|ב־2.2 הכבידה נכנסת בסימן מינוס ולכן האיבר המעוקב שלה מקשיח את המערכת.

Find parametric instability boundaries|גבולות אי־יציבות פרמטרית|11|2.3.3 2.3.4 2.3.5
Remove damping with $u=e^{-\lambda\tau/2}v$, which gives $\Lambda^2=\omega_0^2-\lambda^2/4$.|סלקו ריסון בעזרת $u=e^{-\lambda\tau/2}v$. מתקבל $\Lambda^2=\omega_0^2-\lambda^2/4$.
Solve each half period with constant stiffness.|פתרו כל חצי מחזור עם קשיחות קבועה.
Multiply the two matrices and take the trace $D$.|כפלו את שתי המטריצות וחשבו את העקבה $D$.
Growth needs $\lvert D\rvert>2\cosh(\pi\lambda)$.|לצמיחה דרוש $\lvert D\rvert>2\cosh(\pi\lambda)$.
Verify one point on each side by time integration.|אמתו נקודה אחת מכל צד באינטגרציה בזמן.
$\lvert D\rvert>2$ means only that $v$ grows. The physical $u$ may still decay.|התנאי $\lvert D\rvert>2$ אומר רק ש־$v$ גדל. ייתכן ש־$u$ הפיזיקלי עדיין דועך.`.split(/\r?\n\r?\n/).map(rows);
const terms=rows(String.raw`Degree of freedom|דרגת חופש|An independent motion. The count is the number of coordinates needed to fix the configuration.|תנועה בלתי תלויה. המספר הוא כמות הקואורדינטות הדרושה לקביעת המצב.|1.1.2 3.2.1
Generalized coordinate|קואורדינטה מוכללת|Any length or angle that describes the configuration, such as $x$ or $\theta$.|אורך או זווית שמתארים את מצב המערכת, כגון $x$ או $\theta$.|1.1.2 3.1.1
Constraint|אילוץ|A relation that removes a freedom, such as a cable without slip.|קשר שמבטל דרגת חופש, למשל כבל ללא החלקה.|1.2.1
Virtual work|עבודה וירטואלית|Work done in a tiny allowed displacement. Its coefficients are the generalized forces.|עבודה בהעתק זעיר מותר. מקדמיה הם הכוחות המוכללים.|1.1.5 1.2.5
Generalized force|כוח מוכלל|The work per unit change of one coordinate. It is a force for a length and a moment for an angle.|עבודה ליחידת שינוי בקואורדינטה. כוח עבור אורך ומומנט עבור זווית.|1.3.5 3.4.2
Lagrangian|לגרנז׳יאן|$\mathcal L=T-V$.|$\mathcal L=T-V$.|3.3.2
Cyclic coordinate|קואורדינטה ציקלית|A coordinate missing from $\mathcal L$. Without external load its momentum is conserved.|קואורדינטה שאינה מופיעה ב־$\mathcal L$. ללא עומס חיצוני התנע שלה נשמר.|3.1.3 3.3.2
Conservative force|כוח משמר|A force that comes from a potential $V$, such as gravity or a spring.|כוח הנגזר מפוטנציאל $V$, כמו כבידה או קפיץ.|1.3.4
Equilibrium point|נקודת שיווי משקל|A state where forces and moments balance, including contact reactions. For one free conservative coordinate, $V'=0$.|מצב שבו הכוחות והמומנטים מתאזנים, כולל תגובות המגע. עבור קואורדינטה חופשית אחת במערכת משמרת מתקיים $V'=0$.|1.3.7 2.2.3 3.2.5
Stability|יציבות|After a small disturbance the motion stays near the equilibrium.|אחרי הפרעה קטנה התנועה נשארת ליד שיווי המשקל.|1.3.8 2.2.4
Linearization|לינאריזציה|Replacing the equations by their first-order form near a reference state.|החלפת המשוואות בצורתן מסדר ראשון ליד מצב ייחוס.|1.3.9 3.3.3
Static equilibrium reference|ייחוס לשיווי משקל סטטי|Measuring from the loaded rest position, so constant weight cancels the static spring force.|מדידה ממצב המנוחה תחת עומס, כך שהמשקל מתבטל עם כוח הקפיץ הסטטי.|1.2.4 3.4.1
Elastic coupling|צימוד אלסטי|Coordinates linked through off-diagonal terms of $\mathbf K$.|קשר בין קואורדינטות דרך איברים מחוץ לאלכסון של $\mathbf K$.|1.1.8 3.4.2
Inertial coupling|צימוד אינרציאלי|Coordinates linked through off-diagonal terms of $\mathbf M$.|קשר בין קואורדינטות דרך איברים מחוץ לאלכסון של $\mathbf M$.|3.1.6 3.3.3
Eccentricity|אקסצנטריות|The distance of a force’s line of action from the center of mass.|מרחק קו הפעולה של הכוח ממרכז המסה.|1.1.9
Natural frequency|תדירות טבעית|The frequency at which the system vibrates freely.|התדר שבו המערכת מתנודדת באופן חופשי.|1.3.9 3.1.7
Damping ratio|יחס ריסון|Actual damping divided by critical damping, $\zeta=c/(2m\omega_n)$.|הריסון בפועל חלקי הריסון הקריטי, $\zeta=c/(2m\omega_n)$.|2.1.3
Steady state|מצב מתמיד|The part of the response that remains after transients decay.|חלק התגובה שנשאר לאחר דעיכת תופעות המעבר.|2.1.2
Resonance|תהודה|A large response when the drive matches a natural frequency that it can excite.|תגובה גדולה כשתדר העירור תואם תדר טבעי שהוא מסוגל לעורר.|2.1.4 3.3.9
Transmissibility|תמסורת|Mass amplitude divided by base amplitude, $T_d$.|משרעת המסה חלקי משרעת הבסיס, $T_d$.|2.1.3
Vibration isolation|בידוד רעידות|The range $T_d<1$, reached for $r>\sqrt2$.|התחום $T_d<1$, המתקבל עבור $r>\sqrt2$.|2.1.6
Phase|מופע|The angle by which the output leads or lags the input.|הזווית שבה המוצא מקדים את הכניסה או מפגר אחריה.|2.1.8
Equivalent damping|ריסון שקול|A constant viscous damping that removes the same energy per cycle.|ריסון צמיג קבוע שמבזבז אותה אנרגיה במחזור.|2.2.8
Backbone curve|עקומת תדר־משרעת|Free vibration frequency as a function of amplitude.|תדר התנודה החופשית כתלות במשרעת.|2.2.9
Hardening and softening|התקשות והתרככות|Frequency rises with amplitude, or falls with it.|התדר עולה עם המשרעת, או יורד איתה.|2.2.9
Parametric excitation|עירור פרמטרי|Energy enters through a changing coefficient, not through an added force.|אנרגיה נכנסת דרך מקדם משתנה ולא דרך כוח נוסף.|2.3.1
Strutt diagram|דיאגרמת סטראט|A map of stable and unstable regions in the $\delta,\varepsilon$ plane.|מפת תחומי יציבות ואי־יציבות במישור $\delta,\varepsilon$.|2.3.4
Floquet multiplier|מכפיל פלוקה|The growth factor over one period. Magnitude above one means instability.|גורם הגידול במחזור אחד. ערך מוחלט גדול מאחת מציין אי־יציבות.|2.3.3
Mode shape|צורת אופן|Fixed amplitude ratios while all points move at one frequency.|יחסי משרעות קבועים כשכל הנקודות נעות בתדר אחד.|3.1.7 3.4.3
Rigid-body mode|אופן גוף קשיח|A zero-frequency motion that stores no elastic or gravitational energy.|תנועה בתדר אפס שאינה אוגרת אנרגיה אלסטית או כבידתית.|3.1.7 3.3.4
Node|צומת|A point that does not move in a given mode.|נקודה שאינה זזה באופן מסוים.|3.4.3
Orthogonality|אורתוגונליות|$v_i^T\mathbf Mv_j=v_i^T\mathbf Kv_j=0$ for modes with different frequencies.|$v_i^T\mathbf Mv_j=v_i^T\mathbf Kv_j=0$ לאופנים בתדרים שונים.|3.3.5 3.4.4
Mass normalization|נרמול לפי מסה|Scaling a mode so that $\phi^T\mathbf M\phi=1$.|קביעת גודל האופן כך ש־$\phi^T\mathbf M\phi=1$.|3.3.5 3.4.5
Modal force|כוח מודאלי|The projection of the load on a mode. Zero means the mode is not excited.|היטל העומס על אופן. אפס פירושו שהאופן אינו מעורר.|3.3.7 3.4.7
Impulse|מתקף|The time integral of a short force. It changes velocity before position changes.|אינטגרל בזמן של כוח קצר. הוא משנה מהירות לפני שהמיקום משתנה.|3.3.7
Frequency response function|פונקציית תגובת תדר|Displacement amplitude at S per unit harmonic force at P.|משרעת ההעתק ב־S ליחידת כוח הרמוני ב־P.|3.4.7
Reciprocity|הדדיות|Swapping the force and the sensor leaves the response unchanged, $H_{SP}=H_{PS}$.|החלפה בין הכוח לחיישן אינה משנה את התגובה, $H_{SP}=H_{PS}$.|3.4.7
Collocated measurement|מדידה צמודה|Force and sensor at the same point.|הכוח והחיישן באותה נקודה.|3.4.8
Antiresonance|אנטי־תהודה|A frequency where the measured point stays still because modes cancel.|תדר שבו הנקודה הנמדדת עומדת כי האופנים מבטלים זה את זה.|3.3.9 3.4.8`);
const symbols=rows(String.raw`q|Generalized coordinate|קואורדינטה מוכללת|m or rad|1.1.2
\dot q|Generalized velocity|מהירות מוכללת|m/s or rad/s|1.1.4
\ddot q|Generalized acceleration|תאוצה מוכללת|m/s² or rad/s²|1.1.6
T,\ V|Kinetic and potential energy|אנרגיה קינטית ופוטנציאלית|J|1.1.4
Q_q|Generalized force|כוח מוכלל|N or N·m|1.1.5
\delta W,\ \delta x|Virtual work and virtual displacement|עבודה וירטואלית והעתק וירטואלי|J, m|1.1.5
J_G|Moment of inertia about the center of mass|מומנט התמד סביב מרכז המסה|kg·m²|1.1.4 3.4.2
k|Spring stiffness. For the torsion spring in 2.2 it is a moment per radian|קשיחות קפיץ. בקפיץ הפיתול ב־2.2 מומנט לרדיאן|N/m or N·m/rad|1.1.4 2.2.1
c|Viscous damping coefficient|מקדם ריסון צמיג|N·s/m|1.2.5 2.1.1
c_1,\ c_3|Linear and cubic velocity coefficients|מקדמי מהירות לינארי ומעוקב|N·s/m, N·s³/m³|1.3.5
\ell_0,\ \ell|Free and current spring length in 1.3. In 3.1–3.3 the length is $\ell$ (the sheet’s $l$)|אורך רפוי ואורך רגעי ב־1.3. ב־3.1–3.3 האורך הוא $\ell$ (בדף $l$)|m|1.3.2 3.1.2
x_e,\ z|Equilibrium position and small deviation from it|נקודת שיווי משקל והפרעה קטנה ממנה|m|1.3.9
K_e=V''(x_e)|Local stiffness at equilibrium|קשיחות מקומית בשיווי משקל|N/m|1.3.9
\omega_n|Natural angular frequency|תדירות זוויתית טבעית|rad/s|1.3.9 2.1.3
\omega,\ \omega_f|Driving frequency|תדר העירור|rad/s|2.1.2 3.3.9
r=\omega/\omega_n|Frequency ratio|יחס תדרים|—|2.1.3
\zeta|Damping ratio|יחס ריסון|—|2.1.3
T_d=\lvert X/Y\rvert|Displacement transmissibility|תמסורת העתק|—|2.1.3
H|Complex output over input. In 3.4 it is displacement per force|מוצא חלקי כניסה במרוכבים. ב־3.4 העתק חלקי כוח|— or m/N|2.1.2 3.4.7
\phi|Phase of the mass relative to the base|מופע המסה ביחס לבסיס|rad|2.1.8
\tau,\ ({\,}')|Dimensionless time and its derivative|זמן חסר ממד והנגזרת לפיו|—|2.2.6 2.3.2
B=mgR/2|Gravity moment coefficient of the rod|מקדם מומנט הכבידה של המוט|N·m|2.2.1
\kappa=B/k|Gravity relative to spring stiffness|כבידה ביחס לקשיחות|—|2.2.6
\eta,\ \lambda\ (2.2)|Damper geometry and damping strength|גאומטריית המרסן ועוצמת הריסון|—|2.2.6
A,\ \Omega|Swing amplitude and dimensionless frequency|משרעת התנודה ותדר חסר ממד|rad, —|2.2.8 2.2.9
\lambda_{\rm eq}|Equivalent dimensionless damping|ריסון שקול חסר ממד|—|2.2.8
\delta=\omega_n^2/\omega^2|Mean stiffness parameter|פרמטר הקשיחות הממוצעת|—|2.3.2
\varepsilon,\ h|Printed modulation parameter and the actual coefficient, $h=\varepsilon/(1-\ell_0/X_0)$|פרמטר האפנון המודפס והמקדם בפועל, $h=\varepsilon/(1-\ell_0/X_0)$|—|2.3.2
\lambda=c/(m\omega)\ (2.3)|Dimensionless damping|ריסון חסר ממד|—|2.3.2
p_\pm|Transformed stiffness in each half period|הקשיחות המותמרת בכל חצי מחזור|—|2.3.3
D,\ \mu_\pm|Trace over one period and the growth factors|עקבה על פני מחזור וגורמי הגידול|—|2.3.3
\mathbf M,\ \mathbf K|Mass and stiffness matrices|מטריצות מסה וקשיחות|depends on q|3.1.6 3.3.3
v_r,\ \phi_r,\ \Phi|Mode shape, normalized mode and the matrix of modes|צורת אופן, אופן מנורמל ומטריצת האופנים|—|3.3.5 3.4.5
\nu=\sqrt{2g/\ell}|Symmetric mode frequency of the cart|תדר האופן הסימטרי בעגלה|rad/s|3.3.6
N|Reaction of the stop on the slider|כוח התגובה של המעצור על המסה|N|3.2.4
w(s,t)|Upward displacement of the platform at $s$|העתק הפלטפורמה כלפי מעלה בנקודה $s$|m|3.4.1
d_1,\ d_2|Signed node distances from G|מרחקים מכוונים של הצמתים מ־G|m|3.4.4`);
const clashes=rows(String.raw`a|1.1 height of the load · 1.3 distance to the wire · 2.2 gap above the rod · 3.3 $g/\ell$|1.1 גובה הכוח · 1.3 מרחק מהתיל · 2.2 המרווח מעל המוט · 3.3 $g/\ell$
b|1.1 spring offset · 3.4 $m\omega^2/k$|1.1 מרחק הקפיצים · 3.4 $m\omega^2/k$
B|2.2 $mgR/2$ · 3.4 right end of the platform|2.2 $mgR/2$ · 3.4 הקצה הימני של הפלטפורמה
D|2.2 damper length · 2.3 trace|2.2 אורך המרסן · 2.3 עקבה
h|1.3 height · 2.2 anchor height $R+a$ · 2.3 modulation|1.3 גובה · 2.2 גובה העוגן $R+a$ · 2.3 אפנון
I|1.2 pulley inertia · 2.2 rod inertia about the pivot · 3.2 total inertia $I(r)$ · 3.3 impulse|1.2 התמד הגלגלת · 2.2 התמד המוט סביב הציר · 3.2 התמד כולל $I(r)$ · 3.3 מתקף
J|2.2 rod inertia about its center · 3.2 rod inertia about the pin|2.2 התמד המוט סביב מרכזו · 3.2 התמד המוט סביב הציר
K|3.1 torsion stiffness · $K_e$ local stiffness · $\mathbf K$ matrix|3.1 קשיחות פיתול · $K_e$ קשיחות מקומית · $\mathbf K$ מטריצה
M|1.2, 1.3, 2.2 applied moment · 3.1 fuselage mass · 3.2 rod mass · $\mathbf M$ matrix|1.2, 1.3, 2.2 מומנט חיצוני · 3.1 מסת גוף המטוס · 3.2 מסת המוט · $\mathbf M$ מטריצה
r|1.2 pulley radius · 2.1 frequency ratio · 3.2 slider position · 3.4 mode number|1.2 רדיוס הגלגלת · 2.1 יחס תדרים · 3.2 מיקום המסה · 3.4 מספר האופן
s|1.1 signed height · 1.2 cable travel · 3.3 $\omega_f^2$ · 3.4 position from A|1.1 גובה מכוון · 1.2 תנועת הכבל · 3.3 $\omega_f^2$ · 3.4 מיקום מ־A
T|Kinetic energy · $T_d$ transmissibility · period · $v^T$ transpose|אנרגיה קינטית · $T_d$ תמסורת · זמן מחזור · $v^T$ שחלוף
u|1.1, 1.2 spring stretch · 2.3 $y/X_0$ · 3.3 $\ell\theta_i$|1.1, 1.2 התארכות קפיץ · 2.3 $y/X_0$ · 3.3 $\ell\theta_i$
\delta|Virtual change · 2.3 stiffness parameter · 3.4 task 6 release height in the sheet, written $\Delta$ here|שינוי וירטואלי · 2.3 פרמטר קשיחות · 3.4 סעיף 6 גובה השחרור בדף, כאן $\Delta$
\theta|A changing angle in most problems · 1.3 the fixed slope of the wire|זווית משתנה ברוב השאלות · 1.3 השיפוע הקבוע של התיל
\lambda|2.2 and 2.3 use different definitions of damping|ב־2.2 וב־2.3 הגדרות שונות לריסון
\phi,\ \varphi|1.3 actuator angle · 2.1 phase · 3.4 normalized mode|1.3 זווית הבוכנה · 2.1 מופע · 3.4 אופן מנורמל`);
const formulas=rows(String.raw`\frac{d}{dt}\frac{\partial T}{\partial\dot q}-\frac{\partial T}{\partial q}+\frac{\partial V}{\partial q}=Q_q|Lagrange’s equation, once per coordinate.|משוואת לגרנז׳, פעם אחת לכל קואורדינטה.|1.1.6
Q_q=\sum_i\mathbf F_i\cdot\frac{\partial\mathbf r_i}{\partial q}|Generalized force from point forces.|כוח מוכלל מכוחות נקודתיים.|1.3.5
J_G=\frac{mL^2}{12},\quad J_{\rm end}=\frac{mL^2}{3}|Uniform rod of total length $L$. In 1.1 the length is $2L$, so $J_G=mL^2/3$.|מוט אחיד באורך כולל $L$. ב־1.1 האורך $2L$ ולכן $J_G=mL^2/3$.|1.1.1 3.2.2
J_O=J_G+md^2|Parallel axes, from the center of mass only.|משפט הצירים המקבילים, רק ממרכז המסה.|2.2.1 3.4.3
\sin\theta\simeq\theta-\tfrac{\theta^3}6,\quad\cos\theta\simeq1-\tfrac{\theta^2}2|Small angles in radians.|זוויות קטנות ברדיאנים.|1.1.7 2.2.9
\omega_n=\sqrt{k/m},\quad\zeta=\frac{c}{2m\omega_n}|One coordinate, linear.|קואורדינטה אחת, מערכת לינארית.|2.1.3
T_d=\sqrt{\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2}}|Moving base. Isolation for $r>\sqrt2$ at any damping.|בסיס נע. בידוד עבור $r>\sqrt2$ בכל ריסון.|2.1.3 2.1.6
\det(\mathbf K-\omega^2\mathbf M)=0|Natural frequencies.|תדירויות טבעיות.|3.4.3
\phi_r=\frac{v_r}{\sqrt{v_r^T\mathbf Mv_r}}|Mass normalization.|נרמול לפי מסה.|3.3.5
\mathbf M\,\Delta\dot q=\hat Q|Velocity jump from an impulse. Positions do not change during it.|קפיצת מהירות ממתקף. המיקומים אינם משתנים במהלכו.|3.3.7
q=\sum_r\phi_r\left(\eta_{r0}\cos\omega_rt+\dot\eta_{r0}\tfrac{\sin\omega_rt}{\omega_r}\right)|Undamped free response with mass-normalized modes and $\eta_{r0}=\phi_r^T\mathbf Mq_0$. At $\omega_r=0$, replace the sine quotient by $t$.|תגובה חופשית ללא ריסון עם אופנים מנורמלים לפי מסה ו־$\eta_{r0}=\phi_r^T\mathbf Mq_0$. כאשר $\omega_r=0$ החליפו את מנת הסינוס ב־$t$.|3.3.6 3.3.7 3.4.6
\sum_r\frac{\phi_r(S)\phi_r(P)}{\omega_r^2-\omega_f^2}|Undamped response at S per unit force at P along positive $w$. For the downward force in 3.4 add a minus sign.|תגובה ללא ריסון ב־S ליחידת כוח ב־P בכיוון $w$ החיובי. לכוח כלפי מטה ב־3.4 מוסיפים מינוס.|3.4.7
\cos^3z=\tfrac14(3\cos z+\cos3z)|Harmonic balance with a cubic term.|מאזן הרמוני עם איבר מעוקב.|2.2.9
\langle\sin^2\rangle=\tfrac12,\ \langle\sin^2\cos^2\rangle=\tfrac18,\ \langle\sin^4\rangle=\tfrac38|Averages over a full cycle.|ממוצעים על פני מחזור שלם.|2.2.8
E_{\rm cycle}=\pi c\,\omega A^2|Energy lost by a viscous damper in one cycle.|אנרגיה שמרסן צמיג מבזבז במחזור.|2.2.8
\lvert D\rvert>2\cosh(\pi\lambda)|Growth condition for a $2\pi$ switching period.|תנאי לצמיחה במחזור מיתוג באורך $2\pi$.|2.3.3`);
let refQuery='';
const taskLinks=s=>'<span class="links">'+s.split(' ').map(id=>btn('jump:'+id,'<bdi>'+id+'</bdi>')).join('')+'</span>';
const both=r=>safe(r.flat(2).join(' ')).replaceAll('"','&quot;');
const refTable=(id,name,note,heads,data,cells)=>'<section id="'+id+'" class="ref"><h2>'+name+'</h2>'+(note?'<p class="muted">'+note+'</p>':'')+'<table><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+data.map(d=>'<tr data-row="'+both(d)+'">'+cells(d).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></section>';
// One meaning per line. Problem numbers are marked so 2.2 cannot be read as a factor.
const meanings=pair=>tr(pair).split(' · ').map(m=>'<div>'+txt(m.replace(/^([1-3]\.[1-4](?:, [1-3]\.[1-4])*) /,'<bdi class="key">$1</bdi> — '))+'</div>').join('');
function unit(u){return '<bdi dir="ltr" class="unit">'+u.replace('depends on q',T('depends on q','תלוי ב־q')).replace(' or ',T(' or ',' או '))+'</bdi>'}
function referenceView(){
 const where=T('Tasks','סעיפים');
 const sections=[['map',T('Choose the steps','בחירת שלבים')],['terms',T('Terms','מונחים ומושגים')],['symbols',T('Notation','סימונים')],['clashes',T('Same letter, new meaning','אות אחת, כמה משמעויות')],['formulas',T('Formulas','נוסחאות')]];
 const goalName=n=>rich(goals[n-1][0]);
 return '<h1>'+T('Reference','דף עזר')+'</h1><p class="lead">'+T('Find the method, the meaning of a term or symbol, and the task where it is used.','מצאו את השיטה, את משמעות המונח או הסימון ואת הסעיף שבו הם מופיעים.')+'</p>'+
 '<div class="actions">'+sections.map(([id,n])=>btn('ref:'+id,n)).join('')+'</div>'+
 '<label class="ref-search">'+T('Search this page in English or Hebrew','חיפוש בדף בעברית או באנגלית')+'<input id="refsearch" type="search" dir="auto" value="'+safe(refQuery).replaceAll('"','&quot;')+'"></label><p id="refnone" class="review-note" role="status" hidden>'+T('Nothing matches. Try a shorter word.','לא נמצאו תוצאות. נסו מילה קצרה יותר.')+'</p>'+
 '<section id="map" class="ref"><h2>'+sections[0][1]+'</h2><div class="forks"><p class="muted">'+T('Ask these questions in order. Stop at the first yes and open its steps.','שאלו את השאלות לפי הסדר. עצרו ב״כן״ הראשון ופתחו את השלבים שלו.')+'</p><ol>'+
 forks.map(f=>'<li><span>'+rich(f)+'</span><span class="links">'+f[2].split(' ').map(n=>btn('ref:goal'+n,goalName(n))).join('')+'</span></li>').join('')+'</ol></div>'+
 goals.map((g,i)=>{const [head,...rest]=g,trap=rest.pop();
  return '<details data-row="'+both(g)+'" id="goal'+(i+1)+'"><summary><span class="num">'+(i+1)+'</span><span>'+rich(head)+'</span></summary><div class="goal"><ol>'+rest.map(s=>'<li>'+rich(s)+'</li>').join('')+'</ol><p class="clue"><b>'+T('Watch out','שימו לב')+'</b>'+rich(trap)+'</p><div class="row wrap">'+btn('method:'+head[2],T('Practise this skill','תרגול המיומנות')+' · '+tr(skills[head[2]-1][0]))+taskLinks(head[3])+'</div></div></details>'}).join('')+'</section>'+
 refTable('terms',sections[1][1],'',[T('Term','מונח'),T('Meaning','משמעות'),where],terms,t=>['<b>'+tr(t)+'</b><small><bdi>'+t[+!he]+'</bdi></small>',rich(t.slice(2)),taskLinks(t[4])])+
 refTable('symbols',sections[2][1],T('Units are SI. A dash means dimensionless.','היחידות תקניות. קו מציין גודל חסר ממד.'),[T('Symbol','סימון'),T('Meaning','משמעות'),T('Unit','יחידה'),where],symbols,s=>[math(s[0]),rich(s.slice(1)),unit(s[3]),taskLinks(s[4])])+
 refTable('clashes',sections[3][1],T('The sheets reuse these letters. Check the problem number first.','אותיות אלה חוזרות בתרגילים במשמעות שונה. בדקו קודם את מספר השאלה.'),[T('Letter','אות'),T('Meaning by problem','משמעות לפי שאלה')],clashes,c=>[math(c[0]),meanings(c.slice(1))])+
 refTable('formulas',sections[4][1],'',[T('Formula','נוסחה'),T('When to use it','מתי משתמשים'),where],formulas,f=>['<div class="formula">'+math(f[0])+'</div>',rich(f.slice(1)),taskLinks(f[3])])
}
function filterReference(){
 const q=refQuery.trim().toLowerCase();let any=false;
 $$('main [data-row]').forEach(r=>{r.hidden=!!q&&!(r.textContent+' '+r.dataset.row).toLowerCase().includes(q);any||=!r.hidden});
 $$('main .ref').forEach(s=>s.hidden=!s.querySelector('[data-row]:not([hidden])'));
 $('.forks').hidden=!!q;$('#refnone').hidden=any
}
function refJump(id){
 if(refQuery){refQuery='';$('#refsearch').value='';filterReference()}
 const el=document.getElementById(id);if(!el)return;
 if(el.tagName==='DETAILS')el.open=true;
 el.scrollIntoView({block:'start'});
 const target=el.querySelector('summary,h2');if(target.tagName==='H2')target.tabIndex=-1;
 target.focus({preventScroll:true})
}
document.addEventListener('input',e=>{if(e.target.id==='refsearch'){refQuery=e.target.value;filterReference()}});
