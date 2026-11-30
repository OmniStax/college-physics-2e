# Plan: 6.1 Rotation Angle and Angular Velocity (m42083)

Source: `source.md`, converted from the CNXML of m42083. Status: built today
without a review stop, on Chen's instruction to finish the book in one job.

The section that gives a rotation its own two quantities and joins them to the
linear quantities of Chapters 2 and 3. Five book figures (one photograph, four
sketches), one table, one worked example, one Take-Home Experiment, one
conceptual question and nine problems, five of them keyed. The PhET note
(Ladybug Revolution) is dropped per the chapter config. One page (rule 11).

## Sub-concepts (page headers)

The book prints two headers of its own, "Rotation Angle" and "Angular
Velocity", and the opening paragraph stands before them. Both headers carry
more than one idea, so each is split where the argument turns. Six blocks:

1. `circular-motion` **Motion in a curve rather than a straight line** (book:
   the opening paragraph, which looks back at Kinematics and Two-Dimensional
   Kinematics and says that the study of uniform circular motion begins with
   two angular quantities). Introduces `uniform-circular-motion`.
2. `rotation-angle` **Rotation angle** (the book's own header; the CD and its
   pits, the definition $\Delta\theta = \kds/\kr$, the arc length and the
   radius of curvature, Figure 6.2 and the folded Figure 6.3 + 6.4).
   Introduces `arc-length` and `rotation-angle`. The variables $\Delta\theta$,
   $\kds$ and $\kr$ and the equation `eq-rotation-angle` anchor here.
3. `radians` **The radian** (book: one complete revolution as $2\pi r/r = 2\pi$,
   the radian defined from it, Table 6.1, $2\pi$ rad $= 360º$ and
   $1\ \text{rad} \approx 57.3º$). Introduces `radian`. The equations
   `eq-one-revolution`, `eq-radian-revolution` and `eq-radian-degree` anchor
   here.
4. `angular-velocity` **Angular velocity** (the book's own header; $\kw =
   \Delta\theta/\kdt$ and its units). Introduces `angular-velocity`. The
   variables $\kw$ and $\kdt$ and the equation `eq-omega` anchor here.
5. `linear-angular` **Linear velocity and angular velocity** (book: $\kv =
   \kds/\kdt$, the substitution that gives $\kv = \kr\kw$, the two readings of
   it, Figure 6.5 and Example 6.1). Introduces `linear-angular-velocity`. The
   variable $\kv$ and the equations `eq-v-arc` and `eq-v-romega` anchor here.
6. `directions` **The directions of the two velocities** (book: both $\kw$ and
   $\kv$ have directions, the two senses of a rotation, the tangent, the
   Take-Home Experiment and Figure 6.6). Reinforces `angular-velocity` and
   `uniform-circular-motion`.

The worked example is `ex-tire` (Example 6.1, How Fast Does a Car Tire Spin?),
inside `linear-angular`. The Take-Home Experiment is kept verbatim as a
`div.note`, as the chapter config asks. Table 6.1 is a `div.book-table` with
the book's number and its title, "Comparison of Angular Units", never a
`<figure>`.

Cross references to Kinematics and Two-Dimensional Kinematics are plain text,
as the chapter config sets for chapter-level references. The book's sentence
"as shown in Figure 6.3 Note that $r$ is the radius of curvature" loses a full
stop in the CNXML, between the cross reference and the next sentence; the stop
is restored, and nothing else in the prose is touched.

