# Plan: 10.1 Angular Acceleration (m42177)

Source: `source.md`, converted from the CNXML. Status: built 2026-09-14
without a review stop, on Chen's instruction to finish the book in waves;
the per-section stop of rule 2, the plan review of rule 5 and the user picks
of rule 15 are replaced by this file, written before the section was built
and left for review after, as `ch10/config.md` records.

The section that lets the angular velocity change. Chapter 6 gave the angle,
the angular velocity and the radius and held the rate of spin constant; this
section names the rate at which that rate changes, the angular acceleration,
and ties it to the linear acceleration of a point on the rim by the radius,
exactly as the angular velocity was tied to the linear velocity. Four book
figures (10.3 to 10.6, three sketches and one drawn illustration), Table
10.1, two worked examples, one Take-Home Experiment note, one Check Your
Understanding box with its answer, four conceptual questions and four
problems of which two are keyed. The PhET note (Ladybug Revolution) is
dropped per the chapter config. One page (rule 11).

## Sub-concepts (page headers)

The module prints no header of its own, so all five are the agent's (rule 3).

1. `uniform-circular-motion` **Uniform circular motion recalled** (book: the
   opening paragraph that recalls $\kw = \Delta\theta/\kdt$, $\kv = \kr\kw$
   and $\kw = \kv/\kr$ and the sign convention; Figure 10.3). The variables
   $\theta$, $\kw$, $\kv$ and $\kr$ and the equations
   `eq-angular-velocity-recalled` and `eq-omega-from-v` anchor here.
2. `angular-acceleration` **Angular acceleration** (book: the skater, the
   merry-go-round and the hard disk; the definition
   $\kalpha = \kdw/\kdt$, its units and its sign; Example 10.1, the bike
   wheel, `ex-bike-wheel`). The variables $\kdw$, $\kdt$ and $\kalpha$ and
   `eq-angular-acceleration` anchor here.
3. `tangential-acceleration` **Tangential and centripetal acceleration**
   (book: the bicycle on its wheels and the tangent; the definition of
   tangential acceleration; Figure 10.4 + 10.5; the paragraph that makes
   $\kat$ and $\kac$ perpendicular and independent). The variables $\kat$,
   $\kac$ and $\kdv$ and `eq-tangential-acceleration` anchor here.
4. `linear-angular` **Linking linear and angular acceleration** (book: the
   derivation from $\kat = \kdv/\kdt$ through $\kat = \kr\kalpha$ and
   $\kalpha = \kat/\kr$; the paragraph on the car's drive wheels; Example
   10.2, the motorcycle, `ex-motorcycle`, with Figure 10.6 inside it).
   `eq-tangential-from-angular` and `eq-angular-from-tangential` anchor here.
5. `analogy` **Rotational and translational quantities** (book: the "So far"
   paragraph; Table 10.1 as a `div.book-table`; the Take-Home Experiment
   note). The Check Your Understanding box sits inline after this block,
   where the book prints it.

The book's cross references to Uniform Circular Motion and Gravitation
(m42083, which is 6.1) and One-Dimensional Kinematics (m42033, Chapter 2)
are plain text, as every built section writes them. The publisher numbers
the two examples 10.1 and 10.2 and the page follows that. Learning
objectives, the section summary and the three glossary terms come out of the
running text into the tables and the views (rule 4).

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| nonuniform-circular-motion | idea | angular-acceleration | the three everyday cases; CQ 4 on the microwave plate |
| angular-acceleration | idea, eq-angular-acceleration | angular-acceleration | the definition; Example 10.1; the CYU; problem 3 |
| tangential-acceleration | idea, eq-tangential-acceleration | tangential-acceleration | the definition beside Figure 10.4; CQ 3 |
| tangential-and-centripetal-are-independent | idea | tangential-acceleration | Figure 10.5 and the perpendicular-and-independent sentence; CQ 2, 3, 4 |
| tangential-angular-acceleration | result, eq-tangential-from-angular | linear-angular | the derivation; Example 10.2; problem 3 |
| rotational-translational-analogy | idea | analogy | Table 10.1; CQ 1 |

