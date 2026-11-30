# Plan: 8.6 Collisions of Point Masses in Two Dimensions (m42165)

Source: `source.md` (converted from CNXML). Status: built 2026-09-11
without a review stop, on Chen's instruction to finish the book in one
job.

The section that carries the conservation of momentum into the plane. Two
sketch figures (8.10 and 8.11), no photograph, two boxed equations and one
Making Connections box, one worked example, two AP items, one conceptual
question with a figure of its own, and eight problems, four of them keyed.
One page (rule 11).

## Sub-concepts (page headers)

The book prints one header of its own, "Elastic Collisions of Two Objects
with Equal Mass"; the rest of the section is a run of argument. Page
structure, one block per idea:

1. `two-dimensional` **Collisions in two dimensions, and point masses**
   (book: the three opening paragraphs — resolving the motion into
   components along perpendicular axes, the restriction to point masses,
   the choice of a coordinate system with an axis along the incoming
   velocity, and Figure 8.10). The symbols $\kpx$ and $\kpy$ anchor here.
2. `x-axis` **Conservation of momentum along the x-axis** (book: the
   component equation, the same equation in masses and velocities, the
   simplification when particle 2 is at rest, the components $v\cos\theta$,
   and the boxed result). $m_1$, $m_2$, $\kvone$, $\kvoneprime$,
   $\kvtwoprime$, $\theta_1$, $\theta_2$, $\kponex$ and $\kptwox$ anchor
   here, with the two $x$-axis equations.
3. `y-axis` **Conservation of momentum along the y-axis** (book: the
   component equation, the same in masses and velocities, both initial
   $y$-velocities zero, the components $v\sin\theta$, and the boxed
   result). $\kponey$ and $\kptwoy$ anchor here, with the two $y$-axis
   equations.
4. `unseen` **Finding the velocity of an object you cannot see** (book:
   the paragraph on two equations and two unknowns, Example 8.7 with
   Figure 8.11 after it, where the book places it). The scattering-angle
   equation anchors here.
5. `equal-masses` **Elastic collisions of two objects with equal mass**
   (book's own header: the internal kinetic energy of two equal masses
   before and after, and the identity the two conservation equations
   give). The two kinetic-energy equations anchor here.
6. `separation` **Why the balls separate at ninety degrees** (book: the
   term that must vanish, the three ways it can, and what pool players
   see; the Connections to Nuclear and Particle Physics box). The
   vanishing term and the separation angle anchor here.

Cross references to Medical Applications of Nuclear Physics and Particle
Physics stay plain text, as the chapter's config decided, and so does the
reference in problem 6 to the perfectly inelastic equation of 8.5, which
the book writes as a module link and which is kept as the book's own
wording. Degree signs are written `^\circ`.

Learning objectives, the section summary and the one glossary term
(point masses) come out of the running text into the views. All seven
exercises go to the Exercises document; the section has no Check Your
Understanding box, and neither the conceptual question nor the two AP
items is a short Remember or Understand check that belongs beside a
passage, so nothing is inline.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| two-dimensional-collision | idea | two-dimensional | the opening paragraphs; Figure 8.10; the section summary; every problem |
| point-mass | idea | two-dimensional | the second paragraph and the glossary; CQ 1 |
| momentum-conservation-x | result, eq-momentum-x | x-axis | the boxed equation; Example 8.7; problems 3 and 5 |
| momentum-conservation-y | result, eq-momentum-y | y-axis | the boxed equation; Example 8.7; problems 1, 5 and 7 |
| scattering-to-find-unseen-object | skill | unseen | Example 8.7; problem 5 (Rutherford) |
| equal-mass-elastic-2d | result, eq-equal-mass-identity | equal-masses | the identity the section derives; problem 7 |
| ninety-degree-separation | result, eq-separation-angle | separation | the three ways the term vanishes; problem 1 |

The section leans on `conservation-of-momentum` and
`momentum-conserved-by-direction` (8.3), `elastic-collision` and
`internal-kinetic-energy` (8.4), `inelastic-collision` (8.5),
`vector-components` (3.1), `analytical-vector-addition`,
`components-from-magnitude-angle` and `magnitude-direction-from-components`
(3.3), `kinetic-energy` (7.2) and `center-of-mass` (6.5), all of which the
coverage rows mark as used where the text uses them.

