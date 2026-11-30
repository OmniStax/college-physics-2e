# Plan: 6.5 Newton’s Universal Law of Gravitation (m42143)

Source: `source.md`, converted from the CNXML module. Status: built
2026-09-11 without a review stop, on Chen’s instruction to finish the book
in one job; the per-section stop of rule 2 and the plan review of rule 5
are replaced by this file, written before the section was built and left
for review after, as Chapters 1 to 3 did it.

The longest section of the chapter and the one that carries the centripetal
force of 6.2 and 6.3 out to the Moon and the planets. Its spine is one
equation, $F = GmM/r^2$, and the three things the book does with it: get the
acceleration due to gravity out of it, get Earth’s mass out of that, and
show that it supplies the Moon’s centripetal acceleration. Around the spine
sit three descriptive passages the book gives headers of its own — the
tides, weightlessness and microgravity, and the Cavendish experiment. Nine
book figures: three photographs or artwork the text points at, and six
sketches. One worked example, one Misconception Alert, one Take-Home
Experiment and one Making Connections box. Six AP test prep items, four
conceptual questions and ten problems. One page (rule 11).

## Sub-concepts (page headers)

The book prints three headers of its own and they are kept word for word;
the run before them is divided into four blocks, one per step of the
argument.

1. `universal-law` **Newton’s universal law of gravitation** (book: the
   aching feet, the falling apple and the orbit of the Moon; Newton,
   Galileo, Hooke, Wren, Halley and Émilie du Châtelet, with Figure 6.17;
   the law stated in words; Figure 6.18; the Misconception Alert; the
   center of mass; the equation $\kF = GmM/\kr^2$ and the sentence that names $G$). The
   variables $\kF$, $m$, $M$, $\kr$ and $G$ and the equation
   `eq-gravitation` anchor here.
2. `gravitational-constant` **The gravitational constant G** (book: what
   $G$ is, its measured value, its units, the two 1.000 kg masses that
   attract each other with $6.674\times10^{-11}$ N, and our own weight as
   the pull of the whole Earth). `eq-G` anchors here; $G$ itself anchors in `universal-law`, where the sentence after the equation names it.
3. `g-from-gravity` **The acceleration due to gravity** (book: substituting
   $mg$ for $\kF$; Figure 6.19; the mass of the object cancelling; the
   substitution of Earth’s mass and radius; $9.80\ \text{m/s}^2$ and its
   independence of the body’s mass; the Take-Home Experiment with the
   marble, the ball and the spoon; the Making Connections box on general
   relativity). $\kg$, `eq-mg-gravitation` and `eq-g-GM` anchor here.
4. `moon` **Gravity as the Moon’s centripetal force** (book: Newton’s own
   comparison; Example 6.6 with both accelerations; why Earth does not
   remain stationary; Figure 6.20). $\kac$ and $\kw$ anchor here; the
   worked example is `ex-moon`.
5. `tides` **Tides** (the book’s header: the two bulges, two tides a day,
   Figure 6.21, spring and neap tides, Figure 6.22, the tides near a black
   hole and Figure 6.23).
6. `weightlessness` **“Weightlessness” and Microgravity** (the book’s
   header: free fall in orbit, the broken lift cable, Figure 6.24, what
   microgravity does to muscle, bone, the circulation and the immune
   system, and what it does to crystals and to plants).
7. `cavendish` **The Cavendish Experiment: Then and Now** (the book’s
   header: Cavendish in 1798, Earth’s mass from $g$ and the radius,
   $M = gr^2/G$, Eötvös and the modern torsion-balance work, Figure 6.25).
   `eq-M-from-g` anchors here.

Cross references to chapters the app has not built are plain text
(“Particle Physics”, “Satellites and Kepler’s Laws: An Argument for
Simplicity”). The book’s masses $m$ and $M$ and its constant $G$ stay in
ink; $\kF$, $\kr$, $\kg$, $\kac$ and $\kw$ take their `\k` macros. The
module carries no PhET note, so there is none to drop here; the three PhET
links of the chapter are in 6.1, 6.2 and 6.3.

The converter left a stray `}` closing the `array` of `eip-859`, the pair
of forms of the centripetal acceleration, and wrote the three multi-line
displays of the worked example as `array{l}` with `&=&` in them. All four
are written cleanly as `aligned` blocks with the same content the book
prints.

