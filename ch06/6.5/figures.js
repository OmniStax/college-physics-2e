/* Figures for section 6.5 Newton's Universal Law of Gravitation. Boots against
   the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['6.5'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, hbracket, axes, pinned, labeller, topline } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- numbers the section works with ---------- */
/* The measured value the text quotes, and the three-figure value the text
   substitutes when it works out g at Earth's surface and at the Moon. Each
   figure uses the one the passage it belongs to uses, so every figure
   reproduces the book's own arithmetic. */
const G_MEASURED = 6.674e-11, G_THREE = 6.67e-11;
const M_EARTH = 5.98e24, R_EARTH = 6.38e6;          /* the values the text substitutes */
const M_MOON = 7.35e22, R_MOON_ORBIT = 3.84e8, T_MOON = 27.3;
const TAU = 2 * Math.PI, RAD = Math.PI / 180;

/* a number in scientific notation, for the canvas and for the readout */
const SUP = { '-': '\u207B', 0: '\u2070', 1: '\u00B9', 2: '\u00B2', 3: '\u00B3', 4: '\u2074', 5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' };
function split(x, d) {
  if (x === 0) return { m: (0).toFixed(d), e: 0 };
  let e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(+m.toFixed(d)) >= 10) { m /= 10; e += 1; }
  return { m: m.toFixed(d), e };
}
const sup = (n) => String(n).split('').map((c) => SUP[c]).join('');
const sci = (x, d = 2) => { const { m, e } = split(x, d); return e === 0 ? m : m + ' \u00D7 10' + sup(e); };
const texSci = (x, d = 2) => { const { m, e } = split(x, d); return e === 0 ? m : `${m} \\times 10^{${e}}`; };

/* ---------- sprites, in ink ---------- */
/* a filled sphere of radius r centred on (x, y), with a lighter cap so that it reads as a body */
function sphere(ctx, x, y, r, color) {
  ctx.save(); ctx.fillStyle = alpha(color, 0.22); ctx.strokeStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.32, y - r * 0.32, r * 0.28, 0, TAU); ctx.fillStyle = alpha(color, 0.35); ctx.fill(); ctx.restore();
}
/* a world: a sphere with two masses of land on it, so that it reads as a planet and not a ball */
function world(ctx, x, y, r, color) {
  sphere(ctx, x, y, r, color);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 1.5, 0, TAU); ctx.clip(); ctx.fillStyle = alpha(color, 0.38);
  ctx.beginPath(); ctx.moveTo(x - 0.55 * r, y - 0.55 * r); ctx.bezierCurveTo(x - 0.1 * r, y - 0.7 * r, x + 0.2 * r, y - 0.35 * r, x - 0.05 * r, y - 0.05 * r);
  ctx.bezierCurveTo(x - 0.15 * r, y + 0.3 * r, x - 0.5 * r, y + 0.1 * r, x - 0.55 * r, y - 0.55 * r); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 0.25 * r, y + 0.05 * r); ctx.bezierCurveTo(x + 0.7 * r, y - 0.1 * r, x + 0.75 * r, y + 0.45 * r, x + 0.35 * r, y + 0.6 * r);
  ctx.bezierCurveTo(x + 0.1 * r, y + 0.5 * r, x + 0.05 * r, y + 0.2 * r, x + 0.25 * r, y + 0.05 * r); ctx.fill(); ctx.restore();
}
/* a building of three storeys standing on (x, y), h tall, rotated so that up is along the angle a from straight up */
function building(ctx, x, y, h, a, color) {
  const w = h * 0.62;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.fillStyle = alpha(color, 0.16); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.panel;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.rect(-w / 2 + w * (0.12 + 0.3 * j), -h * (0.9 - 0.3 * i), w * 0.17, h * 0.17); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-w * 0.5 - 4, -h); ctx.lineTo(w * 0.5 + 4, -h); ctx.stroke();
  ctx.restore();
}
/* the Moon: a disc with three craters */
function moon(ctx, x, y, r, color) {
  sphere(ctx, x, y, r, color);
  ctx.save(); ctx.fillStyle = alpha(color, 0.45);
  [[-0.35, -0.2, 0.22], [0.28, 0.1, 0.18], [-0.05, 0.42, 0.13]].forEach(([u, v, k]) => { ctx.beginPath(); ctx.arc(x + u * r, y + v * r, k * r, 0, TAU); ctx.fill(); });
  ctx.restore();
}
/* the Sun: a disc with eight rays */
function sun(ctx, x, y, r, color) {
  ctx.save(); ctx.fillStyle = alpha(color, 0.3); ctx.strokeStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; ctx.beginPath(); ctx.moveTo(x + r * 1.2 * Math.cos(a), y + r * 1.2 * Math.sin(a)); ctx.lineTo(x + r * 1.6 * Math.cos(a), y + r * 1.6 * Math.sin(a)); ctx.stroke(); }
  ctx.restore();
}