## Figures

id · replaces or Sim · concepts · what moves or still, and why · sliders ·
headline · graph · 3D

Second pass, 2026-11-30 (claude-fable-5-2). The three figures were one scene drawn three times (an object slides in, two leave, the reader sets angles) with small discs, unnamed arrows and the lesson in a corner. Each now has one lesson of its own, and the three share one contact geometry: the object at rest sits at the origin, the incoming object travels parallel to $x$ and touches it where the line of centres points along $\theta_2$, since that is the only direction the push on a smooth object at rest can have.

1. `sim-scatter` · replaces Figure 8.10 · two-dimensional-collision, point-mass, momentum-conservation-x, momentum-conservation-y · value add: the book's sketch draws velocities only and never the components its two equations are about; here the two momenta after the collision are laid tail to head on the one before, so the reader sees the $x$ parts fill the incoming momentum end to end and the $y$ parts stand equal and opposite, at every pair of angles (variation) · arrows: kinematic (the objects travel) in the scene, symbolic in the triangle · **moves**: the scene runs the collision once per loop with the scrubber, each object leaving faded images behind it as the book's sketch does; the triangle is complete at all times, since it is a statement about before and after, and a slider does not restart the run · sliders: $\theta_1$ ($30^\circ$ to $70^\circ$, default $45.0^\circ$, angle), $\theta_2$ ($-60^\circ$ to $-10^\circ$, default $-48.5^\circ$, angle, with a dashed circle where the collision is elastic), $m_2$ (0.250 to 0.500 kg, default 0.400, mass), ranges inside which object 2 always leaves the contact faster than object 1 follows it, so the two drawn objects never pass through one another; $m_1 = 0.250$ kg and $v_1 = 2.00$ m/s are fixed at Example 8.7's, so the figure opens on the example ($v'_1 = 1.50$ m/s, $v'_2 = 0.886$ m/s). The old $v_1$ slider only scaled the picture and is gone; $m_2$ stays because it changes the speed of object 2 and leaves the triangle alone, which is the difference between momentum and velocity · headline: the two speeds, the only ones whose momenta add up to what came in; past the elastic mark it says how much kinetic energy the angles would need from somewhere · graph: none; the triangle beside the scene replaces the bar ledger · 2D. Labels: the moving objects carry velocity arrows without names (hover gives them, rule 26.7); the triangle is still and is labelled.
   works: parts: object 1 (filled) coming in from the left parallel to $x$; object 2 (open) at rest at the origin; after the collision object 1 leaving up and to the right at $\theta_1$ from its incoming line and object 2 down and to the right at $\theta_2$ from the $x$-axis; a velocity arrow on each moving object; an axes glyph. Beside it the momentum triangle: $p_1$ along $x$ as the base, ${p'}_1$ from its tail at $\theta_1$, ${p'}_2$ from the head of ${p'}_1$ to the head of $p_1$; under the base the two $x$-components end to end; at the side the two $y$-components as an up arrow and a down arrow of one length · flow: object 1 travels in, touches object 2, both travel out; distances are to one scale, so the faster object goes further · must hold: (1) on load ${p}_1 = 0.500$, ${p'}_1 = 0.375$, ${p'}_2 = 0.354$ kg·m/s, $x$ parts 0.265 + 0.235 = 0.500, $y$ parts +0.265 and −0.265, speeds 1.50 and 0.886 m/s; (2) the triangle closes at every setting and its sides are at the sliders' angles; (3) all three momenta on one scale, all velocities on one scale; (4) the line of centres at contact points along $\theta_2$; (5) the $m_2$ slider changes object 2's speed and size and not the triangle; (6) the elastic mark on $\theta_2$ is where the kinetic energy after equals 0.500 J ($-54.4^\circ$ on load), and past it the headline says the angles are out of reach; (7) no label covers an arrow at the slider extremes · read off the image: Before, ${\bf p}_1 = {\bf p}_\text{tot}$, ${\bf v}_2 = 0$, net ${\bf F} = 0$; After, ${\bf p'}_1 + {\bf p'}_2 = {\bf p}_\text{tot}$; $m_1$ purple coming in along a dashed line with faded images behind it, $m_2$ orange at the vertex; $m_1$ leaves above the dashed line at $\theta_1$ with ${\bf v'}_1$, $m_2$ below at $\theta_2$ with ${\bf v'}_2$; a small $x$, $y$ glyph at the top; the two "system of interest" loops are the book's bookkeeping and are not redrawn. The image carries no numbers.
   Was: a small scene on full axes, unnamed arrows, two bar ledgers and two lines of energy text in a corner; the caption promised components that were not drawn.
2. `sim-dark-room` · replaces Figure 8.11 · scattering-to-find-unseen-object, momentum-conservation-x, momentum-conservation-y · value add: the book's sketch prints ${v'}_2 = ?$ and $\theta_2 = ?$; here the answer is drawn inside the room and follows the measurements (variation), and the Discussion's energy audit, which the book leaves to a problem, stands beside it as two bars · arrows: kinematic · **moves**: one run per loop with the scrubber; the tracks and the answer are drawn at all times and a slider does not restart the run · sliders: ${v'}_1$ (0.50 to 2.00 m/s, default 1.50, velocity, dashed circle where the collision would be elastic), $\theta_1$ ($30^\circ$ to $80^\circ$, default $45.0^\circ$, angle), $m_2$ (0.200 to 0.800 kg, default 0.400, mass); $m_1 = 0.250$ kg and $v_1 = 2.00$ m/s fixed, as the example gives them (the old $v_1$ slider is gone: with the speed going in fixed, the two measurements at the door are what the reader changes) · headline: the unseen object's speed and direction, and how much kinetic energy went · graph beside: internal kinetic energy before and after, the after bar split by object, the loss bracketed · 2D. Readout: the example's two formulas with its numbers.
   works: parts: a square room, walls with a gap where object 1 goes in and one where it comes out; object 1 outside on the left, its track straight in along $x$, then out at $\theta_1$; inside, object 2 at rest (dashed outline: nobody sees it), its track from the origin at $\theta_2$ with ${v'}_2$ and $\theta_2$ named; the angle $\theta_2$ swept counterclockwise from $+x$ the long way round, as the example counts it · flow: object 1 slides in, strikes object 2 inside, leaves through the wall; object 2 moves off inside the room · must hold: (1) on load $\tan\theta_2 = -1.129$, $\theta_2 = 311.5^\circ$, ${v'}_2 = 0.886$ m/s; (2) kinetic energy 0.500 J before, 0.281 + 0.157 = 0.438 J after, 0.062 J lost; (3) object 2 leaves below the axis, to the right; (4) object 1's track outside the room is at the slider's $\theta_1$ and object 2's inside at the computed $\theta_2$; (5) the elastic mark on ${v'}_1$ is 1.65 m/s on load and the bars are level there; above it the after bar passes the before level and is flagged; (6) labels clear of tracks and walls at the extremes · read off the image: net ${\bf F} = 0$; Before ${\bf p}_1 = {\bf p}_\text{tot}$; After ${\bf p'}_1 + {\bf p'}_2 = {\bf p}_\text{tot}$; an $x$, $y$ glyph; a pale blue square room with teal walls broken by gaps in the left, top, right and bottom walls; $m_1$ outside the left gap with ${\bf v}_1$ pointing in; $m_2$ inside with "$m_2 = 0.400$ kg" and ${\bf v}_2 = 0$; $m_1$ again outside the top wall on a dashed line at $\theta_1 = 45^\circ$ with ${\bf v'}_1$; inside the room ${\bf v'}_2 = ?$ and $\theta_2 = ?$. The alt text omits the gaps in the walls.
   Object 2 is drawn no further than the wall it reaches: what it does there nobody outside can tell. A bar taller than the scale holds is drawn broken, with its true value beside it.
   Was: discs 8 px across, the name of the object at rest printed over the incoming one, a room with no way in, and the energy in a sentence.
