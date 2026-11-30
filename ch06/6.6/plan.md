# Plan: 6.6 Satellites and Kepler's Laws: An Argument for Simplicity (m42144)

Source: `source.md` (converted from CNXML), with Table 6.2 read back out of
the module itself, since the converter drops the blank Parent cells that the
CNXML writes as `morerows` spans. Status: built 2026-09-11 without a review
stop, on Chen's instruction to finish the book in one job.

The section that carries the centripetal force of 6.3 and the universal law
of 6.5 out to the Moon and the planets. Three sketch figures and no
photograph, one table, one boxed Making Connections note, one worked
example, no Check Your Understanding box, one conceptual question and nine
problems, five of them keyed. One page (rule 11).

## Sub-concepts (page headers)

The book prints three headers of its own and they are kept as the headers of
the spans they open. The opening paragraphs and the paragraph that turns the
period equation into a way of weighing a parent body carry no header of the
book's, so those two spans are given headers written for them.

1. `orbits` **Orbits we can describe without a computer** (book: the
   examples of gravitational orbits, the remark that precise descriptions
   need large computers, the two numbered conditions, and the paragraph on
   Kepler and Tycho Brahe). $m$ and $M$ anchor here.
2. `keplers-laws` **Kepler's Laws of Planetary Motion** (the book's own
   header: the three laws, Figure 6.26, Figure 6.27, the third law in
   equation form, the note that the laws hold for all bodies satisfying the
   two conditions, Example 6.7 and the paragraph on Newton taking the next
   step). $\kTorbone$, $\kTorbtwo$, $\krone$, $\krtwo$, $\kT$, $\kr$ and
   eq-kepler3 anchor here.
3. `derivation` **Derivation of Kepler's Third Law for Circular Orbits**
   (the book's own header, as far as the ratio: Newton's second law applied
   to circular motion, gravity substituted for the net force, the
   cancelling of $m$, the average speed, and $\kT^2 = 4\pi^2 r^3/GM$).
   $\kFnet$, $\kac$, $\kv$, $G$ and eq-Fnet-circular,
   eq-gravity-is-centripetal, eq-v2-orbit, eq-v-circumference and eq-T2
   anchor here.
4. `parent-mass` **The mass of a parent body from its satellites** (book:
   the paragraph that solves for $r^3/T^2$, the remark that the ratio is
   the same for every satellite of one parent, the reference to Table 6.2
   and the perturbations, and the Making Connections note). eq-r3-T2
   anchors here.
5. `simplicity` **The Case for Simplicity** (the book's own header: the
   IAU's three numbered criteria for a planet, the demotion of Pluto,
   Table 6.2, the breadth of the universal law, and the Ptolemaic model
   set beside the Copernican with Figure 6.28).

Table 6.2 stands where the book stands it, inside `simplicity`, even though
the paragraphs of `parent-mass` are the ones that point at it; the reference
reads "Table 6.2" as the book writes it. Its continuation rows carry an
empty Parent cell in the CNXML (`morerows="6"` for Venus through Pluto and
`morerows="2"` for Europa through Callisto), so the column is restored here
as a cell spanning those rows. The book's own table has no row for Uranus
between Jupiter and Saturn, and that is the book's and is kept as printed.

Cross references to chapters the app has not built are plain text: Particle
Physics in the Making Connections note. The two sub-figures the book prints
under one number, 6.26 (a) and (b), are one number with one image, not a
fold (the bundle keeps them in a single file).

Learning objectives, the section summary and the key equations come out of
the running text into the tables and the views; the section defines no
glossary term, so the chapter's glossary gains nothing here. The conceptual
question and the problems go to the Exercises document; there is no Check
Your Understanding box, so nothing is inline.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| satellite-conditions | idea | orbits | the two numbered conditions; the systems named after them; the closing remark that the third law compares satellites of one parent only; CQ 1 |
| keplers-first-law | result | keplers-laws | the statement of the law; Figure 6.26; CQ 1 |
| keplers-second-law | result | keplers-laws | the statement of the law; Figure 6.27 |
| keplers-third-law | result, eq-kepler3 | keplers-laws | the statement and the equation; Example 6.7; Table 6.2; problems 4 and 7 |
| orbital-speed | result, eq-v2-orbit | derivation | the first three steps of the derivation and the remark that all masses orbit alike; problem 6(a) |
| kepler-third-law-derivation | result, eq-T2 | derivation | the derivation carried through to the ratio; problems 2 and 6 |
| mass-from-orbit | skill, eq-r3-T2 | parent-mass | the ratio $r^3/T^2$ and the remark that it has been used extensively; Table 6.2; problems 2 and 4 |
| descriptive-versus-causal-law | idea | simplicity | the third law called descriptive only; the Ptolemaic model set beside the Copernican in Figure 6.28; CQ 1 |

