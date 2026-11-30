/* Figures for section 10.4 Rotational Kinetic Energy: Work and Energy Revisited. Boots against the section's text article.
   Two of the four figures have a clock in them and register a cycle: the grindstone spins up from rest under a
   constant torque, and the three cans race down the ramp. The disk of Figure 10.17 and the helicopter's two
   energies only answer their sliders, so they are still pictures with no transport. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.4'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, choice, cycle, register, begin, line, arrow, dot, text, topline, vbracket, axes, labeller, pinned, hover } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const G = 9.80, TAU = 2 * Math.PI, RAD = Math.PI / 180;
/* three significant figures, never in exponent form */
const sig3 = (x) => { const s = Math.abs(x).toPrecision(3); return (x < 0 ? '−' : '') + (s.includes('e') ? String(Math.round(Number(s))) : s); };
/* a circle stroked and filled */
function disc(ctx, x, y, r, fill, stroke, w = 3) { ctx.save(); ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
/* a counterclockwise arc about (x, y) from the angle a0 to a1, both measured counterclockwise from +x as the page
   shows them, with an arrowhead at a1 when `head` is set: the sense of a turning, or a stretch of a rim */
function ccw(ctx, x, y, R, a0, a1, color, w = 4, head = false) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, R, -a0, -a1, true); ctx.stroke();
  if (head) {
    const hx = x + R * Math.cos(a1), hy = y - R * Math.sin(a1), tx = -Math.sin(a1), ty = -Math.cos(a1);
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(hx + tx * 15, hy + ty * 15); ctx.lineTo(hx - ty * 8, hy + tx * 8); ctx.lineTo(hx + ty * 8, hy - tx * 8); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
/* a rectangle hatched in a colour over a faint wash of it: the rotational share of an energy */
function hatch(ctx, x, y, w, h, color) {
  if (w <= 0 || h <= 0) return;
  ctx.save(); ctx.fillStyle = alpha(color, 0.18); ctx.fillRect(x, y, w, h); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); for (let s = x - h; s < x + w; s += 12) { ctx.moveTo(s, y + h); ctx.lineTo(s + h, y); } ctx.stroke(); ctx.restore();
}
/* a vertical bar on a fixed cap, solid or hatched; a value past the cap fills the bar and pins a hollow marker at the top */
function bar(ctx, x, w, base, top, v, cap, color, label, hatched) {
  const h = (Math.min(v, cap) / cap) * (base - top), y = base - h;
  if (hatched) hatch(ctx, x, y, w, h, color); else { ctx.save(); ctx.fillStyle = color; ctx.fillRect(x, y, w, h); ctx.restore(); }
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.restore();
  text(ctx, label, x + w / 2, base + 28, color, { size: 22, weight: 600, align: 'center' });
  if (v > cap) { dot(ctx, x + w / 2, top, color, false, 9); arrow(ctx, x + w / 2, top + 30, x + w / 2, top + 8, color, 3); }
  return y;
}
/* a vertical scale, ticks every `step` from 0 to cap, the unit on the top tick */
function vscale(ctx, x, base, top, cap, step, unit) {
  line(ctx, x, base, x, top, PAL.muted, 2);
  for (let v = 0; v <= cap + 1e-9; v += step) { const y = base - (v / cap) * (base - top); line(ctx, x - 8, y, x, y, PAL.muted, 2); text(ctx, fmt(v, 0) + (v === cap && unit ? ' ' + unit : ''), x - 14, y, PAL.muted, { size: 17, align: 'right' }); }
}
/* the shaded rectangle under a level line on a graph, the area that is the work: its top edge in the quantity's
   colour, the level carried on dashed to the right, and the two names kept clear of each other and of the lines */
function workArea(ctx, g, xv, yv, lineColor, levelName, W) {
  const { X, Y, box } = g, ce = C('energy'), x0 = X(0), x1 = X(xv), y0 = Y(0), y1 = Y(yv);
  if (xv > 0) { ctx.save(); ctx.fillStyle = alpha(ce, 0.3); ctx.fillRect(x0, y1, x1 - x0, y0 - y1); ctx.restore(); line(ctx, x1, y0, x1, y1, alpha(PAL.ink, 0.4), 2, [4, 8]); }
  line(ctx, x1, y1, box.r, y1, lineColor, 3, [10, 10]);
  line(ctx, x0, y1, x1, y1, lineColor, 5);
  dot(ctx, x1, y1, lineColor, true, 9);
  const high = y1 - box.t < 40;                                   /* the level is near the top of the box: its name goes under the line */
  text(ctx, levelName, box.r - 8, high ? y1 + 22 : y1 - 20, lineColor, { size: 20, weight: 600, align: 'right', bg: alpha(PAL.panel, 0.85) });
  const name = 'area = ' + fmt(W, 1) + ' J', wide = x1 - x0 > F.measure(ctx, name, { size: 20, weight: 600 }) + 24, tall = y0 - y1 > 44;
  if (wide && tall) text(ctx, name, (x0 + x1) / 2, (y0 + y1) / 2, ce, { size: 20, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.85) });
  else if (tall) text(ctx, name, x1 + 16, (y0 + y1) / 2 + (high ? 26 : 8), ce, { size: 20, weight: 600, bg: alpha(PAL.panel, 0.85) });
  else text(ctx, name, x0 + 12, y1 - 20, ce, { size: 20, weight: 600, bg: alpha(PAL.panel, 0.85) });
}

