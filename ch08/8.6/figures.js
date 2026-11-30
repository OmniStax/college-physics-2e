/* Figures for section 8.6 Collisions of Point Masses in Two Dimensions.
   Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.6'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, text, topline, choice, hover } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- shared helpers ---------- */
const RAD = Math.PI / 180, TAU = 2 * Math.PI;
/* a signed number with a proper minus sign, since fmt writes a hyphen */
const num = (v, d) => (v < 0 ? '−' : '') + fmt(Math.abs(v), d);
/* a speed to the three figures the book gives its speeds to */
const sig3 = (v) => fmt(v, v >= 0.9995 ? 2 : 3);
/* the model clock of every figure: the incoming object travels for TA before it touches the other */
const TA = 1.6;

/* a puck or a ball centered on (x, y): its rim in its own color, its face filled to `fill` of it;
   `a` fades the whole of it (the images it leaves behind), `dash` draws the rim of one nobody sees */
function disc(ctx, x, y, r, color, fill, a, dash) {
  ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.lineWidth = 4; ctx.strokeStyle = color;
  ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.fillStyle = alpha(color, fill); if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
}
/* a small arrow as a legend's sample */
const arrowSample = (color) => (ctx, x, y) => arrow(ctx, x - 20, y, x + 20, y, color, 4);
/* the corner mark of a right angle at p between the unit directions u and w */
function square(ctx, p, u, w, n, color) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(p.x + n * u.x, p.y + n * u.y); ctx.lineTo(p.x + n * (u.x + w.x), p.y + n * (u.y + w.y)); ctx.lineTo(p.x + n * w.x, p.y + n * w.y);
  ctx.stroke(); ctx.restore();
}

/* the name of a triangle's side, outside the triangle (left of the way the side points) at its
   middle; where that would run past lo or hi it stands over the corner `apex` instead */
function sideName(ctx, lab, seg, apex, s, color, lo, hi) {
  const w = F.measure(ctx, s, { size: 21, weight: 600 }) + 14, mx = (seg.x1 + seg.x2) / 2, L = Math.hypot(seg.x2 - seg.x1, seg.y2 - seg.y1) || 1;
  const nx = (seg.y2 - seg.y1) / L, x = mx + 22 * nx;
  const fits = nx < -0.3 ? x - w >= lo : nx > 0.3 ? x + w <= hi : x - w / 2 >= lo && x + w / 2 <= hi;
  /* over a sloping side a centered name stands off far enough for its ends to clear the shaft */
  const ny = Math.abs(seg.x2 - seg.x1) / L, gap = Math.abs(nx) <= 0.3 ? 22 + (w / 2) * (Math.abs(nx) / ny) : 22;
  if (fits) lab.beside(seg, 'left', s, color, 21, { gap }); else lab.add(s, apex.x, apex.y, 0, -1, color, 21, 26);
}

