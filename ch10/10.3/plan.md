# Plan: 10.3 Dynamics of Rotational Motion: Rotational Inertia (m42179)

Source: `source.md`, converted from the CNXML. Status: built 2026-09-14
without a review stop, on Chen's instruction to finish the book in waves;
the per-section stop of rule 2, the plan review of rule 5 and the user picks
of rule 15 are replaced by this file, written before the section was built
and left for review after, as `ch10/config.md` records. Begun by one agent and
finished by another the same day: the plan, the text and the figures stood,
and the section's tables, the checks, the build and the browser pass were
added.

The section that turns Newton's second law into its rotational form. A force
on a point mass at the end of a tether becomes a torque, $mr^2$ appears where
the mass stood, and the sum of $mr^2$ over a whole body is named its moment
of inertia; the general law $\text{net}\;\tau = I\alpha$ follows, and one
example, a father pushing a merry-go-round with and without a child on it,
shows that the moment of inertia depends on where the mass sits and not only
on how much of it there is. Four sketch figures (10.10, 10.11, 10.13 and the
artwork of ten shapes, 10.12), one photograph inside a conceptual question
(10.14), one figure inside a problem (10.15), one worked example, four boxed
notes (two Making Connections, a Take-Home Experiment and the numbered
Problem-Solving Strategy), three glossary terms, one Check Your
Understanding, six AP items, five conceptual questions and eleven problems
of which seven are keyed. One page (rule 11).

## Sub-concepts (page headers)

The module prints one header of its own, "Rotational Inertia and Moment of
Inertia", which is kept; the other five are the agent's (rule 3).

1. `force-and-rotation` **Force is needed to change a rotation** (book: the
   opening paragraph on the bike wheel and the door; Figure 10.10).
2. `point-mass` **The rotational analog of Newton's second law for a point
   mass** (book: the derivation from $a = F/m$ and $a = r\alpha$ to
   $\tau = mr^2\alpha$; Figure 10.11; the Making Connections box on
   rotational motion dynamics). The variables $\kF$, $m$, $\kr$, $\ka$,
   $\kalpha$ and $\ktau$ and the equations `eq-force-on-point-mass` and
   `eq-torque-on-point-mass` anchor here.
3. `moment-of-inertia` **Rotational Inertia and Moment of Inertia** (book's
   header; the paragraph that defines $I = \sum mr^2$, works the hoop and
   sends the reader to Figure 10.12 for every other shape). $\kI$, $M$ and
   $\kR$ and `eq-moment-of-inertia` anchor here.
4. `second-law-rotation` **Newton's second law for rotation** (book: the two
   forms of the general relationship and the paragraph on their generality;
   the paragraph on the merry-go-round full of children and the
   distribution of mass; the Take-Home Experiment). `eq-second-law-rotation`
   and `eq-angular-acceleration-from-torque` anchor here.
5. `strategy` **Solving a rotational dynamics problem** (book: the
   five-step Problem-Solving Strategy for Rotational Dynamics; the Making
   Connections box on statics, which carries Figure 10.12 where the book
   prints it).
6. `merry-go-round` **A father pushes a merry-go-round** (book: Example 10.7,
   Calculating the Effect of Mass Distribution on a Merry-Go-Round, with
   Figure 10.13, its strategy, both solutions and its discussion). The
   example is `ex-merry-go-round`; the publisher numbers it 10.7, after the
   two examples of 10.1 and the four of 10.2. $\kIc$ anchors here.