/* =====================================================================
   FIGURE 6.18: the two bodies, the line joining their centers of mass and
   the equal and opposite forces. The bodies stand on the graph's own r
   axis, m at zero and M at r, so the point on the curve sits under M. The
   two arrows are drawn to one scale, 13 units for each 10⁻¹¹ N, and the
   sliders stop where the longest arrow (m = 1.5 kg, M = 2.5 kg, 1 m apart,
   25.0 × 10⁻¹¹ N, 325 units) still ends short of the other body. Nothing
   runs on a clock: a still picture with no transport.
===================================================================== */
(function () {
  const d = sim('sim-two-masses', 660);
  const m = ctl(d.controls, { label: '\\km', cls: 'mass', min: 0.25, max: 1.5, step: 0.25, value: 1, unit: 'kg', dec: 3, aria: 'the mass of the first body' });
  const M = ctl(d.controls, { label: '\\kM', cls: 'mass', min: 1, max: 2.5, step: 0.25, value: 1, unit: 'kg', dec: 3, aria: 'the mass of the second body' });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 1, max: 3, step: 0.05, value: 1, unit: 'm', dec: 3, aria: 'the distance between the centers of mass' });
  const U = 1e-11;                                   /* the graph's unit of force, 10⁻¹¹ N */
  const force = (sep) => (G_MEASURED * m.v * M.v) / (sep * sep);
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const Fnow = force(r.v);
    /* fixed axes: r from 0 to 3 m, the slider's reach, and F from 0 to 30 × 10⁻¹¹ N, which holds the largest force the sliders give, 25.0 */
    const box = { l: 200, r: 1300, t: 350, b: 580 };
    const ax = axes(ctx, box, [0, 3], [0, 30], { xl: 'r (m)', xc: C('position'), yl: 'F (10⁻¹¹ N)', yc: C('force'), nx: 6, ny: 3 });
    F.plot(ctx, ax, (s) => force(s) / U, C('force'), { x: [0.05, 3] });
    /* the scene, on the same r axis */
    const cy = 190, x1 = ax.X(0), x2 = ax.X(r.v);
    const rad = (kg) => 30 * Math.cbrt(kg), r1 = rad(m.v), r2 = rad(M.v);
    line(ctx, x1, cy, x2, cy, alpha(PAL.ink, 0.35), 2, [10, 10]);
    line(ctx, x2, cy + r2 + 4, x2, ax.Y(Fnow / U), alpha(PAL.ink, 0.35), 2, [4, 8]);
    sphere(ctx, x1, cy, r1, F.ref('small-body')); sphere(ctx, x2, cy, r2, F.ref('large-body'));
    /* the two forces, tail on each center of mass, one scale for both; where they would run into each other they step apart */
    const L = 13 * (Fnow / U), gap = x2 - x1, off = 9 * Math.max(0, Math.min(1, (2 * L - gap + 60) / 60));
    arrow(ctx, x1, cy - off, x1 + L, cy - off, C('force'), 5);
    arrow(ctx, x2, cy + off, x2 - L, cy + off, C('force'), 5);
    dot(ctx, x1, cy, PAL.ink, true, 5); dot(ctx, x2, cy, PAL.ink, true, 5);
    text(ctx, 'F', x1 + Math.max(L / 2, r1 + 18), cy - off - 24, C('force'), { size: 24, weight: 600, align: 'center' });
    text(ctx, 'F', x2 - Math.max(L / 2, r2 + 18), cy + off + 26, C('force'), { size: 24, weight: 600, align: 'center' });
    text(ctx, 'm = ' + fmt(m.v, 3) + ' kg', Math.max(x1, 120), cy - r1 - 62, C('mass'), { weight: 600, align: 'center' });
    text(ctx, 'M = ' + fmt(M.v, 3) + ' kg', Math.min(x2, 1290), cy - r2 - 62, C('mass'), { weight: 600, align: 'center' });
    hbracket(ctx, x1, x2, cy + 84, C('position'), 'r = ' + fmt(r.v, 3) + ' m', { side: 'below' });
    /* the point under M, and the same masses twice as far apart (or, past 1.5 m, half as far) */
    const far = 2 * r.v <= 3, rq = far ? 2 * r.v : r.v / 2, Fq = force(rq);
    if (Fq / U <= 30) {
      const qx = ax.X(rq), qy = ax.Y(Fq / U);
      line(ctx, qx, ax.Y(0), qx, qy, alpha(PAL.ink, 0.35), 2, [4, 8]);
      dot(ctx, qx, qy, C('force'), false, 9);
      text(ctx, far ? 'twice as far: F/4' : 'half as far: 4F', qx + (qx > 1150 ? -16 : 16), qy - 30, C('force'), { size: 18, weight: 600, align: qx > 1150 ? 'right' : 'left', bg: PAL.panel });
    }
    dot(ctx, x2, ax.Y(Fnow / U), C('force'), true, 10);
    headline(ctx, 'The pull on m and the pull on M are both ' + sci(Fnow, 3) + ' N.');
    hits = [
      { x: x1, y: cy, r: r1, name: 'the body of mass m; the dot is its center of mass' },
      { x: x2, y: cy, r: r2, name: 'the body of mass M; the dot is its center of mass' },
      { x: x2, y: ax.Y(Fnow / U), r: 16, name: 'the force at this separation' },
    ];
    tex(d.readout, `\\kF = G\\frac{\\km\\kM}{\\kr^2} = \\frac{(${texSci(G_MEASURED, 3)}\\ \\text{N}{\\cdot}\\text{m}^2/\\text{kg}^2)(${fmt(m.v, 3)}\\ \\text{kg})(${fmt(M.v, 3)}\\ \\text{kg})}{(${fmt(r.v, 3)}\\ \\text{m})^2} = ${texSci(Fnow, 3)}\\ \\text{N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 6.19: the building on the surface of a body, the radius between
   the two centers of mass, and g = GM/r² there. The body is drawn to one
   scale at every radius (22 units to 10⁶ m), with Earth's outline behind
   it; the graph beside it is g against the distance from the center for
   the mass set, and the surface is one point on that curve. The figure
   answers its sliders and nothing runs on a clock: no transport.
===================================================================== */
(function () {
  const d = sim('sim-surface-gravity', 640);
  /* the bodies the section and its problems name, with the values the book gives for each */
  const BODIES = [{ name: 'Moon', M: M_MOON, R: 1.74e6 }, { name: 'Mars', M: 6.418e23, R: 3.38e6 }, { name: 'Earth', M: M_EARTH, R: R_EARTH }];
  /* the mass runs over two and a half decades, so its slider carries the power of ten and shows the mass itself */
  const lg = ctl(d.controls, { label: '\\kM', cls: 'mass', min: 22.7, max: 25.3, step: 0.001, value: Math.log10(M_EARTH), unit: '', fmt: (v) => sci(massOf(v), 2) + ' kg', aria: 'the mass of the body', snap: true, detents: BODIES.map((b) => ({ v: Math.log10(b.M), label: b.name })) });
  const rad = ctl(d.controls, { label: '\\kr', cls: 'position', min: 1.5, max: 9.9, step: 0.01, value: 6.38, unit: '\u00D7 10\u2076 m', dec: 2, aria: 'the radius of the body', snap: true, detents: BODIES.map((b) => ({ v: b.R / 1e6, label: b.name })) });
  /* a named body's mass is the book's number exactly, not the nearest step of the slider */
  function massOf(v) { const b = BODIES.find((q) => Math.abs(Math.log10(q.M) - v) < 0.0015); return b ? b.M : Math.pow(10, v); }
  const gf = (x) => (x >= 100 ? fmt(x, 0) : x >= 10 ? fmt(x, 1) : fmt(x, 2));
  const K = 22, G_PX = 8, G_TOP = 20;              /* units per 10⁶ m; units per m/s² of the g arrow; the top of the g axis */
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const M = massOf(lg.v), R = rad.v * 1e6, gs = (G_THREE * M) / (R * R), gE = (G_THREE * M_EARTH) / (R_EARTH * R_EARTH);
    const g = (x) => (G_THREE * M) / (x * 1e6 * x * 1e6);    /* x in 10⁶ m */
    /* the graph: fixed axes, 0 to 10 × 10⁶ m (the radius slider stops at 9.9) by 0 to 20 m/s², twice Earth's value; a stronger surface gravity is pinned at the top */
    const box = { l: 800, r: 1330, t: 190, b: 540 };
    const ax = axes(ctx, box, [0, 10], [0, G_TOP], { xl: 'distance from the center (10\u2076 m)', xc: C('position'), yl: 'g (m/s\u00B2)', yc: C('acceleration'), nx: 5, ny: 4 });
    F.plot(ctx, ax, g, alpha(C('acceleration'), 0.55), { x: [0.3, rad.v], w: 3, dash: [10, 10] });
    F.plot(ctx, ax, g, C('acceleration'), { x: [rad.v, 10] });
    BODIES.forEach((b) => {
      const x = ax.X(b.R / 1e6), y = ax.Y((G_THREE * b.M) / (b.R * b.R));
      dot(ctx, x, y, PAL.muted, false, 7); text(ctx, b.name, x + 14, y - 16, PAL.muted, { size: 17 });
    });
    line(ctx, ax.X(rad.v), ax.Y(0), ax.X(rad.v), ax.Y(Math.min(gs, G_TOP)), alpha(PAL.ink, 0.35), 2, [4, 8]);
    const pt = pinned(ctx, box, ax.X, ax.Y, rad.v, gs, C('acceleration'));
    F.legend(ctx, { l: 800, r: 1330, t: 84, b: 124 }, [{ s: 'above the surface', color: C('acceleration'), w: 5 }, { s: 'same mass, smaller radius', color: alpha(C('acceleration'), 0.55), w: 3, dash: [10, 10] }], { corner: 'top', row: true });
    /* the scene: the body about a fixed center of mass, Earth's outline round the same center, the building on top */
    const cx = 360, cy = 390, Rpx = K * rad.v, top = cy - Rpx, RE = K * 6.38, small = Rpx < 80;
    if (Math.abs(rad.v - 6.38) > 0.2) {
      ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.4); ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.arc(cx, cy, RE, 0, TAU); ctx.stroke(); ctx.restore();
    }
    world(ctx, cx, cy, Rpx, F.ref('earth'));
    /* a quarter cut away down to the center of mass, as the book cuts Earth */
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, Rpx - 1.5, -Math.PI / 2, 0); ctx.closePath(); ctx.clip();
    ctx.fillStyle = PAL.panel; ctx.fillRect(cx, cy - Rpx, Rpx, Rpx);
    [[1, 0.1], [0.55, 0.14], [0.2, 0.3]].forEach(([k, al]) => { ctx.fillStyle = alpha(F.ref('earth'), al); ctx.beginPath(); ctx.arc(cx, cy, Rpx * k, 0, TAU); ctx.fill(); });
    ctx.restore();
    line(ctx, cx, cy, cx + Rpx - 2, cy, F.ref('earth'), 2);
    if (Math.abs(rad.v - 6.38) > 0.2) text(ctx, 'Earth’s size', cx, cy + RE + 20, PAL.muted, { size: 17, align: 'center', bg: alpha(PAL.panel, 0.9) });
    const BH = 44, by = top - BH / 2;                 /* the building, and its own center of mass */
    building(ctx, cx, top, BH, 0, F.ref('house'));
    /* the radius, from one center of mass to the other, a head at each end as the book draws it */
    arrow(ctx, cx, cy - 8, cx, by + 2, C('position'), 4); arrow(ctx, cx, by + 10, cx, cy - 2, C('position'), 4);
    dot(ctx, cx, cy, PAL.ink, true, 6); dot(ctx, cx, by, PAL.ink, true, 4);
    text(ctx, 'r = ' + sci(R, 2) + ' m', cx - (small ? Rpx + 14 : 16), cy - Math.max(Rpx / 2, 14), C('position'), { weight: 600, align: 'right', bg: alpha(PAL.panel, 0.9) });
    text(ctx, 'center of mass', small ? cx + 24 : cx - 14, small ? cy + Rpx + 20 : cy + 22, PAL.ink, { size: 17, align: 'right', bg: alpha(PAL.panel, 0.9) });
    /* g at the building, toward the center, G_PX units to each m/s²; past the top of the graph's axis it is cut short and says so */
    const gx = cx + 64, gl = G_PX * Math.min(gs, G_TOP), cut = gs > G_TOP;
    ctx.save(); ctx.strokeStyle = PAL.panel; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, by); ctx.lineTo(gx, by + gl); ctx.stroke(); ctx.restore();
    arrow(ctx, gx, by, gx, by + gl, C('acceleration'), 5);
    if (cut) [0, 9].forEach((o) => { line(ctx, gx - 12, by + gl * 0.5 + o + 4, gx + 12, by + gl * 0.5 + o - 4, PAL.panel, 7); line(ctx, gx - 12, by + gl * 0.5 + o + 4, gx + 12, by + gl * 0.5 + o - 4, C('acceleration'), 2); });
    text(ctx, 'g = ' + gf(gs) + ' m/s\u00B2' + (cut ? ', cut short' : ''), gx + 18, by + Math.min(gl / 2, 30), C('acceleration'), { weight: 600, bg: alpha(PAL.panel, 0.9) });
    const earth = Math.abs(M - M_EARTH) < 1e20 && Math.abs(rad.v - 6.38) < 0.005;
    headline(ctx, earth ? 'With the mass and the radius of Earth, $\\kg$ = ' + gf(gs) + ' m/s\u00B2 at the surface.'
      : 'At this surface $\\kg$ = ' + gf(gs) + ' m/s\u00B2, ' + (gs / gE >= 10 ? fmt(gs / gE, 0) : fmt(gs / gE, 2)) + ' times the ' + fmt(gE, 2) + ' m/s\u00B2 of Earth.');
    hits = [
      { x: cx, y: top - BH / 2, r: 26, name: 'the building on the surface; the dot is its center of mass' },
      { x: cx, y: cy, r: 14, name: 'the center of mass of the body' },
      { x: pt.x, y: pt.y, r: 16, name: 'g at the surface' },
      { x: cx, y: cy, r: Rpx, name: 'the body, cut open down to its center' },
    ];
    tex(d.readout, `\\kg = G\\frac{\\kM}{\\kr^2} = \\frac{(${texSci(G_THREE, 2)}\\ \\text{N}{\\cdot}\\text{m}^2/\\text{kg}^2)(${texSci(M, 2)}\\ \\text{kg})}{(${texSci(R, 2)}\\ \\text{m})^2} = ${gf(gs)}\\ \\text{m/s}^2`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 6.20: Earth and the Moon turning about their common center of
   mass (a), and the wiggle that leaves in Earth's path while the center
   of mass travels on (b). Earth, the Moon's size and the offset of the
   center of mass share one scale, 54 units to Earth's radius; only the
   Moon's distance is drawn short, as the book draws it. Both panels share
   the height of the center of mass, so Earth's sideways shift in (a) is
   the height of its path in (b) at the same instant. The pair comes round
   once a month, so the figure runs two months and gets the transport.
===================================================================== */
(function () {
  const d = sim('sim-earth-moon', 620);
  const mm = ctl(d.controls, { label: '\\km', cls: 'mass', min: 2, max: 20, step: 0.05, value: 7.35, unit: '× 10²² kg', dec: 2, aria: 'the mass of the Moon', snap: true, detents: [{ v: 7.35, label: 'the Moon' }] });
  const TURNS = 2;
  const cy = cycle(() => TURNS, 1.2);
  const RE = 54, RM = 215, R_MOON = 1.74e6;
  let hits = [];
  F.hover(d.stage, () => hits);
  /* a distance in km as the book prints 4700 km: two figures */
  const km2 = (x) => { const k = x / 1000, p = Math.pow(10, Math.floor(Math.log10(k)) - 1), v = Math.round(k / p) * p; return v >= 10000 ? v.toLocaleString('en-US') : String(v); };
  function draw() {
    const { ctx } = begin(d.c);
    const m = mm.v * 1e22, off = (R_MOON_ORBIT * m) / (M_EARTH + m), a = (RE * off) / R_EARTH;
    const Fg = (G_THREE * m * M_EARTH) / (R_MOON_ORBIT * R_MOON_ORBIT);
    const t = cy.now(), th = TAU * t;
    const cx = 350, cyy = 340;
    const ex = cx - a * Math.cos(th), ey = cyy + a * Math.sin(th);       /* Earth's center, on the far side of the center of mass from the Moon */
    const mx = cx + RM * Math.cos(th), my = cyy - RM * Math.sin(th);
    const ux = Math.cos(th), uy = -Math.sin(th);                         /* from Earth toward the Moon */
    /* (b) first, under everything: the center of mass travels on, Earth weaves about its path */
    const bx0 = 760, bx1 = 1330, X = (s) => bx0 + (s / TURNS) * (bx1 - bx0), yOf = (s) => cyy + a * Math.sin(TAU * s);
    line(ctx, ex, ey, X(t), ey, alpha(PAL.ink, 0.3), 2, [4, 8]);
    line(ctx, bx0, cyy, bx1, cyy, PAL.ink, 2, [10, 10]);
    arrow(ctx, bx1, cyy, bx1 + 34, cyy, PAL.ink, 2);
    const path = (from, to, color, w) => { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= 160; i++) { const s = from + ((to - from) * i) / 160; if (i) ctx.lineTo(X(s), yOf(s)); else ctx.moveTo(X(s), yOf(s)); } ctx.stroke(); ctx.restore(); };
    path(0, TURNS, alpha(F.ref('earth'), 0.3), 3); if (t > 0.005) path(0, t, F.ref('earth'), 5);
    for (let k = 0; k <= TURNS; k++) { line(ctx, X(k), 548, X(k), 562, PAL.muted, 2); text(ctx, k === 0 ? '0' : k === 1 ? '1 month' : k + ' months', X(k), 584, PAL.muted, { size: 17, align: 'center' }); }
    F.legend(ctx, { l: bx0, r: bx1 + 34, t: 108, b: 540 }, [{ s: 'Earth’s path, its wiggle enlarged', color: F.ref('earth'), w: 5 }, { s: 'path of the center of mass', color: PAL.ink, w: 2, dash: [10, 10] }], { corner: 'top', row: true });
    dot(ctx, X(t), cyy, PAL.ink, false, 8);
    world(ctx, X(t), ey, 13, F.ref('earth'));
    /* (a): the two circles about the center of mass, the line through it, the bodies */
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.3); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cyy, RM, 0, TAU); ctx.stroke();
    ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.arc(cx, cyy, a, 0, TAU); ctx.stroke(); ctx.restore();
    world(ctx, ex, ey, RE, F.ref('earth'));
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.55); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.arc(cx, cyy, a, 0, TAU); ctx.stroke(); ctx.restore();
    line(ctx, ex, ey, mx, my, alpha(PAL.ink, 0.4), 2, [10, 10]);
    moon(ctx, mx, my, (RE * R_MOON) / R_EARTH, F.ref('moon'));
    /* the two forces, equal and opposite, 12 units to each 10²² kg of Moon, stepping apart where they would overlap */
    const L = 12 * mm.v, gap = a + RM, o = 8 * Math.max(0, Math.min(1, (2 * L - gap + 60) / 60)), nx = -uy, ny = ux;
    arrow(ctx, ex + o * nx, ey + o * ny, ex + o * nx + L * ux, ey + o * ny + L * uy, C('force'), 5);
    arrow(ctx, mx - o * nx, my - o * ny, mx - o * nx - L * ux, my - o * ny - L * uy, C('force'), 5);
    dot(ctx, ex, ey, F.ref('earth'), true, 5);
    dot(ctx, cx, cyy, PAL.panel, true, 9); dot(ctx, cx, cyy, PAL.ink, false, 8);
    /* names: the center of mass below everything Earth reaches, the bodies on their outer sides */
    F.label(ctx, 'center of mass', cx, cyy, { side: 'below', gap: a + RE + 24, size: 18, weight: 400 });
    const side = (c) => (c > 0.35 ? 'left' : c < -0.35 ? 'right' : 'center');
    text(ctx, 'Earth', ex - (RE + 16) * ux, ey - (RE + 16) * uy, F.ref('earth'), { weight: 600, align: side(-ux) });
    text(ctx, 'the Moon', mx + 34 * ux, my + 34 * uy, F.ref('moon'), { weight: 600, align: side(ux) });
    text(ctx, 'F', ex + (L + 6) * ux + (o + 24) * nx, ey + (L + 6) * uy + (o + 24) * ny, C('force'), { size: 24, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.8) });
    text(ctx, 'F', mx - (L + 6) * ux - (o + 24) * nx, my - (L + 6) * uy - (o + 24) * ny, C('force'), { size: 24, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.8) });
    text(ctx, 'the Moon’s distance is not to scale', cx, 590, PAL.muted, { size: 17, align: 'center' });
    headline(ctx, 'The center of mass is ' + km2(off) + ' km from Earth’s center, ' + (off < R_EARTH ? 'inside Earth.' : 'outside Earth.'));
    hits = [
      { x: mx, y: my, r: 22, name: 'the Moon' },
      { x: cx, y: cyy, r: 12, name: 'the center of mass of Earth and the Moon' },
      { x: ex, y: ey, r: 9, name: 'Earth’s center, circling the center of mass' },
      { x: X(t), y: ey, r: 16, name: 'Earth, a month for each wiggle' },
      { x: ex, y: ey, r: RE, name: 'Earth' },
    ];
    tex(d.readout, `\\kF = G\\frac{\\km\\kM}{\\kr^2} = \\frac{(${texSci(G_THREE, 2)}\\ \\text{N}{\\cdot}\\text{m}^2/\\text{kg}^2)(${texSci(m, 2)}\\ \\text{kg})(${texSci(M_EARTH, 2)}\\ \\text{kg})}{(${texSci(R_MOON_ORBIT, 2)}\\ \\text{m})^2} = ${texSci(Fg, 2)}\\ \\text{N}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => TURNS / 6), draw });
})();

