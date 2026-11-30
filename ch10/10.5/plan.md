# Plan: 10.5 Angular Momentum and Its Conservation (m42182)

Source: `source.md` (converted from CNXML). Status: begun and cut off, then
resumed and finished 2026-09-14 without a review stop, on Chen's instruction to finish the book in waves; the plan is
left here for review after, as `ch10/config.md` records.

The section that gives rotation its momentum. Four worked examples (10.11 the
Earth, 10.12 the lazy Susan, 10.13 the kick, 10.14 the skater), four
narrative figures (10.23 to 10.26), one of them a photograph, five more
figures inside exercises (10.27 to 10.31), two Making Connections boxes, one
book header ("Conservation of Angular Momentum"), one keyed Check Your
Understanding box, ten AP items of its own and eight taken from 10.3 and
10.6, thirteen conceptual questions and seven problems, three of them keyed.
One page (rule 11).

## Sub-concepts (page headers)

1. `angular-momentum` **Angular momentum, the rotational analog of linear
   momentum** (book: the opening questions, the definition $\kL = \kI\kw$,
   the units, the Making Connections box, Example 10.11). The variables
   $\kL$, $\kI$, $\kw$, $M$ and $R$ and the equation `eq-angular-momentum`
   anchor here.
2. `torque-and-angular-momentum` **Torque changes angular momentum** (book:
   the merry-go-round paragraph, $\text{net}\;\ktau = \kdLang/\kdt$ as the
   rotational form of Newton's second law, Example 10.12 with Figure 10.23,
   Example 10.13 with Figure 10.24, the Making Connections: Conservation
   Laws box). $\ktau$, $\kdLang$, $\kdt$ and
   `eq-torque-changes-angular-momentum` anchor here.
3. `conservation` **Conservation of Angular Momentum** (the book's own
   header, kept: why Earth keeps spinning, tidal friction, the derivation
   from $\text{net}\;\ktau = 0$ to $\kL = \kLprime$). $\kLprime$ and
   `eq-conservation-of-angular-momentum` anchor here.
4. `skater` **The spinning skater: a smaller moment of inertia means a
   faster spin** (book: the skater paragraph, $\kI\kw = \kIprime\kwprime$,
   Figure 10.25, Example 10.14 with its rotational kinetic energies).
   $\kIprime$, $\kwprime$, $\kKErot$, $\kKErotprime$ and
   `eq-spin-rate-from-inertia` anchor here.
5. `collapse` **Tornadoes, the Solar System and a floating astronaut**
   (book: the paragraph on tornadoes and the birth of the Solar System,
   Figure 10.26, the paragraph on human motion and the astronauts). The
   Check Your Understanding box is set inline after this span.

The book's cross references are plain text: "Uniform Circular Motion and
Gravitation" as the book prints it, and Figure 10.12 of 10.3 for the sphere's
moment of inertia. The symbols the page colours are the ones it binds (see
Colour): $F$, $r$, $r_\perp$, $M$, $R$, $m$, $v$, $p$, $\alpha$ and $\theta$
stay in plain LaTeX. The Earth example's $M$ and $R$ are untyped in ink, as
the chapter's colour plan says of masses; $R$ has a position row in the
chapter's variables and the anchor below sends it to this page in ink.

Learning objectives, section summary and glossary come out of the running
text into the views.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| angular-momentum | idea | angular-momentum | glossary (angular momentum); Example 10.11; problems 1, 3; AP 1, 3, 9; the lever items from 10.3; the seesaw item from 10.6 |
| torque-changes-angular-momentum | result | torque-and-angular-momentum | Examples 10.12 and 10.13; AP 1, 2, 3, 4; the Ferris wheel from 10.3; the cyclist, screwdriver, fan and door from 10.6 |
| conservation-of-angular-momentum | result | conservation | glossary (law of conservation of angular momentum); CQ 1, 4, 5, 9, 10, 13; AP 6, 10 |
| spin-rate-from-moment-of-inertia | result | skater | Example 10.14(a); CQ 2, 3, 7, 11; AP 5, 7, 8; problem 5 |
| work-done-in-pulling-in | idea | skater | Example 10.14(b) and its discussion; CQ 6 |

