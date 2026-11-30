/* Figures for section 6.2 Centripetal Acceleration. Boots against the section's text article.
   Figure 6.7 plays the object from B to C so the velocity is seen to turn with the radius, Figure 6.8
   drives the car for a minute at ten times the true rate, and the ultracentrifuge is a still picture:
   its lesson is how the acceleration grows along the arm, which no turning would show. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['6.2'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, axes, curve, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const TAU = 2 * Math.PI, RAD = Math.PI / 180, G = 9.80;
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* the same number written for KaTeX */
function scitex(x, d = 2) {
  if (!isFinite(x) || Math.abs(x) < 1e-12) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  return `${fmt(x / Math.pow(10, e), d)}\\times 10^{${e}}`;
}
/* a large count written out to three figures, 472,000 */
const count3 = (x) => commas(Number(Number(x).toPrecision(3)).toFixed(0));
/* the point of a circle at the maths angle a, y counted down the page */
const cxa = (cx, R, a) => cx + R * Math.cos(a), cya = (cy, R, a) => cy - R * Math.sin(a);
/* the direction of travel at the maths angle a, counterclockwise, in screen coordinates */
const tang = (a) => [-Math.sin(a), -Math.cos(a)];
/* an arc of a circle from the maths angle a1 counterclockwise round to a2 */
function arcpath(ctx, cx, cy, R, a1, a2, color, w = 3, dash) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(cx, cy, R, -a1, -a2, true); ctx.stroke(); ctx.restore();
}
/* a line or an arrow kept clear of labels, all but the last `trim` units by its head, where its own label sits */
function blockSeg(L, x1, y1, x2, y2, trim = 26) {
  const len = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(Math.max(0, len - trim) / 16);
  for (let i = 0; i <= n; i++) { const k = len ? (i * 16) / len : 0, x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k; L.block(x - 6, y - 6, x + 6, y + 6); }
}
/* the value of a point on a rising graph, set above and to its left, where the curve is not. Near the
   vertical axis it is kept inside the box, a little higher, so it clears the curve to its right. */
function tag(ctx, s, x, y, color, box, o = {}) {
  const w = F.measure(ctx, s, { size: o.size ?? 20, weight: o.weight ?? 600 });
  const fits = x - 14 - w > box.l + 8, tx = fits ? x - 14 : box.l + 8 + w, ty = fits ? y - 24 : y - 32;
  F.text(ctx, s, tx, ty, color, { size: o.size ?? 20, weight: o.weight ?? 600, align: 'right', bg: F.PAL.panel });
  return fits;
}
/* a unit vector turned by the angle a, counterclockwise on the page */
const rot = (u, a) => [u[0] * Math.cos(a) + u[1] * Math.sin(a), -u[0] * Math.sin(a) + u[1] * Math.cos(a)];
const unit = (x, y) => { const n = Math.hypot(x, y) || 1; return [x / n, y / n]; };

