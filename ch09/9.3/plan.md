# Plan: 9.3 Stability (m42172)

Source: `source.md`, converted from the CNXML bundle. Status: built today,
2026-09-11, without a review stop, on Chen's instruction to finish the book
in one job.

The section that asks what happens to a body once it is nudged out of
equilibrium. Nine numbered figures (one photograph, eight diagrams), six
further diagrams inside the problems, no table, no equation stated in the
running text, no worked example, no Check Your Understanding box, one boxed
Take-Home Experiment, one keyed AP item, two conceptual questions and eleven
problems, six of them keyed. One page (rule 11).

## Sub-concepts (page headers)

The module prints no header of its own, so every header below is the agent's.
The book's order of argument is kept exactly.

1. `types` **Three types of equilibrium** (book: the opening paragraph, the
   balanced toy doll and its center of gravity over the pivot; Figure 9.9).
2. `stable` **Stable equilibrium** (book: the definition of stable
   equilibrium, the marble at the bottom of a bowl, the pencil standing on
   its eraser; Figures 9.10, 9.11 and 9.12, folded). The variables $\kwgt$,
   $\kN$ and $\ktau$ anchor here.
3. `unstable` **Unstable equilibrium** (book: the definition of unstable
   equilibrium, the ball on top of a hill, the pencil balanced on its point;
   Figures 9.13 and 9.14, folded).
4. `neutral` **Neutral equilibrium** (book: the definition of neutral
   equilibrium, the marble on a flat surface, the marble on a saddle, the
   sphere and the pencil lying on its side; Figure 9.15).
5. `limits` **The base of support** (book: how far a system in stable
   equilibrium can be displaced, the critical point where the cg passes
   beyond the base, spreading the feet, bending the knees, canes and
   crutches; Figure 9.16).
6. `animals` **Why a chicken is steadier than a person** (book: the two
   paragraphs on the chicken, whose cg is below its hips and between two
   broad feet; Figure 9.17).
7. `design` **Designing for stability** (book: the closing paragraph on
   engineers and architects and on the conditions holding for every kind of
   force, and the boxed Take-Home Experiment).

The three glossary terms (`stable equilibrium`, `unstable equilibrium`,
`neutral equilibrium`) are marked in the text with `<strong>` and defined in
the chapter tables. The learning objectives and the section summary go to
`objectives` and `summary_html`. The section states no equation, so nothing
of this section reaches the formula sheet; its figures read out 9.2's
$\ktau = \krperp\kwgt$, which is where the reader met it.

Two references in the book's own words are kept as the book writes them and
the build links them: "Figure 9.9", "Figure 9.10", "Figure 9.15" and
"Figure 9.16(a)". Conceptual question 1 says "as in Figure 9.12" where it
plainly means the pencil lying on its side, which is Figure 9.15; the book's
own link points at 9.12 and the wording is kept as the book prints it.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| restoring-torque | idea | stable | the pencil folded from Figures 9.10 to 9.12; the AP item on the traffic cone |
| stable-equilibrium | idea | stable | the definition and the glossary; the marble in a bowl; the AP item |
| unstable-equilibrium | idea | unstable | the definition and the glossary; the pencil on its point; the AP item |
| neutral-equilibrium | idea | neutral | the definition and the glossary; Figure 9.15; conceptual question 1 |
| base-of-support | idea | limits | Figure 9.16, the chicken of Figure 9.17, the take-home experiment, the AP item on the stack of books |

The section leans on `center-of-gravity`, `torque`, `torque-depends-on-pivot`,
`torque-sign-convention` and `second-condition-equilibrium` (9.2), on
`first-condition-equilibrium` and `static-equilibrium` (9.1), and on
`weight` and `normal-force` (Chapter 4); the coverage rows mark each as used
where the text uses it.

## Figures

id · replaces · concepts · still or moving · sliders · headline · graph · 3D

1. `fig-doll` · Figure 9.9, the photograph of a man balancing a toy doll on
   one hand · **kept**, because the text points the reader at it in its first
   sentence and it is the section's first example of a balance that is not
   stable · the book's caption, the book's width 200 · no credit clause in
   the book's caption, so none is added.