Learning objectives, the section summary and the glossary come out of the
running text into the tables and the views. The chapter has no Check Your
Understanding box, so nothing is inline: the conceptual question and the
problems all go to the Exercises document.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| uniform-circular-motion | idea | circular-motion | the opening paragraph; the section summary; the whole chapter rests on it |
| arc-length | idea | rotation-angle | the definition beside Figure 6.3; the odometer and worn-tire problems |
| rotation-angle | idea, eq-rotation-angle | rotation-angle | the CD and its pits; Figure 6.4's two radii; the glossary |
| radian | idea, eq-radian-revolution | radians | the circumference argument; Table 6.1; the Discussion of Example 6.1; problems 1, 3 and 7 |
| angular-velocity | idea, eq-omega | angular-velocity | the definition; Example 6.1; the conceptual question; problems 5, 7 and 8 |
| linear-angular-velocity | result, eq-v-romega | linear-angular | the derivation and its two readings; Example 6.1; problems 5, 7 and 8 |

The section leans on `distance-traveled` (2.1), `instantaneous-velocity` and
`elapsed-time` (2.3), `instantaneous-speed` (2.3), `newtons-first-law` (4.2)
and `projectile-motion` (3.4), which the coverage rows mark as used where the
text uses them.

## Figures

id · replaces · concepts · what moves · sliders · headline · graph · 3D

1. `fig-cd` · **photograph kept**, Figure 6.2 (`Figure_07_01_01aa.jpg`, 225) ·
   the text points straight at it ("when the CD (compact disc) in Figure 6.2
   rotates about its center"), and the scratched wedge with $\Delta\theta$
   drawn across it is the thing the passage is about, so it is kept with the
   book's caption. The caption is set in plain LaTeX rather than the `\k`
   macros, since a photograph colours nothing it draws; `draws` is empty.
2. `sim-rotation-angle` · replaces Figure 6.3 **and folds Figure 6.4** ·
   arc-length, rotation-angle, radian · value add: variation by slider (the
   book draws one angle; here any angle, with 1 rad, π and 2π marked) ·
   arrows: none · **still**: the angle is the reader's to set, so there is no
   clock and no transport · $\kdtheta$ (0.10 to 6.28 rad, default 2.00,
   angle, detents at 1 rad, π and 2π) and $r_1$ of pit 1 (1.5 to 5.5 cm,
   default 3.0, position); pit 2 stays on the rim of a 12 cm CD, r = 6.0 cm ·
   "Both pits turn through Δθ = 2.00 rad, but pit 2 travels 12.00 cm and pit 1
   only 6.00 cm." · no graph: the two arcs laid out straight on one centimeter
   scale, each banded in lengths of its own radius · 2D.
   works: parts: the disc with hub and hole; the start radius dashed along
   +x as Figure 6.4 draws it, with pits 1 and 2 on it; the turned radius; an
   arc for each pit from start to now; Δθ at the center · flow: nothing
   moves by itself · must hold: both arcs end on the one turned radius; each
   arc and each bar holds exactly Δθ bands, a band being one radius long;
   bar lengths in the ratio r₁ : r₂ on a shared scale; at 1 rad each bar is
   one whole band; at 2π each bar fills its faint full circumference; the
   readout's two quotients both equal Δθ · read off the image: Figure 6.3
   labels O, A, B, r, Δs, Δθ and prints Δθ = Δs/r; Figure 6.4 labels points
   1 and 2, r₁, r₂, Δs₁, Δs₂, Δθ, point 2 on the circle and point 1 about
   halfway in, the angle counterclockwise from a horizontal radius.
3. `sim-omega` · **Sim**, replaces nothing · angular-velocity ·
   value add: motion and variation (the definition has a time in it, and the
   book prints no figure for it) · arrows: kinematic, the wheel turns ·
   **moves** in real time for 4 s · $\kw$ (1.0 to 5.0 rad/s, default 3.0) ·
   "In 2.13 s the wheel has turned 6.40 rad: 3.0 rad in every second." ·
   graph beside: Δθ against Δt on fixed axes 0 to 4 s by 0 to 20 rad, with
   a dashed step for each whole second (1 s across, ω up) and levels at 1, 2
   and 3 turns · 2D. Readout: $\kw = \kdtheta/\kdt$ with the numbers, and
   the same rate in rev/min, which problem 7 asks for.
   must hold: the mark's angle on the wheel equals the graph's Δθ at every
   instant; the wheel turns at the true rate; every step is the same height
   ω; the line reaches ω × 4 s at the end and never leaves the axes (5 × 4 =
   20 rad); the positions recorded on the wheel at 1 s, 2 s, 3 s are equally
   spaced in angle.
4. `sim-tire` · replaces Figure 6.5 · linear-angular-velocity · value add:
   the comparison of Example 6.1's Discussion, in motion: the 0.300 m car
   tire and the 1.20 m earth-mover tire rolled side by side at one speed ·
   arrows: kinematic (v of each axle, the sense of ω) · **moves**, ten times
   slower than life, for one turn of the large tire (7.54 m) · $\kv$ (10 to
   30 m/s, default 15.0) and the car tire's $\kr$ (0.20 to 0.60 m, default
   0.300, detent Example 6.1) · "After 3.25 m at 15.0 m/s the car tire has
   made 1.72 turns and the earth mover's tire 0.43." · no graph · 2D.
   The car body is not drawn: the figure is about the two tires, and the
   book's car is one click away.
   works: parts: two roads, a tire on each drawn to one scale (95 units per
   meter), a paint spot on each tread that starts at the road, a mark left
   on the road each time the spot comes down, v at each axle, ω above each
   tire · flow: both axles advance together at v; each tire turns clockwise
   through s/r · must hold: rolling without slipping (marks 2πr apart, the
   spot on the road at each mark); the two axles stay level with each other;
   equal v arrows; at the book's numbers ω = 50.0 and 12.5 rad/s and the car
   tire makes 4.00 turns to the earth mover's 1.00; tires rest on the road ·
   read off the image and Example 6.1: v to the right from the axle, ω
   clockwise, r from axle to tread, v = rω; 15.0 m/s, 0.300 m, 50.0 rad/s,
   1.20 m, 12.5 rad/s.
