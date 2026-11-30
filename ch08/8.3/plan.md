# Plan: 8.3 Conservation of Momentum (m42162)

Source: `source.md`, converted from the CNXML of m42162. Status: built
today, 2026-09-11, without a review stop, on Chen's instruction to finish
the book in one job.

The section that gives the reader the conservation law the rest of the
chapter runs on. Three sketch figures (8.3, 8.4, 8.5), no photograph, five
boxed notes (the two named principles, the two Take-Home Investigations and
one Making Connections box), no worked example, no Check Your Understanding
box, six AP test prep items, seven conceptual questions and five problems,
three of them keyed. One page (rule 11).

## Sub-concepts (page headers)

The book prints one header of its own, "Subatomic Collisions and Momentum",
and runs the rest as an unbroken argument. That header is kept as the
header of its own block, and the other four blocks are named for the step
of the argument they carry:

1. `recoil` **Finding a larger system in which momentum is conserved**
   (book: the opening question, the football player and the goalpost, the
   recoil of the Earth). Introduces `recoil`.
2. `two-cars` **Two cars bumping, and why the changes in momentum cancel**
   (book: the two coasting cars, Figure 8.3, and the five steps from
   $\Delta \kpone = \kFone\kdt$ to $\Delta \kpone + \Delta \kptwo = 0$ and
   $\kpone + \kptwo = \kponeprime + \kptwoprime$). Introduces
   `momentum-changes-cancel`. The variables $\kpone$, $\kptwo$,
   $\kponeprime$, $\kptwoprime$, $\Delta \kp$, $\kFone$, $\kFtwo$, $\kdt$,
   $m_1$, $m_2$, $\kvone$, $\kvtwo$, $\kvoneprime$ and $\kvtwoprime$ anchor
   here, and so do the six equations of the derivation.
