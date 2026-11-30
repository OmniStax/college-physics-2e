# Plan: 7.5 Nonconservative Forces (m42150)

Source: `source.md`, converted from the CNXML module. Status: built 2026-09-11
without a review stop, on Chen's instruction to finish the book in one job.

The section that lets friction into the energy bookkeeping. Six sketch
figures and no photograph, one boxed take-home investigation, two worked
examples, two AP items, no conceptual question, two problems (one keyed),
and two glossary terms. The PhET note (The Ramp) is dropped per the chapter
config and named in `notes`. The chapter has no Check Your Understanding box
anywhere, so nothing of the book's own goes inline. One page (rule 11).

## Sub-concepts (page headers)

The book prints four headers of its own and the take-home investigation at
the end; the page keeps that order, one block per idea.

1. `path-dependence` **Nonconservative forces and the path taken** (book:
   Nonconservative Forces and Friction; the definitions of a nonconservative
   force, of friction and of thermal energy; Figure 7.13).
2. `mechanical-energy` **How a nonconservative force changes the mechanical
   energy** (book: How Nonconservative Forces Affect Mechanical Energy;
   Figure 7.14, the rock dropped onto a spring beside the rock dropped onto
   the ground).
3. `work-energy` **The work-energy theorem with both kinds of force** (book:
   How the Work-Energy Theorem Applies; the split of the net work, the
   substitution $\kWc = -\kdPE$, both forms of the result, the three signs of
   $\kWnc$; Figure 7.15, the crate pushed up a ramp). The variables $\kWnet$,
   $\kWnc$, $\kWc$, $\kdKE$, $\kdPE$, $\kKEi$, $\kKEf$, $\kPEi$, $\kPEf$ and
   the equations `eq-wnet-split`, `eq-wnc` and `eq-wnc-form` anchor here.
4. `applying` **Applying energy conservation when friction acts** (book:
   Applying Energy Conservation with Nonconservative Forces; Example 7.9, the
   baseball player sliding on the level, with Figures 7.16 and 7.17 folded
   into one figure inside it; Example 7.10, the same player sliding up a
   $5.00^\circ$ slope). The variables $\kff$, $\kd$, $\theta$, $m$, $\kvi$,
   $\kh$ and $\kg$ anchor here.
5. `investigation` **Finding the friction from a stopping distance** (book:
   Making Connections: Take-Home Investigation—Determining Friction from the
   Stopping Distance, kept verbatim as a note, with Figure 7.18).
6. `skier` **The skier for the problems** (the unnumbered figure the first
   problem refers to, copied faithfully; no coverage rows).

