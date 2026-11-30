# Plan: 10.7 Gyroscopic Effects: Vector Aspects of Angular Momentum (m42184)

Source: `source.md`, converted from the CNXML module. Status: built
2026-09-14 without a review stop, on Chen's instruction to finish the book in
waves without check-ins; the per-section stop of rule 2 and the plan review of
rule 5 are replaced by this file, written before the section was built and
left for review after, as `ch10/config.md` records.

The shortest section of the chapter and the one place it leaves the plane.
Angular momentum is a vector, its direction is given by the right-hand rule,
a torque changes it in the torque's own direction, and when the torque is
perpendicular to the angular momentum the axis of rotation swings sideways
instead of tipping: the bicycle wheel with handles, the precessing gyroscope
and the Earth. One equation, $\text{net}\;\ktau = \kdLang / \Delta t$, four
narrative sketches (Figures 10.37 to 10.40), one figure inside the problem
(10.41), no worked example, no boxed note, no table, one Check Your
Understanding box, two AP items (one keyed), two conceptual questions and one
keyed problem. One page (rule 11).

## Sub-concepts (page headers)

The book prints no header of its own; the run of the argument divides into
four blocks, one idea each.

1. `right-hand-rule` **The right-hand rule** (book: angular momentum is a
   vector; the direction of $\kL$ and $\kw$ from the curled fingers and the
   thumb; Figure 10.37). The variables $\kL$ and $\kw$ anchor here, and the
   glossary term.
2. `torque-direction` **A torque changes angular momentum in its own
   direction** (book: $\text{net}\;\ktau = \kdLang / \Delta t$; the direction
   of $\kdLang$ is the direction of $\ktau$; Figure 10.38, the torque
   perpendicular to the plane of $\kr$ and $\kF$ and the merry-go-round).
   The equation and the variables $\ktau$, $\kdLang$, $\Delta t$, $\kF$ and
   $r$ anchor here.
3. `bike-wheel` **The bicycle wheel that will not tip** (book: the wheel with
   handles, the torque toward the person, $\kdLang$ perpendicular to $\kL$,
   the axis moving perpendicular to the forces; Figure 10.39).
4. `gyroscope` **Gyroscopes and the Earth** (book: the two forces on a
   spinning gyroscope, the horizontal torque, precession about a vertical
   axis, the gyroscope that is not spinning falling over, the Earth
   precessing once in about 26,000 years; Figure 10.40). The Check Your
   Understanding box on rotational kinetic energy follows this span inline.

Learning objectives, section summary and glossary come out of the running
text into the tables and views. Cross references: none outside the module.
The book sets its vectors as roman $\text{L}$; the page writes them with the
`\k` macros of their type.

## Concept nodes (already in book.json)

| id | kind | introduced in | evidence |
|---|---|---|---|
| right-hand-rule | skill | right-hand-rule | Figure 10.37; the glossary; the direction of a torque in Figure 10.38 |
| torque-sets-the-direction-of-angular-momentum | result, eq-torque-and-angular-momentum-vectors | torque-direction | Figures 10.38 and 10.39; the bicycle wheel; AP items 1 and 2; problem 1 |
| gyroscopic-precession | idea | gyroscope | Figure 10.40; the Earth and Polaris; both conceptual questions; problem 1 |

The section leans on `angular-momentum` and `torque-changes-angular-momentum`
(10.5), `torque` and `perpendicular-lever-arm` (9.2), `angular-velocity`
(6.1), `weight` (4.3), `rotational-kinetic-energy` (10.4) and
`head-to-tail-method` (3.2), marked as used where the text uses them.

## Figures

id · replaces · concepts · value add · arrows · motion · sliders and choices · headline · graph · depth

Re-examined 2026-11-30 (Claude Fable 5.2). All four drawn figures were flat or
small: a thumbs-up drawn in the page whose fingers did not visibly curl, a
stick figure pushing a platform, a stick figure behind a small wheel with its
arrows on top of one another, and a gyroscope a third of its stage high with
its arrows hidden inside the flywheel under three view buttons. The section is
about directions in space, so all four are now three-dimensional scenes that
open on a view showing the point, with every arrow labelled at its tip and no
view buttons (root rule 26.2). The four are a sequence and no two teach the
same thing: the rule (10.37), a torque making angular momentum along itself
from rest (10.38), a torque perpendicular to the angular momentum already
there, one push (10.39), and the same torque acting all the time (10.40).