/* =====================================================================
   FIGURE 8.10: the two-dimensional collision, and what its two equations
   add up. Object 1 slides in parallel to x and touches object 2, which is
   at rest at the origin; the line of centers at contact points along
   θ₂, the only way a smooth object at rest can be pushed. Beside the
   scene the two momenta after the collision stand tail to head on the one
   before: their x parts fill it end to end, their y parts are equal and
   opposite. m₁ = 0.250 kg and v₁ = 2.00 m/s are Example 8.7's, and the
   figure opens on the example. The scene runs once per loop; the triangle
   is complete at all times, so a slider does not restart the run.
===================================================================== */
(function () {
  const H = 790, TB = 1.8, TT = TA + TB;
  const d = sim('sim-scatter', H);
  const M1 = 0.250, V1 = 2.00, P1 = M1 * V1, KE = 0.5 * M1 * V1 * V1;
  /* the two conservation equations, read for the two momenta the angles demand */
  const solve = (t1d, t2d, m2v) => {
    const a1 = t1d * RAD, a2 = t2d * RAD, den = Math.sin(a1 - a2);
    const p1p = (P1 * Math.sin(-a2)) / den, p2p = (P1 * Math.sin(a1)) / den;
    return { a1, a2, p1p, p2p, v1p: p1p / M1, v2p: p2p / m2v, kep: (p1p * p1p) / (2 * M1) + (p2p * p2p) / (2 * m2v) };
  };
  let t1, m2;
  /* the sliders keep to collisions two smooth objects can have: θ₁ from 30°, θ₂ to −60° and m₂ from
     m₁ to twice m₁, where object 2 always leaves the contact faster than object 1 follows it.
     The θ₂ at which the kinetic energy after equals the kinetic energy before is then the one
     crossing between a head-on push and the widest angle, found by halving */
  const elasticAt = () => {
    let lo = -0.1, hi = -89.9;
    if (solve(t1.v, lo, m2.v).kep > KE) return null;
    for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (solve(t1.v, mid, m2.v).kep > KE) hi = mid; else lo = mid; }
    return lo;
  };
  t1 = ctl(d.controls, { label: '\\kthetaone', cls: 'angle', min: 30, max: 70, step: 0.5, value: 45, unit: '°', dec: 1, aria: 'angle object 1 leaves at' });
  const t2 = ctl(d.controls, { label: '\\kthetatwo', cls: 'angle', min: -60, max: -10, step: 0.5, value: -48.5, unit: '°', dec: 1, aria: 'angle object 2 leaves at',
    specials: [{ at: elasticAt, label: 'elastic' }] });
  m2 = ctl(d.controls, { label: '\\kmtwo', cls: 'mass', min: 0.25, max: 0.5, step: 0.005, value: 0.4, unit: 'kg', dec: 3, aria: 'mass of object 2' });
  const cy = cycle(() => TT, 1.2);
  let hits = [];
  hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const s = solve(t1.v, t2.v, m2.v), tau = cy.now(), over = s.kep - KE;
    const cm = C('momentum'), cv = C('velocity'), ca = C('angle'), c1 = F.ref('object-1'), c2 = F.ref('object-2');
    const rows = topline(ctx, over > 0.0005
      ? 'No collision reaches these angles: the momenta would balance at ' + sig3(s.v1p) + ' m/s and ' + sig3(s.v2p) + ' m/s, with ' + fmt(over, 3) + ' J more kinetic energy than came in.'
      : Math.abs(over) <= 0.0005
        ? 'At ' + sig3(s.v1p) + ' m/s and ' + sig3(s.v2p) + ' m/s the momenta add up to the ' + fmt(P1, 3) + ' kg·m/s that came in, and so does the kinetic energy: elastic.'
        : 'Only ' + sig3(s.v1p) + ' m/s for object 1 and ' + sig3(s.v2p) + ' m/s for object 2 give momenta that add up to the ' + fmt(P1, 3) + ' kg·m/s that came in.');
    const lab = F.labeller(ctx, H, { headline: rows });

    /* ---- the scene: distances on one scale, 58 units per meter, velocity arrows 40 units per m/s;
       it is kept below the headline at the angles no collision reaches ---- */
    const O = { x: 330, y: 440 }, r1 = 25, r2 = 25 * Math.cbrt(m2.v / M1), S = 58, K = 40;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 104, 720, H - 104); ctx.clip();
    const u1 = { x: Math.cos(s.a1), y: -Math.sin(s.a1) }, u2 = { x: Math.cos(s.a2), y: -Math.sin(s.a2) };
    /* where object 1 stands at contact: one radius of each back along the line of centers */
    const Cp = { x: O.x - (r1 + r2) * u2.x, y: O.y - (r1 + r2) * u2.y };
    arrow(ctx, 70, 200, 136, 200, PAL.muted, 2.5); text(ctx, 'x', 146, 200, PAL.ink, { size: 21 });
    arrow(ctx, 70, 200, 70, 134, PAL.muted, 2.5); text(ctx, 'y', 70, 120, PAL.ink, { size: 21, align: 'center' });
    lab.block(54, 106, 164, 216);
    /* the line object 1 comes in on, carried past the contact as the zero of θ₁, and the x-axis through object 2 */
    line(ctx, 44, Cp.y, Cp.x + 150, Cp.y, PAL.rule, 2, [10, 10]);
    line(ctx, O.x, O.y, O.x + 150, O.y, PAL.rule, 2, [10, 10]);
    line(ctx, Cp.x, Cp.y, Cp.x + (s.v1p * TB * S + 30) * u1.x, Cp.y + (s.v1p * TB * S + 30) * u1.y, PAL.rule, 2, [10, 10]);
    line(ctx, O.x, O.y, O.x + (s.v2p * TB * S + 30) * u2.x, O.y + (s.v2p * TB * S + 30) * u2.y, PAL.rule, 2, [10, 10]);
    F.angleArc(ctx, Cp, 96, 0, s.a1, 'θ₁', lab, ca);
    /* a narrow θ₂ has no room for its name between the axis and the path, so the name stands at the axis's end */
    F.angleArc(ctx, O, 96, 0, s.a2, undefined, undefined, ca);
    if (t2.v > -35) lab.add('θ₂', O.x + 150, O.y, 1, 0, ca, 20, 16);
    else lab.add('θ₂', O.x + 96 * Math.cos(s.a2 / 2), O.y - 96 * Math.sin(s.a2 / 2), Math.cos(s.a2 / 2), -Math.sin(s.a2 / 2), ca, 20, 16);
    const pos1 = (tt) => (tt < TA ? { x: Cp.x - (TA - tt) * V1 * S, y: Cp.y } : { x: Cp.x + s.v1p * (tt - TA) * S * u1.x, y: Cp.y + s.v1p * (tt - TA) * S * u1.y });
    const pos2 = (tt) => (tt < TA ? O : { x: O.x + s.v2p * (tt - TA) * S * u2.x, y: O.y + s.v2p * (tt - TA) * S * u2.y });
    /* the images each object leaves behind it, as the book's sketch draws them */
    [0.56, 0.28].forEach((back, i) => {
      const tt = tau - back; if (tt < 0) return;
      const a = pos1(tt); disc(ctx, a.x, a.y, r1, c1, 0.9, 0.16 + 0.16 * i);
      if (tt > TA) { const b = pos2(tt); disc(ctx, b.x, b.y, r2, c2, 0.3, 0.2 + 0.2 * i); }
    });
    const A1 = pos1(tau), A2 = pos2(tau), hit = tau >= TA;
    disc(ctx, A2.x, A2.y, r2, c2, 0.3);
    disc(ctx, A1.x, A1.y, r1, c1, 0.9);
    if (!hit) {
      arrow(ctx, A1.x + r1, A1.y, A1.x + r1 + V1 * K, A1.y, cv, 5);
      lab.add('at rest', O.x, O.y + r2, 0, 1, PAL.muted, 19, 22);
      hits = [{ x: A1.x, y: A1.y, r: r1 + 8, name: 'object 1, v₁ = ' + fmt(V1, 2) + ' m/s, p₁ = ' + fmt(P1, 3) + ' kg·m/s' },
        { x: O.x, y: O.y, r: r2 + 8, name: 'object 2, at rest' }];
    } else {
      arrow(ctx, A1.x + r1 * u1.x, A1.y + r1 * u1.y, A1.x + (r1 + s.v1p * K) * u1.x, A1.y + (r1 + s.v1p * K) * u1.y, cv, 5);
      arrow(ctx, A2.x + r2 * u2.x, A2.y + r2 * u2.y, A2.x + (r2 + s.v2p * K) * u2.x, A2.y + (r2 + s.v2p * K) * u2.y, cv, 5);
      hits = [{ x: A1.x, y: A1.y, r: r1 + 8, name: 'object 1, v′₁ = ' + sig3(s.v1p) + ' m/s, p′₁ = ' + fmt(s.p1p, 3) + ' kg·m/s' },
        { x: A2.x, y: A2.y, r: r2 + 8, name: 'object 2, v′₂ = ' + sig3(s.v2p) + ' m/s, p′₂ = ' + fmt(s.p2p, 3) + ' kg·m/s' }];
    }
    ctx.restore();
    F.legend(ctx, { l: 30, r: 670, t: H - 70, b: H - 6 }, [
      { s: 'object 1, ' + fmt(M1, 3) + ' kg', draw: (c, x, y) => disc(c, x, y, 9, c1, 0.9) },
      { s: 'object 2, ' + fmt(m2.v, 3) + ' kg', draw: (c, x, y) => disc(c, x, y, 9, c2, 0.3) },
      { s: 'velocity', draw: arrowSample(cv) }], { corner: 'bottom', row: true, panel: false, size: 19 });

    /* ---- the momenta, tail to head, all on one scale: 800 units per kg·m/s ---- */
    const A = { x: 760, y: 575 }, PS = 800, B = { x: A.x + P1 * PS, y: A.y };
    const P = { x: A.x + s.p1p * PS * u1.x, y: A.y + s.p1p * PS * u1.y };
    const px1 = s.p1p * Math.cos(s.a1), py = s.p1p * Math.sin(s.a1);
    /* the momentum before, broad and pale under the two after it */
    arrow(ctx, A.x, A.y, B.x, B.y, alpha(cm, 0.38), 9);
    line(ctx, P.x, P.y, P.x, A.y, alpha(cm, 0.7), 2.5, [4, 8]);
    arrow(ctx, A.x, A.y, P.x, P.y, cm, 5);
    arrow(ctx, P.x, P.y, B.x, B.y, cm, 5);
    sideName(ctx, lab, { x1: A.x, y1: A.y, x2: P.x, y2: P.y }, P, 'p′₁ = ' + fmt(s.p1p, 3), cm, 700, 1400);
    sideName(ctx, lab, { x1: P.x, y1: P.y, x2: B.x, y2: B.y }, P, 'p′₂ = ' + fmt(s.p2p, 3), cm, 700, 1284);
    /* along x: the two parts end to end under the momentum they fill; the second is written as what
       the first leaves of the total, so the two numbers shown add up to it */
    const by = A.y + 30, sx1 = +px1.toFixed(3), sx2 = P1 - sx1;
    line(ctx, A.x, by, B.x, by, cm, 3);
    [A.x, P.x, B.x].forEach((x) => line(ctx, x, by - 10, x, by + 10, cm, 3));
    text(ctx, 'p₁ = m₁v₁ = ' + fmt(P1, 3) + ' kg·m/s', (A.x + B.x) / 2, A.y + 112, cm, { size: 22, weight: 600, align: 'center' });
    lab.block(A.x + 30, A.y + 96, B.x - 30, A.y + 128);
    lab.add('p′_{1x} = ' + fmt(sx1, 3), (A.x + P.x) / 2, by, 0, 1, cm, 20, 26);
    lab.add('p′_{2x} = ' + fmt(sx2, 3), (P.x + B.x) / 2, by, 0, 1, cm, 20, 26);
    /* along y: one part up and one part down, the same length, set off to the side */
    const xu = 1302, xd = 1346;
    line(ctx, P.x, P.y, xd + 14, P.y, alpha(PAL.ink, 0.3), 2, [4, 8]);
    line(ctx, B.x, A.y, xd + 14, A.y, alpha(PAL.ink, 0.3), 2, [4, 8]);
    arrow(ctx, xu, A.y, xu, P.y, cm, 4.5);
    arrow(ctx, xd, P.y, xd, A.y, cm, 4.5);
    text(ctx, 'p′_{1y} = +' + fmt(py, 3), 1392, P.y - 24, cm, { size: 20, weight: 600, align: 'right' });
    text(ctx, 'p′_{2y} = −' + fmt(py, 3), 1392, A.y + 30, cm, { size: 20, weight: 600, align: 'right' });
    lab.block(xu - 18, P.y - 40, 1400, A.y + 44);
    lab.flush();
    readout(d.readout,
      `\\kmone\\kvone = \\kmone\\kvoneprime\\cos\\kthetaone + \\kmtwo\\kvtwoprime\\cos\\kthetatwo = (${fmt(sx1, 3)} + ${fmt(sx2, 3)})\\ \\text{kg}\\cdot\\text{m/s} = ${fmt(P1, 3)}\\ \\text{kg}\\cdot\\text{m/s}`
      + ` \\\\ 0 = \\kmone\\kvoneprime\\sin\\kthetaone + \\kmtwo\\kvtwoprime\\sin\\kthetatwo = (${fmt(py, 3)} - ${fmt(py, 3)})\\ \\text{kg}\\cdot\\text{m/s}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => TT / 5), draw });
})();

/* =====================================================================
   FIGURE 8.11: the collision in a dark room of Example 8.7. Object 1 goes
   in at 2.00 m/s and comes out at the angle and speed the reader sets;
   those and the mass of the object it struck give that object's velocity,
   drawn inside the room where nobody sees it. Beside the room the internal
   kinetic energy before and after, which the example's Discussion leaves
   to a problem. Whatever is inside the room is drawn with a dashed rim.
===================================================================== */
(function () {
  const H = 800;
  const d = sim('sim-dark-room', H);
  const M1 = 0.250, V1 = 2.00, KE = 0.5 * M1 * V1 * V1;
  let t1, m2;
  /* the ratio of the two conservation equations gives the angle, and either gives the speed */
  const solve = (v1p, t1d, m2v) => {
    const a1 = t1d * RAD, px = M1 * (V1 - v1p * Math.cos(a1)), py = -M1 * v1p * Math.sin(a1);
    const a2 = Math.atan2(py, px), v2p = Math.hypot(px, py) / m2v;
    return { a1, a2, v2p, deg: (a2 / RAD + 360) % 360, tan: (v1p * Math.sin(a1)) / (v1p * Math.cos(a1) - V1), k1: 0.5 * M1 * v1p * v1p, k2: 0.5 * m2v * v2p * v2p };
  };
  /* the speeds of object 1 at which no kinetic energy is lost: the roots of
     (1 + r)v′₁² − 2r v₁ cos θ₁ v′₁ + (r − 1)v₁² = 0 with r = m₁/m₂; a lighter object at rest has two */
  const elasticAt = (sign) => () => {
    const r = M1 / m2.v, c = Math.cos(t1.v * RAD), a = 1 + r, b = -2 * r * V1 * c, k = V1 * V1 * (r - 1), D = b * b - 4 * a * k;
    if (D < 0) return null;
    const x = (-b + sign * Math.sqrt(D)) / (2 * a);
    return x > 0 ? x : null;
  };
  const v1p = ctl(d.controls, { label: '\\kvoneprime', cls: 'velocity', min: 0.5, max: 2, step: 0.01, value: 1.5, unit: 'm/s', dec: 2, aria: 'speed object 1 comes out with',
    specials: [{ at: elasticAt(1), label: 'elastic' }, { at: elasticAt(-1), label: 'elastic' }] });
  t1 = ctl(d.controls, { label: '\\kthetaone', cls: 'angle', min: 30, max: 80, step: 0.5, value: 45, unit: '°', dec: 1, aria: 'angle object 1 comes out at' });
  m2 = ctl(d.controls, { label: '\\kmtwo', cls: 'mass', min: 0.2, max: 0.8, step: 0.005, value: 0.4, unit: 'kg', dec: 3, aria: 'mass of the unseen object' });
  /* the room, the scales (120 units per meter, arrows 32 units per m/s) and where things stand */
  const RL = 330, RR = 830, RT = 260, RB = 700, O = { x: 500, y: 460 }, r1 = 22, S = 120, K = 32;
  const geom = () => {
    const s = solve(v1p.v, t1.v, m2.v), r2 = 22 * Math.cbrt(m2.v / M1);
    const u1 = { x: Math.cos(s.a1), y: -Math.sin(s.a1) }, u2 = { x: Math.cos(s.a2), y: -Math.sin(s.a2) };
    const Cp = { x: O.x - (r1 + r2) * u2.x, y: O.y - (r1 + r2) * u2.y };
    /* where object 1's way out meets a wall, and how long it takes to stand clear of the room */
    const tTop = (RT - Cp.y) / u1.y, tRight = (RR - Cp.x) / u1.x, top = tTop < tRight, CE = Math.min(tTop, tRight);
    return { s, r2, u1, u2, Cp, top, CE, E: { x: Cp.x + CE * u1.x, y: Cp.y + CE * u1.y }, TB: (CE + 62) / (v1p.v * S) };
  };
  const cy = cycle(() => TA + geom().TB, 1.2);
  let hits = [];
  hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const g = geom(), s = g.s, { r2, u1, u2, Cp, E } = g, tau = cy.now(), q = Math.max(0, tau - TA);
    const cv = C('velocity'), ca = C('angle'), ce = C('energy'), cr = F.ref('dark-room'), c1 = F.ref('object-1'), c2 = F.ref('object-2');
    const kep = s.k1 + s.k2, over = kep - KE;
    const rows = topline(ctx, over > 0.0005
      ? 'Nothing of ' + fmt(m2.v, 3) + ' kg at rest sends object 1 out like this: the pair would leave with ' + fmt(over, 3) + ' J more kinetic energy than went in.'
      : Math.abs(over) <= 0.0005
        ? 'The unseen object leaves at ' + sig3(s.v2p) + ' m/s and ' + fmt(s.deg, 1) + '°, and all ' + fmt(KE, 3) + ' J of kinetic energy is still there: elastic.'
        : 'The unseen object leaves at ' + sig3(s.v2p) + ' m/s and ' + fmt(s.deg, 1) + '°, and ' + fmt(-over, 3) + ' J of kinetic energy is gone.');
    const lab = F.labeller(ctx, H, { headline: rows });

    /* ---- the room: a floor, and walls open where object 1 goes in and where it comes out ---- */
    ctx.save(); ctx.fillStyle = alpha(cr, 0.14); ctx.fillRect(RL, RT, RR - RL, RB - RT); ctx.restore();
    const wall = (x1, y1, x2, y2, gaps) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      let at = 0;
      gaps.slice().sort((a, b) => a[0] - b[0]).concat([[L, L]]).forEach(([lo, hi]) => {
        const to = Math.max(at, Math.min(L, lo));
        if (to > at) line(ctx, x1 + ux * at, y1 + uy * at, x1 + ux * to, y1 + uy * to, cr, 7);
        at = Math.max(at, Math.min(L, hi));
      });
    };
    const gapIn = r1 + 14, gapOut = Math.min(150, (r1 + 14) / (g.top ? Math.sin(s.a1) : Math.cos(s.a1)));
    wall(RL, RT, RL, RB, [[Cp.y - RT - gapIn, Cp.y - RT + gapIn]]);
    wall(RL, RT, RR, RT, g.top ? [[E.x - RL - gapOut, E.x - RL + gapOut]] : []);
    wall(RR, RT, RR, RB, g.top ? [] : [[E.y - RT - gapOut, E.y - RT + gapOut]]);
    wall(RL, RB, RR, RB, []);
    text(ctx, 'a dark room', RL, RT - 24, cr, { size: 21, weight: 600 });
    lab.block(RL - 6, RT - 40, RL + 130, RT - 8);
    /* the tracks: object 1 in along x and out at θ₁; object 2 from where it stood, at θ₂ */
    /* object 2 can go no further than the wall it meets, and what it does there nobody outside can tell */
    const reach = Math.min((RR - r2 - 10 - O.x) / u2.x, u2.y > 1e-6 ? (RB - r2 - 10 - O.y) / u2.y : Infinity);
    const end1 = g.CE + 62, d2 = Math.min(s.v2p * g.TB * S, reach);
    line(ctx, 44, Cp.y, Cp.x + 150, Cp.y, PAL.rule, 2, [10, 10]);
    line(ctx, O.x, O.y, O.x + 150, O.y, PAL.rule, 2, [10, 10]);
    line(ctx, Cp.x, Cp.y, Cp.x + (end1 + 30) * u1.x, Cp.y + (end1 + 30) * u1.y, PAL.rule, 2, [10, 10]);
    ctx.save(); ctx.beginPath(); ctx.rect(RL + 4, RT + 4, RR - RL - 8, RB - RT - 8); ctx.clip();
    line(ctx, O.x, O.y, O.x + d2 * u2.x, O.y + d2 * u2.y, alpha(c2, 0.7), 2.5, [9, 9]);
    ctx.restore();
    F.angleArc(ctx, Cp, 104, 0, s.a1, 'θ₁ = ' + fmt(t1.v, 1) + '°', lab, ca);
    /* a narrow θ₂ has no room for its name between the axis and the track, so the name stands over the axis */
    const name2 = 'θ₂ = ' + fmt(s.deg, 1) + '°, or ' + num(s.deg - 360, 1) + '°';
    F.angleArc(ctx, O, 104, 0, s.a2, undefined, undefined, ca);
    if (s.deg > 325) lab.add(name2, O.x + 150, O.y, 0, -1, ca, 20, 24);
    else lab.add(name2, O.x + 104 * Math.cos(s.a2 / 2), O.y - 104 * Math.sin(s.a2 / 2), Math.cos(s.a2 / 2), -Math.sin(s.a2 / 2), ca, 20, 16);
    /* object 2, unseen throughout, and its velocity once it has one */
    const go2 = Math.min(s.v2p * q * S, reach), p2 = { x: O.x + go2 * u2.x, y: O.y + go2 * u2.y }, hit = tau >= TA;
    ctx.save(); ctx.beginPath(); ctx.rect(RL + 4, RT + 4, RR - RL - 8, RB - RT - 8); ctx.clip();
    disc(ctx, p2.x, p2.y, r2, c2, 0.12, 1, [7, 6]);
    if (hit && go2 < reach) { ctx.setLineDash([9, 6]); arrow(ctx, p2.x + r2 * u2.x, p2.y + r2 * u2.y, p2.x + (r2 + s.v2p * K) * u2.x, p2.y + (r2 + s.v2p * K) * u2.y, cv, 5); }
    ctx.restore();
    /* object 1: seen outside the room, unseen while it is inside */
    const p1 = hit ? { x: Cp.x + v1p.v * q * S * u1.x, y: Cp.y + v1p.v * q * S * u1.y } : { x: Cp.x - (TA - tau) * V1 * S, y: Cp.y };
    const inside = hit ? v1p.v * q * S < g.CE : p1.x > RL;
    const w1 = hit ? u1 : { x: 1, y: 0 }, sp = hit ? v1p.v : V1;
    if (inside) disc(ctx, p1.x, p1.y, r1, c1, 0.12, 1, [7, 6]); else disc(ctx, p1.x, p1.y, r1, c1, 0.9);
    ctx.save(); if (inside) ctx.setLineDash([9, 6]);
    arrow(ctx, p1.x + r1 * w1.x, p1.y + r1 * w1.y, p1.x + (r1 + sp * K) * w1.x, p1.y + (r1 + sp * K) * w1.y, cv, 5);
    ctx.restore();
    hits = [{ x: p1.x, y: p1.y, r: r1 + 8, name: 'object 1, ' + fmt(M1, 3) + ' kg, at ' + fmt(sp, 2) + ' m/s' },
      { x: p2.x, y: p2.y, r: r2 + 8, name: 'the unseen object, ' + fmt(m2.v, 3) + ' kg, ' + (hit ? 'at ' + sig3(s.v2p) + ' m/s' : 'at rest') }];
    /* what is measured outside, named on the tracks; what is worked out, named inside */
    lab.add('v₁ = ' + fmt(V1, 2) + ' m/s', 180, Cp.y, 0, -1, cv, 21, 46);
    lab.beside({ x1: E.x, y1: E.y, x2: E.x + 124 * u1.x, y2: E.y + 124 * u1.y }, 'left', 'v′₁ = ' + fmt(v1p.v, 2) + ' m/s', cv, 21, { gap: 54 });
    /* beside where object 2 ends up, on the side away from the nearer wall */
    const e2 = { x: O.x + d2 * u2.x, y: O.y + d2 * u2.y }, sd = e2.y > RB - 110 ? -1 : 1;
    lab.add('v′₂ = ' + sig3(s.v2p) + ' m/s', e2.x, e2.y, -u2.y * sd, u2.x * sd, cv, 21, r2 + 30);
    F.legend(ctx, { l: 30, r: 900, t: H - 70, b: H - 6 }, [
      { s: 'object 1, ' + fmt(M1, 3) + ' kg', draw: (c, x, y) => disc(c, x, y, 9, c1, 0.9) },
      { s: 'unseen in the room', draw: (c, x, y) => disc(c, x, y, 9, PAL.ink, 0.1, 1, [5, 4]) },
      { s: 'velocity', draw: arrowSample(cv) }], { corner: 'bottom', row: true, panel: false, size: 19 });

    /* ---- the internal kinetic energy, before and after: 640 units per joule ---- */
    const base = 660, U = 640, cap = 380, bw = 84, xb = 950, xa = 1080;
    const hB = KE * U, h1 = Math.min(cap, s.k1 * U), h2 = Math.min(cap - h1, s.k2 * U), top = base - h1 - h2;
    const seg = (x, y, h, color, a) => { ctx.save(); ctx.fillStyle = alpha(color, a); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.fillRect(x, y - h, bw, h); ctx.strokeRect(x, y - h, bw, h); ctx.restore(); };
    text(ctx, 'internal kinetic energy', (xb + xa + bw) / 2 + 40, base - cap - 34, ce, { size: 22, weight: 600, align: 'center' });
    line(ctx, xb - 30, base, xa + bw + 30, base, PAL.muted, 2);
    seg(xb, base, hB, c1, 0.55);
    seg(xa, base, h1, c1, 0.55);
    seg(xa, base - h1, h2, c2, 0.3);
    line(ctx, xb - 30, base - hB, xa + bw + 30, base - hB, alpha(ce, 0.8), 2, [10, 10]);
    const sk1 = +s.k1.toFixed(3), sk2 = +s.k2.toFixed(3), sum = sk1 + sk2;
    text(ctx, 'before', xb + bw / 2, base + 26, PAL.ink, { size: 20, align: 'center' });
    text(ctx, fmt(KE, 3) + ' J', xb + bw / 2, base + 54, ce, { size: 21, weight: 600, align: 'center' });
    text(ctx, 'after', xa + bw / 2, base + 26, PAL.ink, { size: 20, align: 'center' });
    text(ctx, fmt(sum, 3) + ' J', xa + bw / 2, base + 54, ce, { size: 21, weight: 600, align: 'center' });
    /* the parts of the bar after, named beside it and kept a line apart where a part is thin */
    const notes = [{ y: base - h1 / 2, parts: ['object 1, ', [fmt(sk1, 3) + ' J', ce]] }, { y: base - h1 - h2 / 2, parts: ['object 2, ', [fmt(sk2, 3) + ' J', ce]] }];
    if (over < -0.0005) {
      ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.55); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeRect(xa, base - hB, bw, top - (base - hB)); ctx.restore();
      notes.push({ y: (top + base - hB) / 2, parts: ['gone, ', [fmt(KE - sum, 3) + ' J', ce]] });
    } else if (over > 0.0005) {
      ctx.save(); ctx.fillStyle = alpha(PAL.bad, 0.4); ctx.fillRect(xa, top, bw, base - hB - top); ctx.restore();
      notes.push({ y: (top + base - hB) / 2, parts: [['from nowhere, ' + fmt(sum - KE, 3) + ' J', PAL.bad]] });
    }
    /* a bar too tall for the scale is drawn broken */
    if ((s.k1 + s.k2) * U > cap) [0, 12].forEach((dy) => line(ctx, xa - 8, base - cap + 34 + dy, xa + bw + 8, base - cap + 18 + dy, PAL.panel, 5));
    for (let i = 1; i < notes.length; i++) if (notes[i].y > notes[i - 1].y - 30) notes[i].y = notes[i - 1].y - 30;
    notes.forEach((n) => F.rich(ctx, n.parts, xa + bw + 16, n.y, { size: 20 }));
    lab.flush();
    readout(d.readout,
      `\\tan\\kthetatwo = \\frac{\\kvoneprime\\sin\\kthetaone}{\\kvoneprime\\cos\\kthetaone - \\kvone} = \\frac{(${fmt(v1p.v, 2)}\\ \\text{m/s})\\sin ${fmt(t1.v, 1)}^\\circ}{(${fmt(v1p.v, 2)}\\ \\text{m/s})\\cos ${fmt(t1.v, 1)}^\\circ - ${fmt(V1, 2)}\\ \\text{m/s}} = ${num(s.tan, 3)}`
      + ` \\\\ \\kvtwoprime = -\\frac{\\kmone}{\\kmtwo}\\kvoneprime\\frac{\\sin\\kthetaone}{\\sin\\kthetatwo} = -\\frac{${fmt(M1, 3)}\\ \\text{kg}}{${fmt(m2.v, 3)}\\ \\text{kg}}(${fmt(v1p.v, 2)}\\ \\text{m/s})\\frac{\\sin ${fmt(t1.v, 1)}^\\circ}{\\sin ${fmt(s.deg, 1)}^\\circ} = ${sig3(s.v2p)}\\ \\text{m/s}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => (TA + geom().TB) / 5), draw });
})();

