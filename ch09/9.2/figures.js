/* Figures for section 9.2 The Second Condition for Equilibrium. Boots against the section's text article.
   The door swings and the hockey stick rocks, since which way and how readily a torque turns a
   body is their point; the two seesaws stand still and answer their sliders. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['9.2'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, choice, register, begin, line, arrow, dot, text, headline, hbracket, vbracket, fixed, silhouette, label, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const G = 9.80, RAD = Math.PI / 180, TAU = 2 * Math.PI;
const cosd = (a) => Math.cos(a * RAD), sind = (a) => Math.sin(a * RAD);
/* a value that rounds to nothing at d decimals is nothing, so that no reading shows a signed zero */
const eps = (v, d) => (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v);
/* a number written with the typographic minus, and one that always carries its sign */
const num = (v, d) => { const x = eps(v, d); return (x < 0 ? '−' : '') + fmt(Math.abs(x), d); };
const plus = (v, d) => { const x = eps(v, d); return (x === 0 ? '' : x < 0 ? '−' : '+') + fmt(Math.abs(x), d); };
/* the foot of the perpendicular dropped from (px, py) onto the line through
   (ax, ay) along the unit direction (ux, uy) */
function foot(px, py, ax, ay, ux, uy) {
  const k = (px - ax) * ux + (py - ay) * uy;
  return { x: ax + k * ux, y: ay + k * uy };
}

/* ---------- sprites, in ink ---------- */
/* a child sitting on a plank at (x, y), facing the way `face` points: the library's seated
   figure, scaled to a child and with the seat rather than the feet on the plank */
function child(ctx, x, y, color, s, face) {
  const k = s * 0.9;
  silhouette(ctx, { x: x - face * 10 * k, y: y + 46 * k, s: k, face, pose: 'sit', color, hands: [{ x: 14, y: -56 }, { x: 8, y: -54 }] });
}
/* the fulcrum a plank is balanced on, its point at (x, y) and h tall */
function fulcrum(ctx, x, y, h, color) {
  ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = color || PAL.muted; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x - h * 0.66, y + h); ctx.lineTo(x + h * 0.66, y + h); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  line(ctx, x - h, y + h, x + h, y + h, PAL.muted, 4);
}

/* a polyline, and an arc about (cx, cy) from the page angle a0 through `sweep` radians
   (counterclockwise positive, as the reader sees it), with an arrowhead at its end if asked */
function poly(ctx, pts, color, w, dash, close, fill) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  if (close) ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); ctx.restore();
}
function arcPts(cx, cy, R, a0, sweep) {
  const n = Math.max(2, Math.ceil(Math.abs(sweep) / 0.05)), pts = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (sweep * i) / n; pts.push({ x: cx + R * Math.cos(a), y: cy - R * Math.sin(a) }); }
  return pts;
}
function sweepArrow(ctx, cx, cy, R, a0, sweep, color, w) {
  const pts = arcPts(cx, cy, R, a0, sweep), e = pts[pts.length - 1], a = a0 + sweep, s = Math.sign(sweep) || 1;
  poly(ctx, pts.slice(0, -1), color, w);
  arrow(ctx, e.x + 22 * s * Math.sin(a), e.y + 22 * s * Math.cos(a), e.x, e.y, color, w);
  return e;
}
/* the part of the line through (x, y) along (ux, uy) that stays inside the box */
function clipLine(x, y, ux, uy, l, t, r, b) {
  let lo = -3000, hi = 3000;
  for (const [p, u, a, z] of [[x, ux, l, r], [y, uy, t, b]]) {
    if (Math.abs(u) < 1e-9) continue;
    const k1 = (a - p) / u, k2 = (z - p) / u;
    lo = Math.max(lo, Math.min(k1, k2)); hi = Math.min(hi, Math.max(k1, k2));
  }
  return [x + lo * ux, y + lo * uy, x + hi * ux, y + hi * uy];
}
/* a small square in the corner at p between the unit directions a and b */
function square(ctx, p, a, b, color) {
  const k = 16;
  poly(ctx, [{ x: p.x + k * a.x, y: p.y + k * a.y }, { x: p.x + k * (a.x + b.x), y: p.y + k * (a.y + b.y) }, { x: p.x + k * b.x, y: p.y + k * b.y }], color, 2);
}

