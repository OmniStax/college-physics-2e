# Plan: 9.1 The First Condition for Equilibrium (m42170)

Source: `source.md`, converted from the CNXML of m42170. Status: built
2026-09-11 without a review stop, on Chen's instruction to finish the book
in one job.

The section that opens the chapter's argument. It states the first
condition, `net F = 0`, notes that it holds along every axis, names static
and dynamic equilibrium beside a motionless person and a car at constant
velocity, and then shows with two drawings of one ice hockey stick that the
condition is necessary and not sufficient. Four sketch figures, no
photograph, no table, no worked example, no problem set, two conceptual
questions, one PhET note dropped by the chapter config. The section is thin
and keeps a page of its own (rule 11).

## Sub-concepts (page headers)

The book prints no header of its own here, only the run of the argument, so
every header below is the agent's (chapter config).

1. `first-condition` **The first condition for equilibrium** (book: the
   opening paragraph and `net F = 0`; the paragraph that says the net
   external force in any direction is zero and `net F_x = 0` and
   `net F_y = 0`). The variables $\kF$, $\kFx$ and $\kFy$ and the equations
   eq-net-force-zero and eq-net-force-axes anchor here.
2. `static-and-dynamic` **Static equilibrium and dynamic equilibrium**
   (book: the paragraph that names both terms, Figure 9.2 and Figure 9.3).
   The variables $\kwgt$, $\kN$, $\kFa$ and $\kff$ anchor here, since the
   two free-body diagrams are where the book writes them.
3. `application-point` **Where the force is applied** (book: the last
   paragraph, with Figures 9.4 and 9.5 folded into one figure).

The reference to the next section is plain text, as the chapter config asks
for a reference inside Chapter 9. The learning objectives, the section
summary and the two glossary terms come out of the running text into the
tables and the views.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| first-condition-equilibrium | result, eq-net-force-zero | first-condition | the two stated equations; both free-body diagrams; every worked example of the chapter |
| static-equilibrium | idea | static-and-dynamic | the term beside Figure 9.2; the glossary; conceptual question 1 |
| dynamic-equilibrium | idea | static-and-dynamic | the term beside Figure 9.3; the glossary; conceptual question 1 |
| point-of-application | idea | application-point | the two hockey sticks and the sentence that the condition is necessary but not sufficient; conceptual question 2 |

The section leans on `newtons-second-law`, `net-external-force`,
`system-of-interest` and `friction` (4.3), `free-body-diagram`,
`external-force` and `force` (4.1), `newtons-first-law` (4.2),
`normal-force` and `weight` (4.5 and 4.3), `resolve-forces-into-components`
(4.6), `acceleration` (2.4) and `instantaneous-velocity` (2.3); the
coverage rows mark each as used where the text uses it.

## Figures

Re-examined 2026-11-30 (Claude Fable 5.2) with the book's four images open.
The four drawn figures were judged as a set. Three of them said the same
thing three ways (a free-body diagram beside a bar column that always lands
on zero), none of them moved where the book speaks of motion, and the mass
sliders changed no idea. What stands now: one kept image and two moving
figures.

1. `fig-person` · Figure 9.2, **kept as the book's image** (was `sim-person`).
   Reverted: a person standing still has nothing to vary. The mass and pack
   sliders lengthened two arrows by the same amount and taught nothing the
   book's drawing does not, and the book's drawing is the better picture.
   Its referents `person` and `pack` went with it.

