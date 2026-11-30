# Plan: 9.2 The Second Condition for Equilibrium (m42171)

Source: `source.md`, converted from the CNXML. Status: built 2026-09-11
without a review stop, on Chen's instruction to finish the book in one job;
the per-section stop of rule 2, the plan review of rule 5 and the user picks
of rule 15 are replaced by this file, written before the section was built
and left for review after, as Chapters 1 to 6 did it.

The section that repairs what 9.1 left undone. The first condition says the
forces add to zero, and the hockey stick of 9.1 obeys it and rotates anyway;
this section names the quantity that decides whether it rotates, torque,
writes the second condition in it, and works the one example every reader
already has an intuition for, two children on a seesaw. Three sketch figures
(9.6 to 9.8), no photograph, one worked example, two boxed notes (the
opening Torque note and the Take-Home Experiment), four glossary terms, two
AP items, three conceptual questions, five problems of which three are keyed.
One page (rule 11).

## Sub-concepts (page headers)

The module prints no header of its own, so all five are the agent's (rule 3).

1. `torque-defined` **Torque: the turning effectiveness of a force** (book:
   the boxed Torque note; the "Several familiar factors" paragraph; Figure
   9.6; the paragraph that defines torque and carries the three equations).
   The variables $\ktau$, $\krlev$, $\krperp$, $\kF$ and $\theta$ and the
   equations `eq-torque`, `eq-perp-lever-arm` and `eq-torque-perp` anchor
   here.
2. `pivot` **The pivot you choose, and the two ways a torque can turn**
   (book: Figure 9.7; the paragraph on the perpendicular lever arm being the
   shortest distance; the paragraph on the newton-meter and the 40 N push on
   the door; the paragraph on the torque always being calculated about a
   chosen pivot; the paragraph on the two possible directions).
3. `second-condition` **The second condition for equilibrium** (book: the
   paragraph that states the condition in italics, its equation and the sign
   convention). `eq-net-torque-zero` anchors here.
4. `seesaw` **Two children on a seesaw** (book: the paragraph on the
   intuition everyone has about seesaws; Figure 9.8; Example 9.1, She Saw
   Torques On A Seesaw, with its strategy, both solutions and its
   discussion). The example is `ex-seesaw`. The variables $\ktauone$,
   $\ktautwo$, $\kFp$, $\kwone$, $\kwtwo$, $\krone$, $\krtwo$ and $m$ and
   the equations `eq-seesaw-torques`, `eq-seesaw-balance`,
   `eq-seesaw-distance` and `eq-pivot-force` anchor here.
