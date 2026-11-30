# Plan: 9.5 Simple Machines (m42174)

Source: `source.md` (converted from CNXML by `tools/cnxml2md.py`). Status:
built 2026-09-11 without a review stop, on Chen's instruction to finish the
book in one job.

The section that turns the second condition for equilibrium into a working
device. Four sketch figures (9.21 to 9.24), no photograph, no table, one
worked example, two AP items (the first keyed), four conceptual questions
and seven problems, four of them keyed. No Check Your Understanding box,
so nothing is inline. One page (rule 11).

## Sub-concepts (page headers)

The module prints no header of its own, only the run of the argument: the
definition of mechanical advantage, the lever worked out on a nail puller,
two more lever types, the inclined plane, the crank and the wheel, and the
pulleys. Page structure, one block per idea:

1. `machines` **Simple machines and mechanical advantage** (book: what a
   simple machine is, that energy is still conserved because a machine
   cannot do more work than the energy put into it, the definition of
   mechanical advantage and its equation). The variables $\text{MA}$,
   $\kFi$ and $\kFo$ and the equation `eq-mechanical-advantage` anchor here.
2. `lever` **The lever and the nail puller** (book: the lever and its
   fulcrum; Figure 9.21; the three vertical forces on the puller; the
   torque balance about the pivot; $\kli\kFi = \klo\kFo$; the rearrangement
   to $\kFo/\kFi = \kli/\klo$; $\text{MA} = \kli/\klo$ and the sentence
   that it is true for levers in general). $\kFnail$, $\kN$, $\kli$,
   $\klo$ and the equations `eq-lever-balance` and `eq-lever-ma` anchor
   here.
3. `wheelbarrow` **The wheelbarrow and the shovel** (book: the two lever
   types whose input and output forces sit on the same side of the pivot;
   Figure 9.22; Example, What is the Advantage for the Wheelbarrow?).
   $\kwgt$ and the equation `eq-input-force` anchor here; the example is
   `ex-wheelbarrow`.
4. `incline` **The inclined plane** (book: pushing a cart up a plane is
   easier than lifting it, and the work done is the same either way; the
   ramps of the Egyptian pyramids).
5. `crank` **Cranks, wheels and gears** (book: a crank is a lever that can
   be rotated $360^\circ$ about its pivot, its mechanical advantage is the
   ratio of the radii, and the simplified car axle has one below one;
   Figure 9.23). The equation `eq-crank-ma` anchors here.
6. `pulleys` **Pulleys** (book: an ordinary pulley has a mechanical
   advantage of one, combinations multiply force, and the number of cables
   pulling directly on the load is about the mechanical advantage of the
   system; Figure 9.24). $\kTf$ and the equation `eq-pulley-force` anchor
   here.

References to other sections of the book are plain text. The book's
$\text{MA}$ has no macro and is set in ink, since it is a ratio of two
forces and so a pure number; every $F$, $w$, $N$ and $T$ takes the force
hue and every lever arm and radius the position hue. The generic $d_1$,
$d_2$, $r_\text{i}$ and $r_\text{o}$ of the wheelbarrow and crank
paragraphs stay in plain LaTeX, as the book writes them, since the chapter
gives them no symbol row.

Learning objectives, the section summary and the glossary come out of the
running text into the tables and the views. Every exercise goes to the
Exercises document.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| simple-machine | idea | machines | the opening paragraph; CQ 1 and CQ 4 |
| mechanical-advantage | result, eq-mechanical-advantage | machines | the first equation and the glossary; problems 1 and 3; AP 1 |
| lever | idea, eq-lever-balance | lever | the derivation from the second condition; CQ 2 |
| lever-mechanical-advantage | result, eq-lever-ma | lever | the general lever equation; the worked example; problems 1, 3 and 5 |
| crank-and-wheel | result, eq-crank-ma | crank | the crank and the simplified car axle; problem 4 (unkeyed, left out) |
| pulley-mechanical-advantage | result, eq-pulley-force | pulleys | the three combinations of Figure 9.24; CQ 4; problems 6 and 7 |