Learning objectives, the section summary and the four glossary terms come
out of the running text into the tables and the views. The section has no
Check Your Understanding box, so nothing is inline; the AP items, the
conceptual questions and the problems go to the Exercises document.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| universal-gravitation | result, eq-gravitation | universal-law | the law in words and in symbols; Figure 6.18; the Misconception Alert; the baby-and-father, mountain and Neptune problems |
| center-of-mass | idea | universal-law | the definition before the equation; Figures 6.18 and 6.19; the Earth-Moon center-of-mass problem |
| gravitational-constant | idea, eq-G | gravitational-constant | the value and the units; the two 1.000 kg masses; AP item 3; the Cavendish passage |
| g-from-gravitation | result, eq-g-GM | g-from-gravity | the derivation and Earth’s value; Example 6.6(a); AP items 1, 4 and 5; the Moon-and-Mars problem |
| gravity-as-centripetal-force | result | moon | Example 6.6; Newton’s “pretty nearly”; the Earth-Moon center-of-mass problem |
| tides | idea | tides | the two bulges and the two tides a day; Figures 6.21 and 6.22 |
| weightlessness | idea | weightlessness | the broken lift cable; Figure 6.24; the microgravity passage; the conceptual question on Anna and Tom |
| cavendish-experiment | idea | cavendish | the apparatus and Figure 6.25; Eötvös; Earth’s mass |
| mass-from-g | skill, eq-M-from-g | cavendish | $M = gr^2/G$ and its use for Earth; problem 1; the AP item on Titan |

The section leans on `force` and `newtons-third-law` (4.1 and 4.4),
`weight` and `mass` (4.3 and 4.2), `apparent-weight` (4.7),
`acceleration-due-to-gravity` and `free-fall` (2.7),
`centripetal-acceleration` and `centripetal-acceleration-magnitude` (6.2),
`centripetal-force` (6.3), `angular-velocity` and `linear-angular-velocity`
(6.1), and `inertial-frame` (4.5); the coverage rows mark each as used
where the text uses it.

## Figures

id · replaces · concepts · what moves or still · sliders · headline ·
graph · 3D

Re-examined 2026-11-30 (Claude Fable 5.2) with the book's images open. The
five lines below replace the earlier ones.

1. `sim-two-masses` · replaces Figure 6.18 · universal-gravitation,
   center-of-mass, gravitational-constant · value add: the book's sketch
   says the two forces are equal; here the reader makes one body ten times
   the other and the two arrows stay one length, and sees the force fall to
   a quarter at twice the separation · arrows: symbolic, the two forces ·
   still: the force answers the masses and the separation and nothing else ·
   sliders: $m$ 0.25 to 1.5 kg and $M$ 1 to 2.5 kg (both default 1.000,
   mass), $\kr$ 1 to 3 m (default 1.000, position) · headline: "The pull on
   m and the pull on M are both 6.674 × 10⁻¹¹ N." · graph below, sharing
   its $\kr$ axis with the scene: $m$ stands at 0 and $M$ at $\kr$, so the
   point on the curve is under $M$ · 2D.
   works: parts: two bodies, a dot at each center of mass, the dashed line
   joining the two dots, a force arrow from each dot toward the other, the
   bracket $\kr$ between the dots · flow: none · must hold: the two arrows
   are the same length at every setting, both drawn 13 units to
   10⁻¹¹ N; the longest (1.5 kg, 2.5 kg, 1 m: 25.0 × 10⁻¹¹ N, 325 units)
   ends short of the other body (367 units away), and where the two would
   overlap they step to either side of the line; the graph's axes are fixed
   at 0 to 3 m by 0 to 30 × 10⁻¹¹ N; the hollow point is the same masses at
   twice the separation with a quarter of the force (past 1.5 m, at half the
   separation with four times, when that is on the axes) · read off the
   image: labels $m$, $M$, $r$, **F** on each arrow, CM at each center; the
   book draws $M$ the larger and the line slanted, which the figure does not
   copy. Opens on the text's own case, 1.000 kg, 1.000 kg, 1.000 m,
   6.674 × 10⁻¹¹ N.
