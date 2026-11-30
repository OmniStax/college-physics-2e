/* Figures for section 8.3 Conservation of Momentum. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.3'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, axes, plot, car, scale, hover, legend, choice, hbracket } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const G = 9.80, TAU = 2 * Math.PI, RAD = Math.PI / 180;
/* a whole number with thousands separators, for the canvas (a true minus) and for KaTeX */
const groups = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const whole = (x) => (Math.round(x) < 0 ? '−' : '') + groups(Math.round(Math.abs(x)));
const tnum = (x) => (Math.round(x) < 0 ? '-' : '') + groups(Math.round(Math.abs(x))).replace(/,/g, '{,}');
const tdec = (x, n) => fmt(x, n).replace('−', '-');
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const KGMS = '\\ \\text{kg·m/s}';
/* a cross in a circle marking the center of mass, as the book marks it */
function cross(ctx, x, y, color, r) {
  line(ctx, x - r, y, x + r, y, color, 3); line(ctx, x, y - r, x, y + r, color, 3);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, TAU); ctx.stroke(); ctx.restore();
}
/* a path given by its two coordinates in time, from t0 to t1 */
function curveXY(ctx, fx, fy, t0, t1, color, w, dash) {
  if (!(t1 > t0)) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let i = 0; i <= 90; i++) { const t = t0 + ((t1 - t0) * i) / 90; if (i) ctx.lineTo(fx(t), fy(t)); else ctx.moveTo(fx(t), fy(t)); }
  ctx.stroke(); ctx.restore();
}
/* a rounded outline in dashes: the edge of a system of interest */
function outline(ctx, l, t, r, b, color) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.roundRect(l, t, r - l, b - t, 36); ctx.stroke(); ctx.restore();
}

