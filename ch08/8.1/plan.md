# Plan: 8.1 Linear Momentum and Force (m42156)

Source: `source.md` (converted from CNXML). Status: built 2026-09-11
without a review stop, on Chen's instruction to finish the book in one
job.

The section that names momentum and restates Newton's second law in terms
of it. Two results, one idea and one skill; no figure of any kind in the
book, two boxed notes and one Making Connections box, two worked examples,
two AP items (one keyed), four conceptual questions and six problems, three
of them keyed. Nothing is dropped but the three unkeyed problems. One page
(rule 11).

## Sub-concepts (page headers)

The book prints two headers of its own, Linear Momentum and Momentum and
Newton's Second Law, and runs each of its two examples straight on from the
paragraph before it. Five blocks, one idea to a block:

1. `momentum` **Linear momentum** (book: the scientific definition agreeing
   with the intuitive one, $\kp = m\mathbf{v}$, the proportionality to mass
   and to velocity, momentum as a vector in the direction of the velocity,
   the SI unit, and the boxed note Linear Momentum). The variables $\kp$,
   $m$ and $\kv$ and the equation `eq-momentum` anchor here.
2. `calculating` **Calculating a momentum** (book: Example 8.1, the football
   player and the football, with the magnitude form of the definition and
   the ratio of the two momenta). The example is `ex-football`;
   $\kpplayer$, $\kpball$ and `eq-momentum-mag` anchor here.
3. `second-law` **Momentum and Newton's second law** (book: momentum as the
   quantity of motion, Newton's own statement of the second law,
   $\kFnet = \kdp/\kdt$, the boxed note Newton's Second Law of Motion in
   Terms of Momentum, and the Making Connections box on force and
   momentum). $\kFnet$, $\kdp$, $\kdt$ and `eq-newton2-momentum` anchor
   here.
4. `constant-mass` **Constant mass and the familiar second law** (book: the
   derivation of $\kFnet = m\ka$ in three steps, the italic condition, and
   the paragraph on systems whose mass changes). $\kdv$, $\ka$ and the four
   equations of the derivation anchor here.
5. `tennis` **Finding a force from a change in momentum** (book: Example
   8.2, the serve of Venus Williams). The example is `ex-tennis`; $\kvi$
   and $\kvf$ and `eq-delta-p-velocities` anchor here.

The book's vector $\mathbf{v}$ in the definition is set bold in ink, as
Chapter 3 set $\mathbf{s}$; the magnitudes take the `\k` macros. Masses
stay in ink (rule 7). Learning objectives, the section summary and the two
glossary terms come out of the running text into the views.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| linear-momentum | idea, eq-momentum | momentum | the boxed definition; the glossary; problems 1, 3 and 5 |
| calculate-momentum | skill | calculating | Example 8.1; problems 1, 3 and 5 |
| newtons-second-law-momentum | result, eq-newton2-momentum | second-law | the boxed statement; the glossary; Example 8.2; AP items 1 and 2; problem 5 |
| constant-mass-second-law | result, eq-newton2-const-mass | constant-mass | the three-step derivation and its italic condition; the discussion of Example 8.2 |

The section leans on `mass` (4.2), `instantaneous-velocity` (2.3), `vector`
(2.2), `derived-units` (1.2), `newtons-second-law` and `net-external-force`
(4.3) and `average-acceleration` (2.4), all of which the coverage rows mark
as used where the text uses them. The two conceptual questions that set
momentum against kinetic energy also reach for `kinetic-energy` (7.2) and
`work` (7.1), which the exercises tag.

## Figures

id · replaces or Sim · concepts · what moves or still · sliders · headline ·
graph · 3D