2. `sim-eraser` · replaces Figures 9.10 + 9.11 + 9.12 (the pencil standing on
   its flat end, upright, leaned a little and leaned too far) ·
   restoring-torque, stable-equilibrium · value add: the lean is continuous, so
   the reader finds the one lean at which the torque changes sign, and sees it
   move with the width of the flat end · arrows: symbolic ($\kwgt$, $\kN$, the
   turning arc) · **still**: the three drawings differ by a displacement, which
   is a slider · the lean $\theta$ (0° to 45°, default 8°, the lean Figure 9.11
   draws; a dashed circle at the critical lean) and the width of the flat end
   (2 to 30 mm, default 20 mm, the stubby proportions the book draws) ·
   "Leaned 8.0°, the weight still acts 6.6 mm inside the edge, so its torque
   turns the pencil back upright." · graph beside: the torque about the pivot
   edge against the lean, crossing zero at the critical lean, the two sides
   named "turns back" and "tips over" · 2D. Readout:
   $\ktau = \krperp\kwgt$ with the live numbers on one line, and the critical
   lean $\theta_c = \tan^{-1}(a/h)$ with its numbers on a second.
   works: parts: a stub of pencil (wooden shaft with facet lines, bare cone,
   graphite tip) standing on its cut flat end on a table; the center of gravity
   0.4 of the way up the pencil, as the book draws it; the weight $\kwgt$ from
   the center of gravity straight down; the normal force $\kN$ up at the pivot,
   which is the middle of the flat end when upright and its left edge once
   leaned; the lever arm $\krperp$ on the table between the pivot and the line
   the weight acts along; the turning arc about the pivot · flow: nothing moves
   by itself; the lean slider turns the pencil counterclockwise about its left
   edge, as the book leans it · must hold: (1) upright, $\kwgt$ and $\kN$ lie on
   one line and no arc is drawn; (2) leaned less than the critical lean the
   weight's line meets the table to the right of the pivot, under the pencil,
   and the arc turns clockwise, back upright; (3) past it the line falls to the
   left of the pivot and the arc turns counterclockwise; (4) the graph crosses
   zero exactly where (2) becomes (3), at $\tan^{-1}(a/h)$ = 22.6° for the
   default; (5) both force arrows are the same length and neither goes under
   the table; (6) the readout's sign matches the graph's · read off the image:
   labels CG, w, N, "Pivot point", $\tau = 0$ (9.10), $\tau_{cw}$ (9.11),
   $\tau_{ccw}$ (9.12); the book leans the pencil about 8° in 9.11 and about
   38° in 9.12, to the left; the pencil is drawn about 85 wide and 280 tall
   with its center of gravity 105 up, so a/h is about 0.4. The book draws N
   below the table with its head at the pivot; here it starts at the pivot so
   that no arrow is under the table. The image has no number. The alt text
   differs nowhere that matters.
   Rebuilt 2026-11-30 (Claude Fable 5.2): the pencil was a bare outline with
   $\kwgt$ and $\kN$ almost on top of each other; it is now drawn as a pencil
   in the book's proportions and opens on Figure 9.11.
3. `sim-point` and `fig-point-leaned` · Figures 9.13 and 9.14 (the pencil
   balanced on its point, upright and displaced) · **reverted to the book's two
   images** on 2026-11-30, each a kept image under its own number. The lean
   slider only showed a torque growing from zero, which the two drawings
   already say, and the length slider did not change the idea. What happens
   after an unstable body is displaced is now shown by the ball on the hill in
   `sim-marble`.
4. `sim-neutral` · Figure 9.15 (the sphere on a flat surface and the round
   pencil lying on its side) · **reverted to the book's image** on 2026-11-30.
   Sliding the two bodies along the table changed nothing in the drawing but
   their place, and the flat surface of `sim-marble` shows a body that stays
   where it is put.
