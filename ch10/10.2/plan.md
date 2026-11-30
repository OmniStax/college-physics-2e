# Plan: 10.2 Kinematics of Rotational Motion (m42178)

Source: `source.md` (converted from CNXML). Status: built 2026-09-14 without a
review stop, as `ch10/config.md` records; the plan is left for review.

The section that carries the kinematic equations of Chapter 2 into rotation.
Two diagrams (the fishing reel, 10.7, and the fly on the microwave plate,
10.8), one photograph inside a problem (the yo-yo, 10.9), one book table
(Table 10.2), two boxed notes (Making Connections and the numbered
Problem-Solving Strategy), four worked examples (10.3 to 10.6), one Check Your
Understanding box, no conceptual questions, no AP items and five problems,
three of them keyed. One page (rule 11).

## Sub-concepts (page headers)

The book prints no header of its own; every header below is the agent's.

1. `rotational-kinematics` **Rotational kinematics and its analogy with
   straight-line motion** (book: the intuition about the motorcycle wheel, the
   definition of the kinematics of rotational motion, the derivation of
   $\kw = \kwo + \kalpha\kt$ from $\kv = \kvo + \ka\kt$ with $\kv = \kr\kw$
   and $\ka = \kr\kalpha$, the Making Connections box).
2. `four-equations` **The four rotational kinematic equations** (book: Table
   10.2 and the definition of $\kwb$ and $\kvb$; the sentence that the table
   solves any problem with constant $\kalpha$ and $\ka$).