/* =====================================================================
   FIGURE 6.7: the two velocities and their difference. The book's picture
   with its letters: triangle ABC of the two radii and the chord, triangle
   PQR of the two velocities and Δv. The object runs from B to C each loop
   and its velocity turns through the same Δθ, which is why the triangles
   are similar. Δv is drawn again at the middle of the arc, where it lies
   along the radius at every Δθ. The readout sets Δv/Δt beside v²/r, and
   they meet as Δθ is made small.
===================================================================== */
(function () {
  const H = 840;
  const d = sim('sim-triangles', H);
  const dth = ctl(d.controls, { label: '\\kdtheta', cls: 'angle', min: 5, max: 90, step: 1, value: 45, unit: '°', dec: 0, onInput: reset, aria: 'angle between the two points' });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 1, max: 2.5, step: 0.1, value: 2, unit: 'm', dec: 1, onInput: reset, aria: 'radius of the circular path' });
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 2, max: 5, step: 0.1, value: 4, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed round the circle' });
  const span = () => (r.v * dth.v * RAD) / v.v;        /* Δt, the time from B to C, in seconds */
  const cy = cycle(span, 1.2);
  function reset() { cy.reset(); }
  /* fixed scales: 120 units to the metre (r up to 2.5 m is 300) and 50 to the m/s (v up to 5 m/s is 250),
     so the arrows on the circle and in the triangle PQR are the same arrows */
  const AX = 420, AY = 525, PM = 120, PV = 50, aB = 20 * RAD, PX = 1220, PY = 540;
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const dt = dth.v * RAD, aC = aB + dt, aM = aB + dt / 2, R = PM * r.v, Lv = PV * v.v;
    const T = span(), k = T > 0 ? cy.now() / T : 1, aN = aB + k * dt;
    const dv = 2 * v.v * Math.sin(dt / 2), ds = r.v * dt, chord = 2 * r.v * Math.sin(dt / 2), ac = (v.v * v.v) / r.v;
    const pos = C('position'), vel = C('velocity'), ang = C('angle'), obj = F.ref('object');
    const P = (a) => [cxa(AX, R, a), cya(AY, R, a)];
    const B = P(aB), Cc = P(aC), M = P(aM), N = P(aN);
    const u1 = tang(aB), u2 = tang(aC), uN = tang(aN), uM = tang(aM);
    const out = (a) => [Math.cos(a), -Math.sin(a)];    /* the outward radial direction at the angle a */
    const L = labeller(ctx, H); L.block(0, 0, 1400, 84);

    /* ---- the circle and triangle ABC ---- */
    arcpath(ctx, AX, AY, R, 0, TAU, PAL.muted, 3);
    ctx.save(); ctx.fillStyle = alpha(pos, 0.1); ctx.beginPath(); ctx.moveTo(AX, AY); ctx.lineTo(B[0], B[1]); ctx.lineTo(Cc[0], Cc[1]); ctx.closePath(); ctx.fill(); ctx.restore();
    line(ctx, AX, AY, M[0], M[1], alpha(PAL.ink, 0.35), 2, [4, 8]);
    arcpath(ctx, AX, AY, R, aB, aC, alpha(pos, 0.45), 9);
    line(ctx, AX, AY, B[0], B[1], pos, 4); line(ctx, AX, AY, Cc[0], Cc[1], pos, 4); line(ctx, B[0], B[1], Cc[0], Cc[1], pos, 4);
    const ra = Math.min(70, 0.45 * R);
    arcpath(ctx, AX, AY, ra, aB, aC, ang, 3);
    /* Δv again, from the middle of the arc: it lies along the radius there */
    const Dl = dv * PV, om = out(aM), De = [M[0] - om[0] * Dl, M[1] - om[1] * Dl];
    arrow(ctx, M[0], M[1], De[0], De[1], vel, 7);
    const e1 = [B[0] + u1[0] * Lv, B[1] + u1[1] * Lv], e2 = [Cc[0] + u2[0] * Lv, Cc[1] + u2[1] * Lv];
    arrow(ctx, B[0], B[1], e1[0], e1[1], vel, 4); arrow(ctx, Cc[0], Cc[1], e2[0], e2[1], vel, 4);
    const moving = k < 0.999;
    if (moving) arrow(ctx, N[0], N[1], N[0] + uN[0] * Lv, N[1] + uN[1] * Lv, alpha(vel, 0.5), 3);
    dot(ctx, B[0], B[1], obj, false, 10); dot(ctx, Cc[0], Cc[1], obj, false, 10); dot(ctx, N[0], N[1], obj, true, 11);
    dot(ctx, AX, AY, PAL.ink, true, 6);

    /* ---- triangle PQR: the same two velocities tail to tail ---- */
    const Q = [PX + u1[0] * Lv, PY + u1[1] * Lv], Rv = [PX + u2[0] * Lv, PY + u2[1] * Lv], Nv = [PX + uN[0] * Lv, PY + uN[1] * Lv];
    ctx.save(); ctx.fillStyle = alpha(vel, 0.1); ctx.beginPath(); ctx.moveTo(PX, PY); ctx.lineTo(Q[0], Q[1]); ctx.lineTo(Rv[0], Rv[1]); ctx.closePath(); ctx.fill(); ctx.restore();
    const rp = Math.min(70, 0.45 * Lv);
    arcpath(ctx, PX, PY, rp, aB + Math.PI / 2, aC + Math.PI / 2, ang, 3);
    arrow(ctx, PX, PY, Q[0], Q[1], vel, 4); arrow(ctx, PX, PY, Rv[0], Rv[1], vel, 4);
    if (moving) arrow(ctx, PX, PY, Nv[0], Nv[1], alpha(vel, 0.5), 3);
    arrow(ctx, Q[0], Q[1], Rv[0], Rv[1], vel, 7);
    dot(ctx, PX, PY, PAL.ink, true, 6);

    /* ---- labels: every line and arrow is blocked first, then each name is set beside its thing ---- */
    blockSeg(L, AX, AY, B[0], B[1], 0); blockSeg(L, AX, AY, Cc[0], Cc[1], 0); blockSeg(L, B[0], B[1], Cc[0], Cc[1], 0);
    blockSeg(L, M[0], M[1], De[0], De[1], 0); blockSeg(L, B[0], B[1], e1[0], e1[1]); blockSeg(L, Cc[0], Cc[1], e2[0], e2[1]);
    blockSeg(L, PX, PY, Q[0], Q[1], 0); blockSeg(L, PX, PY, Rv[0], Rv[1], 0); blockSeg(L, Q[0], Q[1], Rv[0], Rv[1], 0);
    const narrow = dth.v < 36 || R < 150, narrowP = dth.v < 36 || Lv < 120, back = [-om[0], -om[1]];
    { const a = out(aB); L.add('v₁', e1[0], e1[1], a[0], a[1], vel, 24, 20); }
    { const a = unit(u2[0] + out(aC)[0], u2[1] + out(aC)[1]); L.add('v₂', e2[0], e2[1], a[0], a[1], vel, 24, 22); }
    { const a = rot(back, 0.9); L.add('A', AX, AY, a[0], a[1], PAL.ink, 24, 24); }
    { const a = rot(back, -0.9); L.add('Δθ', AX, AY, a[0], a[1], ang, 24, 26); }
    { const a = unit(out(aB)[0] - u1[0], out(aB)[1] - u1[1]); L.add('B', B[0], B[1], a[0], a[1], PAL.ink, 24, 26); }
    { const a = out(aC); L.add('C', Cc[0], Cc[1], a[0], a[1], PAL.ink, 24, 26); }
    /* the chord's name stands inside the triangle near B while there is room, and outside it on a leader when the triangle is a sliver */
    if (narrow) { const a = rot(om, -1.1); L.add('Δr', (B[0] + Cc[0]) / 2, (B[1] + Cc[1]) / 2, a[0], a[1], pos, 24, 64); }
    else { const q = [B[0] + (Cc[0] - B[0]) * 0.3 - om[0] * 24, B[1] + (Cc[1] - B[1]) * 0.3 - om[1] * 24]; text(ctx, 'Δr', q[0], q[1], pos, { size: 24, weight: 600, align: 'center' }); L.block(q[0] - 24, q[1] - 16, q[0] + 24, q[1] + 16); }
    L.add('r = ' + fmt(r.v, 1) + ' m', AX + (B[0] - AX) * 0.55, AY + (B[1] - AY) * 0.55, -u1[0], -u1[1], pos, 22, 24);
    { const q = [AX + (Cc[0] - AX) * 0.55 + u2[0] * 22, AY + (Cc[1] - AY) * 0.55 + u2[1] * 22]; text(ctx, 'r', q[0], q[1], pos, { size: 24, weight: 600, align: 'center' }); L.block(q[0] - 14, q[1] - 16, q[0] + 14, q[1] + 16); }
    L.add('Δs = ' + fmt(ds, 2) + ' m', M[0], M[1], om[0], om[1], pos, 22, 28);
    /* Δv on the circle is named inside the triangle, between its arrow and the radius AC, while there is room */
    if (!narrow && Dl > 70) { const f = Math.min(0.4 * Dl, R - 150), q = [M[0] - om[0] * f + uM[0] * 28, M[1] - om[1] * f + uM[1] * 28]; text(ctx, 'Δv', q[0], q[1], vel, { size: 24, weight: 600, align: 'center' }); L.block(q[0] - 24, q[1] - 16, q[0] + 24, q[1] + 16); }
    else { const a = unit(back[0] + 0.8 * uM[0], back[1] + 0.8 * uM[1]); L.add('Δv', De[0], De[1], a[0], a[1], vel, 24, 44); }
    /* PQR: the vertices outward, the sides named on their outer faces */
    { const a = rot([-uM[0], -uM[1]], 0.9); L.add('P', PX, PY, a[0], a[1], PAL.ink, 24, 24); }
    if (narrowP) { const a = rot([-uM[0], -uM[1]], -0.9); L.add('Δθ', PX, PY, a[0], a[1], ang, 24, 26); }
    else L.add('Δθ', PX + uM[0] * rp, PY + uM[1] * rp, uM[0], uM[1], ang, 24, 20);
    const n1 = out(aB), n2 = [-out(aC)[0], -out(aC)[1]];   /* the outer normals of PQ and PR */
    { const a = unit(u1[0] + n1[0], u1[1] + n1[1]); L.add('Q', Q[0], Q[1], a[0], a[1], PAL.ink, 24, 24); }
    { const a = unit(u2[0] + n2[0], u2[1] + n2[1]); L.add('R', Rv[0], Rv[1], a[0], a[1], PAL.ink, 24, 24); }
    L.add('v₁', PX + u1[0] * Lv * 0.5, PY + u1[1] * Lv * 0.5, n1[0], n1[1], vel, 24, 22);
    L.add('v₂', PX + u2[0] * Lv * 0.5, PY + u2[1] * Lv * 0.5, n2[0], n2[1], vel, 24, 22);
    L.add('Δv = ' + fmt(dv, 2) + ' m/s', (Q[0] + Rv[0]) / 2, (Q[1] + Rv[1]) / 2, uM[0], uM[1], vel, 22, 26);
    L.flush();

    /* the two ratios the similar triangles make equal */
    F.rich(ctx, ['Δr / r = ', [fmt(chord, 2) + ' m', pos], ' / ', [fmt(r.v, 1) + ' m', pos], ' = ', [fmt(chord / r.v, 3), PAL.ink, 700]], 1100, 745, { size: 24, align: 'center' });
    F.rich(ctx, ['Δv / v = ', [fmt(dv, 2) + ' m/s', vel], ' / ', [fmt(v.v, 1) + ' m/s', vel], ' = ', [fmt(dv / v.v, 3), PAL.ink, 700]], 1100, 791, { size: 24, align: 'center' });

    hits = [{ x: N[0], y: N[1], r: 18, name: 'the object' }, { x: AX, y: AY, r: 14, name: 'center of the circle' }];
    if (moving) hits.push({ x: N[0] + uN[0] * Lv * 0.6, y: N[1] + uN[1] * Lv * 0.6, r: 22, name: 'the velocity now' }, { x: PX + uN[0] * Lv * 0.6, y: PY + uN[1] * Lv * 0.6, r: 22, name: 'the velocity now' });
    headline(ctx, '$\\kdv$ points at the center, and $\\kdv/\\kdt$ is ' + fmt((100 * (dv / T)) / ac, 1) + '% of $\\kv^2/\\kr$.');
    tex(d.readout, `\\frac{\\kdv}{\\kdt} = \\frac{${fmt(dv, 3)}\\ \\text{m/s}}{${fmt(T, 4)}\\ \\text{s}} = ${fmt(dv / T, 2)}\\ \\text{m/s}^2 \\\\ \\kac = \\frac{\\kv^2}{\\kr} = \\frac{(${fmt(v.v, 1)}\\ \\text{m/s})^2}{${fmt(r.v, 1)}\\ \\text{m}} = ${fmt(ac, 2)}\\ \\text{m/s}^2`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => span() / 4.5), draw });
})();