5. `sim-marble` · replaces nothing, so it is a **Sim** · stable-equilibrium,
   unstable-equilibrium, neutral-equilibrium · value add: the three definitions
   are about what a body does once it is displaced, and the book draws none of
   its three force examples (the marble in a bowl, the ball on a hill, the
   marble on a flat table); here the ball is let go and the reader watches it
   come back, stay or run away · arrows: kinematic (the force along the surface
   on the moving ball) · **moving**: the ball is released from rest and slides
   without friction. The chapter config asks a section that lets a body move to
   say that the motion is the idea and not the illustration: it is, since
   "experiences a net force opposite to the displacement" and "accelerates away
   from its equilibrium position" are statements about the motion · a choice of
   surface (a bowl, flat, a hill; default a bowl) and the place the ball is let
   go, $x_0$ (−40 to 40 cm, default 20 cm, position) · "In a bowl the force
   along the surface points back toward the bottom wherever the ball is, so the
   equilibrium is stable." · graph below: the displacement against time for all
   three surfaces from the same start, the chosen one heavy · 2D. Readout: the
   component of the weight along the surface, $\kwgt\sin\ktheta$, with the live
   numbers.
   works: no apparatus of the book is redrawn. must hold: (1) the surface is
   $y = \pm x^2/2R$ with R = 1.0 m, drawn to one scale in both directions; (2)
   the motion is the frictionless equation of a body on that curve, integrated
   and not a sinusoid pasted on; (3) in the bowl the arrow along the surface
   always points to the bottom and vanishes there; on the hill it always points
   away from the crest; on the flat there is none and the ball does not move;
   (4) $\kN$ is perpendicular to the surface and $\kwgt$ straight down; (5) the
   graph's point is the ball's displacement at that moment; (6) on the hill the
   loop ends when the ball leaves the surface drawn.
   Rebuilt 2026-11-30 (Claude Fable 5.2): it was a still picture of a force.
6. `sim-stance` · replaces Figure 9.16 (a) and (b) (the person standing with
   feet close and knees straight, then with knees bent and feet apart) ·
   base-of-support · value add: the book's two people are leaned by the same
   amount side by side, so the reader sees one go over while the other comes
   back, and sets the stance that decides it · arrows: symbolic · **still** ·
   the lean $\theta$ shared by both (0° to 30°, default 12°, with dashed
   circles at the two critical leans), and for (b) the distance between the
   feet $d$ (10 to 90 cm, default 60) and the height $h$ of the center of
   gravity (60 to 105 cm, default 85) · "Leaned 12.0°, the weight of (a) falls
   outside its base of support and it goes over; (b) still comes back." · no
   graph: the two bodies are the comparison · 2D. Readout: the critical lean of
   each, $\theta_c = \tan^{-1}\frac{d/2}{h}$, one line apiece.
   works: parts: two people seen from the front on level ground, (a) feet 30 cm
   apart with the center of gravity 100 cm up, (b) the reader's stance; for
   each the center of gravity (a dot at the belly, above the hips), $\kwgt$
   from it straight down, the line it acts along carried to the ground, the
   base of support marked on the ground from the outside of one foot to the
   outside of the other, and $\kN$ up at the feet · flow: the lean slider turns
   both bodies rigidly about the outer edge of the right foot · must hold: (1)
   upright, each foot carries half the normal force and the weight's line meets
   the middle of the base; (2) leaned, the whole normal force is on the pivot
   foot; (3) the weight's line leaves the base exactly at
   $\tan^{-1}\frac{d/2}{h}$: 8.5° for (a), 19.4° for (b) as it opens; (4) the
   turning arc of each body points back upright inside that lean and over
   outside it; (5) lowering $h$ bends the knees outward, as the book's (b)
   does; (6) no label covers a body, an arrow or the other person at any lean ·
   read off the image: labels CG, w, N (one at each foot), "Base of support"
   with a double arrow between the feet, (a), (b); the book's (a) stands with
   straight legs and hands on hips, (b) with knees bent, feet a little further
   apart and arms out. The image has no number. Measured on it, the feet of (a)
   are about 60 cm apart for a 170 cm adult, which the caption calls "narrowly
   separated"; the figure takes 30 cm for (a) so that the difference the
   caption describes can be seen.
   Rebuilt 2026-11-30 (Claude Fable 5.2): it was one stick figure with a torque
   graph that repeated the pencil's.
