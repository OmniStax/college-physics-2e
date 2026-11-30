# Plan: 7.3 Gravitational Potential Energy (m42148)

Source: `source.md`, converted from the CNXML module. Status: built today,
2026-09-11, without a review stop, on Chen's instruction to finish the book
in one job; the per-section stop of rule 2, the plan review of rule 5 and
the user picks of rule 15 are replaced by this file, written before the
section was built and left for review after.

The section where work done against gravity becomes stored energy. Five
numbered figures, 7.5 to 7.9 (four sketches and one photograph), two worked
examples, one boxed take-home investigation, three AP items, two conceptual
questions and six problems, three of them keyed. The chapter carries no
Check Your Understanding box anywhere, so nothing of the book's own is
inline. One page (rule 11).

## Sub-concepts (page headers)

The book gives three titled sub-headers and then runs two examples and a
boxed investigation under the last of them. The two examples each carry an
idea of their own, so they are given blocks of their own (rule 3):

1. `lifting` **Work done against gravity** (book header "Work Done Against
   Gravity": both paragraphs, from climbing stairs to the two pairs of
   rungs on a ladder). Introduces `potential-energy` and
   `pe-reference-level`. The variables $\kPEg$, $m$, $\kg$, $\kh$, $\kW$,
   $\kF$ and $\kd$ and the equation `eq-w-lift` anchor here.
2. `converting` **Converting between potential energy and kinetic energy**
   (book header: the paragraph on releasing the mass, Figure 7.5, the
   definition of $\kdPEg$ and the 0.500-kg cuckoo-clock weight raised
   1.00 m to 4.90 J). Introduces `gravitational-potential-energy`.
   $\kdPEg$, $\kKE$ and the equation `eq-peg` anchor here.