3. `conservation` **The conservation of momentum principle** (book: the
   result generalised to any isolated system, $\kptot = \text{constant}$
   and $\kptot = \kptotprime$, the parenthesis on the center of mass, the
   definition of the isolated system, the two boxed notes, and the shorter
   argument from Newton's second law in terms of momentum). Introduces
   `conservation-of-momentum` and `isolated-system`; $\kptot$,
   $\kptotprime$, $\kFnet$ and the three equations of the principle anchor
   here. The paragraph that carries the sentence on the center of mass is
   the block's `cite-target`, since that one sentence is all the text the
   center-of-mass exercises have to lean on.
4. `directions` **Momentum along one direction and not another** (book:
   the three independent length dimensions, the projectile, Figure 8.4, the
   comet and the gas, the two Take-Home Investigations and the Making
   Connections box on collisions). Introduces
   `momentum-conserved-by-direction`.
5. `subatomic` **Subatomic Collisions and Momentum** (book's own header and
   its one paragraph, Figure 8.5). Introduces `subatomic-momentum`.
6. `exercise-figures` **The graph the experiment question refers to** (the
   position-against-time graph the fourth AP item sets its measurements
   on), as `ch03/3.2` and `ch06/6.3` gather theirs.

Cross references to other sections stay plain text, as the chapter config
says: "Impulse", "Linear Momentum and Force" and "Uniform Circular Motion
and Gravitation". Learning objectives, the section summary and the three
glossary terms come out of the running text into the views.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| recoil | idea | recoil | the football player and the goalpost; cq5 |
| momentum-changes-cancel | result, eq-dp-sum-zero | two-cars | the five-step derivation and Figure 8.3; p3 |
| conservation-of-momentum | result, eq-ptot-constant | conservation | the boxed principle and the glossary; ap1 to ap6, cq2, cq3, cq6, cq7, p1, p3, p5 |
| isolated-system | idea, eq-isolated-system | conservation | the boxed definition and the glossary; ap1, ap2, ap3, cq2, cq3 |
| momentum-conserved-by-direction | idea | directions | the projectile paragraph and Figure 8.4; cq4 |
| subatomic-momentum | idea | subatomic | the last passage, Figure 8.5 and the glossary term quark |

The section leans on `impulse` and `change-in-momentum` (8.2),
`linear-momentum`, `calculate-momentum` and `newtons-second-law-momentum`
(8.1), `newtons-third-law`, `net-external-force`, `internal-forces-cancel`
and `system-of-interest` (4.3 and 4.4),
`independence-of-perpendicular-motions` (3.1), `projectile-motion` (3.4)
and `center-of-mass` (6.5); the coverage rows mark each of them as used
where the text uses it.

## Figures

id · replaces or Sim · concepts · what moves, or still and why · sliders
with their types · headline · graph or none · 3D or not

1. `sim-collision` · replaces **Figure 8.3** · momentum-changes-cancel,
   conservation-of-momentum, isolated-system · value add: the bump as an
   event, with the two momenta laid end to end so the reader sees the join
   move and the far end stay · arrows kinematic (velocities, and the two
   forces while the bumpers press) · **moves**: car 1 catches car 2, the
   bumpers press for 0.20 s (played slowly), the cars coast on; the picture
   rides with the center of mass at 48 units to the meter · $\kmone$ (600 to
   2000 kg, default 1500, mass), $\kvone$ (6 to 18 m/s, default 15.0),
   $\kvtwo$ (2 to 12 m/s, default 8.0), $c$ (0 to 1, default 0.25, detents
   at 0 and 1); car 2 is 1,000 kg · headline "Car 1 lost 5,250 kg·m/s and
   car 2 gained 5,250 kg·m/s, so the total is still 30,500 kg·m/s." · the
   stacked bar under the road (880 units at 50,000 kg·m/s) and the graph
   below it, $p$ against $t$ on 0 to 1.8 s by 0 to 50,000 kg·m/s, the 0.20 s
   of contact shaded · 2D. Readout: $\kptot$ before, $\kptotprime$ after,
   and $\Delta \kpone = \kFone \kdt = -\Delta \kptwo$, one line each.
   works: parts (two cars on a road, car 1 behind car 2; a dashed outline
   round both, the book's system of interest with net F = 0; a velocity
   arrow over each car; each mass on its car, where the book sets the m
   badges) · flow (car 1 closes, the bumpers press, both forces act for the
   same 0.20 s, the cars part with car 2 the faster) · must hold (v′₁ < v₁
   and v′₂ > v₂; F₁ and F₂ equal in length and opposite; the bar's whole
   length and the thick line of the graph never change; what leaves p₁
   equals what joins p₂; the three readout lines add up as printed) · read
   off the image (labels m₁, m₂, v₁, v₂, v′₁, v′₂, p₁ + p₂ = p_tot, p′₁ +
   p′₂ = p_tot, "System of interest", "net F = 0"; the book prints no
   numbers, so the masses and speeds are the figure's own).
2. `sim-probe` · replaces **Figure 8.4** · momentum-conserved-by-direction,
   conservation-of-momentum · value add: the nose and the body take
   different arcs after the push while their center of mass keeps the path
   of the whole probe, and the graph shows the pieces trading $\kpx$ with
   the sum flat · arrows symbolic ($\kpx$ and $\kpy$ of the system in a
   panel, as the book sets them apart) · **moves**, one flight to the first
   landing · $\kthetao$ (35° to 60°, default 60°, angle), the time the nose
   is pushed off (42 to 55 s, default 52 s, after the top as the book draws
   it, time), $\kdp$ (0 to 50,000 kg·m/s, default 30,000, momentum) ·
   headline "The pieces pushed only on each other, so $\kpx$ of the two
   together is still 250,000 kg·m/s." · graph below: $\kpx$ of the system,
   of the body and of the nose, and $\kpy$ of the system until it falls
   through zero (pinned after), on 0 to 100 s by 0 to 500,000 kg·m/s · 2D,
   the sky at one true scale (40 km across). The book gives no numbers: a
   1,000 kg probe at 500 m/s, the nose 250 kg, pushed along the line of
   flight. Readout: $\kpx$ as the sum of the two pieces, and $\Delta \kpy
   = -mgt$.
   works: parts (a probe on a parabola; after the top its nose cone leaves
   the body; a CM mark on the path before and after; small $p_x$ and $p_y$
   arrows set apart from the scene) · flow (the probe climbs and turns
   over, the nose is pushed ahead and the body back, both fall) · must hold
   (the cross stays on the dashed parabola at every moment; the pieces'
   $\kpx$ always add to the system's; $\kpx$ of the system is one flat
   line; $\kpy$ falls by 9,800 kg·m/s each second; nothing is drawn under
   the ground) · read off the image (Before, After, CM, "Systems of
   interest", net F_x = 0, net F_y = mg ≠ 0, p_x = const, p_y ≠ const,
   p′_x = p_x, p′_y ≠ p_y; the image shows a nose cone and a body, not two
   equal halves as the last build drew).
3. `sim-scatter` · **Figure 8.5**, the book's image kept (reverted in the
   figure re-examination). The drawn version let the reader set the
   electron's outgoing velocity and read the target's off three bars, which
   repeats `sim-collision` and loses what the image shows: a beam through a
   macroscopic target, most electrons passing, one coming straight back from
   a quark inside a proton.
4. `sim-center-of-mass` · **Sim**, replacing nothing in the book ·
   conservation-of-momentum, momentum-changes-cancel · value add: the same
   two carts stuck or bounced, with the center of mass on one straight line
   either way · arrows kinematic · **moves**: the carts meet at 0.6 s of a
   1.2 s run on a fixed track (92 units to the meter); the cross under the
   track leaves a mark every 0.1 s · $m_2$ (0.2 to 2.0 kg, default 0.50,
   mass), $v_1$ (0 to 10 m/s, default 6.0), $v_2$ (−4 to 6 m/s, default
   0.0), and a choice, stick together or bounce apart; cart 1 is the 0.50 kg
   cart of the AP items, and the opening state is the fifth item's (equal
   masses, cart 2 at rest); the sixth item's 10 m/s and 4 m/s can be set ·
   headline "Stuck together, the carts move at 3.00 m/s, the velocity their
   center of mass had all along." · graph below: $x$ against $t$ for each
   cart and, dashed, the center of mass, on 0 to 1.2 s by ±6 m · 2D.
   Readout: $\kvcm$ from the momenta before and from the momenta after.
