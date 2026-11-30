# Plan: 10.4 Rotational Kinetic Energy: Work and Energy Revisited (m42180)

Source: `source.md`, converted from the CNXML. Status: built 2026-09-14
without a review stop, on Chen's instruction to finish the book in waves;
the per-section stop of rule 2, the plan review of rule 5 and the user picks
of rule 15 are replaced by this file, written before the section was built
and left for review after, as `ch10/config.md` records.

The section carries work and energy over from Chapter 7 into rotation. A
force kept perpendicular to the radius of a disk does work equal to the
torque times the angle, that work goes into a new form of kinetic energy,
one half the moment of inertia times the angular velocity squared, and a
body that rolls down a hill must divide its potential energy between
translation and rotation, which is why a can of thick soup loses the race.
Seven book figures (10.16 to 10.22: four photographs and three sketches),
three worked examples, two Making Connections notes, a Problem-Solving
Strategy, a Take-Home Experiment, one Check Your Understanding, two glossary
terms, four AP items, three conceptual questions and fifteen problems of
which six are keyed. One page (rule 11).

## Sub-concepts (page headers)

The module prints one header of its own, "How Thick Is the Soup? Or Why
Don't All Objects Roll Downhill at the Same Rate?", which is kept (rule 3;
`ch10/config.md`); the other four are the agent's.

1. `rotational-work` **Work done in turning a disk** (book: the opening
   paragraph and Figure 10.16; the derivation from $\text{net}\;W = (\text{net}\;F)\Delta s$
   to $\text{net}\;W = (\text{net}\;\tau)\theta$; Figure 10.17; the first
   Making Connections note). The variables $W$, $\tau$, $\theta$ and
   $\Delta s$ and the equation `eq-rotational-work` anchor here.
2. `rotational-kinetic-energy` **Rotational kinetic energy and the
   work-energy theorem** (book: from "To get an expression for rotational
   kinetic energy" through the kinematic substitution, the theorem, the
   definition of $\text{KE}_\text{rot}$ and Figure 10.18, the flywheel bus).
   The variables $I$, $\omega_0$, $\omega$ and $\text{KE}_\text{rot}$ and
   the equations `eq-rotational-work-energy-theorem` and
   `eq-rotational-kinetic-energy` anchor here. The Check Your Understanding
   on the analogy between the two kinetic energies is set inline after it.
3. `grindstone` **Spinning a grindstone** (book: Example 10.8 with
   Figure 10.19 inside it).
4. `helicopter` **The energy in a helicopter's blades** (book: the
   paragraph on helicopter pilots; the Problem-Solving Strategy for
   Rotational Energy; Example 10.9; Figure 10.20; the second Making
   Connections note). The variables $\text{KE}_\text{trans}$,
   $\text{PE}_\text{grav}$, $m$, $h$, $v$ and $g$ anchor here.
5. `rolling` **How Thick Is the Soup? Or Why Don't All Objects Roll
   Downhill at the Same Rate?** (book: the two paragraphs on the soup
   factory; Figure 10.21; the three conservation equations; the Take-Home
   Experiment; Example 10.10). The equations `eq-energy-of-a-rolling-body`
   and `eq-rolling-down-an-incline` anchor here.

The chapter's examples run 10.1 to 10.7 through 10.3, so the three here
are Examples 10.8, 10.9 and 10.10. Cross references to Work, Energy, and
Energy Resources are plain text (the CNXML links them to m42083 under the
title of Chapter 6, a slip of the book's; the text keeps the book's words),
and the references to the moment-of-inertia table of 10.3 are plain text as
`ch10/config.md` allows. Learning objectives, the section summary and the
two glossary terms come out of the running text into the tables (rule 4).

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| rotational-work | result, eq-rotational-work | rotational-work | the derivation on the disk; part (a) of Example 10.8; the leg and arm problems asking for the work done |
| rotational-kinetic-energy | result, eq-rotational-kinetic-energy | rotational-kinetic-energy | the definition; part (c) of Example 10.8; part (a) of Example 10.9; the merry-go-round, Earth, forearm and softball problems |
| rotational-work-energy-theorem | result, eq-rotational-work-energy-theorem | rotational-kinetic-energy | the substitution of the kinematic equation; the discussion of Example 10.8; the merry-go-round problem's parts (b) and (c) |
| rolling-splits-the-energy | result, eq-energy-of-a-rolling-body | rolling | the three cans; Example 10.10; the flywheel bus problem's part (b) |
| rotational-energy-strategy | skill | helicopter | the Problem-Solving Strategy; Examples 10.9 and 10.10; the flywheel bus problem, which asks the reader to show the steps |

