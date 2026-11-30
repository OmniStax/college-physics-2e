# Plan: 9.6 Forces and Torques in Muscles and Joints (m42175)

Source: `source.md` (converted from CNXML). Status: built 2026-09-11 without
a review stop, on Chen's instruction to finish the book in one job; the plan
is written before the section and left for review after, as Chapters 1 to 6
did it.

The heaviest section of Chapter 9, and the one that turns the second
condition on the reader's own body. Four narrative figures (9.25 to 9.28),
one of them a photograph the text points at, two worked examples, no table,
no Check Your Understanding box, one keyed AP item, seven conceptual
questions and fifteen problems, eight of them keyed. Nine further figures
sit inside problems. One page (rule 11).

## Sub-concepts (page headers)

The module prints no header of its own, so every header below is the
agent's, one block per idea:

1. `muscles-levers` **Muscles, bones and joints as levers** (book: the
   opening paragraphs on muscles exerting far greater forces than we might
   think, the forearm holding a book beside its equivalent lever system,
   muscles contracting only and so occurring in pairs, the flexor and the
   extensor, tendons attached close to joints and mechanical advantages
   much less than one; Figure 9.25).
2. `biceps` **The force in the biceps** (book: Example 9.4, Muscles Exert
   Bigger Forces Than You Might Think, and the paragraph after it on how
   the force changes as the angle at the elbow changes). The variables
   $\kFB$, $\kwarm$, $\kwbook$, $\krone$, $\krtwo$, $\krthree$ and the
   equations `eq-biceps-torque-balance` and `eq-biceps-force` anchor here.
3. `joints` **Forces in the joints** (book: the 407 N at the elbow, muscle
   and joint forces subtracting, forces largest when the load is far from
   the joint; the tennis paragraph; the physical-therapy paragraph).
   $\kFE$ anchors here.
4. `posture` **Posture and back strain** (book: the back and the jaw, good
   posture and bad posture with Figure 9.26, leaning to keep the whole
   body's center of gravity over the base of support with Figure 9.27, and
   the warning against lifting with the back).
5. `lifting` **Lifting with the back** (book: Example 9.5, Do Not Lift with
   Your Back, and Figure 9.28 where the book prints it, after the example
   its caption calls "the preceding example"). $\kFV$, $\kFVx$, $\kFVy$,
   $\kwub$, $\kwbox$, $\theta$ and the equations `eq-vertebrae-magnitude`
   and `eq-vertebrae-direction` anchor here.
6. `short-lever-arms` **Why muscles are attached close to joints** (book:
   the paragraph on speed, flexibility and agility).
7. `complexities` **Complexities in the real system** (book: the closing
   paragraph on the pivot moving as a joint flexes, the bicycle seat, and
   what the method is good for). This is the section's fourth learning
   objective and the book gives it a paragraph of its own.

The one cross reference to another chapter, Collisions of Extended Bodies
in Two Dimensions (Chapter 10), is plain text, since that chapter is not
built. The reference to Applications of Statics, Including Problem-Solving
Strategies belongs to problem 4, which is unkeyed and left out; it is 9.4
and not 4.6, contrary to the note in the task brief, so nothing in the
built page points at 4.6.

Learning objectives, the section summary and the glossary come out of the
running text into the tables and the views; the section defines no term, so
its glossary is empty. Nothing is inline: the module has no Check Your
Understanding box and no conceptual question here is a short check that
belongs beside a passage.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| muscle-lever-system | idea | muscles-levers | the opening paragraphs and Figure 9.25; CQ 1 and 6 |
| muscle-force-from-torque | result, eq-biceps-force | biceps | Example 9.4; the AP item; problems 7, 8, 10, 12 |
| joint-force | result | joints | the 407 N at the elbow; Example 9.5(b); problems 1, 3, 5, 7, 8, 10 |
| posture-and-back-strain | idea | posture | Figures 9.26 to 9.28; Example 9.5; CQ 7 |
| benefits-of-short-lever-arms | idea | short-lever-arms | the paragraph on speed, flexibility and agility; CQ 6 |