The section leans on `linear-momentum`, `impulse` and
`newtons-second-law-momentum` (8.1 and 8.2), `conservation-of-momentum` and
`isolated-system` (8.3), `torque` (9.2), `moment-of-inertia` and
`mass-distribution-and-inertia` (10.3), `rotational-kinetic-energy` (10.4),
`work` and `work-transfers-energy` (7.1 and 7.2), and `angular-velocity`
(10.1), which the coverage rows mark as used where the text uses them.

## Figures

id · replaces · concepts · value add · motion · sliders · headline · graph · 3D

Re-examined 2026-11-30 (Claude Fable 5.2) with the book's images open. All four drawn figures are rebuilt;
the earlier lines are replaced, and what still holds of them is kept below.

1. `sim-lazy-susan` · replaces Figure 10.23 (the partygoer and the lazy Susan) ·
   torque-changes-angular-momentum, angular-momentum · value add: flow by animation and variation by
   slider. The book's still shows one force arrow at the rim; here the reader sees the angular momentum
   climb while the hand pushes and stay put once it lets go, and, on a second graph under the first, that
   the tray's moment of inertia changes the angular velocity it ends with but not the angular momentum ·
   arrows: kinematic (the force at the rim, the turning it produces) · **moves**: the tray, seen from
   above and large, starts at rest; the hand pushes along the rim for $\kdt$ and draws back; the tray
   coasts. One clock for the whole loop (1.0 s of model time at one rate, so the tray is never seen to
   jump in speed when the hand lets go), with the scrubber · sliders: the force $\kF$ of the push
   (0.5 to 4.0 N, default the book's 2.50, force), how long it lasts $\kdt$ (0.05 to 0.30 s, default
   0.150, time), the tray's $\kI$ (0.05 to 0.30 kg·m², default the book's disk ½(4.00 kg)(0.260 m)² =
   0.135, rotational-inertia); the radius is the book's 0.260 m, fixed · headline: "A push of 2.50 N for
   0.150 s leaves the tray with 0.0975 kg·m²/s, and it coasts at 0.721 rad/s." · graphs beside, stacked on
   one time axis: $\kL$ against $t$ (0 to 1.0 s, 0 to 0.30 kg·m²/s) and $\kw$ against $t$ (0 to 2.0
   rad/s), a ramp and then a level each, a point past the top pinned · 2D. Readout, three lines as the
   book's solution runs: net τ = rF, ΔL = (net τ)Δt, ω = L/I, each with its numbers; it gives the end
   of the push, so it is full at first paint.
   works: parts: a round tray on a central pivot, seen from above, food standing on it (a cut cake, a
   bottle, grapes, a bowl of dip ringed with vegetable sticks, as the book's tray carries) and turning
   with it; the radius r from the pivot to the point on the rim where the hand pushes; the hand lying
   along the rim with its fingers at that point; the force F from the hand, tangent to the rim and so
   perpendicular to r · flow: F acts along the rim for Δt, the tray turns the way F points at that
   point (F to the left at the near edge: clockwise from above), then the hand is off and the tray turns
   at a steady rate · must hold: F is perpendicular to r and touches the rim where r ends; the tray
   turns the way F pushes; the tray's angle is ½αt² during the push and grows at the steady ω after,
   continuous in angle and in rate; L(t) is a straight ramp of slope rF that ends at Δt and is level
   after; ω(t) = L(t)/I at every instant; changing I moves only the ω graph; at the defaults the readout
   gives the book's 0.650 N·m, 0.0975 kg·m²/s and 0.721 rad/s · read off the image: F (a leftward arrow
   on the hand, at the near rim), r (a line from the centre dot to that point); no numbers in the image,
   the numbers are Example 10.12's (F = 2.50 N, r = 0.260 m, Δt = 0.150 s, M = 4.00 kg). The alt text
   says the same.