Cross references to sections are plain text in the book's own wording
("Conservative Forces and Potential Energy", "Kinetic Energy and the
Work-Energy Theorem", "Take-Home Investigation—Converting Potential to
Kinetic Energy"), as the built chapters write them. The converter's
`[ref:…]` targets are written as the book prints them: Figure 7.13,
Figure 7.14, Figure 7.14(a), Figure 7.14(b), Figure 7.15, Figure 7.16,
Figure 7.18 and Example 7.9. Degree signs are `^\circ`.

Learning objectives, the section summary and the two glossary terms come out
of the running text into the tables and the views; the AP items and the
problems go to the Exercises document.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| nonconservative-force | idea | path-dependence | the definition and the glossary row; Figure 7.13; the rug-and-floor AP item |
| friction-dissipates-mechanical-energy | idea | mechanical-energy | Figure 7.14; the gravel-ramp AP item; the take-home investigation |
| work-by-nonconservative-forces | result, eq-wnc | work-energy | both forms of the relation, the three signs, Figure 7.15; the skier problem |
| solve-with-friction | skill | applying | Examples 7.9 and 7.10; Figure 7.16 + 7.17; the skier problem |

The section leans on `conservative-force`, `mechanical-energy`,
`elastic-potential-energy` and `conservation-of-mechanical-energy` (7.4),
`work-energy-theorem`, `net-work` and `kinetic-energy` (7.2),
`gravitational-potential-energy` and `pe-to-ke` (7.3), `work` (7.1),
`friction` (4.3), `weight-components-on-incline` (4.5) and
`kinetic-friction-magnitude` (5.1); the coverage rows mark each as used or
reinforced where the text leans on it.

## Figures

id · replaces · concepts · value add · arrows · moving or still · sliders and choices · headline · graph · 3D

Re-examined 2026-11-30 (Claude Fable 5.2) with each of the book's images open. The five drawn figures were
rebuilt and the skier went back to the book's image. As a set: `sim-erasure` is path dependence, `sim-spring-ground`
is what a nonconservative force does to mechanical energy, `sim-ramp` is $\kWnc = \kdKE + \kdPE$ with work put in
and taken out, `sim-slide` is the two worked examples, and `sim-cup` is the investigation's plot. No two teach the
same thing, so none was merged or dropped.

1. `sim-erasure` · replaces Figure 7.13 · nonconservative-force · variation by slider: the two paths' lengths and
   the work along each, live · arrows: none · **still**, the work depends on the path's length and on no clock ·
   friction $\kff$ (2 to 10 N, default 8, force) and the detour (0 to 12 cm, default 8, position; dashed circle at
   0, "same path") · "Both erasers go from A to B, but the wandering one rubs 1.6 times as far and does 1.6 times
   the work." · none: two bars of work on one fixed scale, 0 to 10 J (10 N along the longest path, 0.85 m, is
   8.5 J) · 2D. Readout: $\kWfr = \kff\kd$ for each path, one line apiece.
   works: parts · two filled faces, each with a rubbed strip from A (lower left) to B (upper right); (a) straight,
   (b) swinging to each side of the straight line as the book's does · flow · nothing moves · must hold · both
   strips start at A and end at B; the strip takes the face away where it crosses it; with no detour the two
   panels and the two bars are the same; each bar is $\kff$ times that path's length · read off the image ·
   labels A, B, (a), (b); the book gives no numbers, so the straight path is taken as 40 cm and the eraser as 4 cm wide.
2. `sim-spring-ground` · replaces Figure 7.14 (a) and (b) · friction-dissipates-mechanical-energy,
   nonconservative-force · motion the reader would imagine, with each system's energy account kept beside it ·
   arrows: none in the book's image · **moves**: the same 2.00-kg rock falls from the same height above the ground
   in both systems, as the book draws them; the spring (0.80 m long) throws it back to that height and the ground
   stops it · height $\kh$ above the ground (1.5 to 3.0 m, default 2.0, position) and the force constant $\kk$
   (400 to 3,000 N/m, default 900, stiffness) · "The spring is storing 16.8 J and will give it back; the other
   rock is still falling." · none: a stacked bar per system on a fixed 0 to 60 J (2.00 kg at 3.00 m is 58.8 J) · 2D.
   Readout: $\kPEg = \km\kg\kh$ with the numbers.
   works: parts · (a) ground, spring with a plate, rock; (b) ground, rock; a bar per system stacked from $\text{PE}_\text{g}$,
   $\text{PE}_\text{s}$ and KE, and in (b) what is no longer mechanical · flow · both rocks fall together; (a) meets the
   plate first, compresses the spring and is thrown back to the dashed line; (b) lands, dents the ground and stays ·
   must hold · both start on one dashed line; on the spring the rock moves about the point where $\kk x = \km\kg$
   (compression $x_0(1-\cos\omega t) + (v_0/\omega)\sin\omega t$), so the three energies of (a) add up to
   $\km\kg\kh$ at every instant with heights taken from the ground; (a) returns exactly to the line; bar (b) is
   all grey once the rock has landed · read off the image · "System" twice, $\text{PE}_\text{g}$, $\text{PE}_\text{s}$,
   KE + $\text{PE}_\text{g}'$, "Heat, sound, and deformation of ground", "Thud"; no numbers.
