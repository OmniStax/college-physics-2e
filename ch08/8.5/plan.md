# Plan: 8.5 Inelastic Collisions in One Dimension (m42164)

Source: `source.md`, converted from the CNXML module; the section summary
written once from the CNXML. Status: built 2026-09-11 without a review stop,
on Chen's instruction to finish the book in one job.

The heaviest section of Chapter 8. It names the inelastic collision and the
perfectly inelastic collision, works the recoil of a goalie who catches a
puck and the internal kinetic energy that catch destroys, then turns the
argument round with two carts whose spring gives the pair more internal
kinetic energy than it brought. Three sketch figures, no photograph, four
boxed notes (two definitions and the Take-Home Experiment, plus the
Perfectly Inelastic Collision box), two worked examples, ten AP items,
three conceptual questions and fourteen problems, eight of them keyed. One
page (rule 11).

The CNXML closes its first `<example>` only after the paragraph beginning
"During some collisions, the objects do not stick together", Figure 8.9 and
the two tennis paragraphs, so the converter puts all of them inside Example
8.5. They are narrative and not part of the worked answer, so the page ends
the example at the Discussion for (b) and sets the rest as running text in
the book's own order. Nothing is added and nothing is dropped.

## Sub-concepts (page headers)

The book prints no sub-headers, only the run of the argument. Four blocks,
one per idea:

1. `inelastic` **Inelastic collisions and the perfectly inelastic case**
   (book: the opening paragraph on internal kinetic energy that is not
   conserved, the boxed Inelastic Collision, the paragraph on Figure 8.7
   with $\frac{1}{2}mv^2 + \frac{1}{2}mv^2 = mv^2$, the boxed Perfectly
   Inelastic Collision). The folded figure sits here, where the book first
   cites Figure 8.7.
2. `recoil` **Recoil velocity and the kinetic energy lost** (book: Example
   8.5, the goalie and the puck, with its Strategy, its two solutions and
   its two discussions). $m_1$, $m_2$, $\kvone$, $\kvtwo$, $\kvoneprime$,
   $\kvtwoprime$, $\kvprime$, $\kKEint$ and $\kKEintprime$ anchor here, and
   so do `eq-perfectly-inelastic-momentum` and `eq-recoil-velocity`.
3. `released` **Collisions that release stored energy** (book: the
   paragraph on collisions in which the objects do not stick, Figure 8.9,
   and Example 8.6, the two carts and the compressed spring).
   `eq-internal-kinetic-energy-after` anchors here, since this is where the
   book writes it for two moving objects.
4. `sports` **Collisions in sport** (book: the two tennis paragraphs and
   the boxed Take-Home Experiment on the bouncing of a tennis ball, which
   defines the coefficient of restitution).

Cross references to other sections are plain text, in the book's own
wording: problem 3 asks for "mass and speed data from Linear Momentum and
Force", which is what `[m42156](module:m42156)` says. Learning objectives,
the section summary and the two glossary terms come out of the running text
into the views.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| inelastic-collision | idea | inelastic | the boxed definition and the glossary; CQ 1; the AP items that ask which described outcome is the inelastic one |
| perfectly-inelastic-collision | idea, eq-perfectly-inelastic-momentum | inelastic | the boxed term and the glossary; Figure 8.7; the problems on two skaters, a loaded freight car and two football players |
| recoil-velocity | result, eq-recoil-velocity | recoil | Example 8.5 (a); the problems on a battleship, a rifle, a circus performer and the Moon |
| kinetic-energy-lost-in-collision | skill, eq-internal-kinetic-energy-after | recoil | Example 8.5 (b); the problems that ask how much kinetic energy is lost |
| energy-released-in-collision | idea | released | Figure 8.9 and Example 8.6; the problem on the exploding bolts of a satellite |

The section leans on `elastic-collision` and `internal-kinetic-energy`
(8.4), `conservation-of-momentum`, `isolated-system` and `recoil` (8.3),
`linear-momentum` (8.1), `kinetic-energy` (7.2), `potential-energy` (7.3)
and `elastic-potential-energy` (7.4, a placeholder until Chapter 7 is
built, which is the id for the spring of Figure 8.9). The coverage rows
mark each of them as used where the text uses it.

## Figures

id · replaces · concepts · what moves · sliders · headline · graph · 3D