5. `sim-record` · replaces Figure 6.6 · angular-velocity,
   linear-angular-velocity, uniform-circular-motion · value add: motion (the
   tangent turning with the fly), variation (v ∝ r, which the text states
   and no book figure shows) and the two senses of ω · arrows: kinematic ·
   **moves** in real time, whole turns lasting about 5 s · $\kr$ of the
   second fly (0.040 to 0.152 m, default the edge, detents halfway and
   edge), $\kw$ (1.00 to 6.00 rad/s, default 3.49, which is 33⅓ rev/min)
   and a choice clockwise or counterclockwise · "Turning clockwise at 3.49
   rad/s, both flies move at 0.53 m/s along the tangent." · no graph · 2D.
   The 0.152 m radius is that of a 12-inch record; the book gives no number.
   works: parts: the record with its label and spindle; fly 1 on the edge at
   the top and fly 2 a quarter turn on at the right, as the book places
   them; a radius to each; a velocity arrow from each fly; ω on the label ·
   flow: both flies ride round with the record · must hold: each arrow
   perpendicular to its radius and pointing the way the record turns (top
   fly's arrow to the right, right fly's down, when clockwise); arrow length
   ∝ rω on one scale (190 units per m/s); the opening state is the book's
   picture; reversing the turning reverses both arrows · read off the image:
   two flies on the edge 90° apart, v to the right at the top and down at the
   right, r from center to each, ω clockwise on the label.

Second figure pass, 2026-11-30 (Claude Fable 5.2). All four were rebuilt. The
old disc looped through one turn with the inner pit set as a ratio; the old
wheel's line used a third of its axes and its revolution buttons changed
nothing of the idea; the old tire was a toy car front whose wheel was not to
scale, over a graph; the old record let the record's own radius change and
gave each turn five seconds whatever ω was. The `car` referent went with the
car body.

Every sketch of the section is replaced and the one photograph is kept. No
problem or conceptual question of the section refers to a figure, so nothing
has to be copied over faithfully.