/* =====================================================================
   FIGURE 10.17: the disk turned by a force kept perpendicular to its
   radius. The point of application travels the arc Δs. Beside the disk
   the same work is two areas: net F by Δs, and net τ by θ. The radius
   trades width in the first for height in the second, which is the
   text's step of multiplying and dividing by r. The angle is the
   reader's choice, so the figure is still.
===================================================================== */
(function () {
  const d = sim('sim-disk-work', 620);
  const Fc = ctl(d.controls, { label: '\\kF', cls: 'force', min: 50, max: 400, step: 5, value: 200, unit: 'N', dec: 0, aria: 'net force at the rim' });
  const rc = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.1, max: 0.5, step: 0.005, value: 0.32, unit: 'm', dec: 3, aria: 'radius of the disk' });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 2, step: 0.01, value: 1, unit: 'rad', dec: 2, aria: 'angle turned through' });
  const hits = [];
  function draw() {
    const { ctx, H } = begin(d.c);
    const Fv = Fc.v, r = rc.v, t = th.v, tau = Fv * r, ds = r * t, W = tau * t;
    const cp = C('position'), cf = C('force'), ca = C('angle');
    const L = labeller(ctx, H);
    /* the disk, face on: its drawn radius runs 120 to 215 units over the slider's range */
    const cx = 340, cy = 335, R = 120 + ((r - 0.1) / 0.4) * 95, dr = F.ref('disk');
    disc(ctx, cx, cy, R, PAL.soft, dr, 3);
    ccw(ctx, cx, cy, 0.66 * R, 207 * RAD, 266 * RAD, alpha(PAL.ink, 0.45), 3, true);   /* the way the disk turns, as the book marks it */
    /* where the radius started, dashed, and where the push began, hollow */
    line(ctx, cx, cy, cx + R, cy, alpha(PAL.ink, 0.4), 2, [6, 8]);
    dot(ctx, cx + R, cy, cp, false, 8);
    /* the arc Δs along the rim, the angle θ at the axis, and the radius to the point of application */
    const px = cx + R * Math.cos(t), py = cy - R * Math.sin(t);
    if (t > 0.01) { ccw(ctx, cx, cy, R, 0, t, cp, 8); ccw(ctx, cx, cy, 58, 0, t, ca, 3); }
    line(ctx, cx, cy, px, py, cp, 4);
    dot(ctx, cx, cy, dr, true, 7);
    const ux = -Math.sin(t), uy = -Math.cos(t);                  /* along the rim, the way the disk turns */
    L.block(cx - 30, cy - 62, cx + 62, cy + 12);
    text(ctx, 'θ = ' + fmt(t, 2) + ' rad', cx - 18, cy, ca, { size: 22, weight: 600, align: 'right' });   /* beside the axis, on the side the angle does not open */
    text(ctx, 'r = ' + fmt(r, 3) + ' m', cx + R / 2 + 8, cy + 26, cp, { size: 22, weight: 600, align: 'center' });   /* under the starting radius, where the book letters it */
    L.block(cx + R / 2 - 70, cy + 12, cx + R / 2 + 86, cy + 40);
    const am = t / 2; L.add('Δs = ' + fmt(ds, 3) + ' m', cx + R * Math.cos(am), cy - R * Math.sin(am), Math.cos(am), -Math.sin(am), cp, 22, 24);
    /* the net force, tangent to the rim at the point of application: perpendicular to the radius at every angle */
    const Lf = 36 + Fv * 0.2;
    arrow(ctx, px, py, px + ux * Lf, py + uy * Lf, cf, 5);
    L.add('net F = ' + fmt(Fv, 0) + ' N', px + ux * Lf, py + uy * Lf, ux, uy, cf, 22, 20);
    dot(ctx, px, py, cf, true, 8);
    /* the same work twice. Axes fixed at the slider maxima: Δs to 0.50 m × 2 rad = 1.0 m and F to 400 N above,
       θ to 2 rad and τ to 400 N × 0.50 m = 200 N·m below. */
    const g1 = axes(ctx, { l: 850, r: 1330, t: 96, b: 256 }, [0, 1], [0, 400], { xl: 'Δs (m)', xc: cp, yl: 'net F (N)', yc: cf, nx: 4, ny: 4 });
    workArea(ctx, g1, ds, Fv, cf, 'net F = ' + fmt(Fv, 0) + ' N', W);
    const g2 = axes(ctx, { l: 850, r: 1330, t: 386, b: 546 }, [0, 2], [0, 200], { xl: 'θ (rad)', xc: ca, yl: 'net τ (N·m)', yc: C('torque'), nx: 4, ny: 4 });
    workArea(ctx, g2, t, tau, C('torque'), 'net τ = rF = ' + fmt(tau, 1) + ' N·m', W);
    L.flush();
    hits.length = 0;
    hits.push({ x: cx - 0.66 * R * 0.7, y: cy + 0.66 * R * 0.7, r: 30, name: 'the way the disk turns' }, { x: cx + R, y: cy, r: 16, name: 'where the push began' }, { x: px, y: py, r: 16, name: 'where the force acts now' }, { x: cx, y: cy, r: 14, name: 'the axis' });
    tex(d.readout, `\\text{net}\\;\\kW = (\\text{net}\\;\\kF)\\kds = (${fmt(Fv, 0)}\\ \\text{N})(${fmt(ds, 3)}\\ \\text{m}) = ${fmt(W, 1)}\\ \\text{J} \\\\ `
      + `\\text{net}\\;\\kW = (\\text{net}\\;\\ktau)\\ktheta = (${fmt(tau, 1)}\\ \\text{N}\\cdot\\text{m})(${fmt(t, 2)}\\ \\text{rad}) = ${fmt(W, 1)}\\ \\text{J}`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 10.19: the large grindstone of Example 10.8. The stone starts
   from rest and turns under the constant torque of the hand on its edge.
   Beside it the work done so far is a straight line against the angle
   and the stone's kinetic energy is a point that rides on it; under that
   the angular velocity climbs as a curve. The mass moves only the curve.
   One spin-up per loop, so the figure gets the transport.
===================================================================== */
(function () {
  const d = sim('sim-grindstone', 640);
  const Fc = ctl(d.controls, { label: '\\kF', cls: 'force', min: 100, max: 300, step: 5, value: 200, unit: 'N', dec: 0, onInput: reset, aria: 'force at the edge' });
  const rc = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.2, max: 0.4, step: 0.005, value: 0.32, unit: 'm', dec: 3, onInput: reset, aria: 'radius of the grindstone' });
  const Mc = ctl(d.controls, { label: '\\kM', cls: 'mass', min: 40, max: 130, step: 0.5, value: 85, unit: 'kg', dec: 1, onInput: reset, aria: 'mass of the grindstone' });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0.25, max: 1.25, step: 0.01, value: 1, unit: 'rad', dec: 2, onInput: reset, aria: 'angle the push lasts' });
  /* the model: a uniform disk of radius r pushed at its edge with F, starting from rest */
  const model = () => { const tau = Fc.v * rc.v, I = 0.5 * Mc.v * rc.v * rc.v, a = tau / I; return { tau, I, a, T: Math.sqrt((2 * th.v) / a) }; };
  const cy = cycle(() => model().T, 1.4);
  function reset() { cy.reset(); }
  const hits = [];
  function draw() {
    const { ctx, H } = begin(d.c);
    const m = model(), t = Math.min(cy.now(), m.T), done = t >= m.T - 1e-9;
    const phi = done ? th.v : 0.5 * m.a * t * t, w = m.a * t, W = m.tau * phi, KE = 0.5 * m.I * w * w, wEnd = m.a * m.T, WEnd = m.tau * th.v;
    const cp = C('position'), cf = C('force'), ca = C('angle'), ce = C('energy'), cw = C('angular-rate');
    const L = labeller(ctx, H); L.block(0, 0, 1400, 68);
    /* the stone, face on, on its stand; its drawn radius runs 120 to 190 units over the slider's range */
    const cx = 370, cyy = 372, R = 120 + ((rc.v - 0.2) / 0.2) * 70, ground = 606, gr = F.ref('grindstone');
    line(ctx, 110, ground, 630, ground, PAL.muted, 3);
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - 96, ground); ctx.lineTo(cx - 22, cyy); ctx.lineTo(cx + 22, cyy); ctx.lineTo(cx + 96, ground); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    disc(ctx, cx, cyy, R, PAL.soft, gr, 4);
    /* marks on the stone turn with it, so the turning can be seen */
    for (let k = 0; k < 6; k++) { const a = phi + (k * TAU) / 6 + 0.5; line(ctx, cx + 0.55 * R * Math.cos(a), cyy - 0.55 * R * Math.sin(a), cx + (R - 10) * Math.cos(a), cyy - (R - 10) * Math.sin(a), alpha(PAL.muted, 0.6), 2); }
    /* where the push began, dashed, at the top of the stone as the book draws the hand; the angle turned since; the radius to the hand */
    const a = Math.PI / 2 + phi, px = cx + R * Math.cos(a), py = cyy - R * Math.sin(a), ux = -Math.sin(a), uy = -Math.cos(a), ox = Math.cos(a), oy = -Math.sin(a);
    line(ctx, cx, cyy, cx, cyy - R, alpha(PAL.ink, 0.4), 2, [6, 8]);
    if (phi > 0.01) { ccw(ctx, cx, cyy, 62, Math.PI / 2, a, ca, 3); ccw(ctx, cx, cyy, R, Math.PI / 2, a, cp, 7); }
    if (phi > 0.22) { const b = Math.PI / 2 + phi / 2; text(ctx, 'θ', cx + 82 * Math.cos(b), cyy - 82 * Math.sin(b), ca, { size: 24, weight: 600, align: 'center' }); }
    line(ctx, cx, cyy, px, py, cp, 4);
    L.add('r = ' + fmt(rc.v, 3) + ' m', cx + 0.6 * R * Math.cos(a), cyy - 0.6 * R * Math.sin(a), ux, uy, cp, 22, 18);
    disc(ctx, cx, cyy, 13, PAL.panel, gr, 3);
    /* the angular velocity so far: an arc under the axle that lengthens as the stone speeds up */
    if (w > 0.05) ccw(ctx, cx, cyy, 34, 200 * RAD, (200 + 40 + 100 * Math.min(1, w / 15)) * RAD, cw, 4, true);
    text(ctx, 'ω = ' + fmt(w, 2) + ' rad/s', cx, cyy + 62, cw, { size: 22, weight: 600, align: 'center', bg: alpha(PAL.soft, 0.9) });
    /* the hand lies flat on the rim and rides round with it, wrist behind the push, as the book draws it */
    const hs = 1.15;
    F.hand(ctx, px + ux * 50 * hs + ox * 14, py + uy * 50 * hs + oy * 14, { aim: [-ux, -uy], view: 'back', curl: 0.15, thumb: 'along', s: hs, color: F.ref('person') });
    L.block(px - 70, py - 70, px + 70, py + 70);
    /* the force at the hand, along the rim the way the stone turns */
    const Lf = 50 + Fc.v * 0.3, fx = px + ox * 10, fy = py + oy * 10;
    arrow(ctx, fx, fy, fx + ux * Lf, fy + uy * Lf, cf, 5);
    L.add('F = ' + fmt(Fc.v, 0) + ' N', fx + ux * Lf, fy + uy * Lf, ux, uy, cf, 22, 18);
    dot(ctx, px, py, cf, true, 7);
    /* the two graphs share the angle axis, 0 to 1.25 rad (the slider's maximum). Energy to 150 J: 300 N × 0.40 m × 1.25 rad
       is 150 J. Angular velocity to 15 rad/s: 300 N at 0.20 m on 40 kg through 1.25 rad gives 13.7. Never rescaled. */
    const g1 = axes(ctx, { l: 830, r: 1270, t: 150, b: 316 }, [0, 1.25], [0, 150], { yl: 'energy (J)', yc: ce, nx: 5, ny: 3 });
    const g2 = axes(ctx, { l: 830, r: 1270, t: 400, b: 566 }, [0, 1.25], [0, 15], { xl: 'θ (rad)', xc: ca, yl: 'ω (rad/s)', yc: cw, nx: 5, ny: 3 });
    const fW = (x) => m.tau * x, fw = (x) => Math.sqrt((2 * m.tau * x) / m.I);
    line(ctx, g1.X(phi), g1.Y(W), g2.X(phi), g2.box.b, alpha(PAL.ink, 0.35), 2, [4, 8]);
    F.plot(ctx, g1, fW, alpha(ce, 0.4), { w: 3, x: [0, th.v] });
    F.plot(ctx, g2, fw, alpha(cw, 0.4), { w: 3, x: [0, th.v] });
    if (phi > 0.005) { F.plot(ctx, g1, fW, ce, { w: 5, x: [0, phi] }); F.plot(ctx, g2, fw, cw, { w: 5, x: [0, phi] }); }
    dot(ctx, g1.X(th.v), g1.Y(WEnd), ce, false, 9); dot(ctx, g2.X(th.v), g2.Y(wEnd), cw, false, 9);
    dot(ctx, g1.X(phi), g1.Y(KE), ce, true, 10); dot(ctx, g2.X(phi), g2.Y(w), cw, true, 10);
    /* what the run ends on, written beside its end */
    const endTag = (g, yv, s, c) => text(ctx, s, g.X(th.v) + 16, g.Y(yv), c, { size: 20, weight: 600, bg: alpha(PAL.panel, 0.85) });   /* the run stops at this point, so the space to its right is clear */
    endTag(g1, WEnd, fmt(WEnd, 1) + ' J', ce); endTag(g2, wEnd, fmt(wEnd, 2) + ' rad/s', cw);
    F.legend(ctx, g1, [{ s: 'net W so far', color: ce, w: 5 }, { s: 'KE_{rot}', color: ce, kind: 'dot' }], { corner: 'above', size: 18 });
    L.flush();
    hits.length = 0;
    hits.push({ x: px + ux * 30, y: py + uy * 30, r: 50, name: 'the person’s hand' }, { x: cx, y: cyy, r: 16, name: 'the axle' }, { x: cx, y: cyy - R / 2, r: 14, name: 'where the push began' }, { x: cx, y: (cyy + R + ground) / 2, r: 20, name: 'the stand' },
      { x: g1.X(th.v), y: g1.Y(WEnd), r: 14, name: 'the end of the push' }, { x: g2.X(th.v), y: g2.Y(wEnd), r: 14, name: 'the end of the push' });
    topline(ctx, t < 1e-9 ? 'The stone is at rest and the hand is about to push.'
      : done ? 'After ' + fmt(m.T, 2) + ' s the stone has turned through ' + fmt(th.v, 2) + ' rad and spins at ' + fmt(wEnd, 2) + ' rad/s.'
      : 'After ' + fmt(t, 2) + ' s the stone has turned through ' + fmt(phi, 2) + ' rad and spins at ' + fmt(w, 2) + ' rad/s.');
    tex(d.readout, `\\kI = \\tfrac{1}{2}\\kM\\kr^2 = \\tfrac{1}{2}(${fmt(Mc.v, 1)}\\ \\text{kg})(${fmt(rc.v, 3)}\\ \\text{m})^2 = ${fmt(m.I, 3)}\\ \\text{kg}\\cdot\\text{m}^2 \\\\ `
      + `\\text{net}\\;\\kW = (\\text{net}\\;\\ktau)\\ktheta = (${fmt(m.tau, 1)}\\ \\text{N}\\cdot\\text{m})(${fmt(phi, 2)}\\ \\text{rad}) = ${fmt(W, 1)}\\ \\text{J} \\\\ `
      + `\\kKErot = \\tfrac{1}{2}\\kI\\kw^2 = \\tfrac{1}{2}(${fmt(m.I, 3)}\\ \\text{kg}\\cdot\\text{m}^2)(${fmt(w, 2)}\\ \\text{rad/s})^2 = ${fmt(KE, 1)}\\ \\text{J}`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => model().T / 5), draw });
})();