7. `sim-chicken` · replaces Figure 9.17 · base-of-support, stable-equilibrium ·
   value add: how far the chicken can lean, set against the person of Figure
   9.16 on one map of every body's proportions · arrows: symbolic · **still** ·
   the lean $\theta$ (0° to 50°, default 15°, a dashed circle at the critical
   lean), the height $h$ of the center of gravity (12 to 26 cm, default 18) and
   the width $d$ of the base (8 to 28 cm, default 20) · "Leaned 15.0°, the
   chicken's weight still falls inside its base. A person standing straight
   went over at 8.5°." · graph beside: the lean at which a body tips against
   its height-to-base ratio $h/d$, the plane split into "comes back" and "tips
   over", the chicken a point at its own ratio and lean, the two people of
   Figure 9.16 marked a and b on the curve · 2D, seen from the front as the book draws
   it. Readout: $\theta_c = \tan^{-1}\frac{d/2}{h}$ with the numbers.
   works: parts: the chicken from the front: a broad round body with the tail
   rising behind it, the head low in front with comb, beak and wattle, two hip
   joints high in the body either side of the middle, a leg from each hip
   running down inside the body and out of its underside to a foot with spread
   toes; the center of gravity in the middle of the body BELOW the line of the
   hips; $\kwgt$ from it straight down; $\kN$ up at each foot; the base of
   support on the ground between the feet · flow: the lean slider turns the
   chicken rigidly about the outer toe of its right foot · must hold: (1) the
   center of gravity is drawn below the two hip joints at every $h$; (2) the
   legs leave the body at its underside and reach the ground at the ends of the
   base, whatever $d$ and $h$; (3) the weight's line leaves the base at
   $\tan^{-1}\frac{d/2}{h}$ = 29.1° as it opens; (4) the chicken's point on the
   map crosses the curve at that same lean; (5) the people's marks sit at
   $h/d$ = 100/30 and 85/60 with 8.5° and 19.4°, the numbers `sim-stance` opens
   on; (6) $\kwgt$ never reaches below the ground · read off the image: labels
   CG, w, N at each foot, "Base of support" with a double arrow between the
   feet; the hip joints are two black dots above and either side of CG, with a
   pale band from each down to its leg. On the image the base and the height of
   the center of gravity are about equal. The image has no number. The alt text
   leaves out the hip joints, which are the caption's point.
   Rebuilt 2026-11-30 (Claude Fable 5.2): the old sprite stood side-on with its
   legs under the body, and its torque graph repeated the pencil's.

Photographs: the section has one, Figure 9.9, and it is kept for the reason
given above. Of the eight numbered diagrams, five are redrawn in three figures
(9.10 to 9.12, 9.16, 9.17) and three are kept as the book's images (9.13,
9.14, 9.15) since the figure pass of 2026-11-30.

Folds: one. Figures 9.10, 9.11 and 9.12 are one
pencil drawn three times because print cannot lean it, so one figure with a
lean slider says all three and keeps every number. Figures 9.13 and 9.14 were
folded too until 2026-11-30 and are now the book's two images. Figure 9.15 prints its (a) and (b) inside one image
under one number, so it is one row with one original and not a fold. Figures
9.16 and 9.17 are not folded together: a person and a chicken are two bodies,
and the book's argument is the comparison between them, so each keeps its own
figure and its own sliders.

Figures that serve exercises: six, none of them numbered by the book. Each is
carried as the book's own image inside the exercise card, which is what the
card's `figure` field is for, rather than redrawn in the text: none of the six
is referred to by the running text, so none of them has a place in it. (The
chapter config had them redrawn as figures of the text; this is the one place
where the section departs from it, as 4.5 did, and the reader sees the book's
drawing either way.) They are the leaning horse, on both of its problems; the
braced wall; the drawbridge; the sandwich board; the athlete in the splits;
and the stack of overhanging books, which travels with its AP item from 9.4.
The chicken in the wind belongs to the one problem of the section the book
does not key, so it is left out with that problem and nothing refers to it.

Extra simulations (rule 15), considered:

- **Built:** a marble on a surface whose shape runs from a bowl through flat
  to a hill (`sim-marble`). The book names all three of its force examples in
  words — the marble at the bottom of a bowl, the ball on top of a hill, the
  marble on a flat table — and draws none of them; every required figure of
  the section argues from a torque about a pivot instead. One picture that
  puts the three kinds on one continuum, and reads out the force along the
  surface rather than a torque, opens the definitions from the side the text
  states them and the figures never show.
- **Left:** the cg-over-base view the chapter's exploration set aside for the
  section agent. It is what `sim-stance` already is, since that figure
  carries the height of the center of gravity, the width of the base and the
  lean on its sliders and reads off the lean at which the body topples, so a
  second figure of it would only repeat a required one.
- **Left:** the traffic cone of the AP item, on its base and on its tip. It is
  the two pencils with a different outline, and the item is answered by
  reading either of them.
- **Left:** the take-home experiment, a person with heels and back against a
  wall bending forward to touch their toes. The wall is the only thing it adds
  to `sim-stance`, and the experiment asks the reader to do it rather than
  watch it.
- **Left:** the marble on a saddle, stable one way and unstable the other. It
  is the one idea of the section that needs 3D, the book gives it a single
  sentence and no drawing, and the chapter config keeps the whole chapter
  planar.