The section leans on `lever`, `lever-mechanical-advantage` and
`mechanical-advantage` (9.5), `second-condition-equilibrium`,
`torque`, `perpendicular-lever-arm`, `torque-sign-convention` and
`center-of-gravity` (9.2), `first-condition-equilibrium` (9.1),
`choose-pivot-to-simplify` (9.4), `base-of-support` and
`unstable-equilibrium` (9.3), `weight` and `newtons-third-law` (4.3 and
4.4) and `magnitude-direction-from-components` (3.3); the coverage rows
mark each as used where the text uses it.

## Figures

id · replaces or Sim · concepts · what moves · sliders · headline · graph ·
3D

1. `sim-forearm` · replaces Figure 9.25 (the forearm holding a book and its
   equivalent lever system) · muscle-lever-system, muscle-force-from-torque,
   joint-force · **still**: a forearm held level is a body in static
   equilibrium and has no time in it, so the figure answers its sliders and
   registers no cycle (rule 14 and the chapter config) · $\krone$, the
   distance from the elbow to where the biceps pulls (2.0 to 8.0 cm,
   default 4.0, position); the mass of the book (0 to 8.0 kg, default 4.00,
   ink); $\krthree$, the distance from the elbow to the book (25 to 45 cm,
   default 38.0, position) · "Pulling 4.0 cm from the elbow, the biceps
   exerts 470 N to hold 63.7 N, which is 7.38 times the weight it
   supports." · graph below the
   horizontal scene: $\kFB$ against $\krone$, the curve rising steeply as
   the tendon moves towards the joint, with the set value marked. The
   arrows in the scene are drawn to a fixed 500 N, which is what the book's
   own forearm asks, so a heavier book lengthens them; one that would pass
   it stops there and the labels go on giving the true forces · no.
   Readout: `eq-biceps-force` with the live numbers; small line on the
   407 N the humerus pushes down with at the elbow and on the 63.7 N that
   is left. Draws force, position, torque (the two turning arcs at the
   pivot carry the torques the second condition balances).
   **Rebuilt, 2026-11-30 (re-examination).** The line above is superseded where it differs.
   `sim-forearm` · replaces Figure 9.25 · muscle-lever-system, muscle-force-from-torque, joint-force ·
   value add: the reader moves the tendon and sees the force follow 1/r₁ on a graph whose axis is the
   forearm itself, with the weight held as a level far below the curve · arrows: symbolic · still (static
   equilibrium) · sliders $\krone$ (3.0 to 16.0 cm, default 4.0, position), mass of the book (0 to 6.0 kg,
   default 4.00, mass), $\krthree$ (25 to 42 cm, default 38.0, position) · headline "Pulling 4.0 cm from the
   elbow, the biceps exerts 470 N to hold 63.7 N, 7.38 times the weight it supports." · graph below, its
   x-axis the distance from the elbow at the scene's own scale, so the tendon drops straight onto its point
   of the curve · 2D.
   works: parts: upper arm upright with the biceps in front of the humerus and the relaxed triceps behind;
   the biceps tendon joins the forearm r₁ from the elbow; forearm level from the elbow (pivot) to the hand;
   book standing on the palm with its CG r₃ out; forearm CG r₂ = 16 cm out · flow: none · must hold: all
   four arrows on one scale (0.7 units per newton); F_B up at r₁ and F_E down onto the elbow, side by side
   as the book draws them; an arrow past 600 N is cut with the book's own break marks and its label still
   gives the true force; F_B r₁ = w_a r₂ + w_b r₃ and F_E = F_B − w_a − w_b at every setting, with F_E ≥ 0
   over the whole range (r₁ never passes the combined CG); the dot on the curve stands under the tendon;
   opens on Example 9.4 (470 N, 407 N, 7.38) · read off the image: m_a = 2.5 kg, m_b = 4.0 kg, 4.0 cm,
   16 cm, 38 cm; labels Triceps muscle, Biceps muscle, CG twice, F_B, F_E, w_a, w_b, r₁, r₂, r₃; F_B and
   F_E carry break marks in the book. The alt text does not mention the break marks or the triceps label.