/* =====================================================================
   SIM: the two kinetic energies of a rescue helicopter, Example 10.9. The
   craft is seen from above, as part (a) of Figure 10.20 draws it, its
   four blades to their length. The rotational energy of the blades
   stands beside the translational energy of the whole craft, and a
   height scale shows how far the blades' energy alone could lift it. A
   comparison at one moment, so still.
===================================================================== */
(function () {
  const d = sim('sim-helicopter', 610);
  const MB = 50.0;   /* kg, the mass of one blade, the example's */
  const CAP = 1600;  /* kJ; the bars' fixed cap: 400 rpm with 5.00 m blades is 1462 kJ, 2000 kg at 40.0 m/s is 1600 kJ */
  const HMAX = 200;  /* m; the height scale's fixed top: 1462 kJ lifts 800 kg through 186 m */
  const KErot = () => { const w = (rpm.v * TAU) / 60, I = (4 * MB * ell.v * ell.v) / 3; return 0.5 * I * w * w; };
  const rpm = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 100, max: 400, step: 10, value: 300, unit: 'rpm', dec: 0, aria: 'rotor speed' });
  const ell = ctl(d.controls, { label: '\\ell', cls: 'position', min: 3, max: 5, step: 0.05, value: 4, unit: 'm', dec: 2, aria: 'blade length' });
  const mc = ctl(d.controls, { label: '\\km', cls: 'mass', min: 800, max: 2000, step: 50, value: 1000, unit: 'kg', dec: 0, aria: 'loaded mass' });
  const vc = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 0, max: 40, step: 0.1, value: 20, unit: 'm/s', dec: 1, aria: 'flight speed',
    specials: [{ at: () => { const v = Math.sqrt((2 * KErot()) / mc.v); return v <= 40 ? v : null; }, label: 'as much energy in flight as in the blades' }] });
  const hits = [];
  function draw() {
    const { ctx, H } = begin(d.c);
    const w = (rpm.v * TAU) / 60, I = (4 * MB * ell.v * ell.v) / 3, KEr = 0.5 * I * w * w, KEt = 0.5 * mc.v * vc.v * vc.v, h = KEr / (mc.v * G);
    const cp = C('position'), ce = C('energy'), cw = C('angular-rate'), cv = C('velocity');
    const hc = F.ref('helicopter'), bl = F.ref('blades');
    /* the helicopter from above, nose to the right; 34 units to the metre, so the rotor grows with the blade length */
    const cx = 300, cy = 356, S = 34, Rb = S * ell.v;
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = hc; ctx.fillStyle = PAL.soft; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 40, cy - 62); ctx.lineTo(cx + 62, cy - 62); ctx.moveTo(cx - 40, cy + 62); ctx.lineTo(cx + 62, cy + 62);                 /* the skids */
    ctx.moveTo(cx - 14, cy - 62); ctx.lineTo(cx - 14, cy + 62); ctx.moveTo(cx + 40, cy - 62); ctx.lineTo(cx + 40, cy + 62); ctx.stroke();                     /* and their struts */
    ctx.beginPath(); ctx.moveTo(cx - 60, cy - 14); ctx.lineTo(cx - 236, cy - 6); ctx.lineTo(cx - 236, cy + 6); ctx.lineTo(cx - 60, cy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();   /* the tail boom */
    ctx.beginPath(); ctx.moveTo(cx - 224, cy - 30); ctx.lineTo(cx - 224, cy + 30); ctx.stroke();                                                               /* the tail plane */
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 250, cy - 16); ctx.lineTo(cx - 222, cy - 16); ctx.stroke(); ctx.lineWidth = 3;                         /* the tail rotor, edge on */
    ctx.beginPath(); ctx.moveTo(cx + 96, cy); ctx.bezierCurveTo(cx + 96, cy - 34, cx + 40, cy - 44, cx - 10, cy - 40); ctx.bezierCurveTo(cx - 48, cy - 36, cx - 70, cy - 22, cx - 70, cy);
    ctx.bezierCurveTo(cx - 70, cy + 22, cx - 48, cy + 36, cx - 10, cy + 40); ctx.bezierCurveTo(cx + 40, cy + 44, cx + 96, cy + 34, cx + 96, cy); ctx.closePath(); ctx.fill(); ctx.stroke();   /* the cabin */
    ctx.fillStyle = alpha(hc, 0.22); ctx.beginPath(); ctx.moveTo(cx + 90, cy); ctx.bezierCurveTo(cx + 90, cy - 26, cx + 62, cy - 34, cx + 44, cy - 32); ctx.lineTo(cx + 44, cy + 32); ctx.bezierCurveTo(cx + 62, cy + 34, cx + 90, cy + 26, cx + 90, cy); ctx.closePath(); ctx.fill();   /* the windscreen */
    ctx.restore();
    /* the circle the blade tips sweep, and the four blades from the hub, one along the book's lettered blade */
    ctx.save(); ctx.strokeStyle = alpha(bl, 0.35); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.arc(cx, cy, Rb, 0, TAU); ctx.stroke(); ctx.restore();
    const A0 = 22 * RAD;
    for (let k = 0; k < 4; k++) {
      const a = A0 + (k * Math.PI) / 2, ux = Math.cos(a), uy = -Math.sin(a), nx = -uy, ny = ux;
      ctx.save(); ctx.fillStyle = alpha(bl, 0.3); ctx.strokeStyle = bl; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + nx * 5, cy + ny * 5); ctx.lineTo(cx + ux * Rb + nx * 11, cy + uy * Rb + ny * 11); ctx.lineTo(cx + ux * Rb - nx * 11, cy + uy * Rb - ny * 11); ctx.lineTo(cx - nx * 5, cy - ny * 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    disc(ctx, cx, cy, 9, bl, bl, 2);
    text(ctx, 'ℓ = ' + fmt(ell.v, 2) + ' m', cx + (Rb + 16) * Math.cos(A0), cy - (Rb + 16) * Math.sin(A0) - 6, cp, { size: 22, weight: 600 });
    /* the turning, counterclockwise as the book's arrows show it */
    ccw(ctx, cx, cy, Rb + 20, 126 * RAD, 158 * RAD, cw, 4, true); ccw(ctx, cx, cy, Rb + 20, 306 * RAD, 338 * RAD, cw, 4, true);
    text(ctx, 'ω = ' + fmt(rpm.v, 0) + ' rpm = ' + fmt(w, 1) + ' rad/s', cx, cy - Rb - 44, cw, { size: 22, weight: 600, align: 'center' });
    /* the flight velocity, from beyond the blade tips */
    const vx = cx + 5 * S + 24;
    if (vc.v > 0) { arrow(ctx, vx, cy, vx + 16 + vc.v * 2.2, cy, cv, 5); }
    text(ctx, 'v = ' + fmt(vc.v, 1) + ' m/s', vx, cy + 30, cv, { size: 22, weight: 600 });
    F.rich(ctx, ['m = ', [fmt(mc.v, 0) + ' kg', C('mass')], ', four blades of ', [fmt(MB, 1) + ' kg', C('mass')]], cx, cy + Rb + 44, { size: 20, align: 'center' });
    /* the two energies on one fixed cap */
    const base = 510, top = 130;
    vscale(ctx, 730, base, top, CAP, 400, 'kJ');
    const y1 = bar(ctx, 772, 110, base, top, KEr / 1000, CAP, ce, 'KE_{rot}', true);
    const y2 = bar(ctx, 922, 110, base, top, KEt / 1000, CAP, ce, 'KE_{trans}', false);
    text(ctx, sig3(KEr / 1000) + ' kJ', 827, y1 - 22, ce, { size: 22, weight: 600, align: 'center', bg: PAL.panel });
    text(ctx, sig3(KEt / 1000) + ' kJ', 977, y2 - 22, ce, { size: 22, weight: 600, align: 'center', bg: PAL.panel });
    text(ctx, 'the blades', 827, base + 56, bl, { size: 18, align: 'center' }); text(ctx, 'the whole craft', 977, base + 56, hc, { size: 18, align: 'center' });
    /* the height the blades' energy could lift the craft, on a fixed scale with the overflow pinned */
    const sx = 1180, box = { l: sx - 40, r: sx + 160, t: top, b: base }, Y = (v) => base - (v / HMAX) * (base - top), X = () => sx;
    line(ctx, sx - 30, base, sx + 150, base, PAL.muted, 3);
    line(ctx, sx, base, sx, top, PAL.muted, 2);
    for (let v = 0; v <= HMAX + 1e-9; v += 50) { line(ctx, sx - 8, Y(v), sx + 8, Y(v), PAL.muted, 2); text(ctx, fmt(v, 0) + (v === HMAX ? ' m' : ''), sx - 16, Y(v), PAL.muted, { size: 17, align: 'right' }); }
    text(ctx, 'how high the blades could lift it', sx + 30, top - 34, cp, { size: 18, weight: 600, align: 'center' });
    const p = pinned(ctx, box, X, Y, 0, h, cp);
    line(ctx, sx, base, sx, p.y, cp, 6);
    if (!p.out) F.helicopterSide(ctx, sx + 62, p.y - 4, 0.4, hc);
    text(ctx, 'h = ' + sig3(h) + ' m', sx + 22, p.out ? p.y + 26 : p.y + 34, cp, { size: 22, weight: 600, bg: PAL.panel });
    hits.length = 0;
    hits.push({ x: cx, y: cy, r: 60, name: 'the helicopter, seen from above' }, { x: cx - 150, y: cy, r: 40, name: 'the tail boom' }, { x: cx + 0.6 * Rb * Math.cos(A0), y: cy - 0.6 * Rb * Math.sin(A0), r: 26, name: 'one of the four blades' },
      { x: cx - Rb, y: cy, r: 14, name: 'the circle the blade tips sweep' }, { x: sx + 62, y: p.y - 20, r: 40, name: 'the helicopter, lifted by the blades’ energy' });
    topline(ctx, 'Flying at ' + fmt(vc.v, 1) + ' m/s, the whole helicopter has ' + sig3(KEt / KEr) + ' times the kinetic energy its blades hold at ' + fmt(rpm.v, 0) + ' rpm.');
    tex(d.readout, `\\kKErot = \\tfrac{1}{2}\\kI\\kw^2 = \\tfrac{1}{2}(${fmt(I, 0)}\\ \\text{kg}\\cdot\\text{m}^2)(${fmt(w, 1)}\\ \\text{rad/s})^2 = ${sig3(KEr / 1000)}\\ \\text{kJ} \\\\ `
      + `\\kKEtrans = \\tfrac{1}{2}\\km\\kv^2 = \\tfrac{1}{2}(${fmt(mc.v, 0)}\\ \\text{kg})(${fmt(vc.v, 1)}\\ \\text{m/s})^2 = ${sig3(KEt / 1000)}\\ \\text{kJ} \\\\ `
      + `\\kh = \\frac{\\kKErot}{\\km\\kg} = \\frac{${sig3(KEr / 1000)}\\ \\text{kJ}}{(${fmt(mc.v, 0)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)} = ${sig3(h)}\\ \\text{m}`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 10.21: three cans of soup race down one ramp, drawn obliquely as
   the book draws it so that the lanes lie side by side, each can's round
   end faces the reader and a lead is a distance to the right. The first
   slides, the second holds thin soup so that only the can's wall turns, and the third holds thick soup
   that turns with the can, or a body of the reader's choice. A bar for
   each can divides its starting energy into translational, rotational
   and what is still potential. A race has a start and a finish, so the
   figure gets the transport.
===================================================================== */
(function () {
  const d = sim('sim-cans-race', 720);
  const hc = ctl(d.controls, { label: '\\kh', cls: 'position', min: 1, max: 2.5, step: 0.05, value: 2, unit: 'm', dec: 2, onInput: reset, aria: 'height of the ramp' });
  const BODIES = { cylinder: { beta: 0.5, name: 'thick soup', frac: '\\tfrac{1}{2}' }, hoop: { beta: 1, name: 'hoop', frac: '1' }, shell: { beta: 2 / 3, name: 'spherical shell', frac: '\\tfrac{2}{3}' }, sphere: { beta: 0.4, name: 'solid sphere', frac: '\\tfrac{2}{5}' } };
  const pick = choice(d.controls, { label: '\\text{third lane}', options: [{ value: 'cylinder', label: 'thick soup' }, { value: 'hoop', label: 'hoop' }, { value: 'shell', label: 'spherical shell' }, { value: 'sphere', label: 'solid sphere' }], value: 'cylinder', aria: 'what rolls in the third lane', onInput: reset });
  const CANS = ['sliding-can', 'thin-can', 'thick-can'];
  const M = 0.75;              /* kg, the can of Example 10.10 */
  const THIN = 0.1;            /* the share of the mass in the wall of the thin-soup can, which turns as a hoop while the soup does not */
  const SL = 22 * RAD, SN = Math.sin(SL), CS = Math.cos(SL);   /* the ramp as drawn; the speeds at the bottom do not depend on it */
  const U = 100, DX = 0, DY = -90, LAND = 56, CR = 30;         /* units per metre of height, a lane's step into the page, the landing, the drawn can */
  const lanes = () => { const b3 = BODIES[pick.value]; return [{ beta: 0, name: 'slides', kind: 'slide' }, { beta: THIN, name: 'thin soup', kind: 'thin' }, { beta: b3.beta, name: b3.name, kind: pick.value, frac: b3.frac }]; };
  /* the model: each can runs the ramp of length L = h / sin(slope) from rest with a = g sin(slope) / (1 + β), β = I / mR² */
  function model() {
    const Lm = hc.v / SN, ls = lanes().map((l) => { const a = (G * SN) / (1 + l.beta); return { ...l, a, T: Math.sqrt((2 * Lm) / a), vf: Math.sqrt((2 * G * hc.v) / (1 + l.beta)) }; });
    return { Lm, ls, T: Math.max(...ls.map((l) => l.T)), E: M * G * hc.v };
  }
  const cy = cycle(() => model().T, 1.6);
  function reset() { cy.reset(); }
  /* marks round a wall, turned through phi: they show a wall turning */
  function ticks(ctx, x, y, r0, r1, phi, color, n = 6) {
    for (let k = 0; k < n; k++) { const a = phi + (k * TAU) / n; line(ctx, x + r0 * Math.cos(a), y + r0 * Math.sin(a), x + r1 * Math.cos(a), y + r1 * Math.sin(a), color, k ? 2 : 4); }
  }
  /* one body on the ramp: (x, y) the middle of the lane on the surface, phi how far it has turned (clockwise on the page) */
  function body(ctx, x, y, phi, color, kind) {
    const nx = SN, ny = -CS, up = -Math.PI / 2;
    if (kind === 'sphere' || kind === 'shell') {
      const cx = x + nx * CR, cyy = y + ny * CR;
      disc(ctx, cx, cyy, CR, PAL.panel, color, 3); disc(ctx, cx, cyy, CR, alpha(color, 0.14), color, 3);
      if (kind === 'shell') { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, cyy, CR * 0.74, 0, TAU); ctx.stroke(); ctx.restore(); ticks(ctx, cx, cyy, CR * 0.78, CR - 2, up + phi, color); }
      else { for (const q of [0, Math.PI / 2]) line(ctx, cx - (CR - 3) * Math.cos(up + phi + q), cyy - (CR - 3) * Math.sin(up + phi + q), cx + (CR - 3) * Math.cos(up + phi + q), cyy + (CR - 3) * Math.sin(up + phi + q), color, q ? 2 : 4); }
      return [cx, cyy];
    }
    /* a can lying across the lane: its far end, its side, then the near end that faces the reader */
    const x0 = x + nx * CR - 0.12 * DX, y0 = y + ny * CR - 0.12 * DY, x1 = x0 + 0.24 * DX, y1 = y0 + 0.24 * DY;
    const dl = Math.hypot(DX, DY), wx = -DY / dl, wy = DX / dl, aw = Math.atan2(wy, wx);
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    const side = () => { ctx.beginPath(); ctx.moveTo(x0 + wx * CR, y0 + wy * CR); ctx.lineTo(x1 + wx * CR, y1 + wy * CR); ctx.arc(x1, y1, CR, aw, aw - Math.PI, true); ctx.lineTo(x0 - wx * CR, y0 - wy * CR); ctx.closePath(); };
    side(); ctx.fill(); ctx.fillStyle = alpha(color, 0.3); side(); ctx.fill(); ctx.stroke(); ctx.restore();
    disc(ctx, x0, y0, CR, PAL.panel, color, 3);
    if (kind === 'slide') { line(ctx, x0, y0, x0, y0 - CR + 4, color, 4); dot(ctx, x0, y0, color, true, 4); }               /* a mark that stays upright: the can does not turn */
    else if (kind === 'thin') { disc(ctx, x0, y0, CR * 0.7, alpha(color, 0.16), color, 2); line(ctx, x0, y0, x0, y0 - CR * 0.7 + 3, color, 4); dot(ctx, x0, y0, color, true, 4); ticks(ctx, x0, y0, CR * 0.74, CR - 2, up + phi, color); }   /* the soup stays upright, the wall turns */
    else if (kind === 'hoop') { disc(ctx, x0, y0, CR * 0.74, alpha(PAL.ink, 0.12), color, 2); ticks(ctx, x0, y0, CR * 0.78, CR - 2, up + phi, color); }   /* an open ring */
    else { disc(ctx, x0, y0, CR, alpha(color, 0.16), color, 3); for (let k = 0; k < 3; k++) { const a = up + phi + (k * TAU) / 3; line(ctx, x0, y0, x0 + (CR - 3) * Math.cos(a), y0 + (CR - 3) * Math.sin(a), color, k ? 2 : 4); } dot(ctx, x0, y0, color, true, 4); }   /* soup and can turn as one */
    return [x0, y0];
  }
  const hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const m = model(), t = cy.now(), done = t >= m.T - 1e-9;
    const cp = C('position'), ce = C('energy'), cv = C('velocity');
    /* the ramp: h is to scale (100 units to the metre) at 22°, seen from in front and above so that the lanes stack up the
       page and a can's lead is its distance to the right; centred in the left of the stage with its bracket */
    const rise = U * hc.v, run = rise / Math.tan(SL), total = 150 + LAND + run + 3 * DX + 84;
    const xL = 30 + (930 - total) / 2 + 150, xA = xL + LAND, xB = xA + run, yB = 664, yA = yB - rise;
    const quad = (pts, fill) => { ctx.save(); ctx.fillStyle = fill; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
    line(ctx, 40, yB, 950, yB, PAL.muted, 2);
    quad([[xL, yA], [xA, yA], [xA + 3 * DX, yA + 3 * DY], [xL + 3 * DX, yA + 3 * DY]], PAL.soft);
    quad([[xA, yA], [xB, yB], [xB + 3 * DX, yB + 3 * DY], [xA + 3 * DX, yA + 3 * DY]], PAL.soft);
    quad([[xL, yA], [xA, yA], [xB, yB], [xL, yB]], PAL.soft); quad([[xL, yA], [xA, yA], [xB, yB], [xL, yB]], alpha(PAL.muted, 0.28));   /* the ramp's near side, darker than its top */
    for (const k of [1, 2]) { line(ctx, xA + k * DX, yA + k * DY, xB + k * DX, yB + k * DY, alpha(PAL.ink, 0.3), 2, [6, 8]); line(ctx, xL + k * DX, yA + k * DY, xA + k * DX, yA + k * DY, alpha(PAL.ink, 0.3), 2, [6, 8]); }
    vbracket(ctx, xL - 26, yA, yB, cp, 'h = ' + fmt(hc.v, 2) + ' m', -1);
    /* the cans, the far lane first */
    const drawnL = Math.hypot(run, rise), state = m.ls.map((l) => { const tt = Math.min(t, l.T), fin = t >= l.T - 1e-9, s = fin ? m.Lm : 0.5 * l.a * tt * tt, v = fin ? l.vf : l.a * tt; return { s, v, fin }; });
    hits.length = 0;
    for (let i = 2; i >= 0; i--) {
      const l = m.ls[i], f = state[i].s / m.Lm, col = F.ref(CANS[i]);
      const [hx, hy] = body(ctx, xA + f * run + (i + 0.5) * DX, yA + f * rise + (i + 0.5) * DY, l.beta > 0 ? (f * drawnL) / CR : 0, col, l.kind);
      hits.push({ x: hx, y: hy, r: CR + 6, name: i === 0 ? 'can 1, which slides without turning' : i === 1 ? 'can 2, thin soup: only the can’s wall turns' : 'lane 3, the ' + l.name + (l.kind === 'cylinder' ? ': soup and can turn together' : '') });
      text(ctx, String(i + 1), xB + (i + 0.5) * DX + 64, yB + (i + 0.5) * DY, col, { size: 24, weight: 600, align: 'center' });
    }
    /* a bar for each can: its mgh divided, at this instant, into translational, rotational and what is still potential */
    const bx = 1000, bw = 340, bh = 40, k = bw / m.E;
    m.ls.forEach((l, i) => {
      const yc = 250 + i * 165, by = yc - 14, col = F.ref(CANS[i]), v = state[i].v;
      const KEt = 0.5 * M * v * v, KEr = l.beta * KEt, wT = KEt * k, wR = KEr * k;
      text(ctx, String(i + 1) + '  ' + l.name, bx, yc - 38, col, { size: 22, weight: 600 });
      text(ctx, 'v = ' + fmt(v, 2) + ' m/s', bx + bw, yc - 38, cv, { size: 22, weight: 600, align: 'right' });
      ctx.save(); ctx.fillStyle = ce; ctx.fillRect(bx, by, wT, bh); ctx.restore();
      hatch(ctx, bx + wT, by, wR, bh, ce);
      ctx.save(); ctx.strokeStyle = ce; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh); ctx.restore();
      if (wT > 1 && wT < bw - 1) line(ctx, bx + wT, by, bx + wT, by + bh, ce, 3);
      if (wR > 1 && wT + wR < bw - 1) line(ctx, bx + wT + wR, by, bx + wT + wR, by + bh, ce, 3);
      const pct = (e) => fmt((100 * e) / m.E, 0) + '%', wP = bw - wT - wR;
      if (wT > 62) text(ctx, pct(KEt), bx + wT / 2, by + bh / 2, PAL.panel, { size: 18, weight: 600, align: 'center' });
      if (wR > 62) text(ctx, pct(KEr), bx + wT + wR / 2, by + bh / 2, ce, { size: 18, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.85) });
      if (wP > 62) text(ctx, pct(Math.max(0, m.E - KEt - KEr)), bx + wT + wR + wP / 2, by + bh / 2, ce, { size: 18, weight: 600, align: 'center' });
      if (state[i].fin && t > 0) text(ctx, 'at the bottom after ' + fmt(l.T, 2) + ' s', bx, by + bh + 22, PAL.muted, { size: 18 });
    });
    F.legend(ctx, { l: bx, r: bx + bw, t: 172, b: 660 }, [
      { s: 'KE_{trans}', draw: (c, x, y) => { c.save(); c.fillStyle = ce; c.fillRect(x - 16, y - 9, 32, 18); c.restore(); } },
      { s: 'KE_{rot}', draw: (c, x, y) => { hatch(c, x - 16, y - 9, 32, 18, ce); c.save(); c.strokeStyle = ce; c.lineWidth = 2; c.strokeRect(x - 16, y - 9, 32, 18); c.restore(); } },
      { s: 'PE_{grav}', draw: (c, x, y) => { c.save(); c.strokeStyle = ce; c.lineWidth = 2; c.strokeRect(x - 16, y - 9, 32, 18); c.restore(); } }], { corner: 'above', size: 18 });
    const [l1, l2, l3] = m.ls;
    topline(ctx, t < 1e-9 ? 'Three cans of the same mass wait at the top, each with ' + sig3(m.E) + ' J of potential energy.'
      : done ? 'At the bottom: ' + fmt(l1.vf, 2) + ' m/s sliding, ' + fmt(l2.vf, 2) + ' m/s with thin soup, ' + fmt(l3.vf, 2) + ' m/s for the ' + l3.name + '.'
      : state[0].fin ? 'The sliding can is down after ' + fmt(l1.T, 2) + ' s, at ' + fmt(l1.vf, 2) + ' m/s; the others are still on the ramp.'
      : 'After ' + fmt(t, 2) + ' s the sliding can leads: none of its energy has gone into turning.');
    const KEt3 = m.E / (1 + l3.beta), KEr3 = m.E - KEt3;
    tex(d.readout, `\\text{lane 3:}\\quad \\km\\kg\\kh = \\tfrac{1}{2}\\km\\kv^2 + \\tfrac{1}{2}\\kI\\kw^2 = ${sig3(KEt3)}\\ \\text{J} + ${sig3(KEr3)}\\ \\text{J} = ${sig3(m.E)}\\ \\text{J} \\\\ `
      + `\\kv = \\sqrt{\\frac{2\\kg\\kh}{1 + \\kI/\\km\\kR^2}} = \\sqrt{\\frac{2(9.80\\ \\text{m/s}^2)(${fmt(hc.v, 2)}\\ \\text{m})}{1 + ${l3.frac}}} = ${fmt(l3.vf, 2)}\\ \\text{m/s}`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => model().T / 5), draw });
})();
};
