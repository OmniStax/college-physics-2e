# Plan: 6.4 Fictitious Forces and Non-inertial Frames: The Coriolis Force (m42142)

Source: `source.md`, converted from the CNXML. Status: built 2026-09-11
without a review stop, on Chen's instruction to finish the book in one job.

The qualitative section of Chapter 6. Nine paragraphs, no equation, no
worked example, no Check Your Understanding box and no problem set; five
book figures, four of them sketches and one a composite of two NASA
satellite photographs with three diagrams; four glossary terms, which are
the section's four concept nodes; six conceptual questions, none of them
keyed. The chapter's PhET links sit in 6.1, 6.2 and 6.3, so this section
drops none. One page (rule 11).

## Sub-concepts (page headers)

The book prints no headers of its own here, only the run of the argument:
the jet and the car, the merry-go-round and the centrifuge, the ball slid
across the boards, Earth's rotation and the weather, and the closing
judgement on which frame to use. Page structure, one block per idea:

1. `frames` **Fictitious forces and the frame you measure in** (book: the
   opening question about the jet, the car, the merry-go-round and the
   tropical cyclone; the jet on the runway; the tight right turn; Figure
   6.12; the paragraph that names the inertial frame, the non-inertial
   frame of reference and the fictitious force). Introduces
   `non-inertial-frame` and `fictitious-force`; reinforces Chapter 4's
   `inertial-frame` and uses `newtons-first-law`. The chapter's variable
   $\kw$ is not named in this span.
2. `centrifugal` **The centrifugal force on a rotating frame** (book: the
   mental ride on the merry-go-round, which names the centrifugal force;
   Figure 6.13; the centrifuge paragraph; Figure 6.14). Introduces
   `centrifugal-force`; uses `fictitious-force`, `centripetal-force`,
   `inertia` and `centripetal-acceleration`. $\kw$ anchors here.
3. `coriolis` **The Coriolis force** (book: the ball slid directly away
   from the centre of the merry-go-round, its straight path over the
   ground and its curved trail on the boards; Figure 6.15). Introduces
   `coriolis-force`; uses `fictitious-force` and `inertia`.
4. `weather` **Earth's rotation and the weather** (book: Earth seen from
   above the North Pole, the deflection to the right in the northern
   hemisphere and to the left in the southern; hurricanes and tropical
   cyclones; the winds flowing into a low and away from a high; Figure
   6.16; the Sim of the two hemispheres). Reinforces `coriolis-force`
   and uses `uniform-circular-motion`.
5. `which-frame` **Which frame to describe nature in** (book: the closing
   paragraph, that inertia and the rotation of the system underneath
   explain the path just as well, and that a view in an inertial frame is
   the simplest and truest). Reinforces `fictitious-force` and
   `inertial-frame`.

Figure 6.16 is the one figure moved from where the CNXML prints it. The
book sets it after the closing paragraph and points at it two paragraphs
earlier; on a page that does not turn, it is set where the prose points
at it, at the end of `weather`, and the closing paragraph then ends the
section as the book ends it.

The link to Dynamics: Newton's Laws of Motion is plain text, as the
chapter config asks while Chapter 4 is unbuilt. The learning objectives,
the section summary and the four glossary terms come out of the running
text into the tables and the views.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| non-inertial-frame | idea | frames | the car accelerated to the side and the rotating merry-go-round; the glossary; the Sun's frame question |
| fictitious-force | idea | frames | the jet on the runway, the right turn, Figure 6.12; the washing-machine and barrel-ride questions |
| centrifugal-force | idea | centrifugal | the merry-go-round ride and the centrifuge, Figures 6.13 and 6.14; the washing-machine and barrel-ride questions |
| coriolis-force | idea | coriolis | the ball's two paths in Figure 6.15, the winds of Figure 6.16; the draining-sink question |

