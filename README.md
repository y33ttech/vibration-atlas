# Vibration Atlas · אטלס התנודות

[Open the English and Hebrew lessons](https://y33ttech.github.io/vibration-atlas/) · [פתיחת האתר](https://y33ttech.github.io/vibration-atlas/)

An independent study companion for Dynamics and Mechanics of Vibrations (00340051). Ten systems, interactive models, worked derivations, recall cards and a single-question practice quiz. The original course sheets are separate. This is a teaching resource and has no official answer key.

## What the student should be able to do

Given one unfamiliar variant, draw the mechanism, select independent coordinates, justify the governing equation, calculate a quantity and check the answer physically. A correct number alone cannot demonstrate all five skills.

## Teaching research and design decisions

| Evidence or example | What the student does here |
| --- | --- |
| The [IES practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) recommends spacing study, interleaving examples with attempts, linking concrete and abstract representations and asking explanatory questions. | Move a spring endpoint, name the extension, then derive the energy. Cover later steps and reconstruct them. Return to a different system using the same principle. |
| [Physics education research on self-explanation](https://journals.aps.org/prper/abstract/10.1103/PhysRevPhysEducRes.18.010136) investigated retrieving principles and their conditions before explaining examples. | Name the principle, explain its conditions, write the setup and justify the mathematical step. For instance, identify a static balance before expanding about it. |
| [PhET’s guided inquiry recommendations](https://phet.colorado.edu/publications/activities-guide/contribution-guidelines.pdf) describe making predictions and testing them with a simulation. | Compare the effect of increasing damping near resonance and in the isolation region. Change only damping and explain why the result reverses. |
| [myPhysicsLab](https://www.myphysicslab.com/springs/double-spring-en.html) pairs manipulable mechanical parameters with equations. [MIT OpenCourseWare](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/29afe7e96aadefce1bd80486771aeae9_MIT8_03SCF16_Text_Ch3.pdf) develops the mathematics of normal modes. | Switch between symmetric and opposite motion, identify a stationary coordinate and verify it using the corresponding eigenvector. |

The 1, 3 and 7 day return intervals and optional 15-minute timer are design choices. A missed card returns during the current round. There is no claim that these intervals are optimal for a particular student or that the site has been validated on this class.

## A worked study routine

1. Begin with the one-spring example in **Study guide**. Predict how changing mass affects the period.
2. Choose 1.2. Draw arrows on both ends of the right spring. Explain why the cable constraint leaves a second degree of freedom.
3. Compare with 2.1. Reconstruct the relative velocity of the damper without looking back. List what changed when the second coordinate became a prescribed motion.
4. For 3.3 and 3.4, use one rule twice. A zero mode-shape component prevents a point sensor from seeing that mode and prevents a point force there from exciting it.
5. After a delay, draw one random problem and work without notes. Compare the derivation after submission. If you needed a hint, write a question targeting that exact step and answer it the next day.

### Suggested written rubric

Award one point each for a labeled drawing, admissible coordinates and assumptions, governing equation with justified signs, numerical calculation with units, and a physical check or limiting case. The browser checks only the numerical result. A learner who recalls the answer but cannot justify the model should revisit it with changed data.

## שיטת הלימוד

המטרה היא לפתור באופן עצמאי שאלה אחת עם נתונים חדשים. מתחילים בדוגמה של קפיץ יחיד במדריך הלמידה. לפני כל שינוי במודל כותבים תחזית, משנים גודל אחד ומסבירים מה קרה. לפני פתיחת שלב בפתרון כותבים את העיקרון הפיזיקלי ואת התנאים לשימוש בו.

כדאי להשוות בין הגלגלת לבסיס הנע. בשני המקרים ההתארכות תלויה בהפרש ההעתקים. אחר כך משווים בין העגלה לפלטפורמה ובודקים מתי חיישן אינו רואה אופן. כרטיסי השליפה חוזרים לאחר יום, שלושה ימים ושבוע. כרטיס שלא זכרתם יחזור באותו סבב. אלה מרווחי תרגול מוצעים.

בבוחן פותרים על דף בלי חומר עזר. נותנים נקודה על כל אחד מחמשת המרכיבים הבאים — שרטוט מסומן, קואורדינטות והנחות, משוואה מנומקת, חישוב עם יחידות ובדיקה פיזיקלית. האתר בודק רק את המספר. בדקו את הדרך מול הפתרון ונסו שוב ביום אחר.

## Scope and numerical conventions

- 1.1–1.2 show prescribed kinematics. 1.3 and 2.2 scan potential energy. 2.1 plots steady harmonic gain with phase readout. A clipped peak can exceed the plotting range.
- 2.3 propagates the two square-wave half periods and compares the transformed trace with the damping threshold. See the [Floquet stability discussion](https://escholarship.org/content/qt5vf8m4gf/qt5vf8m4gf.pdf#page=35). The plotted modulation coefficient h equals the printed epsilon divided by (1 − ℓ₀/X₀). The map is sampled and narrow regions can be smaller than a pixel.
- 3.1, 3.3 and 3.4 illustrate linear modes with enlarged displacements. 3.2 assumes a held mass. A freely sliding mass has no interior rest configuration on a hanging rod.
- There are four parameter choices per quiz template. The timer is a rehearsal aid. The quiz runs locally, and solutions are available in the source code. This is unsuitable for secure grading.

## Running locally

Open `index.html` or serve this directory with a static HTTP server. No build, backend or external script is required. The language and study progress use browser storage. The repo contains KaTeX 0.16.22 and its WOFF2 fonts under [its license](math/LICENSE).