2. `sim-surface-gravity` · replaces Figure 6.19 · g-from-gravitation,
   mass-from-g, center-of-mass · value add: the book's drawing fixes Earth;
   here the body is any mass and radius, drawn to scale against Earth's
   outline, and its surface gravity is one point on the curve $GM/r^2$, so
   shrinking the body at a fixed mass walks the point up the curve ·
   arrows: symbolic, $\kg$ at the building · still · sliders: the mass $M$
   on a logarithmic track that shows the mass itself, 5.0 × 10²² to
   2.0 × 10²⁵ kg (default 5.98 × 10²⁴, mass), and the radius $\kr$, 1.50 to
   9.90 × 10⁶ m (default 6.38, position), each with detents on the Moon,
   Mars and Earth · headline: "With the mass and the radius of Earth, g =
   9.80 m/s² at the surface." · graph beside: $\kg$ against the distance
   from the center, solid above the surface and dashed inside it, with the
   Moon, Mars and Earth marked · 2D.
   works: parts: the body with a quarter cut away to its center of mass, the
   building on the surface with its own center of mass, the radius between
   the two centers with a head at each end · flow: none · must hold: one
   scale for the body at every radius, 22 units to 10⁶ m, Earth's outline
   dashed round the same center; $\kg$ is drawn 8 units to 1 m/s² and cut
   short, with a break, above the 20 m/s² the graph's axis ends at; the
   named bodies give the book's values (Earth 9.80, the Moon 1.62, Mars
   3.75 m/s²) with the masses and radii the book gives; the graph's axes
   are fixed, 0 to 10 × 10⁶ m by 0 to 20 m/s² · read off the image: Earth
   with a cut-away quarter and its layers, CM at the center, $r_e$ from the
   center to a building, and an inset of the building with $r_e$ reaching
   its center through a break. The inset is not redrawn: the building's own
   center of mass is marked on the body instead.
3. `sim-earth-moon` · replaces Figure 6.20 (a) and (b) ·
   gravity-as-centripetal-force, center-of-mass · value add: the book's two
   stills become one motion, with Earth's sideways shift in (a) tied to the
   height of its path in (b), and a heavier Moon carries the center of mass
   out of Earth and widens the wiggle, which is how an unseen planet shows
   in a star's path · arrows: symbolic, the equal and opposite forces the
   text cites the figure for · moving: Earth and the Moon turn about the
   center of mass, two months a loop · slider: the Moon's mass $m$, 2 to
   20 × 10²² kg (default 7.35, mass, detent on the Moon) · headline: "The
   center of mass is 4700 km from Earth's center, inside Earth." · no
   graph; (b) is the path · 2D. The earlier sliders for the orbit's radius
   and period, which set Example 6.6's two accelerations against each
   other, are gone: the example works that comparison in the text, and a
   period set apart from the radius is not an orbit.
   works: parts: (a) Earth, the Moon, the center of mass, the Moon's circle
   and the dashed circle Earth's center goes round, the line through all
   three; (b) the straight path of the center of mass and Earth's path
   about it · flow: the Moon counterclockwise, Earth always on the far side
   of the center of mass · must hold: Earth's radius, the Moon's radius and
   the offset of the center of mass share one scale (54 units to
   6.38 × 10⁶ m), so at the Moon's own mass the center lies 0.73 of the way
   to the surface, as it does; only the Moon's distance is drawn short and
   the figure says so; the two force arrows are equal, 12 units to 10²² kg;
   the dashed link from Earth's center in (a) meets Earth in (b) at the same
   height · read off the image: (a) CM inside Earth, a dashed circle for
   Earth's center, counterclockwise arrows, "(not to scale)"; (b) the Sun,
   the smooth ellipse of the center of mass and Earth's wiggles
   "(exaggerated)", about thirteen to the year. The figure draws two months
   of (b) as a straight stretch and leaves the Sun out. The book gives
   4700 km (problem 5) and "some 1700 km below Earth's surface".