5. `seesaw-lessons` **What the seesaw teaches** (book: the four paragraphs
   that begin "Several aspects of the preceding example have broad
   implications", and the boxed Take-Home Experiment).
6. `anchored-object` **The five forces of the test prep item** (a short
   closing block that carries the unnumbered figure the AP item refers to,
   as 4.7's rescue block and 3.2's map of paths do). No coverage rows of its
   own.

The book gives its one example no number in the CNXML; the publisher prints
it as Example 9.1, the chapter's first, and the page follows that, as 3.4
did for Examples 3.4 and 3.5. Cross references to other sections of this
chapter and to other chapters are plain text; this section names none.
Learning objectives, the section summary and the four glossary terms come
out of the running text into the tables and the views (rule 4).

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| torque | idea, eq-torque | torque-defined | the six drawings of the door and the definition; the door and wrench problems; AP item 1 |
| perpendicular-lever-arm | idea, eq-perp-lever-arm | torque-defined | the dashed line in Figures 9.6 and 9.7; AP item 2 on the anchored object; the wrench question |
| torque-from-lever-arm | result, eq-torque-perp | torque-defined | the second form of the definition; every torque of the seesaw example, where θ = 90º |
| torque-depends-on-pivot | idea | pivot | Figure 9.7 about A and about B; the first lesson of the seesaw discussion |
| torque-sign-convention | idea | pivot | the counterclockwise-positive convention; the minus sign in the second child's torque |
| second-condition-equilibrium | result, eq-net-torque-zero | second-condition | the condition in italics and in equation form; the seesaw; the two children on a door |
| center-of-gravity | idea | seesaw-lessons | the third lesson of the discussion and the glossary row |
| balanced-seesaw | skill, eq-seesaw-distance | seesaw | Example 9.1 in both its parts; the repeat problem with a seesaw of its own mass |

The section leans on `point-of-application` and `first-condition-equilibrium`
(9.1), `force`, `weight` and `net-external-force` (4.x), `newtons-second-law`
(4.3), `free-body-diagram` (4.1), `resolving-vector` (3.2) and
`center-of-mass` (6.5); the coverage rows mark each as used where the text
uses it.

## Figures

id · replaces or Sim · concepts · what moves or still · sliders · headline ·
graph · 3D

Re-examined 2026-11-30 with the book's images open (the earlier figures were drawn from the alt text). The lines below replace the earlier ones.

1. `sim-door` · replaces Figure 9.6 (a) to (f) · torque, perpendicular-lever-arm, torque-from-lever-arm · value add: the six panels are five changes to one push, each to be compared with panel (a); here the door swings from rest under the torque, and a dashed door swings beside it under the push of panel (a), so "less effective" is seen as "swings less far in the same time" · arrows: kinematic (the turn arc $\ktau$ at the door's free edge, the way it swings), symbolic (the force) · moving: the door turns from rest through an angle proportional to $\ktau$ (constant torque from rest, so equal times give angles in the ratio of the torques), a 3 s loop with a 1.2 s hold; the force, its line of action, $\krlev$, $\krperp$ and $\ktheta$ turn with the door · $\kF$ (0 to 60 N, default 40, force), $\krlev$ (0.05 to 0.90 m, default 0.800, position), $\ktheta$ (0° to 180°, default 90, angle, dashed circles at 0°, 90°, 180°), and a choice of which way the push turns the door (counterclockwise, the book's (a); clockwise, its (d)) · headline on load "A 40 N push square to the door, 0.800 m from the hinges, makes 32.0 N·m.", the section's own sentence · no graph · 2D, from overhead as the book draws it. Readout: $\ktau = \krlev\kF\sin\ktheta$ with numbers on one line, $\krperp = \krlev\sin\ktheta$ on the next. Draws force, position, torque, angle.
   works: parts: a wall edge at the left; the hinge pin where wall and door meet; the door, a slab seen from above with its knob near the free edge; the force arrow with its HEAD on the door at the point of application (the book draws every push that way, (a) to (e)); the dashed line of action through that point; r measured along the door from hinge to the point; r⊥ from the hinge square to the line of action, with r = r⊥ when θ = 90° (the book writes "r = r⊥" on (a) to (d)); θ at the point of application between the force and the door line back to the hinges · flow: nothing flows; the door turns about the hinge, counterclockwise when the force arrives from the near side and clockwise from the far side · must hold: (1) opens on 40 N, 0.800 m, 90° and reads 32.0 N·m; (2) the dashed comparison door is hidden while the settings equal panel (a) and otherwise the two swing angles stand in the ratio of the torques at every instant; (3) θ = 0° or 180° leaves the door still and r⊥ = 0; (4) the clockwise choice mirrors the force to the far side and the door swings the other way, minus sign in the readout; (5) r⊥ is drawn square to the line of action and its printed length equals r sin θ; (6) no label on the door, the arrow or another label at any setting or instant · read off the image: no numbers on the image; labels F, F′, −F, r, r′, r⊥, θ, "r⊥ = r sin θ", "θ = 0°", "r⊥ = 0". The alt text does not say that the arrowheads touch the door or that (f) pulls along the door away from the hinges. The 40 N and 0.800 m are the section's own example ("you exert a torque of 32 N·m").
2. `sim-hockey-stick` · replaces Figure 9.7 (a) and (b) · torque-depends-on-pivot, torque, perpendicular-lever-arm · value add: the book shows two nails; here one nail slides the whole length of the stick, blade included, so $\krlev$, $\ktheta$ and $\krperp$ are redrawn for every pivot and the torque passes from counterclockwise through nothing to clockwise · arrows: kinematic (the book's arc from the point of application, the path that point takes about the nail), symbolic (the force) · moving: the stick rocks 8° about the nail the way the torque turns it and back, the point of application travelling along the arc, a 4 s loop with a 1.2 s hold; nothing rocks when the torque is zero · the nail's place along the stick from the toe of the blade (0.05 to 1.65 m, default 0.10 = A, position, dashed circles at A, at the point of application and at B), the push's direction from the shaft (20° to 160°, default 90 as the book draws it, angle, a dashed circle where the line of action runs through the nail); F is fixed at 30 N since `sim-door` already varies it · headline "About A the push turns the stick counterclockwise." · no graph · 2D from overhead, the stick laid along the stage (the book's picture turned a quarter turn, which keeps both senses of rotation). The hand of the earlier figure is dropped: the book draws none. Readout: $\ktau = \krlev\kF\sin\ktheta$ on one line, $\krperp = \krlev\sin\ktheta$ on the next. Draws force, position, torque, angle.
   works: parts: the stick, a shaft with a blade at a right-angle bend at its heel and two wraps of grip tape on the shaft, one below and one above the point of application; the nail, A in the BLADE (not on the shaft, as the earlier figure had it) and B near the top of the shaft; F with its head at the point of application between the two tapes, square to the shaft and pointing to the blade's side; the line of action; r from the nail to the point of application; r⊥ from the nail square to the line of action; θ at the point of application between the force and r · flow: none; about A the stick turns counterclockwise, about B clockwise · must hold: (1) at A counterclockwise, at B clockwise, as in the book; (2) on the shaft with the push square to it θ = 90° and r⊥ = r, as panel (b) draws it; (3) in the blade r runs diagonally and θ < 90°, as panel (a) draws it; (4) a nail at the point of application, or on the line of action, gives no torque and no rock; (5) r is a solid line and r⊥ a dashed one so the two position lines are told apart; (6) the rock and the arc agree in sense with the sign in the readout · read off the image: labels Nail, A, B, F, r, r⊥, θ; no numbers. The sizes are ours: shaft 1.40 m, blade 0.30 m, F applied 0.70 m from the heel, A 0.20 m from the heel along the blade, B 1.25 m up the shaft, F = 30 N.
3. `sim-seesaw` · replaces Figure 9.8 · balanced-seesaw, second-condition-equilibrium, first-condition-equilibrium · value add: each torque is drawn as the rectangle its lever arm and weight span, so "the lighter child sits farther out" is seen as a long low rectangle equal in area to a short tall one; the plank tips towards the larger · arrows: symbolic (weights, supporting force) · still: a balanced seesaw stands still and an unbalanced one is drawn tipped · $m_1$ (10.0 to 50.0 kg, default 26.0, mass), $\krone$ (0.20 to 2.50 m, default 1.60, position), $m_2$ (10.0 to 50.0 kg, default 32.0, mass), $\krtwo$ (0.20 to 2.50 m, default 1.30, position), each with a dashed circle where it balances the other three · headline "The two torques are equal, so the seesaw balances." · no graph; the two rectangles under the seesaw, to the scene's own length scale · 2D. Readout: net $\ktau$ with numbers on one line, $\kFp = \kwone + \kwtwo$ on the next (part (b)). Draws force, position, torque, mass.
   works: parts: a plank on a triangular pivot standing on the ground; child 1 (lighter) on the left facing the pivot, child 2 on the right facing the pivot; w₁ and w₂ down from each child's middle, w₂ the longer; F_p up from the pivot, as long as the two together; r₁ and r₂ from the pivot to the line of each weight · flow: none · must hold: (1) opens on 26.0 kg at 1.60 m and 32.0 kg at 1.30 m, level; (2) weights 255 N and 314 N, F_p = 568 N, both torques 408 N·m (the book's 407.7 rounded); (3) arrow lengths to one scale, F_p = w₁ + w₂ in length; (4) rectangle widths equal the lever arms at the scene's scale and stand under them, heights in proportion to the weights, so areas are in the ratio of the torques; (5) the plank tips down on the side of the larger torque; (6) labels clear at slider extremes · read off the image: labels m₁, m₂, w₁, w₂, F_p, r₁, r₂; no numbers (they are Example 9.1's: 26.0 kg, 1.60 m, 32.0 kg, 1.30 m, 568 N).