3. `any-path` **Using potential energy to simplify calculations** (book
   header: the paragraph on any path with a change in height $\kh$, the
   look ahead to Newton's universal law of gravity, and Figure 7.6).
   Introduces `path-independence-of-gravity`.
4. `landing` **The force that stops a fall** (Example 7.6, The Force to
   Stop Falling, and the kangaroo photograph its discussion points at).
   Introduces `stopping-force-from-energy`. The example is `ex-landing`.
5. `coaster` **Finding a speed from a height** (Example 7.7, Finding the
   Speed of a Roller Coaster from its Height, with Figure 7.8 inside it;
   the closing paragraph on work that depends only on the end points; and
   the boxed take-home investigation with Figure 7.9). Introduces
   `pe-to-ke`. $\kv$, $\kvo$ and the equations `eq-ke-peg` and
   `eq-v-from-h` anchor here. The example is `ex-coaster`.

Cross references to other chapters are plain text in the book's own
wording: "Uniform Circular Motion and Gravitation" and "Falling Objects",
both of which the converter had flattened to `module:` links. The
references the book makes to its own figures and examples keep the book's
wording, "Figure 7.5", "Example 7.7", so the build links them.

Learning objectives, the section summary, the glossary term and the key
equations come out of the running text into the tables and the views. The
conceptual questions, the problems and the AP items go to the Exercises
document; nothing is inline, since the chapter has no Check Your
Understanding box and neither conceptual question is a short check beside a
passage.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| potential-energy | idea | lifting | the definition of the gravitational potential energy put into the object-Earth system, and why the word system is used |
| pe-reference-level | idea | lifting | the arbitrary zero and the two pairs of rungs of a ladder; the baseball AP item, whose potential energy is unknown |
| gravitational-potential-energy | result, eq-peg | converting | $\kdPEg = m\kg\kh$ and the 4.90 J of the cuckoo-clock weight; the dam, the pyramid, the kookaburra and the pendulum clock |
| path-independence-of-gravity | result | any-path | the television carried up the stairs and hoisted straight up; the conceptual question on lifting a book onto a shelf |
| pe-to-ke | result, eq-ke-peg | coaster | Example 7.7 and both of its parts; the toy car, the downhill skier and the yo-yo |
| stopping-force-from-energy | skill | landing | Example 7.6 and its discussion of the kangaroo |

The section leans on `work` and `joule` (7.1), `work-transfers-energy`,
`kinetic-energy` and `work-energy-theorem` (7.2), `weight` (4.3), and
`acceleration-due-to-gravity` and `free-fall` (2.7); the coverage rows mark
each of them as used where the text uses it.

## Figures

id · replaces · concepts · what moves or still · sliders · headline · graph
· 3D

1. `sim-cuckoo` · replaces Figure 7.5 (a) and (b) · potential-energy, gravitational-potential-energy · value add: the book's two stills become one account, work in, energy stored, energy given to the clock, and the ring's $\kd$ is seen to equal the weight's $\kh$ · arrows: kinematic (the hand's pull on the ring and the weight's own weight, 10 units to the newton, equal while winding) · **moves**: 1.6 s of winding, then 3.4 s of running, the minute hand turning as the clock takes the energy · $\km$ 0.10 to 0.80 kg (default 0.500, mass), $\kh$ 0.20 to 1.25 m (default 1.00, position) · headline: how far the ring has come down and how much is stored, then how much the clock has had · three bars beside the scene on one fixed axis, 0 to 10 J (the sliders reach 9.8 J), values under their names · 2D. Rebuilt 2026-11-30: the earlier drawing had no ring chain, an arrow floating beside the weight and a graph of $\kPEg$ against height that `sim-ladder` already gives.
   works: parts: gabled case with dial; two chains from the case, the weight on the left one and the pull ring on the right one, as in the image; ghost weights at the bottom and the wound position; bracket $\kh$ between the ghosts, bracket $\kd$ beside the ring's travel · flow: winding, ring down and weight up by the same distance; running, the reverse, slowly · must hold: ring travel equals weight travel at every instant; $F$ and $mg$ arrows the same length while winding, $F$ absent while running; work done bar equals stored bar while winding; stored plus given to the clock equals work done while running; the default reads 4.90 N, 1.00 m, 4.90 J · read off the image: (a) $\mathbf{F}$ down on the ring chain, $\mathbf{d}$ on both chains, $h$ between the two weight positions, $m$ on the weight, $E_\text{in} = W$, $W = mgh$; (b) $E_\text{out} = mgh$. The text's numbers: 0.500 kg, 1.00 m, 4.90 J.
2. `sim-ladder` · replaces nothing, so a **Sim** · pe-reference-level · value add: the book's sentence about the first two rungs and the last two, with the zero level movable · arrows: none · **still** · the second climb from a dropdown (rung 2 to 3 up to rung 7 to 8, default 7 to 8; the first climb, rung 1 to 2, is always shown), the zero level 0 to 2.40 m in steps of one rung (position) · headline: where zero is and that each climb still adds 58.8 J · beside the ladder, a bar for each rung on the ladder's own rows: the bar tips never move and the dashed zero line slides under them with its tick labels · 2D. Rebuilt 2026-11-30: the ladder was a small drawing in a blank band and the graph showed one line with two dots.
   works: parts: ladder of eight rungs 0.30 m apart, the 20-kg crate on the upper rung of the second climb, each rung's $\kPEg$ beside it, the zero level dashed across the scene; one bar per rung, brackets between the bar tips of each climb · must hold: every bar tip stays put when the zero moves; every label changes by the same amount; both brackets read 58.8 J at every setting; a rung below the zero reads negative and its bar runs left of the zero line · read off the image: none (no book figure); the text gives only "the first two rungs" and "the last two rungs".
3. `sim-paths` · replaces Figure 7.6 · path-independence-of-gravity · value add: the two journeys run at one speed and a graph of energy gained against distance travelled shows the two lines ending level, far apart; the flat stretches of floor add distance and no energy · arrows: none (nothing is a vector here) · **moves**: one trip, 6.5 s · $\km$ 10 to 30 kg (default 20, mass), $\kh$ 6.0 to 10.0 m (default 9.0, position); the book gives neither a number · headline: distance, height and energy of each set so far, then both totals · graph beside the vertical scene, fixed 0 to 40 m by 0 to 3,000 J · 2D. Rebuilt 2026-11-30: the earlier figure was one flight of stairs beside a pulley with two unlabelled bars; the image is a three-storey building.
   works: parts: building in section with three floors, a flight of eight steps to each (5.0 m along, $h/3$ up), the carrier walking back 5.0 m along each floor to the next flight; pulley on a bracket outside the left wall, rope over it to the person hauling at street level; A at the street, B at the top floor; bracket $\kh$ on the right · flow: carried set up three flights and along three floors to B; hoisted set straight up outside the wall to B · must hold: both sets move at the same speed; the hoisted line is straight with slope $mg$; the carried line is flat wherever the carrier walks a floor; both end on the dashed level $mgh$; the default reads 1,764 J, 9.0 m and 32.5 m · read off the image: A, B, $h$, three flights rising left to right, pulley top left, the person hauling at the foot. No numbers.
4. `fig-kangaroo` · Figure 7.7, the hopping kangaroo · **kept**: the
   discussion of Example 7.6 points the reader straight at it ("A
   kangaroo's hopping shows this method in action. (See Figure 7.7.)") and
   it shows the very thing the passage is about, a landing cushioned by
   bending legs. Photograph, with the book's caption and its credit clause.
   The CNXML gives the image a height and no width, so `widths` is empty
   and the app shows it at its natural size.
5. `sim-landing` · replaces nothing, so a **Sim** · stopping-force-from-energy · value add: the two landings Example 7.6 compares, a hundredfold apart, on one curve · arrows: none; the force runs from 327 N to 6.9 × 10⁵ N, so no arrow could be drawn to one scale and the graph carries it · **moves**: the fall, then the stop slowed down · $\kh$ 0.50 to 3.50 m (default 3.00, position), $\kd$ 0.005 to 0.600 m (default 0.005, position, the two worked landings as special values), $\km$ 40 to 100 kg (default 60.0, mass) · headline: the kinetic energy at the floor, then the force · graph beside: $\kF$ against $\kd$ on ratio scales, 1 mm to 1 m by 100 N to 1 MN, the weight a dashed level, both worked landings labelled with their forces · 2D, one scale of 110 units to the metre, the person 1.75 m tall. Rebuilt 2026-11-30: the person was a few millimetres high in a blank band. The headline no longer says how many times the weight the force is: the book prints "500 times" where its own numbers give 600.
   works: must hold: the default readout is the book's line, 3.53 × 10⁵ N; at 0.500 m it reads 3.53 × 10³ N; hips, shoulders and head sink by $\kd$ to scale and the feet stay on the floor; the bracket $\kd$ is as long as the sink · read off the image: none (no book figure).
6. `sim-coaster` · replaces Figure 7.8 · pe-to-ke, gravitational-potential-energy · value add: the book's track, with its 25 m dip before the level finish 20 m down, and the speed at every point of it; the car is fastest in the dip and the finish speed is the same as if the dip were not there · arrows: kinematic (the car's velocity along the track, 5 units to the m/s) · **moves**: one run from the crest to the finish · $\kvo$ 0 to 10.0 m/s (default 0, velocity, special values 0 and 5.00 for parts (a) and (b)), how far the finish lies below the start, 5.0 to 25.0 m (default 20.0, position) · headline: the car's drop below the start and its speed · graph below on the track's own horizontal scale: speed against position, fixed 0 to 100 m by 0 to 30 m/s, the dip and the finish marked with their speeds, and the run from rest dashed beside it when $\kvo$ is not zero · 2D, one scale both ways, 11 units to the metre. Rebuilt 2026-11-30: the earlier figure drew a single smooth hill, not the book's track, and an energy graph in kilojoules for a mass the example never gives; the mass slider is gone with it.
   works: parts: track over a crest, down into a dip, up to a level run; trestle posts to the ground; dashed start level; a scale of the drop $|h|$ at the left with the car's level read across to it · flow: the car from the crest through the dip to the finish · must hold: drop and speed agree with $v = \sqrt{2g|h| + v_0^2}$ at every point, the readout's substitution included; 22.1 m/s in the dip and 19.8 m/s at the finish from rest; 20.4 m/s at the finish from 5.00 m/s; the graph point is under the car · read off the image: Start, $v_0 = 0$, $h = 25$ m at the dip, $h = 20$ m at the level finish, Finish, $v = ?$.
7. `sim-marble` · replaces Figure 7.9 · pe-to-ke · value add: the investigation done as it is described, a release, a stopwatch over one meter and a point on the plot of $v^2$ against release position · arrows: kinematic (the marble's velocity, 150 units to the m/s) · **moves**: one run in real time, so the stopwatch reads what a stopwatch would · release position $\kd$ 5 to 30 cm (default 10, position, the three positions the text names as special values), the ruler's angle 4° to 10° (default 8°, angle; the book gives none) · headline: where the marble is, then the time over the meter and the speed it gives · graph below, fixed 0 to 30 cm by 0 to 1.2 m²/s², the marble's line solid and $2g|h|$ dashed above it · 2D, 820 units to the metre. Rebuilt 2026-11-30: the earlier figure slid the marble at $\sqrt{2g|h|}$ and said in a note that a real one is 15 percent slower. The marble now rolls without slipping (a solid ball, $a = \tfrac{5}{7}g\sin\theta$), so its $v^2$ is 5/7 of $2g|h|$: still a straight line, which is all the book's last sentence claims.
   works: parts: book at the right, ruler sloping down to the left onto the level surface, as in the image; marks every 5 cm with 10, 20, 30 cm named; one meter of level surface bracketed · flow: the marble down the ruler and leftward across the meter · must hold: the stopwatch starts when the marble reaches the level and stops at one meter; $v$ in the readout is 1.00 m over the time shown; the three hollow points and the filled one lie on the solid line; the solid line is 5/7 of the dashed one · read off the image: the book on the right, the ruler resting on it, the marble shown at the top, part way down, at the foot and out on the level, an arrow down the ruler. No numbers.
Every sketch the section prints is replaced. The one photograph, the
kangaroo, is kept and none is dropped: the section has no splash image.
Two of the section's figures sit inside exercises and are unnumbered, as
the book leaves every figure inside an exercise: the hydroelectric dam of
the first problem and the toy car on its curved track of the fifth. Both
are photographs, so each rides on its exercise card with its alt text and
its caption including the credit clause, as the graph of 2.8 and the paths
of 3.2 do, and neither needs a row of its own in the figures table.

Extra simulations (rule 15), thought through and judged:

- A pair of identical masses, one lifted straight and one dragged up a
  frictionless ramp, with the work done and the force compared: a real
  view, but it is the ramp of 7.5 and the conservative forces of 7.4, and
  the televisions of `sim-paths` already make the path-independence point
  with the book's own scene. Left.
- A drop tower that plots $\kv$ against $\kh$ for several masses at once to
  show the curves lying on top of each other: the readout of
  `sim-coaster` has no mass in it, which is the same point. Left.
- The chapter-wide energy-accounting sim that runs any of the chapter's
  scenes against one bar chart, which `exploration.md` proposes: it belongs
  to no one section, so it is not built here.

None of the extra simulations is built; `sim-ladder` and `sim-landing` are
not extras but the figures rule 14 asks for, since each is the one picture
of an idea the section introduces and neither replaces anything the book
draws.

- 2026-09-15, figure pass (Claude Fable 5.1): `sim-paths` redrawn with `F.silhouette`, both people to the scene's own scale, the climber's front foot on the step above so no body runs through the stairs, the hoister leaning back on the rope, and a television sprite with a bezel, a screen and a stand. `sim-ladder` uses the library crate, no text across it. `sim-landing` blends the standing and crouching silhouettes as the knees give. `sim-cuckoo`, `sim-coaster`, `sim-marble` unchanged.

- 2026-11-30, figure re-examination (Claude Fable 5.2): all six drawn figures rebuilt with the book's images open; the plan lines above are the new ones, each with its `works:` block. Captions cut to what to change and what to watch.

## Exercises

- No Check Your Understanding box anywhere in the chapter, and neither
  conceptual question is a short check beside a passage, so nothing is
  placed inline. All nine items go to the Exercises document.
- 2 conceptual questions, `cq1` and `cq2`, Understand, neither keyed, each
  with an AI-marked suggested approach: `cq1` (fs-id1415865, the coaster
  that rolls 20 m uphill, stops and comes back to the same elevation)
  citing `coaster`, `cq2` (fs-id1759147, whether the work done lifting a
  book onto a shelf depends on the path, the time, the height or the mass)
  citing `any-path`.
- 3 AP items of the section's own. `ap1` (fs-id3349229, the 1.0 kg baseball
  at 10 m/s, keyed (d)), Understand, a graded choice with the book's four
  options, since the book keys it; it turns on the reference level, because
  the potential energy is unknown until a height is named. `ap2`
  (fs-id1258975, the potato at 15.8 m/s and 4.00 m up), Apply, unkeyed, so
  it is kept as an open item with the book's four options printed in the
  prompt and an AI-marked approach, never as a graded choice. `ap3`
  (fs-id2335813, the 120-g yo-yo at 0.9 m/s and how high it rises on Earth
  and on the Moon), Apply, keyed with three numbers, so a multi answer.
- 1 AP item held from 7.4 with `source_section: "7.4"`: `ap4`
  (fs-id2987264, the pendulum clock whose three masses drop 1.3 m in a
  week), Apply, keyed (d), a graded choice. It is $m\kg\kh$ and nothing
  else, which is this section's, so rule 12 sets it here; 7.4's
  `exercise_notes` says so as well.
- 3 problems keyed and kept: `p1` (fs-id1942940, the lake behind the
  hydroelectric dam and the fusion bomb, multi, with the dam photograph on
  its card), `p3` (fs-id1796084, the kookaburra raising a snake and itself,
  multi), `p5` (fs-id2097867, the 100-g toy car coasting 0.180 m up the
  frictionless slope, number, with the toy-car photograph on its card and
  the book's own working as the solution).
- 3 problems left out, having no answer in the book's key: 2
  (fs-id1332867, the Great Pyramid of Cheops), 4 (fs-id2189211, the ratio
  of $\kdPE$ to $\kKEi$ for the coaster) and 6 (fs-id2175922, the downhill
  ski race).
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights (rule 20): `ap1` gives `pe-reference-level` its full value and
  `kinetic-energy` weight 1, since the kinetic energy is one multiplication
  and the point of the item is the unknown potential energy; `ap3` and `p5`
  give `pe-to-ke` the full value and `gravitational-potential-energy`
  weight 2, since the conversion is the work and the expression for the
  potential energy is a step inside it; `cq2` gives
  `path-independence-of-gravity` the full value and
  `gravitational-potential-energy` weight 2.

## Views

- Formulas: the four equations of the section already in `chapter.json`,
  three of them important and the lifting step `eq-w-lift` not.
- Definitions: the eleven variables of the section; the one glossary term,
  gravitational potential energy.
- Concept map: the six nodes above with their thirteen edges into 2.7, 4.3,
  7.1 and 7.2.

## Colour

The page binds energy, position, force, velocity, acceleration and time. The
ladder, the clock, the televisions and the landing draw an energy; every sim
brackets a height, a drop or a distance in the position hue; the clock draws the
hand's pull and the weight, and the landing plots the floor's force; the coaster
and the marble carry a speed, and the marble's stopwatch a time. Mass and the
ladder's rung numbers stay in ink, and the ruler's angle wears the angle hue.

## Wanted at chapter level

- variables `PE_g` → 7.3-lifting
- variables `m` → 7.3-lifting
- variables `g` → 7.3-lifting
- variables `h` → 7.3-lifting
- variables `W` → 7.3-lifting
- variables `F` → 7.3-lifting
- variables `d` → 7.3-lifting
- variables `ΔPE_g` → 7.3-converting
- variables `KE` → 7.3-converting
- variables `v` → 7.3-coaster
- variables `v0` → 7.3-coaster
- equations `eq-w-lift` → 7.3-lifting
- equations `eq-peg` → 7.3-converting
- equations `eq-ke-peg` → 7.3-coaster
- equations `eq-v-from-h` → 7.3-coaster
- The variable row for `d` reads "the distance through which the force
  acts, which for the landing is the distance the knees bend"; it is first
  written in $\kW = \kF\kd = m\kg\kh$ at `lifting` and is the knee bend at
  `landing`, and anchoring it at `lifting`, where the symbol is first
  given its meaning, is the judgement here.

**Decided in the chapter pass, 2026-09-11.** Every anchor asked for above is
written into `ch07/chapter.json`, the eleven variable rows and the four equation
rows, and the judgement on `d` is accepted as the plan argues it: the row is
anchored at `lifting`, where $\kW = \kF\kd = m\kg\kh$ first gives the symbol
its meaning, and not at `landing`, where the same symbol is the knee bend.

Figure pass, 2026-09-28 (Claude Opus 5.5, house style). `sim-ladder` picks its two rungs from two dropdowns rather than two count sliders (rule 26.1). The crate and the bracket glide from the old rung to the new one through `mix`. `sim-landing` marks its two worked landings, 0.005 m and 0.500 m, as dashed circles on the knee-bend slider in place of soft detents.

## Derivations

- Work done against gravity, $\Delta\text{PE}_\text{g} = mgh$ (prose, Work Done Against Gravity) · score 2 · not built: two inline moves, below the hidden bar
- Example 7.6, The Force to Stop Falling · score 3 · not built: a worked example whose lines are all printed and whose score is under the bar
- Example 7.7, the speed from the height, $v = \sqrt{2g|h| + v_0^2}$ · score 2 · not built: a worked example that substitutes into the section's conservation equation