2. `sim-kick` · replaces Figure 10.24 (the leg and the knee) · torque-changes-angular-momentum,
   rotational-kinetic-energy · value add: flow by animation and variation: the book's still shows the
   leg hanging; here it swings, turning faster all the way, and the graph shows its rotational kinetic
   energy climbing in a straight line against the angle, which is the work the torque does · arrows:
   kinematic (the muscle's pull, the leg's turning) · **moves**: one kick per loop, with the scrubber ·
   sliders: the muscle's force $\kF$ (500 to 3000 N, default the book's 2000, force; the lever arm stays
   the book's 2.20 cm), $\kI$ of the lower leg (0.50 to 3.00 kg·m², default 1.25, rotational-inertia),
   the angle of the kick $\ktheta$ (0.20 to 1.50 rad, default the book's 1.00, angle) · headline: live,
   time, angle, rate and energy · graph beside: $\kKErot$ against $\ktheta$ in radians (0 to 1.5 rad, 0
   to 100 J; the sliders reach 99 J), a straight line of slope net τ · 2D. The leg is drawn as the book
   draws it, large and from the side (thigh level, the lower leg hanging from the knee), not as a small
   seated stick figure on a bench: the bench, the floor and the body are gone. Readout, the book's three
   steps: α = net τ/I = r⊥F/I, ω² = 2αθ, KE_rot = ½Iω², for the end of the kick.
   works: parts: the thigh, level, cut off at the left edge as the book's image is; the upper leg muscle
   lying along the top of the thigh; its tendon passing over the front of the knee to the top of the
   shin; the knee joint, the pivot; the lower leg (shin and foot) hanging from the knee, the body whose
   I is given · flow: the muscle pulls the tendon back along the thigh (F), the tendon passes a small
   distance r⊥ in front of the pivot, so the lower leg swings forward (toes leading) about the knee
   from rest · must hold: the leg starts vertical ("the leg is vertical so that its weight does not
   create a torque"); F points along the thigh toward the hip, at the knee; the lower leg turns about
   the knee and forward; the angle arc is measured from the hanging position; ω = √(2αθ) and KE = ½Iω²
   = (net τ)θ at every frame, so the moving point stays on the dashed line; defaults give 44.0 N·m,
   35.2 rad/s², 70.4 rad²/s² and 44.0 J · read off the image: "F" on a short arrow at the front of the
   knee pointing back up the thigh; "r⊥ = 2.20 cm" pointing at the knee; "I = 1.25 kg·m²" on a dashed
   box round the lower leg and foot; "Femur" on the thigh bone; the muscle shown red along the top of
   the thigh. The alt text calls r the "radius of curvature of the knee" and the arrow a
   counterclockwise torque; the image has a force F and a lever arm r⊥, and those are drawn. r⊥ is
   drawn larger than scale (2.20 cm against a 45 cm shin would be a hair), as the book also draws it.
3. `fig-skater` · keeps Figure 10.25 (the skater's two poses) as a
   photograph · spin-rate-from-moment-of-inertia · the text points at it
   twice ("as seen in Figure 10.25", "such as the one in Figure 10.25") and
   it shows the thing the passage is about; it is one image at the book's
   275 px, kept with the book's caption. The chapter config expected two
   originals under one number, but the bundle prints both poses in one
   image, so the row has one.
4. `sim-skater` · Sim · spin-rate-from-moment-of-inertia, conservation-of-angular-momentum,
   work-done-in-pulling-in · value add: variation and motion. Figure 10.25 just above shows her from
   the front in two poses; this shows her from above, where the spin is a turning the eye can follow and
   the circle her hands sweep is the thing that shrinks, with bars that set every quantity against its
   arms-out value · arrows: kinematic (the streaks her hands leave) · **moves**: endless spin at the
   true rate, play/stop and speed, no scrubber · sliders: $\kI$ (0.363 to 2.34 kg·m², the book's two
   values named at the ends; it opens arms in, the book's answer, so the comparison is on the page at
   first paint), her arms-out rate $\kwo$ (0.20 to 1.00 rev/s, default 0.800) · headline: the two rates
   and the work · bars beside: I, ω, L, KE_rot on fixed caps (2.5 kg·m², 8 rev/s, 15 kg·m²/s, 300 J),
   each with a mark at its arms-out value · 2D. Readout: the book's two results, ω′ = (I/I′)ω and
   KE′_rot = ½I′ω′².
   works: read off the image (Figure 10.25, kept beside): arms straight out in (a), crossed on the chest
   in (b), spin arrows ω and ω′ running counterclockwise seen from above, "L = Iω" and "L = I′ω′" ·
   must hold: she turns counterclockwise; her hands move out as √(I − I_in), so the square of their reach follows the part of I her arms carry; the L bar and its mark coincide at every
   setting; at the defaults ω′ = 5.16 rev/s, KE = 29.6 J and 191 J as the book prints.
5. `sim-cloud` · replaces Figure 10.26 (the Solar System coalescing) ·
   conservation-of-angular-momentum, spin-rate-from-moment-of-inertia ·
   value add: animation and variation; the book's three panels ask the
   reader to imagine the cloud shrinking and spinning up, and here it does, and the ω bar carries marks
   at a half, a third and a quarter of the radius (4, 9 and 16 times the spin), which the book never
   states · arrows: kinematic (each particle's streak, as long as its speed) ·
   **moves**: a rotating disk of particles contracts over the loop to the set fraction of its radius,
   turning as one body at ω₀(R/R′)², a central body growing; one contraction per loop, with the
   scrubber · how far the cloud contracts $R'/R$ (0.25 to 0.90, default
   0.50, ink, a dimensionless ratio; the far end stops short of 1.00, where
   nothing would contract) · "Contracted to 0.50 of its radius the
   cloud has 0.25 of its moment of inertia and spins 4.00 times as
   fast." · three relative bars beside the scene: $\kI$ against its
   starting value, $\kw$ against its starting value on a cap of 16 (the
   ratio at the slider's far end), and $\kL$, which does not move · 2D.
   Readout: $\kwprime/\kw = \kI/\kIprime = (R/R')^2$ with the set number, one chain, since the cloud's
   mass and the book's figure carry no units. The one slider is the one thing the idea
   varies; a starting rate would be a number the book does not give.
   works: parts: a disk of gas and dust, its first edge kept as a dashed circle, its edge now, a central
   body where the Sun forms · flow: every particle moves inward in proportion and the whole turns
   faster, counterclockwise as the book's arrows run · must hold: counterclockwise; the angle turned is
   the integral of ω₀/f², so the motion never jumps; I′/I = f² and ω′/ω = 1/f² at every frame and their
   product is 1; the L bar never moves; streak lengths grow with the spin · read off the image: (a) a
   wide cloud with ω and L, (b) a smaller, brighter-centred cloud with ω′ and L, (c) the Sun with
   planets on orbits the same way round, L; no numbers. Panel (c) is not redrawn: the planets add no
   quantity, and the book's image stays one click away.

The five figures inside exercises travel on their cards' `figure` field, as
`ch10/config.md` settles for this chapter: 10.27 the child on the platform
(`ap5`), 10.28 the moon's orbit (`ap6`), 10.29 the four ways off a
merry-go-round (`cq2`, where the book prints it, and `cq3`, which refers to
it), 10.30 the diver (`cq11`) and 10.31 the rifled cannon barrel (`cq13`).
Every image is copied to `media/ch10/` under the bundle's name.

Depth (rule 28): every scene is planar with the plane of rotation or the
plane of the swing as the canvas; nothing here is printed in perspective.

Extra simulations (rule 15), considered and left:

- The Earth's spin slowing under tidal friction over 900 million years: a
  real view, but the book gives one number (an 18 h day) and no torque, so
  the curve would be invented. Left.
- The child walking in on the platform (AP item 5): the skater sim is the
  same law with the same bars, and the platform is one state of it. Left.
- The astronaut who twists but does not turn (zero angular momentum kept):
  a still could only restate the sentence. Left.

None built.

Figure pass, 2026-11-30 (Claude Fable 5.2): all four drawn figures rebuilt from the book's images, as the Figures section records; each was looked at in both themes, at its slider extremes and at several points of its loop.

Earlier pass, superseded: Figure pass, 2026-09-15 (Claude Fable 5.1). All four figures were screenshot in both themes at every slider extreme and three points of the cycle; the lazy Susan's hand, the leg with its foot, the skater and the contracting cloud read without their labels and nothing clips or collides, so they are left as built.

## Exercises

- Check Your Understanding `cyu-analogy` (fs-id3112286), Understand, open,
  the book's answer, set inline after `collapse`, citing `angular-momentum`.
- 10 AP items of the section's own, `ap1` to `ap10`: `ap1` (fs-id1520916,
  the best system to measure a changing angular momentum, keyed (a),
  Evaluate), `ap2` (fs-id1798043, the least helpful measurement, unkeyed,
  kept open with its options and an AI-marked approach, Analyze), `ap3`
  (fs-id1545671, the torque for 25 N·m·s in 3.5 s, keyed (a), Apply), `ap4`
  (fs-id2840694, the best way to produce a measurable torque, unkeyed,
  open with options, Evaluate), `ap5` (fs-id1597661, the child on the
  platform, Figure 10.27 on the card, keyed (b), Understand), `ap6`
  (fs-id1631548, the moon's elliptical orbit, Figure 10.28 on the card,
  unkeyed, open, Analyze), `ap7` (fs-id1445572, the hamster on the lazy
  Susan, keyed (c), Apply), `ap8` (fs-id1722786, the layer that breaks off
  the Earth, unkeyed, open, Apply), `ap9` (fs-id1665126, the two systems of
  disks, keyed (b), Analyze), `ap10` (fs-id2019185, the bat and the ball,
  unkeyed, open, Apply).
- 3 AP items taken from 10.3 with `source_section: "10.3"`: `ap11`
  (fs-id438270, the loaded Ferris wheel, open, Analyze), `ap12`
  (fs-id1500072, the lever and the rock, keyed (d), Analyze), `ap13`
  (fs-id2003821, the same lever as a setup, open, Analyze).
- 5 AP items taken from 10.6 with `source_section: "10.6"`, the five that
  10.6's own `exercise_notes` sends here (the box on the seesaw stays in 10.6
  as a collision): `ap14` (fs-id2159515, the cyclist's higher gear, keyed
  (c), Analyze), `ap15` (fs-id1526286, the electric screwdriver, open,
  Analyze), `ap16` (fs-id1519591, why the shape of an object matters for its
  angular momentum, keyed (d), Understand), `ap17` (fs-id1581467, the
  tabletop fan, open, Create), `ap18` (fs-id1686879, a system to demonstrate
  torque changing angular momentum, the book's own answer, open, Create).
- 13 conceptual questions, `cq1` to `cq13`, Understand unless said, with
  AI-marked suggested approaches: the car that rocks (fs-id2410017), the
  child walking in (fs-id2640407, Figure 10.29), the four ways off
  (fs-id1994709, Figure 10.29, Analyze), the tail rotor (fs-id2052739), the
  two sets of blades (fs-id3180885), the skater's work (fs-id2446255,
  Analyze), the expanding atmosphere (fs-id2595479), the flywheel
  (fs-id1985120), the jet turbine (fs-id3450198), the astronaut's bolt
  (fs-id3093611), the diver (fs-id1080849, Figure 10.30), the diver's
  free-body diagram (fs-id1860696, Apply) and the spinning bullet (eip-746,
  Figure 10.31).
- 3 problems keyed and kept: `p1` (fs-id1615758, the Earth's orbital and
  spin angular momenta, multi with the book's ratio in the solution,
  Apply), `p3` (fs-id1426438, the antique car's crank, number, Apply), `p5`
  (fs-id3173435, the three children on the merry-go-round, number, Apply).
- 4 problems left out, having no answer in the book's key: 2
  (fs-id3260323, the Moon), 4 (fs-id1215909, the child who grabs the edge),
  6 (fs-id2051402, the skater at 6.00 rev/s) and the Construct Your Own
  Problem item (fs-id3291177, the Earth-Moon system).
- No generated questions: every node has a book exercise.
- Weights: `p1` gives `angular-momentum` its full value and
  `moment-of-inertia` weight 1; `p5` gives `spin-rate-from-moment-of-inertia`
  full value and `angular-momentum` weight 2; `ap16` gives
  `angular-momentum` full value and `mass-distribution-and-inertia` weight 2;
  `cq6` gives
  `work-done-in-pulling-in` full value and `conservation-of-angular-momentum`
  weight 2.

## Views

- Formulas: the four equations of the section already in `chapter.json`.
- Definitions: the thirteen variables of the section; the two glossary
  terms.
- Concept map: the five nodes above with their edges into 7.1, 7.2, 8.1,
  8.2, 8.3, 9.2, 10.1, 10.3 and 10.4.

## Colour

The page binds angular-momentum, rotational-inertia, angular-rate, torque,
energy and time, as `ch10/COLOR.md` lists for 10.5: two sims carry the
torque and one the time on sliders, four carry a moment of inertia, every
readout writes $\kL$ or $\kI\kw$, the skater and the kick colour the
rotational kinetic energy. Since the 2026-11-30 rebuild the lazy Susan and the kick put the book's force on the
slider with the book's radius and lever arm fixed, so those two figures also draw force and
position (and the kick the angle and, in its readout, the angular acceleration); $M$ and $R$ stay in ink. Bodies (the tray, the leg, the skater, the cloud) are ink.

## Wanted at chapter level

- variables `L` → 10.5-angular-momentum
- variables `I` → 10.5-angular-momentum
- variables `ω` → 10.5-angular-momentum
- variables `M` → 10.5-angular-momentum
- variables `R` → 10.5-angular-momentum
- variables `τ` → 10.5-torque-and-angular-momentum
- variables `ΔL_ang` → 10.5-torque-and-angular-momentum
- variables `Δt` → 10.5-torque-and-angular-momentum
- variables `L_prime` → 10.5-conservation
- variables `I_prime` → 10.5-skater
- variables `ω_prime` → 10.5-skater
- variables `KE_rot` → 10.5-skater
- variables `KE_rotprime` → 10.5-skater
- equations `eq-angular-momentum` → 10.5-angular-momentum
- equations `eq-torque-changes-angular-momentum` → 10.5-torque-and-angular-momentum
- equations `eq-conservation-of-angular-momentum` → 10.5-conservation
- equations `eq-spin-rate-from-inertia` → 10.5-skater
- The chapter's `config.md` describes Figure 10.25 as one row with two
  originals; the bundle prints both poses in one image
  (`Figure_11_05_03.jpg`), so the row is a photo with one image and the
  config line may be corrected.

Decided in the chapter pass (2026-09-14): every anchor above is written on
its row. The `config.md` line on Figure 10.25 is corrected to one row with
one image, and its "What the build changed" block records it. The five AP
items taken from 10.6 were already named by id in `exercise_notes`, and
`exploration.md` is corrected to the split the tables hold: the seesaw stays
in 10.6 and the question on why the shape matters (fs-id1519591) comes here.

## Derivations

- $\text{net}\,\tau = \Delta L/\Delta t$ from $\text{net}\,\tau = I\alpha$ · score 4 · not built: the book states the relation as the rotational form of the second law and claims no derivation; three moves even if it did
- Conservation of angular momentum (printed block, "we can see this rigorously") · score 0 · built as drv-angular-momentum-conservation: one node from $\text{net}\,\tau = \Delta L/\Delta t$ with zero torque to $L = L'$; replaces the four displayed lines