3. `sim-ramp` · replaces Figure 7.15 · work-by-nonconservative-forces · both sides of $\kWnc = \kdKE + \kdPE$ as
   bars that end on one line, live as the crate travels · arrows: symbolic (two forces) · **moves**: the 50.0-kg
   crate is pushed 4.00 m up the ramp from 1.00 m/s; it speeds up, or slows and stops where its kinetic energy runs
   out · push $\kFa$ (0 to 600 N, default 400, force), friction $\kff$ (0 to 300 N, default 120, force), angle
   $\ktheta$ (0 to 30°, default 25, angle); dashed circles at level ground and, there, at the push that equals the
   friction (the text's lawn mower) · "After 4.00 m the crate has gained 1,120 J of mechanical energy: 1,600 J from
   the person less 480 J to friction." · none: four bars beside the scene, 450 units to the 2,400 J the hardest
   push does · 2D. The mass slider went: it changed nothing the angle does not. Readout, two lines: $\kWnc =
   \kWapp + \kWfr$ and $\kdKE + \kdPE$, in whole joules that add up as shown.
   works: parts · ramp, crate on it, person behind with both hands on its back face; $F_\text{app}$ up the slope
   onto the back face, $f$ ahead of the crate pointing back down at it, as the book places them · flow · the crate
   and the person climb · must hold · the two force arrows share one scale (0.3 units to the newton); the person's
   bar runs from zero and friction's runs back from its end; the ΔPE bar runs from zero and the ΔKE bar on from its
   end; both pairs end on the dashed line at $\kWnc$ in every state, also when ΔKE is negative · read off the image ·
   labels $F_\text{p}$ and $f$ only (the section's variable is $F_\text{app}$); gravity is "not shown" in the book
   and is not drawn here either.
4. `sim-slide` · **folds Figure 7.16 and Figure 7.17**, eyebrow "Figure 7.16 + 7.17", both images under
   `originals` · solve-with-friction, work-by-nonconservative-forces · the comparison the two examples make, seen
   at once: the same slide on level ground and up the slope, on one distance scale with the graph · arrows:
   symbolic ($f$) and the book's displacement $d$ · **moves**: both players start at $\kvi$ and slide to rest ·
   $\kvi$ (3 to 7 m/s, default 6.00, velocity), $\kff$ (400 to 800 N, default 450, force), $\ktheta$ (0 to 8°,
   default 5.00, angle, dashed circle at 5.00° "Example 7.10"); the mass stays the book's 65.0 kg · "Up the 5.00°
   slope he stops 0.29 m sooner: 128 J of his 1,170 J becomes potential energy, so friction has less to take." ·
   graph below, on the lanes' scale: kinetic energy against distance slid, 0 to 4 m (the longest slide is 3.98 m)
   by 0 to 2,000 J, level solid and slope dashed, each reaching zero under its lane's stop mark · 2D. Readout, two
   lines: $\kd$ on the level and $\kd$ on the slope. Opens on 2.60 m and 2.31 m, the book's two answers.
   works: parts · per lane the ground, the player prone and head first with his arms out ahead, friction along the
   ground behind him pointing back, his velocity; on the slope the book's triangle: baseline, angle and
   $h = d\sin\theta$ · flow · both slide to the right and stop · must hold · each hip stops on its lane's mark,
   which is over the graph's intercept; the two players start together and the one on the slope stops first; the
   friction arrows are equal · read off the image · $d$, $f$ = 450 N, 5°, $h = d \sin 5°$; the book's player
   slides to the left and head first, and the earlier drawing had him feet first.
5. `sim-cup` · replaces Figure 7.18 · friction-dissipates-mechanical-energy, solve-with-friction · the run the
   reader would otherwise have to imagine, and the investigation's plot with the steel marble's line beside the
   glass one's · arrows: kinematic (the marble's) · **moves**: the marble rolls down the ruler, in through the
   hole, and the cup slides to rest · release position (5 to 30 cm, default 10, soft stops at 10, 20, 30;
   position), marble (choice: glass 5 g, steel 16 g), $\mu_\text{k}$ (0.25 to 0.60, default 0.30) · "From the 10 cm
   mark the glass marble pushes the cup 4.2 cm. The steel one has 3.2 times the mass but pushes it only 1.3 times
   as far." · graph below: distance the cup moves against release position, 0 to 30 cm by 0 to 25 cm (the most
   is 20.2 cm) · 2D, 18 units to the centimeter in the whole scene. Readout: $\kd = \km\kg\kh / \mu_\text{k}\kN$,
   with a note that $\kN$ is the weight of the 3-g cup and the marble together. The energy bar went: the readout
   says it.
   works: parts · table; a book; the ruler with its upper end on the book's edge and its lower end on the table at
   the cup's hole; the foam cup upside down on its lip with a hole cut in the side facing the ruler; the marble ·
   flow · marble down the ruler, through the hole, against the far wall; then cup and marble slide together · must
   hold · the hole faces the ruler and the marble passes through it; the cup stands on its lip, wide end down; the
   cup stops at the end of the bracket $d$; $\km\kg\kh = \mu_\text{k}(\km + \km_\text{cup})\kg\kd$, the
   investigation's own assumptions; the plotted lines are straight through the origin · read off the image · no
   labels or numbers; the book props the ruler on a block and rolls the marble to the left, the text names a book,
   and the earlier drawing had the cup lying on its side. The ruler is taken to rise 6.0 cm at its 30-cm mark.