Cross references to Figure 10.10 to 10.13 are plain figure numbers, which the
app links to the figures; the problems' references to the example and to the
Problem-Solving Strategy are plain text. Learning objectives, the section
summary and the three glossary terms come out of the running text into the
tables and the views (rule 4).

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| torque-on-a-point-mass | result, eq-torque-on-point-mass | point-mass | the derivation and Figure 10.11; the lathe and gear AP items |
| moment-of-inertia | idea, eq-moment-of-inertia | moment-of-inertia | the definition, the hoop, Figure 10.12; the boxer's forearm; the two-disk AP item |
| mass-distribution-and-inertia | idea | second-law-rotation | the merry-go-round full of children; the rod-and-weights AP item; the racing bicycle and hoop-versus-disk questions |
| newtons-second-law-rotation | result, eq-second-law-rotation | second-law-rotation | both forms of the law; the merry-go-round example; the grindstone, Zorch and gymnast problems |
| choosing-a-moment-of-inertia | skill | strategy | Figure 10.12 and the sentence that sends the reader to it; the example adds the child's $I$ to the disk's; the rod proof |
| rotational-dynamics-strategy | skill | strategy | the five steps; the Zorch problem asks for them explicitly |

The section leans on `torque`, `torque-from-lever-arm` (9.2), `newtons-second-law`,
`net-external-force`, `mass`, `inertia`, `free-body-diagram`, `system-of-interest`
(4.x), `angular-acceleration`, `tangential-angular-acceleration` and
`rotational-translational-analogy` (10.1); the coverage rows mark each as used
where the text uses it.

## Figures

id · replaces or Sim · concepts · value add · moving or still · sliders ·
headline · graph · 3D

Re-examined 2026-11-30 (second figure pass). The four figures were judged as a
set first: three of them ran the same spin-up from rest beside a column of
small readings, so each now has one job of its own. The wheel shows the
caption's three claims as a torque, a moment of inertia and their quotient set
against the opening pull; the point mass shows why $a = r\alpha$ (the same
distance along the path is a larger angle on a shorter cord); the table of
shapes ranks all ten by how far out their mass sits; and the merry-go-round is
the worked example, with the two moments of inertia stacked and both runs on
one graph. Each `works:` block was written with the book's image open, before
the drawing.