The section leans on `universal-gravitation` and `gravitational-constant`
(6.5), `centripetal-force`, `centripetal-force-magnitude` and
`free-body-circular-motion` (6.3), `centripetal-acceleration-magnitude`
(6.2), `uniform-circular-motion` (6.1), `newtons-second-law` and
`net-external-force` (4.3), `inertial-frame` (4.5), `mass` (4.2),
`period` (16.2), `average-velocity` (2.3) and `law` and `model` (1.1); the
coverage rows mark each as used or reinforced where the text uses it.

`keplers-first-law` has no exercise of its own in the book, as the chapter's
config noted; no question is generated for it (rule 13), and the conceptual
question that asks in what frames the laws hold is tagged with it at a
reduced weight.

## Figures

id · replaces · concepts · what moves · sliders · headline · graph · 3D

1. `sim-ellipse` · replaces Figure 6.26 (a) and (b) · keplers-first-law ·
   value add: the reader drags the pencil and sees the string's two parts
   trade while their sum stays 20 cm, which the still image only states ·
   arrows: none · **still**: an ellipse has no time in it · the distance
   between the pins (0 to 16 cm, default 10, position, with the circle
   marked at 0) and the pencil's place on the curve (0º to 360º, default
   60º, angle; the pencil is also dragged directly) · "From the pencil it
   is 12.5 cm to one pin and 7.5 cm to the other, 20.0 cm of string in
   all." · graph beside: the two distances against the pencil's place, their
   sum a level line, and above it the string laid straight as one bar in
   two parts · 2D. Readout: $d_1 + d_2$ with the numbers. Draws position,
   angle, mass.

   works: parts (two pins on the long axis at the foci f₁ and f₂; a string
   from f₁ to the pencil's point and on to f₂; the curve the point traces;
   M named at f₁ and m at the pencil's point, as the book's part (a) names
   them) · flow (nothing moves by itself; the reader moves the pencil) ·
   must hold (the two parts of the string add to 20.0 cm at every pencil
   position and every pin spacing; the bar's two parts are the same two
   lengths to scale; the heavy line, the heavy bar part and the heavy curve
   are all d₁, the light ones d₂; at 0 cm the pins coincide and the curve is
   a circle of radius 10 cm; the opening state is the book's, the pencil
   straight above f₂) · read off the image (f₁, f₂, M at f₁, m at the
   pencil; the book's ellipse has the foci half way out, e = 0.5, and the
   pencil above f₂, where d₁ = 1.25a and d₂ = 0.75a; the image draws the
   line f₁f₂ in the string's color, a loop, where this figure ties the
   string to the pins so that its length stays one number. Part (b), the
   Sun at f₁ and a planet on the curve, is not drawn twice: Figure 6.27
   below shows exactly that, and here the note says that d₁ is the
   orbit's r).
2. `sim-equal-areas` · replaces Figure 6.27 · keplers-second-law · value
   add: the planet is watched taking the same number of days through a fat
   sector near the Sun and a thin one far away, with its speed in km/s ·
   arrows: kinematic, the velocity to one scale · **moves**: one orbit per
   loop · the nearest distance from the Sun (0.30 to 1.00 AU, default 0.50,
   position, the circle marked at 1.00; the orbit keeps a = 1.00 AU and so
   a period of one year) and the days each sector takes (7 to 45 d, default
   30, time) · "The planet is 0.50 AU from the Sun and moving at 51.6 km/s."
   · graph beside: speed against time over one year, the three stretches
   A to B, C to D, E to F as bands of one width, a dashed level at the
   29.8 km/s of a circular orbit · 2D. Readout: the speed ratio between the
   nearest and furthest points as the inverse ratio of the distances.
   Draws position, velocity, time, area.

   works: parts (the Sun, M, at the left focus; the planet m on the
   ellipse; three sectors from the Sun, A₁ from A to B just past the
   nearest point, A₂ from C to D, A₃ from E to F starting at the furthest
   point; the velocity arrow on the planet) · flow (the planet runs
   counterclockwise, A to B to C to D to E to F, as the book's arrow shows)
   · must hold (the three sectors are swept in equal times and have equal
   areas at every setting; the arrow's length is 2.5 units per km/s
   everywhere; speed from vis-viva with a = 1 AU, 51.6 km/s at 0.50 AU and
   17.2 km/s at 1.50 AU, ratio 3.00; the bands on the graph are the same
   three intervals; on the circle the speed is 29.8 km/s throughout) · read
   off the image (labels A to F, A₁ A₂ A₃, Sun and M, Planet and m, v; the
   Sun left of center; E on the long axis at the far end and F above it).
3. `sim-third-law` · Sim · keplers-third-law, orbital-speed,
   kepler-third-law-derivation, mass-from-orbit, satellite-conditions ·
   value add: Table 6.2 as a picture, with one control that weighs a parent
   body · arrows: none · **still**: a graph of a law · the orbital radius
   (7.88 × 10³ km of Example 6.7 up to 10⁹·⁸ km, logarithmic, position,
   the Moon's radius marked) and the parent's mass (0.1 to 10⁶ Earth
   masses, logarithmic, mass, with Earth, Jupiter at 318 and the Sun at
   333,000 marked) · "A satellite 7.88 × 10³ km from a parent of 1.00 Earth
   masses goes round in 1.93 h at 7.11 km/s." · graph alone: T against r on
   logarithmic axes with the thirteen satellites of Table 6.2 as open
   circles; the line of slope 3/2 moves with M and runs through the Moon,
   then Jupiter's four moons, then the planets · 2D. Readout:
   $T = \sqrt{4\pi^2 r^3/GM}$ with the numbers. Draws position, time, mass.
   The orbit scene with its force and velocity arrows is gone: the
   derivation figure just above it carries the force line, and the scene
   could not draw its arrows to scale over this range.

   works: read off the table (the thirteen rows of Table 6.2 as printed, r
   in km and T in years, plotted in days; G = 6.67 × 10⁻¹¹ and Earth's mass
   5.98 × 10²⁴ kg as the book writes them; Example 6.7's satellite at
   7.88 × 10³ km gives 1.93 h, the book's answer; the line passes through
   the Moon at 1.00, through Io, Europa, Ganymede and Callisto at 318 and
   through the eight planets at 333,000 Earth masses).
4. `sim-frames` · replaces Figure 6.28 (a) and (b) ·
   descriptive-versus-causal-law, keplers-third-law · value add: the two
   views are the same two motions on one clock and one scale, so the
   reader sees the Ptolemaic epicycle to be Earth's own orbit · arrows:
   kinematic, the line of sight from Earth to the planet, the same arrow in
   both pictures · **moves**: from a conjunction through two of Earth's
   overtakings per loop · the orbital radius of the outer planet (1.203 to
   5.403 AU, default 1.523, Mars, with Jupiter marked at 5.203; position) ·
   "Year 1.1: Earth is overtaking Mars, which slips backward in Earth's
   sky." · none · 2D. Readout: the third law as Example 6.7 uses it,
   $T_2 = T_1 (r_2/r_1)^{3/2}$, with Earth as the first satellite. Draws
   position, time. The slider for the length of track kept is dropped; it
   did not change the idea.

   works: parts ((a) Earth at the center, the Sun on its circle, a large
   circle of the planet's radius, the epicycle centred on a point of that
   circle, the planet on the epicycle, its track; (b) the Sun at the
   center, Earth's circle and the planet's) · flow (both pictures run the
   same heliocentric circles, Earth once a year and the planet once in
   r^1.5 years; (a) plots planet minus Earth) · must hold (one scale in
   both pictures, so the epicycle is as large as Earth's orbit and the
   arrow from Earth to the planet is the same length and direction in
   both; the track's backward stretches, drawn heavy, fall where Earth
   passes between the Sun and the planet; Mars takes 1.88 y and is
   overtaken every 2.14 y, Jupiter 11.87 y and 1.09 y) · read off the image
   ("Ptolemaic view" and "Copernican view"; in (a) Earth at the center,
   the Sun on a circle, Mars on a small circle labelled Epicycle riding a
   larger one, and "Path of Mars" looping back; the book's (a) also shows
   the Moon, Mercury, Venus, Jupiter, Saturn and the stars, and (b) is a
   perspective painting of the planets, none of which is redrawn).

Every book figure of the section is a sketch and every one is replaced;
there is no photograph to keep or drop, and no figure of the section serves
an exercise. The one image that does serve an exercise, the graph of speed
against radius in the answer to the Critical Thinking item, travels with
that item to 6.3, and the file is copied into `media/ch06/` so that it is
there when 6.3 wants it.

The two conditions of `satellite-conditions` are the premise every figure of
the section draws under rather than a picture of their own, so they are
listed against `sim-third-law`, whose small satellite goes round a parent
body that never moves.

Extra simulations (rule 15), thought through and judged:

- Table 6.2 as a scatter of $r^3$ against $T^2$ for all thirteen satellites
  the book lists, the Sun's on one line and Jupiter's on another: it would
  show at a glance that the ratio is a property of the parent and not of
  the satellite. Judged against the rule: `sim-third-law` already draws
  that line and already moves it when the parent's mass changes, and the
  table itself prints the ratio in its last column, so the scatter would
  animate what the reader can already see. Left.
- Two satellites of the same parent at once, so that the ratio of the
  periods can be read straight off the scene: the radii the section works
  with differ by a factor of fifty, so one orbit would be a ring against
  the other's disc and one period would be three hundred times the other.
  The graph of `sim-third-law` carries the comparison without that
  trouble. Left.
- An orbit whose eccentricity can be run up until the satellite strikes the
  parent body, to show what the two conditions rule out: it opens nothing
  the section's own text discusses, since the book keeps to bound orbits.
  Left.

None built.

Figure pass, 2026-09-14 (Claude Fable 5.1). `sim-ellipse` draws the pencil
a quarter larger and the planet at 24 units, both named ("the pencil",
"m, the planet") through `labeller()` with the headline band blocked, and
the two curves sit lower so the pencil never reaches the headline.
`sim-frames` is 660 tall with its panel titles at 150 and its headline
shortened, so no text meets the border or the titles. `sim-third-law`
draws the satellite as a small craft with two panels rather than a dot.

## Exercises

- No Check Your Understanding box; nothing inline.
- 1 conceptual question, `cq1` (fs-id1864324, the frames in which Kepler's
  laws are valid and whether they are descriptive or causal), Understand,
  with an AI-written suggested approach, citing `simplicity`.
- 4 problems keyed and kept: `p2` (fs-id1412516, the mass of the Sun from
  Earth's orbit, number, $1.98\times 10^{30}$ kg), `p4` (fs-id3246107, the
  ratio of Jupiter's mass to Earth's from Table 6.2, number, 316), `p6`
  (fs-id2639693, Integrated Concepts, the space debris, multi with the five
  keyed parts), `p7` (fs-id2932002, Unreasonable Results, the one-hour
  orbit, number for (a) with (b) and (c) in the solution as the book writes
  them).
- 4 problems left out, having no answer in the book's key: the
  geosynchronous radius (fs-id3043002), the mass of Jupiter from one of its
  moons (fs-id1403658), the star on the periphery of the Milky Way
  (fs-id1060579) and the Construct Your Own Problem item on the NEAR
  spacecraft at Eros (fs-id1845618).
- Left to another section: the Critical Thinking item (exer-86626) asks
  where the normal force on a car in a vertical loop is greatest, which is
  centripetal force and belongs to 6.3, so under rule 12 it is set there
  with `source_section: "6.6"` and both sections' `exercise_notes` say so.
  Its keyed answer carries a graph of speed against radius, and that image
  travels with it.
- Taken from elsewhere: nothing. The conceptual question of 6.5 that asks
  for a free-body diagram of a satellite in an elliptical orbit touches
  Kepler's second law, but what it asks the reader to draw is the
  gravitational force, which 6.5 introduces, so it stays there.
- No generated questions. `keplers-first-law` has no book exercise of its
  own, as the chapter's config foresaw, and none is written for it.
- Weights: `p2` gives `mass-from-orbit` its full value and
  `kepler-third-law-derivation` 2, since the period equation is the step
  that has to be rearranged; `p4` gives `mass-from-orbit` its full value
  and `keplers-third-law` 2, since the table does most of the work; `p6`
  gives `orbital-speed` its full value and `relative-velocity` and
  `newtons-second-law` 1 each, since parts (b) and (d) reach back into 3.5
  and Chapter 4; `p7` gives `keplers-third-law` and `unreasonable-results`
  their full value and `physical-solution` 1; `cq1` gives
  `descriptive-versus-causal-law` and `satellite-conditions` their full
  value and `keplers-first-law` and `keplers-third-law` 1 each.

## Views

- Formulas: the seven equations of the section already in `chapter.json`,
  Kepler's third law, the orbital speed, the period equation and the ratio
  $r^3/T^2$ important and the three steps of the derivation not.
- Definitions: the twelve variables of the section. The section defines no
  glossary term.
- Concept map: the eight nodes above with their edges into 1.1, 4.3, 4.5,
  6.3 and 6.5.

## Colour

The page binds position, velocity, acceleration, force and time. Every
figure draws a radius in the position hue and three of them carry one on a
slider; the orbital speed is an arrow and a readout in the velocity hue; the
gravitational force on the satellite is drawn toward its parent in the force
hue and the centripetal acceleration is written in the readout beside it;
and the period is a slider, a readout and an axis in the time hue. The
masses $m$ and $M$, the gravitational constant $G$, the eccentricity and the
angles stay in ink, as the book's rules say.

## Wanted at chapter level

- variables `m` → 6.6-orbits
- variables `M` → 6.6-orbits
- variables `T_orb1` → 6.6-keplers-laws
- variables `T_orb2` → 6.6-keplers-laws
- variables `r_1` → 6.6-keplers-laws
- variables `r_2` → 6.6-keplers-laws
- variables `T` → 6.6-keplers-laws
- variables `r_curv` → 6.6-keplers-laws
- variables `F_net` → 6.6-derivation
- variables `a_c` → 6.6-derivation
- variables `v` → 6.6-derivation
- variables `G` → 6.6-derivation
- equations `eq-kepler3` → 6.6-keplers-laws
- equations `eq-Fnet-circular` → 6.6-derivation
- equations `eq-gravity-is-centripetal` → 6.6-derivation
- equations `eq-v2-orbit` → 6.6-derivation
- equations `eq-v-circumference` → 6.6-derivation
- equations `eq-T2` → 6.6-derivation
- equations `eq-r3-T2` → 6.6-parent-mass
- concepts `keplers-third-law`: its `name` reads "Kepler's third law,
  $\kTone^2/\kTtwo^2 = \krone^3/\krtwo^3$", and `\kTone` and `\kTtwo` are
  Chapter 4's two tensions, which are forces and carry the force hue. The
  name should read "Kepler's third law,
  $\kTorbone^2/\kTorbtwo^2 = \krone^3/\krtwo^3$", the two orbital periods
  this chapter staged, so that the concept map prints the two periods in
  the time hue as the section's own equation does.

### Decided in the chapter pass

- Every anchor above is written on its variable and equation row in
  `chapter.json`.
- The `name` of `keplers-third-law` is corrected to
  "Kepler's third law, $\kTorbone^2/\kTorbtwo^2 = \krone^3/\krtwo^3$" and
  merged, so the concept map prints the two orbital periods this chapter
  staged in the time hue rather than Chapter 4's two tensions.
- The symbol keys `r_curv` (macro `\kr`) and `T_orb1`/`T_orb2` stand as they
  were merged; they are the book-level rows this chapter added and no other
  chapter's row is touched.

Figure pass, 2026-09-28 (Claude Opus 5.5, house style). `sim-ellipse` marks e = 0 on its slider, the circle the caption names, where the two foci meet at the center. `sim-third-law` marks M = 1.00 Earth mass, where the line of periods runs through the Moon's observed point, which is how the parent body is weighed.

## Derivations

- Derivation of Kepler's Third Law for Circular Orbits · score 4 · built as drv-kepler-third-law: the settled sandbox record in this book's macros, three nodes (force line, speed from the period joined, ratio of two satellites); replaces the seven displays; the paragraph on $m$ cancelling, the sim and the note on one parent body stay; the parent-mass rearrangement in the next subsection stays as printed

Figure pass, 2026-11-30 (Claude Fable 5.2). All four figures rebuilt from
the book's images. `sim-ellipse` was two small ellipses side by side with
distances in an undefined "a"; it is one ellipse with a draggable pencil,
the string laid straight as a bar, and the two distances graphed, in
centimeters. `sim-equal-areas` had its letters on the curve and its speed
as a multiple of 2πa/T; it is now a one-year orbit in AU, days and km/s,
with the velocity arrow to scale. `sim-third-law` drew a satellite circling
a gray disc and joined two formulas in one readout line; it is now the
graph of Table 6.2. `sim-frames` drew its two views on different scales
with no epicycle; it now draws the epicycle on the scale of the
heliocentric picture.