/* =====================================================================
   FIGURE 8.3: one car bumping into another. The trailing car catches the
   lead car, the bumpers press for a fifth of a second, and the cars coast
   on. What car 1 loses car 2 gains, so the two momenta laid end to end
   keep one length. The bump is an event in time, so the figure loops once
   per pass, slowed while the bumpers touch, and takes the scrubber.
===================================================================== */
(function () {
  const d = sim('sim-collision', 860);
  const M2 = 1000, DT = 0.20, TC = 0.8, T = 1.8, LCAR = 4.5;
  const m1 = ctl(d.controls, { label: '\\kmone', cls: 'mass', min: 600, max: 2000, step: 50, value: 1500, unit: 'kg', dec: 0, onInput: reset, aria: 'mass of the trailing car' });
  const v1 = ctl(d.controls, { label: '\\kvone', cls: 'velocity', min: 6, max: 18, step: 0.5, value: 15, unit: 'm/s', dec: 1, onInput: reset, aria: 'velocity of the trailing car' });
  const v2 = ctl(d.controls, { label: '\\kvtwo', cls: 'velocity', min: 2, max: 12, step: 0.5, value: 8, unit: 'm/s', dec: 1, onInput: reset, aria: 'velocity of the lead car' });
  const bo = ctl(d.controls, { label: 'c', cls: '', min: 0, max: 1, step: 0.05, value: 0.25, unit: '', dec: 2, detents: [{ v: 0, label: '0' }, { v: 1, label: '1' }], snap: true, onInput: reset, aria: 'the speed the bumpers part at divided by the speed they met at' });
  const cy = cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  function model() {
    const M1 = m1.v, u1 = v1.v, u2 = v2.v, e = bo.v, hits = u1 > u2 + 0.01;
    const w1 = hits ? (M1 * u1 + M2 * u2 - M2 * e * (u1 - u2)) / (M1 + M2) : u1;
    const w2 = hits ? (M1 * u1 + M2 * u2 + M1 * e * (u1 - u2)) / (M1 + M2) : u2;
    const tc = hits ? TC : Infinity;
    /* each car's velocity turns steadily from u to w over the fifth of a second the bumpers press,
       which is a constant force, and its position is that velocity added up */
    const vel = (t, u, w) => (t <= tc ? u : t >= tc + DT ? w : u + ((w - u) * (t - tc)) / DT);
    const run = (t, u, w) => { if (t <= tc) return u * t; const s = Math.min(t - tc, DT); return u * tc + u * s + ((w - u) * s * s) / (2 * DT) + (t > tc + DT ? w * (t - tc - DT) : 0); };
    const gap0 = hits ? LCAR + (u1 - u2) * TC : LCAR + 4;
    const P1 = M1 * u1, P2 = M2 * u2, P1p = Math.round(M1 * w1), ptot = P1 + P2;
    return {
      M1, u1, u2, hits, w1, w2, tc, ptot, P1, P2, P1p, P2p: ptot - P1p,
      x1: (t) => run(t, u1, w1), x2: (t) => gap0 + run(t, u2, w2),
      V1: (t) => vel(t, u1, w1), V2: (t) => vel(t, u2, w2),
      p1: (t) => M1 * vel(t, u1, w1), p2: (t) => M2 * vel(t, u2, w2),
      Fc: (M1 * (u1 - w1)) / DT,
    };
  }
  function draw() {
    const { ctx } = begin(d.c);
    const f = model(), tau = cy.now(), touching = f.hits && tau > f.tc && tau < f.tc + DT, after = f.hits && tau >= f.tc + DT;
    const cm = C('momentum'), c1 = F.ref('car-1'), c2 = F.ref('car-2');
    /* one fixed scale, 48 units to the meter, so a car is 216 units long whatever the sliders say. The
       picture rides with the center of mass of the pair, which keeps one velocity through the bump,
       and the road's marks slide under the cars. The widest pair the sliders make, 16 m/s apart for
       0.8 s before the bump and after it, stays on the canvas. */
    const SC = 48, xcm = (f.M1 * f.x1(tau) + M2 * f.x2(tau)) / (f.M1 + M2);
    const X = (m) => 700 + (m - xcm) * SC, s = (LCAR * SC) / 82;
    const yCar = 262, yG = yCar + 16 * s, yTop = yCar - 24 * s;
    /* the road: a band under the wheels whose dashes and meter marks move with the ground */
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(0, yG, 1400, 30); ctx.restore();
    line(ctx, 0, yG, 1400, yG, PAL.muted, 2);
    const m0 = Math.floor((xcm - 16) / 5) * 5;
    for (let m = m0; m <= xcm + 16; m += 5) line(ctx, X(m) - 48, yG + 15, X(m) + 48, yG + 15, PAL.panel, 4);
    scale(ctx, X, Math.ceil((xcm - 13.5) / 5) * 5, Math.floor((xcm + 13.5) / 5) * 5, 5, yG + 44, 'm', 1);
    const px1 = X(f.x1(tau)), px2 = X(f.x2(tau));
    /* the system of interest, as the book outlines it: both cars and nothing else */
    outline(ctx, Math.max(14, px1 - 150), 106, Math.min(1386, px2 + 150), yG + 10, PAL.muted);
    text(ctx, 'system of interest: net F = 0', (px1 + px2) / 2, 106, PAL.muted, { size: 18, align: 'center', bg: PAL.panel });
    car(ctx, px1, yCar, c1, s); car(ctx, px2, yCar, c2, s);
    /* each car's mass and velocity above it, car 1's set to the left and car 2's to the right so they
       stay apart when the bumpers meet; velocities on one scale, 5 units to the m/s */
    const LV = 5, yV = yTop - 44, named = tau < f.tc + DT ? ['v₁', 'v₂'] : ['v′₁', 'v′₂'];
    [[px1, f.V1(tau), named[0], 'm₁ = ' + whole(f.M1) + ' kg', 'right', 60], [px2, f.V2(tau), named[1], 'm₂ = 1,000 kg', 'left', -60]].forEach(([x, v, nm, ms, al, dx]) => {
      arrow(ctx, x, yV, x + v * LV, yV, C('velocity'), 4);
      text(ctx, nm + ' = ' + fmt(v, 1) + ' m/s', x + dx, yV - 24, C('velocity'), { size: 19, weight: 600, align: al });
      text(ctx, ms, x, yCar - 4 * s, C('mass'), { size: 18, weight: 600, align: 'center', bg: PAL.panel });
    });
    /* while the bumpers press, the two forces are drawn from the point of contact, equal and opposite,
       250 units at 100,000 N */
    if (touching) {
      const xm = (px1 + px2) / 2 + s, yF = yTop - 14, L = Math.max(24, (250 * f.Fc) / 100000);
      arrow(ctx, xm - 4, yF, xm - L, yF, C('force'), 5); arrow(ctx, xm + 4, yF, xm + L, yF, C('force'), 5);
      text(ctx, 'F₁ = −' + whole(f.Fc) + ' N', xm - L - 12, yF, C('force'), { size: 19, weight: 600, align: 'right', bg: PAL.panel });
      text(ctx, 'F₂ = ' + whole(f.Fc) + ' N', xm + L + 12, yF, C('force'), { size: 19, weight: 600, bg: PAL.panel });
    }
    /* the two momenta laid end to end on one scale fixed from the slider maxima, 880 units at
       50,000 kg·m/s (the largest total is 2000 × 18 + 1000 × 12 = 48,000). The join moves; the far
       end does not. */
    const x0 = 250, yB = 478, hB = 40, BS = 880 / 50000, P1 = f.p1(tau), P2 = f.p2(tau);
    const xa = x0 + BS * P1, xb = x0 + BS * f.ptot;
    ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = cm;
    ctx.fillStyle = alpha(cm, 0.5); ctx.fillRect(x0, yB - hB / 2, xa - x0, hB);
    ctx.fillStyle = alpha(cm, 0.16); ctx.fillRect(xa, yB - hB / 2, xb - xa, hB);
    ctx.strokeRect(x0, yB - hB / 2, xb - x0, hB); ctx.restore();
    line(ctx, xa, yB - hB / 2 - 8, xa, yB + hB / 2 + 8, cm, 4);
    line(ctx, x0, yB + hB / 2 + 6, xa, yB + hB / 2 + 6, c1, 5); line(ctx, xa, yB + hB / 2 + 6, xb, yB + hB / 2 + 6, c2, 5);
    text(ctx, 'p₁ = ' + whole(P1) + ' kg·m/s', x0 - 14, yB, cm, { size: 19, weight: 600, align: 'right' });
    text(ctx, 'p₂ = ' + whole(f.ptot - Math.round(P1)) + ' kg·m/s', xb + 14, yB, cm, { size: 19, weight: 600 });
    hbracket(ctx, x0, xb, yB + hB / 2 + 28, cm, 'p₁ + p₂ = ' + whole(f.ptot) + ' kg·m/s', { side: 'below', size: 20 });
    if (f.hits && tau > f.tc) {
      const xo = x0 + BS * f.P1, moved = f.P1 - Math.round(P1);
      line(ctx, xo, yB - hB / 2 - 8, xo, yB + hB / 2 + 8, PAL.muted, 2, [5, 5]);
      if (xo - xa > 3) hbracket(ctx, xa, xo, yB - hB / 2 - 18, cm, whole(moved) + ' kg·m/s has passed from car 1 to car 2', { side: 'above', size: 19 });
    }
    /* the graph: fixed at 0 to 1.8 s, the length of every pass, by 0 to 50,000 kg·m/s */
    const box = { l: 250, r: 1240, t: 618, b: 792 };
    const ax = axes(ctx, box, [0, T], [0, 50000], { xl: 't (s)', yl: 'p (kg·m/s)', xc: C('time'), yc: cm, nx: 9, ny: 5, fx: (v) => fmt(v, 1), fy: (v) => whole(v) });
    if (f.hits) {
      ctx.save(); ctx.fillStyle = alpha(C('time'), 0.16); ctx.fillRect(ax.X(f.tc), box.t, ax.X(f.tc + DT) - ax.X(f.tc), box.b - box.t); ctx.restore();
      text(ctx, 'Δt = 0.20 s, bumpers touching', ax.X(f.tc + DT / 2), box.t - 18, C('time'), { size: 17, align: 'center' });
    }
    plot(ctx, ax, () => f.ptot, cm, { w: 6 });
    plot(ctx, ax, f.p1, cm, { w: 3.5 });
    plot(ctx, ax, f.p2, cm, { w: 3.5, dash: [9, 7] });
    legend(ctx, ax, [{ s: 'p₁ + p₂', color: cm, w: 6 }, { s: 'p₁, car 1', color: cm, w: 3.5 }, { s: 'p₂, car 2', color: cm, w: 3.5, dash: [9, 7] }], { corner: 'below', size: 17 });
    dot(ctx, ax.X(tau), ax.Y(P1), cm, true, 8); dot(ctx, ax.X(tau), ax.Y(P2), cm, false, 8); dot(ctx, ax.X(tau), ax.Y(f.ptot), cm, true, 8);
    topline(ctx, !f.hits ? 'Car 1 is no faster than car 2, so it never catches it.'
      : touching ? 'While the bumpers touch, ' + whole(f.Fc) + ' N pushes car 2 forward and the same force pushes car 1 back.'
      : after ? 'Car 1 lost ' + whole(f.P1 - f.P1p) + ' kg·m/s and car 2 gained ' + whole(f.P1 - f.P1p) + ' kg·m/s, so the total is still ' + whole(f.ptot) + ' kg·m/s.'
      : 'Car 1 closes on car 2 at ' + fmt(f.u1 - f.u2, 1) + ' m/s, and together they carry ' + whole(f.ptot) + ' kg·m/s.');
    const before = `\\kptot = \\kpone + \\kptwo = ${tnum(f.P1)}${KGMS} + ${tnum(f.P2)}${KGMS} = ${tnum(f.ptot)}${KGMS}`;
    tex(d.readout, !f.hits ? before : before
      + ` \\\\ \\kptotprime = \\kponeprime + \\kptwoprime = ${tnum(f.P1p)}${KGMS} + ${tnum(f.P2p)}${KGMS} = ${tnum(f.ptot)}${KGMS}`
      + ` \\\\ \\Delta \\kpone = \\kFone \\kdt = (${tnum(-f.Fc)}\\ \\text{N})(${fmt(DT, 2)}\\ \\text{s}) = ${tnum(f.P1p - f.P1)}${KGMS} = -\\Delta \\kptwo`);
  }
  /* the pass takes about five seconds, of which the fifth of a second of contact is given one and a half */
  register(d.fig, { update: (dt) => cy.step(dt, () => { const t = cy.now(); return v1.v > v2.v && t > TC && t < TC + DT ? DT / 1.5 : (T - DT) / 3.2; }), draw });
})();