2. `sim-posture` · replaces Figure 9.26 (good and bad posture) ·
   posture-and-back-strain, muscle-force-from-torque · **still**: the body
   stands, and the lean is a slider rather than a fall · the lean of the
   upper body away from the vertical (0º to 65º, default 0º, ink, with soft
   detents on the upright position and on the 61º of Example 9.5); the mass
   of the upper body (40 to 80 kg, default 55.0, ink); the perpendicular
   lever arm of the back muscles (4.0 to 12.0 cm, default 8.0, position) ·
   at 0º, "Standing straight, the weight of the upper body acts through the
   hips and makes no torque at all."; leaning, "Leaning 30º puts the center
   of gravity 0.200 m in front of the hips, so the muscles must pull
   1350 N." · graph beside the vertical scene: the force in the back
   muscles against the lean · no. The upper body's center of gravity is
   taken 0.400 m from the hips along the spine, which makes its
   perpendicular lever arm the 0.350 m of Example 9.5 at a lean of 61º; the
   lean therefore runs to 65º rather than 60º, so that the example's own
   state is reachable and carries a detent of its own. The book gives no
   dimensions on Figure 9.26
   itself, and the plan records the choice rather than leaving it to be
   rediscovered. Draws force, position, torque.
   Manim pass, 2026-09-28: the upright position is a dashed circle (no torque, which the text names); 61° stays a detent.
   **Rebuilt, 2026-11-30 (re-examination).** The line above is superseded where it differs.
   `sim-posture` · replaces Figure 9.26 · posture-and-back-strain, muscle-force-from-torque · value add: the
   lean is continuous, so the reader finds that about 10° of lean already asks the back muscles for the whole
   weight of the upper body · arrows: symbolic · still · sliders: lean of the upper body from the vertical
   (0° to 50°, default 15°, angle, dashed circle at upright), mass of the upper body (40 to 80 kg, default
   55.0) · headline "Leaning 15° puts the upper body's center of gravity 11.7 cm in front of the hips, and
   the back muscles pull 788 N, 1.46 times its weight." · graph beside: F_b against the lean with the weight
   of the upper body as a dashed level · 2D. The muscles' lever arm is no longer a slider: it is the 8.00 cm
   of Figure 9.28, and the forearm figure already varies a lever arm.
   works: parts: legs from the feet (base of support) to the hips; upper body pivoted at the hips with
   CG_ub on its axis; F_b from CG_ub down the back, its line of action passing behind the pivot; w_ub
   straight down from CG_ub · flow: none · must hold: upright, CG_ub is exactly over the pivot, r_w⊥ = 0 and
   no F_b is drawn; leaning, r_w⊥ = (0.452 m) sin(lean), the F_b line passes 8.00 cm behind the pivot and
   F_b r_b⊥ = w_ub r_w⊥; both arrows on one scale (0.1 units per newton); the hips move back as the body
   leans so the feet stay under the whole body, as the book's caption notes; the upright body stays as a
   faint outline for comparison · read off the image: labels CG_ub, w_ub, Upper body pivot point,
   r_w⊥ = 0 in (a); F_b, w_ub, r_b⊥, r_w⊥ in (b); no numbers. The 0.452 m and the 8.00 cm are Figure
   9.28's geometry (35 cm lever arm on a line 39° above the horizontal; the muscle's line 10° from it).
3. `fig-stance` · photograph, Figure 9.27, **kept**: the text points the
   reader at it ("as seen in Figure 9.27") and it shows the thing the
   passage is about, a person leaning forward, sideways and backward to
   keep the whole body's center of gravity over the base of support. The
   book's caption and its width of 269 are kept.