1. `sim-bike-wheel` · replaces Figure 10.10, the bike wheel pulled by a hand ·
   torque-on-a-point-mass, newtons-second-law-rotation, mass-distribution-and-inertia
   · variation by slider and flow by animation: the caption makes three claims
   (more force, more angular acceleration; more mass, less; a push closer to
   the axle, less) that the still can only assert; here each is a slider, the
   wheel spins up faster or slower, and three bars (torque, moment of inertia,
   angular acceleration) each carry a tick at the opening pull, so the reader
   sees which of the two the slider moved and what that did to their quotient ·
   arrows: symbolic (the force) and kinematic (the book's curved arrow for the
   turn) · **moving**: a change of angular velocity happens in time, so the
   wheel starts from rest and spins up under the pull for 2.00 s, then holds ·
   $\kF$ (0 to 20 N, default 10, force), the distance of the pull from the axle
   $\kr$ (0.10 to 0.33 m, default 0.33, the tire, position) and the wheel's
   mass $M$ (1.0 to 5.0 kg, default 2.0, mass); the wheel is a hoop of radius
   0.330 m, so $\kI = M\kR^2$ · "After 2.00 s of pulling the wheel turns at
   30.3 rad/s." · none: bars beside the wheel · 2D. Readout:
   $\kalpha = \frac{\text{net}\;\ktau}{\kI} = \frac{\kr\kF}{M\kR^2}$ with the
   live numbers, one line. Labels: the hand, the axle, $r$, $F$ and $\alpha$
   stand on things that do not move (the spokes turn, the labels do not).
   works: parts (a tire on spokes round a hub, the hub on an axle held by a
   fork that runs down out of the picture, as the book's upturned bike; a hand
   gripping the top of the tire, or a spoke below it, straight above the axle;
   the force arrow from the hand, horizontal, to the left; the dashed distance
   $r$ from axle to hand; the curved arrow of the turn) · flow (the wheel turns
   counterclockwise, the way a leftward pull at the top turns it, with
   $\theta = \frac{1}{2}\alpha t^2$; one spoke is marked so the turn can be
   followed; the hand and the arrows stay put) · must hold (the pull is
   perpendicular to the line from the axle to the hand; the turn is
   counterclockwise as in the book; the force arrow's length is to scale with
   $F$ and does not change with $r$ or $M$; the hand never covers the hub at
   the smallest $r$; each bar's tick is the opening value, 3.30 N·m,
   0.218 kg·m², 15.2 rad/s², and at the opening every bar ends on its tick;
   $\tau$ bar answers $F$ and $r$ only, the $I$ bar answers $M$ only; no label
   under the headline) · read off the image (labels "Hand pulling with force
   F, producing angular acceleration α" and "Bike tire"; F drawn red and
   horizontal to the left at the top of the tire; α a curved arrow
   counterclockwise at the hub; the fork and frame in green below. The alt
   text says the force is "backward"; the image shows it to the left. The
   book gives the wheel no numbers: 0.330 m is the motorcycle wheel's outer
   radius in the section's problem, and 2.0 kg and 10 N are ours).
2. `sim-point-mass` · replaces Figure 10.11, the mass tethered to a pivot on a
   frictionless table · torque-on-a-point-mass · intuition and variation by
   slider: the derivation turns on $a = r\alpha$, which the book states and the
   still cannot show. Here the force gives the mass $a = F/m$ along its path
   whatever the cord, so in a given time it covers the same distance
   $s = \frac{1}{2}at^2$; the cord's length decides what angle that distance is,
   $\theta = s/r$, and so $\alpha = a/r$. Lengthen the cord and the thick trail
   stays as long while the wedge at the pivot narrows. With $\tau = rF$ that
   gives the second $r$ of $mr^2$ · arrows: kinematic (the book's arrowheads on
   the circular path: the mass goes round) and symbolic (the force and the
   acceleration) · **moving**: from rest the mass goes round for 0.60 s, the
   force turning with it, then holds · $\kF$ (0 to 8 N, default 4.0, force),
   $m$ (0.25 to 1.50 kg, default 0.50, mass), $\kr$ (0.30 to 0.90 m, default
   0.60, position) · "In 0.60 s the mass has gone 1.44 m along its path, which
   is 2.40 rad on a 0.60 m cord." · none · 2D, the table seen from above.
   Readout, two formulas on two lines: $\ktau = \kr\kF$ with its numbers, and
   $\ktau = m\kr^2\kalpha$ with its numbers, both ending on the same torque.
   Labels: the cord, the mass and the arrows move, so a legend names the force,
   the acceleration, the distance travelled and the angle turned, hover names
   carry the mass, the pivot and the cord, and four readings beside the table
   give the steps $a = F/m$, $s = \frac{1}{2}at^2$, $\theta = s/r$,
   $\alpha = a/r$.
   works: parts (a tabletop seen from above; a pivot fixed at its middle; a
   cord from the pivot to the mass, taut, of length $r$; the mass, a small
   puck; the dashed circular path of radius $r$ through the mass; the force
   arrow from the mass along the tangent, with the right-angle mark between
   cord and force that the book draws; the acceleration arrow beside it,
   parallel; a dashed line where the cord started; the thick trail along the
   path from the start to the mass; the wedge at the pivot between the two
   cords) · flow (the mass goes counterclockwise round the pivot, from rest,
   $\theta = \frac{1}{2}\alpha t^2$; force and acceleration stay tangent) ·
   must hold (force perpendicular to the cord at every instant; the
   acceleration arrow parallel to the force and unchanged by $r$; the trail's
   length the same for every $r$ at a given $F$, $m$ and $t$, drawn to the
   scale of the cord; the wedge's angle equal to trail over cord; mass, path
   and arrows stay on the table and under the headline at every slider
   extreme; $rF$ and $mr^2\alpha$ print the same torque) · read off the image
   (labels "Frictionless tabletop", "Circular path of radius r", $m$, $r$,
   **F**, "**F** ⊥ **r**"; the mass sits up and to the right of the pivot and
   the force points up and to the left, so the motion is counterclockwise,
   as the two arrowheads on the path say; a right-angle mark between cord and
   force. The book gives no numbers, and no acceleration arrow: 4.0 N,
   0.50 kg and 0.60 m are ours).
3. `sim-inertias` · replaces Figure 10.12, the artwork of ten shapes and their
   moments of inertia · moment-of-inertia, choosing-a-moment-of-inertia,
   mass-distribution-and-inertia · standardisation and variation by slider:
   the book's table gives ten formulas and no way to compare them. Here all
   ten are listed in the book's order with a bar each, the body's $I$ as a
   share of what the same mass would have with all of it at the point farthest
   from the axis, so the hoop about its axis fills its bar and every other
   body falls short by how far in its mass sits; the chosen body is drawn with
   its axis and its formula is worked in the readout. The inner radius of the
   ring runs the ring from a disk (50%) to a hoop (100%) · **still**: a body
   and its axis have no time in them · the body (ten options, a dropdown since
   a row of ten would wrap, default the solid cylinder about its axis, the
   example's merry-go-round), $\kR$ (0.25 to 2.00 m, default 1.50, position;
   also the slab's $b$ and the ring's outer radius $R_2$), $\ell$ (0.25 to
   3.00 m, default 1.00; also the slab's $a$) and $R_1$ (0.05 to 1.90 m,
   default 1.00, held below $R_2$); a slider a formula has no use for is held.
   The mass is fixed at the example's 50.0 kg: it scales every $I$ alike and
   changes no bar, so its slider went (four controls) · "A solid cylinder
   about its axis: 56.25 kg·m², 50% of what 50.0 kg would have all 1.50 m
   from the axis." · none: the ten bars · 2D from a locked view (rule 28.2),
   as the book prints each shape. Readout: the body's formula, its numbers
   and the result on one line.
   works: read off the image (ten bodies, in the book's order left to right
   and down: hoop about cylinder axis $MR^2$; annular cylinder (or ring) about
   cylinder axis $\frac{M}{2}(R_1^2 + R_2^2)$; solid cylinder (or disk) about
   cylinder axis $\frac{MR^2}{2}$; solid cylinder (or disk) about central
   diameter $\frac{MR^2}{4} + \frac{M\ell^2}{12}$; thin rod about axis through
   center ⊥ to length $\frac{M\ell^2}{12}$; thin rod about axis through one
   end ⊥ to length $\frac{M\ell^2}{3}$; solid sphere about any diameter
   $\frac{2MR^2}{5}$; thin spherical shell about any diameter
   $\frac{2MR^2}{3}$; hoop about any diameter $\frac{MR^2}{2}$; slab about ⊥
   axis through center $\frac{M(a^2 + b^2)}{12}$. Each is drawn with its axis
   as a line through it and its dimensions marked) · must hold (every formula
   as the image prints it; the default body gives the example's 56.25 kg·m²;
   the shares: hoop 100%, ring 50% to 100% with $R_1$, cylinder about its axis
   50%, both rods 33%, sphere 40%, shell 67%, hoop about a diameter 50%, slab
   33%; the chosen row is the one marked; names and bars never run into each
   other or into the body).
4. `sim-merry-go-round` · replaces Figure 10.13, the father pushing the
   merry-go-round · newtons-second-law-rotation, mass-distribution-and-inertia,
   choosing-a-moment-of-inertia · variation by slider and flow by animation:
   the example's two parts are one slider, the child's mass, at nothing and at
   18.0 kg, and where she sits is the other; a stacked bar adds her $mr^2$ to
   the platform's $\frac{1}{2}MR^2$, and the graph runs the same push on the
   empty platform (dashed, to the book's 13.3 rad/s) and the loaded one (to
   8.89 rad/s) · arrows: symbolic (the push) and kinematic (the turn) ·
   **moving**: the discussion times the push at 2.00 s, so the platform spins
   up from rest for 2.00 s and holds · the child's mass (0 to 40.0 kg, default
   18.0, a dashed circle at 0 for part (a)) and her distance from the center
   (0 to 1.50 m, default 1.25, position). The push stays the book's 250 N at
   the rim and the platform its 50.0 kg and 1.50 m: those two sliders scaled
   both lines alike and said nothing about where the mass sits, and the wheel
   of 10.10 already varies the force · "With the 18.0 kg child 1.25 m from
   the center, the platform turns at 8.89 rad/s after 2.00 s." · beside: $\omega$
   against $t$, axes fixed at 0 to 2.00 s and 0 to 15 rad/s · 2D, seen from
   above. Readout, two formulas on two lines:
   $\kalpha = \frac{\ktau}{\kI}$ with $\kI$ written out and the book's numbers
   (375 N·m over 56.25 + 28.13 kg·m², 4.44 rad/s²), and $\omega = \alpha t$ at
   2.00 s. At no child her term leaves the sum.
   works: parts (a round platform seen from above, turning about its center;
   four handrails from the center to the rim, as the book's crossed rails; the
   child on the platform, turning with it; the father outside the rim, hands
   on the edge; the push arrow at the rim, along the tangent; the radius $R$
   from the center to where he pushes; the child's distance $r_c$ from the
   center to her) · flow (the platform, rails and child turn counterclockwise
   with $\theta = \frac{1}{2}\alpha t^2$; the father and his push stay) · must
   hold (push perpendicular to the radius at the rim and turning the platform
   the way it turns; the child stays at $r_c$ from the center and inside the
   rim; $\tau = 1.50 \times 250 = 375$ N·m; empty $I = 56.25$ kg·m²,
   $\alpha = 6.67$ rad/s², 13.3 rad/s at 2.00 s; with the child
   $I = 56.25 + 28.13 = 84.38$ kg·m², $\alpha = 4.44$ rad/s², 8.89 rad/s at
   2.00 s; the bar's two parts add to its total; the solid line never rises
   above the dashed one; the moving point sits on the solid line) · read off
   the image (labels "Merry-go-round", $r$ from the center to the father's
   hands, **F** at the rim, a right-angle mark, "**F** ⊥ r for maximum α";
   the child kneels near the rim on the side away from the father; the father
   stands outside and pushes along the rim. The numbers are the example's:
   250 N, 50.0 kg, 1.50 m, 18.0 kg at 1.25 m. The alt text says the platform
   moves counterclockwise; the image shows only the push).