The section introduces no frame of its own to stand against the
non-inertial one: `inertial-frame` is Chapter 4's node, defined in 4.5,
and this section reinforces it where it says that Earth is very nearly an
inertial frame and again where it concludes that the inertial view is the
simplest and truest. The other concepts the coverage marks as used are
`newtons-first-law` and `inertia` (4.2), `centripetal-force` (6.3),
`centripetal-acceleration` (6.2) and `uniform-circular-motion` (6.1).

## Figures

id · replaces · concepts · value add · arrows · moving or still · sliders ·
headline · graph · 3D

Second pass, 2026-11-30 (claude-fable-5-2), every figure judged against the
book's image. What the three sketches of the section share is one event told
in two frames, so each rebuilt figure sets the two frames side by side on one
clock, the accelerating frame on the left and Earth's on the right, and each
keeps to the one thing its own book figure adds.

1. `sim-turn` · Figure 6.12 · fictitious-force, non-inertial-frame · value
   add: the motion the two stills leave to the reader. In Earth's frame the
   driver keeps the straight line she was on while the car turns under her and
   the door comes across to meet her; in the car's frame the same instants
   read as a slide toward the door · arrows: symbolic (forces) · moving, one
   run into the bend (41° at 10 m, less on a wider bend, where the car leaves
   the picture sooner), scrubber · sliders $\kv$ (4 to 10 m/s, default 8.0,
   velocity) and $\kr$ (8 to 40 m, default 10, position); the book gives the
   "tight curve" no numbers · headline "The car has turned 9° to the right.
   She has kept to her straight line, and the door has come 12 cm toward
   her.", then "The door reached her 16° into the turn. Now it pushes her
   round the bend with the car." · no graph · 2D. Readout:
   $\kac = \kv^2/\kr$ with the numbers and the result in $\kg$; the note says
   the same number as the share of her weight she seems pushed with.
   works: parts: a car seen from above (body, windshield, bench seat with its
   back, rear seat, steering wheel on the left); the driver on the bench,
   0.35 m left of the centerline, with 0.35 m of slick seat between her
   shoulder and the door; in Earth's frame a road that runs straight, bends a
   quarter turn to the right about a marked center and runs straight again ·
   flow: the car follows the bend at $\kv$; the driver keeps her straight
   line until the door reaches her and then goes round with the car · must
   hold: (1) both panels to scale, 100 units to the meter in the car's frame
   and 60 in Earth's, the same car in both; (2) before contact the driver in
   Earth's panel stays on the dashed line; (3) her place across the seat is
   the same in both panels at every instant; (4) contact comes at the same
   angle whatever the speed (16° at 10 m, 8° at 40 m); (5) before contact no
   arrow on her in Earth's frame and one, the fictitious force, in the car's;
   after it the door's push toward the center in both, balanced by the
   fictitious force in the car's; (6) the road's push on the car points at
   the center of the bend; (7) arrows grow with $\kv^2/\kr$; (8) the readout
   is 6.4 m/s², 0.65 g on load · read off the image: (a) the car from above,
   the driver at the left of the front seat, F_fict on her pointing left;
   (b) the same car, F_actual on her pointing right. The alt text agrees.