6. `fig-skier` · the unnumbered image the first problem refers to · **reverted to the book's image** (kept image,
   eyebrow "Figure"). The still redraw showed nothing the image does not, and its caption walked through the
   problem's solution. The `skier` referent went with it.

`widths` is empty on `sim-slide`, `sim-cup` and `fig-skier`, since the CNXML gives those images a height only or
no size at all; the other three rows carry the book's widths of 350, 450 and 275.

Extra simulations (rule 15), considered and left: a ledger of the three signs of $\kWnc$ (`sim-ramp` gives all
three), a round trip (`sim-erasure` and `sim-spring-ground` make the point), and one energy account for the whole
chapter (chapter level). None built.

## Exercises

- No Check Your Understanding box; the chapter has none at all, so nothing
  is inline.
- No conceptual question: the book prints none for this section.
- 2 AP items, both the section's own. `ap1` (fs-id1332485, the heavy box
  pushed across the rug or round the smooth floor) is keyed, so it keeps the
  book's four options as a graded choice, Apply, citing `path-dependence`.
  `ap2` (fs-id1974059, design an experiment to measure how well a gravel ramp
  stops a semi) has no key and is kept as an open item with an AI-marked
  suggested approach, Create, citing `applying`.
- 1 problem kept: `p1` (fs-id1838153, the 60.0-kg skier coasting up a 2.50-m
  rise), keyed at 9.46 m/s, Apply, citing `applying`, with the book's figure
  copied into the text as `fig-skier`.
- 1 problem left out, having no answer in the book's key: the car coasting
  up a hill (fs-id1788056), which is named in `notes` and `exercise_notes`.
- Nothing is taken from another section and nothing is held for a later one.
  The two energy-accounting AP items of 7.6 (the dart gun that loses 1 J to
  friction and the rock that falls through air resistance) could be read as
  this section's, since both are
  $\kKEi + \kPEi + \kWnc = \kKEf + \kPEf$; the chapter's exploration leaves
  them in 7.6, which states that equation in its most general form, and this
  section's `exercise_notes` records the judgement. 7.4's conceptual question
  "Define mechanical energy. What is the relationship of mechanical energy to
  nonconservative forces?" is first of all a question about mechanical
  energy, which 7.4 defines, so it stays there.
