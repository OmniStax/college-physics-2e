/* Figures for section 10.5 Angular Momentum and Its Conservation. Boots against the section's text article.
   Angular momentum has a clock in it: a torque acts for a time, a leg swings
   through an angle, a skater spins, a cloud contracts. Every figure here
   registers a cycle and carries the app's transport; the skater's spin has
   no end and so no scrubber. Rebuilt 2026-11-30 from the book's images (plan.md, works: blocks). */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.5'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, axes, pinned } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const TAU = 2 * Math.PI, RAD = Math.PI / 180;
/* three significant figures, never in exponent form */
const sig3 = (x) => { const s = Math.abs(x).toPrecision(3); return (x < 0 ? '−' : '') + (s.includes('e') ? String(Math.round(Number(s))) : s); };
/* the turning a torque or a spin produces, drawn as an arc about (cx, cy) with an
   arrowhead at the end the turn runs towards; `mid` is the canvas angle the arc is
   centred on and `span` the half-width of the arc in radians */
function turnArc(ctx, cx, cy, R, ccw, color, mid, span = 0.78, w = 5) {
  const a0 = mid - span, a1 = mid + span;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke(); ctx.restore();
  const a = ccw ? a0 : a1, t = ccw ? a - Math.PI / 2 : a + Math.PI / 2;
  const hx = cx + R * Math.cos(a), hy = cy + R * Math.sin(a);
  arrow(ctx, hx - 30 * Math.cos(t), hy - 30 * Math.sin(t), hx, hy, color, w);
}
/* a horizontal bar on a fixed cap: the track, the fill, the name to its left and the value at the end of
   the fill. `marks` are values to compare with: a line across the track at each, its words beneath */
function bar(ctx, x1, x2, y, h, v, cap, color, name, value, marks = []) {
  ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(x1, y - h / 2, x2 - x1, h);
  const X = (q) => x1 + Math.min(1, Math.max(0, q / cap)) * (x2 - x1), xe = X(v);
  ctx.fillStyle = color; ctx.fillRect(x1, y - h / 2, xe - x1, h); ctx.restore();
  text(ctx, name, x1 - 16, y, color, { size: 22, weight: 600, align: 'right' });
  marks.forEach((m) => {
    line(ctx, X(m.v), y - h / 2 - 8, X(m.v), y + h / 2 + 8, PAL.ink, 3);
    if (m.s) text(ctx, m.s, X(m.v), y + h / 2 + 24, PAL.muted, { size: 16, align: 'center' });
  });
  const vw = F.measure(ctx, value, { size: 19, weight: 600 });
  if (marks.length > 1) text(ctx, value, Math.max(xe, x1 + vw), y - h / 2 - 26, color, { size: 19, weight: 600, align: 'right' });
  else if (xe + 14 + vw > 1392) text(ctx, value, x2, y - h / 2 - 18, color, { size: 19, weight: 600, align: 'right' });
  else text(ctx, value, xe + 14, y, color, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
}
/* a body part as a tapered capsule from (x1, y1), radius r1, to (x2, y2), radius r2: the path only */
function taper(ctx, x1, y1, r1, x2, y2, r2) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.arc(x1, y1, r1, a + Math.PI / 2, a - Math.PI / 2); ctx.arc(x2, y2, r2, a - Math.PI / 2, a + Math.PI / 2); ctx.closePath();
}