The section leans on `uniform-circular-motion`, `angular-velocity`,
`linear-angular-velocity`, `rotation-angle` (6.1), `centripetal-acceleration`
(6.2) and `acceleration` (2.4); the coverage rows mark each as used where the
text uses it.

## Figures

id · replaces · concepts · value add · arrows · moving or still · sliders ·
headline · graph · 3D

Re-examined 2026-11-30 (Claude Fable 5.2) with the book's images open. The
four figures were judged as a set: one goes back to the book's image and the
other three are rebuilt.

1. `sim-uniform` · Figure 10.3 · **reverted to the book's image** (a kept
   photograph row, id unchanged). The paragraph only recalls Chapter 6, and
   6.1 already has the moving version of this exact picture (`sim-record`, two
   flies on a record with $\kr$ and $\kw$ on sliders, and `sim-tire`). The
   redraw here was a small disk in a large empty stage that repeated them and
   taught nothing about angular acceleration. The book's sketch shows the two
   equal $\kv$ arrows, $\Delta\theta$, $\kr$ and $\kw = \kv/\kr$ at a glance,
   which is all the recall needs. Its referents `disk` and `rim-point` went
   with it.
2. `sim-spin-up` · Sim (the book draws nothing for Example 10.1) ·
   angular-acceleration, nonuniform-circular-motion · variation by slider and
   flow by animation: the two slopes of the example on one graph, a gentle
   rise and a cliff, beside the wheel that makes them · arrows: kinematic, the
   sense of $\kalpha$ drawn round the wheel, counterclockwise while it spins
   up and clockwise while the brakes act · **moving**: the example is a story
   in time, a spin-up of 5.00 s and a stop of 0.300 s, run once and held ·
   the final angular velocity in the book's unit (100 to 350 rpm, default
   250 rpm = 26.2 rad/s, angular-rate), the spin-up time $\kdt$ (2.0 to 6.0 s,
   default 5.00, time), the braking $\kalpha$ (−150 to −30 rad/s², default
   −87.3, angular-acceleration) · "At 2.50 s the wheel turns at 13.1 rad/s,
   gaining 5.24 rad/s every second." then "The brakes are on: …losing 87.3
   rad/s every second." · graph beside the bicycle: $\kw$ against $\kt$, axes
   fixed at 0 to 9 s and 0 to 40 rad/s from the slider extremes (longest story
   6 s + 1.22 s, fastest 36.7 rad/s); the rise $\Delta\omega$ is a dashed
   level with its value, the run $\kdt$ is named under the axis, and the two
   slopes are written above the frame · 2D. Readout, two formulas on two
   lines: $\kalpha = \kdw/\kdt$ for the spin-up and $\kdt = \kdw/\kalpha$ for
   the stop, each with its numbers. The wheel turns ten times slower than the
   clock so its spokes can be followed (26 rad/s is four turns a second), and
   the canvas says so. Draws angular-rate, angular-acceleration, time.
   works: parts (an upturned bicycle resting on its saddle and handlebars,
   both wheels in the air; the rear wheel in the referent colour with spokes
   and a valve mark, joined to the frame at its hub by the chain stay and the
   seat stay; the front wheel still, in ink; the graph) · flow (the rear wheel
   turns counterclockwise, slowly then faster, then stops almost at once; the
   point on the graph climbs the rise and drops down the fall) · must hold
   (the readouts give the book's 5.24 rad/s² and 0.300 s on load; the wheel is
   at rest at $t = 0$ and after the stop; the $\kalpha$ arc reverses when the
   brakes come on while the wheel still turns the same way; the fall ends on
   the axis inside the frame at every slider setting; no label on a line of
   the graph) · read off the image (there is none; from the example: 250 rpm,
   5.00 s, 26.2 rad/s, 5.24 rad/s², −87.3 rad/s², 0.300 s).