4. `sim-lift` · replaces Figure 9.28 · posture-and-back-strain, joint-force,
   muscle-force-from-torque · variation by slider: a heavier box or one held
   farther out drives the muscle and vertebra forces up many times the load ·
   **still**, the box rises at constant speed · $m_\text{box}$ (mass, 0 to
   50 kg, default 30.0), $r_\text{box}$ (position, 30 to 70 cm, default
   50.0), $m_\text{ub}$ (mass, 40 to 80 kg, default 55.0) · headline "A 30.0
   kg box lifted with the back makes the muscles pull 4196 N and loads the
   vertebrae with 4657 N" · bars beside, fixed at 9000 N · 2D side view as
   the book draws it; one `F.silhouette` at its own proportions, bent at the
   hips, the scene scale chosen so the hands close on the box's handles at
   every $r_\text{box}$ (box hidden at 0 kg), the 0.350 m and $r_\text{box}$
   lever arms measured below the ground, labels through the labeller with
   the body and box blocked; no fold or split.
   Rewrite, 2026-10-05: the silhouette at s = 3.2 (a metre is 274 units) over
   nearly straight legs, the hands in a handle slot of the box; $\kFV$ drawn
   into the pivot with its angle $\theta$ from the horizontal; the torque arcs
   dropped, so the figure draws force, position, mass and angle. Readout: the
   torque balance solved for $\kFB$; note on $\kFVx$, $\kFVy$ and $\theta$.
   **Rebuilt, 2026-11-30 (re-examination).** The line above is superseded where it differs.
   `sim-lift` · replaces Figure 9.28 · posture-and-back-strain, joint-force, muscle-force-from-torque · value
   add: the four forces of Example 9.5 drawn head to tail on one scale close into a polygon, which shows why
   the vertebrae carry even more than the muscles pull and at what angle; a heavier or farther box stretches
   it · arrows: symbolic · still · sliders: mass of the box (0 to 40 kg, default 30.0), distance of the box
   from the hips (30 to 60 cm, default 50.0); the upper body stays Example 9.5's 55.0 kg, since Figure 9.26
   already varies it and a third slider only widened the range the one scale has to hold · headline
   "Lifting 30.0 kg with the back, the muscles pull 4200 N and the vertebrae carry 4660 N, 5.59 times the
   weight supported." · force polygon beside the scene, no graph · 2D.
   works: parts: legs bent at the knee from the feet to the hips; pivot at the hips; upper body on a line
   39° above the horizontal with CG_ub 35 cm in front of the pivot; arms from the shoulder down to the box;
   box held with its CG r_box in front of the pivot, a little below it; F_B from CG_ub back and down at
   29.0° below the horizontal, its line passing 8.00 cm from the pivot; F_V into the pivot from below and
   behind at θ above the horizontal · flow: none · must hold: every arrow, in the scene and in the polygon,
   on one scale (0.085 units per newton); the polygon F_B, w_ub, w_box, F_V closes; F_B (0.0800 m) =
   w_ub (0.350 m) + w_box r_box; opens on 4200 N, 3670 N, 2870 N, 4660 N, 38.0°; the hands are on the box at
   every r_box and the box is gone at 0 kg · read off the image: 29°, 61°, 10°, 39°, 8 cm, 35 cm, 50 cm,
   θ, labels CG_ub, w_ub, CG_box, w_box, F_B, F_V, Pivot point. The alt text gives none of the geometry: the
   image has F_B leaving CG_ub (not a cable behind the spine) and F_V drawn into the pivot.
5. `sim-lever-arm-trade` · **Sim**, replaces nothing · benefits-of-short-lever-arms,
   muscle-lever-system · **still**: the elbow angle is a slider, not a
   clock, and the chapter draws no motion · the elbow angle (40º to 140º,
   default 70º, ink); $\krone$, where the biceps is attached (2.0 to 8.0 cm,
   default 4.0, position) · "Closing the elbow to 70º shortens the
   biceps by 1.39 cm while the hand sweeps 13.3 cm, which is ten times as
   far."; at 90º, where nothing has yet moved, "At 90º the forearm stands
   where Example 9.4 holds it, so neither the biceps nor the hand has
   moved.", and the readout is then the equation $\Delta s = \Delta L = 0$
   rather than a ratio of nothing to nothing · no
   graph; two bars drawn to one scale under the scene, the contraction
   beside the movement of the hand · no. The biceps is taken to run from
   0.250 m up the humerus to $\krone$ along the forearm, and the hand sits
   at the 0.380 m of Example 9.4. Draws position.
   Manim pass, 2026-09-28: a dashed circle at 90°, Example 9.4's position; the readout is drawn with `F.morph`, so the ratio unfolds into $\Delta s = \Delta L = 0$ there by meaning.

   **Rebuilt, 2026-11-30 (re-examination).** The line above is superseded where it differs.
   `sim-lever-arm-trade` · Sim · benefits-of-short-lever-arms, muscle-lever-system · value add: the other side
   of the forearm figure's bargain, the hand's travel beside the muscle's, on one scale, and what an
   attachment farther out would cost in travel · arrows: none · still (slider) · sliders: elbow angle (40° to
   120°, default 70°, angle, dashed circle at the 90° of Example 9.4), $\krone$ (2.0 to 20.0 cm, default 4.0,
   position) · headline "Closing the elbow to 70° shortens the biceps by 1.39 cm while the hand moves 13.3 cm,
   9.5 times as far." · three bars beside the arm: the hand's travel and the muscle's on one scale, and the force the biceps
   needs to hold Example 9.4's book level at that attachment · 2D. It replaces no image, so it has no
   `works:` block; its lengths are Example 9.4's (hand 38.0 cm out) and a biceps origin 25.0 cm up the humerus.

