# Plan: 7.2 Kinetic Energy and the Work-Energy Theorem (m42147)

Source: `source.md`, converted from the CNXML module. Status: built
2026-09-11 without a review stop, on Chen's instruction to finish the book
in one job; the per-section stop of rule 2, the plan review of rule 5 and
the user picks of rule 15 are replaced by this file, written before the
section was built and left for review after, as Chapters 1 to 3 did it.

The section where the book stops adding up forces and starts adding up
energy. Two sketch figures (7.3 and 7.4), no photograph, one boxed note
(The Work-Energy Theorem), four worked examples, three conceptual
questions, thirteen AP items and seven problems. The chapter has no Check
Your Understanding box anywhere. One page (rule 11).

## Sub-concepts (page headers)

The book carries two titled headers of its own, Work Transfers Energy and
Net Work and the Work-Energy Theorem, and then runs four examples without
a header between them. Five blocks, one per idea:

1. `transfers` **Work transfers energy** (book: the section's opening two
   paragraphs, the lawn mower, the briefcase carried up the stairs and the
   stone blocks of the pyramids). The reference to Figure 7.2 is 7.1's
   figure and keeps the book's wording, which the build links.
2. `net-work` **Net work and the area under the force-distance graph**
   (book: the definition of net work, ${W}_{\text{net}} = {F}_{\text{net}}d
   \cos\theta$, and the paragraph on Figure 7.3, where the work is the area
   under the $F\cos\theta$ against $d$ graph, whether the force is constant
   or varies). The variables $\kWnet$, $\kFnet$, $\kd$ and $\theta$ and the
   equation `eq-wnet` anchor here.
3. `theorem` **The work-energy theorem** (book: the package on the roller
   belt of Figure 7.4, the four forces and which of them do work, the
   derivation through Newton's second law and ${v}^{2} = {v_0}^{2} + 2ad$,
   and the boxed note). The variables $\kFa$, $\kff$, $\kN$, $m$, $\ka$,
   $\kv$ and $\kvo$ and the equations `eq-wnet-parallel`, `eq-wnet-mad` and
   `eq-wet` anchor here.
4. `kinetic-energy` **Kinetic energy** (book: the paragraph that names
   $\tfrac{1}{2}m{v}^{2}$ the translational kinetic energy, the paragraph on
   the square of the speed, and Example 7.2, the kinetic energy of the
   package). $\kKE$ and `eq-ke` anchor here; the example is
   `ex-package-ke`.
5. `worked` **Finding a work, a speed and a distance from energy** (book:
   Examples 7.3, 7.4 and 7.5 — the net work found twice, the speed at the
   end of the push and the distance the package coasts — and the closing
   paragraph on why solutions through energy are shorter). $\kWapp$,
   $\kWfr$, $\kWgr$, $\kWN$ and $\kWtot$ anchor here; the examples are
   `ex-net-work`, `ex-speed` and `ex-distance`.

The concept map makes kinetic energy a prerequisite of the work-energy
theorem, and the page introduces them the other way round, because the
book derives the theorem first and only then names the quantity it
changes. The prose is the book's and keeps its order.

Cross references to other chapters are plain text, as the chapter config
decided: "Dynamics: Force and Newton's Laws of Motion" and "Motion
Equations for Constant Acceleration in One Dimension". The converter
flattened the aircraft-carrier problem's link to `[m42151](module:m42151)`
and the opening paragraphs' links to `[m42146](module:m42146)`; the CNXML
target ids say the book prints Table 7.1 and Figure 7.2, so those are what
the text writes.

Learning objectives, the section summary and the three glossary terms come
out of the running text into the tables and the views.

## Concept nodes (already in `book.json`)