3. `sim-billiards` · Sim, replacing nothing in the book · equal-mass-elastic-2d, ninety-degree-separation · value add: the section states the ninety-degree result and leaves the algebra to the reader; here the cue ball is aimed as a player aims it and the right angle survives every aim, and the reason is in view: with equal masses ${v'}_1$ and ${v'}_2$ add tail to head to $v_1$, and keeping the kinetic energy makes that triangle right-angled, its corner on the circle that has $v_1$ as diameter. The three ways the book lists for the term to vanish are that circle: head-on and miss are its two ends · arrows: kinematic · **moves**: one shot per loop with the scrubber; the triangle is complete at all times · controls: $\theta_2$ ($-90^\circ$ to $0^\circ$, default $-60^\circ$, angle; detents "miss" at $-90^\circ$ and "head-on" at $0^\circ$), which is where the cue ball strikes, since the struck ball leaves along the line of centres; a choice, elastic or inelastic. Inelastic is a ball that springs back along the line of centres at half the closing speed, a loss of kinetic energy and nothing the text has not taught; $v_1 = 6.00$ m/s fixed, so the figure opens on problem 1 of the section (6.00 m/s, $30.0^\circ$, answer 3.00 m/s at $60^\circ$ below) · headline: the two speeds and the angle between the paths · graph: none; the old plot of an energy ratio against the angle is replaced by the velocity triangle · 2D. Readout: the section's identity divided through by $\tfrac{1}{2}m$, with the numbers.
   works: parts: a pool table (rails, six pockets); the cue ball coming in parallel to the long rail; the struck ball at rest; at contact the two centres one diameter apart along $\theta_2$; the struck ball's path from its centre along $\theta_2$, the cue ball's path from where it stood at contact along $\theta_1$; the angle between the two paths marked at that point. Beside the table: $v_1$ as a base, the half circle on it, ${v'}_1$ from the tail and ${v'}_2$ on to the head · must hold: (1) on load ${v'}_1 = 5.20$ m/s at $\theta_1 = 30^\circ$, ${v'}_2 = 3.00$ m/s at $-60^\circ$, $36.0 = 27.0 + 9.0 + 0.0$; (2) elastic: the paths are $90^\circ$ apart at every aim and the corner is on the circle; (3) inelastic: less than $90^\circ$, the corner inside the circle, and the last term of the readout equals what the first two fall short by; (4) at $0^\circ$ elastic the cue ball stops, at $-90^\circ$ it rolls on and the struck ball stays; (5) balls never overlap; (6) arrows to one scale in the scene and one in the triangle.
   Was: both angles free, so most settings were collisions no table produces, and the lesson was a marker on an abstract curve.