5. `fig-cart-graph` · a **Figure** with no number, the book's image kept
   (`Figure_08_M3_Graph.jpg`, reverted in the figure re-examination): the
   redraw was a faithful copy that told the reader nothing the image does
   not.

There is no photograph in the section to keep or drop; the chapter's one
photograph outside the introduction is in 8.7.

Extra simulations (rule 15), thought through and judged:

- **The center of mass of two colliding objects** — built, as
  `sim-center-of-mass` above. The book defines the center of mass in 6.5
  and this section mentions in one parenthesis that the total momentum is
  the momentum of the center of mass, and six AP items across 8.3 to 8.6
  then ask for the velocity of the center of mass of a two-object system.
  A drawing in which the cross of the center of mass runs straight through
  the collision, at the same velocity whatever the two carts do to each
  other, is the whole of the idea, and nothing in the text or in the three
  required figures shows it. It earns its place by rule 15's test.
- A bench of several objects in a closed box, colliding at random, with the
  total momentum held on a needle: it would say that the law holds for any
  number of objects, which the text states in one line. It animates what
  the reader already believes. Left.
- A jellyfish or a squid pushing water backward, from the Take-Home
  Investigation: the propulsion of a body that throws part of itself away
  is 8.7's subject and gets its figure there. Left.
- A ballistocardiograph tracing the recoil of a body against each heartbeat:
  a lovely picture, but the book gives no numbers for it and everything
  drawn would be invented. Left.

## Exercises

- No Check Your Understanding box. One conceptual question is set inline:
  `cq2`, "Under what circumstances is momentum conserved?", is plainly a
  Remember check on the passage above it and is placed after
  `conservation`, as 3.5 places its first conceptual question. Everything
  else sits with the problem set.
- 6 AP test prep items, all the section's own. `ap1` (fs-id1422695, which
  collision is an open system, keyed (d), a choice item, Understand),
  `ap3` (fs-id1468748, the total momentum of two air cars before and after,
  keyed (b), a choice item, Understand) and `ap5` (fs-id1943510, the
  velocity of the center of mass before and after, keyed (c), a choice
  item, Understand) carry the book's key. `ap2` (fs-id1927054, the girl
  jumping onto the platform and the boy rebounding off the wall, Apply),
  `ap4` (fs-id1890741, the experiment that finds the mass of a cart from a
  collision, Analyze, citing `exercise-figures`) and `ap6` (fs-id2035171,
  the velocity of the center of mass of two carts that stick, Apply) have
  no key and are kept as open items with an AI-marked suggested approach,
  as rule 13 and the 2.5, 3.1 and 4.x precedents do.