/* =====================================================================
   FIGURE 10.23: the lazy Susan of Example 10.12, from above. A hand
   pushes along the rim with a force F at the radius r for a time Δt and
   lets go; the tray turns the way F points and then coasts. Beside it,
   on one time axis, L(t) and ω(t): a ramp and a level each. The tray's
   moment of inertia moves only the second. One clock at one rate for
   the whole loop, 1.0 s of model time.
===================================================================== */
(function () {
  const d = sim('sim-lazy-susan', 770);
  const Fs = ctl(d.controls, { label: '\\kF', cls: 'force', min: 0.5, max: 3.5, step: 0.05, value: 2.5, unit: 'N', dec: 2, onInput: reset, aria: 'the force of the push', detents: [{ v: 2.5, label: '2.50' }], snap: false });
  const dts = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 0.05, max: 0.25, step: 0.005, value: 0.15, unit: 's', dec: 3, onInput: reset, aria: 'how long the push lasts', detents: [{ v: 0.15, label: '0.150' }], snap: false });
  const Is = ctl(d.controls, { label: '\\kI', cls: 'rotational-inertia', min: 0.1, max: 0.4, step: 0.0001, value: 0.1352, unit: 'kg·m²', dec: 3, onInput: reset, aria: 'the moment of inertia of the tray', detents: [{ v: 0.1352, label: '0.135' }], snap: false });   /* 0.1352 is the book's disk, ½(4.00 kg)(0.260 m)² */
  const RR = 0.26;                                    /* the book's radius, m */
  const TT = 1.0;                                     /* model seconds in a loop: the graphs' time axis */
  const cy = cycle(() => TT, 1.2);
  function reset() { cy.reset(); }
  const CX = 400, CY = 420, R = 210;                  /* the tray from above */
  const LMAX = 0.25, WMAX = 2.5;                      /* fixed axes: 0 to 0.25 kg·m²/s and 0 to 2.5 rad/s; the sliders reach 0.228 and 2.28 */
  let hits = [];
  /* what stands on the tray, in the tray's own frame (x right, y down, the centre at 0, 0), in units of R */
  function food(ctx) {
    const ink = PAL.ink;
    ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = ink; ctx.lineJoin = 'round';
    /* the cake, a slice gone */
    const kx = 0.06 * R, ky = -0.42 * R, kr = 0.36 * R, w0 = 0.35, w1 = 1.2;
    ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.arc(kx, ky, kr, w1, w0 + TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(kx, ky, kr * 0.72, w1 + 0.12, w0 + TAU - 0.12); ctx.stroke();
    /* the bottle, from above */
    ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-0.66 * R, -0.08 * R, 0.1 * R, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(-0.66 * R, -0.08 * R, 0.04 * R, 0, TAU); ctx.fill();
    /* the grapes */
    ctx.fillStyle = alpha(ink, 0.3); ctx.lineWidth = 2;
    [[0, 0], [1, 0], [2, 0], [0.5, 0.87], [1.5, 0.87], [2.5, 0.87], [1, 1.74], [2, 1.74], [1.5, 2.6]].forEach(([i, j]) => {
      ctx.beginPath(); ctx.arc(-0.52 * R + i * 0.1 * R, 0.36 * R + j * 0.1 * R, 0.052 * R, 0, TAU); ctx.fill(); ctx.stroke();
    });
    /* the bowl of dip in its ring of vegetable sticks */
    const dx = 0.5 * R, dy = 0.36 * R, dr = 0.27 * R;
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(dx, dy, dr, 0, TAU); ctx.stroke();
    ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; ctx.beginPath(); ctx.moveTo(dx + 0.52 * dr * Math.cos(a), dy + 0.52 * dr * Math.sin(a)); ctx.lineTo(dx + 0.88 * dr * Math.cos(a), dy + 0.88 * dr * Math.sin(a)); ctx.stroke(); }
    ctx.lineWidth = 3; ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.arc(dx, dy, 0.42 * dr, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  const FOOD = [[0.06, -0.42, 0.36, 'the cake'], [-0.66, -0.08, 0.12, 'the bottle'], [-0.37, 0.48, 0.18, 'the grapes'], [0.5, 0.36, 0.27, 'the dip and vegetables']];
  function graph(ctx, box, ymax, ny, yl, yc, dec, t, dt, vEnd, vNow, name, unit, timec) {
    const g = axes(ctx, box, [0, TT], [0, ymax], { xl: 't (s)', xc: timec, yl, yc, nx: 5, ny, fx: (v) => fmt(v, 1), fy: (v) => fmt(v, dec) });
    ctx.save(); ctx.beginPath(); ctx.rect(box.l, box.t - 2, box.r - box.l + 2, box.b - box.t + 2); ctx.clip();
    line(ctx, g.X(0), g.Y(0), g.X(dt), g.Y(vEnd), alpha(yc, 0.4), 3, [8, 8]);
    line(ctx, g.X(dt), g.Y(vEnd), g.X(TT), g.Y(vEnd), alpha(yc, 0.4), 3, [8, 8]);
    line(ctx, g.X(0), g.Y(0), g.X(Math.min(t, dt)), g.Y(vEnd * Math.min(t, dt) / dt), yc, 5);
    if (t > dt) line(ctx, g.X(dt), g.Y(vEnd), g.X(t), g.Y(vEnd), yc, 5);
    ctx.restore();
    line(ctx, g.X(dt), box.b, g.X(dt), box.t, alpha(timec, 0.8), 2, [4, 8]);
    if (vEnd <= ymax) text(ctx, name + ' = ' + sig3(vEnd) + ' ' + unit, box.r, g.Y(vEnd) + (vEnd > 0.85 * ymax ? 22 : -20), yc, { size: 19, weight: 600, align: 'right', bg: PAL.panel });
    pinned(ctx, box, g.X, g.Y, t, vNow, yc, vEnd > ymax ? name + ' = ' + sig3(vNow) + ' ' + unit : undefined);
    return g;
  }
  function draw() {
    const { ctx } = begin(d.c);
    const Fv = Fs.v, dt = dts.v, I = Is.v, tau = RR * Fv, t = Math.min(cy.now(), TT);
    const pushing = t < dt - 1e-9, L = tau * Math.min(t, dt), Lf = tau * dt, w = L / I, wf = Lf / I;
    const th = pushing ? 0.5 * (tau / I) * t * t : 0.5 * (tau / I) * dt * dt + wf * (t - dt);   /* the angle turned, clockwise from above */
    const tc = C('torque'), Lc = C('angular-momentum'), wc = C('angular-rate'), timec = C('time'), fc = C('force'), xc = C('position');
    const lsc = F.ref('lazy-susan'), pc = F.ref('person');
    topline(ctx, 'A push of ' + fmt(Fv, 2) + ' N for ' + fmt(dt, 3) + ' s leaves the tray with ' + sig3(Lf) + ' kg·m²/s, and it coasts at ' + sig3(wf) + ' rad/s.');
    /* the tray, its lip, its food and a mark on its rim, turned through θ */
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = lsc; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(CX, CY, R, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = alpha(lsc, 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(CX, CY, R * 0.93, 0, TAU); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(CX, CY); ctx.rotate(th); food(ctx); line(ctx, R - 26, 0, R - 3, 0, lsc, 8); ctx.restore();
    line(ctx, CX + R + 6, CY, CX + R + 24, CY, alpha(PAL.ink, 0.5), 3);                      /* where the mark began */
    if (th > 0.02) { ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, CY, R + 15, 0, Math.min(th, TAU)); ctx.stroke(); ctx.restore(); }
    dot(ctx, CX, CY, lsc, true, 7);
    /* the radius to where the hand pushes, at the near edge, and the right angle it makes with the force */
    line(ctx, CX, CY, CX, CY + R, xc, 3);
    text(ctx, 'r = ' + fmt(RR, 3) + ' m', CX + 12, CY + R * 0.5, xc, { size: 21, weight: 600, align: 'left', bg: PAL.panel });
    /* the hand along the near rim; once the push is over it has drawn back */
    const back = pushing ? 0 : Math.min(1, (t - dt) / 0.08) * 56;
    F.hand(ctx, CX + 122, CY + R + 6 + back, { aim: [-1, 0], view: 'back', curl: 0.1, thumb: 'along', s: 1, color: pc });
    if (pushing) {
      line(ctx, CX - 16, CY + R, CX - 16, CY + R - 16, xc, 2); line(ctx, CX - 16, CY + R - 16, CX, CY + R - 16, xc, 2);
      const len = 45 * Fv;
      arrow(ctx, CX, CY + R, CX - len, CY + R, fc, 6);
      text(ctx, 'F = ' + fmt(Fv, 2) + ' N', CX - Math.max(len, 150) / 2 - 10, CY + R + 30, fc, { size: 22, weight: 600, align: 'center' });
      turnArc(ctx, CX, CY, R + 34, false, tc, 2.88, 0.25, 5);
      text(ctx, 'net τ = ' + sig3(tau) + ' N·m', 26, CY + 152, tc, { size: 22, weight: 600, align: 'left' });
    }
    if (w > 1e-6) {
      turnArc(ctx, CX, CY, R + 34, false, wc, -Math.PI / 2, 0.16 + 0.22 * Math.min(1, w / WMAX), 5);
      text(ctx, 'ω = ' + sig3(w) + ' rad/s', CX, CY - R - 62, wc, { size: 22, weight: 600, align: 'center' });
    }
    /* the two graphs on one time axis */
    const gL = graph(ctx, { l: 890, r: 1330, t: 160, b: 370 }, LMAX, 5, 'L (kg·m²/s)', Lc, 2, t, dt, Lf, L, 'L', 'kg·m²/s', timec);
    graph(ctx, { l: 890, r: 1330, t: 480, b: 690 }, WMAX, 5, 'ω (rad/s)', wc, 1, t, dt, wf, w, 'ω', 'rad/s', timec);
    const lx = gL.X(dt);
    const high = Lf > 0.6 * LMAX;                      /* the level line runs near the top: the words go under it */
    text(ctx, 'the hand lets go', lx + 10, high ? 370 - 20 : 160 + 16, timec, { size: 17, align: 'left', bg: PAL.panel });
    if (high) text(ctx, 'slope = net τ', 1330, 370 - 20, tc, { size: 17, weight: 600, align: 'right', bg: PAL.panel });
    else text(ctx, 'slope = net τ', lx + 10, Lf < 0.22 * LMAX ? 160 + 44 : gL.Y(Lf) + 26, tc, { size: 17, weight: 600, align: 'left', bg: PAL.panel });
    const rot = (x, y) => ({ x: CX + R * (x * Math.cos(th) - y * Math.sin(th)), y: CY + R * (x * Math.sin(th) + y * Math.cos(th)) });
    hits = [...FOOD.map(([x, y, r, name]) => ({ ...rot(x, y), r: r * R, name })), { ...rot(0.93, 0), r: 22, name: 'a mark on the rim' }, { x: CX + R + 15, y: CY, r: 16, name: 'where the mark began' },
      { x: CX + 70, y: CY + R + 6 + back, r: 50, name: 'the hand' }, { x: CX, y: CY, r: 18, name: 'the pivot' }, { x: CX, y: CY - R, r: 30, name: 'the lazy Susan, from above' }];
    tex(d.readout, `\\text{net}\\;\\ktau = \\kr\\kF = (${fmt(RR, 3)}\\ \\text{m})(${fmt(Fv, 2)}\\ \\text{N}) = ${sig3(tau)}\\ \\text{N}\\cdot\\text{m} \\\\ `
      + `\\kdLang = (\\text{net}\\;\\ktau)\\kdt = (${sig3(tau)}\\ \\text{N}\\cdot\\text{m})(${fmt(dt, 3)}\\ \\text{s}) = ${sig3(Lf)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s} \\\\ `
      + `\\kw = \\frac{\\kL}{\\kI} = \\frac{${sig3(Lf)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}}{${fmt(I, 3)}\\ \\text{kg}\\cdot\\text{m}^2} = ${sig3(wf)}\\ \\text{rad/s}`);
  }
  F.hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => TT / 6), draw });
})();