Both of the book's figures are sketches and both are replaced. The section
has no photograph to keep or drop.

The figure the conceptual question prints, the small object heading for a
massive cube (`Figure_09_06_05a.jpg`, 400 book pixels), rides on the
question's card as the exercise's own `figure`, with the book's alt text
and caption, as most of the exercise figures of 3.2 do. The chapter's
config had listed it among the figures that serve exercises and are
redrawn faithfully; only one exercise uses it, the book's own drawing
shows the impact parameter clearly, and redrawing it would have asked for
a section of running text that the book does not have, so the lighter
route was taken instead. The image is copied to `media/ch08/`.

Extra simulations (rule 15), considered:

- **A ball bouncing off a wall at an angle**, to show that the wall
  reverses one component of the momentum and leaves the other alone. It
  opens a real view, but it belongs to 8.2, whose AP items set exactly
  that question, and this section is about two objects rather than an
  object and a wall. Left.
- **The center of mass of the two objects, moving in a straight line at a
  constant velocity through the collision.** Six exercises across 8.3 to
  8.6 ask for a center-of-mass velocity and nothing in this chapter's text
  derives it. It would open a genuine view, but it is 8.3's to build, as
  `ch08/exploration.md` says, and putting it here would leave the
  one-dimensional sections without it. Left, and named again for the
  chapter pass.
- **The Rutherford experiment, a stream of helium nuclei scattering from a
  gold nucleus.** It animates what problem 5 describes and adds no
  quantity the first figure does not already draw. Left.

Built: none of the three. `sim-billiards` is a required figure under rule
14, not an extra one: the section introduces two results, the equal-mass
identity and the ninety-degree separation, for which the book prints no
figure at all, and a figure the agent adds that replaces nothing in the
book is a Sim.

## Exercises

- No Check Your Understanding boxes; nothing inline.
- 1 conceptual question, `cq1` (fs-id2093269, the small object and the
  massive cube), Understand, an open item with an AI-written suggested
  approach, citing `two-dimensional` and carrying the book's figure on its
  card.