4. `sim-any-pivot` · Sim · torque-depends-on-pivot, second-condition-equilibrium · value add: the section asserts in one sentence that the second condition holds about any point; here the reader slides the point and sees the three torques laid end to end return to zero every time · arrows: symbolic (forces; each torque a signed arrow on a torque axis) · still · one slider, the point the torques are taken about (−2.50 to 2.50 m from the pivot, default 0.50, position, dashed circles at the first child, the pivot and the second child, where one torque vanishes). The mass and distance sliders of the earlier figure are gone: they changed numbers, not the idea, and `sim-seesaw` has them · headline "About a point 0.50 m right of the pivot all three forces turn the seesaw, and the torques still cancel." · below the scene, a torque axis with the three torques head to tail · 2D. Readout: net $\ktau$ as the three products with numbers. Draws force, position, torque.
   works: only numbers, which are Example 9.1's: w₁ = 254.8 N at −1.60 m, w₂ = 313.6 N at +1.30 m, F_p = 568.4 N at 0. must hold: (1) the three torques sum to zero at every point; (2) about the pivot τ of F_p is zero and the other two are ±408 N·m; (3) about the first child's seat the torque of w₁ is zero and F_p(1.60 m) = w₂(2.90 m), which is part (b) by torques; (4) counterclockwise torques point right on the axis and the chain ends on the zero line; (5) every lever arm bracket runs from the chosen point to the line of its force.