1. `sim-collision` · Figure 8.7 + 8.8 + 8.9 (fold kept) · inelastic-collision, perfectly-inelastic-collision, conservation-of-momentum, energy-released-in-collision · value add: the three book pictures are one law with three outcomes, and the reader watches the collision run while the momentum chain ends on the same line before and after and the energy bar does not · arrows: kinematic, the two velocities to one scale per case · moving, one pass with the scrubber: the bodies close, meet at 2 s and leave · choice of the book's case (two blocks, puck and goalie, carts and spring), each opening on the book's numbers; $c$ (untyped, ink) with specials at 0 "they stick" and 1 "elastic", 0 to 1 for the blocks and the goalie, 0 to 3.5 with a detent at 3.08 for the carts · headline: what happens to the internal kinetic energy in the case shown, with its numbers · no graph against time (rebuilt 2026-11-30: the two step graphs said only "before" and "after"); below the scene two panels: the momenta laid tip to tail on a momentum axis, before over after, both chains ending on one dashed line $p_{tot}$; and the internal kinetic energy as two bars, before and after · 2D. Sliders for the masses and the incoming velocities are gone: the catcher's mass is `sim-recoil`'s, and five sliders hid the one that changes the idea.
   works: parts: 8.7 two equal blocks $m$ on a frictionless surface, velocities $v$ and $-v$ (taken as 1.00 kg at 2.00 m/s, the book gives no numbers; KE_int = mv² = 4.00 J), stuck together and at rest after; 8.8 a puck $m_1$ on the ice sliding at $v_1$ toward a goalie $m_2$ who kneels bent over his glove, $v_2 = 0$, then the two moving off together at $v'$ (Example 8.5: 0.150 kg, 35.0 m/s, 70.0 kg; $v'$ = 0.0748 m/s, KE 91.9 J to 0.196 J); 8.9 two air-track carts, cart 1 carrying a spring on the face that meets cart 2, $v_1$ right and longer, $v_2$ left and shorter, then both carts leaving outward faster with the spring uncoiled (Example 8.6: 0.350 kg at 2.00 m/s, 0.500 kg at −0.500 m/s, after −4.00 m/s and 3.70 m/s, KE 0.763 J to 6.22 J, so c = 7.70/2.50 = 3.08) · flow: body 1 moves right and body 2 left (or rests) until their faces meet at 2 s; after it each moves at the velocity conservation of momentum and $c$ give · must hold: velocity arrows to one scale within a case and pointing the way the body moves, a body at rest gets a dot and "= 0", a stuck pair one arrow $v'$; each momentum arrow's length is m·v on the axis, $p_2$ starts where $p_1$ ends, and the before chain and the after chain end on the same dashed line at every $c$; the energy bars read the book's values at the opening state of each case and are equal at $c$ = 1; the after bar is zero in 8.7 at $c$ = 0; the spring is compressed before and uncoiled after only where $c$ > 1; the goalie's 0.0748 m/s is drawn to scale, so its arrow is a stub and the label carries it; nothing is drawn under the track · read off the image: labels $m$, $m_1$, $m_2$, $v$, $-v$, $v_1$, $v_2$, $v'$, $v_1'$, $v_2'$, "Before", "After", $p_1 + p_2 = p_{tot}$, KE′_int < KE_int (8.8) and > (8.9), "Uncoiled spring". The alt text agrees with the images; the images carry no numbers, which come from the two examples. The "system of interest" loop and "net F = 0" are left to the text.
2. `sim-recoil` · Sim, replacing nothing in the book · recoil-velocity, kinetic-energy-lost-in-collision, perfectly-inelastic-collision · value add: Example 8.5 answers one catcher; here the catcher's mass is on the slider, and the recoil velocity and the kinetic energy kept turn out to be the same fraction $m_1/(m_1+m_2)$ of what came in · arrows: kinematic, the velocity before and after to one scale · **still** (no time in the result) · $m_2$ on a logarithmic slider from 0.01 kg to 100 kg (mass, default 70.0, special where $m_2 = m_1$, "equal masses, half kept"), $m_1$ (0.05 to 5.00 kg, default 0.150), $v_1$ (1.0 to 60.0 m/s, default 35.0) · headline: "The pair keeps 0.21% of the puck's velocity and 0.21% of its kinetic energy." · graph below: the fraction kept, $m_1/(m_1+m_2)$, against $m_2$ on a log axis, 0 to 1 on a plain axis, the set mass marked and the equal-mass point marked at one half · 2D. Rebuilt 2026-11-30: the old scene repeated `sim-collision`'s goalie with a momentum arrow, and its log-log curve hid the one half at equal masses. Above the graph, before and after side by side: the velocity arrow and a kinetic-energy bar under each, the after pair shrunk by the same fraction, the lost part of the bar left as an outline. Readout: $v'$ and KE′_int, each on its line with the numbers. Draws velocity, energy, mass.
   works: read off: Example 8.5's numbers, $v' = \frac{m_1}{m_1+m_2}v_1$ = 0.0748 m/s, KE_int = 91.9 J, KE′_int = 0.196 J, lost 91.7 J · must hold: after-arrow length / before-arrow length = after-bar / before-bar = the plotted fraction at every setting; at $m_2 = m_1$ all three are one half; the opening readout prints 0.0748 m/s and 0.196 J; boxes grow with mass on one scale for both objects.