3. `sim-accelerations` · replaces Figure 10.4 + 10.5 (the same point on the
   same circle, with $\kat$ alone and then with $\kac$ beside it; the config
   folds them) · tangential-acceleration,
   tangential-and-centripetal-are-independent, centripetal-acceleration,
   tangential-angular-acceleration · intuition and flow by animation: the book
   says in words that $\kat$ affects magnitude and $\kac$ affects direction;
   here the velocity is stamped every 0.50 s as the point goes round, so each
   arrow can be compared with the one before, longer because of $\kat$ and
   turned because of $\kac$, and at $\kalpha = 0$ the arrows only turn ·
   arrows: kinematic, $\kv$, $\kat$ and $\kac$ on the moving point · **moving**:
   2.0 s of model time, run once and held · $\kr$ (0.30 to 0.70 m, default
   0.60, position), $\kwo$ (0 to 1.0 rad/s, default 0.5, angular-rate),
   $\kalpha$ (−1.0 to 1.0 rad/s², default 0.80, angular-acceleration; 0 is
   marked as uniform motion; a negative value slows the point until it stops,
   and it then stays at rest) · "At 1.00 s the speed is 0.78 m/s: a_t adds
   0.48 m/s to it every second, and a_c only turns it." · graph beside the
   circle: the speed against $\kt$, a straight line of slope $\kat$, a dot for
   each stamped arrow, axes fixed at 0 to 2 s and 0 to 3 m/s from the slider
   extremes (0.70 m × 3.0 rad/s = 2.10 m/s) · 2D. Scales fixed: 1 m is 400
   units, 1 m/s is 100 units, 1 m/s² is 80 units for both accelerations, so
   $\kat$ and $\kac$ can be compared by eye; on the default run $\kac$ grows
   from 0.15 to 2.65 m/s² and its arrow never passes the centre; beyond that
   it is drawn to the centre and its label says shortened (rule 28.4).
   Readout, two formulas on two lines: $\kat = \kr\kalpha$ and
   $\kac = \kr\kw^2$ with the live numbers. The arrows carry their symbols
   only; the numbers are in the headline and the readout. Draws position,
   angular-rate, angular-acceleration, velocity, acceleration, time.
   works: parts (the circle; its centre; the radius $\kr$ from the centre to
   the point; the point; $\kv$ tangent at the point; $\kat$ parallel to $\kv$
   and drawn just outside the circle beside it, as the book draws it; $\kac$
   from the point toward the centre; the right-angle mark between the two; an
   arrow on the path for the counterclockwise sense) · flow (the point goes
   counterclockwise from the right-hand side; $\kv$ lengthens and turns) ·
   must hold ($\kv$ and $\kat$ tangent, $\kac$ along the radius, at every
   instant; $\kat$ opposite to $\kv$ when $\kalpha < 0$; all three arrows to
   their scales, $\kat$ of constant length through a run; the stamped arrows
   equal in length when $\kalpha = 0$; graph slope equal to $\kat$; nothing
   crosses the headline or the graph at the slider extremes) · read off the
   image (labels $r$, $v$, $a_\text{t}$, $a_\text{c}$; "a_t affects magnitude,
   a_c affects direction"; counterclockwise; $\kv$ green and the
   accelerations orange in the book, here the velocity and acceleration hues;
   no numbers. The alt text calls the arc a semicircle; the image shows most
   of a circle).