Second figure pass, 2026-11-30 (Claude Fable 5.2): all four rebuilt as the lines above say. Checked on screenshots in both themes at the opening state, the end of the run and each slider's extremes. Dropped on the way: the platform's mass and the push as sliders of `sim-merry-go-round`, the mass slider of `sim-inertias`, the columns of five and seven small readings beside the wheel and the table.

Photographs: the racing bicycle (Figure 10.14) sits inside a conceptual
question and travels on that item's card, as `ch10/config.md` decides; it is
not drawn in the text. The bike wheel of 10.10 is a drawing, not a
photograph, and is replaced.

Figures that serve exercises: the motorcycle wheel (Figure 10.15) belongs to
a problem the book leaves unkeyed, so the problem is left out and the figure
with it, named in `notes`. The problems that are kept refer to no figure.

Extra simulations (rule 15), thought through, judged and decided:

- A hoop and a disk of the same mass and radius side by side under the same
  torque, which is the second conceptual question. Left: `sim-inertias`
  ranks all ten bodies by how far out their mass sits, the hoop at 100% and
  the disk at 50%, and `sim-merry-go-round` shows what a larger $I$ does to
  $\alpha$.
- The cardboard clock face with the lump of putty of the Take-Home
  Experiment. Left: it is a torque from a weight at 3 o'clock against the
  friction of a loose nail, which the section gives no numbers for.