No photograph in the section, so none to keep or drop. No figure of the
section serves an exercise: the AP items and the problems of 8.5 carry no
figures of their own, and the two items taken from 8.4 that do (the air
cart graph) stay with 8.4.

Extra simulations (rule 15), thought through and judged:

- The velocity of the center of mass drawn straight through a collision,
  which eight exercises across 8.3 to 8.6 ask for. It would serve the two
  center-of-mass AP items this section takes from 8.4, but the text of 8.5
  says nothing about the center of mass; the one sentence the reader has is
  8.3's, so the figure belongs to 8.3, where `exploration.md` proposes it.
  Left.
- A tennis racquet of variable mass striking a ball, for the sports
  paragraphs. The book gives no numbers there and states only that a
  heavier racquet has the advantage, so the figure would have to invent its
  model. Left.
- A bar chart of the internal kinetic energy before and after, for the two
  worked examples. The second panel of `sim-collision` already draws it
  against time, with the step at the collision. Left.
- A ball dropped on a racquet and on the floor, for the coefficient of
  restitution of the Take-Home Experiment. The experiment is one the reader
  performs, and $c$ is already a slider on `sim-collision`. Left.

None built beyond the two above, both of which rule 14 calls for.

## Exercises

- Inline: `cq1` (fs-id1603604, "What is an inelastic collision? What is a
  perfectly inelastic collision?"), a Remember check on the two boxed
  definitions, set after the `inelastic` block. The chapter has no Check
  Your Understanding box, so this is the page's one inline item.
- 3 conceptual questions, `cq1` to `cq3`, none keyed anywhere in the
  chapter, each with an AI-marked suggested approach: the two definitions,
  the mixed-pair skaters who pull themselves together, and the dogs in the
  pickup truck, which is tagged with 6.5's `center-of-mass`.
- 7 of the section's own 10 AP items: `ap1` (fs-id2025404, keyed, a graded
  choice), `ap2` (fs-id2702942), `ap3` (fs-id1414077, keyed, a graded
  choice), `ap4` (fs-id2427911), `ap5` (fs-id2061215, keyed, a graded
  choice), `ap6` (fs-id1422524), `ap7` (fs-id1886734). The four unkeyed
  ones are open items with an AI-marked approach, as rule 13 and the 2.5,
  3.1 and 4.x precedents settle it.
- 3 of the section's AP items left out and given to 8.4 with
  `source_section: "8.5"`: fs-id2060437 and fs-id1367751 ask for the two
  final velocities of an *elastic* collision, and fs-id1538341 has the two
  objects leave with different velocities and gives one of them, which is
  elastic in all but name. All three turn on what 8.4 introduces (rule 12),
  and both sections' `exercise_notes` say so.
- 9 AP items taken from 8.4 with `source_section: "8.4"`, the ones that
  turn on an inelastic collision rather than on an elastic one:
  `ap8` (fs-id2208648, keyed), `ap9` (fs-id1342061), `ap10` (fs-id1442938,
  keyed), `ap11` (fs-id2332080, keyed), `ap12` (fs-id2494812), `ap13`
  (fs-id1862350, keyed), `ap14` (fs-id2389032), `ap15` (fs-id1741049,
  keyed) and `ap16` (fs-id1971159). The last two ask for the center-of-mass
  velocity of the pair; they stay with their collision, their approaches
  lean on 8.3's sentence that the total momentum is the momentum of the
  center of mass, and both are tagged with 6.5's `center-of-mass`. Their
  `cite` is left empty, since a `cite` must name a span of this section's
  own text and this section never mentions the center of mass.
- 8 problems keyed and kept: `p1` (fs-id2504992, the billiard ball off the
  bumper, multi), `p3` (fs-id1664993, the football player catching the
  pass, multi; it reuses 8.1's mass and speed data and stays here, its
  prompt keeping the book's reference as plain text), `p5` (fs-id3107456,
  the two docking satellites in two frames, multi), `p7` (fs-id2679105, the
  exploding bolts, multi), `p8` (fs-id3094767, the rifle held loosely and
  held tight, multi; the book keys (a) to (d) and not (e), and the solution
  says so), `p10` (eip-558, the asteroid striking the Moon, multi), `p12`
  (eip-826, the garbage truck and the trash can, number) and `p14`
  (eip-765, the clown and the barbell, multi).
- 6 problems left out, having no answer in the book's key: 2
  (fs-id1495002), 4 (fs-id1956748), 6 (eip-384), 9 (fs-id1284886), 11
  (eip-24) and 13 (eip-414).
- No generated questions: every node of the section has a book exercise
  that tests it.