/* =====================================================================
   FIGURE 6.8: the car on the highway curve, seen from above as the book
   draws it: a quarter of the curve, the center of rotation at the lower
   right, the car turning clockwise. One loop is the drive along the arc
   shown, played six times faster, so a faster car is seen to go faster.
   Velocity and acceleration are drawn to fixed scales. The graph is a_c
   against the speed for the radius set, with g as a level line.
===================================================================== */
(function () {
  const H = 720;
  const d = sim('sim-curve', H);
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 10, max: 35, step: 0.5, value: 25, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed round the curve' });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 300, max: 700, step: 10, value: 500, unit: 'm', dec: 0, onInput: reset, aria: 'radius of the curve' });
  /* fixed scales: 0.85 units to the metre (r up to 700 m is 595), 6 to the m/s, 40 to the m/s² (the most
     the sliders reach, 35²/300 = 4.08 m/s², is 163 units, short of the center at every setting) */
  const CX = 700, CY = 670, PMt = 0.85, PV = 6, PA = 40, A0 = 175 * RAD, A1 = 100 * RAD, VMAX = 40, AMAX = 10, FAST = 6;
  const span = () => ((A0 - A1) * r.v) / v.v;          /* the time along the arc shown, in seconds */
  const cy = cycle(span, 1.2);
  function reset() { cy.reset(); }
  /* a car seen from above, nose toward +x */
  function carTop(ctx, color) {
    ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-34, -17, 68, 34, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = alpha(PAL.panel, 0.85);
    ctx.beginPath(); ctx.moveTo(6, -13); ctx.lineTo(18, -11); ctx.lineTo(18, 11); ctx.lineTo(6, 13); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-22, -11); ctx.lineTo(-14, -12); ctx.lineTo(-14, 12); ctx.lineTo(-22, 11); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const tau = cy.now(), th = A0 - (v.v * tau) / r.v;  /* clockwise, as the book's car turns */
    const ac = (v.v * v.v) / r.v, dec = ac < 1 ? 3 : 2, ratio = +fmt(ac, dec) / G;   /* the ratio is taken from the a_c shown, as Example 6.2 takes it */
    const pos = C('position'), vel = C('velocity'), acc = C('acceleration');
    const R = PMt * r.v, bx = cxa(CX, R, th), by = cya(CY, R, th);
    const tv = [Math.sin(th), Math.cos(th)], inw = [-Math.cos(th), Math.sin(th)];
    /* the road and its center line */
    ctx.save(); ctx.strokeStyle = PAL.soft; ctx.lineWidth = 52; ctx.beginPath(); ctx.arc(CX, CY, R, -190 * RAD, -70 * RAD); ctx.stroke(); ctx.restore();
    arcpath(ctx, CX, CY, R, 70 * RAD, 190 * RAD, PAL.panel, 3, [22, 18]);
    line(ctx, CX, CY, bx, by, pos, 3, [6, 8]);
    dot(ctx, CX, CY, PAL.ink, true, 7);
    F.label(ctx, 'center of rotation', CX, CY, { side: 'right', size: 20, weight: 400, gap: 18 });
    ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.atan2(tv[1], tv[0])); carTop(ctx, F.ref('car')); ctx.restore();
    arrow(ctx, bx, by, bx + tv[0] * PV * v.v, by + tv[1] * PV * v.v, vel, 5);
    arrow(ctx, bx, by, bx + inw[0] * PA * ac, by + inw[1] * PA * ac, acc, 6);
    F.rich(ctx, ['t = ', [fmt(tau, 1) + ' s', C('time')]], 36, 44, { size: 22 });

    /* the graph: a_c against the speed for the radius set. Fixed axes: 0 to 40 m/s, past the slider's 35,
       and 0 to 10 m/s², which holds g; the curve itself stays under 4.08 m/s². */
    const gbox = { l: 960, r: 1340, t: 90, b: 420 };
    const g = axes(ctx, gbox, [0, VMAX], [0, AMAX], { xl: 'v (m/s)', xc: vel, yl: 'a_c (m/s²)', yc: acc, nx: 4, ny: 5, fy: (y) => fmt(y, 0) });
    line(ctx, g.X(0), g.Y(G), g.X(VMAX), g.Y(G), alpha(acc, 0.7), 2, [10, 10]);
    text(ctx, 'g = 9.80 m/s²', g.X(VMAX) - 8, g.Y(G) + 20, acc, { size: 18, align: 'right' });
    curve(ctx, (s) => (s * s) / r.v, 0, VMAX, g.X, g.Y, acc, 5);
    const px = g.X(v.v), py = g.Y(ac), hx = g.X(v.v / 2), hy = g.Y(ac / 4);
    line(ctx, px, g.Y(0), px, py, vel, 2, [4, 8]);
    dot(ctx, hx, hy, acc, false, 9); dot(ctx, px, py, PAL.ink, true, 9);
    tag(ctx, 'a_c = ' + fmt(ratio, 3) + ' g', px, py, acc, gbox);
    if (hy - py > 28 && hx - gbox.l > 110) tag(ctx, '½v, ¼a_c', hx, hy, PAL.muted, gbox, { size: 18, weight: 400 });
    F.legend(ctx, { l: 948, r: 1340, t: 500, b: H - 10 }, [{ s: 'velocity v', color: vel, w: 5 }, { s: 'centripetal acceleration a_c', color: acc, w: 6 },
      { s: 'radius r', color: pos, w: 3, dash: [6, 8] }], { corner: 'tl', panel: false, size: 20 });
    tex(d.readout, `\\kac = \\frac{\\kv^2}{\\kr} = \\frac{(${fmt(v.v, 1)}\\ \\text{m/s})^2}{${fmt(r.v, 0)}\\ \\text{m}} = ${fmt(ac, dec)}\\ \\text{m/s}^2 \\\\ \\frac{\\kac}{\\kg} = \\frac{${fmt(ac, dec)}\\ \\text{m/s}^2}{9.80\\ \\text{m/s}^2} = ${fmt(ratio, 3)}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => FAST), draw });
})();

/* =====================================================================
   SIM: the ultracentrifuge of Example 6.3 and Figure 6.8(b), drawn as the
   book draws it: four arms seen from above, turning clockwise, a point of
   mass m a distance r from the axis. Still: every point of the rotor has
   the same ω, so the lesson is how a_c = rω² grows along the arm, and the
   graph is a_c/g against r.
===================================================================== */
(function () {
  const H = 690;
  const d = sim('sim-centrifuge', H);
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 2.5, max: 15, step: 0.25, value: 7.5, unit: 'cm', dec: 2, aria: 'distance of the point from the axis' });
  const rpm = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 2, max: 9, step: 0.25, value: 7.5, unit: '×10⁴ rev/min', dec: 2, aria: 'angular velocity in revolutions per minute' });
  const omega = (x) => (x * 1e4 * TAU) / 60;           /* revolutions per minute in units of 10⁴, as radians per second */
  /* fixed scales: 18 units to the centimetre; the greatest a_c (15 cm at 9 × 10⁴ rev/min) is 250 units
     and the greatest v is 250 */
  const CX = 400, CY = 350, PC = 18, ARM = 16.5 * PC, ACMAX = 0.15 * omega(9) ** 2, VMAX = 0.15 * omega(9), RMAX = 1.5e6;
  function draw() {
    const { ctx } = begin(d.c);
    const rm = r.v / 100, w = omega(rpm.v), ac = rm * w * w, ratio = +ac.toPrecision(3) / G, sp = rm * w;   /* the ratio from the a_c shown */
    const pos = C('position'), vel = C('velocity'), acc = C('acceleration'), ang = C('angular-rate'), body = F.ref('ultracentrifuge');
    const rp = r.v * PC, sx = CX, sy = CY - rp;
    /* the rotor: four arms, a tube at the end of each, the hub */
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.translate(CX, CY); ctx.rotate((-i * Math.PI) / 2);
      ctx.fillStyle = alpha(body, 0.16); ctx.strokeStyle = alpha(body, 0.7); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(0, -13, 9.5 * PC, 26); ctx.fill(); ctx.stroke();
      ctx.fillStyle = alpha(body, 0.3); ctx.strokeStyle = body; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(8.5 * PC, -20, ARM - 8.5 * PC, 40, [4, 20, 20, 4]); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    arcpath(ctx, CX, CY, rp, 0, TAU, alpha(PAL.ink, 0.4), 2, [10, 10]);
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.arc(CX, CY, 30, 0, TAU); ctx.fill(); ctx.fillStyle = alpha(body, 0.45); ctx.strokeStyle = body; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(CX, CY, 30, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    dot(ctx, CX, CY, PAL.ink, true, 5);
    /* the turning, clockwise as the book draws it */
    arcpath(ctx, CX, CY, ARM + 22, -70 * RAD, -20 * RAD, ang, 4);
    { const a = -70 * RAD, x = cxa(CX, ARM + 22, a), y = cya(CY, ARM + 22, a); arrow(ctx, x - 14 * Math.sin(a), y - 14 * Math.cos(a), x + 6 * Math.sin(a), y + 6 * Math.cos(a), ang, 4); }
    /* r, measured beside the arm */
    const bxr = CX - 38;
    line(ctx, bxr, CY, bxr, sy, pos, 3); line(ctx, bxr - 9, CY, bxr + 9, CY, pos, 3); line(ctx, bxr - 9, sy, bxr + 9, sy, pos, 3);
    /* the point, its velocity and its acceleration, both to scale */
    const La = (250 * ac) / ACMAX, Lv = (250 * sp) / VMAX;
    arrow(ctx, sx, sy, sx, sy + La, acc, 6);
    arrow(ctx, sx, sy, sx + Lv, sy, vel, 5);
    dot(ctx, sx, sy, F.ref('sample'), true, 10);
    const L = labeller(ctx, H);
    blockSeg(L, sx, sy, sx + Lv, sy); blockSeg(L, sx, sy, sx, sy + La, 0); blockSeg(L, bxr, CY, bxr, sy, 0); L.block(CX - 21, CY - ARM, CX + 21, CY + ARM); L.block(CX - ARM, CY - 21, CX + ARM, CY + 21);
    /* close to the hub the names lift clear of the side arms */
    const low = rp < 80;
    L.add('v = ' + count3(sp) + ' m/s', sx + Lv, sy, low ? 0.9 : 1, low ? -0.45 : 0, vel, 22, 22);
    L.add('a_c', sx + 21, sy + Math.max(La * 0.5, 16), low ? 0.6 : 1, low ? -0.8 : 0, acc, 24, low ? 60 : 14);
    L.add('r', bxr, (CY + sy) / 2, low ? -0.75 : -1, low ? -0.66 : 0, pos, 24, low ? 40 : 20);
    L.add('m', sx - 10, sy - 8, -0.8, -0.6, C('mass'), 24, 34);
    L.add('axis', CX - 14, CY + 14, -0.7, 0.7, PAL.ink, 20, 46);
    { const a = -45 * RAD; L.add('ω = ' + fmt(rpm.v, 2) + ' × 10⁴ rev/min = ' + Math.round(w) + ' rad/s', cxa(CX, ARM + 22, a), cya(CY, ARM + 22, a), 0.7, 0.7, ang, 22, 26); }
    L.flush();

    /* the graph: a_c in multiples of g against the distance from the axis, a straight line through the
       origin for the ω set. Fixed axes: 0 to 15 cm, and 0 to 1,500,000, above the most the sliders
       reach, 0.15 m × (9425 rad/s)² / 9.80 m/s² = 1.36 × 10⁶. */
    const gbox = { l: 980, r: 1340, t: 90, b: 420 };
    const g = axes(ctx, gbox, [0, 15], [0, RMAX], { xl: 'r (cm)', xc: pos, yl: 'a_c / g', yc: acc, nx: 3, ny: 3, fy: (y) => commas(Math.round(y)) });
    curve(ctx, (x) => ((x / 100) * w * w) / G, 0, 15, g.X, g.Y, acc, 5);
    const px = g.X(r.v), py = g.Y(ratio), hx = g.X(r.v / 2), hy = g.Y(ratio / 2);
    line(ctx, px, g.Y(0), px, py, pos, 2, [4, 8]);
    dot(ctx, hx, hy, acc, false, 9); dot(ctx, px, py, PAL.ink, true, 9);
    tag(ctx, count3(ratio) + ' g', px, py, acc, gbox);
    if (r.v > 5.5 && hy + 44 < g.Y(0)) text(ctx, '½r, ½a_c', hx + 10, hy + 28, PAL.muted, { size: 18, align: 'center', bg: PAL.panel });
    tex(d.readout, `\\kac = \\kr\\kw^2 = (${fmt(rm, 4)}\\ \\text{m})(${Math.round(w)}\\ \\text{rad/s})^2 = ${scitex(ac)}\\ \\text{m/s}^2 \\\\ \\frac{\\kac}{\\kg} = \\frac{${scitex(ac)}\\ \\text{m/s}^2}{9.80\\ \\text{m/s}^2} = ${scitex(ratio)}`);
  }
  register(d.fig, { update: () => {}, draw });
})();
};