- `ap5` and `ap6` ask for a center-of-mass velocity and keep to the
  collision they describe, which is this section's; both cite
  `conservation`, the one sentence of the text that says the total momentum
  is the momentum of the center of mass, and both are tagged with 6.5's
  `center-of-mass` beside this section's `conservation-of-momentum`.
- 7 conceptual questions, `cq1` to `cq7`, all unkeyed and all kept as open
  items with an AI-marked suggested approach.
- 3 problems keyed and kept: `p1` (fs-id1511802, the two loaded train cars
  coupling, 0.122 m/s), `p3` (fs-id1759138, the seatbelt force in a crash
  against a tree and against an identical car, the book's own written
  answer) and `p5` (fs-id1516164, the falcon catching the dove, 22.4 m/s).
- 2 problems left out, having no answer in the book's key: 2
  (fs-id1492048, the clay koala) and 4 (fs-id1743106, the car and the
  deer).
- Nothing is taken from another section and nothing is held for one. The
  chapter's trades run between 8.4 and 8.5, and the center-of-mass items of
  8.4 and 8.5 stay with their own collisions, as the chapter's exploration
  decided. `cq1`, the dive against the belly flop, leans on the contact
  time of 8.2 as much as on this section, but it is printed here and the
  section that introduces the impulse is behind rather than ahead of the
  reader, so it stays and is tagged with 8.2's concepts.
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights: `ap1` and `ap3` give `conservation-of-momentum` its full value
  and the second concept weight 2; `cq4` gives
  `independence-of-perpendicular-motions` weight 2, since the angle is all
  the question wants from it; `p1` and `p5` give `calculate-momentum`
  weight 2, since the arithmetic is a step and the conservation is the
  point; `cq7` gives `kinetic-energy` weight 2 and `cq1` gives
  `change-in-momentum` weight 2 for the same reason.

## Views

- Formulas: the nine equations of the section already in `chapter.json`,
  the conserved pair, the conserved total, the constant total and the
  isolated system important, the four steps of the derivation not.
- Definitions: the seventeen variables of the section; the three glossary
  terms (conservation of momentum principle, isolated system, quark).
- Concept map: the six nodes above with their edges into 3.1, 3.4, 4.3,
  4.4, 8.1 and 8.2.

## Colour

The page binds momentum, velocity, force, position and time. Momentum is
the section's own quantity and every figure draws it: the two cars carry
$\kpone$ and $\kptwo$ as arrows and the graph plots them against the total,
the probe's readout states $\kpx$ and $\kpy$, the scatter figure's three
bars are momenta, and the center-of-mass figure states $\kptot$. Velocity
rides on the sliders of all four sims and on the arrows beside the cars and
the carts. Force appears in the collision figure, where $\kFone$ and
$\kFtwo$ are drawn during the contact, which is the step the derivation
turns on. Position is the vertical axis of the center-of-mass graph and of
the cart graph, and time is the horizontal axis of every graph on the page.
The masses, the bounce of the bumpers, the launch angle, the mass ratio of
the target and the fraction of its velocity the electron keeps are all
untyped and stay in ink.

## Wanted at chapter level