Every diagram of the section is replaced; the one photograph is kept, and
there is no decoration to drop. The nine figures that sit inside problems
travel with their problems as the card's own figure, as Chapter 4 does it,
and only the six whose problems the book keys are copied: the knee, the
drafting board, the erect head, the foot on its toes, the clenched jaw and
the push-up. The Achilles tendon, the leg-exercise device and the father
lifting a child belong to unkeyed problems that are left out, so their
images are not copied.

Extra simulations (rule 15), thought through and judged:

- **The trade the short lever arm buys** (built, `sim-lever-arm-trade`).
  The section asks in so many words what the benefits of attaching muscles
  close to joints are and answers speed, flexibility and agility, and it
  draws nothing at all for the answer; `benefits-of-short-lever-arms` is
  the one node of the section with no figure otherwise. Watching a 1.39 cm
  contraction swing the hand 13.3 cm is the other half of the bargain the
  first figure prices, and it is not visible anywhere else on the page.
  Built.
- A pair of muscles, a flexor and an extensor, with the reader choosing
  which one contracts. Left: the text gives the pairing one sentence and
  tests it nowhere, and the figure would animate a fact the reader already
  has.
- The force in the biceps against the angle at the elbow, which the
  paragraph after Example 9.4 raises and problem 6 sets. Left: the book
  gives no model for how the muscle's own lever arm changes with the angle,
  so the curve would be invented rather than transformed, and problem 6 is
  unkeyed and left out.
- A whole-body balance sim, leaning under a load to keep the center of
  gravity over the feet (Figure 9.27). Left: the photograph says it, the
  base of support is 9.3's node and 9.3 proposes its own sim for it.

**Figure pass (2026-09-14, Claude Fable 5.1).** `sim-forearm` draws a rounded upper arm, a biceps that bulges from the upper arm to its tendon, a hand round a book drawn as a book. `sim-posture` and `sim-lift` draw the whole body as the library's silhouette with its joints set from the scene (hips as pivot, trunk along the spine, hands on the box in `sim-lift`) in place of a line and a circle. `sim-lever-arm-trade` is unchanged.

## Exercises

- No Check Your Understanding boxes; nothing is placed inline.
- 7 conceptual questions, `cq1` to `cq7`, none keyed, each an open item with
  an AI-marked suggested approach. Six are Understand; `cq3`, the bipedal
  dinosaur with a long tail, asks the reader to carry the center of gravity
  to a case the book never draws and is Analyze.
- 1 AP test prep item, `ap1` (fs-id1320975, the 20 lb dumbbell curled),
  keyed by the book and kept as an open item with the book's own answer,
  Analyze, citing `biceps`.
- 8 problems keyed and kept: `p1` (the 407 N at the elbow, number), `p3`
  (the kneecap, multi with magnitude and direction), `p5` (the head at the
  drafting board, multi with magnitude and direction), `p7` (the erect head,
  multi), `p8` (standing on the toes, multi), `p10` (the clenched jaw,
  multi), `p12` (the push-up, multi on parts (a) and (b) only), `p14` (the
  Unreasonable Results seesaw, number on part (a) with the rest in the
  solution, Evaluate).
- `p12` is kept although its parts (c) and (d) ask for the work done and
  the power output, which are Chapter 7's and not built. The prompt keeps
  the book's four parts and the book's full key stands in the solution, but
  only (a) and (b) are set as graded parts and only this section's concepts
  are tagged; `exercise_notes` says so.