| id | kind | introduced in | evidence |
|---|---|---|---|
| work-transfers-energy | idea | transfers | the opening paragraphs; conceptual questions 1 and 2 |
| net-work | idea, eq-wnet | net-work | the definition of net work; Figure 7.4's four forces; Example 7.3 |
| work-as-area | result | net-work | Figure 7.3(a) and (b); the crane AP item held from 7.1; the Critical Thinking item held from 7.9 |
| kinetic-energy | result, eq-ke | kinetic-energy | the definition; Example 7.2; problems 1 and 2 |
| work-energy-theorem | result, eq-wet | theorem | the derivation and the boxed note; Examples 7.4 and 7.5; problems 3 to 7; the rocket-payload AP item held from 7.1 |
| speed-from-work-energy | skill | worked | Examples 7.4 and 7.5; problems 4 to 7 |

`kinetic-energy` was a placeholder pointing at this section since Chapter
16 was built and is now this section's own. The section leans on `work`,
`work-sign` and `joule` (7.1), `net-external-force` and
`newtons-second-law` (4.3), `kinetic-friction` (5.1), `v-squared` (2.5),
`instantaneous-speed` (2.3) and `mass` (4.2), all of which the coverage
rows mark as used where the text uses them.

## Figures

id · replaces or Sim · concepts · what moves or still · sliders · headline
· graph · 3D

1. `sim-area` · replaces Figure 7.3 (a) and (b), which are two parts of one
   number and so are one row, not a fold · work-as-area, net-work ·
   **still**: the idea has no time in it. The picture answers its sliders —
   how hard the force pushes at the start, how hard at the end, and how far
   it acts — and nothing travels and nothing accumulates as a clock runs, so
   it registers no cycle and carries no transport (rule 14) · the force at
   the start of the push $\kF$ (0 to 200 N, default 115, force), the force
   at the end (0 to 200 N, default 115, force), the distance $\kd$ (0.2 to
   2.0 m, default 0.800, position) · "The force component holds at 115 N
   through 0.800 m, so the area under the line is 92.0 J of work." and, when
   the two forces differ, "The force component climbs from 40 N to 190 N over
   0.800 m, and the eight strips add to 92.0 J of work." · the graph is the
   figure: $F\cos\theta$ against $d$ on fixed axes of 0 to 2.0 m by 0 to
   200 N, the area under the line shaded in the energy hue, and, when the
   force varies, cut into eight strips, one of them marked $W_i$ over its own
   $d_i$ · 2D, since a force and the distance it acts through lie in the
   plane of the graph. Labels are on: the frame, the area's value and the one
   marked strip, which is four of them and none of them moving. Readout:
   $\kW = (F\cos\theta)\kd$ with the numbers when the force is constant, and
   the sum of the strips when it is not. Draws force, position, energy.
   Defaults are the net force and the distance of Example 7.3, so the figure
   loads showing the 92.0 J of the package.
2. `sim-package` · replaces Figure 7.4 · net-work, work-energy-theorem,
   kinetic-energy, speed-from-work-energy · **moves**: the idea has a time
   in it, since the package accelerates from ${v}_{0}$ to $v$ while the net
   force acts and the kinetic energy accumulates as it goes, so the figure
   runs the push once per loop and takes the scrubber · the applied force
   $\kFa$ (40 to 200 N, default 120, force), the friction force $\kff$ (0 to
   30 N, default 5.00, force), the distance of the push $\kd$ (0.2 to 2.0 m,
   default 0.800, position), the initial speed $\kvo$ (0 to 3 m/s, default
   0.500, velocity) · "After 0.52 m the net force has done 59.4 J, so the
   package carries 63.2 J and moves at 2.05 m/s." · graph below the strip:
   the kinetic energy against the distance traveled on fixed axes of 0 to
   2.0 m by 0 to 150 J, a straight line of slope ${F}_{\text{net}}$ rising
   from ${\text{KE}}_{0}$, with the initial value hollow, the current value
   filled and a bracket between them for the net work · 2D. Both force arrows
   are drawn to one fixed length to the newton, 190 units at the slider's own
   200 N, so the longest arrow still stops short of the right-hand edge
   wherever the package has got to. Labels are on: six of them, each beside
   its own arrow, and none crowds another at any setting. Readout: the work-energy theorem with the live numbers;
   the small line gives the distance the package would coast once the push
   stops, which is Example 7.5. Draws force, position, velocity, energy.
   Defaults are the book's 120 N, 5.00 N, 0.800 m and 0.500 m/s on a 30.0-kg
   package, so the figure loads on Examples 7.2 to 7.5.