1. `sim-right-hand-rule` · Figure 10.37 · right-hand-rule · depth and
   variation: the fingers are seen to curl the way the rim moves from any
   side, and reversing the turn turns the hand over and sends both arrows out
   of the other face · arrows symbolic ($\kw$, $\kL$), the turning of the
   disk kinematic · moving: the disk turns at its true rate, one revolution a
   loop, no hold · choice counterclockwise / clockwise seen from above,
   $\kw$ (2 to 10 rad/s, default 6, angular-rate) · "Seen from above the disk
   turns counterclockwise, so the thumb, ω and L point up." · none ·
   **3D, mathematical with one body** (rule 28.3): the lesson is a direction
   out of the plane of the motion and a curl about it. Orbit: yaw free, pitch
   −0.45 to 1.5 rad (from below the downward arrows are seen end on, from
   above the turning is); opens three quarters on from above, the hand's
   fingers toward the reader. No spin, zoom or view button.
   works: parts · a disk on a vertical axis (2.0 kg, 0.25 m, so
   I = ½MR² = 0.0625 kg·m², in ink; the book gives no numbers), translucent so
   an arrow below it is seen through it, a stripe on its face that turns with
   it; a curved arrow over the rim in the sense of the turn; ω and L from the
   face the thumb points out of, side by side on the axis, L the longer as
   the book draws it; the library's right hand (F.mesh.hand) beside the disk,
   closed round a dashed line parallel to the axis, thumb along that line, a
   curved arrow round the fist in the fingers' sense · flow · the disk turns
   about the axis at ω; nothing else moves; on a change of sense ω and L run
   down through nothing and out of the other face and the hand turns over
   about its forearm · must hold · (1) seen from above, counterclockwise
   turning puts ω and L up, clockwise down; (2) the fingers curl from knuckle
   to tip in the same sense as the rim arrow, in both states, and it is a
   right hand in both; (3) ω and L always point the same way, L = Iω to
   scale (ω 10 rad/s = 1.25 units, L 0.625 kg·m²/s = 2.2 units); (4) labels ω,
   L, the rim's sense and the hand's two parts stand clear of the arrows at
   the opening view · read off the image · labels "L = Iω", "ω", "Direction
   of rotation" on disk and hand, "Right hand", "ω, L" at the thumb; the
   book's L is the long arrow at the centre with a right-angle mark and ω a
   short one beside it; the alt text agrees.

2. `sim-torque-direction` · Figure 10.38 · torque-sets-the-direction-of-
   angular-momentum, right-hand-rule · motion: a merry-go-round at rest is
   pushed for 2 s and its angular momentum grows from nothing straight along
   the torque while the platform turns faster the way of the push · F and r
   symbolic, the turning kinematic · moving: one push of 2.0 s, then held ·
   $\kF$ (100 to 250 N, default 250, force), $\kr$ (0.7 to 1.5 m, default 1.5,
   position: where on the platform the push lands), push counterclockwise /
   clockwise · "After 1.20 s of pushing counterclockwise the angular momentum
   is 450 kg·m²/s, straight up along the torque." · none · **3D,
   mathematical with one body**: r and F lie in the platform's plane and τ
   and L stand out of it, the book's RULES candidate. Orbit: yaw free, pitch
   −0.45 to 1.5 rad; opens from the front and above with r and F toward the
   reader. The person of the earlier drawing is gone: the book draws only the
   force, and the stick figure read as a toy.
   works: parts · the merry-go-round of Example 10.7 in 10.3 (50.0 kg,
   1.50 m, I = ½MR² = 56.25 kg·m², opening on that example's 250 N at
   1.50 m, 375 N·m), a translucent platform with eight radial lines and four
   rim posts so its turning shows, on a centre post; r from the axis along
   the platform to the point of the push, fixed in space; F at that point,
   tangent, in the plane; τ along the axis from the centre, constant during
   the push; L beside it from the same face, growing as τΔt; a curved arrow
   for the sense of the turn · flow · the platform turns from rest through
   ½αt² with α = τ/I; L grows linearly from zero along τ; r, F and τ stay ·
   must hold · (1) F is perpendicular to r and both lie in the platform's
   plane; (2) a counterclockwise push (seen from above) gives τ and L up, a
   clockwise one down; (3) L is zero at t = 0 and reaches τ·2.0 s, to scale
   (750 kg·m²/s = 2.5 units), τ to its own scale (375 N·m = 1.6 units); (4)
   the platform turns the way F pushes, faster and faster; (5) the readout
   chain ΔL = τΔt = rFΔt is true every frame · read off the image · (a) a
   plane "formed by r and F", τ up from the foot of r with a right-angle
   mark, a small thumbs-up hand; (b) the merry-go-round with "τ, ω, L" on
   one arrow up the axis, r from the centre to the foot of a horse's pole
   and F tangent there. The alt text calls F "along the plane" without
   saying it is tangent; the image shows it perpendicular to r.