2. `sim-car` · replaces Figure 9.3 · dynamic-equilibrium,
   first-condition-equilibrium · value add: the car drives, so "constant
   velocity" is seen and not read, and unbalancing the two horizontal forces
   tilts the speed graph at once (what equilibrium rules out) · arrows:
   kinematic (the book's green **v** arrow, so the car moves) and symbolic
   (the forces) · **moving**: the car crosses the stage with its forces
   attached, 20 s of the drive in 5 s; the velocity arrow keeps its length
   while the forces balance and grows or shrinks when they do not · sliders
   $\kFa$ (0 to 1,400 N, default 700, force), $\kff$ (0 to 1,400 N, default
   700, force), each with a dashed circle at the other's value, and the
   starting speed $\kvo$ (10 to 25 m/s, default 20, velocity), which shows
   that balanced forces hold whatever velocity the car has · headline:
   balanced, "The 700 N from the tires and the 700 N of air friction cancel,
   so the car keeps its 20.0 m/s."; unbalanced, "A net force of 300 N
   forward speeds the car up, so it is not in equilibrium." · graph below:
   speed against time, flat in equilibrium · 2D.

   works: parts (the car on a level road; F_app, an arrow pointing forward
   that ends where the rear tire meets the road; f, an arrow pointing back
   that ends at the nose; w, straight down from the middle of the body; four
   equal N arrows, one up into each tire, the far pair set a little to the
   right as the book's perspective shows them; the v arrow above the roof) ·
   flow (the car moves to the right; nothing flows between parts) · must
   hold (F_app and f are drawn to one scale, so equal forces are equal
   arrows; each N arrow is a quarter of the w arrow; w and N are drawn to a
   scale of their own and carry no numbers in the scene, since 11,760 N
   beside 700 N cannot share a scale; the arrows travel with the car and
   never leave the stage; with F_app = f the speed line is flat and the v
   arrow keeps its length; with F_app > f the line rises by (F_app − f)/m
   each second and the car visibly gains; the car never runs backward: the
   loop ends where it stops, at 20 s, or at the end of the road) · read off
   the image (labels F_app, f, w, N at each of four tires, "v constant", net
   F = 0; the book prints no numbers, so the mass of 1,200 kg, the forces
   and the speed are ours; the alt text says f "points left, toward the
   front of the car", but the image shows f pointing left AT the front,
   pushing the car back; the book's free-body diagram is not redrawn, since
   the scene already carries every force at its place).

3. `sim-stick` · replaces Figure 9.4 and folds Figure 9.5 ·
   point-of-application, first-condition-equilibrium · value add: the two
   sticks stand side by side under ONE free-body diagram, so the reader sees
   at once that the same diagram gives one stick at rest and one turning,
   and the turning is seen to speed up (the book's "rotation accelerates") ·
   arrows: kinematic (Figure 9.5's two curved arrows, so the stick turns)
   and symbolic (the forces) · **moving**: the right stick turns clockwise
   from rest about its center of mass, the angle growing as t², leaving a
   faint copy of itself every second so the widening gaps show the speeding
   up; the left stick never moves · sliders: the size of the two forces
   $\kF$ on both sticks (10 to 60 N, default 30.0, force) and the distance d
   between the lines of action on the right stick (0 to 0.60 m, default
   0.30, ink; a dashed circle at 0, where the right stick is the left one) ·
   headline: "Both sticks feel 30.0 N and 30.0 N, a net force of zero, yet
   the one whose forces are 0.30 m apart turns faster and faster." · no
   graph · 2D.

   works: parts (two identical sticks seen from above: a shaft leaning to
   the right at the top, a blade running left from its lower end, a long
   band of tape near the top and a short one below the middle; on the left
   stick two arrows meeting on one line at the shaft, between the tapes; on
   the right stick the rightward arrow higher, on the long tape, and the
   leftward arrow lower, under the short tape; one free-body diagram between
   them, a dot with an arrow F to each side) · flow (the right stick turns
   clockwise, as the book's curved arrows show, about its center of mass,
   which stays where it is because the net force is zero) · must hold (the
   higher force points right and the lower one left, which is what makes
   the turn clockwise; all four arrows are one length; each arrow ends at
   the shaft's edge at every angle; the lines of action stay fixed in space
   and d apart, so the turning effect is constant and the angle is exactly
   ½αt², α proportional to F·d; the copies left each second are therefore
   1 : 4 : 9 apart; at d = 0 nothing turns; the turn stops at 35° so both
   lines still cross the shaft; no torque is named or written, which is
   9.2's) · read off the image (titles "Equilibrium: remains stationary"
   and "Nonequilibrium: rotation accelerates"; "net F = 0" on both;
   "Free-body diagram" with arrows F, F pointing away from the dot; the
   book prints no numbers, so the forces, d and the rate of the turn are
   ours and the turn is not on a real clock).

4. `sim-equilibrium` · **dropped**. It showed a crate with a speed slider
   that changed nothing but one arrow, to say that equilibrium does not care
   about the speed. `sim-car` now says it with a car that moves and a
   starting speed the reader sets, so the crate repeated it. Its referents
   `pusher` and `crate` went with it.

Photographs: none in the section; Figure 9.2 is now shown as the book's
image.

**Figure pass (2026-09-14, Claude Fable 5.1).** `sim-person` now draws the library's silhouette (`F.silhouette`, stand) with a pack strapped to the back, the weight from a center-of-gravity dot and both force labels set beside their arrows through `label()`. `sim-car` draws the car larger, the weight from its center of gravity, the tires' drive anchored where the rear tire meets the road and the air's drag at the nose, and its free-body title just above the longest arrow. `sim-equilibrium` draws `F.crate` with a silhouette in the push pose, hands on the crate's face, the push anchored at the hands, the friction along the floor and the mass named above the crate. `sim-stick` draws the stick as one filled shape with a blade and stops each arrow at the shaft's edge.

## Exercises

- The section prints no problem set, no AP item and no Check Your
  Understanding box; it has two conceptual questions and nothing else.
  Neither is keyed, as no conceptual question in this book is, so each
  carries an AI-marked suggested approach (rule 13).
- `cq1` (fs-id2603151, the velocity of a body in dynamic equilibrium, with
  a sketch of its external forces), Understand, set **inline** after
  `static-and-dynamic`: it is the short check that belongs beside the
  passage it tests (rule 12), and the chapter has no Check Your
  Understanding box to fill that place. Cites `static-and-dynamic`. Tagged
  `dynamic-equilibrium` at full value, `first-condition-equilibrium` and
  `free-body-diagram` at weight 1, since the question turns on what
  constant velocity means and only asks the reader to draw a diagram they
  already have from 4.1.
- `cq2` (fs-id2601562, under what conditions a rotating body can be in
  equilibrium), Understand, at the end: it looks forward to the rotational
  half of the definition, so it is not a check on the passage beside it.
  Cites `application-point`. Tagged `point-of-application` at full value,
  `dynamic-equilibrium` and `first-condition-equilibrium` at weight 1.
- Nothing is taken from another section. The five AP items of 9.4 were read
  against this section: the see-saw estimate and the overhanging books go
  to 9.2 and 9.3 by the chapter config, and the board on a string, the
  bridge piers and the unknown mass all need the second condition, so each
  stays with the section that introduces what it tests. Nothing in 9.2,
  9.3, 9.5 or 9.6 tests the first condition alone.
- Nothing is left out: the section has no unkeyed problem, because it has
  no problem.
- No question is generated. Every concept node of the section is tested by
  one of the two conceptual questions, and `first-condition-equilibrium` is
  tested again by every problem of the chapter that finds a supporting
  force.

## Views

- Formulas: the two equations `chapter.json` already carries for 9.1, both
  important.
- Definitions: the seven variables of the section; the two glossary terms,
  static equilibrium and dynamic equilibrium.
- Concept map: the four nodes above with their eleven edges into Chapters
  2 and 4.

## Colour

The page binds force and velocity. Every figure draws forces, names them
with the `\k` macros and carries at least one force slider; the car and the
crate draw the constant velocity as an arrow and the crate carries it on a
slider. The masses, the distance between the two lines of action and the
lengths of the scenes stay untyped and in ink, as the standing decisions
ask. Torque is not bound here: 9.1 never writes it.

## Wanted at chapter level

- variables `F` → 9.1-first-condition
- variables `F_x` → 9.1-first-condition
- variables `F_y` → 9.1-first-condition
- variables `w` → 9.1-static-and-dynamic
- variables `N` → 9.1-static-and-dynamic
- variables `F_app` → 9.1-static-and-dynamic
- variables `f_fric` → 9.1-static-and-dynamic
- equations `eq-net-force-zero` → 9.1-first-condition
- equations `eq-net-force-axes` → 9.1-first-condition
- variables: add a row `{ "sym": "v", "type": "velocity", "meaning": "the
  constant velocity of a body in dynamic equilibrium, whose magnitude and
  direction both stay the same", "unit": "m/s", "section": "9.1", "anchor":
  "9.1-static-and-dynamic" }`. The section's two dynamic figures draw the
  velocity arrow and the crate carries the speed on a slider, so the page
  binds the type, and the Definitions view should say what the symbol means
  here. Nothing breaks without it; the figures name the arrow in words as
  well.

**Decided in the chapter pass (2026-09-12).** Every anchor above is written,
and the `v` row is added to `chapter.json` as asked, anchored to
`9.1-static-and-dynamic`, since the two dynamic figures draw the velocity
arrow and the crate's slider carries the speed, so the page does bind the
type. One thing in the section's tables disagreed with its text and is
settled here for the whole chapter: `eq-net-force-zero` was written
`\text{net}\;F = 0` with the ktex `\text{net}\;\kF = 0`, while the text
and the section summary print the book's bold vector, `\text{net}\;\mathbf{F} = 0`.
The row now prints the bold vector and carries no ktex at all, which is the
convention Chapters 3 and 4 already use for `eq-commutative`, `eq-newton2`
and the rest: where the book sets a quantity in bold because it means the
vector, the row keeps the bold and takes no colour, because a `\k` macro
colours the magnitude and would say something the book does not. The
components `\kFx` and `\kFy` of `eq-net-force-axes` are not bold in the
book and keep their macros, so the formula sheet and the text agree symbol
for symbol on both rows.