The section leans on `work`, `calculate-work`, `kinetic-energy`,
`work-energy-theorem`, `gravitational-potential-energy`,
`conservation-of-mechanical-energy` and `energy-problem-solving` (Chapter
7), `arc-length` (6.1), `angular-velocity` (6.1), `torque` (9.2),
`moment-of-inertia`, `newtons-second-law-rotation` and
`choosing-a-moment-of-inertia` (10.3), `rotational-kinematic-equations` and
`linear-from-angular` (10.2); the coverage rows mark each as used where the
text uses it.

## Figures

id · replaces or Sim · concepts · value add · arrows · moving or still ·
sliders · headline · graph · 3D

Re-examined 2026-11-30 (Claude Fable 5.2) with the book's images open. All
four drawn figures were rebuilt: each had a small drawing in a blank stage,
the disk and the grindstone taught the same thing with the same three
sliders, and the cans raced on three separate little wedges instead of the
book's one ramp.

1. `sim-disk-work` · replaces Figure 10.17 · rotational-work, arc-length,
   torque · **variation, and the derivation made visible**: the book's
   still names F, r, θ and Δs; here the same work is two rectangles of
   equal area, force by arc length and torque by angle, and the radius
   slider trades width in one for height in the other, which is the
   multiply-and-divide-by-r step of the text · arrows: symbolic (the force)
   · **still**: the angle is the reader's choice and the equation has no
   clock · $\kF$ (50 to 400 N, default 200), $\kr$ (0.10 to 0.50 m, default
   0.320), $\ktheta$ (0 to 2.00 rad, default 1.00); the defaults are those
   of Example 10.8, 64.0 J on load · headline: the work, once · graphs
   beside the disk, one above the other: net F against Δs on 0 to 1.0 m by
   0 to 400 N, and net τ against θ on 0 to 2 rad by 0 to 200 N·m, both the
   slider maxima · 2D. Readout: two lines, $(\text{net}\,\kF)\kds$ and
   $(\text{net}\,\ktau)\ktheta$, each a whole chain. Draws force, position,
   torque, energy, angle.
   works: parts: a disk seen face on (the book tilts it; nothing is lost
   flat), its axis at the centre; the radius r from the axis to the point
   of application on the rim, drawn horizontal to the right at the start as
   the book has it; the net force at that point, tangent to the rim,
   pointing the way the disk turns (counterclockwise, up at the start);
   the arc Δs along the rim from the start to the point; the angle θ at the
   axis between the starting radius and the radius now; a curved arrow on
   the face for the sense of rotation · flow: nothing flows; the point of
   application rides round the rim with the disk and the force turns with
   it · must hold: the force is perpendicular to the radius at every θ;
   the arc is on the rim and its drawn length is R_drawn × θ; the two
   shaded areas are both 64.0 J at the defaults and equal at every setting;
   Δs = rθ and τ = rF in the labels; no label lies on the arc, the radius or
   another label at θ = 0, 1 and 2 rad and at both radius extremes · read
   off the image: labels θ, r, Δs, F_net, "F_net ∥ Δs", "F_net ⊥ r"; no
   numbers (the alt text agrees with the picture).
