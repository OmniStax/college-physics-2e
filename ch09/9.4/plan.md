# Plan: 9.4 Applications of Statics, Including Problem-Solving Strategies (m42173)

Source: `source.md` (converted from CNXML). Status: built 2026-09-11 without
a review stop, on Chen's instruction to finish the book in one job.

The section that gathers the two conditions for equilibrium into a working
method and then applies it. One boxed Problem-Solving Strategy of four
numbered steps, three book figures that draw the same pole vaulter three
times, one worked example, one boxed Take-Home Experiment, one PhET note,
one conceptual question, five AP test prep items and two problems. The PhET
note is dropped per the chapter config. One page (rule 11), thin though its
problem set is.

## Sub-concepts (page headers)

The module prints no header of its own, so every header below is the
agent's. Three blocks, one per idea:

1. `strategy` **Problem-solving strategies for statics** (book: the opening
   paragraph on statics as a special case of Newton's laws, and the boxed
   Problem-Solving Strategy for static equilibrium situations, kept as the
   book's four-item numbered list). The term *static equilibrium* is
   defined here. $\ktau$ and $\krlev$ first appear here, in step 3.
2. `symmetric` **A pole held with its center of gravity between the hands**
   (book: the pole vaulter of Figure 9.18, the pole uniform and of mass
   5.00 kg, each hand carrying half the weight; the paragraph that states
   $\kFR = \kFL = \kwgt/2$ and looks ahead to the unequal hold; the meter
   stick sentence; the three figures, which the book prints here). $\kFL$,
   $\kFR$, $\kwgt$, $m$ and eq-equal-hands anchor here.
3. `unequal` **Hands that do not share the weight equally** (book: the
   paragraph on Figure 9.19 and the two people carrying a load, the
   paragraph on Figure 9.20 and the reversal of the right hand's force,
   Example 9.2 with its clockwise-counterclockwise statement and its two
   solutions, the closing paragraph on the hold at the start of a run, and
   the Take-Home Experiment in the bus). eq-cw-ccw and eq-hands-sum anchor
   here; the example is `ex-hands`.

Cross references are plain text where the app links nothing: the section
refers to Problem-Solving Strategies, which is 4.6 and is built in this
same job, so the wording is the book's and the reference stands as text.
The book's bold vectors **F** and **τ** in step 3 are set with the typed
macros $\kF$ and $\ktau$, as `chapter.json` sets the same two conditions.

Learning objectives, the section summary and the glossary come out of the
running text into the tables and the views. The chapter has no Check Your
Understanding box, so nothing is inline; the conceptual question and the
three AP items that stay here go to the Exercises document.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| static-equilibrium-strategy | skill | strategy | the four boxed steps; the example follows them; problem eip-339 asks for them explicitly; AP item ap3 |
| choose-pivot-to-simplify | skill | strategy | step 3; the example puts the pivot at the left hand; `sim-pivot`; AP items ap1 and ap2 |
| symmetric-support | result, eq-equal-hands | symmetric | Figure 9.18; the four legs of a uniform table; `sim-pole` at the midpoint |
| unequal-support-forces | result, eq-hands-sum | unequal | Figures 9.19 and 9.20; Example 9.2; AP items ap1 and ap2 |

The section leans on `static-equilibrium`, `first-condition-equilibrium`
(9.1), `second-condition-equilibrium`, `torque`, `torque-depends-on-pivot`,
`torque-sign-convention`, `center-of-gravity` (9.2), `free-body-diagram`,
`newtons-laws-problem-solving` (4.6 and 4.8), `problem-solving-steps` (2.6)
and `weight` (4.5), all of which the coverage rows mark as used where the
text uses them.

`symmetric-support` is the one node of the section with no book exercise of
its own: part (c) of problem eip-339 is exactly its test and that problem
has no keyed answer, so it is left out. No question is generated in its
place (rule 13); the node is carried by the coverage rows and by
`sim-pole`.

## Figures

id · replaces · concepts · what moves · sliders · headline · graph · 3D

Figure re-examination of 2026-11-30 (Claude Fable 5.2). Both drawn figures
were judged against the book's three images and rebuilt.

1. `sim-pole` · replaces Figures 9.18 + 9.19 + 9.20 (the vaulter's three
   holds of one pole; the fold the chapter config names) · symmetric-support,
   unequal-support-forces, center-of-gravity, second-condition-equilibrium ·
   value add: the book's three drawings are three settings of one act, sliding
   the pole through the hands, and their arrows are not to scale; here the
   pole slides, the weight arrow stays one length and the two hand arrows
   grow, shrink and reverse to the same scale, and the graph shows that both
   are straight lines in the position of the cg · arrows: symbolic (the forces
   on the pole) · **still**: a pole held at rest has no time in it (chapter
   config) · the cg's distance from the right hand (0 to 2.30 m, default
   0.300 m of Example 9.2, position), the hands' spacing (0.80 to 1.20 m,
   default 0.900 m, position); the mass slider is gone, since it only rescaled
   every number · headline: where the cg is and what each hand does, live ·
   graph below: $\kFL$ (solid) and $\kFR$ (dashed) against the position of
   the cg, the weight a dashed level · 2D.
   works: parts: the vaulter facing the reader on a ground line, so his right
   hand is on the left of the picture as in all three images; a finite uniform
   pole across him at waist height, gripped by both fists, its cg the dot at
   its middle; $\kwgt$ down from the cg, $\kFR$ and $\kFL$ at the fists; two
   brackets under the ground for the example's two givens (hands apart, cg to
   the left hand) · flow: nothing flows; the pole slides sideways through the
   fists with the slider and the vaulter stays put · must hold: (1) on load
   $\kFR$ = 32.7 N and $\kFL$ = 16.3 N with w = 49.0 N (Example 9.2); (2)
   halfway between the hands each is 24.5 N (Figure 9.18); (3) $\kFR + \kFL$ = w
   at every setting, signs included; (4) all three arrows to one scale,
   1.55 units to the newton, never capped (largest 141 N at 2.30 m and
   0.80 m); (5) cg over a hand: that hand carries 49.0 N and the other arrow
   vanishes; (6) cg beyond the left hand: $\kFR$ points down and $\kFL$ is
   longer than w (Figure 9.20); (7) no down arrow passes the ground line; (8)
   the whole pole stays on the canvas at both ends of the slider; (9) the
   graph's two dots sit on its lines, which cross halfway between the hands,
   and the dashed line passes zero over the left hand · read off the image:
   9.18 cg centred between the hands, equal up arrows, w down; 9.19 cg about a
   third of the way from the right hand, $\kFR$ about twice $\kFL$; 9.20 the
   pole's end just past the right hand, cg about 2.3 m from it (by the image's
   scale, hands 0.900 m), $\kFL$ up and longest, $\kFR$ down, w down. The
   pole is finite in all three, with the cg at its middle (the alt text does
   not say so); its length is not given, and the images scale to about 5.4 m,
   which the drawing uses without printing it. Each image carries a small
   free-body diagram of the same three arrows, which the scene's arrows
   already are.
   Was: a pole running off both edges with the cg sliding along it (a uniform
   pole's cg cannot move along it), a stick vaulter, arrows capped at 100 N
   with a note saying so, a graph nearly flat on a ±200 N axis, and a
   five-sentence caption.

2. `sim-pivot` · replaces nothing, so it is a **Sim** ·
   choose-pivot-to-simplify, torque-depends-on-pivot,
   second-condition-equilibrium, static-equilibrium-strategy · value add:
   step 3 of the strategy says any pivot will do and the useful ones remove an
   unknown force, and the book then uses the rule without drawing it; here the
   reader moves the pivot, sees the clockwise and counterclockwise torques
   stay equal, and reads the equation each pivot gives, which holds two
   unknowns everywhere except at a hand · arrows: symbolic · **still** · the
   pivot's position (0 to 1.40 m from the right hand, default 0.900 m, the
   left hand of Example 9.2, position), the cg's distance from the right hand
   (0.10 to 1.20 m, default 0.300 m, position; 0.450 m is Figure 9.18, whose
   argument puts the pivot at the cg) · headline: what this pivot does to the
   equation · graph below: two bars, counterclockwise and clockwise, each
   built from the torques turning that way, always equally long · 2D.
   works: (no book image; the hold is Example 9.2's) parts: a close view of
   the pole between and just beyond the hands, 0.900 m apart, with $\kFR$,
   $\kFL$ and w to scale; a fulcrum under the pole where the pivot is; one
   lever-arm bracket from the pivot to each force with its product and its
   sense; two bars under it · must hold: (1) on load the pivot is at the left
   hand, the weight's torque is 0.600 m × 49.0 N = 29.4 N·m counterclockwise
   and the right hand's 0.900 m × 32.7 N = 29.4 N·m clockwise, as the example
   says; (2) the two bars are equally long at every setting; (3) a force at
   the pivot has no bracket and no part of a bar; (4) the senses are right:
   an upward force left of the pivot turns clockwise, right of it
   counterclockwise, and the weight the other way; (5) the readout's equation
   holds one unknown only with the pivot at a hand, and then gives 32.7 N or
   16.3 N; (6) cg at 0.450 m with the pivot on it: the two hands' torques are
   equal, 11.0 N·m; (7) bars on a fixed 0 to 70 N·m axis (largest total
   63.7 N·m).
   Was: three small signed bars and a fourth that was always zero, on a free
   body diagram with no scale, and a six-sentence caption.

`static-equilibrium-strategy` is a skill whose statement is a list of four
steps, and a drawing of a list is not a figure; it is served by `sim-pole`,
which follows the steps for the pole, and by `sim-pivot`, which shows step 3
at work. No figure of its own.

Photographs: the section prints none in the ordinary sense. Its three
images are photographs of a pole vaulter with the free body diagram drawn
over them, and the diagram is the content, so all three are transformed and
all three are kept as the `originals` of the folded figure, with the widths
the book prints them at (300, 300, 300).

Figures that serve exercises: the section's one exercise figure, the stack
of overhanging books, travels with its AP item to 9.3, so this page carries
none.

Extra simulations (rule 15), considered and left:

- Two people carrying a load between them, the nearer one taking more. The
  text names the analogy in one sentence, and it is the same arithmetic as
  `sim-pole` with different sprites. Left.
- A uniform table on four legs, each leg carrying a quarter of its weight.
  The text names it in one sentence and `sim-pole` already shows the
  symmetric case that makes it true. Left.
- A meter stick held at different places along its length, which the text
  invites the reader to try. It is `sim-pole` with a shorter pole. Left.
- The Take-Home Experiment in the bus, a body shifting its weight as the
  bus speeds up and slows down. The idea has a time in it and would be the
  chapter's only moving figure, but the section sets no accelerating frame
  and works nothing out for it, so everything drawn would be invented.
  Left.

None built.

**Figure pass (2026-09-14, Claude Fable 5.1).** Superseded by the re-examination of 2026-11-30 above.

## Exercises

- No Check Your Understanding boxes; nothing inline.
- 1 conceptual question, `cq1` (fs-id820981, the load balanced on the head),
  Understand, with an AI-written suggested approach, citing `symmetric`.
- 3 AP test prep items kept:
  - `ap1` (fs-id1743606, the 10 N board supported by a string and a hand),
    Apply, unkeyed, so it is kept as an open item with its five options as
    the book prints them and an AI-marked suggested approach, never as a
    graded choice.
  - `ap2` (fs-id1892207, the car at rest between two bridge piers), Analyze,
    keyed: the book gives $\kFL = 7350$ N and $\kFR = 2450$ N for part (a)
    and the direction of the change for part (b), so it is a multi answer
    of the two forces with the book's part (b) in the solution.
  - `ap3` (fs-id1249019, design a way to measure an unknown mass with a
    torque balance), Create, unkeyed, an open item with an AI-marked
    suggested approach.
- 2 AP test prep items taken to other sections of the chapter, as the
  chapter config decided and rule 12 asks: fs-id1383310, the best estimate
  of the torque a child makes on a see-saw, is a torque magnitude and
  nothing else, so it is set with 9.2 with `source_section: "9.4"`; and
  fs-id1362521, the stack of books each overhanging the one below, asks
  when the stack tips and so turns on the base of support, which is 9.3's,
  so it is set there with `source_section: "9.4"` and its figure travels
  with it. `exercise_notes` says both.
- 2 problems left out, neither having an answer in the book's key:
  fs-id1368028 (the ladder against the rain gutter) and eip-339 (the pole
  held 2.00 m from the left hand, whose part (c) is the one test of
  `symmetric-support` the book sets).
- No generated questions.
- Weights: `cq1` gives `center-of-gravity` and `second-condition-equilibrium`
  their full value and `symmetric-support` weight 2, since the load on the
  head is the symmetric argument used in words rather than worked; `ap1`
  gives `center-of-gravity` weight 1, since the uniform board's weight
  acting at its middle is a step rather than the question; `ap2` gives
  `first-condition-equilibrium` and `second-condition-equilibrium` weight 2
  beside the full value for `unequal-support-forces` and
  `choose-pivot-to-simplify`; `ap3` gives `torque` and `balanced-seesaw`
  weight 2 beside the full value for `static-equilibrium-strategy`, since
  the item is about designing the procedure.

## Views

- Formulas: the three equations of the section already in `chapter.json`,
  all three important.
- Definitions: the six variables of the section; the one glossary term,
  static equilibrium.
- Concept map: the four nodes above with their edges into 2.6, 4.5, 4.6,
  4.8, 9.1 and 9.2.

## Colour

The page binds force, position and torque. Both figures draw the two hand
forces and the weight as arrows and state them in their readouts (force),
bracket the lever arms along the pole and carry them on sliders (position),
and draw the torques about the chosen pivot as arcs and as bars and state
them in the readouts (torque). The mass of the pole and the angle stay in
ink, as the chapter config says.

## Wanted at chapter level

- variables `τ` → 9.4-strategy
- variables `r_lever` → 9.4-strategy
- variables `F_L` → 9.4-symmetric
- variables `F_R` → 9.4-symmetric
- variables `w` → 9.4-symmetric
- variables `m` → 9.4-symmetric
- equations `eq-equal-hands` → 9.4-symmetric
- equations `eq-cw-ccw` → 9.4-unequal
- equations `eq-hands-sum` → 9.4-unequal

**Decided in the chapter pass (2026-09-12).** Every anchor above is written.
The two AP items this section prints but does not keep, the see-saw torque
estimate and the stack of overhanging books, appear exactly once each, in
9.2 and 9.3, and all three sections' `exercise_notes` agree on where they
went and why.