4. `sim-tides` · Figure 6.21 + 6.22 (fold kept) · tides,
   universal-gravitation · value add: the coast is carried through a day's
   two highs and two lows, and the spring and neap tides of Figure 6.22
   become one slider, with the Moon alone marked on the graph for
   comparison · arrows: symbolic, the Moon's and the Sun's tidal forces,
   told apart by weight · moving: Earth turns once in 24 h while the Moon
   moves 12° · slider: the Moon's angle from the Sun $\ktheta$, 0° to 180°
   (angle; dashed circles on 0° and 180°, spring, and 90°, neap) ·
   headline: "Spring tide: the Sun and the Moon stretch the water along one
   line." · graph below: the water level at the coast over the day · 2D.
   The Moon-distance slider is gone (the book does not vary it).
   works: parts: Earth with its coast, the water round it, the Moon on its
   orbit with its velocity, the Sun at the right as the book places it ·
   flow: Earth turns counterclockwise under the bulge, the Moon creeps the
   same way · must hold: the bulge points along the joint tide of the Moon
   (1) and the Sun (0.46, the text's "about half"), 1.46 at 0° and 180° and
   0.54 at 90°; high tides come 12 h 25 min apart, as the text says; the
   bars are the Moon's pull on 1.00 kg at 3.776, 3.84 and 3.904 × 10⁸ m,
   3.44, 3.33 and 3.22 × 10⁻⁵ N, to scale from zero · read off the image:
   6.21 has the water as an ellipse with high tide on the Moon's side and
   the far side and low tide between, Earth turning counterclockwise, the
   Moon's velocity upward, "(not to scale)"; 6.22 keeps the Sun at the right
   and puts the Moon (a) on the Sun's side, (b) on the far side, both
   spring, and (c) at a right angle, neap.
5. `sim-cavendish` · replaces Figure 6.25 · cavendish-experiment,
   gravitational-constant, universal-gravitation · kept: the 3D balance is
   correct against the image (fiber, rod with the two $m$, arm with the two
   $M$ on the stand, mirror, light source, scale) and its motion, the twist
   and the travelling spot, is what the still cannot show · moving · sliders
   $M$, $\kr$ and how many times life size the twist is drawn · 3D, free
   drag within the earlier bounds. Changed in this pass: the three view
   buttons are gone (root rule 26.2), the readout is the one formula with
   its units, the headlines are one line each and the caption is two
   sentences.

Photographs and artwork, each with keep or drop and the reason:

- Figure 6.17, the apple and Émilie du Châtelet
  (`OSX_CP2e_Figure_07_05_01.jpg`, 225 px): **keep**. The text points at it
  (“See Figure 6.17”) and the caption carries the whole story of how the
  law was received and who established it in France. `photo` row, number
  6.17.
- Figure 6.23, the black hole tearing matter from its companion star
  (`Figure_07_05_07aa.jpg`, 300 px): **keep**. The text points at it (“see
  Figure 6.23”) and it shows the thing the passage is about, the most
  extreme tides there are. `photo` row, number 6.23.
- Figure 6.24, the astronauts aboard the International Space Station
  (`Figure_07_05_07.jpg`, 350 px): **keep**. It shows the thing the
  weightlessness passage is about and carries the NASA credit. `photo`
  row, number 6.24.

No photograph is dropped: the section has no splash image and every
picture in it is one the text works with.

Figures that serve exercises: none. The section’s problems and AP items
refer to no figure of their own, and the two AP items on the surface
gravity of Jupiter and of a doubled planet are driven straight off
`sim-surface-gravity`, whose sliders are multiples of Earth’s mass and
radius.

Extra simulations (rule 15), considered and left:

- A person on a bathroom scale in a lift whose cable breaks, the reading
  falling to zero as the lift accelerates at $g$: it would open the
  weightlessness passage, which the section only describes. Apparent
  weight is Chapter 4’s idea and 4.7 is being built beside this section
  with the lift as its own subject, so the figure belongs there. Left.
- A ladder of gravitational forces on one logarithmic scale — the father
  and the baby, Jupiter and the baby, the mountain and the walker, Earth
  and the walker — to show at a glance why we notice only Earth’s pull:
  the comparison is real, but every rung would be a number the book does
  not print, and `sim-two-masses` already lets the reader dial any pair
  and read the force. Left.
- Two bodies of very different mass released from rest, feeling the same
  force and picking up very different accelerations, for the Misconception
  Alert: that is Newton’s second and third laws rather than this section’s
  idea, and `sim-two-masses` already draws the two arrows the same length.
  Left.

None built.

Figure pass, 2026-09-14 (Claude Fable 5.1). `sim-surface-gravity` is
redrawn after the book's Figure 6.19: a `world` sprite (a sphere with land
on it) with a quarter cut away down to the center of mass, a three-storey
`building` on the surface, the radius drawn between the two centers of
mass with a head at each end, and the inset of the magnified building with
the break in its radius. `sim-earth-moon` draws Earth with the same sprite
and writes the distance's unit as a word in the headline, where the
superscript ran the "m" into the number. `sim-tides` and `sim-cavendish`
were reworked on Chen's request earlier and keep their design.

## Exercises