1. `sim-momentum` · **Sim**, no number: the book draws nothing here ·
   linear-momentum, calculate-momentum, newtons-second-law-momentum · value
   add: what a momentum is worth. The player and the football of Example 8.1
   meet the same steady opposing force at one line; the force takes momentum
   from each at the same rate, so the football (1/85.9 of the player's
   momentum) is at rest almost at once and the player runs on · arrows:
   kinematic, a velocity arrow over each body and the force meeting its
   front, one scale for both lanes · **moves**: one stop of the player per
   loop, with the scrubber · the force $\kFnet$ (100 to 500 N, default 100,
   force), the player's mass (60 to 130 kg, default 110, ink), the player's
   speed (2.00 to 8.00 m/s, default 8.00, velocity); the football stays the
   book's 0.410 kg at 25.0 m/s · headline at rest: "The player has 85.9
   times the momentum of the football and takes 85.9 times as long to
   stop." · graph below: the momentum each still has against time, two
   lines of one slope · 2D. It stands at the end of `second-law`, after the
   box "Force acting over time can change momentum", since it uses the law.
   works: read off the image · there is no book image. From Example 8.1:
   110 kg at 8.00 m/s is 880 kg·m/s; 0.410 kg at 25.0 m/s is 10.3 kg·m/s;
   the ratio without rounding is 85.9. must hold: the two force arrows are
   the same length and point against the motion; the football's velocity
   arrow is 25/8 of the player's at the start; at 100 N the football stops
   after 0.103 s and 1.28 m, the player after 8.80 s and 35.2 m; the two
   lines of the graph are parallel; nothing leaves the ground (longest stop
   41.6 m of 44) or the graph (1040 kg·m/s of 1200, 10.4 s of 12).
   Re-examination, 2026-11-30: the earlier figure ran the two across thirty
   meters over a velocity bar and a momentum bar each; the football's
   momentum bar was a dot, the run showed only the speeds, and the equal-
   momenta catch on the sliders lay outside their ranges. Rebuilt.
2. `sim-force` · **Sim**, no number · newtons-second-law-momentum ·
   value add: the force as the slope of momentum against time, on Example
   8.2's numbers, with the example's own line left dashed on the graph once
   a slider moves, so a longer contact is seen to need a smaller force ·
   arrows: kinematic, the ball's velocity above it and the steady force on
   it, to scale · **moves**: one contact per loop, with the scrubber · the
   contact time $\kdt$ (2.0 to 8.0 ms, default 5.0, time) and the speed
   just after impact $\kvf$ (20 to 80 m/s, default 58, velocity), each
   catching on the example's value; the ball's mass stays 0.057 kg ·
   "Giving the ball 3.31 kg·m/s in 5.0 ms takes a steady 661 N." · graph
   below: p against t with the slope triangle · 2D.
   works: parts · the strings (edge on, cropped) behind the ball, the ball,
   a dashed line and an outline where the two met. flow: the strings carry
   the ball to the right while they touch. must hold: the scene is one
   scale, 2800 units to the meter (the ball 6.7 cm across), so the ball is
   carried ½ × 58 m/s × 5.0 ms = 14.5 cm in the example and farther in a
   longer contact; the force arrow keeps its length through a contact and
   shortens as the contact lengthens; the line ends at (Δt, Δp); 3.31
   kg·m/s and 661 N at the defaults. read off the image: no book image;
   Example 8.2 gives 0.057 kg, 58 m/s, 5.0 ms, 3.306 kg·m/s, 661 N.
   Re-examination, 2026-11-30: the scene was a small racquet and ball with
   no force drawn, stretched to the same width at every contact time, over
   a graph whose line reached under half its height. Rebuilt; the mass
   slider and the $m\ka$ line of the readout went, as nothing drawn showed
   them.

The section has no book figure of any kind, so nothing is replaced and
nothing is folded, and there is no photograph to keep or drop. No exercise
of the section refers to a figure, so no figure is copied over to serve
one.

Extra simulations (rule 15), considered and left:

- A ladder of momenta in powers of ten, from the football to the elephant,
  the garbage truck, the ship and the Earth in its orbit, which the
  problems work out one by one. It would show how wide the range is, but
  1.3 already built the ladder of powers of ten and this one would only
  place numbers on it that the reader has just calculated. Left.
- The same change in momentum delivered over a long contact and a short
  one, side by side, for the conceptual question on how a small force can
  impart the same momentum as a large one. The contact-time slider of
  `sim-force` already answers it, and the straight line whose slope falls
  as the interval widens is the whole of the argument. Left.
- A cart losing mass under a steady push, to show why the momentum form
  holds where $\kFnet = m\ka$ does not. The text points at rockets but
  gives no equation for a changing mass until 8.7, so anything drawn here
  would be invented rather than the book's. Left.

Two built, three left.

## Exercises

- No Check Your Understanding box in the section, and none anywhere in the
  chapter. One conceptual question is set inline: `cq4`, "How can a small
  force impart the same momentum to an object as a large force?", is the
  Understand check on exactly what the `tennis` block and `sim-force`
  show, so rule 12 places it there rather than at the end. The other three
  go to the Exercises document.
- 2 AP items, both the section's own. `ap1` (fs-id1022532, the boy throwing
  a snowball on frictionless ice) is keyed with (b) and is kept as the
  choice item the book prints, Understand. `ap2` (fs-id1049937, the
  baseball reversed by the bat in 20 ms) has no key and is kept as an open
  item with an AI-marked suggested approach that lays out the method and
  computes nothing, Apply.