- Weights (rule 20): an item that only names momentum while the work is the
  energy accounting gives momentum less, and the other way about. `ap1`,
  `ap2` and `p1` give `kinetic-energy-lost-in-collision` the full value and
  `perfectly-inelastic-collision` weight 2; `ap5`, `ap6`, `p12` and `eip`
  recoil problems give `recoil-velocity` the full value and
  `conservation-of-momentum` weight 2; `ap15` and `ap16` give
  `center-of-mass` the full value and `perfectly-inelastic-collision`
  weight 2; `p8` gives `recoil-velocity` the full value and
  `kinetic-energy-lost-in-collision` weight 2.

## Views

- Formulas: the three equations of the section already in `chapter.json`,
  all three important.
- Definitions: the nine variables of the section; the two glossary terms.
- Concept map: the five nodes above with their edges into 6.5, 7.2, 7.3,
  7.4, 7.6, 8.3 and 8.4.

## Colour

The page binds velocity, momentum and energy. Both figures carry the
incoming velocities on sliders and draw the velocity arrows;
`sim-collision` draws the two momenta and their total as arrows and as the
lines of its first graph, and the internal kinetic energy as the line of
its second; `sim-recoil` draws the momentum before and after the catch at
the same length beside the two velocity arrows. The masses, the coefficient
of restitution and the time in the headlines stay untyped and in ink, as
the book's own rules ask.

## Wanted at chapter level

- variables `m_1` → 8.5-recoil
- variables `m_2` → 8.5-recoil
- variables `v_1` → 8.5-recoil
- variables `v_2` → 8.5-recoil
- variables `v_1prime` → 8.5-recoil
- variables `v_2prime` → 8.5-recoil
- variables `v_prime` → 8.5-recoil
- variables `KE_int` → 8.5-recoil
- variables `KE_intprime` → 8.5-recoil
- equations `eq-perfectly-inelastic-momentum` → 8.5-recoil
- equations `eq-recoil-velocity` → 8.5-recoil
- equations `eq-internal-kinetic-energy-after` → 8.5-released
- The chapter has no equation row for the conservation of momentum written
  in the two objects' masses and velocities, $m_1\kvone + m_2\kvtwo =
  m_1\kvoneprime + m_2\kvtwoprime$, which 8.4 states and both of this
  section's worked examples start from. 8.4 may already own it; if it does
  not, a row at 8.4 with `concept: "elastic-collision-1d"` would give this
  section's text and `sim-collision`'s readout something to point at.

Decided in the chapter pass (2026-09-12). The nine variable anchors and the
three equation anchors above are written.

The conservation of momentum written in the two objects' masses and velocities
already has a row: `eq-collision-momentum` at 8.4, with the condition that the
net external force on the two-object system is zero and `important: true`. 8.4
does own it, as the plan suspected it might, so no row is added here and this
section's text and `sim-collision`'s readout point at 8.4's row.

The inline conceptual question `cq1` was placed after the span `inelastic` but
`text.html` carried no `<div class="exercises" data-place="inelastic">`, so the
card had nowhere to render. The host is in, at the end of that section.

The two held AP items that ask for the velocity of the center of mass keep no
`cite`, as the notes say, because the validator requires a `cite` to name an id
of the section the exercise is set in and this section's text never mentions the
center of mass. Their suggested approaches name 8.3's sentence in words and both
are tagged with 6.5's `center-of-mass`, which is the whole of what the brief
asks for on a page that cannot cite across sections.

Figure pass, 2026-09-15 (Claude Fable 5.1). `sim-collision`: a faint leader ties each velocity and momentum row to its own object, every arrow label goes through `F.label` so that the longest arrows of Figure 8.9 no longer run their labels off either edge, and the names of the three lines in the momentum graph take their turn through the labeller instead of overprinting where two lines end together. `sim-recoil` looked at and left.

Figure re-examination, 2026-11-30 (Claude Fable 5.2). Both figures rebuilt; see the two plan lines and their `works:` blocks. `sim-collision` had five sliders, a stick goalie in a blank stage, arrows floating on leaders and two step graphs that said only before and after; it now runs the book's three cases on their own numbers with one slider, $c$, and shows the momenta tip to tail beside two energy bars. `sim-recoil` repeated the goalie scene and plotted a log-log line; it now shows that the recoil velocity and the kinetic energy kept are the same fraction $m_1/(m_1+m_2)$, with equal masses marked at one half. The Colour paragraph above is superseded by this: `sim-collision` draws velocity, momentum and energy, `sim-recoil` velocity, energy and mass.

## Derivations

- The coefficient of restitution $c = (h/H)^{1/2}$ ("can be shown") · score 7 · not built: it sits inside the Take-Home Experiment, a project set for the reader