- variables `p_1` → 8.3-two-cars
- variables `p_2` → 8.3-two-cars
- variables `p_1prime` → 8.3-two-cars
- variables `p_2prime` → 8.3-two-cars
- variables `Δp` → 8.3-two-cars
- variables `F_1` → 8.3-two-cars
- variables `F_2` → 8.3-two-cars
- variables `Δt` → 8.3-two-cars
- variables `m_1` → 8.3-two-cars
- variables `m_2` → 8.3-two-cars
- variables `v_1` → 8.3-two-cars
- variables `v_2` → 8.3-two-cars
- variables `v_1prime` → 8.3-two-cars
- variables `v_2prime` → 8.3-two-cars
- variables `p_tot` → 8.3-conservation
- variables `p_totprime` → 8.3-conservation
- variables `F_net` → 8.3-conservation
- equations `eq-dp1-impulse` → 8.3-two-cars
- equations `eq-dp2-impulse` → 8.3-two-cars
- equations `eq-dp2-newton3` → 8.3-two-cars
- equations `eq-dp-sum-zero` → 8.3-two-cars
- equations `eq-p-pair-constant` → 8.3-two-cars
- equations `eq-p-pair-conserved` → 8.3-two-cars
- equations `eq-ptot-constant` → 8.3-conservation
- equations `eq-ptot-conserved` → 8.3-conservation
- equations `eq-isolated-system` → 8.3-conservation
- A symbol row for the velocity of the center of mass is wanted:
  `{"sym": "v_cm", "latex": "v_{\\text{cm}}", "type": "velocity", "macro":
  "\\kvcm"}`. The center-of-mass sim's readout and the suggested approaches
  of `ap5` and `ap6` all want to write it, and the chapter's symbol table
  has no row for it. Until the row exists the section writes the symbol as
  plain LaTeX, `v_{\text{cm}}`, which the validator accepts; when the row
  is merged the readout of `sim-center-of-mass` and the two approaches can
  take the macro.

Decided in the chapter pass (2026-09-12). The seventeen variable anchors and
the nine equation anchors above are written.

The symbol row for the velocity of the center of mass is merged:
`{"sym": "v_cm", "latex": "v_{\\text{cm}}", "type": "velocity",
"macro": "\\kvcm"}`, staged in `book-rows.json` and merged with
`mergebook.py`. The readout of `sim-center-of-mass` now writes `\kvcm`, so the
velocity it states stands in the velocity hue beside the `\kptot` it is
divided out of, instead of in ink. No suggested approach of this section writes
the symbol in LaTeX, so none of them changed.

The inline conceptual question `cq2` was placed after the span `conservation`
but `text.html` carried no `<div class="exercises" data-place="conservation">`
for it to render in, so the card was laid out into nothing. The host is in, at
the end of that section after the center-of-mass sim.

Figure pass, 2026-09-15 (Claude Fable 5.1). `sim-collision`: the picture now rides with the center of mass of the pair at one fixed scale of 25 units to the meter, so the cars are full size and the road marks slide under them; the mass labels sit on two rows under the marks, the momentum arrows on 320 units at 40,000 kg·m/s, and the two forces are drawn from the point of contact while the bumpers touch. `sim-probe`: the sky is drawn at one true scale (sixty kilometers by seventeen) with kilometer marks, the momentum of the system is anchored at the center of mass rather than floating in a corner, its vertical part is held at the ground line, labels go through the labeller with the headline's rows blocked, and a flight that leaves the picture is pinned at its edge with its reading. `sim-scatter`: the target's velocity arrow is held inside the canvas and both speeds are written beside their arrows. `sim-center-of-mass`: the carts have wheels and their names, and the masses read above the arrows on two rows where the carts are close. `fig-cart-graph` looked at and left.

Figure re-examination, 2026-11-30 (Claude Fable 5.2). `sim-collision` rebuilt: cars at 216 units, the book's system outline, masses on the cars, the two momenta as one stacked bar whose join moves, the 0.20 s of contact played slowly and shaded on the graph, three one-line formulas in the readout, default $c$ = 0.25 so the two lines stay apart. `sim-probe` rebuilt from the image: a nose and a body (the image's, not two equal halves) pushed apart along the line of flight after the top, each on its own arc with the center of mass on the whole probe's parabola; the launch speed slider gave way to the time of the push; the graph now carries the pieces' $\kpx$. `sim-center-of-mass` rebuilt: fixed track, bigger carts, a stick or bounce choice in place of the faint second set of lines, marks of the center of mass every 0.1 s, the graph filling its axes. `sim-scatter` and `fig-cart-graph` reverted to the book's images; their referents (`target`, `cart-a`, `cart-b`) are gone.

## Derivations

- Conservation of momentum for two colliding cars (printed block, "We shall now show") · score 3 · built as drv-two-car-momentum: three nodes, the two cars' impulses as independent lines joined by Newton's third law; replaces the six displayed lines, the remark on collision times near the speed of light stays after it
- The total momentum is the momentum of the centre of mass ("can be shown") · score 5 · not built: three moves, under the four-move bar, and the book never states the momentum of a centre of mass