- 4 conceptual questions, `cq1` to `cq4`, none keyed anywhere in the
  chapter, all kept as open items with AI-marked suggested approaches.
  `cq1` and `cq2` set momentum against kinetic energy and are tagged with
  Chapter 7's `kinetic-energy` beside `linear-momentum`, as the chapter
  config decided; `cq3`, the football coach's advice, is tagged with
  `work` as well.
- 3 problems keyed and kept: `p1` (the charging elephant, the tranquilizer
  dart and the running hunter, multi), `p3` (the airplane matching the
  ship's momentum, multi with the discussion of the recoil in the
  solution), `p5` (the runaway train car brought to rest by 1500 N,
  number).
- 3 problems left out, having no answer in the book's key: 2
  (fs-id1493437, the large ship), 4 (fs-id1493804, the garbage truck) and 6
  (fs-id1542640, the linear momentum of the Earth).
- Nothing is taken from another section and nothing is held for a later
  one. 8.5's problem `fs-id1664993` asks the reader to take the mass and
  the speed of the football player and the football from this section and
  work the catch as an inelastic collision; it needs 8.5's idea and stays
  there.
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights: `cq1` and `cq2` give `kinetic-energy` its full value and
  `linear-momentum` weight 2, since the comparison turns on the square in
  the kinetic energy; `cq3` gives `work` and `kinetic-energy` weight 2
  beside the full value for `newtons-second-law-momentum`; `p5` gives
  `calculate-momentum` weight 2, since the momentum is only the first step
  and the second law does the rest.

## Views

- Formulas: the seven equations of the section already in `chapter.json`,
  the definition, the momentum form of the second law and the constant-mass
  form important and the four steps of the derivation not.
- Definitions: the twelve variables of the section; the two glossary terms,
  linear momentum and the second law of motion.
- Concept map: the four nodes above with their edges into 1.2, 2.2, 2.3,
  2.4, 4.2 and 4.3.

## Colour

The page binds momentum, velocity, force, time and acceleration. Both
figures draw momentum, velocity, force and time and carry a mass in ink or
on a mass slider; neither draws acceleration. The player, the football, the
racquet and the tennis ball wear their referent colours, and the lines of
`sim-momentum`'s graph are the two bodies'.

## Wanted at chapter level

- variables `p` → 8.1-momentum
- variables `m` → 8.1-momentum
- variables `v` → 8.1-momentum
- variables `p_player` → 8.1-calculating
- variables `p_ball` → 8.1-calculating
- variables `F_net` → 8.1-second-law
- variables `Δp` → 8.1-second-law
- variables `Δt` → 8.1-second-law
- variables `Δv` → 8.1-constant-mass
- variables `a` → 8.1-constant-mass
- variables `v_i` → 8.1-tennis
- variables `vf` → 8.1-tennis
- equations `eq-momentum` → 8.1-momentum
- equations `eq-momentum-mag` → 8.1-calculating
- equations `eq-newton2-momentum` → 8.1-second-law
- equations `eq-delta-p` → 8.1-constant-mass
- equations `eq-delta-p-const-mass` → 8.1-constant-mass
- equations `eq-newton2-const-mass` → 8.1-constant-mass
- equations `eq-delta-p-velocities` → 8.1-tennis

Decided in the chapter pass (2026-09-12). The twelve variable anchors and the
seven equation anchors above are written into `chapter.json` as asked; every
one of them names a span or an example of this section's own `text.html`.

This section moved the book's "Professional Application" out of `cq3`'s prompt
and into the exercise's `tag`, and the chapter pass has made that the chapter's
convention, since it is what 16.1 and 16.3 already do with "Engineering
Application" and what the `tag` field is described for. The other six sections
wrote the label three different ways—in bold at the head of the prompt, in
italics, and as "Professional Application:" in plain text—and all twenty-one
items of the chapter that carry the label in the book now carry it as a `tag`
with the label gone from the prompt.

Figure pass, 2026-09-15 (Claude Fable 5.1). `sim-momentum`: the player is now a filled `F.silhouette` in the run pose, standing still at the line and at the far end, and the lane titles sit clear of the head. `sim-force`: the Δp and Δt labels sit on the side of the dashed line away from the rising line through `F.label`, swapping to the left only when the line stands near the right-hand edge, and the sentence naming the slope moved under the graph, where no state of the line can cross it.

## Derivations

- $F_\text{net} = ma$ from the momentum form of the second law (printed block, "We can derive this form as follows") · score 1 · built as drv-second-law-constant-mass: two nodes, $\Delta p = m\Delta v$ for a constant mass and then the second law; replaces the block's five displayed lines