- No Check Your Understanding box; nothing inline.
- 6 AP test prep items, all kept. `ap1` (fs-id1372020, Jupiter’s surface
  gravity against Earth’s, choice keyed (a), Apply), `ap3` (fs-id1110266,
  what $G$ represents, choice keyed (b), Remember) and `ap5`
  (fs-id1841502, the planet of twice the mass and twice the radius, choice
  keyed (b), Apply) are graded choices with the book’s key. `ap2`
  (fs-id674030, the circumstances that maximise the force, Understand),
  `ap4` (fs-id1678996, Titan’s mass from its radius and its field, Apply)
  and `ap6` (fs-id1545601, the Sun’s field at Mercury against its field at
  Earth, Apply) have no key and are kept as open items with an AI-marked
  suggested approach, never as graded choices. `ap2` names “Equation
  6.40”, a number OmniStax does not print; the book’s wording is kept as
  the book prints it and the item cites `universal-law`, the passage that
  states the law. The leading “4. ” that the CNXML leaves on `ap6` is a
  stray list number from the source and is not printed.
- 4 conceptual questions, `cq1` to `cq4`, with AI-written suggested
  approaches. `cq1` (fs-id959677, action at a distance, Understand) and
  `cq2` (fs-id3122954, Anna and Tom on whether a satellite is in free
  fall, Understand) are printed word for word in 6.4 as well; gravity is
  introduced here, so under rule 12 the pair is kept here and 6.4 leaves
  its copies out, with both sections’ `exercise_notes` saying so. `cq3`
  (fs-id3233493, the free body diagram of a satellite in an elliptical
  orbit, Analyze) tests the direction of the gravitational force, which
  this section introduces, so it stays here; the change of speed it asks
  about is taken up by Kepler’s second law in 6.6, and
  `exercise_notes` says so. `cq4` (fs-id1890173, whether underlying order
  will always be found, Evaluate).
- 6 problems keyed and kept: `p1` (fs-id1845493, Earth’s mass from $g$ at
  the pole, number with the comparison in the solution, Apply), `p3`
  (fs-id1427117, $g$ on the Moon and on Mars, multi, Apply), `p5`
  (fs-id3135282, the accelerations at the Earth-Moon center of mass,
  multi, Analyze), `p7` (fs-id1516358, the father, the baby and Jupiter,
  multi, Apply), `p9` (fs-id1422828, the Sun’s galactic orbit, multi,
  Analyze) and `p10` (fs-id3202966, the Unreasonable Result of the
  mountain, multi, Evaluate).
- 4 problems left out, having no answer in the book’s key: 2
  (fs-id2991154, the Moon’s and the Sun’s accelerations at Earth), 4
  (fs-id3115601, the Sun’s surface gravity), 6 (fs-id3051529, part (b) of
  Example 6.6 re-solved with $a_{\text{c}} = v^2/r$) and 8 (fs-id2407168,
  Neptune, Pluto and Uranus). Each is named in `notes` and
  `exercise_notes`.
- Nothing is taken from another section and nothing is held for a later
  one. 6.2’s satellite-altitude problem (fs-id3257966) needs
  $g = GM/r^2$, which this section gives, but it has no key, so 6.2 leaves
  it out and names it rather than holding it here.
- No generated questions. `center-of-mass` has no book exercise that turns
  on it alone; the Earth-Moon center-of-mass problem (`p5`) tests it
  alongside the centripetal acceleration and is tagged for both, and no
  question is generated for the node.
- Weights: `p5` gives `gravity-as-centripetal-force` its full value,
  `g-from-gravitation` weight 3 and `center-of-mass` weight 2, since the
  center of mass is where the problem puts the reader rather than what it
  asks for; `p7` gives `gravitational-constant` weight 1, since the
  constant is only carried through the arithmetic; `p9` gives
  `centripetal-acceleration-magnitude` its full value,
  `gravity-as-centripetal-force` weight 3 and `g-from-gravitation` weight
  1, the work being the centripetal acceleration of 6.2; `p10` gives
  `unreasonable-results` its full value and `universal-gravitation`
  weight 3; `p1` and `ap4` give `mass-from-g` their full value and
  `g-from-gravitation` weight 3; `ap1` gives `g-from-gravitation` its full
  value and `universal-gravitation` weight 2; `ap2` and `cq1` give
  `universal-gravitation` their full value and `gravitational-constant`
  weight 1; `cq2` gives `weightlessness` its full value,
  `g-from-gravitation` weight 3 and `free-fall` weight 2; `cq3` gives
  `universal-gravitation` its full value and `free-body-diagram` weight 2.