**Figure pass (2026-11-30, Claude Fable 5.2).** The six drawn figures were judged as a set: four of them were a leaned body beside the same torque graph. The graph stays with the pencil alone; the person became the book's two stances leaned together; the chicken got a map of lean against proportions with those two people on it; the ball is let go and moves; Figures 9.13, 9.14 and 9.15 are the book's images again. The chapter config's line that no figure of the chapter moves no longer holds for `sim-marble`. What follows is the earlier pass.

**Figure pass (2026-09-14, Claude Fable 5.1).** `sim-stance` draws the person as the library's silhouette seen from the front, its feet the base of support apart and its hips at the height the center of gravity asks, so the knees bend outward as the body is lowered. `sim-neutral` draws the sphere and the lying pencil larger, with the weight and the normal force beside the outline on panels. The pencil figures, the marble and the chicken stand as they were.

## Exercises

- No Check Your Understanding box, so nothing is inline; every item is in the
  Exercises document.
- 2 conceptual questions, `cq1` and `cq2`, Understand, neither keyed by the
  book, each with an AI-marked suggested approach, citing `neutral` and
  `limits`.
- 1 AP item of the section's own, `ap1` (fs-id3163270, the traffic cone on its
  base and on its tip), Understand, keyed by the book, an open answer with the
  book's own solution.
- 1 AP item taken from 9.4 with `source_section: "9.4"`, `ap2`
  (fs-id1362521, the stack of books each overhanging the one below): it asks
  what has to be known to predict when the stack tips, which is the base of
  support and this section's idea, so rule 12 places it here and both
  sections' `exercise_notes` say so. It is keyed, "(d)", so it is a graded
  choice with the five options the book prints; the three numbered statements
  it chooses among stay in the prompt as the book sets them, and the book's
  figure travels with the card.
- 6 problems keyed and kept: `p1` (the horse leaning on the wall, number),
  `p3` (the force on each foot of the horse and the coefficient of friction,
  multi), `p5` (the ten braces on the wall, number), `p7` (the drawbridge on
  its hinges, multi), `p9` (the sandwich board, multi), `p11` (the athlete in
  the splits, number).
- 5 problems left out, having no answer in the book's key: 2 (fs-id3088700,
  the two children on the seesaw), 4 (fs-id1373374, the plank of wood), 6
  (fs-id1323620, the chicken in the wind), 8 (fs-id1285566, the car on the
  drawbridge) and 10 (fs-id1372080, the sign whose chain breaks).
- Nothing is held for a later section: every problem of this section is
  applied statics that a reader who has read 9.1 and 9.2 can do.
- No generated questions: every concept node of the section is tested by a
  book exercise.
- Weights: `p1`, `p3`, `p5`, `p7`, `p9` and `p11` are applications of the two
  conditions for equilibrium and touch the base of support only in that each
  body stands where it stands, so `base-of-support` takes weight 1 on the
  three of them that turn on where the weight's line falls (`p1`, `p5`,
  `p11`) and is not tagged on the others; `cq1` gives `neutral-equilibrium`
  its full value and `stable-equilibrium` weight 1.

## Views

- Formulas: nothing of this section; it states no equation. The figures read
  out 9.2's $\ktau = \krperp\kwgt$.
- Definitions: the three variables of the section, $\kwgt$, $\kN$ and
  $\ktau$; the three glossary terms.
- Concept map: the five nodes above with their edges into 9.1, 9.2, Chapter 4
  and Chapter 6.

## Colour

`sim-eraser` carries the section's one torque graph and names its two sides
"turns back" and "tips over", since the axis is signed (rule 26.5).

The page binds force, position and torque. The three leaned bodies draw the weight and
the normal force in the force hue and the turning arc in the torque hue; the
pencil brackets the perpendicular lever arm in the position hue, and the
person and the chicken bracket the base of support in it. The ball draws the
force along the surface and its displacement.
The leans, the stance widths, the heights of a center of gravity and the
shape of a surface are angles and lengths of a
scene, so they stay untyped and in ink. 

## Wanted at chapter level

- variables `w` (9.3) → 9.3-stable
- variables `N` (9.3) → 9.3-stable
- variables `τ` (9.3) → 9.3-stable
- No equation of this section wants an anchor: the section states none.

**Decided in the chapter pass (2026-09-12).** The three anchors above are
written. The section's AP item from 9.4, the stack of overhanging books, is
here once with `source_section: "9.4"` and nowhere else, and 9.4's
`exercise_notes` says so.