/* =====================================================================
   FIGURE 6.21 + 6.22: the tides over a day. Earth turns under the two
   bulges while the Moon moves a little way along its orbit, so the marked
   coast meets high, low, high, low and the highs come 12 h 25 min apart.
   The Sun stays at the right, as the book draws it, and the slider carries
   the Moon round from the Sun's side (a spring tide) through a right angle
   (a neap tide) to the far side (a spring tide again). The Sun's tide is
   0.46 of the Moon's, the "about half" of the text, and the two add as
   bulges do. The panel at the right is the Moon's pull on a kilogram at
   the near water, at Earth's center and at the far water, to scale from
   zero. Runs a day, so it gets the transport.
===================================================================== */
(function () {
  const H = 760;
  const d = sim('sim-tides', H);
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 180, step: 1, value: 0, unit: '°', dec: 0, onInput: reset, aria: 'the angle between the Moon and the Sun, seen from Earth', specials: [{ at: 0, label: 'spring' }, { at: 90, label: 'neap' }, { at: 180, label: 'spring' }] });
  const DAY = 24, cy = cycle(() => DAY, 1.2);
  function reset() { cy.reset(); }
  const A = 1, B = 0.46, SYNODIC = 29.5;
  /* the Moon's angle from the Sun at time t, and the joint bulge it makes with the Sun's: its size and where it points */
  const moonAt = (t) => (th.v + (360 / SYNODIC) * (t / 24)) * RAD;
  function joint(t) { const p = moonAt(t), re = A * Math.cos(2 * p) + B, im = A * Math.sin(2 * p); return { p, amp: Math.hypot(re, im), beta: 0.5 * Math.atan2(im, re) }; }
  /* the coast starts the day under the bulge and turns once in 24 h */
  const coastAt = (t) => joint(0).beta + (TAU * t) / 24;
  const height = (t) => { const j = joint(t); return j.amp * Math.cos(2 * (coastAt(t) - j.beta)); };
  const pull = (dist) => (G_MEASURED * 1.00 * M_MOON) / (dist * dist);
  const cx = 430, cyy = 300, R = 88, ORB = 205, LM = 46, SUN = { x: 1300, y: 300 };
  const at = (q, a) => ({ x: cx + q * Math.cos(a), y: cyy - q * Math.sin(a) });
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const t = cy.now(), j = joint(t), phi = coastAt(t);
    const sa = R * (1.10 + 0.11 * j.amp), sb = R * (1.10 - 0.035 * j.amp);
    const rho = (a) => (sa * sb) / Math.hypot(sb * Math.cos(a - j.beta), sa * Math.sin(a - j.beta));
    /* the Sun, far off to the right on a line with a break in it */
    line(ctx, 800, SUN.y, 1176, SUN.y, alpha(PAL.ink, 0.35), 2, [10, 10]); line(ctx, 1204, SUN.y, 1250, SUN.y, alpha(PAL.ink, 0.35), 2, [10, 10]);
    [1180, 1198].forEach((x) => line(ctx, x - 6, SUN.y + 11, x + 6, SUN.y - 11, PAL.muted, 2));
    sun(ctx, SUN.x, SUN.y, 26, F.ref('sun'));
    text(ctx, 'the Sun', SUN.x, SUN.y + 64, F.ref('sun'), { weight: 600, align: 'center' });
    /* the Moon on its orbit, with the way it is going */
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.25); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cyy, ORB, 0, TAU); ctx.stroke(); ctx.restore();
    const m = at(ORB, j.p), tx = -Math.sin(j.p), ty = -Math.cos(j.p);    /* the way the Moon goes, counterclockwise */
    arrow(ctx, m.x + 30 * tx, m.y + 30 * ty, m.x + 84 * tx, m.y + 84 * ty, C('velocity'), 4);
    moon(ctx, m.x, m.y, 24, F.ref('moon'));
    text(ctx, 'the Moon', m.x - 44 * tx, m.y - 44 * ty, F.ref('moon'), { weight: 600, align: -tx > 0.35 ? 'left' : -tx < -0.35 ? 'right' : 'center' });
    /* the water stretched along the joint bulge, and Earth turning under it with its coast */
    ctx.save(); ctx.translate(cx, cyy); ctx.rotate(-j.beta);
    ctx.fillStyle = alpha(F.ref('water'), 0.22); ctx.strokeStyle = F.ref('water'); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, sa, sb, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(cx, cyy); ctx.rotate(-phi); world(ctx, 0, 0, R, F.ref('earth')); ctx.restore();
    text(ctx, 'Earth', cx, cyy, F.ref('earth'), { weight: 600, align: 'center', bg: alpha(PAL.panel, 0.85) });
    const k = at(R, phi);
    dot(ctx, k.x, k.y, PAL.panel, true, 13); dot(ctx, k.x, k.y, F.ref('coast'), true, 10);
    /* the tidal forces: the Moon's pair along the Moon's line, the Sun's pair, 0.46 as long, along the Sun's and set a little below it */
    [0, Math.PI].forEach((s) => {
      const a = j.p + s, w = rho(a) + 8, p0 = at(w, a), p1 = at(w + LM, a);
      arrow(ctx, p0.x, p0.y, p1.x, p1.y, C('force'), 5);
      const ws = rho(s) + 8, q0 = at(ws, s), q1 = at(ws + B * LM, s);
      arrow(ctx, q0.x, q0.y + 16, q1.x, q1.y + 16, C('force'), 3);
    });
    F.legend(ctx, { l: 760, r: 1250, t: 336, b: 430 }, [{ s: 'the Moon’s tidal force', color: C('force'), w: 5 }, { s: 'the Sun’s, about half as large', color: C('force'), w: 3 }], { corner: 'tl' });
    text(ctx, 'sizes and distances not to scale', 760, 478, PAL.muted, { size: 17 });
    /* the Moon's pull on 1.00 kg at three places, bars to scale from zero: 62 units to each 10⁻⁵ N */
    const bx = 1000, by = 150, KB = 62, rows = [['water nearest the Moon', pull(R_MOON_ORBIT - R_EARTH)], ['Earth’s center', pull(R_MOON_ORBIT)], ['water farthest from it', pull(R_MOON_ORBIT + R_EARTH)]];
    text(ctx, 'The Moon’s pull on 1.00 kg', 760, 112, PAL.ink, { size: 19, weight: 600 });
    const mid = bx + KB * rows[1][1] * 1e5;
    rows.forEach(([name, f], i) => {
      const y = by + i * 38, e = bx + KB * f * 1e5;
      text(ctx, name, 760, y, PAL.muted, { size: 17 });
      line(ctx, bx, y, Math.min(e, mid), y, alpha(C('force'), 0.35), 14);
      if (i !== 1) line(ctx, mid, y, e, y, C('force'), 14);
      text(ctx, sci(f, 2) + ' N', Math.max(e, mid) + 18, y, C('force'), { size: 17, weight: 600 });
    });
    line(ctx, mid, by - 20, mid, by + 96, PAL.ink, 2, [4, 6]);
    /* the water level at the coast over the day; fixed axes, a day by the largest joint tide, 1.46 */
    const box = { l: 130, r: 1330, t: 566, b: 706 }, YM = 1.6;
    F.rich(ctx, ['water level at ', ['the marked coast', F.ref('coast')]], box.l, box.t - 24, { size: 19, weight: 600 });
    const ax = axes(ctx, box, [0, 24], [-YM, YM], { nx: 8, ny: 2, fx: (v) => fmt(v, 0) + ' h', fy: (v) => (v > 0 ? 'high' : v < 0 ? 'low' : '') });
    [1, -1].forEach((s) => line(ctx, box.l, ax.Y(s), box.r, ax.Y(s), alpha(PAL.ink, 0.4), 2, [10, 10]));
    text(ctx, 'the Moon alone would reach the dashed lines', box.r, box.t - 24, PAL.muted, { size: 17, align: 'right' });
    F.plot(ctx, ax, height, alpha(F.ref('coast'), 0.3), { w: 3 });
    if (t > 0.05) F.plot(ctx, ax, height, F.ref('coast'), { x: [0, t] });
    const ht = height(t);
    dot(ctx, ax.X(t), ax.Y(ht), F.ref('coast'), true, 10);
    const dv = Math.min(th.v, 180 - th.v);
    headline(ctx, dv <= 2 ? 'Spring tide: the Sun and the Moon stretch the water along one line.'
      : Math.abs(th.v - 90) <= 2 ? 'Neap tide: the Sun stretches the water across the Moon’s line.'
        : 'The Moon is ' + fmt(th.v, 0) + '° from the Sun, between a spring tide and a neap tide.');
    hits = [
      { x: m.x, y: m.y, r: 30, name: 'the Moon, ' + fmt(j.p / RAD, 0) + '° round from the Sun' },
      { x: m.x + 57 * tx, y: m.y + 57 * ty, r: 28, name: 'the Moon’s velocity; it moves about 12° a day' },
      { x: SUN.x, y: SUN.y, r: 44, name: 'the Sun, 390 times as far away as the Moon' },
      { x: k.x, y: k.y, r: 16, name: 'the marked coast' },
      { x: cx, y: cyy, r: R, name: 'Earth, turning once a day' },
      { x: cx, y: cyy, r: sa, name: 'the ocean water, standing in two bulges' },
    ];
    const line1 = (name, dist) => `\\text{${name}: }\\kF = G\\frac{\\km\\kM}{\\kr^2} = \\frac{(${texSci(G_MEASURED, 3)}\\ \\text{N}{\\cdot}\\text{m}^2/\\text{kg}^2)(1.00\\ \\text{kg})(${texSci(M_MOON, 2)}\\ \\text{kg})}{(${texSci(dist, 3)}\\ \\text{m})^2} = ${texSci(pull(dist), 2)}\\ \\text{N}`;
    tex(d.readout, line1('near side', R_MOON_ORBIT - R_EARTH) + ' \\\\ ' + line1('far side', R_MOON_ORBIT + R_EARTH));
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => DAY / 8), draw });
})();