- A rod on a pivot with two lead weights in its holes, which is the last AP
  item. Left: it would answer the question the reader is asked.

Figure pass, 2026-09-15 (Claude Fable 5.1). `sim-bike-wheel`: the mitten is now a fist on a forearm (`fist()` in this file) and the hand's label moved beyond the forearm. `sim-inertias`: the headline takes "An" before a vowel. `sim-merry-go-round`: the child is a person seen from above (shoulders and head, `personAbove()` in this file) facing the way the platform carries her, the father stands outside the rim behind his push with both hands on the edge, and the child's and the angular acceleration's labels go through the labeller, blocked from the headline and the graph. `sim-point-mass` looked at and left as built.

## Exercises

- The Check Your Understanding (fs-id2404667, torque and moment of inertia
  depend on more than one factor) is keyed by the book and is set inline
  after `merry-go-round`, the example it follows, Understand.
- 5 conceptual questions, none keyed, each an open item with an AI-marked
  suggested approach: `cq1` (fs-id2655227, the rod about its end against a
  point mass at its center, Analyze), `cq2` (fs-id2450048, hoop against disk
  and shell against sphere, Understand), `cq3` (fs-id1222304, a small force
  with a large torque and the reverse, Understand, citing `point-mass`),
  `cq4` (fs-id2680047, the racing bicycle's rims, Analyze, Figure 10.14 on
  its card) and `cq5` (fs-id1401566, the ball sliding and rolling up two
  ramps, Analyze).