/* =====================================================================
   FIGURE 8.4: a space probe separating in flight. The push that parts
   the nose from the body is internal, so the horizontal momentum of the
   two together is what it was, and their center of mass keeps the path
   of the whole probe; the weight is external, so the vertical momentum
   falls all the while. The flight has a time in it, so the figure loops
   once per flight and takes the scrubber.
===================================================================== */
(function () {
  const d = sim('sim-probe', 826);
  /* the book gives no numbers: a 1,000 kg probe launched at 500 m/s, a quarter of it the nose */
  const M = 1000, MN = 250, MB = 750, V0 = 500;
  const th = ctl(d.controls, { label: '\\kthetao', cls: 'angle', min: 35, max: 60, step: 1, value: 60, unit: '°', dec: 0, onInput: reset, aria: 'launch angle' });
  const tsep = ctl(d.controls, { label: '\\kt_{\\text{sep}}', cls: 'time', min: 42, max: 55, step: 1, value: 52, unit: 's', dec: 0, onInput: reset, aria: 'time at which the nose is pushed off' });
  const dp = ctl(d.controls, { label: '\\kdp', cls: 'momentum', min: 0, max: 50000, step: 2500, value: 30000, unit: 'kg·m/s', dec: 0, fmt: (v) => groups(v) + ' kg·m/s', onInput: reset, aria: 'impulse each piece gives the other' });
  function model() {
    const vx = V0 * Math.cos(th.v * RAD), vy = V0 * Math.sin(th.v * RAD), T = (2 * vy) / G, ts = tsep.v;
    const cmx = (t) => vx * t, cmy = (t) => vy * t - 0.5 * G * t * t;
    const vys = vy - G * ts, sp = Math.hypot(vx, vys), ux = vx / sp, uy = vys / sp, xs = cmx(ts), ys = cmy(ts);
    const piece = (dv) => {
      const wx = vx + dv * ux, wy = vys + dv * uy, land = (wy + Math.sqrt(wy * wy + 2 * G * ys)) / G;
      return { wx, wy, land, x: (t) => (t <= ts ? cmx(t) : xs + wx * (t - ts)), y: (t) => (t <= ts ? cmy(t) : ys + wy * (t - ts) - 0.5 * G * (t - ts) ** 2), vy: (t) => (t <= ts ? vy - G * t : wy - G * (t - ts)), vx: (t) => (t <= ts ? vx : wx) };
    };
    const nose = piece(dp.v / MN), body = piece(-dp.v / MB);
    const px = Math.round(M * vx), pn0 = Math.round(MN * vx), pn1 = Math.round(MN * nose.wx);
    return { vx, vy, T, ts, ux, uy, cmx, cmy, nose, body, end: ts + Math.min(nose.land, body.land), px, pn0, pn1, py: (t) => M * (vy - G * t) };
  }
  const cy = cycle(() => model().end, 1.2);
  function reset() { cy.reset(); }
  let hits = [];
  hover(d.stage, () => hits);
  /* the two pieces, each about its own center and pointing along +x: the body with its fins, and the nose cone */
  const BODY = [[32, -9], [-20, -9], [-38, -22], [-32, 0], [-38, 22], [-20, 9], [32, 9]], NOSE = [[-15, -9], [-2, -9], [15, 0], [-2, 9], [-15, 9]];
  function shape(ctx, pts, x, y, a, s, color, fill) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
    ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(color, fill); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2.5 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const f = model(), tau = cy.now(), after = tau > f.ts, cpr = F.ref('probe'), cm = C('momentum');
    /* the sky at one true scale, 40 km across on 1220 units, which leaves a row for the key above it: the
       highest flight the sliders make (60°, or a nose pushed off hard at 42 s while still climbing)
       tops out under 10 km, and the farthest nose is 31 km out and 2 km up when the body lands */
    const box = { l: 90, r: 1310, t: 110, b: 470 }, SK = 1220 / 40000;
    const X = (m) => box.l + m * SK, Y = (m) => box.b - m * SK;
    line(ctx, 30, box.b, 1370, box.b, PAL.muted, 3);
    scale(ctx, (km) => X(km * 1000), 0, 35, 5, box.b + 20, 'km', 1);
    /* the pieces are drawn far larger than life, each about its own center; before they part they are
       one probe whose center of mass, a quarter of the way from the body's center to the nose's, is on the path */
    const PS = 1.2, DJ = 47 * PS, t = Math.min(tau, f.end);
    const ang = (p) => Math.atan2(-p.vy(t), p.vx(t));
    const a0 = after ? Math.atan2(-f.uy, f.ux) : ang(f.nose), ox = Math.cos(a0) * DJ, oy = Math.sin(a0) * DJ;
    const N = (tt) => ({ x: X(f.nose.x(tt)) + 0.75 * ox, y: Y(f.nose.y(tt)) + 0.75 * oy }), B = (tt) => ({ x: X(f.body.x(tt)) - 0.25 * ox, y: Y(f.body.y(tt)) - 0.25 * oy });
    const pn = N(t), pb = B(t), pc = { x: X(f.cmx(t)), y: Y(f.cmy(t)) };
    /* the parabola of the whole probe, which the center of mass keeps, and behind each piece its own path */
    curveXY(ctx, (q) => X(f.cmx(q)), (q) => Y(f.cmy(q)), 0, f.T, PAL.muted, 3, [10, 10]);
    curveXY(ctx, (q) => X(f.cmx(q)), (q) => Y(f.cmy(q)), 0, Math.min(t, f.ts), cpr, 4);
    if (after) { curveXY(ctx, (q) => N(q).x, (q) => N(q).y, f.ts, t, cpr, 3); curveXY(ctx, (q) => B(q).x, (q) => B(q).y, f.ts, t, cpr, 3); }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1400, box.b - 1); ctx.clip();   /* nothing is drawn under the ground */
    shape(ctx, BODY, pb.x, pb.y, ang(f.body), PS, cpr, 0.3); shape(ctx, NOSE, pn.x, pn.y, ang(f.nose), PS, cpr, 0.85);
    ctx.restore();
    cross(ctx, pc.x, pc.y, PAL.panel, 17); cross(ctx, pc.x, pc.y, C('position'), 14);
    /* the momentum of the two pieces together, in a panel of its own as the book sets it apart, on one
       scale: 3,200 kg·m/s to the unit, so neither component passes 136 units */
    const pp = { l: 1040, r: 1330, t: 96, b: 392 }, o = { x: 1076, y: 248 }, LP = 1 / 3200, py = f.py(t);
    ctx.save(); ctx.strokeStyle = PAL.rule; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(pp.l, pp.t, pp.r - pp.l, pp.b - pp.t, 6); ctx.stroke(); ctx.restore();
    text(ctx, 'momentum of the system', pp.r - 14, pp.t + 20, PAL.muted, { size: 17, align: 'right' });
    arrow(ctx, o.x, o.y, o.x + f.px * LP, o.y, cm, 5);
    if (Math.abs(py * LP) > 7) arrow(ctx, o.x, o.y, o.x, o.y - py * LP, cm, 5); else dot(ctx, o.x, o.y, cm, true, 5);
    text(ctx, 'pₓ = ' + whole(f.px) + ' kg·m/s', o.x + 16, o.y - 26, cm, { size: 18, weight: 600 });
    text(ctx, 'pᵧ = ' + whole(Math.round(py / 100) * 100) + ' kg·m/s', o.x + 16, o.y + 28, cm, { size: 18, weight: 600 });
    /* what is what, in a row above the sky, since a name beside a piece would land on the ground or the panel */
    legend(ctx, { l: 30, r: 1030, t: 96, b: 470 }, [
      { s: 'nose, 250 kg', draw: (c, x, y) => shape(c, NOSE, x, y, 0, 1.1, cpr, 0.85) },
      { s: 'body, 750 kg', draw: (c, x, y) => shape(c, BODY, x + 2, y, 0, 0.6, cpr, 0.3) },
      { s: 'center of mass', draw: (c, x, y) => cross(c, x, y, C('position'), 11) },
      { s: 'path of the whole probe', color: PAL.muted, w: 3, dash: [10, 10] },
    ], { corner: 'tl', row: true, panel: false, size: 17 });
    text(ctx, 'the probe is drawn far larger than life', 40, 152, PAL.muted, { size: 17 });
    /* the graph: fixed at 0 to 100 s (the longest flight, at 60°, lasts 88 s) by 0 to 500,000 kg·m/s,
       the whole momentum of the launch, so that what the pieces trade can be read; the vertical
       momentum falls out of it through zero at the top of the flight and is pinned at the edge */
    const gb = { l: 250, r: 1240, t: 590, b: 760 };
    const ax = axes(ctx, gb, [0, 100], [0, 500000], { xl: 't (s)', yl: 'p (kg·m/s)', xc: C('time'), yc: cm, nx: 5, ny: 4, fx: (v) => fmt(v, 0), fy: (v) => whole(v) });
    line(ctx, ax.X(f.ts), gb.t, ax.X(f.ts), gb.b, C('time'), 2, [4, 8]);
    text(ctx, 'the nose is pushed off', ax.X(f.ts) + 10, gb.t + 15, C('time'), { size: 17, bg: alpha(PAL.panel, 0.85) });
    const R = [0, f.end];
    plot(ctx, ax, (q) => f.py(q), cm, { w: 4, x: R, dash: [12, 8] });
    plot(ctx, ax, (q) => MN * f.nose.vx(q), cm, { w: 3, x: R, dash: [3, 6] });
    plot(ctx, ax, (q) => MB * f.body.vx(q), cm, { w: 3, x: R });
    plot(ctx, ax, () => f.px, cm, { w: 6, x: R });
    legend(ctx, ax, [{ s: 'pₓ of the system', color: cm, w: 6 }, { s: 'pₓ of the body', color: cm, w: 3 }, { s: 'pₓ of the nose', color: cm, w: 3, dash: [3, 6] }, { s: 'pᵧ of the system', color: cm, w: 4, dash: [12, 8] }], { corner: 'above', size: 17 });
    dot(ctx, ax.X(t), ax.Y(f.px), cm, true, 8);
    if (py >= 0) dot(ctx, ax.X(t), ax.Y(py), cm, false, 8); else F.pinned(ctx, gb, ax.X, ax.Y, t, py, cm, 'pᵧ = ' + whole(Math.round(py / 100) * 100));
    topline(ctx, !after
      ? 'The weight takes ' + whole(M * G) + ' kg·m/s from $\\kpy$ every second, and nothing changes $\\kpx$.'
      : 'The pieces pushed only on each other, so $\\kpx$ of the two together is still ' + whole(f.px) + ' kg·m/s.');
    const pn_ = after ? f.pn1 : f.pn0;
    tex(d.readout, `\\kpx = \\kp_{x\\,\\text{nose}} + \\kp_{x\\,\\text{body}} = ${tnum(pn_)}${KGMS} + ${tnum(f.px - pn_)}${KGMS} = ${tnum(f.px)}${KGMS}`
      + ` \\\\ \\Delta \\kpy = -\\km \\kg \\kt = -(1{,}000\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(t, 1)}\\ \\text{s}) = ${tnum(-M * G * t)}${KGMS}`);
    const path = [];
    for (let i = 1; i < 14; i++) { const q = (f.T * i) / 14; path.push({ x: X(f.cmx(q)), y: Y(f.cmy(q)), r: 12, name: 'the path of the whole probe, and of the center of mass' }); }
    hits = [
      { x: pc.x, y: pc.y, r: 16, name: 'the center of mass' },
      { x: pn.x, y: pn.y, r: 22, name: after ? 'the nose, ' + whole(f.pn1) + ' kg·m/s forward' : 'the nose, still joined to the body' },
      { x: pb.x, y: pb.y, r: 34, name: after ? 'the body, ' + whole(f.px - f.pn1) + ' kg·m/s forward' : 'the body' },
      { x: o.x + (f.px * LP) / 2, y: o.y, r: 16, name: 'the horizontal momentum of the system' },
      { x: o.x, y: o.y - (py * LP) / 2, r: 16, name: 'the vertical momentum of the system' },
      ...path,
    ];
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => model().end / 6), draw });
})();