/* =====================================================================
   SIM: two balls of one mass on a pool table. Where the cue ball strikes
   sets the line of centers, and the struck ball leaves along it, at θ₂.
   Elastic, the two paths are 90° apart at every aim. The reason stands
   beside the table: with equal masses v′₁ and v′₂ add tail to head to v₁,
   and keeping the kinetic energy makes v₁² = v′₁² + v′₂², a right
   triangle, its corner on the half circle that has v₁ as diameter. The
   inelastic choice is a ball that parts from the cue ball along the line
   of centers at half the speed they closed at. v₁ = 6.00 m/s and the
   opening aim are problem 1 of the section.
===================================================================== */
(function () {
  const H = 770, TB = 1.4, TT = TA + TB;
  const d = sim('sim-billiards', H);
  const V1 = 6.00, RB = 28;
  const t2 = ctl(d.controls, { label: '\\kthetatwo', cls: 'angle', min: -90, max: 0, step: 1, value: -60, unit: '°', dec: 0, aria: 'direction the struck ball leaves in, set by where the cue ball strikes it',
    detents: [{ v: -90, label: 'miss' }, { v: 0, label: 'head-on' }] });
  const kind = choice(d.controls, { label: '\\text{collision}', value: 'elastic', aria: 'whether the collision keeps its kinetic energy',
    options: [{ value: 'elastic', label: 'elastic' }, { value: 'inelastic', label: 'inelastic' }] });
  /* along the line of centers the balls part at e times the speed they closed at; across it nothing changes */
  const solve = (t2d, e) => {
    const phi = -t2d * RAD, vn = V1 * Math.cos(phi), vt = V1 * Math.sin(phi), v2p = ((1 + e) / 2) * vn, w = ((1 - e) / 2) * vn;
    const x = w * Math.cos(phi) + vt * Math.sin(phi), y = -w * Math.sin(phi) + vt * Math.cos(phi), v1p = Math.hypot(x, y);
    const a1 = v1p > 1e-6 ? Math.atan2(y, x) : 0;
    return { phi, a2: -phi, a1, v1p, v2p, sep: (a1 + phi) / RAD };
  };
  const cy = cycle(() => TT, 1.2);
  let hits = [];
  hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const e = kind.mix((v) => (v === 'elastic' ? 1 : 0.5)), s = solve(t2.v, e), tau = cy.now(), hit = tau >= TA;
    const cv = C('velocity'), ca = C('angle'), c1 = F.ref('object-1'), c2 = F.ref('object-2');
    const elastic = e > 0.999, miss = s.v2p < 0.03, stops = s.v1p < 0.03, two = !miss && !stops, right = two && Math.abs(s.sep - 90) < 0.5;
    const rows = topline(ctx, miss ? 'A miss: the cue ball rolls on at ' + fmt(V1, 2) + ' m/s and the other ball stays where it is.'
      : stops ? 'Head-on: the cue ball stops and the struck ball leaves at ' + fmt(s.v2p, 2) + ' m/s.'
        : s.phi < 0.5 * RAD ? 'Head-on with kinetic energy lost: the struck ball leaves at ' + fmt(s.v2p, 2) + ' m/s and the cue ball follows at ' + fmt(s.v1p, 2) + ' m/s.'
          : elastic ? 'The cue ball leaves at ' + fmt(s.v1p, 2) + ' m/s and the struck ball at ' + fmt(s.v2p, 2) + ' m/s, ' + fmt(s.sep, 0) + '° apart.'
            : 'With kinetic energy lost the cue ball leaves at ' + fmt(s.v1p, 2) + ' m/s and the struck ball at ' + fmt(s.v2p, 2) + ' m/s, ' + fmt(s.sep, 0) + '° apart.');
    const lab = F.labeller(ctx, H, { headline: rows });

    /* ---- the table: rails, felt and six pockets; 18 units per meter, arrows 10 units per m/s ---- */
    const T = { l: 30, r: 640, t: 140, b: 640 }, rail = 24, S = 18, K = 10;
    const felt = { l: T.l + rail, r: T.r - rail, t: T.t + rail, b: T.b - rail };
    ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.42); ctx.beginPath(); ctx.roundRect(T.l, T.t, T.r - T.l, T.b - T.t, 22); ctx.fill();
    ctx.fillStyle = PAL.soft; ctx.fillRect(felt.l, felt.t, felt.r - felt.l, felt.b - felt.t);
    /* a pocket is a hole: the page shows through it, in either theme */
    ctx.fillStyle = PAL.panel; ctx.strokeStyle = alpha(PAL.ink, 0.6); ctx.lineWidth = 3;
    [[felt.l, felt.t], [(felt.l + felt.r) / 2, felt.t - 6], [felt.r, felt.t], [felt.l, felt.b], [(felt.l + felt.r) / 2, felt.b + 6], [felt.r, felt.b]]
      .forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 19, 0, TAU); ctx.fill(); ctx.stroke(); });
    ctx.restore();
    const O = { x: 345, y: 390 };
    const u1 = { x: Math.cos(s.a1), y: -Math.sin(s.a1) }, u2 = { x: Math.cos(s.a2), y: -Math.sin(s.a2) };
    /* where the cue ball stands at contact: one diameter back along the line of centers */
    const Cp = { x: O.x - 2 * RB * u2.x, y: O.y - 2 * RB * u2.y };
    ctx.save(); ctx.beginPath(); ctx.rect(felt.l, felt.t, felt.r - felt.l, felt.b - felt.t); ctx.clip();
    line(ctx, felt.l, Cp.y, Cp.x + 170, Cp.y, alpha(PAL.ink, 0.35), 2, [10, 10]);
    if (!stops) line(ctx, Cp.x, Cp.y, Cp.x + (s.v1p * TB * S + 40) * u1.x, Cp.y + (s.v1p * TB * S + 40) * u1.y, alpha(PAL.ink, 0.35), 2, [10, 10]);
    if (!miss) line(ctx, Cp.x, Cp.y, O.x + (s.v2p * TB * S + 40) * u2.x, O.y + (s.v2p * TB * S + 40) * u2.y, alpha(PAL.ink, 0.35), 2, [10, 10]);
    ctx.restore();
    /* the angles, all three at the point the two paths leave from */
    if (two && s.sep > 4) {
      ctx.save(); ctx.strokeStyle = ca; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(Cp.x, Cp.y, 124, -s.a1, -s.a2); ctx.stroke(); ctx.restore();
      const m = (s.a1 + s.a2) / 2;
      lab.add('θ₁ − θ₂ = ' + fmt(s.sep, 0) + '°', Cp.x + 124 * Math.cos(m), Cp.y - 124 * Math.sin(m), Math.cos(m), -Math.sin(m), ca, 23, 22);
      if (right) square(ctx, Cp, u1, u2, 30, ca);
    }
    if (!stops && s.a1 > 4 * RAD) F.angleArc(ctx, Cp, 86, 0, s.a1, 'θ₁ = ' + fmt(s.a1 / RAD, 0) + '°', lab, ca);
    if (s.phi > 4 * RAD) F.angleArc(ctx, Cp, 86, 0, s.a2, 'θ₂ = ' + num(t2.v, 0) + '°', lab, ca);
    const pos1 = (tt) => (tt < TA ? { x: Cp.x - (TA - tt) * V1 * S, y: Cp.y } : { x: Cp.x + s.v1p * (tt - TA) * S * u1.x, y: Cp.y + s.v1p * (tt - TA) * S * u1.y });
    const pos2 = (tt) => (tt < TA ? O : { x: O.x + s.v2p * (tt - TA) * S * u2.x, y: O.y + s.v2p * (tt - TA) * S * u2.y });
    [0.5, 0.25].forEach((back, i) => {
      const tt = tau - back; if (tt < 0) return;
      const a = pos1(tt); disc(ctx, a.x, a.y, RB, c1, 0.9, 0.16 + 0.16 * i);
      if (tt > TA) { const b = pos2(tt); disc(ctx, b.x, b.y, RB, c2, 0.9, 0.16 + 0.16 * i); }
    });
    const A1 = pos1(tau), A2 = pos2(tau), w1 = hit ? u1 : { x: 1, y: 0 }, sp1 = hit ? s.v1p : V1;
    disc(ctx, A2.x, A2.y, RB, c2, 0.9);
    disc(ctx, A1.x, A1.y, RB, c1, 0.9);
    arrow(ctx, A1.x + RB * w1.x, A1.y + RB * w1.y, A1.x + (RB + sp1 * K) * w1.x, A1.y + (RB + sp1 * K) * w1.y, cv, 5);
    if (hit) arrow(ctx, A2.x + RB * u2.x, A2.y + RB * u2.y, A2.x + (RB + s.v2p * K) * u2.x, A2.y + (RB + s.v2p * K) * u2.y, cv, 5);
    hits = [{ x: A1.x, y: A1.y, r: RB + 6, name: 'the cue ball, ' + fmt(sp1, 2) + ' m/s' },
      { x: A2.x, y: A2.y, r: RB + 6, name: 'the struck ball, ' + (hit ? fmt(s.v2p, 2) + ' m/s' : 'at rest') }];
    F.legend(ctx, { l: 30, r: 640, t: H - 96, b: H - 6 }, [
      { s: 'cue ball', draw: (c, x, y) => disc(c, x, y, 9, c1, 0.9) },
      { s: 'struck ball, the same mass', draw: (c, x, y) => disc(c, x, y, 9, c2, 0.9) },
      { s: 'velocity', draw: arrowSample(cv) }], { corner: 'bottom', row: true, panel: false, size: 19 });

    /* ---- the three velocities, tail to head, 80 units per m/s, under the half circle on v₁ ---- */
    const A = { x: 730, y: 600 }, PS = 80, B = { x: A.x + V1 * PS, y: A.y }, M = { x: (A.x + B.x) / 2, y: A.y }, RR = (V1 * PS) / 2;
    const P = { x: A.x + s.v1p * PS * u1.x, y: A.y + s.v1p * PS * u1.y };
    ctx.save(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2.5; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.arc(M.x, M.y, RR, Math.PI, TAU); ctx.stroke(); ctx.restore();
    text(ctx, 'kinetic energy kept: the corner is on this half circle', M.x, M.y - RR - 30, PAL.muted, { size: 19, align: 'center' });
    lab.block(M.x - 250, M.y - RR - 46, M.x + 250, M.y - RR - 14);
    arrow(ctx, A.x, A.y, B.x, B.y, alpha(cv, 0.38), 9);
    arrow(ctx, A.x, A.y, P.x, P.y, cv, 5);
    arrow(ctx, P.x, P.y, B.x, B.y, cv, 5);
    if (right) square(ctx, P, { x: -u1.x, y: -u1.y }, u2, 24, ca);
    text(ctx, 'v₁ = ' + fmt(V1, 2) + ' m/s', M.x, A.y + 34, cv, { size: 22, weight: 600, align: 'center' });
    if (s.v1p * PS > 40) sideName(ctx, lab, { x1: A.x, y1: A.y, x2: P.x, y2: P.y }, P, 'v′₁ = ' + fmt(s.v1p, 2) + ' m/s', cv, 646, 1392);
    if (s.v2p * PS > 40) sideName(ctx, lab, { x1: P.x, y1: P.y, x2: B.x, y2: B.y }, P, 'v′₂ = ' + fmt(s.v2p, 2) + ' m/s', cv, 646, 1392);
    lab.flush();
    /* the section's identity over ½m; the last term is written as what the first two leave of v₁², so the
       numbers shown add up, and it is what the kinetic energy fell by */
    const a = +(s.v1p * s.v1p).toFixed(2), b = +(s.v2p * s.v2p).toFixed(2), c = Math.max(0, V1 * V1 - a - b);
    readout(d.readout,
      `{\\kvone}^2 = {\\kvoneprime}^2 + {\\kvtwoprime}^2 + 2\\kvoneprime\\kvtwoprime\\cos(\\kthetaone - \\kthetatwo) = ${fmt(a, 2)} + ${fmt(b, 2)} + ${fmt(c, 2)} = ${fmt(V1 * V1, 2)}\\ \\text{m}^2/\\text{s}^2`,
      c < 0.005 ? 'The last term is zero, so no kinetic energy is lost.' : 'The last term is what the kinetic energy fell by, divided by $\\tfrac{1}{2}\\km$.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => TT / 5), draw });
})();
};