3. `strategy` **Problem-solving strategy for rotational kinematics** (book:
   the six numbered steps, kept as the book's numbered list).
4. `ex-reel` **Example 10.3 · Calculating the Acceleration of a Fishing
   Reel**, with Figure 10.7 after it where the book prints it.
5. `ex-brake` **Example 10.4 · Calculating the Duration When the Fishing Reel
   Slows Down and Stops**.
6. `ex-train` **Example 10.5 · Calculating the Slow Acceleration of Trains and
   Their Wheels**, where $\theta = \kx/\kr$ is stated as an equation of its
   own.
7. `microwave` **Translational motion for something spinning in place**
   (book: the paragraph on the fly, Figure 10.8, Example 10.6).

Cross references: "One-Dimensional Kinematics" is Chapter 2 and is linked as
plain text naming the chapter, as the chapter config allows; the two in-section
references to the examples and the table are plain "Example 10.3", "Example
10.4" and "Table 10.2". The book's $\text{at}$ and $\text{ax}$ set as one
`\text` are written $\ka\kt$ and $\ka\kx$; $a = a_{\text{t}}$ once, in ink
macros $\ka = \kat$.

Learning objectives, section summary and glossary come out of the running text
into the views. The one Check Your Understanding box is set inline after
`microwave`, where the book prints it, citing `rotational-kinematics`.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| rotational-kinematic-equations | result, eq-omega-from-alpha-t | rotational-kinematics | the derivation; Table 10.2; Examples 10.3 to 10.5; CYU; problems 1, 3, 5 |
| average-angular-velocity | result, eq-average-angular-velocity | four-equations | the definition after Table 10.2; Example 10.6 |
| linear-from-angular | result, eq-distance-from-angle | ex-train | Examples 10.3(b), (d), 10.5, 10.6; problems 3, 5 |
| rotational-kinematics-strategy | skill | strategy | the six steps; every example |

The section leans on `angular-acceleration`, `tangential-angular-acceleration`
and `rotational-translational-analogy` (10.1), `linear-angular-velocity`,
`rotation-angle` and `radian` (6.1), and `v-from-at`, `x-from-vbar`,
`vbar-midpoint`, `x-quadratic`, `v-squared`, `choose-equation` and
`physical-solution` (2.5), and `distance-traveled` and `displacement` (2.1).

## Figures

id · replaces · concepts · value add · motion · sliders · headline · graph · depth

- `sim-reel` · Figure 10.7 · rotational-kinematic-equations, linear-from-angular · variation by slider and flow by animation: the reel turns while the line leaves it, and two graphs side by side set the reel's $\kw$ against the line's $\kv$, the second the first scaled by $\kr$, with the areas $\ktheta$ and $\kx$ filling together; the still names the two families of quantities and cannot show one following the other · arrows: kinematic, the sense of rotation on the reel and the line's velocity along the line · moving, the reel spinning up (or braking to a stop) over the set time, a finite cycle with the scrubber · $\kalpha$ (angular-acceleration, −300 to 150 rad/s², detents at −300, 0 and 110), $\kwo$ (angular-rate, 0 to 220 rad/s, detents at 0 and 220), $\kt$ (time, 0.5 to 3.0 s), $\kr$ (position, 2.5 to 6.0 cm) · "After 2.00 s the reel has turned 35.0 rev and let out 9.90 m of line, which leaves at 9.90 m/s." · two graphs below, $\kw$ against $\kt$ (0 to 500 rad/s) and $\kv$ against $\kt$ (0 to 30 m/s, the same height at $\kr$ = 6 cm), both 0 to 3 s, areas shaded as $\ktheta$ and $\kx$; values beyond pinned · 2D
  works: parts (the reel seen along its axle: two side plates, the spool of wound line at radius $\kr$, a crank knob that marks the turning; the line leaves the spool at a tangent and runs straight along a scale of metres, its end marked) · flow (the reel turns counterclockwise as the book's arrow shows, so the line leaves the bottom of the spool toward the right; marks a metre apart ride along the line; the end of the line moves along the scale by $\kx = \kr\ktheta$) · must hold (opens on Example 10.3: 220 rad/s, 220 rad = 35.0 rev, 9.90 m, 9.90 m/s at 2.00 s; with $\kwo$ = 220 rad/s and $\kalpha$ = −300 rad/s² the reel stops at 0.733 s and stays stopped, Example 10.4; the area under each graph equals the number written in it; the $\kv$ graph is the $\kw$ graph scaled by $\kr$, the same height at 6 cm; the line is tangent to the spool at every $\kr$; the reel's turning reads as counterclockwise at every speed, no wagon-wheel spokes; a length beyond the scale is pinned at its end with its value) · read off the image ($r$ = 4.5 cm drawn from the axle to the spool's rim; "Rotational quantities θ, ω, α" on the reel and "Linear or translational quantities x, v, a" on the line, kept as the two columns of the pairing; "Direction of rotation" counterclockwise; "Reel", "Fishing line"; the alt text agrees with the image)
- `sim-fly` · Figure 10.8 · linear-from-angular, average-angular-velocity · flow by animation and variation by slider: the fly rides the rim while its distance travelled climbs by $2\pi\kr$ a turn and its displacement returns to zero at the end of every turn, the contrast the example's discussion makes in words · arrows: kinematic, the sense of the plate's rotation · moving, the plate turning at $\kwb$ for the cooking time, a finite cycle with the scrubber · $\kr$ (position, 0.08 to 0.20 m), $\kwb$ (angular-rate, 1.0 to 8.0 rpm), $\kt$ (time, 0.5 to 2.5 min) · "After 2.0 min the fly has gone round 12.0 times and travelled 11 m, and is back where it started." · two graphs beside the round scene on one time axis (0 to 2.5 min): distance travelled (0 to 16 m) with a dot at the end of each revolution, and displacement (0 to 0.4 m); values beyond pinned · 2D. The fly and the lunch move, so hover names carry them
  works: parts (the turntable seen from above: the plate, the wedge of pie on it, the fly on the plate's edge; a fixed mark where the fly started) · flow (plate, pie and fly turn together counterclockwise, as the book's arrow shows; the rim behind the fly is traced; a dashed chord runs from the start mark to the fly) · must hold (opens on Example 10.6: 0.15 m, 6.0 rpm, 2.0 min give 12 rev = 75.4 rad and 11 m; the displacement is $2\kr|\sin(\ktheta/2)|$, zero at every whole revolution and $2\kr$ half way; each revolution dot on the distance graph stands above a zero of the displacement graph; values are written to the book's two significant figures, 11 m and not 11.3 m; the fly stays on the rim at every $\kr$) · read off the image (a wedge of pie on a plate on the turntable, the fly on the plate's outer edge, "Direction of rotation" with a counterclockwise arrow labelled ω; the image prints no numbers, they come from Example 10.6; the oven around the plate is left out)
- Figure 10.9, the yo-yo (photograph): kept on the card of the yo-yo problem `p5`, the exercise it illustrates, with the book's caption and credit; the CNXML prints it inside the preceding problem on the car's tires, but it shows the yo-yo of problem 5.
- Table 10.2 Rotational Kinematic Equations: a `div.book-table` in `four-equations`, no figure.

Examples 10.4, 10.5 and 10.6 get no figure of their own: the braking reel is one
state of `sim-reel` (set $\kwo$ to 220 rad/s and $\kalpha$ to −300 rad/s²), the
train adds no quantity the reel does not show, and the fly's example is
`sim-fly`.

No extra simulations are proposed: a figure for Table 10.2 would repeat the
reel's graph, and the train's wheel would repeat the reel.

Figure pass, 2026-09-15 (Claude Fable 5.1). Both figures were screenshot in both themes at every slider extreme and three points of the cycle; the reel, its paid-out line and the fly on its plate read without their labels, nothing clips or collides, and they are left as built.

Figure re-examination, 2026-11-30 (Claude Fable 5.2). Both figures were rebuilt. The reel was a small disc with four spokes that seemed to stand still at speed, a list of five readings in small type beside it and one graph; it is now a reel seen along its axle with the line leaving it along a scale, and the two graphs that show $\kv$ following $\kw$. The fly's graph was a straight line that added nothing to $\kx = \kr\ktheta$; it is now the distance against the displacement. Slider ranges were narrowed so the book's case sits well inside the fixed axes.

## Exercises

- Inline: `cyu1` (fs-id3076176, Understand, after `microwave`, keyed, open).
- Problems at the end, keyed: `p1` (the gyroscope spun up by a string, multi:
  80 rad/s² and 1.0 rev), `p3` (the gyroscope slowing, multi: 45.7 s and 116
  rev), `p5` (the yo-yo, multi: 600 rad/s², 450 rad/s, 21.0 m/s²; the book's
  key prints the units of (b) and (c) with a stray superscript and the card
  writes rad/s and m/s²).
- Problems left out, unkeyed: `fs-id1815900` (the dust on the CD) and
  `fs-id3055432` (the car's tires in a quick stop).
- No conceptual questions and no AP items in this module; nothing held for a
  later page and nothing taken from another.
- Weights: `p5` gives `rotational-kinematic-equations` full value and
  `linear-from-angular` weight 2, since its parts (a) and (c) are the
  $\ka = \kr\kalpha$ of 10.1 rather than $\kx = \kr\theta$;
  `tangential-angular-acceleration` (10.1) is tagged at weight 2 as well.

## Views

- Formulas: the six equations of the section already in `chapter.json`.
- Definitions: the twelve variables of the section; the one glossary term.
- Concept map: the four nodes above with their edges into 2.1, 2.5, 6.1 and 10.1.

## Colour

The page binds angular-rate ($\kw$, $\kwo$, $\kwb$ on sliders, the graph line
and the readouts), angular-acceleration ($\kalpha$ on a slider and in the
readout), position ($\kr$ on both sliders, the paid-out line and the distance
travelled), velocity and acceleration ($\kv = \kr\kw$ and $\ka = \kr\kalpha$
for the line leaving the reel, in the reel's second readout line) and time
($\kt$ on both sliders and both graph axes). Mass, angle, revolutions and rpm
stay in ink.

## Wanted at chapter level

- variables `10.2/θ` → 10.2-rotational-kinematics
- variables `10.2/ω_0` → 10.2-rotational-kinematics
- variables `10.2/ω` → 10.2-rotational-kinematics
- variables `10.2/α` → 10.2-rotational-kinematics
- variables `10.2/t` → 10.2-rotational-kinematics
- variables `10.2/v0` → 10.2-rotational-kinematics
- variables `10.2/v` → 10.2-rotational-kinematics
- variables `10.2/a` → 10.2-rotational-kinematics
- variables `10.2/r_curv` → 10.2-rotational-kinematics
- variables `10.2/ω̄` → 10.2-four-equations
- variables `10.2/v̄` → 10.2-four-equations
- variables `10.2/x` → 10.2-ex-train
- equations `eq-omega-from-alpha-t` → 10.2-rotational-kinematics
- equations `eq-theta-from-average` → 10.2-four-equations
- equations `eq-theta-quadratic` → 10.2-four-equations
- equations `eq-omega-squared` → 10.2-four-equations
- equations `eq-average-angular-velocity` → 10.2-four-equations
- equations `eq-distance-from-angle` → 10.2-ex-train

Decided in the chapter pass (2026-09-14): every anchor above is written on
its row. Nothing else was wanted.

## Derivations

- $\omega = \omega_0 + \alpha t$ from $v = v_0 + at$ (printed block) · score 3 · built as drv-angular-velocity-time: one node, the two substitutions printed as one line split into two moves; replaces the three displayed lines, the note on $a = a_\text{t}$ stays before it
- The other three rotational kinematic equations of Table 10.2 ("we can derive", nothing printed) · score 6 as one passage (the three translational equations, $x = r\theta$, $v = r\omega$ and $a = r\alpha$ imported; six hidden moves) · built as drv-rotational-kinematic-equations: four nodes, $\bar{v} = r\bar{\omega}$ first and then one node per equation; the scan counted each equation alone (two moves, under the bar), but the book claims the three as one derivation and the ruling folds a family printed together; the table stays and the derivation stands after the definitions of $\bar{\omega}$ and $\bar{v}$