/* =====================================================================
   FIGURE 6.25: the Cavendish balance, built as a scene in three dimensions
   on the app's own viewer. The large spheres swing in on their arm, the
   attraction turns the rod, the fiber takes up the twist, the mirror on
   the rod's hanger sends the lamp's beam to a new place on the scale, and
   the balance swings a few times about its new rest before it settles.
   Two things about the drawing depart from life, and the readout states
   both: the twist is far too small to see, so a slider draws it larger
   than life, and the balance swings freely once in seven minutes, so the
   motion runs 175 times faster than life while the clock reads the true
   minutes. The scale follows the path the spot really travels, and its
   ticks are numbered in the true millimeters the readout gives, so the
   measurement can be read off the drawing. The 2D layer above the scene
   carries the headline, the labels, the force arrow and the distance
   between the centers in the book's colors; where WebGL is missing the
   same canvas draws the balance from above instead.
===================================================================== */
(function () {
  const d = sim('sim-cavendish', 620);
  const M = ctl(d.controls, { label: '\\kM', cls: 'mass', min: 5, max: 160, step: 1, value: 30, unit: 'kg', dec: 0, aria: 'the mass of each sphere on the stand', onInput: reset });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.2, max: 0.6, step: 0.01, value: 0.2, unit: 'm', dec: 2, aria: 'the distance between the centers of a small sphere and the large one beside it', onInput: reset });
  const X = ctl(d.controls, { label: '\\text{twist drawn}', cls: '', key: 'enlarge', min: 1, max: 300, step: 1, value: 150, unit: '', fmt: (v) => fmt(v, 0) + ' times life size', aria: 'how many times larger than life the twist is drawn' });

  /* ---------- the balance as numbers ---------- */
  /* Lead spheres of 0.73 kg hang from the rod, as Cavendish's did, and every
     sphere is drawn at the size lead of its mass really has. The rod is a
     meter long, the arm carries the large spheres 0.6 m from the axis, and
     the fiber is as stiff as one that lets the balance swing freely once in
     seven minutes. The scale stands where the beam reaches the floor. */
  const m_S = 0.73, RHO_LEAD = 11340;
  const L = 0.5, A = 0.6, T_FREE = 420;
  const R_S = Math.cbrt((3 * m_S) / (4 * Math.PI * RHO_LEAD));
  const radiusL = (Mv) => Math.cbrt((3 * Mv) / (4 * Math.PI * RHO_LEAD));
  const KAPPA = (4 * Math.PI * Math.PI * (2 * m_S * L * L)) / (T_FREE * T_FREE);   /* the fiber's torsion constant, N·m per radian */
  const PHI_FAR = 115 * RAD;                                                        /* where the arm waits before it swings in */
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  /* the arm angle that puts a large sphere a distance rv from the small one beside it */
  const phiFor = (rv) => Math.acos(clamp((A * A + L * L - rv * rv) / (2 * A * L), -1, 1));
  /* the attraction across one pair when the arm stands at phi, and the twist the fiber holds against two of them */
  function pull(Mv, phi) {
    const dist = Math.sqrt(A * A + L * L - 2 * A * L * Math.cos(phi));
    const F = (G_MEASURED * m_S * Mv) / (dist * dist);
    const theta = (2 * F * L * ((A * Math.sin(phi)) / dist)) / KAPPA;
    return { dist, F, theta };
  }
  /* The loop: a short rest, the arm swings in, then the balance rings down about its new rest. The
     loop's own seconds are not the balance's: one drawn swing takes 2.4 of them where the balance
     takes its true 420 s, so the whole motion is drawn 175 times faster than life, and the clock in
     the headline reads the true time rather than the loop's. */
  const T0 = 1.2, T1 = 4.0, T = 10, RING = 2.4;
  const TIME_X = T_FREE / RING;
  const clock = (tau) => { const s = tau * TIME_X; return s < 90 ? fmt(s, 0) + ' s' : fmt(s / 60, 1) + ' min'; };
  const cy = cycle(() => T, 1.2);
  const ease = (u) => u * u * (3 - 2 * u);
  function state(tau) {
    const u = tau <= T0 ? 0 : tau >= T1 ? 1 : ease((tau - T0) / (T1 - T0));
    const phiRest = phiFor(r.v), phi = PHI_FAR + (phiRest - PHI_FAR) * u;
    const now = pull(M.v, phi), rest = pull(M.v, phiRest);
    const s = Math.max(0, tau - T1), ring = s > 0 ? 0.35 * rest.theta * Math.exp(-s / 1.6) * Math.sin((TAU / RING) * s) : 0;
    const theta = now.theta + ring, rL = radiusL(M.v);
    /* drawn larger than life, but never so large that the small sphere is drawn into the large one */
    const cap = Math.max(0, phi - phiFor(R_S + rL + 0.01));
    const drawn = Math.min(theta * X.v, cap);
    return { tau, u, phi, phiRest, now, rest, theta, rL, drawn, pinned: rest.theta * X.v > Math.max(0, phiRest - phiFor(R_S + rL + 0.01)), ringing: Math.abs(ring) > 0.04 * rest.theta };
  }
  function reset() { cy.reset(); }
  const deg = (a) => fmt(a / RAD, a / RAD < 0.1 ? 3 : 2) + '°';
  const mm = (x) => (x * 1000 < 10 ? fmt(x * 1000, 2) : fmt(x * 1000, 1)) + ' mm';

  /* ---------- the scene ---------- */
  const THREE = window.THREE;
  const hasGL = !!(THREE && typeof WebGLRenderingContext === 'function');   /* the renderer itself throws where no context can be made, and the flat drawing takes over */
  const Y_ROD = 0.45, Y_MIRROR = 0.6, Y_HUB_TOP = 0.68, Y_TOP = 1.5, Y_ARM = 0.2, Y_SCALE = 0.014;
  const LAMP = [1.8, Y_MIRROR, 0];
  const N0 = [1, -0.355, 1];                       /* the mirror faces the lamp and the scale at once, tilted a little downward */
  /* the scale: a strip on the floor along the path the spot really travels as the rod turns, from A0
     to A1 of turn. With M and r at their extremes and the ring-down at its peak the rod is drawn
     turned 17.7 degrees at 300 times life, so the scale reaches 20 degrees and the slider stops at 300. */
  const SCALE = { a0: -1.5 * RAD, a1: 20 * RAD, half: 0.05 };
  /* The view, and the bound on it. Yaw zero is the side the book draws the balance from, which the
     scene is pre-turned by 36 degrees to give; the reader drags from there and the wheel zooms.
     The pitch is held between 8 and 70 degrees above the floor, so the bench is never seen from
     beneath, and the yaw stays within 92 degrees of the book's side, which keeps the reader in
     front of the apparatus where the lamp, the mirror and the scale all show at once. A balance
     standing in a room with a lamp and a scale has a front, so an idle spin would say nothing about
     it and there is no auto-rotate button. */
  const AZ0 = 36 * RAD, TARGET = [0.3, 0.56, 0.3];
  let V3D = null;                                  /* the app's viewer, once it is mounted */
  let S = null;                                    /* everything the scene holds, built once */
  let last = null, frame3 = null;                  /* the state, and what the 2D layer redraws from */

  /* a canvas the size given, drawn by fn, as a repeating texture */
  function canvasTex(w, h, fn, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); return t;
  }
  /* a small deterministic noise, so the textures are the same on every visit */
  function noise(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function woodTex() {
    return canvasTex(512, 512, (g, w, h) => {
      const rnd = noise(7);
      g.fillStyle = '#7d4f28'; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        const k = 0.5 + 0.5 * Math.sin(y * 0.09 + 2 * Math.sin(y * 0.021)) + 0.25 * (rnd() - 0.5);
        g.fillStyle = `rgba(${(60 + 30 * k) | 0}, ${(34 + 18 * k) | 0}, ${(14 + 8 * k) | 0}, ${0.18 + 0.22 * k})`; g.fillRect(0, y, w, 2);
      }
      for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(40,22,8,0.12)'; g.fillRect(0, rnd() * h, w, 1); }
    }, [2, 2]);
  }
  /* the fiber: a few strands wound round each other, as a color map and a normal map made from the same relief */
  function strandRelief(w, h) {
    const rel = new Float32Array(w * h), N = 5;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h;                          /* u round the fiber, v along it */
      const phase = (((u * N - v * 3) % 1) + 1) % 1;       /* N strands, wound at about 45 degrees */
      const bump = Math.sin(phase * Math.PI);
      rel[y * w + x] = bump * bump;
    }
    return rel;
  }
  function fiberMaps() {
    const w = 256, h = 256, rel = strandRelief(w, h), rnd = noise(11);
    const col = canvasTex(w, h, (g) => {
      const img = g.createImageData(w, h);
      for (let i = 0; i < w * h; i++) { const k = 150 + 80 * rel[i] + 12 * (rnd() - 0.5); img.data[i * 4] = k + 10; img.data[i * 4 + 1] = k + 4; img.data[i * 4 + 2] = k - 14; img.data[i * 4 + 3] = 255; }
      g.putImageData(img, 0, 0);
    });
    const nor = canvasTex(w, h, (g) => {
      const img = g.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const l = rel[y * w + ((x + w - 1) % w)], rr = rel[y * w + ((x + 1) % w)], up = rel[((y + h - 1) % h) * w + x], dn = rel[((y + 1) % h) * w + x];
        const nx = (l - rr) * 2.2, ny = (up - dn) * 2.2, nz = 1, len = Math.hypot(nx, ny, nz), i = (y * w + x) * 4;
        img.data[i] = 128 + 127 * (nx / len); img.data[i + 1] = 128 + 127 * (ny / len); img.data[i + 2] = 128 + 127 * (nz / len); img.data[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
    });
    return { col, nor };
  }
  /* the room the polished metal reflects: a grey sky above, a darker floor below and two bright
     windows. These colors are the physical fact of a lit room and not any type's hue. */
  function roomEnv() {
    const t = canvasTex(256, 128, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#e6eaef'); gr.addColorStop(0.5, '#9aa1a9'); gr.addColorStop(1, '#43464c');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffffff'; g.fillRect(30, 18, 46, 32);
      g.fillStyle = '#fff1d6'; g.fillRect(166, 34, 30, 22);
    });
    t.mapping = THREE.EquirectangularReflectionMapping; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  }
  /* a soft round patch of shade under a body, which is how the balance is grounded: the app's
     viewer renders without a shadow map, so nothing here casts a real shadow */
  function blobTex() {
    return canvasTex(128, 128, (g, w, h) => {
      const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    });
  }
  /* a cylinder of unit height standing on the origin, so scale.y is its length and position its foot */
  const stalkGeo = () => new THREE.CylinderGeometry(1, 1, 1, 16).translate(0, 0.5, 0);
  const between = (mesh, a, b, rad) => {
    const dir = new THREE.Vector3().subVectors(b, a), len = dir.length();
    mesh.position.copy(a); mesh.scale.set(rad, len, rad); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  };
  /* the fiber twists: its top stays put and every ring below turns by its share of the angle at the bottom */
  function twist(mesh, angle) {
    const pos = mesh.geometry.attributes.position, base = mesh.userData.base, len = mesh.userData.len;
    for (let i = 0; i < pos.count; i++) {
      const x = base[3 * i], y = base[3 * i + 1], z = base[3 * i + 2], a = angle * ((len / 2 - y) / len), c = Math.cos(a), s = Math.sin(a);
      pos.setXYZ(i, x * c + z * s, y, -x * s + z * c);
    }
    pos.needsUpdate = true; mesh.geometry.computeVertexNormals();
  }
  function fiber(rad, len, segs, mat) {
    const g = new THREE.CylinderGeometry(rad, rad, len, 24, segs);
    const mesh = new THREE.Mesh(g, mat); mesh.userData.base = Float32Array.from(g.attributes.position.array); mesh.userData.len = len;
    return mesh;
  }
  /* where the lamp's beam goes after the mirror when the rod has turned by ang: the point it leaves the mirror, its direction, and where it lands at the height of the scale */
  function reflect(ang) {
    const n = new THREE.Vector3(...N0).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), ang);
    const at = new THREE.Vector3(0, Y_MIRROR, 0).addScaledVector(n, 0.024);
    const i = new THREE.Vector3().subVectors(at, new THREE.Vector3(...LAMP)).normalize();
    const dir = i.clone().addScaledVector(n, -2 * i.dot(n)).normalize();
    const hit = dir.y < -1e-4, t = hit ? (Y_SCALE - at.y) / dir.y : 6;
    return { at, dir, land: at.clone().addScaledVector(dir, t), hit };
  }
  /* the spot's path along the floor: where it lands for a turn ang, how far along the scale that is, and the turn that puts it a distance s along */
  const PATH = hasGL ? (() => {
    const n = 440, ang = [], s = [], pt = [];
    for (let k = 0; k <= n; k++) { const a = SCALE.a0 + ((SCALE.a1 - SCALE.a0) * k) / n; const l = reflect(a).land; ang.push(a); pt.push(l); s.push(k ? s[k - 1] + Math.hypot(l.x - pt[k - 1].x, l.z - pt[k - 1].z) : 0); }
    const interp = (xs, ys, x) => { let k = 1; while (k < n && xs[k] < x) k++; const t = (x - xs[k - 1]) / (xs[k] - xs[k - 1]); return ys[k - 1] + t * (ys[k] - ys[k - 1]); };
    /* the zero mark is where an untwisted rod puts the spot, read between the samples rather than at the
       nearest one, whose offset would outweigh a twist of a few thousandths of a degree */
    const off = interp(ang, s, 0); for (let k = 0; k <= n; k++) s[k] -= off;
    return { along: (a) => interp(ang, s, a), turnFor: (q) => interp(s, ang, q), end: s[n], start: s[0] };
  })() : (() => {
    /* with no renderer there is no scene to trace, so the travel is taken from the geometry alone:
       the scale stands about 1.9 m from the mirror along the beam, and turning the mirror through an
       angle swings the reflected beam through twice it */
    const K = 2 * 1.9;
    return { along: (a) => K * a, turnFor: (q) => q / K, end: K * SCALE.a1, start: K * SCALE.a0 };
  })();
  /* the true distance the spot moves for a twist theta, in meters along the scale */
  const travel = (theta) => PATH.along(theta);
  /* a clean tick spacing near x: 1, 2 or 5 times a power of ten */
  const niceStep = (x) => { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  /* the strip's in-plane normal at a turn ang, pointing away from the axis */
  const pathNormal = (a) => { const l = reflect(a).land, q = Math.hypot(l.x, l.z); return new THREE.Vector3(l.x / q, 0, l.z / q); };
  /* a world point on the 2D layer over the scene, in the canvas's own logical units, and a point of
     the balance's own frame taken there through the turntable */
  const projected = (w) => { const p = w.clone().project(V3D.camera); return [((p.x + 1) / 2) * 1400, ((1 - p.y) / 2) * 620]; };
  const proj = (p) => projected(S.root3.localToWorld(p.clone()));
  const world = (obj, dy = 0) => { const v = new THREE.Vector3(); obj.getWorldPosition(v); v.y += dy; return v; };
  const setCol = (m, c) => { try { m.color.set(c); } catch (e) { /* a palette the renderer cannot read is left as it was */ } };

  function build() {
    V3D = F.view3d(d.stage, {
      h: 620, dist: 4.35, tilt: 20 * RAD, spin: 'off',
      pitch: [8 * RAD, 70 * RAD], yaw: [-92 * RAD, 92 * RAD], zoomMin: 0.7, zoomMax: 2.4,
      onRender: () => { if (last && frame3) paint(last); },
    });
    if (!V3D.scene) { V3D.wrap.remove(); V3D = null; return; }
    /* the 2D layer lies over the scene, so the figure's canvas is moved on top of the viewer */
    d.stage.insertBefore(V3D.wrap, d.c);
    Object.assign(d.c.style, { position: 'absolute', top: '0', left: '0', width: '100%', background: 'transparent', pointerEvents: 'none', zIndex: '1' });
    /* the turntable the orbit drives, the pre-turn that makes yaw zero the book's own side, and the
       offset that brings the middle of the balance onto the axis the orbit turns about */
    const turn = V3D.part(0);
    const pre = new THREE.Group(); pre.rotation.y = -AZ0; turn.add(pre);
    const root3 = new THREE.Group(); root3.position.set(-TARGET[0], -TARGET[1], -TARGET[2]); pre.add(root3);
    /* materials. The wood, the brass, the lead, the lamp's light and the mirror's glass are drawn in
       the colors those things have, which is a physical fact rather than a type's hue; the scale
       is a body and so takes the page's grey, with the ticks and the mirror's back in its ink,
       and both follow a change of theme. */
    const env = roomEnv();
    const phong = (c, o) => new THREE.MeshPhongMaterial(Object.assign({ color: c }, o));
    const wood = phong(0xffffff, { map: woodTex(), shininess: 14, specular: 0x241a10 });
    const brass = phong(F.fact('#c9a45c'), { shininess: 90, specular: 0x8a6a2a, envMap: env, reflectivity: 0.5, combine: THREE.MixOperation });
    const lead = phong(F.fact('#585c66'), { shininess: 44, specular: 0x2c2f36, envMap: env, reflectivity: 0.3, combine: THREE.MixOperation });
    const fm = fiberMaps();
    const silk = phong(0xffffff, { map: fm.col, normalMap: fm.nor, normalScale: new THREE.Vector2(0.9, 0.9), shininess: 60, specular: 0x6a6255 });
    const glass = phong(F.fact('#f6f8fb'), { shininess: 150, specular: 0xffffff, envMap: env, reflectivity: 0.85, combine: THREE.MixOperation });
    const ivory = phong(PAL.soft2, { shininess: 8 });
    const inkm = phong(PAL.ink, { shininess: 6 });
    const light = new THREE.MeshBasicMaterial({ color: F.fact('#f0a828'), transparent: true, opacity: 0.92, depthWrite: false });
    const glow = new THREE.MeshBasicMaterial({ color: F.fact('#f0a828'), transparent: true, opacity: 0.32, depthWrite: false });
    const shade = new THREE.MeshBasicMaterial({ color: PAL.ink, map: blobTex(), transparent: true, opacity: 0.28, depthWrite: false });
    const blob = (host, x, z, rad, y = 0.002) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * rad, 2 * rad), shade); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); host.add(m); return m; };
    /* the frame: a small round stand under the pivot, a post at the left and a beam over the axis that the fiber hangs from */
    blob(root3, 0, 0, 0.46);
    root3.add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.06, 64), wood).translateY(0.03));
    const postH = Y_TOP + 0.1 - 0.06;
    root3.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, postH, 0.08), wood).translateX(-1.08).translateY(postH / 2 + 0.06));
    blob(root3, -1.08, 0, 0.15);
    root3.add(new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.07, 0.08), wood).translateX(-0.5).translateY(Y_TOP + 0.065));
    const clampTop = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 24), brass); clampTop.position.y = Y_TOP + 0.005; root3.add(clampTop);
    root3.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.14, 32), brass).translateY(0.13));
    /* the arm that carries the large spheres, turning on the pivot */
    const arm = new THREE.Group(); root3.add(arm);
    const armBar = new THREE.Mesh(new THREE.BoxGeometry(2 * A + 0.16, 0.035, 0.1), wood); armBar.position.y = Y_ARM; arm.add(armBar);
    V3D.pickable(armBar, 'the arm that carries the large spheres');
    const bigs = [1, -1].map((s) => {
      const stalk = new THREE.Mesh(stalkGeo(), brass); stalk.position.set(s * A, Y_ARM + 0.017, 0); arm.add(stalk);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), lead); ball.position.set(s * A, Y_ROD, 0); arm.add(ball);
      V3D.pickable(ball, 'a lead sphere on the stand, of mass M');
      blob(arm, s * A, 0, 0.16);
      return { stalk, ball };
    });
    /* the rod, its two small spheres, the hanger above it and the mirror on the hanger, all hung from the fiber */
    const rod = new THREE.Group(); root3.add(rod);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 2 * L, 16), brass); bar.rotation.z = Math.PI / 2; bar.position.y = Y_ROD; rod.add(bar);
    V3D.pickable(bar, 'the rod the small spheres hang from');
    const smalls = [1, -1].map((s) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(R_S, 40, 28), lead); b.position.set(s * L, Y_ROD, 0); rod.add(b);
      V3D.pickable(b, 'a suspended lead sphere, of mass m');
      return b;
    });
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, Y_HUB_TOP - Y_ROD, 24), brass); hub.position.y = (Y_HUB_TOP + Y_ROD) / 2; rod.add(hub);
    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.02, 0.004), inkm); notch.position.set(0.011, Y_HUB_TOP - 0.012, 0); rod.add(notch);
    const n0 = new THREE.Vector3(...N0).normalize();
    const mirror = new THREE.Group(); mirror.position.set(0, Y_MIRROR, 0).addScaledVector(n0, 0.02); mirror.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n0); rod.add(mirror);
    const mirrorFace = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 40), [brass, glass, inkm]); mirror.add(mirrorFace);
    V3D.pickable(mirrorFace, 'the mirror on the rod');
    const mirrorRim = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.004, 12, 40), brass); mirrorRim.rotation.x = Math.PI / 2; mirror.add(mirrorRim);
    /* the fiber */
    const fibLen = Y_TOP - Y_HUB_TOP;
    const fib = fiber(0.008, fibLen, 64, silk); fib.position.y = (Y_TOP + Y_HUB_TOP) / 2; fm.col.repeat.set(1, 36); fm.nor.repeat.set(1, 36); root3.add(fib);
    V3D.pickable(fib, 'the fiber the balance hangs from');
    /* the lamp on its block, aimed at the mirror */
    const lampBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 32), brass); lampBody.rotation.z = Math.PI / 2; lampBody.position.set(LAMP[0] + 0.1, LAMP[1], LAMP[2]); root3.add(lampBody);
    V3D.pickable(lampBody, 'the light source');
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.05, 32), new THREE.MeshBasicMaterial({ color: F.fact('#fff1c0'), side: THREE.DoubleSide })); lens.rotation.y = -Math.PI / 2; lens.position.set(LAMP[0] - 0.001, LAMP[1], LAMP[2]); root3.add(lens);
    root3.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, LAMP[1] - 0.055, 0.08), wood).translateX(LAMP[0] + 0.1).translateY((LAMP[1] - 0.055) / 2));
    blob(root3, LAMP[0] + 0.1, LAMP[2], 0.15);
    /* the two beams and the spot they end in */
    const beamIn = new THREE.Mesh(stalkGeo(), light), beamOut = new THREE.Mesh(stalkGeo(), light); root3.add(beamIn, beamOut);
    const spot = new THREE.Mesh(new THREE.CircleGeometry(0.02, 24), light), halo = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), glow);
    spot.rotation.x = halo.rotation.x = -Math.PI / 2; root3.add(spot, halo);
    /* the scale: a strip in the page's grey along the path the spot travels, with ticks
       placed each frame in the true millimeters the readout gives, and a brass pin at the zero mark */
    const at0 = reflect(0).land;
    const shape = new THREE.Shape(), NS = 60, edge = (k, side) => { const a = SCALE.a0 + ((SCALE.a1 - SCALE.a0) * k) / NS; return reflect(a).land.clone().addScaledVector(pathNormal(a), side * SCALE.half); };
    for (let k = 0; k <= NS; k++) { const q = edge(k, 1); if (k) shape.lineTo(q.x, -q.z); else shape.moveTo(q.x, -q.z); }
    for (let k = NS; k >= 0; k--) { const q = edge(k, -1); shape.lineTo(q.x, -q.z); }
    shape.closePath();
    const scaleMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: false }), ivory); scaleMesh.rotation.x = -Math.PI / 2; root3.add(scaleMesh);
    V3D.pickable(scaleMesh, 'the scale the spot is read off');
    const tickMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0025, 0.002, 0.03), inkm, 120), tall = new THREE.InstancedMesh(new THREE.BoxGeometry(0.004, 0.002, 0.06), inkm, 40);
    root3.add(tickMesh, tall);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.05, 12), brass); pin.position.copy(at0).addScaledVector(pathNormal(0), -0.032); pin.position.y = 0.037; root3.add(pin);
    V3D.pickable(pin, 'the zero mark of the scale');
    S = { root3, turn, arm, bigs, rod, smalls, fib, fibLen, mirror, lampBody, beamIn, beamOut, spot, halo, at0, tickMesh, tall, hues: { ivory, inkm, shade },
      /* the colours that are the fact of each material, each with the texture it is drawn through */
      facts: [[wood, '#ffffff'], [brass, '#c9a45c'], [lead, '#585c66'], [silk, '#ffffff'], [glass, '#f6f8fb'], [light, '#f0a828'], [glow, '#f0a828'], [lens.material, '#fff1c0']] };
  }

  /* ---------- the scene each frame ---------- */
  function apply3d(st) {
    const { turn, arm, bigs, rod, fib, beamIn, beamOut, spot, halo, tickMesh, tall, hues } = S;
    setCol(hues.ivory, PAL.soft2); setCol(hues.inkm, PAL.ink); setCol(hues.shade, PAL.ink);
    /* a material's own colour goes through the fact door, and with facts off its texture goes with it */
    S.facts.forEach(([mat, hex]) => {
      setCol(mat, F.fact(hex));
      if (mat.userData.map === undefined) mat.userData.map = mat.map || null;
      const want = F.shown.facts ? mat.userData.map : null;
      if (mat.map !== want) { mat.map = want; mat.needsUpdate = true; }
    });
    arm.rotation.y = st.phi; rod.rotation.y = st.drawn;
    bigs.forEach(({ stalk, ball }) => { ball.scale.setScalar(st.rL); stalk.scale.set(0.016, Y_ROD - st.rL - stalk.position.y + 0.01, 0.016); });
    twist(fib, st.drawn);
    const ref = reflect(st.drawn);
    between(beamIn, new THREE.Vector3(...LAMP), ref.at, 0.006); between(beamOut, ref.at, ref.land, 0.006);
    spot.visible = halo.visible = ref.hit; spot.position.set(ref.land.x, Y_SCALE + 0.002, ref.land.z); halo.position.copy(spot.position);
    /* the ticks, in the true millimeters the readout gives: a fine tick about every twentieth of the
       scale and a tall, numbered one every fifth of those */
    const fine = niceStep((PATH.end / X.v) * 1000 / 20), marks = [];
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    let ti = 0, tj = 0;
    for (let k = Math.ceil((PATH.start * 1000) / (fine * X.v)); k * fine * X.v <= PATH.end * 1000 && ti < 120 && tj < 40; k++) {
      const a = PATH.turnFor((k * fine * X.v) / 1000), big = k % 5 === 0, nrm = pathNormal(a), pos = reflect(a).land.clone().addScaledVector(nrm, big ? 0.02 : 0.035); pos.y = Y_SCALE;
      mtx.compose(pos, q.setFromAxisAngle(up, Math.atan2(nrm.x, nrm.z)), one);
      if (big) { tall.setMatrixAt(tj++, mtx); marks.push({ v: k * fine, p: pos.clone().addScaledVector(nrm, 0.03) }); } else tickMesh.setMatrixAt(ti++, mtx);
    }
    tickMesh.count = ti; tall.count = tj; tickMesh.instanceMatrix.needsUpdate = tall.instanceMatrix.needsUpdate = true;
    /* the 2D layer projects points of the scene, so the matrices are brought up to date before it draws */
    V3D.camera.updateMatrixWorld(); turn.updateMatrixWorld(true);
    frame3 = { ref, marks, fine };
    V3D.invalidate();
  }

  /* ---------- the 2D layer, and the headline it carries ---------- */
  function paint(st) {
    const { ctx } = begin(d.c);
    /* the scene reaches the top of the frame, so the headline gets a band of the page's own color
       under it and stays readable over the woodwork */
    if (S) { ctx.save(); ctx.fillStyle = alpha(PAL.panel, 0.82); ctx.fillRect(0, 0, 1400, 94); ctx.restore(); }
    if (S) over3d(ctx, st); else drawFlat(ctx, st);
    topline(ctx, st.u === 0 ? 'The large spheres stand clear, and the spot rests at the zero mark.'
      : st.u < 1 ? 'After ' + clock(st.tau) + ' the large spheres are swinging in, and the rod turns toward them.'
        : st.ringing ? 'After ' + clock(st.tau) + ' the rod is still swinging about its new rest.'
          : 'The fiber holds a twist of ' + deg(st.rest.theta) + ', and the spot rests ' + mm(travel(st.rest.theta)) + ' from the zero mark.');
  }

  function over3d(ctx, st) {
    const { bigs, smalls, spot, fibLen } = S, { ref, marks, fine } = frame3;
    /* the labels: each beside its thing on a page-color panel, and the two typed quantities in their colors */
    const lab = labeller(ctx, 620);
    lab.block(0, 0, 1400, 96);
    /* the spheres keep the labels off them: each is reserved as the square round its projected disc */
    [...bigs.map((b) => [b.ball, st.rL]), ...smalls.map((b) => [b, R_S])].forEach(([ball, rad]) => {
      const c = projected(world(ball)), t = projected(world(ball, rad)), q = Math.hypot(t[0] - c[0], t[1] - c[1]);
      lab.block(c[0] - q, c[1] - q, c[0] + q, c[1] + q);
    });
    const pBack = projected(world(bigs[0].ball)), pSmallBack = projected(world(smalls[0]));
    /* the distance between the centers of the back pair, and the force that pulls the small sphere across it */
    line(ctx, pSmallBack[0], pSmallBack[1], pBack[0], pBack[1], C('position'), 3, [6, 8]);
    lab.add('r = ' + fmt(r.v, 2) + ' m', (pSmallBack[0] + pBack[0]) / 2, (pSmallBack[1] + pBack[1]) / 2, 0.2, -1, C('position'), 20);
    const fx = pBack[0] - pSmallBack[0], fy = pBack[1] - pSmallBack[1], fl = Math.hypot(fx, fy) || 1;
    const fMax = pull(160, phiFor(0.2)).F, aLen = 34 + 56 * Math.sqrt(st.now.F / fMax);
    arrow(ctx, pSmallBack[0], pSmallBack[1], pSmallBack[0] + (fx / fl) * aLen, pSmallBack[1] + (fy / fl) * aLen, C('force'), 5);
    lab.add('F', pSmallBack[0] + (fx / fl) * aLen, pSmallBack[1] + (fy / fl) * aLen, fy / fl, -Math.abs(fx / fl) - 0.2, C('force'), 24, 16);
    const pZero = proj(new THREE.Vector3(S.at0.x, Y_SCALE, S.at0.z));
    dot(ctx, pZero[0], pZero[1], PAL.muted, false, 7);
    /* the numbers on the tall ticks, in the readout's millimeters */
    marks.forEach(({ v, p }, i) => { const q = proj(p), num = v === 0 ? '0' : fine < 1 ? fmt(v, 1) : fmt(v, 0); text(ctx, num + (i === marks.length - 1 ? ' mm' : ''), q[0], q[1] + 9, PAL.muted, { size: 14, align: 'center', bg: alpha(PAL.panel, 0.7) }); });
    lab.flush();
  }

  /* ---------- the balance from above, when there is no WebGL to draw the scene ---------- */
  function drawFlat(ctx, st) {
    const px = 400, py = 340, armS = 150, armL = armS * (A / L), rs = 12, rl = 14 + 16 * Math.sqrt(M.v / 160);
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(px, py, armL + rl + 30, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    text(ctx, 'the stand, seen from above', px, py + armL + rl + 54, PAL.muted, { size: 15, align: 'center' });
    /* canvas x is the scene's x and canvas y (down) is the scene's z, so a turn about the axis is drawn clockwise */
    const sx = (s) => px + s * armS * Math.cos(st.drawn), sy = (s) => py - s * armS * Math.sin(st.drawn);
    const ax = (s) => px + s * armL * Math.cos(st.phi), ay = (s) => py - s * armL * Math.sin(st.phi);
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2.5; ctx.translate(px, py); ctx.rotate(-st.phi);
    ctx.beginPath(); ctx.rect(-armL - rl, -8, 2 * (armL + rl), 16); ctx.fill(); ctx.stroke(); ctx.restore();
    [1, -1].forEach((s) => sphere(ctx, ax(s), ay(s), rl, PAL.ink));
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.translate(px, py); ctx.rotate(-st.drawn);
    ctx.beginPath(); ctx.rect(-armS, -4, 2 * armS, 8); ctx.fill(); ctx.stroke(); ctx.restore();
    [1, -1].forEach((s) => sphere(ctx, sx(s), sy(s), rs, PAL.ink));
    const lab = labeller(ctx, 620); lab.block(0, 0, 1400, 96); lab.block(0, 582, 760, 620);
    [1, -1].forEach((s) => {
      const dx = ax(s) - sx(s), dy = ay(s) - sy(s), Ld = Math.hypot(dx, dy) || 1;
      arrow(ctx, sx(s), sy(s), sx(s) + (dx / Ld) * 54, sy(s) + (dy / Ld) * 54, C('force'), 4);
    });
    lab.add('F', sx(1) + 30, sy(1) + 20, 0, 1, C('force'), 24, 20);
    line(ctx, sx(1), sy(1), ax(1), ay(1), C('position'), 3, [6, 8]);
    lab.add('r = ' + fmt(r.v, 2) + ' m', (sx(1) + ax(1)) / 2, (sy(1) + ay(1)) / 2, 1, -0.3, C('position'), 20, 24);
    dot(ctx, px, py, PAL.ink, true, 8);
    const lx = 1180, ly = 540, zero = 1000, spotX = zero + 300 * Math.min(1, st.drawn / 0.6);
    line(ctx, lx, ly, px, py, alpha(PAL.ink, 0.3), 2);
    line(ctx, 700, 160, 1340, 160, PAL.muted, 3);
    for (let x = 700; x <= 1340.5; x += 32) line(ctx, x, 160, x, 174, PAL.muted, 2);
    dot(ctx, zero, 160, PAL.muted, false, 9);
    line(ctx, px, py, spotX, 172, alpha(PAL.ink, 0.3), 2); dot(ctx, spotX, 160, PAL.ink, true, 10);
    lab.flush();
    text(ctx, 'This browser cannot draw the balance in three dimensions, so it is drawn from above.', 24, 600, PAL.muted, { size: 15 });
  }

  function draw() {
    const st = state(cy.now());
    last = st;
    if (S) apply3d(st);
    paint(st);
    tex(d.readout, `\\kF = G\\frac{\\km\\kM}{\\kr^2} = \\frac{(${texSci(G_MEASURED, 3)}\\ \\text{N}{\\cdot}\\text{m}^2/\\text{kg}^2)(${fmt(m_S, 2)}\\ \\text{kg})(${fmt(M.v, 0)}\\ \\text{kg})}{(${fmt(r.v, 2)}\\ \\text{m})^2} = ${texSci(st.rest.F, 2)}\\ \\text{N}`);
  }

  if (hasGL) { try { build(); } catch (e) { console.error('sim-cavendish: falling back to the flat drawing', e); S = null; } }
  register(d.fig, { update: (dt) => cy.step(dt, () => 2), draw });
})();

};