The folded row carries Figure 6.3's number with 6.4 under `folds`, both book
images under `originals` in the book's order with their widths 300 and 230,
and both of the book's captions joined in `original_caption`, since the reader
can call up both images and each caption says what its own image shows.

Extra simulations (rule 15), considered and left:

- A dial that turns one rotation rate into another (rev/min, rev/s, rad/s,
  degrees per second), for the microwave, the truck and the ice skater. It
  only performs the arithmetic that $2\pi$ rad $=$ 1 revolution already
  settles, and it shows nothing moving that the reader cannot already see.
  Left.
- A wheel that unrolls its circumference along the road, for the odometer
  problem and the worn-tire problem. `sim-tire` already advances the car by
  exactly one circumference per loop and reads the distance out beside the
  turning wheel, so a second figure would draw the same thing twice. Left,
  and the odometer reading is kept inside `sim-tire`.
- The object swung on a string of the Take-Home Experiment, with the small
  circle of the wrist beside the large circle of the object. That is Figure
  6.4's two radii again, which the folded figure carries. Left.

None built.

Figure pass, 2026-09-14 (Claude Fable 5.1). `sim-rotation-angle` now draws the
disc as a CD, with its clear hub, its hole and faint rings of pits, and names
O, Δθ and the two pits through `labeller()` so no label sits on a radius or
an arc at any point of the turn. `sim-omega` keeps its spokes inside the rim
(rule: a spoke stops at the rim's inner edge less half its stroke, the rim
stroked over it) and draws them firmer; the slope's label sits below and to
the right of the line, clear of the axis. `sim-tire` gained the front of a
car drawn about the turning wheel, cropped at the left as the book crops
its car (a whole car is fifteen tire radii long), the wheel arch cut out
of the body and the wheel drawn over it; r is named beside its spoke, v is
named beyond its head, and the graph's "this tire" label steps below its
point on large tires so it never meets the earth mover's. `sim-record`
names r beside the radius, not on it.

## Exercises

- No Check Your Understanding box; nothing inline. The section's own problem
  set and its one conceptual question go to the Exercises document, and no
  exercise of another section of the chapter belongs here: 6.2's angular
  problems are set with the centripetal acceleration they lead to, 6.4's two
  borrowed conceptual questions belong to 6.5, and 6.6's Critical Thinking
  item belongs to 6.3.
- 1 conceptual question, `cq1` (fs-id3119404, the rotational quantities
  analogous to distance and velocity), Understand, with an AI-written
  suggested approach, citing `linear-angular`.