/* =====================================================================
   FIGURE 9.6: the door from overhead, hinged at the wall. The book's six
   panels are five changes to one push, each to be set against panel (a).
   Here the door swings from rest under the torque of the push, and a
   dashed door swings beside it under panel (a)'s 32.0 N·m. A constant
   torque from rest turns the door through an angle proportional to the
   torque in a given time, so the two angles stand in the ratio of the
   torques at every instant of the loop.
===================================================================== */
(function () {
  const H = 790;
  const d = sim('sim-door', H);
  const Fs = ctl(d.controls, { label: '\\kF', cls: 'force', min: 0, max: 60, step: 1, value: 40, unit: 'N', dec: 0, onInput: reset, aria: 'the size of the push' });
  const rs = ctl(d.controls, { label: '\\krlev', cls: 'position', min: 0.05, max: 0.9, step: 0.025, value: 0.8, unit: 'm', dec: 3, onInput: reset, aria: 'the distance from the hinges to the push' });
  /* θ lies between the force and the line from its point of application back to the hinges, so it runs 0° to 180° */
  const ts = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 180, step: 5, value: 90, unit: '°', dec: 0, onInput: reset, aria: 'the angle between the push and the line back to the hinges',
    specials: [{ at: 0, label: 'along the door' }, { at: 90, label: 'square to the door' }, { at: 180, label: 'along the door' }] });
  const way = choice(d.controls, { label: '\\text{it turns}', options: [{ value: 'ccw', label: 'counterclockwise' }, { value: 'cw', label: 'clockwise' }], value: 'ccw', onInput: reset, aria: 'which way the push turns the door' });
  /* 640 units a metre, which keeps the longest perpendicular lever arm on the stage both ways; the largest torque, 54 N·m, swings the door 18° */
  const HX = 320, HY = 420, S = 640, LEN = 0.9, TH = 0.02, KF = 3, T = 3, KPHI = (18 / 54) * RAD, TREF = 32;
  const cy = F.cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const fc = C('force'), pc = C('position'), tc = C('torque'), ac = C('angle'), cd = F.ref('door'), ch = F.ref('hinges');
    const r = rs.v, Fv = Fs.v, th = ts.v, sg = way.value === 'ccw' ? 1 : -1;
    const tau = sg * r * Fv * sind(th), tv = eps(tau, 1), rp = r * sind(th), same = Math.abs(Math.abs(tau) - TREF) < 0.05;
    const k = Math.pow(Math.min(1, cy.now() / T), 2), phi = KPHI * tau * k, phiRef = KPHI * sg * TREF * k;
    /* a point u metres along the door and v metres off it, for a door turned through a */
    const P = (u, v, a = phi) => ({ x: HX + S * (u * Math.cos(a) - v * Math.sin(a)), y: HY - S * (u * Math.sin(a) + v * Math.cos(a)) });
    const ratio = Math.abs(tau) / TREF;
    const rows = headline(ctx, Fv === 0 ? 'With no force on it the door stays where it is.'
      : tv === 0 ? 'A force along the door only ' + (th < 90 ? 'pushes' : 'pulls') + ' on the hinges, so the door does not turn.'
      : same && th === 90 && Fv === 40 ? 'A 40 N push square to the door, 0.800 m from the hinges, makes 32.0 N·m.'
      : fmt(Math.abs(tau), 1) + ' N·m swings the door ' + fmt(ratio, 2) + ' times as far as 32.0 N·m does in the same time.');
    const lab = labeller(ctx, H, { headline: rows });
    /* the wall, and where the door starts */
    fixed(ctx, 40, HY - 28, HX - 56, 56);
    lab.block(40, HY - 28, HX - 16, HY + 28);
    text(ctx, 'the wall', 40 + (HX - 56) / 2, HY + 50, PAL.muted, { size: 19, align: 'center' });
    line(ctx, HX, HY, HX + LEN * S + 60, HY, alpha(PAL.ink, 0.35), 2, [4, 8]);
    if (Math.abs(phi) > 4 * RAD) lab.add('at rest', HX + LEN * S + 60, HY, 1, 0, PAL.muted, 18, 14);
    /* the same door under the push of panel (a), for comparison */
    if (!same && k > 0.02) {
      poly(ctx, [P(0, -TH, phiRef), P(LEN, -TH, phiRef), P(LEN, TH, phiRef), P(0, TH, phiRef)], alpha(PAL.ink, 0.5), 2, [8, 7], true);
      const e = P(LEN, 0, phiRef);
      if (Math.abs(phi - phiRef) > 5 * RAD) lab.add('under 32.0 N·m', e.x, e.y, Math.cos(phiRef), -Math.sin(phiRef), PAL.muted, 18, 18);
    }
    /* the door and its knob */
    poly(ctx, [P(0, -TH), P(LEN, -TH), P(LEN, TH), P(0, TH)], cd, 3, null, true, alpha(cd, 0.2));
    hits = [];
    for (const v of [-1, 1]) { const q = P(0.87, v * (TH + 0.007)); dot(ctx, q.x, q.y, cd, true, 6); hits.push({ x: q.x, y: q.y, r: 16, name: 'the knob' }); }
    for (let u = 0; u <= LEN + 0.001; u += 0.045) { const q = P(u, 0); lab.block(q.x - 16, q.y - 16, q.x + 16, q.y + 16); }
    const Q = P(r, 0);
    /* the force in the door's own frame points at θ from the line back to the hinges, from the near side for a
       counterclockwise turn and from the far side for a clockwise one; its head is on the door, as the book draws it */
    const fu = -cosd(th), fv = sg * sind(th);
    const ux = fu * Math.cos(phi) - fv * Math.sin(phi), uy = -(fu * Math.sin(phi) + fv * Math.cos(phi));
    const bs = th < 90 ? -sg : sg;                                 /* the side of the door left free for the r bracket */
    if (Fv > 0) {
      const [x1, y1, x2, y2] = clipLine(Q.x, Q.y, ux, uy, 10, rows === 2 ? 100 : 72, 1390, H - 10);
      line(ctx, x1, y1, x2, y2, alpha(PAL.ink, 0.4), 2.5, [10, 10]);
      const tx = Q.x - Fv * KF * ux, ty = Q.y - Fv * KF * uy;
      arrow(ctx, tx, ty, Q.x, Q.y, fc, 5);
      for (let q = 0; q <= 1.001; q += 0.125) lab.block(Q.x + (tx - Q.x) * q - 9, Q.y + (ty - Q.y) * q - 9, Q.x + (tx - Q.x) * q + 9, Q.y + (ty - Q.y) * q + 9);
      lab.add('F = ' + fmt(Fv, 0) + ' N', tx, ty, -ux, -uy, fc, 21, 20);
      /* θ, at the point of application */
      const a0 = Math.PI + phi, sw = -sg * th * RAD;
      if (th > 12 && th < 168) {
        poly(ctx, arcPts(Q.x, Q.y, 58, a0, sw), ac, 2.5);
        const m = a0 + sw / 2;
        lab.add('θ = ' + fmt(th, 0) + '°', Q.x + 58 * Math.cos(m), Q.y - 58 * Math.sin(m), Math.cos(m), -Math.sin(m), ac, 20, 20);
      } else lab.add('θ = ' + fmt(th, 0) + '°', Q.x, Q.y, Math.sin(phi) * bs, Math.cos(phi) * bs, ac, 20, 44);
      /* the perpendicular lever arm, from the hinges square to the line of action */
      if (rp > 0.012 && Math.abs(th - 90) > 0.5) {
        const fp = foot(HX, HY, Q.x, Q.y, ux, uy), L = Math.hypot(fp.x - HX, fp.y - HY);
        line(ctx, HX, HY, fp.x, fp.y, pc, 3, [6, 8]);
        square(ctx, fp, { x: (HX - fp.x) / L, y: (HY - fp.y) / L }, { x: Math.sign(90 - th) * -ux, y: Math.sign(90 - th) * -uy }, pc);
        lab.beside({ x1: HX, y1: HY, x2: fp.x, y2: fp.y }, th < 90 ? (sg > 0 ? 'left' : 'right') : (sg > 0 ? 'right' : 'left'), 'r⊥ = ' + fmt(rp, 3) + ' m', pc, 20);
      }
    }
    /* r, along the door from the hinges to the point of application, on the side the force leaves free */
    const b0 = P(0, bs * 0.06), b1 = P(r, bs * 0.06);
    line(ctx, b0.x, b0.y, b1.x, b1.y, pc, 3);
    for (const u of [0, r]) { const p0 = P(u, bs * 0.048), p1 = P(u, bs * 0.072); line(ctx, p0.x, p0.y, p1.x, p1.y, pc, 3); }
    lab.beside({ x1: b0.x, y1: b0.y, x2: b1.x, y2: b1.y }, bs > 0 ? 'left' : 'right', (th === 90 ? 'r = r⊥ = ' : 'r = ') + fmt(r, 3) + ' m', pc, 20, { gap: 24 });
    dot(ctx, Q.x, Q.y, PAL.ink, true, 6);
    dot(ctx, HX, HY, ch, false, 10);
    lab.add('the hinges', HX, HY, -0.4, -1, ch, 19, 44);
    /* which way the door turns, at its free edge */
    if (tv !== 0) {
      const sw = sg * Math.max(Math.abs(phi), 3 * RAD), e = sweepArrow(ctx, HX, HY, LEN * S + 30, 0, sw, tc, 5);
      lab.add('τ', e.x, e.y, Math.cos(sw), -Math.sin(sw), tc, 24, 24);
    }
    lab.flush();
    const s = sg > 0 ? '' : '-';
    tex(d.readout, `\\ktau = ${s}\\krlev\\kF\\sin\\ktheta = ${s}(${fmt(r, 3)}\\ \\text{m})(${fmt(Fv, 0)}\\ \\text{N})\\sin ${fmt(th, 0)}^\\circ = ${num(tau, 1)}\\ \\text{N}\\cdot\\text{m} \\\\ `
      + `\\krperp = \\krlev\\sin\\ktheta = (${fmt(r, 3)}\\ \\text{m})\\sin ${fmt(th, 0)}^\\circ = ${fmt(eps(rp, 3), 3)}\\ \\text{m}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   FIGURE 9.7: the hockey stick and its nail, seen from overhead and laid
   along the stage (the book's picture turned a quarter turn, which keeps
   both senses of rotation). One push of 30 N where the book applies it,
   between the two wraps of tape; the nail slides the whole length of the
   stick, from the toe of the blade (where the book's A is) to the top of
   the shaft (its B). The stick rocks about the nail the way the torque
   turns it, the point of application travelling along the book's arc.
===================================================================== */
(function () {
  const H = 620;
  const d = sim('sim-hockey-stick', H);
  /* sizes in metres: the shaft 1.40 from the heel, the blade 0.30, the force 0.70 up the shaft */
  const SH = 1.4, BL = 0.3, PA = 0.7, FV = 30, HWS = 0.02, HWB = 0.04, SA = 0.1, SB = 1.55;
  const place = (s) => (s < BL - 1e-9 ? { u: 0, v: BL - s } : { u: s - BL, v: 0 });
  const ns = ctl(d.controls, { label: '\\text{the nail}', cls: 'position', min: 0.05, max: 1.65, step: 0.05, value: SA, unit: 'm', onInput: reset, aria: 'where the nail is driven, measured along the stick from the toe of the blade',
    fmt: (s) => (Math.abs(s - SA) < 0.01 ? 'at A' : Math.abs(s - SB) < 0.01 ? 'at B' : s < BL - 1e-9 ? 'blade ' + fmt(BL - s, 2) + ' m' : 'shaft ' + fmt(s - BL, 2) + ' m'),
    specials: [{ at: SA, label: 'A' }, { at: BL + PA, label: 'where the force acts' }, { at: SB, label: 'B' }] });
  const gs = ctl(d.controls, { label: '\\text{the push}', cls: 'angle', min: 10, max: 170, step: 5, value: 90, unit: '°', dec: 0, onInput: reset, aria: 'the direction of the push, measured from the shaft',
    specials: [{ at: 90, label: 'square to the shaft' }, { at: () => { const n = place(ns.v); if (Math.hypot(n.u - PA, n.v) < 0.02) return null; const a = (Math.atan2(n.v, n.u - PA) / RAD + 360) % 180; return a >= 10 && a <= 170 ? a : null; }, label: 'through the nail' }] });
  const X0 = 300, Y0 = 400, S = 600, KF = 5, T = 4, ROCK = 8 * RAD, cy = F.cycle(() => T, 1.2);
  function reset() { cy.reset(); gs.refresh && gs.refresh(); }
  const rock = () => { const k = cy.now() / T; return k < 0.45 ? F.ease.smooth(k / 0.45) : k < 0.6 ? 1 : 1 - F.ease.smooth((k - 0.6) / 0.4); };
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const fc = C('force'), pc = C('position'), tc = C('torque'), ac = C('angle'), cs = F.ref('stick'), cn = F.ref('nail');
    const n = place(ns.v), g = gs.v, fu = cosd(g), fv = sind(g);
    const r = Math.hypot(PA - n.u, n.v), tau = FV * ((PA - n.u) * fv + n.v * fu), tv = r < 0.02 ? 0 : eps(tau, 1);
    const th = r < 0.02 ? 0 : Math.acos(Math.max(-1, Math.min(1, (fu * (n.u - PA) + fv * n.v) / r))) / RAD, rp = Math.abs(tau) / FV;
    const at = Math.abs(ns.v - SA) < 0.01 ? 'A' : Math.abs(ns.v - SB) < 0.01 ? 'B' : '';
    const rows = headline(ctx, r < 0.02 ? 'A nail through the point where the force acts leaves it no lever arm, so the stick does not turn.'
      : tv === 0 ? 'The line of the force runs through the nail, so the stick does not turn.'
      : 'About ' + (at || 'this nail') + ' the push turns the stick ' + (tau > 0 ? 'counterclockwise' : 'clockwise') + '.');
    const top = rows === 2 ? 100 : 72;
    /* the stick's own coordinates on the page, turned about the nail by the rock */
    const ang = tv === 0 ? 0 : Math.sign(tau) * ROCK * rock(), ca = Math.cos(ang), sa = Math.sin(ang);
    const nx = X0 + S * n.u, ny = Y0 - S * n.v;
    const P = (u, v) => { const dx = X0 + S * u - nx, dy = Y0 - S * v - ny; return { x: nx + dx * ca + dy * sa, y: ny - dx * sa + dy * ca }; };
    const D = (u, v) => ({ x: u * ca - v * sa, y: -(u * sa + v * ca) });   /* a direction in the stick's frame, on the page */
    ctx.save(); ctx.beginPath(); ctx.rect(0, top, 1400, H - top); ctx.clip();
    const lab = labeller(ctx, H, { headline: rows });
    /* the way the stick turns: the path of the point of application about the nail */
    const A0 = { x: X0 + S * PA, y: Y0 };
    let tip = null;
    if (tv !== 0) {
      const R = Math.max(r * S, 90), a0 = Math.atan2(-(A0.y - ny), A0.x - nx);
      tip = sweepArrow(ctx, nx, ny, R, a0 + Math.sign(tau) * 11 * RAD, Math.sign(tau) * 24 * RAD, alpha(tc, 0.85), 5);
    }
    /* the stick: shaft, blade, and the two wraps of tape the book draws */
    const out = [[-HWB, -HWS], [SH, -HWS], [SH, HWS], [HWB, HWS], [HWB, BL], [-HWB, BL]].map(([u, v]) => P(u, v));
    poly(ctx, out, cs, 3, null, true, alpha(cs, 0.2));
    hits = [];
    for (const [u0, u1] of [[0.5, 0.6], [0.86, 1.26]]) {
      poly(ctx, [P(u0, -HWS - 0.004), P(u1, -HWS - 0.004), P(u1, HWS + 0.004), P(u0, HWS + 0.004)], PAL.muted, 2, null, true, alpha(PAL.muted, 0.35));
      for (let u = u0 + 0.02; u < u1; u += 0.025) { const p0 = P(u, -HWS - 0.004), p1 = P(u, HWS + 0.004); line(ctx, p0.x, p0.y, p1.x, p1.y, alpha(PAL.muted, 0.7), 1.5); }
      const m = P((u0 + u1) / 2, 0); hits.push({ x: m.x, y: m.y, r: 30, name: 'grip tape' });
    }
    for (let u = 0; u <= SH; u += 0.05) { const q = P(u, 0); lab.block(q.x - 15, q.y - 15, q.x + 15, q.y + 15); }
    for (let v = 0; v <= BL; v += 0.05) { const q = P(0, v); lab.block(q.x - 26, q.y - 16, q.x + 26, q.y + 16); }
    const toe = P(0, BL);
    lab.add('the stick, from overhead', P(SH, 0).x, P(SH, 0).y, D(0.3, -1).x, D(0.3, -1).y, cs, 19, 40);
    /* the book's two nail holes */
    for (const [nm, s, du, dv] of [['A', SA, -1, 0], ['B', SB, 0, 1]]) {
      if (nm === at) continue;
      const q = place(s), p = P(q.u, q.v), dd = D(du, dv);
      dot(ctx, p.x, p.y, PAL.muted, false, 5);
      lab.add(nm, p.x, p.y, dd.x, dd.y, PAL.muted, 20, 34);
    }
    /* the push, its head on the stick, and the line along which it acts */
    const Q = P(PA, 0), u = D(fu, fv);
    const [x1, y1, x2, y2] = clipLine(Q.x, Q.y, u.x, u.y, 10, top, 1390, H - 10);
    line(ctx, x1, y1, x2, y2, alpha(PAL.ink, 0.4), 2.5, [10, 10]);
    const N = { x: nx, y: ny };
    if (r >= 0.02) {
      /* r, from the nail to the point of application: a solid line, to tell it from the dashed r⊥ */
      line(ctx, N.x, N.y, Q.x, Q.y, pc, 3);
      const fp = foot(N.x, N.y, Q.x, Q.y, u.x, u.y), L = Math.hypot(fp.x - N.x, fp.y - N.y), ahead = (fp.x - Q.x) * u.x + (fp.y - Q.y) * u.y;
      const sideR = ((Q.x - N.x) * (fp.y - N.y) - (Q.y - N.y) * (fp.x - N.x)) > 0 ? 'left' : 'right';   /* r's name on the side away from r⊥ */
      if (rp > 0.012 && Math.abs(th - 90) > 0.5) {
        line(ctx, N.x, N.y, fp.x, fp.y, pc, 3, [6, 8]);
        square(ctx, fp, { x: (N.x - fp.x) / L, y: (N.y - fp.y) / L }, { x: -Math.sign(ahead) * u.x, y: -Math.sign(ahead) * u.y }, pc);
        lab.beside({ x1: N.x, y1: N.y, x2: fp.x, y2: fp.y }, sideR === 'left' ? 'right' : 'left', 'r⊥ = ' + fmt(rp, 2) + ' m', pc, 20);
        lab.beside({ x1: N.x, y1: N.y, x2: Q.x, y2: Q.y }, sideR, 'r = ' + fmt(r, 2) + ' m', pc, 20, { offset: 0.42 });
      } else {
        const below = D(0, -1);
        lab.add((th === 90 || Math.abs(th - 90) <= 0.5 ? 'r = r⊥ = ' : 'r = ') + fmt(r, 2) + ' m', (N.x + Q.x) / 2, (N.y + Q.y) / 2, below.x * (tau < 0 ? 1 : 1), below.y, pc, 20, 34);
      }
      /* θ, between the force and the line from its point of application to the nail */
      const aF = Math.atan2(-u.y, u.x), aN = Math.atan2(-(N.y - Q.y), N.x - Q.x);
      let sw = aN - aF; while (sw > Math.PI) sw -= TAU; while (sw < -Math.PI) sw += TAU;
      const Ra = Math.min(54, 0.6 * r * S);
      if (th > 10 && th < 170) poly(ctx, arcPts(Q.x, Q.y, Ra, aF, sw), ac, 2.5);
      const m = aF + sw / 2;
      lab.add('θ = ' + fmt(th, 0) + '°', Q.x + Ra * Math.cos(m), Q.y - Ra * Math.sin(m), Math.cos(m), -Math.sin(m), ac, 20, 22);
    }
    const tx = Q.x - FV * KF * u.x, ty = Q.y - FV * KF * u.y;
    arrow(ctx, tx, ty, Q.x, Q.y, fc, 5);
    for (let q = 0; q <= 1.001; q += 0.125) lab.block(Q.x + (tx - Q.x) * q - 9, Q.y + (ty - Q.y) * q - 9, Q.x + (tx - Q.x) * q + 9, Q.y + (ty - Q.y) * q + 9);
    lab.add('F = 30 N', tx, ty, -u.x, -u.y, fc, 21, 20);
    dot(ctx, Q.x, Q.y, PAL.ink, true, 6);
    dot(ctx, N.x, N.y, cn, true, 10);
    const nd = n.v > 0 ? { x: -1, y: 0 } : { x: 0, y: tau > 0 ? 1 : -1 };
    lab.add(at ? 'the nail, at ' + at : 'the nail', N.x, N.y, nd.x, nd.y, cn, 19, n.v > 0 ? 34 : 30);
    if (tip) lab.add('τ', tip.x, tip.y, (tip.x - nx) / Math.hypot(tip.x - nx, tip.y - ny), (tip.y - ny) / Math.hypot(tip.x - nx, tip.y - ny), tc, 24, 22);
    lab.flush();
    ctx.restore();
    const s = tv < 0 ? '-' : '';
    tex(d.readout, `\\ktau = ${s}\\krlev\\kF\\sin\\ktheta = ${s}(${fmt(r, 2)}\\ \\text{m})(${FV}\\ \\text{N})\\sin ${fmt(th, 0)}^\\circ = ${num(r < 0.02 ? 0 : tau, 1)}\\ \\text{N}\\cdot\\text{m} \\\\ `
      + `\\krperp = \\krlev\\sin\\ktheta = (${fmt(r, 2)}\\ \\text{m})\\sin ${fmt(th, 0)}^\\circ = ${fmt(r < 0.02 ? 0 : eps(rp, 2), 2)}\\ \\text{m}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   FIGURE 9.8: the two children on the seesaw of Example 9.1. Under the
   seesaw each torque is drawn as the rectangle its lever arm and its
   weight span, to the scene's own length scale, so the lighter child's
   long low rectangle is seen to match the heavier child's short tall one.
   Still: a balanced seesaw stands still, and an unbalanced one is drawn
   tipped towards the larger torque.
===================================================================== */
(function () {
  const H = 768;
  const d = sim('sim-seesaw', H);
  const m1 = ctl(d.controls, { label: '\\kmone', cls: 'mass', min: 10, max: 50, step: 0.5, value: 26, unit: 'kg', dec: 1, aria: 'the mass of the first child',
    specials: [{ at: () => (m2.v * r2.v) / r1.v, label: 'balanced' }] });
  const r1 = ctl(d.controls, { label: '\\krone', cls: 'position', min: 0.2, max: 2.5, step: 0.05, value: 1.6, unit: 'm', dec: 2, aria: 'the distance from the pivot to the first child',
    specials: [{ at: () => (m2.v * r2.v) / m1.v, label: 'balanced' }] });
  const m2 = ctl(d.controls, { label: '\\kmtwo', cls: 'mass', min: 10, max: 50, step: 0.5, value: 32, unit: 'kg', dec: 1, aria: 'the mass of the second child',
    specials: [{ at: () => (m1.v * r1.v) / r2.v, label: 'balanced' }] });
  const r2 = ctl(d.controls, { label: '\\krtwo', cls: 'position', min: 0.2, max: 2.5, step: 0.05, value: 1.3, unit: 'm', dec: 2, aria: 'the distance from the pivot to the second child',
    specials: [{ at: () => (m1.v * r1.v) / m2.v, label: 'balanced' }] });
  m1.refresh(); r1.refresh(); m2.refresh();
  /* 228 units a metre; forces at 0.25 units a newton in the scene, 0.36 in the rectangles */
  const FX = 700, FY = 340, S = 228, HALF = 2.6, KW = 0.25, KA = 0.36, TOP = 544;
  function draw() {
    const { ctx } = begin(d.c);
    const fc = C('force'), pc = C('position'), tc = C('torque'), mc = C('mass');
    const w1 = m1.v * G, w2 = m2.v * G, t1 = r1.v * w1, t2 = -r2.v * w2, net = t1 + t2, Fp = w1 + w2, bal = Math.abs(net) < 0.5;
    headline(ctx, bal ? 'The two torques are equal, so the seesaw balances.'
      : 'The ' + (net > 0 ? 'first' : 'second') + ' child’s torque is larger by ' + fmt(Math.abs(net), 0) + ' N·m, so that end goes down.');
    const a = bal ? 0 : (-7 * net / (Math.abs(net) + 240)) * RAD;         /* the tilt: a positive net torque puts the first child down */
    const ca = Math.cos(a), sa = Math.sin(a);
    const on = (u) => ({ x: FX + u * S * ca, y: FY + u * S * sa });       /* a point u meters along the plank */
    fulcrum(ctx, FX, FY, 76, F.ref('pivot'));
    const L = on(-HALF), R = on(HALF);
    ctx.save(); ctx.strokeStyle = F.ref('seesaw'); ctx.lineWidth = 14; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(L.x, L.y); ctx.lineTo(R.x, R.y); ctx.stroke(); ctx.restore();
    /* the two children and their weights, drawn from the middle of each child as the book draws them */
    for (const [u, w, m, nm, face] of [[-r1.v, w1, m1.v, '1', 1], [r2.v, w2, m2.v, '2', -1]]) {
      const s = on(u), y0 = s.y - 20, tip = y0 + w * KW;
      child(ctx, s.x, s.y - 7, F.ref('child-' + nm), 1.3, face);
      line(ctx, s.x, y0, s.x, tip - 6, PAL.panel, 10);
      arrow(ctx, s.x, y0, s.x, tip, fc, 5);
      label(ctx, 'w_' + nm + ' = ' + fmt(w, 0) + ' N', s.x, Math.max(tip - 4, s.y + 30), { side: face > 0 ? 'left' : 'right', color: fc, gap: 18, size: 20 });
      const ms = 'm_' + nm + ' = ' + fmt(m, 1) + ' kg', half = F.measure(ctx, ms, { size: 20, weight: 600 }) / 2 + 14;
      label(ctx, ms, face > 0 ? Math.min(s.x - 8, FX - half) : Math.max(s.x + 8, FX + half), s.y - 148, { side: 'above', color: mc, gap: 12, size: 20, leader: false });
    }
    /* the supporting force at the pivot, which has no lever arm of its own */
    arrow(ctx, FX, FY - 8, FX, FY - 8 - Fp * KW, fc, 5);
    text(ctx, 'F_p = ' + fmt(Fp, 0) + ' N', FX + 16, FY - 8 - Fp * KW + 14, fc, { size: 21, weight: 600 });
    dot(ctx, FX, FY, F.ref('pivot'), true, 8);
    /* each torque as the rectangle of its lever arm and its weight */
    const x1 = FX - r1.v * S, x2 = FX + r2.v * S;
    hbracket(ctx, x1, FX, TOP - 14, pc, 'r_1 = ' + fmt(r1.v, 2) + ' m');
    hbracket(ctx, FX, x2, TOP - 14, pc, 'r_2 = ' + fmt(r2.v, 2) + ' m');
    for (const [xa, xb, w, t, nm, out] of [[x1, FX, w1, t1, '1', -1], [FX, x2, w2, t2, '2', 1]]) {
      const h = w * KA;
      ctx.save(); ctx.fillStyle = alpha(tc, 0.22); ctx.strokeStyle = tc; ctx.lineWidth = 3;
      ctx.fillRect(xa, TOP, xb - xa, h); ctx.strokeRect(xa, TOP, xb - xa, h); ctx.restore();
      const xo = out < 0 ? xa : xb;
      vbracket(ctx, xo + out * 16, TOP, TOP + h, fc, 'w_' + nm, out);
      const s = 'τ_' + nm + ' = ' + (out < 0 ? '' : '−') + 'r_' + nm + 'w_' + nm + ' = ' + plus(t, 0) + ' N·m', half = F.measure(ctx, s, { size: 20, weight: 600 }) / 2 + 8;
      const cx = out < 0 ? Math.min((xa + xb) / 2, FX - 10 - half) : Math.max((xa + xb) / 2, FX + 10 + half);
      text(ctx, s, cx, TOP + h + 24, tc, { size: 20, weight: 600, align: 'center' });
    }
    tex(d.readout, `\\text{net }\\ktau = \\krone\\kwone - \\krtwo\\kwtwo = (${fmt(r1.v, 2)}\\ \\text{m})(${fmt(w1, 1)}\\ \\text{N}) - (${fmt(r2.v, 2)}\\ \\text{m})(${fmt(w2, 1)}\\ \\text{N}) = ${num(net, 1)}\\ \\text{N}\\cdot\\text{m} \\\\ `
      + `\\kFp = \\kwone + \\kwtwo = ${fmt(w1, 1)}\\ \\text{N} + ${fmt(w2, 1)}\\ \\text{N} = ${fmt(Fp, 0)}\\ \\text{N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: the net torque about any point. The section says in one sentence
   that if the second condition holds about one pivot it holds about every
   other, and never draws it. The balanced seesaw of Example 9.1, with the
   torques taken about a point the reader slides along the plank: the
   three torques are laid head to tail on a torque axis and end on zero
   every time. Still: it answers its slider and nothing else.
===================================================================== */
(function () {
  const H = 730;
  const d = sim('sim-any-pivot', H);
  const M1 = 26, M2 = 32, R1 = 1.6, R2 = 1.3;
  const ds = ctl(d.controls, { label: '\\text{torques about}', cls: 'position', min: -2.5, max: 2.5, step: 0.05, value: 0.5, unit: 'm', aria: 'the point the torques are taken about, measured from the pivot',
    fmt: (p) => (Math.abs(p) < 0.001 ? 'the pivot' : fmt(Math.abs(p), 2) + ' m ' + (p > 0 ? 'right' : 'left') + ' of the pivot'),
    specials: [{ at: -R1, label: 'the first child' }, { at: 0, label: 'the pivot' }, { at: R2, label: 'the second child' }] });
  /* 228 units a metre; forces at 0.25 units a newton; torques at 0.42 units a newton-metre, which holds the running sum of ±1421 N·m */
  const FX = 700, FY = 276, S = 228, HALF = 2.6, KW = 0.25, KT = 0.42;
  function draw() {
    const { ctx } = begin(d.c);
    const fc = C('force'), pc = C('position'), tc = C('torque');
    const w1 = M1 * G, w2 = M2 * G, Fp = w1 + w2, p = ds.v;
    const t1 = (R1 + p) * w1, t2 = -(R2 - p) * w2, tp = -p * Fp;
    const X = (u) => FX + u * S;
    const here = Math.abs(p) < 0.001 ? 0 : Math.abs(p + R1) < 0.001 ? 1 : Math.abs(p - R2) < 0.001 ? 2 : -1;
    headline(ctx, here === 0 ? 'About the pivot the supporting force has no lever arm, and the two weights cancel each other.'
      : here === 1 ? 'About the first child’s seat that child’s weight has no lever arm, and $\\kFp$ alone holds back $\\kwtwo$.'
      : here === 2 ? 'About the second child’s seat that child’s weight has no lever arm, and $\\kFp$ alone holds back $\\kwone$.'
      : 'About a point ' + fmt(Math.abs(p), 2) + ' m ' + (p > 0 ? 'right' : 'left') + ' of the pivot all three forces turn the seesaw, and the torques still cancel.');
    fulcrum(ctx, FX, FY, 70, F.ref('pivot'));
    line(ctx, X(-HALF), FY, X(HALF), FY, F.ref('seesaw'), 14);
    for (const [u, w, nm, face] of [[-R1, w1, '1', 1], [R2, w2, '2', -1]]) {
      const y0 = FY - 20, tip = y0 + w * KW;
      child(ctx, X(u), FY - 7, F.ref('child-' + nm), 1.3, face);
      line(ctx, X(u), y0, X(u), tip - 6, PAL.panel, 10);
      arrow(ctx, X(u), y0, X(u), tip, fc, 5);
      label(ctx, 'w_' + nm + ' = ' + fmt(w, 1) + ' N', X(u), FY + 50, { side: face > 0 ? 'left' : 'right', color: fc, gap: 18, size: 20 });
    }
    arrow(ctx, FX, FY - 8, FX, FY - 8 - Fp * KW, fc, 5);
    text(ctx, 'F_p = ' + fmt(Fp, 1) + ' N', FX + 16, FY - 8 - Fp * KW + 14, fc, { size: 21, weight: 600 });
    /* the point the torques are taken about, and the lever arm of each force from it */
    line(ctx, X(p), FY + 9, X(p), 482, pc, 3, [10, 10]);
    const rowsY = [396, 434, 472], arms = [[FX, Math.abs(p)], [X(-R1), Math.abs(R1 + p)], [X(R2), Math.abs(R2 - p)]];
    arms.forEach(([x, v], i) => {
      if (v < 0.001) return;
      line(ctx, x, i === 0 ? FY + 76 : FY + 84, x, rowsY[i], alpha(PAL.ink, 0.35), 2, [4, 8]);
      hbracket(ctx, Math.min(x, X(p)), Math.max(x, X(p)), rowsY[i], pc, fmt(v, 2) + ' m');
    });
    dot(ctx, X(p), FY, pc, true, 10);
    /* the three torques head to tail on a torque axis: counterclockwise to the right */
    const Y0 = 552, DY = 44, TX = (t) => FX + t * KT;
    text(ctx, 'clockwise −', FX - 24, Y0 - 34, PAL.muted, { size: 18, align: 'right' });
    text(ctx, '+ counterclockwise', FX + 24, Y0 - 34, PAL.muted, { size: 18 });
    line(ctx, FX, Y0 - 48, FX, Y0 + 2 * DY + 30, PAL.muted, 2);
    let sum = 0;
    [['w_1', t1], ['w_2', t2], ['F_p', tp]].forEach(([nm, t], i) => {
      const y = Y0 + i * DY, xa = TX(sum), xb = TX(sum + t), z = eps(t, 1) === 0;
      if (z) dot(ctx, xa, y, tc, true, 6); else { ctx.save(); ctx.fillStyle = alpha(tc, 0.22); ctx.fillRect(Math.min(xa, xb), y - 15, Math.abs(xb - xa), 30); ctx.restore(); arrow(ctx, xa, y, xb, y, tc, 7); }
      if (i < 2) line(ctx, xb, y, xb, y + DY, alpha(tc, 0.6), 2, [4, 6]);
      const s = 'torque of ' + nm + ' = ' + (z ? '0' : plus(t, 0)) + ' N·m', hi = Math.max(xa, xb), lo = Math.min(xa, xb);
      const right = hi < 1010 || lo < 420;
      text(ctx, s, right ? hi + 18 : lo - 18, y, tc, { size: 20, weight: 600, align: right ? 'left' : 'right', bg: PAL.panel });
      sum += t;
    });
    dot(ctx, FX, Y0 + 2 * DY + 30, PAL.ink, true, 6);
    text(ctx, 'net τ = 0', FX + 16, Y0 + 2 * DY + 34, PAL.ink, { size: 20, weight: 600 });
    const term = (t, arm, f, first) => `${t < 0 ? '-' : first ? '' : '+'} (${fmt(arm, 2)}\\ \\text{m})(${fmt(f, 1)}\\ \\text{N})`;
    tex(d.readout, `\\text{net }\\ktau = ${term(t1, Math.abs(R1 + p), w1, true)} ${term(t2, Math.abs(R2 - p), w2)} ${term(tp, Math.abs(p), Fp)} \\\\ = ${num(t1 + t2 + tp, 1)}\\ \\text{N}\\cdot\\text{m}`);
  }
  register(d.fig, { update: () => {}, draw });
})();
};