- 3 AP items of the section's own kept here. `ap1` (fs-id1721000, the chisel
  on the lathe) is keyed (b) and is a graded choice, Apply. `ap5`
  (fs-id1669125, the two sizes of disk) is keyed (d) and is a graded choice,
  Analyze; the book appends the stem of the next item to its answer key, and
  that stray sentence is left off. `ap6` (fs-id1338880, the rod with two
  lead weights) has no key and is an open item with an AI-marked approach,
  Create; its stem repeats a clause of its own question and is kept as the
  book prints it.
- 3 AP items held for 10.5 with `source_section: "10.3"`, since they ask
  about angular momentum: the Ferris wheel (fs-id438270), the lever whose
  angular momentum is to be measured (fs-id1500072) and the setup for
  determining angular acceleration and angular momentum (fs-id2003821).
  `exercise_notes` says so.
- 4 AP items taken from 10.4 with `source_section: "10.4"`, since each asks
  how a torque changes an angular velocity: `ap2` (fs-id2004322, the two
  gears, keyed (a), graded choice, Understand), `ap3` (fs-id1292713,
  doubling the torque against halving the radius, open, AI approach, Analyze),
  `ap4` (fs-id1543406, the fishing reel, keyed (c), graded choice, Analyze)
  and `ap7` (fs-id1628274, two people pushing a merry-go-round, open, AI
  approach, Create).