The section leans on `torque`, `perpendicular-lever-arm`,
`torque-from-lever-arm` and `second-condition-equilibrium` (9.2), on
`force` and `free-body-diagram` (4.1), `weight` (4.3), `normal-force` and
`tension` (4.5), `newtons-third-law` (4.4) and on 7.1's `work`, which is
still a placeholder; the coverage rows mark each of them as used where the
text uses it.

`crank-and-wheel` is the one node of the section whose only book problem
(problem 4, the car axle) is unkeyed and therefore left out, so no
exercise tags it. Rule 13 says no question is generated in the book's
place, and none is; the node is carried by the narrative and by the crank
figure.

## Figures

id · replaces · concepts · what moves · sliders · headline · graph · 3D

Every figure of this section is **still**. Nothing in a simple machine has
a time in it: the nail is not moving while the torques balance, the
wheelbarrow is held up, the crank is turned through an angle that does not
matter, and the pulleys hang. Each figure answers its sliders and nothing
else, registers no cycle and carries no transport (rule 14, and the
chapter config's reading of it).

Re-examined 2026-11-30 (Claude Fable 5.2), with the book's images open. As a set the five
drawings were small, three of them leaned on bar charts because their arrows were not to scale,
and the crank's three circles said less than the book's own drawing. Now each machine has one
picture with every force to one scale: the lever shows its torque balance as two equal areas,
the wheelbarrow opens on Example 9.3 and has the shovel as its second state, the ramp shows work
as two equal areas, the pulleys show the rope taken in against the rise of the load, and Figure
9.23 is the book's image again.

1. `sim-nail-puller` · replaces Figure 9.21 · lever, lever-mechanical-advantage,
   mechanical-advantage · value add: the three forces to one scale, laid along the lever under
   the puller, with each torque as a rectangle (lever arm wide, force tall) so the balance is two
   equal areas · arrows: symbolic (forces at rest) · still · sliders $\kli$ (0.20 to 0.60 m,
   position, default 0.45) and $\klo$ (0.020 to 0.060 m, position, default 0.050); the nail's
   pull is fixed at 1,000 N, since a force slider only rescales the picture · headline: the push
   that balances the nail's 1,000 N from that far out · no graph · 2D.
   works: parts: a plank; a nail in it, head just proud; a curved bar whose heel rests on the
   plank (the pivot) and whose claw reaches under the nail head; a hand gripping the handle;
   below, the same lever as a straight line with its forces · flow: none · must hold: heel on the
   plank and claw under the nail head at every setting; the hand, pivot and nail of the scene
   stand directly over the three forces of the diagram (dashed drops); $F_\text{i}$ and
   $F_\text{n}$ point down and $N$ up, all at 0.18 units per newton, $N = F_\text{i} +
   F_\text{n}$; the two rectangles have equal area at every setting; the horizontal scale is one
   scale (1,500 units a metre) for both lever arms · read off the image: no numbers; labels
   $F_\text{i}$, $F_\text{n}$, $N$, $F_\text{o}$, $l_\text{i} = r_{\text{i}\perp}$,
   $l_\text{o} = r_{\text{o}\perp}$; the image's arms are about 9 to 1, which is the opening
   ratio; $F_\text{o}$ acts on the nail and is left off the puller's diagram, as the caption
   says. The alt text does not mention $F_\text{o}$ or the lever arms.
2. `sim-wheelbarrow` · replaces Figure 9.22 (a) and (b) · lever, mechanical-advantage · value
   add: the worked example's forces to scale, and what moving the load or the lifting hand does
   to them; the shovel as the case with MA below one · arrows: symbolic · still · choice
   wheelbarrow / shovel; $\klo$ and $\kli$ (position), their ranges set by the machine: barrow
   $\klo$ 0.05 to 0.60 m (default 0.075), $\kli$ 0.80 to 1.30 m (default 1.02), mass fixed at
   the example's 45.0 kg; shovel $\kli$ 0.40 to 0.90 m (default 0.60), $\klo$ 0.90 to 1.30 m
   (default 1.10), load fixed at 5.00 kg (the book gives the shovel no numbers; its picture's
   arms are about 0.55 to 1) · headline: the lift against the weight and the MA · no graph · 2D.
   works: parts: (a) a wheel on the ground, its axle the pivot; a frame from the axle up to the
   grips; a tray on the frame over and behind the wheel; a leg; the center of gravity inside the
   tray. (b) a shaft with a D-handle held by the rear hand (the pivot), the front hand part-way
   along, the blade and its heap at the far end with the center of gravity in the heap · flow:
   none · must hold: barrow: $w$ down at the CG, $F_\text{i}$ up at the grips, $N$ up from the
   ground through the axle, nothing drawn under the ground but dimension lines; $F_\text{i} + N
   = w$; opens on 441 N, 32.4 N and 409 N. Shovel: $F_\text{i}$ up at the front hand,
   $F_\text{rh}$ down at the rear hand, $w$ down at the CG, $F_\text{i} = F_\text{rh} + w$,
   $F_\text{i} > w$. Arrows of one machine share one scale (0.45 units per newton on the barrow,
   1.5 on the shovel, whose forces are a tenth the size) · read off the image: (a) $w$,
   $F_\text{o}$, $F_\text{i}$, $N$, CG, $l_\text{i}$, $l_\text{o}$; (b) $F_\text{rh}$,
   $F_\text{i}$, $F_\text{o}$, $w$, CG, $l_\text{i}$ (rear hand to front hand), $l_\text{o}$
   (rear hand to CG). $F_\text{o}$ is the lever's force on the load and is left off, as in 9.21.
   Example 9.3: 7.50 cm, 1.02 m, 45.0 kg, 32.4 N, 409 N.
3. `sim-incline` · replaces nothing: a **Sim** · simple-machine, mechanical-advantage · value
   add: the book says the force is less and the work the same and draws neither; the push and
   the lift are drawn to scale on the ramp, and below it the two paths are laid flat at the
   scene's own scale with the force standing on each, so the two works are two equal areas ·
   arrows: symbolic · still · sliders $\theta$ (15° to 60°, angle, default 20°) and $h$ (0.75 to
   1.5 m, position, default 1.5); the cart weighs a fixed 500 N · headline: push against weight,
   path against height, one work · graph below, force against distance, 0 to 6 m and 0 to 600 N,
   its metre the scene's metre (180 units) · 2D.
   works: parts: a ramp on the ground; a cart on it pushed along the slope; the same cart beside
   the ramp's vertical face, lifted · flow: none · must hold: push $= w\sin\theta$ along the
   slope and lift $= w$ straight up, both at 0.3 units per newton; ramp length $h/\sin\theta$;
   each rectangle as wide as its path is long in the scene; both areas $wh$ at every setting.
4. `sim-crank` · Figure 9.23 · **reverted to the book's image (2026-11-30)**: the drawing was
   three pairs of circles with $r_\text{i}$ and $r_\text{o}$ on sliders, and the only thing the
   sliders showed was the ratio the text already prints; the book's hand on a crank, axle
   behind a wheel and pulley on its bracket say what the three machines are, which the circles
   did not. Now a `photo` row; its four referents are gone.
5. `sim-pulleys` · replaces Figure 9.24 (a), (b) and (c) · pulley-mechanical-advantage,
   mechanical-advantage · value add: the count of cables against the pull, to scale, and what
   the book's picture cannot show: the rope taken in is $n$ times the rise of the load ·
   arrows: symbolic; the rope moves only as the reader drags · still · choice $n$ = 1, 2, 3, 4
   cables (default 2, the book's panel (a)); slider: rope pulled $d$ (0 to 1.2 m, position,
   default 1.0); load fixed at 100 kg, 980 N (problems 6 and 7 use the 115 kg engine, so the
   figure does not) · headline: the share each cable carries and how far the load has risen ·
   no graph · 2D.
   works: parts: a ceiling; fixed sheaves hung from it; a movable block (a bar carrying the
   lower sheaves) with the load hung under it; one cord: tied to the ceiling when $n$ is even
   and to the block when $n$ is odd, then down and up round the sheaves in turn, its last leg
   coming down off a fixed sheave to the hand · flow: the hand goes down by $d$, the block and
   load come up by $d/n$, the cord keeps its length · must hold: exactly $n$ legs end on the
   block, each with an arrow $T = w/n$; the hand's arrow is the same $T$; $w$ on the load, all
   at 0.12 units per newton; every leg vertical and tangent to its sheave; legs side by side so
   they can be counted; the two brackets read $d$ and $d/n$ on one length scale (150 units a
   metre); block and sheaves never touch at full pull · read off the image: T on every leg and
   on the free end, w, MA ≈ 2, 3, 4. The book stacks its sheaves on one axis and in (c) pulls the
   free end upward off a movable sheave (one fixed, two movable); here the legs are spread side
   by side and the free end always comes down off a fixed sheave, so $n = 4$ has two fixed
   sheaves. The count on the load is the same.

Photographs: the section has none. Three of its four images are replaced
and kept as `originals` with the widths the CNXML gives them (250, 250,
350); Figure 9.23 is kept as the book draws it (width 200).

No figure exists only to serve exercises. Problems 1 and 5 refer to Figure
9.21, problem 3 and the second AP item to Figure 9.22, problem 4 to Figure
9.23(b) and problems 6 and 7 to Figure 9.24(a) and (c); each of those
numbers is carried by the figure that replaces it, with the book's image
under it, so the references land.

Extra simulations (rule 15), considered:

- **Built.** `sim-incline`, the ramp against the straight lift. The
  inclined plane is the one machine the section names that the book draws
  no figure for, and it is where the book states the trade the whole
  section rests on: "the applied force is less" but "the work done in both
  cases is the same". No required figure of the section shows a force
  bought with a distance, so this opens a view the text asserts and never
  draws.
- **Left.** A lever whose bar tilts through a small angle so that the two
  ends sweep $\kli\theta$ and $\klo\theta$: it makes the same point about
  force traded for distance as the inclined plane, and two figures for one
  idea is one too many.
- **Left.** A gear train, with the mechanical advantage as the ratio of
  the tooth counts. The book names gears in one clause and gives them no
  equation of their own beyond the ratio of the radii, which `sim-crank`
  already draws, so anything more would be invented.
- **Left.** A scissors as a double lever (conceptual question 1). The
  question is worth more asked than answered, and the nail puller figure
  already carries the single lever it is analogous to.

**Figure pass (2026-09-14, Claude Fable 5.1).** `sim-nail-puller` draws a nail with a head, the claw of the puller closed under it and a hand with its wrist on the handle, the input force labelled below its arrow. `sim-wheelbarrow` adds the person who lifts, the library's silhouette in the lean pose with both hands on the handles, and anchors the lift at the hands; the shovel state keeps its rear hand at the pivot. The side-view hand (`grip`) is drawn here because the library has none. The incline, crank and pulleys stand as they were.

## Exercises

- No Check Your Understanding boxes; nothing inline.
- 4 conceptual questions, `cq1` to `cq4`, Understand, none keyed, each
  with an AI-marked suggested approach: `cq1` (fs-id2581856, scissors,
  citing `lever`), `cq2` (fs-id2597028, the nail puller pulled at a
  constant rate and with an acceleration, citing `lever`), `cq3`
  (fs-id2730066, the mechanical advantage of a wheelbarrow, citing
  `wheelbarrow`), `cq4` (fs-id1428982, the pulley and the piano, citing
  `pulleys`).
- 2 AP test prep items: `ap1` (fs-id2166007, why torque is integral to the
  force a simple machine gives, Understand, keyed, so the book's own
  answer stands as the solution of an open item) and `ap2` (fs-id1777151,
  the wheelbarrow filled with twenty bricks, Apply, unkeyed, kept as an
  open item with an AI-marked approach). `ap2` opens "Figure 9.24(a) shows
  a wheelbarrow", which is the number the AP Physics edition prints; in
  this edition Figure 9.24 is the pulley combinations and the wheelbarrow
  is Figure 9.22, so the item is set with 9.22 and `exercise_notes` says
  so.
- 4 problems keyed and kept: `p1` (fs-id3038577, the nail puller's
  mechanical advantage and the force it needs, multi), `p3`
  (fs-id3530769, the wheelbarrow's mechanical advantage, the lift and the
  force on the ground, multi), `p5` (fs-id2552465, the force the nail
  puller puts on the supporting surface, number), `p7` (fs-id2696021, the
  engine on the four-cable pulley, multi).
- 3 problems left out, having no answer in the book's key: 2
  (fs-id1279744, the mower and the 2.0-m lever), 4 (fs-id2600332, the car
  axle's mechanical advantage) and 6 (fs-id1448216, the engine on the
  two-cable pulley).
- No item is held for a later section and none is taken from another
  section: every exercise the module prints tests what this section
  introduces, and `p5` and `p7`, which refer back to `p1` and to problem
  6, are printed here too.
- No generated questions. `crank-and-wheel` has no exercise, since its
  one problem is unkeyed; the node is noted here and nothing is written in
  the book's place.
- Weights (rule 20): `p1` and `p3` give `lever-mechanical-advantage` and
  `mechanical-advantage` their full value and `lever` weight 2, since the
  torque balance is behind the ratio rather than in the work; `p5` gives
  `lever` its full value and `mechanical-advantage` weight 1, since the
  ratio is only the first step and the rest is the first condition; `p7`
  gives `pulley-mechanical-advantage` its full value and
  `mechanical-advantage` weight 2; `cq1` gives `lever` its full value and
  `simple-machine` weight 1; `ap1` gives `mechanical-advantage` its full
  value and `lever` weight 2.

## Views

- Formulas: the six equations of the section already in `chapter.json`,
  all but `eq-input-force` important.
- Definitions: the nine variables of the section; the one glossary term,
  mechanical advantage.
- Concept map: the six nodes above with their edges into 4.1, 4.3, 4.4,
  4.5, 6.1, 7.1 and 9.2.

## Colour

The page binds force, position and torque. Every figure carries a force on
a slider or draws one: the input and output forces of the nail puller, the
lift and the weight of the wheelbarrow, the push and the weight on the
ramp, the force on the crank and the tension in the pulley cord. Four of
the five bracket a lever arm, a radius or a distance in the position hue.
The nail puller's readout states the torque each force makes about the
pivot, which is the one place the chapter's new type is written on this
page. The masses, the angle of the ramp, the count of cables and the
mechanical advantage itself stay in ink, the last because it is a ratio of
two forces and so a pure number.

## Wanted at chapter level

- variables `MA` → 9.5-machines
- variables `F_i` → 9.5-machines
- variables `F_o` → 9.5-machines
- variables `F_nail` → 9.5-lever
- variables `l_i` → 9.5-lever
- variables `l_o` → 9.5-lever
- variables `N` → 9.5-lever
- variables `w` → 9.5-wheelbarrow
- variables `T_force` → 9.5-pulleys
- equations `eq-mechanical-advantage` → 9.5-machines
- equations `eq-lever-balance` → 9.5-lever
- equations `eq-lever-ma` → 9.5-lever
- equations `eq-input-force` → 9.5-wheelbarrow
- equations `eq-crank-ma` → 9.5-crank
- equations `eq-pulley-force` → 9.5-pulleys
- concepts `simple-machine`: its prerequisite `work` is 7.1's and is still
  a placeholder, so the edge hangs until Chapter 7 is built. Nothing to
  change; it is written down here so that the chapter pass does not read
  it as a slip.

**Decided in the chapter pass (2026-09-12).** Every anchor above is written.
`simple-machine`'s prerequisite `work` is no longer a placeholder: 7.1 is
built, the node carries its `why` and its `evidence`, and the edge holds.
The wheelbarrow AP item keeps the number this edition gives the wheelbarrow,
Figure 9.22, with the note that the AP Physics edition prints it as Figure
9.24(a).

## Derivations

- The mechanical advantage of a lever, $\text{MA} = l_\text{i}/l_\text{o}$ (printed block, three lines) · score 2 · built as drv-lever-mechanical-advantage: one node from the balanced torques of $F_\text{i}$ and $F_\text{nail}$ to $\text{MA}$; replaces the three displayed lines and stands before "This equation is true for levers in general"