3. `sim-ke` · Sim, replacing nothing in the book · kinetic-energy ·
   **still**: kinetic energy is a property of a speed, not of a history, so
   the figure answers its two sliders and nothing runs · the mass $m$ (10 to
   2000 kg, default 900, ink, since mass is untyped) and the speed $\kv$ (0
   to 40 m/s, default 27.8, velocity) · "At 27.8 m/s a 900 kg body carries
   348 kJ, four times the 86.9 kJ it carries at half that speed." · the graph
   is the figure: $\text{KE}$ against $\kv$, the parabola $\tfrac{1}{2}mv^2$
   with the current speed filled and half that speed hollow, and two bars
   beside it so the factor of four can be seen rather than read. The axes are
   fixed from the default state, 0 to 40 m/s by 0 to 400 kJ, since the slider
   maxima would leave the 348 kJ of the default in a fifth of the box; a
   heavier or faster body runs off the top, where the curve stops at the edge
   and the value is read off a pinned marker · 2D. Labels are on: four of
   them, two on the curve and two under the bars. Readout: $\kKE = \tfrac{1}{2}m\kv^2$ with the numbers; the small line
   states the ratio. Draws velocity, energy.

The section has no photograph to keep or drop. Three figures sit inside
exercises and are unnumbered, as the book leaves every figure inside an
exercise: the lawn mower of conceptual question 1, the crane's
force-distance graph of the AP item held from 7.1, and the $W$ against $x$
graph inside the solution of the Critical Thinking item held from 7.9. Each
rides on its own exercise card rather than in the narrative, as 2.8's
graphs and 4.5's diagrams do, so none of them is a row of the figures table;
the two prompts carry theirs as the card's `figure` and the Critical
Thinking solution carries its graph inline, as 2.8's Check Your
Understanding answer does.

Extra simulations (rule 15). Thought about first, then judged:

- **Built: `sim-ke`.** The two required figures both draw the kinetic
  energy against a distance, where it rises in a straight line; neither
  shows it against the speed, and the square of the speed is the one thing
  the text stops to insist on ("a car traveling at 100 km/h has four times
  the kinetic energy it has at 50 km/h, helping to explain why high-speed
  collisions are so devastating"). Two of the section's problems compare a
  truck with an astronaut and an elephant with a sprinter, which is the same
  comparison. A parabola with the half-speed point marked beside it gives
  the reader that factor of four at a glance, which no other figure here
  does, so it earns its place.
- Left: the package coasting to rest after the push (Example 7.5). It is
  the same scene and the same theorem with the sign of the work reversed,
  and 19.2 m of coasting beside 0.800 m of pushing leaves the push
  invisible. `sim-package` states the coasting distance in its readout
  instead.
- Left: a force turned through the angle $\theta$ while the displacement
  stays put, to show the work change sign as the angle passes 90°. Three of
  the AP items turn on exactly that, but it is $W = Fd\cos\theta$, which is
  7.1's own figure, and repeating it here would say nothing new.
- Left: a cart round a loop-the-loop with gravity doing work on it, which
  two AP items describe. It needs the potential energy of 7.3 and the
  vertical circle of 6.3 to be honest, and without them it would be a
  drawing of an answer rather than a figure of this section.
- Left: an energy account that runs any of the chapter's scenes and keeps
  one bar chart of every kind of energy beside it. It belongs to the whole
  chapter rather than to this section, and `exploration.md` leaves it for a
  later pass.

- 2026-09-15, figure pass (Claude Fable 5.1): `sim-package` gets a package that reads as one, a cardboard box seen a little from above with taped flaps and a shipping label, no word on it; the applied-force label sits clear of the box faces and the friction arrow has a floor length so 5 N still shows. The start marker sits on the belt rather than in the air. `sim-ke` speed labels dropped clear of the bar baseline. `sim-area` unchanged.

## Figure re-examination, 2026-11-30 (Claude Fable 5.2)

The three plan lines above describe the first build. These replace them.

1. `sim-area` · Figure 7.3 · work-as-area, net-work · value add: variation.
   The first build let the force only hold or ramp and always cut eight
   strips, so the strips never showed anything a trapezoid does not. Now a
   choice of how the force varies (steady, rising, builds and fades), its
   greatest value (20 to 200 N, default 115), the distance (0.20 to 1.00 m,
   default 0.80) and the number of strips (1 to 16, default 6, the count in
   the book's part (b)). Each strip is as tall as the force at its middle;
   one is named with its own product, as the book names one. The headline
   and the second readout line set the strips' sum beside the area under
   the curve · arrows: none · still · graph alone, axes fixed at 0 to 1.0 m
   by 0 to 200 N · 2D.
   works: read off the image · (a) a horizontal line at "F cos θ" over a
   width d, the rectangle under it shaded, "Area = F cos θ × d = Fd cos θ =
   work = W"; (b) a straight rising line, six strips under it whose flat
   tops cross the line at mid-strip, one strip shaded and named
   "W_i = (F cos θ)_i(ave) d_i" with its width d_i, and "W = ΣW_i = total
   area under curve". No numbers on either. must hold: opens on 115 N by
   0.80 m = 92.0 J (the net force and distance of Example 7.3); every strip
   top crosses the force at its middle; for the steady and the rising force
   the sum equals the area at every strip count; for the curved force the
   sum is above the area and closes on it as strips are added (one strip
   92.0 J against 61.3 J, sixteen 61.4 J).
2. `sim-package` · Figure 7.4 · net-work, work-energy-theorem,
   kinetic-energy, speed-from-work-energy · value add: flow and variation.
   The first build drew a small box in a wide blank band, the weight and
   normal arrows shorter than the push, and a kinetic energy line whose
   slope the reader had to take on trust. Now the four forces are drawn to
   one scale (0.6 units to the newton), the push at the left face and the
   friction at the right as the book has them, the weight and the normal
   force under the belt. Under the belt, on the belt's own distance scale,
   the two forces along it are plotted against distance and the area each
   has swept is its work (Example 7.3, the net work found from the separate
   works); four bars add the starting kinetic energy, the work of the push
   and the work of friction to the kinetic energy now (Examples 7.2 and
   7.4). The note gives the coasting distance of Example 7.5 · arrows:
   kinematic (the package moves along the belt) · moving, one push per loop
   · sliders F_app 40 to 160 N (120), f 0 to 30 N (5.00), d 0.20 to 1.00 m
   (0.800), v₀ 0 to 1.5 m/s (0.500) · graph below, aligned with the belt ·
   2D.
   works: parts · a package "m = 30.0 kg" on a row of rollers; F_app = 120 N
   arriving at its left face; f = 5.00 N arriving at its right face; w down
   and N up under the belt; a displacement arrow d = 0.800 m to the right.
   flow: the package moves right along the belt, speeding up. must hold:
   w and N the same length and 294/120 of the push arrow; at the end of the
   default push W_app = 96.00 J, W_fr = −4.00 J, W_net = 92.00 J, KE =
   95.75 J from 3.75 J, v = 2.53 m/s, coasting 19.2 m; the swept edge of
   both areas stands under the package's centre at every instant; the last
   bar is as tall as the first three leave it. read off the image: the
   labels above; the alt text agrees.
3. `sim-ke` · Sim · kinetic-energy · kept and fixed. The body is now the
   car of the book's sentence (100 km/h against 50 km/h; 900 kg is the car
   of the section's bumper problem), the mass and speed sliders stay inside
   the fixed axes (600 to 1200 kg, 0 to 36 m/s, 0 to 800 kJ), the speed
   slider catches at 50 and 100 km/h, and the two bars stand on the graph's
   own scale with the tall one cut into four blocks the size of the short
   one. must hold: 348 kJ and 86.9 kJ at the defaults; the three cuts in
   the tall bar are at one, two and three times the short bar at every
   setting.

## Exercises

- Nothing of the book's own is inline, since the chapter prints no Check
  Your Understanding box anywhere. Conceptual question 2 ("Work done on a
  system puts energy into it... Give an example for each statement") is a
  plain Understand check on the passage it follows, so it is set inline
  after `transfers`, as the chapter config allows and as 4.3 did with its
  two shortest questions.
- 3 conceptual questions, `cq1` to `cq3`, Understand, none keyed, each with
  an AI-marked suggested approach. `cq1` carries the book's lawn-mower
  figure on its card.
- 13 AP items, `ap1` to `ap13`, in the book's order. Six are keyed
  (`ap2`, `ap4`, `ap6`, `ap8`, `ap10`, `ap12`) and carry the book's own
  answer as an open solution. Seven are not, and each is kept as an open
  item with its options as the book prints them and an AI-marked suggested
  approach, as rule 13 and the 2.5, 3.1 and 4.1 precedents do.
- 2 AP items taken from 7.1 with `source_section: "7.1"`, as the chapter's
  exploration asks: `ap-rocket` (fs-id2527597, the force a rocket engine
  exerts on a 3.0-kg payload, read off a table of distance against final
  velocity) is the work-energy theorem and nothing else, and `ap-crane`
  (fs-id2714107, the total work as the force ramps up, holds and winds down
  over 60 m) is the work under a force-distance graph, which is Figure
  7.3's. Both are keyed by the book, so both are graded choice items with
  the book's options; the rocket item carries its table in the prompt and
  the crane item its graph on the card.
- 1 Critical Thinking item taken from 7.9 with `source_section: "7.9"`:
  `ct1` (exer-86622, two boxes released by two pistons) turns on the work
  done by a varying force as the area under a force-distance graph and on
  the work-energy theorem, both of them this section's. It is keyed, and
  the graph of $W$ against $x$ that the book prints in part (c) of the key
  goes with it, inside the solution.
- 4 problems keyed and kept: `p1` (the truck against the astronaut in
  orbit, the ratio 1/250), `p3` (the kinetic energy of the aircraft carrier
  of Table 7.1, $1.1\times10^{10}$ J), `p5` (the bumper that collapses
  0.200 m, $2.8\times10^{3}$ N) and `p7` (the sprinter against a headwind,
  102 N).
- 3 problems left out, having no answer in the book's key: 2 (fs-id1628939,
  the elephant and the sprinter), 4 (fs-id2075342, the car stopped in 120 m
  and against an abutment) and 6 (fs-id2126703, the boxing glove). Named in
  `notes` and `exercise_notes`.
- Left with their own sections: 7.1's spring AP item (fs-id2713956) needs
  ${\text{PE}}_{s}$ and goes to 7.4, and the two mechanical-energy AP items
  of this section (`ap9`, fs-id1130691, and `ap10`, fs-id1353464) name
  mechanical energy, which 7.4 defines, but each is the same question about
  the sign of the work as the rest of this set and each is answered from the
  work-energy theorem alone, so both stay here, as the exploration judged.
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights (rule 20): `p1` and `p3` turn on the kinetic energy alone;
  `ap-crane` and `ct1` give `work-as-area` the full value and
  `work-energy-theorem` less, since the area is the work the question asks
  for; `cq1` and `cq2` give `work-transfers-energy` the full value and
  `net-work` less; the items that only ask whether the kinetic energy rises
  or falls give `work-energy-theorem` the full value and `net-work` less.

## Views

- Formulas: the five equations of the section already in `chapter.json`,
  `eq-wnet`, `eq-ke` and `eq-wet` important and the two derivation steps
  not.
- Definitions: the seventeen variables of the section; the three glossary
  terms (net work, work-energy theorem, kinetic energy).
- Concept map: the six nodes above with their edges into 2.3, 2.5, 4.2,
  4.3, 5.1 and 7.1.

## Colour

The page binds force, position, velocity and energy. Every figure colours
an energy: the shaded area of `sim-area`, the kinetic energy axis and the
net-work bracket of `sim-package`, the parabola and the two bars of
`sim-ke`. Force is on four sliders and on the four arrows of the package.
Position is on the distance slider of two figures and on the bracket under
the belt. Velocity is on the initial-speed slider, on the velocity arrow of
the package and on the speed axis of `sim-ke`. Mass, the angle $\theta$
between the force and the displacement, and the times the headlines state
stay in ink; time is not coloured anywhere on the page, since nothing draws
it.

## Wanted at chapter level

- variables `W_net` → 7.2-net-work
- variables `F_net` → 7.2-net-work
- variables `d` → 7.2-net-work
- variables `θ` → 7.2-net-work
- variables `m` → 7.2-theorem
- variables `a` → 7.2-theorem
- variables `v` → 7.2-theorem
- variables `v0` → 7.2-theorem
- variables `F_app` → 7.2-theorem
- variables `f_fric` → 7.2-theorem
- variables `N` → 7.2-theorem
- variables `KE` → 7.2-kinetic-energy
- variables `W_app` → 7.2-worked
- variables `W_fr` → 7.2-worked
- variables `W_gr` → 7.2-worked
- variables `W_N` → 7.2-worked
- variables `W_total` → 7.2-worked
- equations `eq-wnet` → 7.2-net-work
- equations `eq-wnet-parallel` → 7.2-theorem
- equations `eq-wnet-mad` → 7.2-theorem
- equations `eq-wet` → 7.2-theorem
- equations `eq-ke` → 7.2-kinetic-energy
- symbols `F_fr` with LaTeX `F_{\text{fr}}`, type `force` and macro
  `\kFfr`. The book writes the friction force of this section as $f$
  everywhere except in Example 7.3, where it once writes
  ${F}_{\text{fr}}$; the `f_fric` row covers the first spelling and there
  is no row for the second, so the text sets that one occurrence in plain
  LaTeX and it stands in ink where every other force on the page is
  coloured. A row would colour it. This is a book-level table, so the
  chapter pass decides whether it is worth one symbol for one appearance.

**Decided in the chapter pass, 2026-09-11.** Every anchor asked for above is
written into `ch07/chapter.json`, the seventeen variable rows and the five
equation rows.

The symbol `F_fr` is worth its row, so it was added to `book-rows.json` with the
LaTeX `F_{\text{fr}}`, the type `force` and the macro `\kFfr`, and merged. The
book writes the friction force of this section as $f$ everywhere but once, and
that one occurrence sat in ink in the middle of Example 7.3 while the applied
force, the normal force and the weight around it were all coloured, which reads
as a mistake rather than as a distinction. Solution (b) of Example 7.3 now
writes $\kFfr$, and the symbol is one row for one appearance, which is what the
rule that every coloured symbol has a row asks for.

The card for `cq2` had nowhere to render: the item is placed inline after the
span `transfers`, and `text.html` carried no host for it. A
`<div class="exercises" data-place="transfers"></div>` now closes that section,
where 7.7 and the other sections of the chapter put theirs.

Figure pass, 2026-09-28 (Claude Opus 5.5, house style). `sim-area`, value add: the rectangle becomes its strips (manim-style 8, 11, 16). Each force slider carries a dashed circle at the other's value, which is the steady case. Across it the eight strips are always drawn, their dividing lines fading in as the force begins to vary and out as it steadies, so the rectangle splits and closes up rather than cutting between two pictures. The labels of the two cases cross-fade over 0.9 s, and the readout W = (F cos θ) d bends into W = Σ (F cos θ)ᵢ dᵢ through an `F.morph` keyMap. Still: no clock.

## Derivations

- The work-energy theorem (printed block, Net Work and the Work-Energy Theorem) · score 3 · built as drv-work-energy-theorem: three nodes, the net-work line (Newton's second law) and the kinematic line (solved for $a$) joined; replaces the block's four displayed lines, the boxed note stays as printed