/* =====================================================================
   SIM: the center of mass of two colliding carts. The total momentum is
   the momentum of the center of mass, so the cross keeps one velocity
   through the collision whether the carts stick or bounce apart. The
   motion has a time in it, so the figure loops and takes the scrubber.
===================================================================== */
(function () {
  const d = sim('sim-center-of-mass', 786);
  /* cart 1 is the 0.50 kg cart of the section's AP items; a cart is 1.2 m long so that it reads on a
     track long enough for 10 m/s; the carts meet at x = 0 at 0.6 s, half way through every run */
  const M1 = 0.5, LC = 1.2, TC = 0.6, T = 1.2;
  const m2 = ctl(d.controls, { label: '\\km_{\\htmlData{ref=cart-2}{2}}', cls: 'mass', min: 0.2, max: 2, step: 0.1, value: 0.5, unit: 'kg', dec: 2, onInput: reset, aria: 'mass of cart 2' });
  const v1 = ctl(d.controls, { label: '\\kv_{\\htmlData{ref=cart-1}{1}}', cls: 'velocity', min: 0, max: 10, step: 0.5, value: 6, unit: 'm/s', dec: 1, onInput: reset, aria: 'velocity of cart 1' });
  const v2 = ctl(d.controls, { label: '\\kv_{\\htmlData{ref=cart-2}{2}}', cls: 'velocity', min: -4, max: 6, step: 0.5, value: 0, unit: 'm/s', dec: 1, onInput: reset, aria: 'velocity of cart 2' });
  const out = choice(d.controls, { label: '\\text{the carts}', options: [{ value: 'stick', label: 'stick together' }, { value: 'bounce', label: 'bounce apart' }], value: 'stick', aria: 'what the carts do when they meet' });
  const cy = cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  function model() {
    const M2 = m2.v, u1 = v1.v, u2 = v2.v, hits = u1 > u2 + 0.01, Mt = M1 + M2;
    /* e runs from 0, the carts leaving together, to 1, the carts parting as fast as they met */
    const e = out.mix((v) => (v === 'stick' ? 0 : 1)), ptot = M1 * u1 + M2 * u2, vcm = ptot / Mt;
    const w1 = hits ? vcm - (e * M2 * (u1 - u2)) / Mt : u1, w2 = hits ? vcm + (e * M1 * (u1 - u2)) / Mt : u2;
    const leg = (x0, u, w) => (t) => (hits ? x0 + (t < TC ? u : w) * (t - TC) : x0 + (x0 < 0 ? -2.5 : 0.5) + u * t);
    const x1 = leg(-LC / 2, u1, w1), x2 = leg(LC / 2, u2, w2);
    return { M2, Mt, u1, u2, hits, e, ptot, vcm, w1, w2, x1, x2, cm: (t) => (M1 * x1(t) + M2 * x2(t)) / Mt };
  }
  function draw() {
    const { ctx } = begin(d.c);
    const f = model(), tau = cy.now(), aft = f.hits && tau >= TC, c1 = F.ref('cart-1'), c2 = F.ref('cart-2'), cx = C('position'), cv = C('velocity');
    /* the track on one fixed scale, 92 units to the meter, 7 m either side of the place the carts meet,
       which holds every start the sliders make; a cart thrown back faster than that leaves the canvas */
    const X = (m) => 700 + m * 92, yT = 232, W = LC * 92, a = f.x1(tau), b = f.x2(tau), c = f.cm(tau);
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(60, yT, 1280, 16); ctx.restore(); line(ctx, 60, yT, 1340, yT, PAL.muted, 2);
    scale(ctx, X, -6, 6, 2, yT + 116, 'm', 1);
    /* the center of mass under the track, with a mark left behind every 0.1 s: evenly spaced marks are one velocity */
    const yC = yT + 50;
    line(ctx, X(c), yT - 84, X(c), yC - 18, alpha(cx, 0.6), 2, [4, 6]);
    for (let q = 0; q <= tau + 1e-6; q += 0.1) dot(ctx, X(f.cm(q)), yC, alpha(cx, 0.45), true, 5);
    F.cart(ctx, X(a), yT - 50, W, 60, c1); F.cart(ctx, X(b), yT - 50, W, 60, c2);
    if (X(a) > 50) text(ctx, '0.50 kg', X(a), yT - 50, C('mass'), { size: 20, weight: 600, align: 'center' });
    if (X(b) < 1350) text(ctx, fmt(f.M2, 2) + ' kg', X(b), yT - 50, C('mass'), { size: 20, weight: 600, align: 'center' });
    cross(ctx, X(c), yC, PAL.panel, 17); cross(ctx, X(c), yC, cx, 14);
    /* velocities on one scale, 8 units to the m/s; cart 1's name to its left and cart 2's to its right */
    const LV = 8, yV = yT - 106, va = aft ? f.w1 : f.u1, vb = aft ? f.w2 : f.u2, nm = aft ? ['v′₁', 'v′₂'] : ['v₁', 'v₂'];
    const vec = (x, v) => { if (Math.abs(v) * LV > 7) arrow(ctx, x, yV, x + v * LV, yV, cv, 4); else dot(ctx, x, yV, cv, true, 5); };
    vec(X(a), va); vec(X(b), vb);
    text(ctx, nm[0] + ' = ' + fmt(va, aft ? 2 : 1) + ' m/s', Math.max(150, Math.min(X(a), X(a) + va * LV) - 14), yV, cv, { size: 19, weight: 600, align: 'right' });
    text(ctx, nm[1] + ' = ' + fmt(vb, aft ? 2 : 1) + ' m/s', Math.min(1250, Math.max(X(b), X(b) + vb * LV) + 14), yV, cv, { size: 19, weight: 600 });
    if (Math.abs(f.vcm) * LV > 7) arrow(ctx, X(c), yC, X(c) + f.vcm * LV, yC, cv, 4);
    const cw = F.measure(ctx, 'center of mass, v_{cm} = ' + fmt(f.vcm, 2) + ' m/s', { size: 19, weight: 600 });
    F.rich(ctx, [['center of mass, ', cx], ['v_{cm} = ' + fmt(f.vcm, 2) + ' m/s', cv]], clamp(X(c) - cw / 2, 70, 1330 - cw), yC + 32, { size: 19, weight: 600 });
    /* the graph: fixed at 0 to 1.2 s, the length of every run, by ±6 m, the track above */
    const box = { l: 250, r: 1240, t: 440, b: 716 };
    const ax = axes(ctx, box, [0, T], [-6, 6], { xl: 't (s)', yl: 'x (m)', xc: C('time'), yc: cx, nx: 6, ny: 4, fx: (v) => fmt(v, 1), fy: (v) => fmt(v, 0) });
    if (f.hits) { line(ctx, ax.X(TC), box.t, ax.X(TC), box.b, C('time'), 2, [4, 8]); text(ctx, 'the carts meet', ax.X(TC) + 10, box.b - 14, C('time'), { size: 17 }); }
    plot(ctx, ax, f.x1, c1, { w: 4 }); plot(ctx, ax, f.x2, c2, { w: 4 }); plot(ctx, ax, f.cm, cx, { w: 5, dash: [14, 6] });
    legend(ctx, ax, [{ s: 'cart 1', color: c1, w: 4 }, { s: 'cart 2', color: c2, w: 4 }, { s: 'center of mass', color: cx, w: 5, dash: [14, 6] }], { corner: 'above', size: 17 });
    dot(ctx, ax.X(tau), ax.Y(clamp(a, -6, 6)), c1, true, 8); dot(ctx, ax.X(tau), ax.Y(clamp(b, -6, 6)), c2, true, 8); dot(ctx, ax.X(tau), ax.Y(clamp(c, -6, 6)), cx, true, 8);
    topline(ctx, !f.hits ? 'Cart 1 never catches cart 2, and their center of mass moves at ' + fmt(f.vcm, 2) + ' m/s all the same.'
      : !aft ? 'The carts close at ' + fmt(f.u1 - f.u2, 1) + ' m/s while their center of mass moves at ' + fmt(f.vcm, 2) + ' m/s.'
      : out.value === 'stick' ? 'Stuck together, the carts move at ' + fmt(f.vcm, 2) + ' m/s, the velocity their center of mass had all along.'
      : 'The carts bounce apart, and their center of mass still moves at ' + fmt(f.vcm, 2) + ' m/s.');
    const m1t = '\\km_{\\htmlData{ref=cart-1}{1}}', m2t = '\\km_{\\htmlData{ref=cart-2}{2}}', kg = (m) => `(${fmt(m, 2)}\\ \\text{kg})`, ms = (v, n) => `(${tdec(v, n)}\\ \\text{m/s})`;
    const res = ` = ${tdec(f.vcm, 2)}\\ \\text{m/s}`, den = `${fmt(f.Mt, 2)}\\ \\text{kg}`;
    tex(d.readout, `\\kvcm = \\frac{\\kptot}{${m1t} + ${m2t}} = \\frac{${kg(M1)}${ms(f.u1, 1)} + ${kg(f.M2)}${ms(f.u2, 1)}}{${den}}${res}`
      + (f.hits ? ` \\\\ {\\kvcm}' = \\frac{\\kptotprime}{${m1t} + ${m2t}} = \\frac{${kg(M1)}${ms(f.w1, 2)} + ${kg(f.M2)}${ms(f.w2, 2)}}{${den}}${res}` : ''));
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T / 4.5), draw });
})();
};