2. `sim-merry` · Figure 6.13 · centrifugal-force, fictitious-force,
   centripetal-force · value add: the book's shaded and unshaded riders set
   moving. One holds on and one lets go as the clock starts; over the ground
   the second runs dead straight along the tangent, and on the boards the
   same rider is seen sliding outward and falling behind · arrows: symbolic
   (forces), kinematic (the rider who let go) · moving, scrubber · sliders
   $\kw$ (0.5 to 2.5 rad/s, default 2.0, angular rate) and $\kr$ (0.50 to
   1.50 m, default 1.20, position) · headline "The boards have turned 57°.
   The rider who let go has kept a straight line over the ground and is
   0.23 m farther from the center." · no graph · 2D; the book's perspective
   adds nothing a view from above lacks. Readout: $\kac = \kr\kw^2$ with the
   numbers and in $\kg$; the note says it as the share of his weight he must
   pull with. Until this pass the figure folded Figure 6.15 and drew the
   riders and the ball on one pair of discs; the fold is undone, since the
   two figures teach two different forces and the Coriolis section was left
   with no figure of its own.
   works: parts: boards 1.50 m in radius with eight spokes; a post 0.42 m in
   from the rider, which he holds with both hands; a second rider beside him
   who has let go · flow: boards counterclockwise at $\kw$; the free rider
   along the tangent at $\kr\kw$ · must hold: (1) in Earth's frame the free
   rider's track is a straight line tangent to the circle; (2) the track on
   the boards is that line turned back through $\kw\kt$: it leaves radially
   and bends clockwise, to the right; (3) the held rider's arrow in Earth's
   frame points at the center, and on the boards the grip and the
   centrifugal force are equal and opposite; (4) no force arrow on the free
   rider in Earth's frame; (5) 4.8 m/s², 0.49 g on load; (6) the clock stops
   when the free rider is 2.4 m from the center, inside both panels at every
   setting · read off the image: (a) rotating frame, ω counterclockwise,
   F_fict = F_centrifugal outward on the rider; (b) inertial frame,
   F_net = F_centripetal toward the center on the shaded rider, F_net = 0 on
   the unshaded rider, who heads off in a straight line.
3. `sim-centrifuge` · Figure 6.14 · **reverted to the book's image**. The
   interactive figure was a still pair of panels whose two sliders moved a
   mark along a scale of $\kg$: 6.2's centrifuge already reads
   $\kac = \kr\kw^2$ in $\kg$ with Example 6.3's numbers, and the tangent
   argument is what Figures 6.12 and 6.13 now show moving. A third figure of
   the same event in two frames would repeat them, so the book's drawing
   stands, as a kept image with the book's caption. Its referents `tube` and
   `particles` went with it.
4. `sim-ball` · Figure 6.15 · coriolis-force, fictitious-force · value add:
   the two paths of the book's (a) and (b) traced on one clock, so the
   reader sees the straight run over the ground and the bent trail on the
   boards grow together, and how far the boards turn in the crossing · arrows:
   kinematic (the ball), symbolic (the Coriolis force) · moving, one
   crossing, scrubber · sliders $\kw$ (0.2 to 2.0 rad/s, default 1.0) and the
   ball's speed $\kv$ (1.0 to 6.0 m/s, default 3.0) · headline "The ball
   takes 0.50 s to cross. The boards turn 29° under it, and its trail meets
   the rim that far to the right of B." · no graph · 2D. Readout: $\kt = \kr/\kv$ and
   $\kdtheta = \kw\kt$, a line each. Set after the Coriolis paragraph, which
   cites it.
   works: parts: boards 1.50 m in radius; A at the center; B a mark on the
   rim, where the ball is aimed · flow: boards counterclockwise; the ball
   from A outward at $\kv$ · must hold: (1) in Earth's frame the ball runs
   straight from A to where B was, and B has moved on counterclockwise by
   $\kw\kt$, the shaded wedge; (2) on the boards B stays put and the trail
   bends to the right of the line AB, clockwise, ending $\kw\kt$ behind B;
   (3) the ball is the same distance from A in both panels; (4) the
   Coriolis arrow is square to the ball's velocity on the boards and to its
   right, and no force is drawn in Earth's frame; (5) 0.50 s, 0.50 rad and 29°
   on load · read off the image: (a) path relative to Earth,
   straight from A toward B, a darker wedge for the turn, ω counterclockwise;
   (b) path relative to the merry-go-round, curved to the right, with A′ and
   B′ the places the marks have turned to. The figure keeps one mark B and
   says where it was, which needs no primes.