/* =====================================================================
   FIGURE 10.24: the kick of Example 10.13, drawn as the book draws it:
   the thigh level, the lower leg hanging from the knee, the upper leg
   muscle pulling its tendon back with a force F a lever arm r⊥ from the
   knee. The lower leg swings forward from rest through the set angle and
   the graph beside follows its rotational kinetic energy against the
   angle, a straight line of slope net τ. One kick per loop.
===================================================================== */
(function () {
  const d = sim('sim-kick', 650);
  const Fs = ctl(d.controls, { label: '\\kF', cls: 'force', min: 500, max: 3000, step: 10, value: 2000, unit: 'N', dec: 0, onInput: reset, aria: 'the force of the upper leg muscle', detents: [{ v: 2000, label: '2000' }], snap: false });
  const Is = ctl(d.controls, { label: '\\kI', cls: 'rotational-inertia', min: 0.5, max: 3, step: 0.01, value: 1.25, unit: 'kg·m²', dec: 2, onInput: reset, aria: 'the moment of inertia of the lower leg', detents: [{ v: 1.25, label: '1.25' }], snap: false });
  const ths = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0.2, max: 1.5, step: 0.01, value: 1, unit: 'rad', dec: 2, onInput: reset, aria: 'the angle the leg swings through', detents: [{ v: 1, label: '1.00' }], snap: false });
  const RP = 0.022;                                   /* the book's perpendicular lever arm, m */
  const alphaOf = () => (RP * Fs.v) / Is.v;
  const T = () => Math.sqrt((2 * ths.v) / alphaOf());
  const cy = cycle(T, 1.4);
  function reset() { cy.reset(); }
  const KX = 380, KY = 290, SH = 240, FT = 92;        /* the knee, the shin's length and the foot's */
  const KEMAX = 100;                                  /* fixed axes: 0 to 1.5 rad and 0 to 100 J; the slider extremes reach 99 J */
  let shin = { x: KX, y: KY + 0.6 * SH };
  /* the lower leg at the angle a from hanging: its outline as two paths, shin then foot */
  function lowerLeg(ctx, a, paint) {
    const ux = Math.sin(a), uy = Math.cos(a), fx = Math.cos(a), fy = -Math.sin(a);
    const ax = KX + SH * ux, ay = KY + SH * uy;
    taper(ctx, ax - 10 * fx, ay - 10 * fy, 25, ax + FT * fx, ay + FT * fy, 15); paint();
    taper(ctx, KX, KY, 42, ax, ay, 25); paint();
  }
  function draw() {
    const { ctx, H } = begin(d.c);
    const Fv = Fs.v, I = Is.v, thmax = ths.v, tau = RP * Fv, al = tau / I, t = Math.min(cy.now(), T()), done = t >= T() - 1e-9;
    const th = Math.min(thmax, 0.5 * al * t * t), w = al * t, KE = 0.5 * I * w * w, wf = Math.sqrt(2 * al * thmax);
    const tc = C('torque'), wc = C('angular-rate'), ec = C('energy'), ac = C('angle'), fc = C('force'), xc = C('position'), ic = C('rotational-inertia'), lgc = F.ref('leg');
    const lines = topline(ctx, t < 1e-9 ? 'The lower leg hangs at rest, and the muscle is about to pull with ' + fmt(Fv, 0) + ' N.'
      : 'After ' + fmt(t, 3) + ' s the lower leg has turned through ' + fmt(th, 2) + ' rad and swings at ' + sig3(w) + ' rad/s, with ' + sig3(KE) + ' J of rotational kinetic energy.');
    const lab = F.labeller(ctx, H, { headline: lines });
    /* the thigh, running off the left edge, and the muscle along its top */
    ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = PAL.ink; ctx.fillStyle = PAL.soft;
    taper(ctx, -80, KY - 8, 68, KX, KY, 46); ctx.fill(); ctx.stroke();
    ctx.fillStyle = alpha(PAL.ink, 0.22); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(KX - 235, KY - 30, 165, 20, 0.012, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    /* where the lower leg hung, dashed, and the lower leg now */
    ctx.save(); ctx.setLineDash([6, 8]); ctx.lineWidth = 2; ctx.strokeStyle = alpha(PAL.ink, 0.4);
    if (th > 0.05) lowerLeg(ctx, 0, () => ctx.stroke());
    ctx.restore();
    ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = lgc; ctx.lineJoin = 'round';
    lowerLeg(ctx, th, () => { ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(lgc, 0.3); ctx.fill(); ctx.stroke(); });
    ctx.restore();
    const ux = Math.sin(th), uy = Math.cos(th), fx = Math.cos(th), fy = -Math.sin(th);
    shin = { x: KX + 0.55 * SH * ux, y: KY + 0.55 * SH * uy };
    /* the tendon: from the muscle over the front of the knee to the top of the shin */
    const PX = KX + 22, PY = KY - 40, AX = KX + 56 * ux + 34 * fx, AY = KY + 56 * uy + 34 * fy;
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(KX - 72, KY - 36); ctx.lineTo(PX, PY); ctx.quadraticCurveTo(KX + 52 * (fx + 0.25), KY + 52 * (fy - 0.25), AX, AY); ctx.stroke(); ctx.restore();
    dot(ctx, KX, KY, PAL.panel, true, 12); dot(ctx, KX, KY, PAL.ink, false, 12);
    /* the lever arm from the knee to the tendon's line, and the muscle's pull along the thigh */
    line(ctx, KX, KY - 12, KX, KY - 39, xc, 4);
    line(ctx, KX + 6, KY - 30, KX + 52, KY - 128, alpha(xc, 0.7), 2);
    text(ctx, 'r⊥ = 2.20 cm', KX + 46, KY - 142, xc, { size: 21, weight: 600, align: 'left' });
    const len = 0.085 * Fv;
    arrow(ctx, KX + 4, KY - 66, KX + 4 - len, KY - 66 - 0.035 * len, fc, 6);
    text(ctx, 'F = ' + fmt(Fv, 0) + ' N', KX - Math.max(len, 120) / 2, KY - 106, fc, { size: 22, weight: 600, align: 'center' });
    /* the torque about the knee, under the thigh, and the turning the leg has, beyond the foot */
    turnArc(ctx, KX, KY, 112, true, tc, 2.36, 0.3, 5);
    text(ctx, 'net τ = ' + sig3(tau) + ' N·m', KX - 104, KY + 128, tc, { size: 22, weight: 600, align: 'right' });
    text(ctx, 'I = ' + fmt(I, 2) + ' kg·m²', KX - 62, KY + 226, ic, { size: 21, weight: 600, align: 'right' });
    const RA = SH + 62, span = 0.1 + Math.min(0.16, 0.012 * w), am = Math.PI / 2 - th - span - 0.12;
    if (w > 0.05) turnArc(ctx, KX, KY, RA, true, wc, am, span, 5);
    const arcBlock = (Rr, a0, a1) => { for (let i = 0; i <= 6; i++) { const a = a0 + ((a1 - a0) * i) / 6; lab.block(KX + Rr * Math.cos(a) - 12, KY + Rr * Math.sin(a) - 12, KX + Rr * Math.cos(a) + 12, KY + Rr * Math.sin(a) + 12); } };
    if (w > 0.05) arcBlock(RA, am - span, am + span);
    for (let k = 0; k <= 1.01; k += 0.125) { lab.block(KX + SH * k * ux - 40, KY + SH * k * uy - 40, KX + SH * k * ux + 40, KY + SH * k * uy + 40); lab.block(KX - 40, KY + SH * k - 40, KX + 40, KY + SH * k + 40); }
    for (let k = 0; k <= 1.01; k += 0.34) { const bx = KX + SH * ux + FT * k * fx, by = KY + SH * uy + FT * k * fy; lab.block(bx - 26, by - 26, bx + 26, by + 26); lab.block(KX + FT * k - 26, KY + SH - 26, KX + FT * k + 26, KY + SH + 26); }
    lab.block(0, KY - 160, KX + 240, KY + 50);                                             /* the thigh and the labels over it */
    lab.block(0, KY + 100, KX - 50, KY + 250);                                             /* the two labels under the thigh */
    if (th > 0.03) F.angleArc(ctx, { x: KX, y: KY }, 128, -Math.PI / 2, -Math.PI / 2 + th, 'θ = ' + fmt(th, 2) + ' rad', lab, ac);
    if (w > 0.05) lab.add('ω = ' + sig3(w) + ' rad/s', KX + RA * Math.cos(am), KY + RA * Math.sin(am), Math.cos(am + 0.5), Math.sin(am + 0.5), wc, 21, 22);
    /* the graph beside: KE_rot against θ, a straight line of slope net τ */
    const box = { l: 940, r: 1340, t: 160, b: 500 };
    const g = axes(ctx, box, [0, 1.5], [0, KEMAX], { xl: 'θ (rad)', xc: ac, yl: 'KE_rot (J)', yc: ec, nx: 3, ny: 4, fx: (v) => fmt(v, 1), fy: (v) => fmt(v, 0) });
    const end = { x1: g.X(0), y1: g.Y(0), x2: g.X(thmax), y2: g.Y(tau * thmax) };
    line(ctx, end.x1, end.y1, end.x2, end.y2, alpha(ec, 0.4), 3, [8, 8]);
    line(ctx, g.X(0), g.Y(0), g.X(th), g.Y(KE), ec, 5);
    line(ctx, g.X(th), box.b, g.X(th), g.Y(KE), alpha(PAL.ink, 0.4), 2, [4, 8]);
    const pt = pinned(ctx, box, g.X, g.Y, th, KE, ec);
    lab.block(pt.x - 12, pt.y - 12, pt.x + 12, pt.y + 12);
    lab.block(box.l - 80, box.b + 6, box.r + 10, box.b + 80);
    lab.block(box.l - 80, box.t - 40, box.l - 4, box.b + 12);
    const along = Array.from({ length: 9 }, (_, i) => { const x = end.x1 + ((end.x2 - end.x1) * i) / 8, y = end.y1 + ((end.y2 - end.y1) * i) / 8; return { l: x - 20, r: x + 20, t: y - 20, b: y + 20 }; });
    along.forEach((b) => lab.block(b.l + 8, b.t + 8, b.r - 8, b.b - 8));
    lab.place(F.note(ctx, box, 'slope = net τ = ' + sig3(tau) + ' N·m', [...along, { l: pt.x - 30, r: pt.x + 200, t: pt.y - 70, b: pt.y + 12 }]));
    lab.add('KE_rot = ' + sig3(KE) + ' J', pt.x, pt.y, 0.35, -0.94, ec, 21, 22);
    lab.flush();
    tex(d.readout, `\\kalpha = \\frac{\\text{net}\\;\\ktau}{\\kI} = \\frac{\\krperp\\kF}{\\kI} = \\frac{(0.0220\\ \\text{m})(${fmt(Fv, 0)}\\ \\text{N})}{${fmt(I, 2)}\\ \\text{kg}\\cdot\\text{m}^2} = ${sig3(al)}\\ \\text{rad/s}^2 \\\\ `
      + `{\\kw}^2 = 2\\kalpha\\ktheta = 2(${sig3(al)}\\ \\text{rad/s}^2)(${fmt(thmax, 2)}\\ \\text{rad}) = ${sig3(wf * wf)}\\ \\text{rad}^2\\text{/s}^2 \\\\ `
      + `\\kKErot = \\tfrac{1}{2}\\kI{\\kw}^2 = \\tfrac{1}{2}(${fmt(I, 2)}\\ \\text{kg}\\cdot\\text{m}^2)(${sig3(wf * wf)}\\ \\text{rad}^2\\text{/s}^2) = ${sig3(0.5 * I * wf * wf)}\\ \\text{J}`);
  }
  F.hover(d.stage, () => [{ x: KX, y: KY, r: 20, name: 'the knee' }, { x: shin.x, y: shin.y, r: 60, name: 'the lower leg' }, { x: KX, y: KY + 0.6 * SH, r: 40, name: 'where the lower leg hung' },
    { x: KX - 235, y: KY - 30, r: 60, name: 'the upper leg muscle' }, { x: KX + 28, y: KY - 36, r: 18, name: 'the tendon over the knee' }, { x: 120, y: KY + 20, r: 60, name: 'the thigh' }]);
  register(d.fig, { update: (dt) => cy.step(dt, () => T() / 4.5), draw });
})();