5. `fig-forces` · reverted to the book's image (2026-11-30). The redraw was made from the alt text and was wrong against the image: the object is a bean with a dip in its upper edge, not a shoe; D is left of C, not right; E arrives from the left at about 25°, not from below at 45°; A comes down on the right-hand hump. A question that asks the reader to judge lever arms by eye needs the book's own geometry, and a still redraw adds nothing to it, so the image is kept as an unnumbered figure (eyebrow "Figure", caption the book's).

Photographs: the section has none, so none is kept and none is dropped.

Figures that serve exercises: the book prints one, the five forces on the
anchored object, and it is kept, since its item is kept (`fig-forces` above).
The problems of the section refer to no figure of their own.

Extra simulations (rule 15), thought through, judged and decided:

- **The net torque about any point (`sim-any-pivot`): built.** The section
  says in one sentence that if the second condition holds about one pivot it
  holds about every other, and then never draws it; the discussion after the
  example turns on it, and two of the section's own problems (the one asking
  for $\kFp$ from the second condition, and the repeat with a seesaw of its
  own mass) cannot be done without believing it. Sliding the pivot along the
  plank and watching three torques change while their sum stays at zero is a
  view neither the book nor the three required figures gives.
- A wrench with a length of pipe slipped over its handle, which is the third
  conceptual question. Left: `sim-door` already puts the distance from the
  pivot on a slider, and a wrench would be the same picture with a different
  sprite.
- The wrecking ball and the unsupported wall of the second conceptual
  question. Left: what the question turns on is whether the wall pivots at
  its base or slides, which is 9.3's stability, and a figure for it here
  would answer the question the reader is being asked.
- A torque meter that adds any number of forces on a bar. Left: it is
  `sim-seesaw` and `sim-any-pivot` with more arrows, and neither the text nor
  the exercises ask for more than three torques at once.

**Figure pass (2026-09-14, Claude Fable 5.1).** `sim-door` gains a handle, names the hinges above them, marks the turn `τ`, and sets its `r⊥`, `F` and `θ` labels through `label()` so a push close to the hinges no longer piles them up. `sim-hockey-stick` draws a hand round the grip and places the names near it (`F`, `θ`, `r⊥`, the hand, the nail) through the labeller, with the markers A and B moved to the free side of the stick. `sim-seesaw` and `sim-any-pivot` seat the children as the library's silhouette in the sit pose, set the weight and torque labels beside their arrows, stop the pivot's line at the plank and fill the torque bars solid. `fig-forces` is unchanged.

## Exercises

- All nine items are set at the end except the first conceptual question,
  which asks what three factors affect a torque; that is a short Understand
  check on the passage that has just been read, so it is placed inline after
  `torque-defined` (rule 12), as 4.7 places its two conceptual questions.
- 3 conceptual questions, none keyed, each an open item with an AI-marked
  suggested approach: `cq1` (fs-id2659358, the three factors, Understand,
  inline after `torque-defined`), `cq2` (fs-id3564976, the wrecking ball and
  the concrete wall, Analyze, citing `pivot`) and `cq3` (fs-id1430926, the
  pipe over the wrench handle, Understand, citing `torque-defined`).
- 2 AP items of the section's own. `ap1` (fs-id1330781, which situation
  involves no torque) is keyed with (a) and is a graded choice, Understand.
  `ap2` (fs-id1495433, the five equal forces on the anchored object) has no
  key, so it is kept as an open item with its five options as the book prints
  them and an AI-marked approach, Analyze, and the book's image rides on its
  card.
- 1 AP item taken from 9.4 with `source_section: "9.4"`: `ap3`
  (fs-id1383310, the best estimate of the torque a child on the end of a
  see-saw makes). It is a torque magnitude and nothing else, so it belongs
  here (`ch09/config.md` and `ch09/exploration.md` decide this, and 9.4's
  `exercise_notes` says so too). It has no key and is an open item with its
  four options as printed and an AI-marked approach, Apply.
- 3 problems keyed and kept: `p1` (fs-id1405750, the 55.0 N push on a door
  0.850 m from the hinges, keyed 46.8 N·m for part (a) with the book's own
  answer to part (b) in the solution), `p3` (fs-id2699718, the two children
  pushing opposite sides of a door, keyed 23.3 N) and `p5` (fs-id2989327, the
  seesaw repeated with a 12.0 kg plank whose center of mass is 0.160 m to the
  left of the pivot, keyed 1.36 m and 686 N).