5. `fig-cyclones` · keeps Figure 6.16 · coriolis-force · a photograph row:
   two NASA satellite photographs and three diagrams in one file, kept whole
   with the book's caption and credits. Width 475.
6. `sim-cyclone` · Sim, replaces nothing · coriolis-force · value add: the
   kept Figure 6.16 shows the finished circulations; here the air is seen
   being turned on its way in, a high can be set in place of the low (the
   book's panel d), and the latitude can be taken across the equator, where
   the spiral unwinds to the straight inflow of panel (b) and winds up the
   other way · arrows: kinematic (the wind), symbolic (the Coriolis force) ·
   moving, one run in or out, scrubber · slider latitude (70° S to 70° N,
   default 30° N, detents at 30° S, the equator and 30° N) and a choice,
   pressure at the center (low, high) · headline "At 30° N the air heading
   for the low is turned to the right, so it winds in counterclockwise." ·
   no graph · 2D: a globe from the side marks the latitude, and the weather
   system is seen from above with north at the top. Readout: the rate at
   which the ground at that latitude turns about the vertical,
   $\kw\sin(\text{latitude})$ with Earth's $\kw = 7.27\times10^{-5}$ rad/s,
   and in the note the hours one such turn takes, which is the
   merry-go-round the text's analogy asks the reader to picture.
   The first build drew logarithmic spirals whose sweep was set by a made-up
   rule and read out "0.8 times round the low"; this one takes the track
   from a balance of three forces on the air: the pressure push straight in
   or out, a friction $k\mathbf v$ with $k = 5\times10^{-5}$ s⁻¹, and the
   Coriolis force $f = 2\kw\sin(\text{latitude})$ per unit speed, square to
   the motion. In balance the wind crosses every circle about the center at
   the angle whose tangent is $f/k$, an equiangular spiral, about 55° from
   straight-in at 30° and none at the equator. The friction constant is an
   assumption, chosen so that mid-latitude winds cross the isobars at the
   20° to 30° observed; the figure states no number that depends on it.
   must hold: (1) north of the equator the low winds in counterclockwise and
   the high winds out clockwise, and both reverse south of it; (2) at the
   equator the wind lies on the dashed straight paths; (3) every Coriolis
   arrow is square to the wind, to its right in the north and to its left in
   the south, and vanishes at the equator; (4) the readout is
   3.64 × 10⁻⁵ rad/s and 48 h at 30°.

The photographic Figure 6.16 is kept, and Figure 6.14 is the book's own
drawing again. No figure of this section serves an exercise.

Extra simulations (rule 15), considered:

- **The winds round a low or a high** (`sim-cyclone`): **built**, above.
- A ball thrown between two children on the merry-go-round. Left: it
  repeats what the ball slid outward already shows.
- Foucault's pendulum. Left: the book does not mention it.
- The jet on the runway. Left: the same idea as the car turning, in one
  dimension.
- The size of a weather system against the time Earth takes to turn, the
  first build's slider. Left out of the rebuilt Sim: an honest version needs
  the air's inertia, and a trial of that model gave looping tracks at middle
  sizes that would need more explaining than the book's one sentence on
  scale.

## Exercises

- No Check Your Understanding box and no problem set: the section's only
  exercises are its six conceptual questions, and the book keys none of
  them, so every kept item is an open answer with an AI-marked suggested
  approach (rule 13).
- 4 conceptual questions kept, `cq1` to `cq4`, in the book's order among
  the items that stay: `cq1` (fs-id2405118, the draining sink, Understand,
  citing `weather`), `cq2` (fs-id2453606, the washing machine's spin
  cycle, Understand, citing `centrifugal`), `cq3` (fs-id1420070, the
  barrel ride whose floor drops away, Analyze, citing `centrifugal`) and
  `cq4` (fs-id3121794, why the Sun's frame is not exactly inertial,
  Understand, citing `frames`).
- `cq4` is set inline after `frames`, where the reader has just met the
  inertial and the non-inertial frame and the question is a two-line
  check on the difference; the other three go to the Exercises document.
- 2 conceptual questions left out: `fs-id3180041` (action at a distance)
  and `fs-id3042736` (Anna and Tom on whether a satellite in orbit is in
  free fall) are word for word 6.5's `fs-id959677` and `fs-id3122954`.
  Gravity is introduced in 6.5, so under rule 12 the pair is kept there
  and left out here, and both sections' `exercise_notes` say so.
- Nothing is taken from another section. 6.3's conceptual question
  `fs-id3035023`, on why you feel thrown away from the centre as a car
  goes round a curve, turns on the fictitious force this section
  introduces, but 6.3 introduces the centripetal force it is answered
  with and the chapter config places it there; it is named below for the
  chapter pass to move if it would rather.
- No generated questions: every one of the four nodes is tested. `cq2`
  and `cq3` test `centrifugal-force` and `fictitious-force`, `cq1` tests
  `coriolis-force`, and `cq4` tests `non-inertial-frame`.
- Weights: `cq1` gives `coriolis-force` its full value and
  `non-inertial-frame` weight 1, since the question turns on the
  direction of the deflection and only names the frame; `cq2` gives
  `centrifugal-force` and `fictitious-force` their full value and
  Chapter 4's `inertia` weight 1; `cq3` gives `fictitious-force` and
  `centrifugal-force` their full value and `centripetal-force` weight 2,
  since the real forces the question asks for are 6.3's; `cq4` gives
  `non-inertial-frame` its full value and `inertial-frame` weight 1.

## Views

- Formulas: none. The section states no equation, and `chapter.json`
  carries none for it. The two equations the sims read out,
  $\kac = \kr\kw^2$ and $\kt = \kr/\kv$, are 6.2's and 6.1's and are
  stated there.
- Definitions: the one variable of the section, $\kw$; the four glossary
  terms.
- Concept map: the four nodes above with their edges into 4.2, 4.5, 6.1
  and 6.3.

## Colour

The page binds angular rate, position, velocity, force, acceleration and
time. The angular velocity of the merry-go-round is on a slider in
Figures 6.13 and 6.15 and Earth's is in the readout of the Sim; the radius
of the bend and the riders' distance from the center are positions on
sliders; the car's speed and the ball's speed are velocities on sliders,
and the wind is drawn in the velocity hue; every force drawn, real or
fictitious, is in the force hue, since a fictitious force is a force in the
accounting of the frame that invents it; Figures 6.12 and 6.13 read out an
acceleration against $\kg$, and Figure 6.15 a time. The latitude, the
labels A and B and the angle the boards have turned through stay in ink.

## Wanted at chapter level

- variables `ω` → 6.4-centrifugal
- No equation row belongs to this section, so no equation anchor is
  wanted.
- 6.3's conceptual question `fs-id3035023` ("If centripetal force is
  directed toward the center, why do you feel that you are 'thrown' away
  from the center as a car goes around a curve?") is answered with this
  section's `fictitious-force` and `centrifugal-force`. It is left with
  6.3, which the chapter config places it in and which introduces the
  centripetal force the answer starts from; the chapter pass may move it
  here with `source_section: "6.3"` instead.
- The chapter introduction defines **uniform circular motion** and no
  section's glossary carries it, as `exploration.md` notes. Nothing in
  this section can fix that, since a glossary row names a section.

### Decided in the chapter pass

- The `ω` anchor is written on the variable row in `chapter.json`.
- 6.3's conceptual question `fs-id3035023` stays with 6.3, as this plan and
  6.3's notes both prefer. What it tests is the centripetal force and inertia,
  which 6.3 introduces; the centrifugal force gives a second way of saying it
  but is not needed to answer it.
- The glossary row for **uniform circular motion** is written under 6.1, where
  the term is stated and the concept introduced, so the definitions view
  carries it for the chapter.