## Views

- Formulas: the five equations of the section already in `chapter.json`,
  four of them important and the step $mg = GmM/r^2$ not.
- Definitions: the eight variables of the section; the four glossary terms
  (the gravitational constant, the center of mass, microgravity and
  Newton’s universal law of gravitation).
- Concept map: the nine nodes above with their sixteen edges into 2.7,
  4.1, 4.3, 4.5, 4.7 and 6.2.

## Colour

The page binds force, position, acceleration and angular rate, and time
through the period of the Moon’s orbit. Every sim draws the gravitational
force or the acceleration it produces: `sim-two-masses` and
`sim-cavendish` draw $\kF$ and carry $\kr$ on a slider,
`sim-surface-gravity` draws $\kg$ against $\kr$, `sim-earth-moon` draws
the equal forces on Earth and the Moon and carries the Moon’s mass on its
slider (since the pass of 2026-11-30), and `sim-tides` draws the Moon’s and
the Sun’s tidal forces, the Moon’s velocity and the Moon’s pull on the near
and the far water. The masses $m$ and $M$, the constant $G$, the angle of the Sun and
the two slider ratios of `sim-surface-gravity` stay untyped and in ink, as
the book’s rules say. `sim-cavendish` is the one figure of the chapter with
colors that are neither a type’s hue nor ink: the wood of the frame, the
brass of the fittings, the lead of the spheres, the warm light of the lamp,
the glass of the mirror and the grey room the polished metal reflects are
each the color that thing has, which is the third family of rule 7. The
scale takes the page’s grey and its ticks the page’s ink, so both follow a
change of theme.

## Wanted at chapter level

- variables `F` → 6.5-universal-law
- variables `G` → 6.5-universal-law
- variables `m` → 6.5-universal-law
- variables `M` → 6.5-universal-law
- variables `r_curv` → 6.5-universal-law
- variables `g` → 6.5-g-from-gravity
- variables `a_c` → 6.5-moon
- variables `ω` → 6.5-moon
- equations `eq-gravitation` → 6.5-universal-law
- equations `eq-G` → 6.5-gravitational-constant
- equations `eq-mg-gravitation` → 6.5-g-from-gravity
- equations `eq-g-GM` → 6.5-g-from-gravity
- equations `eq-M-from-g` → 6.5-cavendish
- The CNXML of the module carries a worked solution for each of the three
  unkeyed AP items (`fs-id674030`, `fs-id1678996`, `fs-id1545601`) inside
  an XML comment, so the converter drops it and the book does not print
  it. The three are kept as open items with an AI-marked approach, as the
  chapter config asks. If Fable would rather treat a commented-out
  solution as the book’s key, the three answers would become
  `generated_by: "source"` and the approaches would be replaced by the
  book’s own words; that is a decision for the whole book, not for this
  section.

### Decided in the chapter pass

- Every anchor above is written on its variable and equation row in
  `chapter.json`.
- A worked solution that the CNXML carries inside an XML comment is not the
  book's key: the book does not print it, and the rule is that answers come
  from the printed key only. The three AP items stay open items with their
  AI-marked approaches, exactly as the section built them.

Figure pass, 2026-09-28 (Claude Opus 5.5, house style). `sim-earth-moon` marks Newton's test: a dashed circle on T at the period Earth's gravity gives at the set radius, 2π(r³/GM)^{1/2}, and on r at the radius that matches the set period; landing there makes the two accelerations of the readout equal. `sim-tides` marks 0° (spring tides) and 90° (neap tides) on the Sun's angle. `sim-cavendish` loses its Labels choice (rule 26.7): r and F stay on the drawing and every part is named by hover. Its wood, brass, lead, lamp and paper textures keep their hex colours, which are the physical colours of those materials (root rule 7) and not type hues.

## Derivations

- The acceleration due to gravity ('We can now determine why this is so') · score 1 · built as drv-gravity-acceleration: two nodes, $g = GM/r^2$ and the numbers last; replaces the displays and connecting sentences, the paragraph naming $m$, $M$ and $r$ stays after the host; the Cavendish subsection repeats the same two lines and adds $M = gr^2/G$, and stays as printed
- Example 6.6, the Moon's centripetal acceleration against gravity · score 4 · not built: two numerical substitutions into earlier formulas compared, a worked example