- 7 problems left out, none of them keyed: 2 (fs-id1169738208889, the
  Achilles tendon), 4 (fs-id1169738163020, the leg-exercise device), 6
  (fs-id1169737911368, the biceps at 120º), 9 (fs-id1169738082815, the
  father lifting his child), 11 (fs-id1169738163099, the Integrated
  Concepts item on the elastic rope, which is 16.1's Hooke's law), 13
  (fs-id1169738139224, the palm tree, which needs Chapter 8's impulse), and
  15 (fs-id1169738064552, the Construct Your Own Problem item).
- Nothing is taken from another section and nothing is held for a later
  one: every item the book prints here rests on 9.1, 9.2 and this section.
  9.4's two travelling AP items go to 9.2 and 9.3, not here.
- No generated questions: every node of the section has a book exercise.
- Weights (rule 20): a concept the item merely names is given 2 and the
  concept the work turns on keeps its full Bloom value. `p1` gives
  `first-condition-equilibrium` 2; `p3` and `p5` give
  `magnitude-direction-from-components` 2; `p10` gives
  `mechanical-advantage` 2, since the masseter is the one muscle of the
  chapter whose mechanical advantage is above one; `p12` gives
  `muscle-lever-system` 2; `cq1` gives `mechanical-advantage` 2; `cq2`
  gives `muscle-force-from-torque` 2; `cq5` gives `muscle-lever-system` 2;
  `cq6` gives `mechanical-advantage` 2; `cq7` gives `center-of-gravity` 2;
  `ap1` gives `torque` 2 and `muscle-lever-system` 2.

## Views

- Formulas: the four equations of the section already in `chapter.json`,
  `eq-biceps-force` important and the three worked steps not.
- Definitions: the thirteen variables of the section. The section defines
  no glossary term.
- Concept map: the five nodes above with their fifteen edges into 3.3, 4.3,
  4.4, 9.1, 9.2, 9.4 and 9.5.

## Colour

The page binds force, position and torque. Every figure carries a force on
a slider or draws one as an arrow ($\kFB$, $\kFE$, $\kFV$, $\kwarm$,
$\kwbook$, $\kwub$, $\kwbox$); every figure brackets a lever arm in the
position hue ($\krone$, $\krtwo$, $\krthree$, $\krperp$); and the first
three draw the two turning arcs at the pivot in the torque hue and state
the torque they balance. The masses, the angles and the ratios stay in ink,
as the chapter config says.

Re-examination, 2026-11-30: the turning arcs are gone from all three figures (the readouts state the
balance), so no figure of the section draws the torque hue now; `sim-lever-arm-trade` draws a force bar.

## Wanted at chapter level

- variables `F_B` → 9.6-biceps
- variables `F_E` → 9.6-joints
- variables `F_V` → 9.6-lifting
- variables `F_Vx` → 9.6-lifting
- variables `F_Vy` → 9.6-lifting
- variables `w_a` → 9.6-biceps
- variables `w_b` → 9.6-biceps
- variables `w_ub` → 9.6-lifting
- variables `w_box` → 9.6-lifting
- variables `r_1` → 9.6-biceps
- variables `r_2` → 9.6-biceps
- variables `r_3` → 9.6-biceps
- variables `θ` → 9.6-lifting
- equations `eq-biceps-torque-balance` → 9.6-biceps
- equations `eq-biceps-force` → 9.6-biceps
- equations `eq-vertebrae-magnitude` → 9.6-lifting
- equations `eq-vertebrae-direction` → 9.6-lifting
- A symbol row for the back muscles' own perpendicular lever arm, which the
  book writes $r_{\text{b}\perp}$ in the caption of Figure 9.26 and which
  `sim-posture` and `sim-lift` both bracket: `sym` `r_bperp`, `latex`
  `r_{\text{b}\perp}`, `type` `position`, `macro` `\krbperp`. The page
  writes it in plain LaTeX for now, so it renders in ink where every other
  lever arm on the page is coloured.

**Decided in the chapter pass (2026-09-12).** Every anchor above is written.
The symbol row asked for is added to `book-rows.json` and merged: `r_bperp`,
LaTeX `r_{\text{b}\perp}`, type `position`, macro `\krbperp`. `sim-posture`
now carries it on its slider label and in its readout, so the back muscles'
lever arm is coloured like every other lever arm on the page. Problem 12,
the push-up, now sets all four of the book's parts as graded parts rather
than two: parts (c) and (d) ask for the work done and the power output, and
Chapter 7 is built, so they are tagged with 7.1's `calculate-work` and 7.7's
`calculate-power` at a reduced weight. Three headlines that ran past the
right edge of the canvas at 1400 wide were shortened (`sim-posture`,
`sim-lift` and `sim-lever-arm-trade`), and the weight label in `sim-lift`
took the panel background the other two force labels already had, because
the muscle's arrow crossed it.

## Derivations

- Example 9.5 (b), the force on the vertebrae when lifting with the back · score 3 · not built: a worked example, every line printed, under the bar