2. `sim-grindstone` · replaces Figure 10.19 · rotational-work-energy-theorem,
   rotational-kinetic-energy, newtons-second-law-rotation · **motion, and
   where the work goes**: the stone of Example 10.8 spins up from rest; a
   graph of energy against angle carries the work done so far and the
   stone's kinetic energy as one point on one straight line, and under it
   the angular velocity climbs as a curve. The mass slider moves only the
   lower curve: the work does not care how heavy the stone is, the speed it
   buys does · arrows: symbolic (force), kinematic (the stone turns) ·
   **moving**: one spin-up from rest per loop, transport · $\kF$ (100 to 300
   N, default 200), $\kr$ (0.20 to 0.40 m, default 0.320), $\kM$ (40 to 130
   kg, default 85.0), $\ktheta$ (0.25 to 1.25 rad, default 1.00); the run
   ends on the example's 64.0 J and 5.42 rad/s · headline: time, angle,
   work, kinetic energy · graphs beside, sharing the θ axis 0 to 1.25 rad:
   energy 0 to 150 J (300 N × 0.40 m × 1.25 rad), ω 0 to 15 rad/s
   (the greatest is 13.7) · 2D. Readout: $\text{net}\,\kW$ chain and
   $\kKErot = \frac12\kI\kw^2$ chain on two lines. Draws force, position,
   energy, rotational-inertia, angular-rate, mass, angle.
   works: parts: a large stone disk seen face on, turning on an axle at
   its centre; a hand lying flat on the outer edge at the top, wrist to the
   left and fingers to the right; the force F at the hand, tangent to the
   rim and pointing left, so the stone turns counterclockwise; the radius r
   from the axle up to the hand; a counterclockwise arc at the axle (the
   book letters it α; here it carries the growing ω) · flow: the hand rides
   round with the rim from the top through θ, still pushing along the
   tangent; marks on the stone turn with it · must hold: the stone starts
   at rest (ω = 0, both energies 0); F stays tangent at the hand; the
   energy point stays on the line W = τθ and the ω point on its curve; at
   the end of the default run θ = 1.00 rad, W = 64.0 J, I = 4.352 kg·m²,
   ω = 5.42 rad/s, KE_rot = 64.0 J (the book's values); changing M moves
   the ω curve and leaves the energy line where it is · read off the image:
   F with a red arrow to the left at the top of the stone, r, α with a
   counterclockwise arrow at the axle; the alt text says "indicated by the
   arrows" and leaves out that the hand is on top and the force horizontal.
3. `sim-helicopter` · Sim (Figure 10.20 stays a photograph) ·
   rotational-kinetic-energy, rotational-energy-strategy, kinetic-energy,
   gravitational-potential-energy · **variation on Example 10.9's
   surprise**: the blades' energy against the whole craft's, and the
   height the first could buy; the flight speed slider carries a mark where
   the two energies are equal · arrows: symbolic · **still**: a comparison
   at one moment · rotor speed (100 to 400 rpm, default 300), $\ell$ (3.00
   to 5.00 m, default 4.00), $\kv$ (0 to 40.0 m/s, default 20.0, special at
   $\kKEtrans = \kKErot$), $\km$ (800 to 2000 kg, default 1000); blade mass
   50.0 kg and four blades, the example's; opens on 526 kJ, 200 kJ and
   53.7 m · headline: the comparison in one sentence · bars beside on 0 to
   1600 kJ (the greatest are 1462 and 1600 kJ), height scale 0 to 200 m
   (greatest 186 m) · 2D. Readout: three chains, $\kKErot$, $\kKEtrans$ and
   $\kh$. Draws angular-rate, rotational-inertia, velocity, energy,
   position, mass.
   works: parts: the helicopter from above as part (a) of Figure 10.20
   draws it, nose to the right, tail boom and tail rotor to the left, skids
   either side; four blades at right angles from the hub over the cabin,
   one lettered with its length; curved arrows for the counterclockwise
   turning · flow: none drawn · must hold: four blades, each ℓ long from
   the hub; the drawn rotor grows with ℓ; I = 4(Mℓ²/3) = 1067 kg·m² and
   ω = 31.4 rad/s at the defaults; bars 526 kJ and 200 kJ; h = 53.7 m; the
   mark on the speed slider sits where the bars are level (32.4 m/s at the
   defaults) · read off the image: "4.0 m" along one blade, two curved
   arrows counterclockwise; the photograph (b) is a side view and is not
   redrawn.
4. `sim-cans-race` · replaces Figure 10.21 · rolling-splits-the-energy,
   rotational-kinetic-energy, conservation-of-mechanical-energy ·
   **motion, and the division of the energy watched**: the book's still
   shows the cans at the top and dashed ghosts part-way down; here the race
   is run on the book's one ramp, and a bar for each can splits its mgh
   into what is still potential, translational and rotational as it goes ·
   arrows: kinematic (the book's arrows are the cans' travel) · **moving**:
   a race, transport · $\kh$ (1.00 to 2.50 m, default 2.00, Example
   10.10's) and a choice for the third lane: thick soup (a solid cylinder),
   hoop, spherical shell, solid sphere, from the table of 10.3. The slope
   slider is gone: it changed the times and none of the speeds or shares,
   so it did not change the idea, and the ramp is drawn at 22° · headline:
   who leads, then the three speeds at the bottom · bars beside the ramp,
   each as long as mgh · 2D, drawn obliquely as the book draws it, from in front
   and above, so the three lanes stack up the page on one ramp, each can's
   round end faces the reader and a lead is a distance to the right. The can is Example 10.10's, 0.750 kg and 4.00 cm, drawn
   larger so its turning shows; the thin soup's can carries one tenth of
   the mass in its wall, which turns as a hoop while the soup does not (the
   book gives no number; the caption says so). Readout: the energy
   equation at the bottom for the third lane, and its speed, two chains.
   Draws position, velocity, energy, rotational-inertia, angular-rate, mass.
   works: parts: one ramp, a flat sheet tilted down to the right, standing
   a height h above the floor at its upper edge (the h arrow is at the high
   end, on the left); three cans lying across it side by side, axes level
   and across the slope, 1 nearest the reader, then 2, then 3; each can's
   lane runs straight down the slope · flow: each can moves down its own
   lane from the upper edge to the lower; can 1 slides without turning,
   cans 2 and 3 roll without slipping · must hold: all three start level at
   the top, at rest, with the same mgh; at any instant can 1 is furthest
   down, then 2, then 3 (the book's ghosts); a rolling can's face turns
   through distance ÷ drawn radius and the sliding can's does not turn; on
   can 2 only the wall turns, the soup inside stays upright; each bar's
   three parts add to mgh at every instant, and can 1's bar never has a
   rotational part; at h = 2.00 m the speeds at the bottom are 6.26, 5.97
   and 5.11 m/s (the last is Example 10.10's) · read off the image: cans
   lettered 1, 2, 3 from the front, h at the left; ghosts 1 ahead of 2
   ahead of 3. The alt text calls the soups "of different densities", which
   the book does not say: the masses are identical.

Photographs: Figure 10.16, the worker at the grindstone, is kept, since the
opening paragraph points at it ("Figure 10.16 shows a worker using an
electric grindstone"); Figure 10.18, the flywheel bus, is kept, since the
text points at it ("as seen in Figure 10.18"); Figure 10.20, the rescue
helicopter with the rotor drawn above it, is kept, since Example 10.9 points
at it ("similar to the one in Figure 10.20"). The book gives 10.20 no width,
so its row's `widths` stays empty. Figure 10.22, the cloud of gas and dust,
sits inside a conceptual question and travels on that item's card
(`ch10/config.md`), with its width of 250.

Extra simulations (rule 15), thought through and decided:

- **The helicopter's two energies (`sim-helicopter`): built**, argued above.
- A flywheel bus storing its energy on a hill: left. It is the helicopter
  figure with a different sprite, and the bus problem exercises the idea
  directly with the book's numbers.
- The two cylinders of the unkeyed problem, one rolling and one sliding,
  climbing a second incline to the same height in different times: left.
  `sim-cans-race` already shows the sliding body ahead, and the problem is
  left out for want of a key.

Figure pass, 2026-09-15 (Claude Fable 5.1): superseded by the rebuild of
2026-11-30 above, which keeps the library's hand on the grindstone's rim.

## Exercises

- One Check Your Understanding (fs-id2931518, `cyu1`), keyed by the book,
  asking whether rotational kinetic energy is completely analogous to
  translational kinetic energy; Understand, set inline after
  `rotational-kinetic-energy`, the passage that defines the quantity.
- All four AP items of the module ask how a torque changes an angular
  velocity, which is 10.3's matter, and are set with 10.3 with
  `source_section: "10.4"` (`ch10/config.md`, `ch10/exploration.md`);
  `exercise_notes` says so.
- 3 conceptual questions, none keyed, each an open item with an AI-marked
  suggested approach: `cq1` (fs-id3026004, the yo-yo, Understand, citing
  `rotational-kinetic-energy`), `cq2` (fs-id1428194, the dragster,
  Analyze, citing `rotational-kinetic-energy`) and `cq3` (fs-id2640555,
  the Earth and the cloud it formed from, Analyze, citing
  `rotational-kinetic-energy`, with Figure 10.22 on its card).
- 6 problems keyed and kept: `p1` (fs-id2402678, the merry-go-round plus
  child of Example 10.7, three parts keyed 185 J, 0.0785 rev and 9.81 N,
  the last printed by the book as "W = 9.81 N" and kept as printed in the
  solution), `p3` (fs-id3017926, the rotational kinetic energy of Earth on
  its axis and in its orbit, keyed 2.57 × 10²⁹ J and 2.65 × 10³³ J), `p5`
  (fs-id1580820, the pitcher's forearm, keyed 434 J), `p7` (fs-id2662255,
  the flywheel bus, keyed 128 rad/s and 19.9 m), `p9` (fs-id2583778, the
  leg lifting a weight, keyed 10.4 rad/s² and 6.11 J) and `p14`
  (fs-id3399194, the softball pitcher's arm, keyed 1.49 kJ and
  2.52 × 10⁴ N).
- 9 problems left out, having no answer in the book's key: the hoop rolling
  down a 5.00 m hill (fs-id2601323), the motorcycle wheel's rotational
  kinetic energy (fs-id1596687), the punter's leg (fs-id2604037), the ball
  rolling up a hill as a spherical shell (fs-id3250372), the woman lifting
  a weight with her biceps (fs-id3199856), the two cylinders on two inclines
  (fs-id3245199), the moment of inertia as a multiple of $MR^2$
  (fs-id2402928), the motorcycle coasting up a hill (fs-id2406116) and the
  Construct Your Own Problem item on the skater pulling his arms in
  (fs-id3073542). They are named in `notes` and `exercise_notes`.
- Nothing is taken from another section.
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights: `p1` gives `rotational-work-energy-theorem` its full value and
  `rotational-kinetic-energy` 4, since parts (b) and (c) are the theorem
  and part (a) the definition; `p7` gives `rotational-energy-strategy` its
  full value, `rotational-kinetic-energy` 4 and `rolling-splits-the-energy`
  2, since it asks the reader to show the strategy's steps and part (b) is
  a hill; `p9` gives `rotational-work` its full value and
  `newtons-second-law-rotation` 3, since part (a) is 10.3's law; `p14`
  gives `rotational-kinetic-energy` its full value and `rotational-work`
  2, since part (b) asks for the force through the work done; `cq1` and
  `cq2` give `rotational-kinetic-energy` its full value and
  `rolling-splits-the-energy` 2, since both turn on energy changing between
  translation and rotation.

## Views

- Formulas: the five equations of the section already in `chapter.json`,
  all important (`eq-rotational-work`, `eq-rotational-work-energy-theorem`,
  `eq-rotational-kinetic-energy`, `eq-energy-of-a-rolling-body`,
  `eq-rolling-down-an-incline`).
- Definitions: the fourteen variables of the section, and two glossary
  terms, work-energy theorem and rotational kinetic energy.
- Concept map: the five nodes above with their edges into 6.1, 7.x, 9.2,
  10.2 and 10.3.

## Colour

The page binds energy, rotational-inertia, angular-rate, torque, position,
velocity and force. Every figure states an energy (the work under the
graph, the two bars of the grindstone, the two bars of the helicopter, the
divided bars of the cans); the grindstone, the helicopter and the cans state
a moment of inertia and an angular velocity; the disk and the grindstone
draw a torque and a force and measure a radius; the helicopter and the cans
draw a velocity and the cans measure a height. Since the rebuild of 2026-11-30 the grindstone no longer draws a torque arrow (its torque is read in the readout) and the cans no longer bind an angle, the slope slider having gone; each row's `draws` says what its figure colours. `ch10/COLOR.md` forecast the
same list without force; force is bound here because Figure 10.17 and 10.19
are a force turning a disk and the force is what the reader drags. Mass,
blade length, the angle $\theta$, the incline's slope, the counts and the
ratio of the two energies stay untyped and in ink; the three cans are told
apart by lane label and by `F.cat`, never by a type hue. Nothing on the page
binds time, acceleration or angular acceleration: the grindstone's clock is
read in ink in its headline, and $\alpha$ appears in the text alone.

## Wanted at chapter level

- variables `10.4/W` → 10.4-rotational-work
- variables `10.4/τ` → 10.4-rotational-work
- variables `10.4/θ` → 10.4-rotational-work
- variables `10.4/Δs` → 10.4-rotational-work
- variables `10.4/I` → 10.4-rotational-kinetic-energy
- variables `10.4/ω_0` → 10.4-rotational-kinetic-energy
- variables `10.4/ω` → 10.4-rotational-kinetic-energy
- variables `10.4/KE_rot` → 10.4-rotational-kinetic-energy
- variables `10.4/KE_trans` → 10.4-helicopter
- variables `10.4/PE_grav` → 10.4-helicopter
- variables `10.4/m` → 10.4-helicopter
- variables `10.4/h` → 10.4-helicopter
- variables `10.4/v` → 10.4-helicopter
- variables `10.4/g` → 10.4-helicopter
- equations `eq-rotational-work` → 10.4-rotational-work
- equations `eq-rotational-work-energy-theorem` → 10.4-rotational-kinetic-energy
- equations `eq-rotational-kinetic-energy` → 10.4-rotational-kinetic-energy
- equations `eq-energy-of-a-rolling-body` → 10.4-rolling
- equations `eq-rolling-down-an-incline` → 10.4-rolling
- A variable row `10.4/r_curv` (position, m, "the radius of the disk, at
  which the perpendicular force is applied") is wanted, since the text and
  both disk figures write $\kr$ and the section's table has no radius row;
  and a row `10.4/R` (position, m, "the radius of the rolling cylinder") for
  Example 10.10, which writes $\kR$. Neither is a symbol change: both
  symbols exist.
- `ch10/COLOR.md`'s row for 10.4 should add `force` to the types bound, for
  the reason given under Colour.

Decided in the chapter pass (2026-09-14): every anchor above is written on
its row; the two variable rows `10.4/r_curv` (anchored at
`10.4-rotational-work`) and `10.4/R` (anchored at `10.4-rolling`) are added
with the meanings given; `ch10/COLOR.md`'s row for 10.4 now lists `force`.

## Derivations

- Rotational work, $\text{net}\,W = (\text{net}\,\tau)\theta$ (printed block) · score 3 · built as drv-rotational-work: one node; replaces the three displayed lines
- The work-energy theorem for rotation (printed block) · score 3 · built as drv-rotational-work-energy-theorem: three nodes, the dynamics line ($\text{net}\,\tau = I\alpha$) and the kinematics line ($\alpha\theta$ from Table 10.2) joined; replaces the four displayed lines, the definition of $\text{KE}_\text{rot}$ stays
- The energy of a rolling can, $mgh = \tfrac{1}{2}mv^2 + \tfrac{1}{2}I\omega^2$ (printed block, not in the scan) · score 1 · built as drv-rolling-energy: one node, the three energies substituted one per move; replaces the three displayed lines
- Example 10.10, the speed of a cylinder rolling down an incline (equation-first, a general result "valid for any solid cylinder") · score 3 · built as drv-rolling-cylinder-speed: two nodes, the general $v = (4gh/3)^{1/2}$ and then the numbers; it starts from the result of drv-rolling-energy, and replaces the whole Solution