/* =====================================================================
   SIM: the spinning skater of Example 10.14, from above (Figure 10.25
   beside it shows her from the front). She turns at the rate
   conservation gives her, her hands out at a radius that follows the
   part of I her arms carry, and four bars on fixed caps set I, ω, L and
   KE_rot against their arms-out values. Opens arms in, the book's answer.
   A spin has no end, so no scrubber.
===================================================================== */
(function () {
  const d = sim('sim-skater', 680);
  const IOUT = 2.34, IIN = 0.363;
  const Is = ctl(d.controls, { label: '\\kI', cls: 'rotational-inertia', min: IIN, max: IOUT, step: 0.001, value: IIN, unit: 'kg·m²', dec: 3, aria: 'her moment of inertia, arms in to arms out', specials: [{ at: IIN, label: 'arms in' }, { at: IOUT, label: 'arms out' }] });
  const w0s = ctl(d.controls, { label: '\\kwo', cls: 'angular-rate', min: 0.2, max: 1, step: 0.01, value: 0.8, unit: 'rev/s', dec: 3, aria: 'her angular velocity with her arms out', detents: [{ v: 0.8, label: '0.800' }], snap: false });
  const cy = cycle(() => Infinity, 0);
  let phi = 0.6;                                      /* how far round she has turned */
  const L = () => IOUT * w0s.v * TAU;                 /* kg·m²/s, fixed by her arms-out state */
  const wNow = () => L() / Is.v / TAU;                /* rev/s at the current moment of inertia */
  const SX = 360, SY = 395, RMAX = 215, SC = 2.8;     /* where she stands, her reach with arms out, the body's scale */
  function draw() {
    const { ctx } = begin(d.c);
    const I = Is.v, w0 = w0s.v, w = wNow(), Lv = L(), KE0 = 0.5 * IOUT * (w0 * TAU) ** 2, KE = 0.5 * I * (w * TAU) ** 2;
    const s = (I - IIN) / (IOUT - IIN), q = Math.sqrt(Math.max(0, s));   /* 0 arms in, 1 arms out; the arms' share of I goes as the square of their reach */
    const ic = C('rotational-inertia'), wc = C('angular-rate'), Lc = C('angular-momentum'), ec = C('energy'), skc = F.ref('skater');
    topline(ctx, s < 0.02 ? 'With her arms in she spins at ' + sig3(w) + ' rev/s, ' + sig3(IOUT / I) + ' times her ' + fmt(w0, 3) + ' rev/s with them out; the extra ' + sig3(KE - KE0) + ' J is work she did pulling them in.'
      : s > 0.98 ? 'With her arms out she spins at ' + fmt(w0, 3) + ' rev/s and has ' + sig3(Lv) + ' kg·m²/s of angular momentum, which she keeps.'
      : 'With her moment of inertia at ' + sig3(I) + ' kg·m² she spins at ' + sig3(w) + ' rev/s, ' + sig3(IOUT / I) + ' times as fast as with her arms out.');
    /* her reach with her arms out, and the circle her hands sweep now */
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.4); ctx.lineWidth = 2; ctx.setLineDash([6, 8]);
    ctx.beginPath(); ctx.arc(SX, SY, RMAX, 0, TAU); ctx.stroke(); ctx.restore();
    text(ctx, 'her reach with arms out', SX, SY + RMAX + 26, PAL.muted, { size: 18, align: 'center' });
    /* seen from above she turns counterclockwise: heading −φ on the canvas */
    const ux = Math.cos(-phi), uy = Math.sin(-phi), px = -uy, py = ux;
    const lat = -18 + (RMAX + 18) * q, fw = 20 * SC * (1 - q), SHO = 22 * SC, LINK = (RMAX - SHO) / 2;
    /* each arm in the body's frame (across, forward): shoulder, elbow, hand; two equal links, the elbow bending forward */
    const hands = [1, -1].map((sg) => {
      const dx = sg * lat - sg * SHO, dy = fw, dd = Math.min(2 * LINK, Math.hypot(dx, dy)) || 1e-6, hgt = Math.sqrt(Math.max(0, LINK * LINK - (dd / 2) ** 2));
      let nx = -dy / dd, ny = dx / dd; if (ny < 0 || (Math.abs(ny) < 1e-6 && nx * sg < 0)) { nx = -nx; ny = -ny; }
      const el = { a: sg * SHO + dx / 2 + nx * hgt, f: dy / 2 + ny * hgt };
      const at = (a, f) => ({ x: SX + a * px + f * ux, y: SY + a * py + f * uy });
      return { s: at(sg * SHO, 0), e: at(el.a, el.f), h: at(sg * lat, fw), r: Math.max(Math.hypot(lat, fw), Math.hypot(el.a, el.f)) };
    });
    const rOut = Math.max(hands[0].r, 27 * SC);
    /* the streak each hand (or shoulder, arms in) leaves in 0.07 s: longer the faster she turns */
    const trail = Math.min(1.8 * Math.PI, w * TAU * 0.07);
    [0, Math.PI].forEach((side) => {
      const a0 = Math.atan2(py, px) + side;           /* the canvas angle of that hand */
      for (let i = 0; i < 8; i++) {
        ctx.save(); ctx.strokeStyle = alpha(wc, 0.55 * (1 - i / 8)); ctx.lineWidth = 7; ctx.beginPath();
        ctx.arc(SX, SY, rOut, a0 + (trail * i) / 8, a0 + (trail * (i + 1)) / 8); ctx.stroke(); ctx.restore();
      }
    });
    ctx.save(); ctx.strokeStyle = skc; ctx.lineCap = 'round'; ctx.lineWidth = 20;
    ctx.lineJoin = 'round';
    F.personTop(ctx, SX, SY, SC, -phi, skc);
    hands.forEach((h) => { ctx.strokeStyle = PAL.panel; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(h.s.x, h.s.y); ctx.lineTo(h.e.x, h.e.y); ctx.lineTo(h.h.x, h.h.y); ctx.stroke();
      ctx.strokeStyle = skc; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(h.s.x, h.s.y); ctx.lineTo(h.e.x, h.e.y); ctx.lineTo(h.h.x, h.h.y); ctx.stroke(); });
    ctx.fillStyle = PAL.panel; ctx.strokeStyle = skc; ctx.lineWidth = 3;                  /* her head again, over her arms */
    ctx.beginPath(); ctx.arc(SX + ux * 3 * SC, SY + uy * 3 * SC, 12 * SC, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    hands.forEach((h) => { dot(ctx, h.h.x, h.h.y, PAL.panel, true, 12); dot(ctx, h.h.x, h.h.y, skc, false, 12); });
    turnArc(ctx, SX, SY, RMAX + 22, true, wc, -Math.PI / 2, 0.3, 5);
    text(ctx, 'ω = ' + sig3(w) + ' rev/s', SX, SY - RMAX - 56, wc, { size: 24, weight: 600, align: 'center' });
    /* the four bars, on fixed caps, each with a mark at its arms-out value */
    const bx1 = 900, bx2 = 1290;
    F.legend(ctx, { l: bx1, r: bx2, t: 178, b: 600 }, [{ s: 'with her arms out', color: PAL.ink, w: 3 }], { corner: 'above', size: 17 });
    bar(ctx, bx1, bx2, 220, 42, I, 2.5, ic, 'I', sig3(I) + ' kg·m²', [{ v: IOUT, s: fmt(IOUT, 2) }]);
    bar(ctx, bx1, bx2, 340, 42, w, 8, wc, 'ω', sig3(w) + ' rev/s', [{ v: w0, s: fmt(w0, 3) }]);
    bar(ctx, bx1, bx2, 460, 42, Lv, 15, Lc, 'L = Iω', sig3(Lv) + ' kg·m²/s', [{ v: Lv, s: 'the same' }]);
    bar(ctx, bx1, bx2, 580, 42, KE, 300, ec, 'KE_rot', sig3(KE) + ' J', [{ v: KE0, s: sig3(KE0) }]);
    tex(d.readout, `\\kwprime = \\frac{\\kI}{\\kIprime}\\kw = \\left(\\frac{${fmt(IOUT, 2)}\\ \\text{kg}\\cdot\\text{m}^2}{${sig3(I)}\\ \\text{kg}\\cdot\\text{m}^2}\\right)(${fmt(w0, 3)}\\ \\text{rev/s}) = ${sig3(w)}\\ \\text{rev/s} \\\\ `
      + `\\kKErotprime = \\tfrac{1}{2}\\kIprime{\\kwprime}^2 = \\tfrac{1}{2}(${sig3(I)}\\ \\text{kg}\\cdot\\text{m}^2)(${sig3(w * TAU)}\\ \\text{rad/s})^2 = ${sig3(KE)}\\ \\text{J}`);
  }
  F.hover(d.stage, () => [{ x: SX, y: SY, r: 60, name: 'the skater, from above' }, { x: SX, y: SY - RMAX, r: 24, name: 'her reach with arms out' }]);
  register(d.fig, { update: (dt) => { cy.step(dt, () => 1); phi += wNow() * TAU * dt; }, draw });
})();