4. `sim-motorcycle` · replaces Figure 10.6 (the motorcycle with $\kat$ on the
   rider and $\kalpha$ on its wheels) · tangential-angular-acceleration,
   angular-acceleration, tangential-acceleration · variation by slider and
   flow by animation: the book's drawing is one instant; here the machine
   fills the scene and is followed along the road for the 4.20 s, its wheels
   turning faster and faster, and shrinking the wheels raises $\kalpha$ while
   $\kat$ stays put, which the graph shows against the book's wheel · arrows:
   kinematic, $\kv$ and $\kat$ ahead of the machine, $\kalpha$ round the
   wheels · **moving**: one run from rest, held at the end · the final speed
   $\kv$ (15 to 40 m/s, default 30.0, velocity), the time $\kdt$ (3.0 to 6.0
   s, default 4.20, time), the wheel radius $\kr$ (0.25 to 0.40 m, default
   0.320, position) · "At 2.10 s the motorcycle moves at 15.0 m/s and its
   wheels turn at 46.9 rad/s." · graph beside the machine: $\kw$ of a wheel
   against $\kt$, a line of slope $\kalpha$, axes fixed at 0 to 6 s and 0 to
   160 rad/s from the slider extremes (40 m/s on a 0.25 m wheel); when the
   radius is not the book's, the book's 0.320 m line stays as a dashed
   reference · 2D. Readout, the example's two steps on two lines:
   $\kat = \kdv/\kdt$ and $\kalpha = \kat/\kr$. The wheels and the road are
   shown twenty times slower than the clock (94 rad/s is fifteen turns a
   second), consistently, so the wheels still roll without slipping, and the
   canvas says so. The motorcycle is drawn in this file (`motorcycle()`,
   because the library's has fixed wheels), its rider `F.silhouette()` seated
   with both hands on the bars. Draws velocity, acceleration,
   angular-acceleration, angular-rate, position, time.
   works: parts (the motorcycle on the road, two equal wheels touching it;
   the rider seated, hands on the bars; $\kat$ a horizontal arrow pointing
   forward; $\kalpha$ a curved arrow at each wheel, clockwise for a machine
   heading right; $\kr$ from the front hub to its rim) · flow (road marks
   pass backward and the wheels turn clockwise, both faster with time) · must
   hold (the wheels stand on the road at every radius and never overlap the
   engine; the $\kalpha$ arcs are clockwise and above the road, not under it;
   the arrows stay off the rider and the machine; the readout gives the
   book's 7.14 m/s² and 22.3 rad/s² on load; the graph line ends inside the
   frame at every slider setting; a smaller wheel gives a steeper line) ·
   read off the image (labels $a_\text{t}$, $\alpha$ twice, $r$ on the front
   wheel; the machine faces right; the curved arrows sit at the front of each
   wheel pointing down, which is clockwise. From the example: 30.0 m/s, 4.20
   s, 0.320 m, 7.14 m/s², 22.3 rad/s²).

Photographs: the section has none. Figure 10.3 is a sketch kept as the book
draws it (see 1 above). Figure 10.6 is a drawn illustration, not a
photograph, and is replaced with the book's image kept as its original.

Table 10.1 Rotational and Translational Quantities stays in the text as a
`div.book-table` in `analogy`, as the config says; no figure is built for
the table itself.

Extra simulations (rule 15), thought through and decided:

- **The spin-up and stop of Example 10.1 (`sim-spin-up`): built.** The book
  works the example in numbers only, and the two slopes on one graph of
  $\kw$ against $\kt$, a gentle rise and a cliff, are the picture the
  discussion paints in words ("small and positive", "large and negative").
- The food on the microwave plate of conceptual question 4. Left:
  `sim-accelerations` at $\kalpha > 0$, $\kalpha = 0$ and $\kalpha < 0$ is
  the three parts of the question, and a figure of its own would answer it.
- The leg on the rotating chair of the Take-Home Experiment, with its three
  graphs. Left: the experiment asks the reader to sketch the graphs
  themselves, and drawing them would take the exercise away.
- The tornado of problem 1. Left: it is $\kw = \kv/\kr$, which 6.1's figures
  carry on their sliders, and the intro page keeps the photograph.

Figure pass, 2026-09-15 (Claude Fable 5.1): the motorcycle was redrawn as a
motorcycle (swing arm, fork, engine, tank, seat, fenders, headlight, bars,
exhaust, footpeg) with the rider seated, hands on the bars; that drawing is
kept in the 2026-11-30 rebuild, enlarged.

## Exercises

- 1 Check Your Understanding box, keyed by the book: `cyu1` (fs-id1870686,
  how the magnitude and direction of angular acceleration are denoted),
  Understand, inline after `analogy` where the book prints it, citing
  `angular-acceleration`, with the book's answer as an open solution.
- 4 conceptual questions, none keyed, each an open item with an AI-marked
  suggested approach: `cq1` (fs-id1361145, the rotational analogs of seven
  translational quantities, Remember, citing `analogy`), `cq2`
  (fs-id1867019, why centripetal acceleration changes direction and not
  magnitude, Understand, citing `tangential-acceleration`), `cq3`
  (fs-id3046867, why tangential acceleration changes magnitude and not
  direction, Understand, citing `tangential-acceleration`), `cq4`
  (fs-id3046066, the food on the microwave plate, Analyze, citing
  `tangential-acceleration`).
- 2 problems keyed and kept: `p1` (fs-id1571972, the tornado's angular
  velocity in revolutions per second, keyed 0.737 rev/s, Apply, citing
  `uniform-circular-motion`) and `p3` (fs-id3225958, the grindstone and the
  axe, keyed −0.26 rad/s² and 27 rev, Analyze, citing `linear-angular`; the
  book prints it here although the angular acceleration comes through the
  torque and the moment of inertia of 10.3, and `exercise_notes` says so).
- 2 problems left out, having no answer in the book's key: the
  ultracentrifuge (fs-id2980135) and the Unreasonable Results item on the
  basketball (fs-id1947422).
- No AP test prep items in this module.
- Nothing is taken from another section and nothing of this section's own is
  held for a later page.
- No generated questions: every node has a book exercise.
- Weights: `cq2` gives `centripetal-acceleration` its full value and
  `tangential-and-centripetal-are-independent` 3; `cq3` gives
  `tangential-acceleration` its full value and the independence node 3;
  `cq4` gives the independence node its full value, `tangential-acceleration`
  3 and `nonuniform-circular-motion` 2; `p1` gives `linear-angular-velocity`
  its full value and `angular-velocity` 2; `p3` gives `angular-acceleration`
  its full value and `tangential-angular-acceleration` 2.

## Views

- Formulas: the six equations of the section already in `chapter.json`, the
  four stated results important and the two recalled from Chapter 6 not.
- Definitions: the ten variables of the section; the three glossary terms.
- Concept map: the six nodes above with their edges into 2.4, 3.1, 6.1 and
  6.2.

## Colour

The page binds angular-rate, angular-acceleration, acceleration, velocity,
position and time, as `ch10/COLOR.md` lists for 10.1: every figure carries
$\kw$ or $\kalpha$ on a slider or reads it out, the two accelerations $\kat$
and $\kac$ share the acceleration hue and are told apart by direction and
label, the rim speed is drawn in the velocity hue, every radius is a
position, and every moving figure states the time. The angle $\theta$ and
the swept angle stay untyped and in ink, as do the mass and radius of the
grindstone in the problem's prose.

## Wanted at chapter level

- variables `θ` → 10.1-uniform-circular-motion
- variables `ω` → 10.1-uniform-circular-motion
- variables `v` → 10.1-uniform-circular-motion
- variables `r_curv` → 10.1-uniform-circular-motion
- variables `Δω` → 10.1-angular-acceleration
- variables `Δt` → 10.1-angular-acceleration
- variables `α` → 10.1-angular-acceleration
- variables `a_t` → 10.1-tangential-acceleration
- variables `a_c` → 10.1-tangential-acceleration
- variables `Δv` → 10.1-tangential-acceleration
- equations `eq-angular-velocity-recalled` → 10.1-uniform-circular-motion
- equations `eq-omega-from-v` → 10.1-uniform-circular-motion
- equations `eq-angular-acceleration` → 10.1-angular-acceleration
- equations `eq-tangential-acceleration` → 10.1-tangential-acceleration
- equations `eq-tangential-from-angular` → 10.1-linear-angular
- equations `eq-angular-from-tangential` → 10.1-linear-angular
- Problem 3 (`p3`, the grindstone) is set here where the book prints it,
  but its angular acceleration comes through torque and moment of inertia,
  which 10.3 introduces; the chapter pass may prefer to move it to 10.3 with
  `source_section: "10.1"`.

Decided in the chapter pass (2026-09-14): every anchor above is written on
its row. Problem 3, the grindstone, is moved to 10.3 as `p12` with
`source_section: "10.1"`, since its angular acceleration comes through the
torque of the friction force and the moment of inertia of a disk, which 10.3
introduces; its hints are rewritten to say so and both sections'
`exercise_notes` record the move. With it gone,
`tangential-angular-acceleration` is tested on this page by no exercise of
its own and by 10.2's yo-yo problem at weight 2; no question is generated.

## Derivations

- The tangential acceleration $a_\text{t} = r\alpha$ (printed block, Linking Linear and Angular Acceleration) · score 2 · built as drv-tangential-acceleration: one node from $a_\text{t} = \Delta v/\Delta t$ through $v = r\omega$ to $\alpha = a_\text{t}/r$; replaces the block's five displayed lines