- 7 problems keyed and kept: `p1` (fs-id1198532, the merry-go-round with the
  child, multi 0.338 s, 0.0403 rev, 0.313 s), `p3` (fs-id2669875, the boxer's
  forearm, 0.50 kg·m²), `p5` (fs-id2449638, the grindstone, multi 50.4 N·m,
  17.1 and 17.0 rad/s²), `p7` (fs-id3064540, Zorch slowing Earth,
  3.96 × 10¹⁸ s), `p9` (fs-id2962557, the rod about its center from the rod
  about its end, open with the book's proof as its solution), `p10`
  (fs-id2514768, the gymnast, 2.0 ms for part (a) with the book's (b) and (c)
  in the solution) and `p11` (fs-id1930191, the flywheel car, 17,500 rpm for
  part (a) with the book's (b) and (c) in the solution).
- 4 problems left out, having no answer in the book's key: the skater as a
  cylinder with rod arms (fs-id2659846), the soccer player's kick
  (fs-id966811), the motorcycle wheel as an annular ring (fs-id3397406, with
  Figure 10.15) and the automobile drive train (fs-id1128778).
- No generated questions: every node of the section has a book exercise that
  tests it.
- Weights: `cq1`, `cq2` and `cq4` give `mass-distribution-and-inertia` the
  full value and `moment-of-inertia` 2; `cq3` tests `torque` alone; `cq5`
  tests `newtons-second-law-rotation` with `moment-of-inertia` at 2, since
  the argument is that a frictionless ramp exerts no torque about the ball's
  center, so its spin cannot change and cannot be traded for height; the
  Check Your Understanding tests `mass-distribution-and-inertia` with
  `torque` at 2; `ap1`, `ap2`, `ap3`,
  `ap4` and `ap7` test `newtons-second-law-rotation` with
  `torque-on-a-point-mass` at 2 where the lever arm is the point; `ap5` and
  `ap6` test `choosing-a-moment-of-inertia` with `mass-distribution-and-inertia`
  at 3; `p1`, `p5`, `p7`, `p10` test `newtons-second-law-rotation` with
  `rotational-dynamics-strategy` at 3 (`p7` at full value, since it asks for
  the steps); `p3` tests `newtons-second-law-rotation`; `p9` and `p11` test
  `choosing-a-moment-of-inertia`, `p11` with `moment-of-inertia` at 2.

## Views

- Formulas: the five equations of the section already in `chapter.json`,
  four important and `eq-force-on-point-mass` not.
- Definitions: the ten variables of the section, and three glossary terms,
  torque, rotational inertia and moment of inertia.
- Concept map: the six nodes above with their edges into 4.x, 9.2 and 10.1.

## Colour

The page binds force, position, acceleration, torque, rotational-inertia,
angular-acceleration, angular-rate and time. Every figure but the table of
shapes draws a force and a distance from the axis; `sim-point-mass` draws the
linear acceleration $a = F/m$ beside the force and the distance gone along
the path as a position; `sim-bike-wheel` and `sim-merry-go-round` read out
the angular velocity the push produces and the time it has acted, and
`sim-merry-go-round` graphs them. The masses $m$ and $M$ wear the mass type
on their sliders and in the readouts; the lengths $\ell$, $a$ and $b$ of a
body and the angle turned stay untyped and in ink, as the chapter decided.

## Wanted at chapter level

- variables `10.3/F` → 10.3-point-mass
- variables `10.3/m` → 10.3-point-mass
- variables `10.3/r_curv` → 10.3-point-mass
- variables `10.3/a` → 10.3-point-mass
- variables `10.3/α` → 10.3-point-mass
- variables `10.3/τ` → 10.3-point-mass
- variables `10.3/M` → 10.3-moment-of-inertia
- variables `10.3/R` → 10.3-moment-of-inertia
- variables `10.3/I` → 10.3-moment-of-inertia
- variables `10.3/I_c` → 10.3-merry-go-round
- equations `eq-force-on-point-mass` → 10.3-point-mass
- equations `eq-torque-on-point-mass` → 10.3-point-mass
- equations `eq-moment-of-inertia` → 10.3-moment-of-inertia
- equations `eq-second-law-rotation` → 10.3-second-law-rotation
- equations `eq-angular-acceleration-from-torque` → 10.3-second-law-rotation
- `ch10/COLOR.md` row for 10.3: add `acceleration`, `angular-rate` and `time` to the types bound, for the reasons under Colour above.
- `ch10/config.md` and `exploration.md` say Figure 10.15, the motorcycle wheel, travels on its problem's card; that problem (fs-id3397406) is unkeyed and left out, so the figure appears nowhere on the page. Nothing is wanted unless the chapter pass would rather keep the figure another way.

Decided in the chapter pass (2026-09-14): every anchor above is written on
its row, and `ch10/COLOR.md`'s row for 10.3 now lists `acceleration`,
`angular-rate` and `time` with the reason. Figure 10.15 stays where it is,
nowhere: its problem is unkeyed and left out, `notes` says so, and
`ch10/config.md` records that 10.15 and 10.36 are the two numbers of the
chapter that no page shows. 10.1's grindstone problem (fs-id3225958) is set
here as `p12` with `source_section: "10.1"`, tagged
`newtons-second-law-rotation` with `choosing-a-moment-of-inertia` and 10.2's
`rotational-kinematic-equations` at weight 2, and `exercise_notes` says so.

## Derivations

- The rotational analog of Newton's second law for a point mass, $\tau = mr^2\alpha$ (printed block) · score 3 · built as drv-torque-point-mass: one node from $F = ma$ through $a = r\alpha$ and $\tau = rF$; replaces the inline chain and the three displayed lines