- 5 problems keyed and kept: `p1` (fs-id3004274, the trailer odometer, 723
  km), `p3` (fs-id1921627, the worn tires, $5 \times 10^7$ rotations), `p5`
  (fs-id2979194, the pitcher's forearm, 117 rad/s), `p7` (fs-id2678694, the
  truck's tires, 76.2 rad/s and 728 rev/min, a two-part answer) and `p8`
  (fs-id1429548, the Integrated Concepts kick, 33.3 rad/s, 500 N and 40.8 m,
  a three-part answer).
- 4 problems left out, having no answer in the book's key: 2 (fs-id1004074,
  the microwave oven), 4 (fs-id1524972, Earth's period and surface speed), 6
  (fs-id954942, the lacrosse ball) and the Construct Your Own Problem item
  (fs-id2578682, the rotating amusement park cylinder).
- `p8` reaches forward: its part (b) asks for the average force on the
  football, which is Newton's second law from Chapter 4, and its part (c) asks
  for the range, which is 3.4's. Its first part is the section's own and the
  whole item is keyed, so it stays where the book prints it, tagged with
  `newtons-second-law` and `range` at a weight of 2 beside the full value for
  `linear-angular-velocity`, and `exercise_notes` says which parts lean
  elsewhere.
- No generated questions: every node of the section has a book exercise that
  turns on it.
- Weights: `p1` and `p3` give `arc-length` the full value, `radian` 2 (the
  revolutions have to be turned into an arc) and `rotation-angle` 1; `p5`
  gives `linear-angular-velocity` the full value and `angular-velocity` 2;
  `p7` gives `linear-angular-velocity` the full value, `angular-velocity` 2
  and `radian` 2 (the second part is a conversion to revolutions per minute);
  `cq1` gives `angular-velocity` and `rotation-angle` the full value and
  `arc-length` 2.

## Views

- Formulas: the seven equations of the section already in `chapter.json`, the
  five boxed or named ones important and the two derivation steps not.
- Definitions: the six variables of the section; the six glossary terms.
- Concept map: the six nodes above with their edges into 2.1, 2.3, 3.4 and
  4.2.

## Colour

The page binds position, velocity, angular rate and time. The radius of
curvature $\kr$ and the arc length $\kds$ are positions and are carried on
three of the four sims' sliders; the car's speed $\kv$ and the flies' speed
are velocities; the angular velocity $\kw$ is the angular rate the book
declared for 16.6, drawn as the curl round every turning thing; and the clock
of `sim-omega` is a time, which is also the axis its graph runs along. The
rotation angle $\Delta\theta$, the count of revolutions $N$ and the ratio
$r_1/r$ that sets the inner pit stay in ink: an angle, a count and a ratio are
all untyped. The arc the inner pit paints is a length and keeps the position
hue, as the outer one does.

## Wanted at chapter level

- variables `Δθ` → 6.1-rotation-angle
- variables `Δs` → 6.1-rotation-angle
- variables `r_curv` → 6.1-rotation-angle
- variables `ω` → 6.1-angular-velocity
- variables `Δt` → 6.1-angular-velocity
- variables `v` → 6.1-linear-angular
- equations `eq-rotation-angle` → 6.1-rotation-angle
- equations `eq-one-revolution` → 6.1-radians
- equations `eq-radian-revolution` → 6.1-radians
- equations `eq-radian-degree` → 6.1-radians
- equations `eq-omega` → 6.1-angular-velocity
- equations `eq-v-arc` → 6.1-linear-angular
- equations `eq-v-romega` → 6.1-linear-angular
- The glossary carries `pit` under 6.1 but the chapter's `variables` table has
  no row for it and none is wanted; the term is defined in the text and the
  definitions view reads it from the glossary, so nothing is missing.
- The chapter introduction defines **uniform circular motion** and no
  section's glossary carries the term, which the chapter exploration already
  noted. 6.1 states it in its summary and introduces the concept node, so a
  glossary row `{section: "6.1", term: "uniform circular motion", definition:
  "motion in a circle at constant speed"}` would give the definitions view the
  term. Left for the chapter pass, since a section may not write
  `chapter.json`.

### Decided in the chapter pass

- Every anchor above is written on its variable and equation row in
  `chapter.json`, and each one names an id in this section's `text.html`.
- The glossary row for **uniform circular motion** is written under 6.1, in
  the words the chapter introduction uses: "motion in a circle at constant
  speed". The section states the term in its summary and introduces the
  concept, so the definitions view now finds it.
- 6.2's problem on the distance Earth has travelled since its birth asks for
  an arc length from a rotation angle, which is this section's own idea, so
  it is set on this page as `p-earth-orbit` with `source_section: "6.2"`.
  Both sections' `exercise_notes` say so.

## Derivations

- The radian ($\Delta\theta = 2\pi$ for one revolution, 1 rad ≈ 57.3°) · score 1 · not built: the definition of a unit and a conversion, not a result
- Linear velocity and angular velocity ($v = r\omega$) · score 0 · built as drv-linear-angular-velocity: two nodes, $\Delta s = r\Delta\theta$ from the rotation angle and its substitution into $v = \Delta s/\Delta t$; replaces the three displays and the connecting sentences