/* =====================================================================
   FIGURE 10.26: the cloud that became the Solar System. A slowly turning
   disk of gas and dust contracts to a set fraction of its radius while
   it keeps its angular momentum, so it spins up as the square of the
   contraction; a central body forms. Each particle trails a streak as
   long as its speed. One contraction per loop, with the scrubber.
===================================================================== */
(function () {
  const d = sim('sim-cloud', 700);
  const ks = ctl(d.controls, { label: "R'/R", cls: '', min: 0.25, max: 0.9, step: 0.01, value: 0.5, unit: '', dec: 2, onInput: reset, aria: 'the fraction of its radius the cloud contracts to', detents: [{ v: 0.5, label: 'half' }, { v: 0.33, label: 'a third' }], snap: false });
  const TM = 5;                                       /* model seconds for the contraction */
  const cy = cycle(() => TM, 1.6);
  function reset() { cy.reset(); }
  const CX = 420, CY = 400, R0 = 235, W0 = 0.35;      /* the cloud's first radius on the canvas and its first spin, rad/s */
  /* a fixed, even scatter of particles from a small seeded generator, a radius fraction and a starting angle each */
  let seed = 0x9e3779b9;
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = 190, seeds = Array.from({ length: N }, () => ({ r: 0.14 + 0.86 * Math.sqrt(rnd()), a: rnd() * TAU }));
  const two = (x) => fmt(x, x < 0.1 ? 3 : 2);
  function draw() {
    const { ctx } = begin(d.c);
    const k = ks.v, t = Math.min(cy.now(), TM), f = 1 - (1 - k) * (t / TM);            /* the radius as a fraction of its start */
    const Phi = (W0 * TM) / (1 - k) * (1 / f - 1);                                      /* the angle the cloud has turned, ∫ω dt with ω = ω₀/f² */
    const ratio = 1 / (f * f), done = t >= TM - 1e-9;
    const ic = C('rotational-inertia'), wc = C('angular-rate'), Lc = C('angular-momentum'), clc = F.ref('cloud');
    topline(ctx, t < 1e-9 ? 'The cloud starts wide and turning slowly, and nothing outside it exerts a torque.'
      : (done ? 'Contracted to ' : 'Drawn in to ') + fmt(f, 2) + ' of its radius, the cloud has ' + two(f * f) + ' of its moment of inertia and spins ' + fmt(ratio, 2) + ' times as fast.');
    /* the cloud's first edge and its edge now */
    ctx.save(); ctx.strokeStyle = alpha(clc, 0.4); ctx.lineWidth = 2; ctx.setLineDash([6, 8]);
    ctx.beginPath(); ctx.arc(CX, CY, R0, 0, TAU); ctx.stroke();
    ctx.setLineDash([]); ctx.strokeStyle = alpha(clc, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, CY, R0 * f, 0, TAU); ctx.stroke(); ctx.restore();
    text(ctx, 'R, its edge at the start', CX + R0 * 0.72 + 6, CY - R0 * 0.72 - 16, PAL.muted, { size: 18, align: 'left' });
    /* the particles, each at its own radius and angle, turning counterclockwise, a streak behind each */
    const trail = W0 * ratio * 0.1;
    ctx.save(); ctx.lineCap = 'round';
    seeds.forEach((p) => {
      const r = p.r * R0 * f, a = p.a - Phi;
      ctx.strokeStyle = alpha(clc, 0.35); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(CX, CY, r, a, a + trail); ctx.stroke();
      ctx.fillStyle = alpha(clc, 0.9); ctx.beginPath(); ctx.arc(CX + r * Math.cos(a), CY + r * Math.sin(a), 3.6, 0, TAU); ctx.fill();
    });
    ctx.restore();
    /* the body forming at the centre */
    const sun = 6 + 20 * (1 - f) / (1 - k);
    ctx.save(); ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(CX, CY, sun, 0, TAU); ctx.fill(); ctx.restore();
    text(ctx, 'gas and dust', CX - R0 - 16, CY + 30, clc, { size: 19, align: 'right' });
    text(ctx, t > 0.3 * TM ? 'the Sun forming' : 'the center', CX + sun + 14, CY, PAL.ink, { size: 18, align: 'left', bg: alpha(PAL.panel, 0.9) });
    text(ctx, "R' = " + fmt(f, 2) + ' R', CX + R0 * f * 0.72 + 12, CY + R0 * f * 0.72 + 22, PAL.ink, { size: 20, weight: 600, align: 'left', bg: alpha(PAL.panel, 0.9) });
    /* the spin, as an arc at the rim */
    turnArc(ctx, CX, CY, R0 * f + 30, true, wc, -Math.PI / 2, 0.3 + 0.4 * Math.min(1, ratio / 8), 5);
    text(ctx, "ω' = " + fmt(ratio, 2) + ' ω', CX, CY - R0 * f - 60, wc, { size: 22, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.9) });
    /* the three bars against their starting values; the spin's bar is marked where the radius is a half, a third and a quarter */
    const bx1 = 950, bx2 = 1310;
    text(ctx, 'each against its value at the start', bx1, 196, PAL.muted, { size: 18, align: 'left' });
    bar(ctx, bx1, bx2, 250, 42, f * f, 1, ic, "I'", two(f * f) + ' I');
    bar(ctx, bx1, bx2, 390, 42, ratio, 16, wc, "ω'", fmt(ratio, 2) + ' ω', [{ v: 1, s: 'R' }, { v: 4, s: 'R/2' }, { v: 9, s: 'R/3' }, { v: 16, s: 'R/4' }]);
    text(ctx, 'the radius that gives each spin', bx1, 390 + 70, PAL.muted, { size: 16, align: 'left' });
    bar(ctx, bx1, bx2, 550, 42, 1, 1, Lc, "L'", '');
    text(ctx, "L' = L, whatever the radius", bx1, 550 + 44, Lc, { size: 18, align: 'left' });
    tex(d.readout, `\\frac{\\kIprime}{\\kI} = \\left(\\frac{R'}{R}\\right)^2 = (${fmt(k, 2)})^2 = ${two(k * k)} \\\\ `
      + `\\frac{\\kwprime}{\\kw} = \\frac{\\kI}{\\kIprime} = \\left(\\frac{1}{${fmt(k, 2)}}\\right)^2 = ${sig3(1 / (k * k))}`);
  }
  F.hover(d.stage, () => [{ x: CX, y: CY, r: 30, name: 'where the Sun forms' }, { x: CX + 120, y: CY + 60, r: 90, name: 'gas and dust, a streak behind each grain' }, { x: CX - 120, y: CY - 60, r: 90, name: 'gas and dust, a streak behind each grain' }]);
  register(d.fig, { update: (dt) => cy.step(dt, () => TM / 5), draw });
})();
};