- 2 problems left out, having no answer in the book's key: the wrench and
  its conversion to foot-pounds (fs-id1372921) and the item that asks for
  $\kFp$ from the second condition alone (fs-id1259724). The second is a
  loss, since it is the one problem that exercises `sim-any-pivot` directly;
  it is named in `notes` and in `exercise_notes`.
- Nothing else is taken from another section and nothing of this section's
  own is held back: a reader who has read 9.1 and 9.2 can do every problem
  the later sections print, so they stay where the book prints them
  (`ch09/config.md`).
- No generated questions: every node of the section has a book exercise that
  tests it.
- Weights: `cq3` and `ap2` give `perpendicular-lever-arm` its full value and
  `torque` a smaller one, since both turn on the lever arm alone; `cq2` gives
  `torque-depends-on-pivot` weight 2 beside the full value for `torque`;
  `ap3` gives `torque-from-lever-arm` weight 2, since the estimate is a
  weight times a lever arm; `p3` gives `torque` weight 3 beside the full
  value for `second-condition-equilibrium`; `p5` gives `balanced-seesaw` its
  full value and `second-condition-equilibrium` 4, `first-condition-equilibrium`
  3 and `center-of-gravity` 2, since the work of it is the seesaw and the
  three others are steps along the way.

## Views

- Formulas: the eight equations of the section already in `chapter.json`,
  the four stated and named ones important (`eq-torque`, `eq-perp-lever-arm`,
  `eq-torque-perp`, `eq-net-torque-zero`) and the four steps of the example
  not.
- Definitions: the thirteen variables of the section, and four glossary
  terms, torque, perpendicular lever arm, SI units of torque and center of
  gravity.
- Concept map: the eight nodes above with their edges into 3.2, 4.x, 6.5 and
  9.1.

## Colour

The page binds force, position and torque. Every figure draws a force (the
push on the door, the push on the stick, the two weights and the supporting
force of the seesaw), a position (the distance from the pivot, the
perpendicular lever arm, the two children's distances) and a torque (the
turning arc in each scene, the bars of `sim-any-pivot`, every readout). Mass,
the angle $\theta$ and the length of a door or a plank stay untyped and in
ink, as `ch09/config.md` decided. Nothing on the page binds time, velocity or
acceleration: statics has none of them.

## Wanted at chapter level

- variables `τ` → 9.2-torque-defined
- variables `r_lever` → 9.2-torque-defined
- variables `r_perp` → 9.2-torque-defined
- variables `F` → 9.2-torque-defined
- variables `θ` → 9.2-torque-defined
- variables `τ_1` → 9.2-seesaw
- variables `τ_2` → 9.2-seesaw
- variables `F_p` → 9.2-seesaw
- variables `w_1` → 9.2-seesaw
- variables `w_2` → 9.2-seesaw
- variables `r_1` → 9.2-seesaw
- variables `r_2` → 9.2-seesaw
- variables `m` → 9.2-seesaw
- equations `eq-torque` → 9.2-torque-defined
- equations `eq-perp-lever-arm` → 9.2-torque-defined
- equations `eq-torque-perp` → 9.2-torque-defined
- equations `eq-net-torque-zero` → 9.2-second-condition
- equations `eq-seesaw-torques` → 9.2-seesaw
- equations `eq-seesaw-balance` → 9.2-seesaw
- equations `eq-seesaw-distance` → 9.2-seesaw
- equations `eq-pivot-force` → 9.2-seesaw
- The `eq-seesaw-distance` row writes the two masses as $m_1$ and $m_2$,
  which are not symbol rows of their own; the text and the figures write them
  the same way, in plain LaTeX and in ink, as $\theta_1$ and $\theta_2$ are
  written in 4.7. Nothing is wanted unless the chapter pass would rather have
  rows for them.

**Decided in the chapter pass (2026-09-12).** Every anchor above is written.
No rows are added for $m_1$ and $m_2$: they stay plain LaTeX in ink, as
$\theta_1$ and $\theta_2$ do in 4.7, because a mass is untyped in this book
and a row with no type would only repeat what the text says. One thing in
`text.html` is changed. The closing block `anchored-object` was headed "The
five forces of the test prep item" and opened "One of the test prep items
applies five forces…", which is the page talking about its own apparatus
rather than about the physics (rule 17). The heading is now "Five equal
forces about one point" and the paragraph says what the scene is and what
decides the torque each force makes; the figure and the item are untouched.
The book's own image still travels on the item's card as well, as 4.7's
rescue image does, so the reader meets it in both places.

## Derivations

- Why the choice of pivot does not matter when the net force is zero (asserted rule) · score 7 · not built: the proof needs torque in components, $\tau = xF_y - yF_x$, which the book never states