- 2 AP items, both about the center-of-mass velocity of a two-dimensional
  collision in which the objects stick together. `ap1` (fs-id2039335, two
  cars of equal mass at an intersection) is keyed "(b)" and is a graded
  choice with the book's four options, Understand. `ap2` (fs-id2218337,
  the 2000 kg and 3500 kg cars) has no key and is an open item with an
  AI-marked suggested approach, Analyze. Both stay in 8.6, since the
  collision they describe is a two-dimensional one, and both are tagged
  with 6.5's `center-of-mass` beside this section's nodes, as the chapter
  config asks.
- 4 problems keyed and kept: `p1` (the two identical pucks, multi, with
  the second puck's speed and direction and the book's verification of
  the elastic collision in the solution), `p3` (the cannon's recoil,
  multi, with the book's discussion of the vertical momentum in the
  solution), `p5` (Rutherford's helium and gold, multi), `p7` (the
  derivation of the equal-mass identity, open, with the book's own
  working as the answer to compare against).
- 4 problems left out, having no answer in the book's key: 2
  (fs-id3179260, confirming that the example conserves momentum), 4
  (fs-id2994591, the bowling ball and pin), 6 (fs-id3136237, the two cars
  on the icy intersection) and 8 (fs-id2947426, the hockey player's
  recoil).
- Nothing is taken from another section, and nothing of this section's is
  held for another: the two AP items and the conceptual question all turn
  on a collision in the plane, which only this section introduces, and
  every problem needs the two axis equations.
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights: `p1` gives `ninety-degree-separation` its full value and
  `internal-kinetic-energy` weight 2, since part (b) only checks a sum;
  `p3` gives `momentum-conserved-by-direction` weight 2, since part (c)
  names it rather than turning on it, and `kinetic-energy` weight 2;
  `p5` gives `elastic-collision` weight 2 and `kinetic-energy` weight 2,
  since the work is all in the two axis equations; `cq1` gives
  `point-mass` weight 2 and `elastic-collision` weight 2; both AP items
  give `center-of-mass` its full value and the section's own nodes
  weight 2, since what they test is the center of mass rather than the
  scattering.

## Views

- Formulas: the nine equations of the section already in `chapter.json`,
  the four boxed and named ones important and the derivation steps not.
- Definitions: the thirteen variables of the section; the one glossary
  term, point masses.
- Concept map: the seven nodes above with their edges into 3.1, 3.3, 8.3,
  8.4 and 8.5.

## Colour

The page binds momentum, velocity and energy. `sim-scatter` draws the
momentum of each object as an arrow with its components and reads the two
axis equations out in velocities; `sim-dark-room` draws the velocities and
states the internal kinetic energy before and after; `sim-billiards` draws
the velocities and graphs the internal kinetic energy. The masses, the two
scattering angles and the angle of separation are untyped and stay in ink,
as the book's own rules say.

## Wanted at chapter level

- variables `p_x` → 8.6-two-dimensional
- variables `p_y` → 8.6-two-dimensional
- variables `m_1` → 8.6-x-axis
- variables `m_2` → 8.6-x-axis
- variables `v_1` → 8.6-x-axis
- variables `v_1prime` → 8.6-x-axis
- variables `v_2prime` → 8.6-x-axis
- variables `θ_1` → 8.6-x-axis
- variables `θ_2` → 8.6-x-axis
- variables `p_1x` → 8.6-x-axis
- variables `p_2x` → 8.6-x-axis
- variables `p_1y` → 8.6-y-axis
- variables `p_2y` → 8.6-y-axis
- equations `eq-momentum-x-components` → 8.6-x-axis
- equations `eq-momentum-x` → 8.6-x-axis
- equations `eq-momentum-y-components` → 8.6-y-axis
- equations `eq-momentum-y` → 8.6-y-axis
- equations `eq-scattering-angle` → 8.6-unseen
- equations `eq-equal-mass-kinetic-energy` → 8.6-equal-masses
- equations `eq-equal-mass-identity` → 8.6-equal-masses
- equations `eq-separation-term-zero` → 8.6-separation
- equations `eq-separation-angle` → 8.6-separation
- symbols `v_1x`, `v_2x`, `v_1y`, `v_2y` and their primed forms have no
  row in `book.json`, so the four intermediate equations of the section
  that are written in masses and velocity components
  ($m_1v_{1x} + m_2v_{2x} = m_1{v'}_{1x} + m_2{v'}_{2x}$ and the three
  like it) are set in plain LaTeX and stand in ink, while $\kvone$ and
  the primed speeds beside them are colored. Rows with the type
  `velocity` and macros `\kvonex`, `\kvtwox`, `\kvoney`, `\kvtwoy`,
  `\kvonexprime`, `\kvtwoxprime`, `\kvoneyprime` and `\kvtwoyprime`
  would let those four lines wear the velocity hue too; the text would
  then want the macros written in. Optional, and the page reads well
  without them.