- No generated questions. Every node of the section carries at least one
  book exercise: `nonconservative-force` has `ap1`,
  `friction-dissipates-mechanical-energy` has `ap2` and `p1`,
  `work-by-nonconservative-forces` has `p1` and `ap2`, and
  `solve-with-friction` has `p1` and `ap2`. The section is thin in exercises,
  and the take-home investigation is the only other practice the book gives.
- Weights: `ap1` turns on the path dependence alone and gives
  `friction-dissipates-mechanical-energy` weight 1; `ap2` is about designing
  the measurement, so `solve-with-friction` and
  `work-by-nonconservative-forces` each take weight 2 beside the full value
  for `friction-dissipates-mechanical-energy`; `p1` turns on the skill and
  gives `work-by-nonconservative-forces` its full value, and
  `kinetic-friction-magnitude` and `friction-dissipates-mechanical-energy`
  weight 2, since the coefficient enters only to give the friction force and
  the dissipation is only named.

## Views

- Formulas: the three equations of the section already in `chapter.json`,
  `eq-wnc` and `eq-wnc-form` important and the split of the net work not.
- Definitions: the sixteen variables of the section; the two glossary terms.
- Concept map: the four nodes above with their edges into 4.3, 4.5, 5.1,
  7.1, 7.2, 7.3 and 7.4.

## Colour

The page binds energy, force, position, velocity, stiffness and
acceleration. Every figure keeps an energy account and states it in the
energy hue, the friction and the push are forces, the distance slid, the
drop height and the release position on the ruler are positions, the
player's starting speed is a velocity, the spring under the rock carries the
one force constant of the section, and $\kg$ is stated in three readouts.
Mass, the angles of the slope and the ramp, the size of the detour and the
coefficient of kinetic friction stay untyped and in ink.

## Wanted at chapter level

- variables `W_net` → 7.5-work-energy
- variables `W_nc` → 7.5-work-energy
- variables `W_c` → 7.5-work-energy
- variables `ΔKE` → 7.5-work-energy
- variables `ΔPE` → 7.5-work-energy
- variables `KE_i` → 7.5-work-energy
- variables `KE_f` → 7.5-work-energy
- variables `PE_i` → 7.5-work-energy
- variables `PE_f` → 7.5-work-energy
- variables `f_fric` → 7.5-applying
- variables `d` → 7.5-applying
- variables `θ` → 7.5-applying
- variables `m` → 7.5-applying
- variables `v_i` → 7.5-applying
- variables `h` → 7.5-applying
- variables `g` → 7.5-applying
- equations `eq-wnet-split` → 7.5-work-energy
- equations `eq-wnc` → 7.5-work-energy
- equations `eq-wnc-form` → 7.5-work-energy

**Decided in the chapter pass, 2026-09-11.** Every anchor asked for above is
written into `ch07/chapter.json`, the sixteen variable rows and the three
equation rows.

Figure pass, 2026-09-28 (Claude Opus 5.5, house style). `sim-ramp` marks the text's third case: a dashed circle on θ at 0 and, while the ramp is level, on the push at the friction's value, where W_nc is zero. `sim-slide` marks level ground and 5.00° on the slope slider as dashed circles in place of detents. Its readout is an `F.morph`: on the level the m g sin θ term leaves the denominator, d = ½ m vᵢ²/f, and it returns as the slope rises (manim-style 14).

## Derivations

- The work done by nonconservative forces (printed block, The Work-Energy Theorem with Both Kinds of Force) · score 2 · built as drv-nonconservative-work: one node from $W_\text{net} = W_\text{nc} + W_\text{c}$ to $\text{KE}_\text{i} + \text{PE}_\text{i} + W_\text{nc} = \text{KE}_\text{f} + \text{PE}_\text{f}$, the skipped expansion of the two changes inserted; replaces the four displayed lines, the prose on Figure 7.15 stays
- Example 7.10, Sliding Up an Incline · score 1 · not built: substitution into the section's equation