3. `sim-bike-wheel` · Figure 10.39 · torque-sets-the-direction-of-angular-
   momentum, right-hand-rule, head-to-tail-method · motion and depth: the
   axle swings toward her instead of tipping, and ΔL grows head to tail on L
   in the horizontal plane of the axle, the book's (b) laid where it happens
   · forces, τ and L symbolic, the swing and the spin kinematic · moving:
   one push of 1.5 s, then held · $\kw$ (20 to 50 rad/s, default 30),
   $\kF$ of each hand (0.5 to 3 N, default 2.5) · "After 1.50 s the axle has
   swung 23° toward her. The wheel has not tipped." · none (the vector
   triangle is in the scene) · **3D, physical**: three mutually
   perpendicular directions (the forces vertical, L along the axle, τ and ΔL
   toward her). Orbit: yaw free, pitch 0 to 1.5 rad (never from under the
   floor she stands on; from straight above the triangle is the book's (b));
   opens from her front left and above, as the book's (a) does.
   works: parts · a bicycle wheel (0.33 m, I = 0.15 kg·m², in ink) on an
   axle with a handle each side, 0.25 m from the hub; the woman behind it
   facing the reader, head, trunk and two arms, a hand closed on each handle
   (F.mesh.hand, a right and a left); F up at her right hand, F down at her
   left; τ from the hub toward her; L before the push along the axle to her
   left, ΔL from its head toward her, L + ΔL along the axle as it now lies ·
   flow · the wheel spins about its axle (drawn at a tenth of its rate); the
   axle turns about the vertical through tan⁻¹(ΔL/L), her left hand coming
   toward her and her right going away; the wheel stays upright · must hold
   · (1) her right hand lifts and her left presses down; (2) L is to her
   left and the spin is counterclockwise seen from her left; (3) τ and ΔL
   point from the wheel toward her and are horizontal; (4) L, ΔL and L + ΔL
   close head to tail and the axle lies along L + ΔL; (5) the wheel's plane
   stays vertical; (6) both hands stay on the handles at the widest swing
   (37° at 20 rad/s and 3 N); (7) one scale for the three angular momenta
   (7.5 kg·m²/s = 4.1 units) · read off the image · (a) F up at the hand on the
   image's left (her right), F down at her left, τ short at the hub pointing
   back toward her, L and ω out of the handle on her left, "Direction of
   rotation" at the rim; (b) L, ΔL "(parallel to τ)" and L + ΔL as a
   triangle with ω_p about a vertical line. The model is the book's triangle:
   a torque that keeps its direction for the 1.5 s, so ΔL = τΔt exactly and
   the swing is kept under 40° by the slider ranges.

4. `sim-gyroscope` · Figure 10.40 (a) and (b) · gyroscopic-precession,
   torque-sets-the-direction-of-angular-momentum, weight (4.3) · motion and
   depth: the gyroscope precesses in front of the reader with the horizontal
   torque and ΔL turning with it and the tip of L tracing the book's dotted
   circle; stopping the spin lets the same gyroscope fall · forces, τ, L
   symbolic; precession, spin and fall kinematic · moving: one turn of the
   precession a loop (4.8 s at the defaults), or one fall drawn 20 times
   slower than life and held · choice spinning / not spinning, $\kw$ (150 to
   350 rad/s, default 250), tilt $\ktheta$ (15° to 60°, default 30°) · "L
   keeps its size and its tilt; its tip goes round once every 4.8 s." ·
   none · **3D, physical** (book RULES): the tilted L, the vertical forces
   and the horizontal torque perpendicular to both, and a cone swept in
   space. Orbit: yaw free, pitch 0.05 to 1.5 rad (a stand is never seen from
   beneath; from above the circle is the book's (b)); opens side-on and a
   little above with the axle leaning to the right, as the book's (a), τ
   pointing away to the left. No view buttons: dragging reaches every view.
   The numbers were changed from the first build (0.50 kg, period 1.3 s) so
   that one precession takes 3 to 6 s and the arrows can be followed.
   works: parts · a cone stand with the pivot at its tip; an axle from the
   pivot; a flywheel (0.10 kg ring of radius 0.030 m, I = mR² = 9.0 × 10⁻⁵
   kg·m², its centre r = 0.030 m up the axle, in ink); the weight w down
   from the flywheel's centre and the supporting force up from the pivot,
   equal in length as the book draws them; τ = wr sin θ horizontal at the
   pivot, perpendicular to the axle; L from the pivot along the axle; the
   dotted horizontal circle its tip traces; L + ΔL a quarter second on,
   faint, and ΔL between the two tips · flow · the axle sweeps the cone at
   τ/(L sin θ) = wr/(Iω) about the vertical, counterclockwise seen from
   above for a flywheel turning counterclockwise seen from its top; the
   flywheel spins (drawn at one fiftieth of its rate); not spinning, the
   axle falls about the horizontal line of τ · must hold · (1) τ is
   horizontal and perpendicular to L at every instant, along (pivot → centre)
   × (weight); (2) ΔL is parallel to τ; (3) the tip of L stays on the dotted
   circle and L keeps its length; (4) the tilt does not change while it
   spins; (5) the sense of precession is ΔL's; (6) not spinning, it falls
   away from the vertical in the plane of the tilt, the angular momentum it
   gains lying along τ; (7) the precession period does not change with the
   tilt and grows with ω; (8) L and ΔL share a scale (0.0315 kg·m²/s =
   3.3 units) · read off the image · (a) w down at the centre and an equal
   arrow up at the pivot (the book labels both w; the text calls the upper
   one the supporting force), τ horizontal from the centre with a 90° mark
   to the axle, ω and "Direction of rotation" on the flywheel, L along the
   axle past its top, a dashed circle with ω_p; (b) L, L + ΔL from one point
   to a dashed circle, ΔL between their heads, ω_p counterclockwise. The
   gimbal rings of the book's drawing are left out: nothing in the argument
   uses them. The alt text says the torque acts "along the radius of the
   horizontal circular part"; in the image it is horizontal and
   perpendicular to the axle.

The pale L + ΔL of the gyroscope is named by the caption and under the pointer, since a label there ran into ΔL's at most phases.

Labels: every arrow carries its symbol at its head as page text that rides
with it (five or six a scene, clear of each other at the opening view),
since a scene of unnamed arrows cannot be read at first sight; bodies are
named under the pointer (rule 26.7).

Earlier notes that still hold: a change of sense in 10.37 does not cut (the
arrows run through nothing and the hand turns over); the bodies wear their
referents' colours and the arrows their categories'; where WebGL is missing
each stage says so.

Figure 10.41, Earth's axis precessing, sits inside the section's one problem
and travels on that problem's card as its `figure` field, as the chapter
config says, with the book's caption; it is not redrawn. No photograph in
the section.

Extra simulations (rule 15), considered and left:

- The motorcycle's handlebar (conceptual question 1): the same picture as
  the bicycle wheel with the rider's push for the woman's hands. Left.
- Earth's precession animated over 26,000 years: the gyroscope scene already
  sweeps the cone, and the Earth adds only a change of scale. Left.

None built.

## Exercises

- `cyu1` (fs-id1446925): the Check Your Understanding box, rotational
  kinetic energy is a scalar, inline after `gyroscope`, Understand, open,
  the book's answer; tagged `rotational-kinetic-energy` (10.4) and
  `right-hand-rule`.
- `ap1` (fs-id1645907): the globe and the cord, Apply, number 144 N·m·s
  from the book's key with the book's working as the solution; tagged
  `torque-sets-the-direction-of-angular-momentum` and
  `torque-changes-angular-momentum` (10.5).
- `ap2` (fs-id1533695): the fishing reel as a test of $\ktau\,\Delta t =
  \kdLang$, no key, kept as an open item with an AI-marked suggested
  approach, Create; tagged `torque-changes-angular-momentum` at full value
  and `torque-sets-the-direction-of-angular-momentum` at weight 2.
- `cq1` (fs-id2603246): the motorcycle's handlebar, Understand, AI
  approach; tagged `gyroscopic-precession` and
  `torque-sets-the-direction-of-angular-momentum`. The book prints this
  question word for word in 10.6 as well; it is set here, where the vector
  aspect it tests is introduced, and 10.6's notes say so.
- `cq2` (fs-id1972542): guidance gyroscopes under large forces, Understand,
  AI approach; tagged `gyroscopic-precession` and
  `torque-sets-the-direction-of-angular-momentum`.
- `p1` (fs-id350390): Earth's precession, Analyze, multi with the book's
  three keyed parts (5.64 × 10³³ kg·m²/s, 1.39 × 10²² N·m, 2.17 × 10¹⁵ N),
  Figure 10.41 on its card; tagged `gyroscopic-precession`,
  `torque-changes-angular-momentum` and `torque-sets-the-direction-of-
  angular-momentum`, with `torque` (9.2) at weight 1.
- Nothing left out: every problem of the section is keyed.
- No generated questions: every node has a book exercise.

## Views

- Formulas: the one equation, important.
- Definitions: the seven variables of the section; the one glossary term.
- Concept map: the three nodes with their edges into 3.2, 4.3, 6.1, 9.2,
  10.4 and 10.5.

## Colour

The page binds angular-momentum, torque, angular-rate and force, as the
chapter's `COLOR.md` lists for 10.7, and position for the $\kr$ of the
merry-go-round. Every figure draws $\kL$ or $\kdLang$; three draw $\ktau$;
two carry $\kw$ on a slider; three draw a force. The masses, the moment of
inertia $I$, the tilt $\theta$, the handle spacing and the elapsed time
$\Delta t$ stay in ink, since the page binds neither rotational inertia nor
time.

## Wanted at chapter level

- variables `L` → 10.7-right-hand-rule
- variables `ω` → 10.7-right-hand-rule
- variables `τ` → 10.7-torque-direction
- variables `ΔL_ang` → 10.7-torque-direction
- variables `Δt` → 10.7-torque-direction
- variables `F` → 10.7-torque-direction
- variables `r_curv` → 10.7-torque-direction
- equations `eq-torque-and-angular-momentum-vectors` → 10.7-torque-direction
- glossary `right-hand rule` → 10.7-right-hand-rule
- The variable row `r_curv` for 10.7 reuses the symbol whose key names a
  radius of curvature; the section's $r$ is the distance from the axis to
  the point of application, which 9.2's `r_lever` names. The text writes
  `\kr` as the row asks; the chapter pass may prefer `r_lever` and rewrite
  the row and the two places `\kr` appears (the merry-go-round readout and
  the text of `torque-direction`).
- 10.6's `exercise_notes` already say that the motorcycle's handlebar
  question (its third conceptual question, fs-id2578076) is printed again in
  10.7 and set there, which is right. They also say that 10.6's first
  conceptual question, the two collisions (fs-id1575956), is printed again
  in 10.7 and set there, which is not: 10.7 prints only two conceptual
  questions, the handlebar and the guidance gyroscope. That question is set
  nowhere; it tests conservation of angular momentum and belongs in 10.6 (or
  10.5) with an AI-marked suggested approach, and 10.6's notes want the
  sentence corrected.

Decided in the chapter pass (2026-09-14): every variable and equation anchor
above is written on its row. The glossary table has no `anchor` field in the
schema, so the glossary line is not applied. The row keeps `r_curv`: 10.3
and 10.6 use the same key for the same meaning, the distance from the axis to
the point where the force is applied or the disk strikes, so the chapter is
consistent with itself, both keys print as $r$ in the position hue, and
changing this one row would make 10.7 the odd page out; `\kr` stays in the
readout and the text. The two-collisions question is given its home in 10.6
as `cq1`, and 10.6's notes are corrected as this plan asked.