- The four intermediate equations named above have no row in
  `chapter.json` and are written in the text as display math with no id.
  They are steps of the derivation rather than results, so no row is
  asked for; if the chapter pass wants them on the sheet they would be
  `eq-momentum-x-masses`, `eq-momentum-x-at-rest`,
  `eq-momentum-y-masses` and `eq-momentum-y-at-rest`, all with
  `important: false`, anchored at `8.6-x-axis` and `8.6-y-axis`.
- The center-of-mass sim that `ch08/exploration.md` leaves for a later
  pass would serve both AP items of this section. The `cite` of an
  exercise must name a span of its own section's text, so neither item
  can point at 8.3's sentence on the momentum of the center of mass;
  both cite `two-dimensional` instead and their suggested approaches
  name that sentence in words.

Decided in the chapter pass (2026-09-12). The thirteen variable anchors and the
nine equation anchors above are written.

The eight velocity-component symbol rows (`v_1x`, `v_2x`, `v_1y`, `v_2y` and
their primed forms) are **not** added. The plan calls them optional, and they
would buy color on four lines of a derivation the section does not keep as
results: the four equations written in components have no row in `chapter.json`
by the plan's own argument, so giving their symbols a hue would color steps
that lead nowhere the formula sheet goes. Rule 7 asks that a page color only
what it binds, and this page binds momentum and velocity through the symbols it
does carry. The four intermediate equations stay without rows for the same
reason.

The `cite` of an exercise must name an id of the section the exercise is set in,
which is why both AP items here cite `two-dimensional` rather than 8.3's
sentence on the momentum of the center of mass; their approaches name that
sentence in words and both tag 6.5's `center-of-mass`. The chapter pass keeps
that, and 8.5's two items of the same kind keep no cite at all, since this
section's opening passage is about the collision the items describe while 8.5's
text never mentions the center of mass.

The masculine ordinal stood in seventeen places in this section's `figures.js`,
in the angle sliders' units, the arc labels, an axis label and the headlines,
and is now the degree sign; the two angle units in the exercise answers went
with it.

Figure pass, 2026-09-15 (Claude Fable 5.1). All three figures use `F.angleArc` and the labeller for their angle names and their velocity and momentum labels, so no name sits on an arrow at any angle. `sim-scatter`: the scene is half again as large (radius 250) and the momentum arrows are on 240 units per kg·m/s. `sim-dark-room`: the room is 400 by 420 and the arrows on 32 units per m/s. `sim-billiards`: the balls are 26 in radius, the arrows leave from the rim on 18 units per m/s, and the guide lines stop at the cushions.

## Derivations

- Conservation of momentum along the $x$- and $y$-axes (printed blocks under two headers) · score 2 · built as drv-momentum-along-x and drv-momentum-along-y: one node each, in the book's two headed parts, so each part keeps its own; they share only $p = mv$ and the two initial conditions, and each replaces its section's displayed lines while the boxed notes stay
- Example 8.7, the unseen object's velocity · score 4 · not built: a worked example that solves the section's two component equations, the only outside fact being $\tan\theta = \sin\theta/\cos\theta$
- Why equal masses separate at 90° ("Algebraic manipulation (left to the reader)") · score 8 · built as drv-equal-mass-separation: four nodes, the $x$ and $y$ momentum equations with $m_1 = m_2 = m$, then squared and added to the book's $\tfrac{1}{2}mv_1^2 = \tfrac{1}{2}mv_1'^2 + \tfrac{1}{2}mv_2'^2 + mv_1'v_2'\cos(\theta_1 - \theta_2)$ (the identities $\cos^2\theta + \sin^2\theta = 1$ and the cosine of a difference as reasons on their moves), then joined with the kinetic-energy equation to $mv_1'v_2'\cos(\theta_1 - \theta_2) = 0$; prose-first, so it stands after the paragraph that states the result, and both printed displays and the three-way list stay
