/* Figures for section 9.3 Stability. Boots against the section's text article.
   The three figures of a leaned body are still pictures that answer their
   sliders. The ball on a surface moves, because what a displaced body does
   next is what the three kinds of equilibrium are defined by. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['9.3'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, choice, cycle, register, begin, line, arrow, dot, text, headline, hbracket, axes, fixed, hover, silhouette } = F;
const sim = (id, H) => F.sim(root, id, H);
const RAD = Math.PI / 180;

/* ---------- shared drawing ---------- */

/* A curved arrow about (cx, cy): the sense in which a torque turns a body. */
function turn(ctx, cx, cy, r, from, to, color) {
  const ccw = to < from;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, r, from, to, ccw); ctx.stroke(); ctx.restore();
  const ax = cx + r * Math.cos(to), ay = cy + r * Math.sin(to), tg = to + (ccw ? -Math.PI / 2 : Math.PI / 2);
  arrow(ctx, ax - 20 * Math.cos(tg), ay - 20 * Math.sin(tg), ax, ay, color, 4);
}
/* A label set away from its point, joined to it by a thin leader. */
function lead(ctx, x, y, lx, ly, s, color, align, size = 18) {
  line(ctx, x, y, lx + (align === 'right' ? 6 : -6), ly, alpha(PAL.ink, 0.4), 2);
  text(ctx, s, lx, ly, color, { size, align });
}
/* A force arrow with a strip of the page under it, so it reads where it crosses a body. */
function force(ctx, x1, y1, x2, y2) {
  line(ctx, x1, y1, x2, y2, alpha(PAL.panel, 0.85), 11);
  arrow(ctx, x1, y1, x2, y2, C('force'), 5);
}
/* The center of gravity: an ink dot ringed in the page colour, so it shows on a filled body. */
function cgDot(ctx, x, y) { dot(ctx, x, y, PAL.panel, true, 11); dot(ctx, x, y, PAL.ink, true, 7); }

/* A body leaned clockwise by th about the right-hand edge of its base, the base 2a wide and its
   middle at bx on the ground gy; sc is canvas units per unit of length. W carries a point of the
   body's own frame (x from the middle of the base, y up) onto the canvas, and frame() puts the
   canvas into that frame for drawing. Upright, the whole base is in contact and the pivot is its
   middle; leaned at all, the contact is the edge. rp is how far the weight acts outside the edge. */
function tilt(bx, gy, sc, a, h, thDeg) {
  const th = thDeg * RAD, up = thDeg < 0.05, cs = Math.cos(th), sn = Math.sin(th), ex = bx + a * sc;
  const W = (x, y) => [ex + sc * ((x - a) * cs + y * sn), gy + sc * ((x - a) * sn - y * cs)];
  return { th, up, W, ex, px: up ? bx : ex, rp: up ? -a : h * sn - a * cs, crit: Math.atan2(a, h) / RAD,
    frame(ctx) { ctx.translate(ex, gy); ctx.rotate(th); ctx.translate(-a * sc, 0); } };
}

/* ---------- sprites, drawn here because the layer has none of them ---------- */

/* A stub of pencil standing on its cut end, the left corner of that end at the origin: a painted
   shaft with two facet lines, the bare cone and the graphite. Lengths in millimeters, sc canvas
   units to the millimeter. */
function pencilStub(ctx, w, L, sc, color) {
  const cone = Math.min(0.34 * L, 1.15 * w), sh = L - cone, k = 0.32, u = 1 / sc;
  ctx.save(); ctx.scale(sc, -sc); ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = 3 * u;
  ctx.beginPath(); ctx.rect(0, 0, w, sh); ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(color, 0.24); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.strokeStyle = alpha(color, 0.45); ctx.lineWidth = 2 * u; ctx.beginPath();
  ctx.moveTo(w * 0.3, 0); ctx.lineTo(w * 0.3, sh); ctx.moveTo(w * 0.7, 0); ctx.lineTo(w * 0.7, sh); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, sh); ctx.lineTo(w / 2, L); ctx.lineTo(w, sh); ctx.closePath(); ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(color, 0.07); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w / 2 - (w / 2) * k, L - cone * k); ctx.lineTo(w / 2, L); ctx.lineTo(w / 2 + (w / 2) * k, L - cone * k); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.stroke();
  ctx.restore();
}
/* A limb as an outlined, tinted band through its joints, in the body's own units. */
function band(ctx, pts, w, color, u) {
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  path(); ctx.strokeStyle = color; ctx.lineWidth = w + 5 * u; ctx.stroke();
  path(); ctx.strokeStyle = PAL.panel; ctx.lineWidth = w; ctx.stroke();
  path(); ctx.strokeStyle = alpha(color, 0.22); ctx.stroke();
}
/* A 170 cm adult seen from the front, the middle of the base on the ground at the origin, every
   length in centimeters, y up, scaled by sc here. The base of support runs from the outside of one
   shoe to the outside of the other, d apart. The hips sit just under the center of gravity, h up,
   or as high as the legs reach, and the knees bend outward as the hips come down, as the book's
   (b) does. out sets the arms: hands on the hips as the book's (a), or held out as its (b). */
function person(ctx, d, h, sc, color, out) {
  const u = 1 / sc, LEG = 42, SHOE = 9, ANK = 8, HX = 8, fx = Math.max(0.5, d / 2 - SHOE / 2);
  const hy = Math.min(h * 0.93, ANK + Math.sqrt(Math.max(1, (2 * LEG - 0.6) ** 2 - (fx - HX) ** 2))), sh = hy + 50;
  ctx.save(); ctx.scale(sc, -sc);
  for (const s of [-1, 1]) {
    const vx = fx - HX, vy = ANK - hy, L = Math.hypot(vx, vy), k = Math.sqrt(Math.max(0, LEG * LEG - (L / 2) ** 2));
    band(ctx, [[s * HX, hy], [s * (HX + vx / 2 - (vy / L) * k), hy + vy / 2 + (vx / L) * k], [s * fx, ANK]], 11, color, u);
  }
  ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = 2.5 * u;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(s * fx - SHOE / 2, 0, SHOE, 6.5, 2.5); ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(color, 0.6); ctx.fill(); ctx.stroke(); }
  band(ctx, [[0, sh - 2], [0, sh + 8]], 7, color, u);
  ctx.strokeStyle = color; ctx.lineWidth = 2.5 * u; ctx.beginPath();
  ctx.moveTo(-19, sh); ctx.lineTo(19, sh); ctx.lineTo(14.5, hy + 16); ctx.lineTo(16.5, hy - 3); ctx.lineTo(-16.5, hy - 3); ctx.lineTo(-14.5, hy + 16); ctx.closePath();
  ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(color, 0.22); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, sh + 17.5, 10, 0, Math.PI * 2); ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(color, 0.22); ctx.fill(); ctx.stroke();
  for (const s of [-1, 1]) band(ctx, out ? [[s * 18, sh - 4], [s * 33, sh - 21], [s * 49, sh - 11]] : [[s * 18, sh - 4], [s * 31, sh - 27], [s * 16, hy + 6]], 7, color, u);
  ctx.restore();
}
/* A chicken seen from the front, as the book draws it, the middle of its base on the ground at the
   origin and every length in centimeters, y up, scaled by sc here. The tail rises behind a broad
   round body; the two hip joints sit high in the body and the center of gravity, h up, lies below
   them; a leg runs from each hip down inside the body (drawn faint there) and out of its underside
   to a foot whose outer toe ends a from the middle, so the base of support is 2a. A candidate for
   figlib as F.chicken: the library has no bird. */
const HEN = { hipX: 7, hipUp: 3, half: 12.5 };
function chicken(ctx, h, a, sc, color) {
  const c = color, u = 1 / sc, ax = a - 4, hy = h + HEN.hipUp;
  const fill = (t) => { ctx.fillStyle = PAL.panel; ctx.fill(); ctx.fillStyle = alpha(c, t); ctx.fill(); ctx.stroke(); };
  ctx.save(); ctx.scale(sc, -sc); ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = 3 * u;
  ctx.beginPath(); ctx.moveTo(-7, h + 7); ctx.quadraticCurveTo(-7.6, h + 13, -3.6, h + 14); ctx.quadraticCurveTo(-2, h + 16, 0, h + 15.2);        /* the tail */
  ctx.quadraticCurveTo(2, h + 16, 3.6, h + 14); ctx.quadraticCurveTo(7.6, h + 13, 7, h + 7); ctx.closePath(); fill(0.12);
  ctx.beginPath(); ctx.moveTo(0, h + 11.5); ctx.bezierCurveTo(7, h + 11.5, HEN.half, h + 7, HEN.half, h + 1); ctx.bezierCurveTo(HEN.half, h - 6, 6, h - 9.5, 0, h - 9.5);   /* the body */
  ctx.bezierCurveTo(-6, h - 9.5, -HEN.half, h - 6, -HEN.half, h + 1); ctx.bezierCurveTo(-HEN.half, h + 7, -7, h + 11.5, 0, h + 11.5); ctx.closePath(); fill(0.2);
  ctx.save(); ctx.strokeStyle = alpha(c, 0.5); ctx.lineWidth = 2.5 * u; ctx.beginPath();                                    /* the folded wings */
  for (const s of [-1, 1]) { ctx.moveTo(s * 11.2, h + 5); ctx.quadraticCurveTo(s * 8.6, h, s * 10.2, h - 5); }
  ctx.stroke();
  ctx.strokeStyle = alpha(c, 0.3); ctx.lineWidth = 1.9; ctx.lineCap = 'butt'; ctx.beginPath();                               /* each leg inside the body, hip to underside */
  for (const s of [-1, 1]) { ctx.moveTo(s * HEN.hipX, hy); ctx.lineTo(s * (HEN.hipX + (ax - HEN.hipX) * (HEN.hipUp + 8) / (hy - 1)), h - 8); }
  ctx.stroke(); ctx.restore();
  ctx.lineWidth = 1.1; ctx.beginPath();                                                                                     /* the legs below the body, and the toes */
  for (const s of [-1, 1]) {
    ctx.moveTo(s * (HEN.hipX + (ax - HEN.hipX) * (HEN.hipUp + 7.4) / (hy - 1)), h - 7.4); ctx.lineTo(s * ax, 1);
    ctx.moveTo(s * ax, 1); ctx.lineTo(s * (a - 0.4), 0.4); ctx.moveTo(s * ax, 1); ctx.lineTo(s * (ax - 3.8), 0.4);
  }
  ctx.stroke(); ctx.lineWidth = 0.8; ctx.beginPath();
  for (const s of [-1, 1]) { ctx.moveTo(s * ax, 1); ctx.lineTo(s * (ax + 0.3), 0.4); }
  ctx.stroke();
  const ex = 4.4, ey = h - 4.4;                                                                                               /* the head, low in front */
  ctx.fillStyle = c; ctx.beginPath();                                                                                       /* the comb behind it, then the wattle */
  for (const [qx, qy] of [[0.4, 3.9], [2.5, 3.1], [3.9, 1.3]]) { ctx.moveTo(ex + qx + 1.5, ey + qy); ctx.arc(ex + qx, ey + qy, 1.5, 0, Math.PI * 2); }
  ctx.moveTo(ex + 0.6, ey - 3); ctx.quadraticCurveTo(ex - 1.3, ey - 5, ex + 0.2, ey - 6.3); ctx.quadraticCurveTo(ex + 2, ey - 5.2, ex + 0.6, ey - 3); ctx.fill();
  ctx.lineWidth = 3 * u; ctx.beginPath(); ctx.arc(ex, ey, 3.5, 0, Math.PI * 2); fill(0.08);
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(ex + 1.2, ey - 0.4); ctx.lineTo(ex + 4.9, ey - 2); ctx.lineTo(ex + 1, ey - 2.9); ctx.closePath(); ctx.fill();   /* the beak */
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(ex + 0.2, ey + 1, 0.5, 0, Math.PI * 2); ctx.fill();                               /* the eye */
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * HEN.hipX, hy, 0.75, 0, Math.PI * 2); ctx.fill(); }                 /* the hip joints */
  ctx.restore();
}

/* =====================================================================
   FIGURE 9.10 + 9.11 + 9.12: a stub of pencil standing on its flat end,
   upright, leaned a little and leaned too far, in the proportions the book
   draws (center of gravity 0.4 of the way up, the flat end a third as wide
   as the pencil is long). It leans counterclockwise about its left edge, as
   the book leans it, so a torque that brings it back is clockwise and
   negative. Still: the three drawings differ by a displacement, not a time.
===================================================================== */
(function () {
  const d = sim('sim-eraser', 640);
  const LEN = 60, HC = 24, WT = 0.050, SC = 6, GY = 480, BX = 480, FL = 70;   /* mm; a 0.050 N stub; both force arrows FL long */
  const TH = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 45, step: 0.5, value: 8, unit: '°', dec: 1, aria: 'the lean of the pencil',
    specials: [{ at: () => Math.atan2(WD.v / 2, HC) / RAD, label: 'critical lean' }] });
  const WD = ctl(d.controls, { label: '\\text{width}', cls: 'position', min: 2, max: 30, step: 1, value: 20, unit: 'mm', dec: 0, aria: 'width of the flat end' });
  TH.refresh();
  const box = { l: 850, r: 1340, t: 150, b: 470 };
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const a = WD.v / 2, th = TH.v * RAD, up = TH.v < 0.05, cs = Math.cos(th), sn = Math.sin(th);
    const ex = BX - a * SC, px = up ? BX : ex, rp = up ? 0 : HC * sn - a * cs, topple = rp > 0, crit = Math.atan2(a, HC) / RAD;
    const cgx = ex + SC * (a * cs - HC * sn), cgy = GY - SC * (a * sn + HC * cs), cf = C('force'), cp = C('position'), ct = C('torque');
    fixed(ctx, 80, GY, 640, 28);
    ctx.save(); ctx.translate(ex, GY); ctx.rotate(-th); pencilStub(ctx, WD.v, LEN, SC, F.ref('pencil')); ctx.restore();
    line(ctx, cgx, cgy, cgx, up ? GY : GY + 96, alpha(PAL.ink, 0.4), 2, [4, 8]);
    const out = topple ? -1 : 1;                           /* the side of the pivot the weight acts on */
    force(ctx, cgx, cgy, cgx, cgy + FL); text(ctx, 'w', cgx + out * 14, cgy + FL - 20, cf, { weight: 600, size: 24, align: out > 0 ? 'left' : 'right' });
    force(ctx, px, GY, px, GY - FL); text(ctx, 'N', px - out * 14, GY - FL + 16, cf, { weight: 600, size: 24, align: out > 0 ? 'right' : 'left' });
    cgDot(ctx, cgx, cgy); text(ctx, 'cg', cgx + out * 16, cgy - 14, PAL.ink, { size: 18, align: out > 0 ? 'left' : 'right' });
    dot(ctx, px, GY, PAL.ink, true, 7);
    text(ctx, 'pivot', px - out * 8, GY + 50, PAL.muted, { size: 18, align: up ? 'center' : out > 0 ? 'right' : 'left' });
    if (Math.abs(rp) * SC > 3) hbracket(ctx, Math.min(px, cgx), Math.max(px, cgx), GY + 96, cp, 'r_{⊥} = ' + fmt(Math.abs(rp), 1) + ' mm', { side: 'below' });
    if (!up) {
      const mid = -38 * RAD, half = 17 * RAD, R = 200;
      turn(ctx, px, GY, R, topple ? mid + half : mid - half, topple ? mid - half : mid + half, ct);
      text(ctx, 'τ', px + (R + 30) * Math.cos(mid), GY + (R + 30) * Math.sin(mid), ct, { weight: 600, size: 26, align: 'center' });
    }
    /* the sliders reach 0.050 × (24 sin 45° − 1 cos 45°) = 0.81 mN·m one way and 0.050 × 15 = 0.75 mN·m
       the other, so the torque axis is fixed at −1 to 1 mN·m and never rescales */
    const f = (t) => WT * (HC * Math.sin(t * RAD) - a * Math.cos(t * RAD));
    const ax = axes(ctx, box, [0, 45], [-1, 1], { xl: 'lean θ (°)', xc: C('angle'), yl: 'τ (mN·m)', yc: ct, nx: 9, ny: 4, fy: (v) => fmt(v, 1) });
    F.plot(ctx, ax, f, ct, { w: 5 });
    const xc = ax.X(crit);
    line(ctx, xc, box.t, xc, box.b, PAL.muted, 2, [10, 10]);
    dot(ctx, xc, ax.Y(0), ct, false, 9);
    text(ctx, fmt(crit, 1) + '°', xc + (box.r - xc > 70 ? 9 : -9), box.b - 18, PAL.muted, { size: 17, align: box.r - xc > 70 ? 'left' : 'right' });
    if (xc - box.l > 120) text(ctx, 'turns back', (box.l + xc) / 2, box.t + 22, PAL.muted, { size: 17, align: 'center' });
    if (box.r - xc > 120) text(ctx, 'tips over', (box.r + xc) / 2, box.t + 22, PAL.muted, { size: 17, align: 'center' });
    dot(ctx, ax.X(0), ax.Y(f(0)), ct, false, 6);          /* exactly upright the whole base carries the weight and the torque is zero */
    const tau = up ? 0 : f(TH.v);
    dot(ctx, ax.X(TH.v), ax.Y(tau), ct, true, 9);
    headline(ctx, up ? 'Upright, the weight and the normal force lie along one line, so the torque about any pivot is zero.'
      : topple ? 'Leaned ' + fmt(TH.v, 1) + '°, the weight acts ' + fmt(rp, 1) + ' mm outside the edge, so its torque tips the pencil over.'
        : 'Leaned ' + fmt(TH.v, 1) + '°, the weight still acts ' + fmt(-rp, 1) + ' mm inside the edge, so its torque turns the pencil back upright.');
    const sg = rp < -0.05 ? '-' : '';     /* counterclockwise is positive (9.2), so a turn back upright is negative here and on the graph */
    tex(d.readout, `\\ktau = ${sg}\\krperp\\kwgt = ${sg}(${fmt(Math.abs(rp), 1)}\\ \\text{mm})(${fmt(WT, 3)}\\ \\text{N}) = ${sg}${fmt(Math.abs(tau), 2)}\\ \\text{mN·m}`
      + ` \\\\ \\text{tips past } \\tan^{-1}\\frac{\\text{half the width}}{\\text{height of the cg}} = \\tan^{-1}\\frac{${fmt(a, 1)}\\ \\text{mm}}{${fmt(HC, 0)}\\ \\text{mm}} = ${fmt(crit, 1)}^\\circ`);
    hits = [{ x: cgx, y: cgy - 60, r: 70, name: 'the pencil' }, { x: px, y: GY, r: 16, name: 'the pivot' }, { x: 400, y: GY + 14, r: 20, name: 'the table' },
      { x: xc, y: ax.Y(0), r: 16, name: 'the critical lean, where the torque changes sign' }];
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: a ball let go on a bowl, a flat surface or a hill. The three kinds
   of equilibrium are defined by what a displaced body does next, so the
   ball is released from rest and slides without friction: in the bowl it
   comes back, on the flat it stays, on the hill it runs away. The graph
   below lays the three displacements over one another from the same start.
   Moving: the motion is the idea here, not an illustration of it.
===================================================================== */
(function () {
  const d = sim('sim-marble', 750);
  const R = 100, G = 980, TMAX = 3, HALF = 50, DT = 0.004;     /* cm and cm/s²: the surface is y = ±x²/2R with R = 1.0 m, drawn 50 cm either side */
  const SC = 10, CX = 700, CY = 262, RB = 24, WT = 1.96, FSC = 160, DY = 442;   /* a 0.200 kg ball; 160 units of arrow per newton */
  const SGN = { bowl: 1, flat: 0, hill: -1 };
  const reset = () => cy.reset();
  const SURF = choice(d.controls, { label: '\\text{surface}', options: [{ value: 'bowl', label: 'a bowl' }, { value: 'flat', label: 'flat' }, { value: 'hill', label: 'a hill' }], value: 'bowl', aria: 'shape of the surface', onInput: reset });
  const X0 = ctl(d.controls, { label: 'x_0', cls: 'position', min: -40, max: 40, step: 1, value: 20, unit: 'cm', dec: 0, onInput: reset, aria: 'where the ball is let go' });
  /* The motion of a body sliding without friction on y(x), from rest at x0, by Runge-Kutta:
     (1 + y′²) x″ + y′ y″ x′² + g y′ = 0. It stops where the ball leaves the surface drawn. */
  const cache = new Map();
  function motion(s, x0) {
    const key = s + ':' + x0; if (cache.has(key)) return cache.get(key);
    const n = Math.round(TMAX / DT), xs = new Float32Array(n + 1).fill(NaN); let x = x0, v = 0, tEnd = TMAX; xs[0] = x0;
    const acc = (q, w) => { const yp = (s * q) / R, ypp = s / R; return -(G * yp + yp * ypp * w * w) / (1 + yp * yp); };
    for (let i = 1; i <= n; i++) {
      const k1x = v, k1v = acc(x, v), k2x = v + k1v * DT / 2, k2v = acc(x + k1x * DT / 2, k2x), k3x = v + k2v * DT / 2, k3v = acc(x + k2x * DT / 2, k3x), k4x = v + k3v * DT, k4v = acc(x + k3x * DT, k4x);
      x += (DT / 6) * (k1x + 2 * k2x + 2 * k3x + k4x); v += (DT / 6) * (k1v + 2 * k2v + 2 * k3v + k4v); xs[i] = x;
      if (Math.abs(x) >= HALF) { tEnd = i * DT; break; }
    }
    const m = { tEnd, at: (t) => { if (!(t <= tEnd)) return NaN; const q = t / DT, i = Math.min(n - 1, Math.floor(q)), b = xs[i + 1]; return Number.isNaN(b) ? xs[i] : xs[i] + (b - xs[i]) * (q - i); } };
    if (cache.size > 400) cache.clear();
    cache.set(key, m); return m;
  }
  const now = () => motion(SGN[SURF.value], X0.v);
  const cy = cycle(() => now().tEnd, 1.2);
  const px = (x) => CX + x * SC, yOf = (s, x) => (s * x * x) / (2 * R), py = (y) => CY - y * SC;
  const box = { l: 170, r: 1240, t: 530, b: 680 };
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const kind = SURF.value, s = SGN[kind], m = now(), t = Math.min(cy.now(), m.tEnd), x = m.at(t);
    const phi = Math.atan((s * x) / R), along = -WT * Math.sin(phi), cf = C('force'), cp = C('position'), ca = C('angle');
    ctx.save(); ctx.beginPath(); ctx.moveTo(px(-HALF), CY + 140);                                    /* the ground under the surface */
    for (let q = -HALF; q <= HALF; q += 1) ctx.lineTo(px(q), py(yOf(s, q)));
    ctx.lineTo(px(HALF), CY + 140); ctx.closePath(); ctx.fillStyle = PAL.soft; ctx.fill(); ctx.restore();
    F.curve(ctx, (q) => yOf(s, q), -HALF, HALF, px, py, PAL.ink, 4, 120);
    const tx = px(x), ty = py(yOf(s, x)), bx = tx - RB * Math.sin(phi), by = ty - RB * Math.cos(phi), cb = F.ref('ball');
    /* the angle the readout takes the sine of: the slope under the ball, marked on the uphill side, away from the force */
    if (Math.abs(phi) > 0.02) {
      const u = Math.sign(s * x), ab = Math.abs(phi);
      line(ctx, tx, ty, tx + u * 96, ty, alpha(PAL.ink, 0.45), 2.5, [6, 8]);
      ctx.save(); ctx.strokeStyle = ca; ctx.lineWidth = 2.5; ctx.beginPath();
      if (u > 0) ctx.arc(tx, ty, 62, 0, -ab, true); else ctx.arc(tx, ty, 62, Math.PI, Math.PI + ab, false);
      ctx.stroke(); ctx.restore();
      text(ctx, 'θ = ' + fmt(ab / RAD, 1) + '°', tx + u * 30, ty + 22, ca, { size: 19, weight: 600, align: u > 0 ? 'left' : 'right' });
    }
    /* the displacement, measured along the level from the place where the ball would rest */
    line(ctx, px(0), DY - 12, px(0), DY + 12, PAL.muted, 3);
    text(ctx, 'equilibrium', px(0), DY - 25, PAL.muted, { size: 17, align: 'center' });
    if (Math.abs(x) * SC > 24) {
      line(ctx, tx, ty, tx, DY, alpha(PAL.ink, 0.4), 2, [4, 8]);
      arrow(ctx, px(0), DY, tx, DY, cp, 4);
    }
    text(ctx, 'x = ' + fmt(x, 0).replace('-', '−') + ' cm', px(x / 2), DY + 28, cp, { size: 20, weight: 600, align: 'center' });
    const sx = px(X0.v), sph = Math.atan((s * X0.v) / R), sbx = sx - RB * Math.sin(sph), sby = py(yOf(s, X0.v)) - RB * Math.cos(sph);
    if (Math.hypot(sbx - bx, sby - by) > RB) { ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.4); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.arc(sbx, sby, RB, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = cb; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(bx, by, RB, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = alpha(cb, 0.25); ctx.fill(); ctx.stroke(); ctx.restore();
    const len = Math.abs(along) * FSC, dir = along > 0 ? 1 : -1;
    if (len > 12) {
      arrow(ctx, bx, by, bx + dir * len * Math.cos(phi), by - dir * len * Math.sin(phi), cf, 5);
      text(ctx, 'F_{∥}', bx + dir * (len + 12) * Math.cos(phi), by - dir * (len + 12) * Math.sin(phi) - 4, cf, { weight: 600, size: 22, align: dir > 0 ? 'left' : 'right' });
    }
    dot(ctx, bx, by, cb, true, 5);
    /* the displacement against time for the three surfaces from this one start; the range is the
       surface drawn, ±50 cm, and the three seconds the bowl takes for a swing and a half */
    const ax = axes(ctx, box, [0, TMAX], [-HALF, HALF], { xl: 'time (s)', xc: C('time'), yl: 'x (cm)', yc: cp, nx: 6, ny: 4, fy: (v) => fmt(v, 0).replace('-', '−') });
    const dash = { bowl: undefined, flat: [12, 8], hill: [3, 7] }, entries = [];
    for (const k of ['flat', 'hill', 'bowl']) {
      const mk = motion(SGN[k], X0.v), on = k === kind, col = on ? cp : alpha(PAL.ink, 0.45);
      if (!on) F.plot(ctx, ax, mk.at, col, { w: 3, dash: dash[k], x: [0, mk.tEnd] });
    }
    F.plot(ctx, ax, m.at, cp, { w: 5, dash: dash[kind], x: [0, m.tEnd] });
    for (const k of ['bowl', 'flat', 'hill']) entries.push({ s: { bowl: 'a bowl', flat: 'flat', hill: 'a hill' }[k], color: k === kind ? cp : alpha(PAL.ink, 0.45), w: k === kind ? 5 : 3, dash: dash[k] });
    F.legend(ctx, ax, entries, { corner: 'above' });
    line(ctx, ax.X(t), box.t, ax.X(t), box.b, alpha(PAL.ink, 0.4), 2, [4, 8]);
    dot(ctx, ax.X(t), ax.Y(Math.max(-HALF, Math.min(HALF, x))), cp, true, 9);
    const still = X0.v === 0;
    headline(ctx, kind === 'bowl' ? (still ? 'At the bottom of the bowl no force acts along the surface. Displaced, the ball would be pushed back, so the equilibrium is stable.'
        : 'In a bowl the force along the surface points back toward the bottom wherever the ball is, so the equilibrium is stable.')
      : kind === 'flat' ? 'On a flat surface no force acts along it wherever the ball is put, so the ball stays there and the equilibrium is neutral.'
        : still ? 'Exactly on the crest no force acts along the surface, but the least displacement would be pushed further, so the equilibrium is unstable.'
          : 'On a hill the force along the surface points away from the crest wherever the ball is, so the equilibrium is unstable.');
    tex(d.readout, `\\kF_{\\parallel} = \\kwgt\\sin\\ktheta = (${fmt(WT, 2)}\\ \\text{N})\\sin ${fmt(Math.abs(phi) / RAD, 1)}^\\circ = ${fmt(Math.abs(along), 2)}\\ \\text{N}`);
    hits = [{ x: bx, y: by, r: RB + 4, name: 'the ball' }, { x: sbx, y: sby, r: RB, name: 'where the ball was let go' }, { x: px(0), y: py(0), r: 18, name: 'the place where the ball can rest' }];
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => 0.5), draw });      /* shown at half speed: three seconds of motion in six */
})();

/* =====================================================================
   FIGURE 9.16: the book's two people side by side, (a) standing straight
   with the feet close and (b) with the feet apart and the knees bent, both
   leaned sideways by the same angle about the outside of one foot. A body
   comes back while its weight still acts inside its base of support, and
   the reader sets the stance of (b). Still.
===================================================================== */
(function () {
  const d = sim('sim-stance', 640);
  const A = { d: 30, h: 100 };                                    /* (a): feet 30 cm apart outside to outside, center of gravity 100 cm up */
  const TH = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 30, step: 0.5, value: 12, unit: '°', dec: 1, aria: 'the lean of both people',
    specials: [{ at: Math.atan2(A.d / 2, A.h) / RAD, label: '(a) tips' }, { at: () => Math.atan2(D.v / 2, HG.v) / RAD, label: '(b) tips' }] });
  const D = ctl(d.controls, { label: 'd', cls: 'position', min: 10, max: 90, step: 1, value: 60, unit: 'cm', dec: 0, aria: 'distance between the feet of person b' });
  const HG = ctl(d.controls, { label: 'h', cls: 'position', min: 60, max: 105, step: 1, value: 85, unit: 'cm', dec: 0, aria: 'height of the center of gravity of person b' });
  TH.refresh();
  const SC = 2, GY = 470, FL = 96;
  let hits = [];
  function one(ctx, bx, dd, h, name, out, sub) {
    const a = dd / 2, g = tilt(bx, GY, SC, a, h, TH.v), topple = g.rp > 0, cf = C('force'), ct = C('torque'), cp = C('position');
    ctx.save(); g.frame(ctx); person(ctx, dd, h, SC, F.ref('person'), out); ctx.restore();
    const [cgx, cgy] = g.W(0, h);
    line(ctx, cgx, cgy, cgx, GY + 52, alpha(PAL.ink, 0.45), 2, [4, 8]);
    force(ctx, cgx, cgy, cgx, cgy + FL);
    text(ctx, 'w', cgx - 14, cgy + FL - 16, cf, { weight: 600, size: 24, align: 'right', bg: alpha(PAL.panel, 0.85) });
    if (g.up) for (const sg of [-1, 1]) { force(ctx, bx + sg * a * SC, GY, bx + sg * a * SC, GY - FL / 2); text(ctx, 'N/2', bx + sg * (a * SC + 12), GY - 24, cf, { weight: 600, size: 22, align: sg > 0 ? 'left' : 'right' }); }
    else { force(ctx, g.px, GY, g.px, GY - FL); text(ctx, 'N', g.px + 14, GY - FL + 14, cf, { weight: 600, size: 24, bg: alpha(PAL.panel, 0.85) }); dot(ctx, g.px, GY, PAL.ink, true, 7); }
    cgDot(ctx, cgx, cgy);
    text(ctx, 'cg', cgx + 14, cgy - 14, PAL.ink, { size: 18, bg: alpha(PAL.panel, 0.85) });
    hbracket(ctx, bx - a * SC, bx + a * SC, GY + 52, cp);
    dot(ctx, cgx, GY + 52, cf, true, 6);                  /* where the weight's line meets the ground, set on the base's own bracket */
    text(ctx, 'base of support', bx, GY + 80, cp, { size: 19, align: 'center' });
    if (!g.up) {
      const mid = -22 * RAD, half = 14 * RAD, R = 170;
      turn(ctx, g.px, GY, R, topple ? mid - half : mid + half, topple ? mid + half : mid - half, ct);
      text(ctx, topple ? 'τ tips it over' : 'τ brings it back', g.px + (R + 18) * Math.cos(mid), GY + (R + 18) * Math.sin(mid), ct, { weight: 600, size: 20 });
    }
    text(ctx, name + ' ' + sub, bx, GY + 116, PAL.ink, { size: 19, align: 'center' });
    F.rich(ctx, ['tips past ', [fmt(g.crit, 1) + '°', C('angle')]], bx, GY + 146, { size: 20, align: 'center' });
    hits.push({ x: g.W(0, h * 0.8)[0], y: g.W(0, h * 0.8)[1], r: 90, name: 'person ' + name }, { x: cgx, y: GY + 52, r: 12, name: 'where the weight’s line meets the ground' });
    return g;
  }
  function draw() {
    const { ctx } = begin(d.c);
    hits = [];
    fixed(ctx, 60, GY, 1280, 26);
    const ga = one(ctx, 290, A.d, A.h, '(a)', false, 'feet ' + A.d + ' cm apart, cg ' + A.h + ' cm up');
    const gb = one(ctx, 900, D.v, HG.v, '(b)', true, 'feet ' + fmt(D.v, 0) + ' cm apart, cg ' + fmt(HG.v, 0) + ' cm up');
    const oa = ga.rp > 0, ob = gb.rp > 0, lean = 'Leaned ' + fmt(TH.v, 1) + '°, ';
    headline(ctx, ga.up ? 'Standing straight, each has the weight over the middle of the base of support and half the normal force on each foot.'
      : oa && ob ? lean + 'both have the weight outside the base of support, and both go over.'
        : !oa && !ob ? lean + 'both still have the weight inside the base of support, and both come back.'
          : lean + 'the weight of ' + (oa ? '(a)' : '(b)') + ' acts outside its base of support and it goes over, while ' + (oa ? '(b)' : '(a)') + ' still comes back.');
    const row = (n, a, h, c) => `\\text{${n} tips past } \\tan^{-1}\\frac{d/2}{h} = \\tan^{-1}\\frac{${fmt(a, 1)}\\ \\text{cm}}{${fmt(h, 0)}\\ \\text{cm}} = ${fmt(c, 1)}^\\circ`;
    tex(d.readout, row('(a)', A.d / 2, A.h, ga.crit) + ' \\\\ ' + row('(b)', D.v / 2, HG.v, gb.crit));
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 9.17: the chicken seen from the front, its center of gravity
   below the hip joints and between two broad feet. Leaned about the outer
   toe of one foot it keeps its weight inside the base far longer than a
   person does. The map beside it plots the lean that tips a body against
   its height-to-base ratio, with the two people of Figure 9.16 on the
   curve. Still: a lean is a displacement, not a time.
===================================================================== */
(function () {
  const d = sim('sim-chicken', 680);
  const TH = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 50, step: 0.5, value: 15, unit: '°', dec: 1, aria: 'the lean of the chicken',
    specials: [{ at: () => Math.atan2(D.v / 2, HG.v) / RAD, label: 'critical lean' }] });
  const HG = ctl(d.controls, { label: 'h', cls: 'position', min: 12, max: 26, step: 1, value: 18, unit: 'cm', dec: 0, aria: 'height of the center of gravity' });
  const D = ctl(d.controls, { label: 'd', cls: 'position', min: 8, max: 28, step: 1, value: 20, unit: 'cm', dec: 0, aria: 'width of the base of support' });
  TH.refresh();
  const SC = 9, GY = 500, BX = 300, FL = 78;
  const PEOPLE = [{ r: 100 / 30, name: 'person (a)' }, { r: 85 / 60, name: 'person (b)' }];   /* the two stances Figure 9.16 opens on */
  const critOf = (r) => Math.atan2(0.5, r) / RAD, CA = critOf(PEOPLE[0].r);
  const box = { l: 880, r: 1340, t: 160, b: 490 };
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const a = D.v / 2, h = HG.v, g = tilt(BX, GY, SC, a, h, TH.v), topple = g.rp > 0, cf = C('force'), ct = C('torque'), cp = C('position'), ca = C('angle'), cc = F.ref('chicken');
    fixed(ctx, 60, GY, 680, 26);
    ctx.save(); g.frame(ctx); chicken(ctx, h, a, SC, cc); ctx.restore();
    const [cgx, cgy] = g.W(0, h), [hx, hy] = g.W(-HEN.hipX, h + HEN.hipUp), [lx] = g.W(-HEN.half, h);
    line(ctx, cgx, cgy, cgx, GY + 52, alpha(PAL.ink, 0.45), 2, [4, 8]);
    force(ctx, cgx, cgy, cgx, cgy + FL);
    text(ctx, 'w', cgx + 14, cgy + FL - 14, cf, { weight: 600, size: 24, bg: alpha(PAL.panel, 0.85) });
    if (g.up) for (const sg of [-1, 1]) { force(ctx, BX + sg * a * SC, GY, BX + sg * a * SC, GY - FL / 2); text(ctx, 'N/2', BX + sg * (a * SC + 12), GY - 22, cf, { weight: 600, size: 22, align: sg > 0 ? 'left' : 'right' }); }
    else { force(ctx, g.px, GY, g.px, GY - FL); text(ctx, 'N', g.px + 12, GY - FL + 14, cf, { weight: 600, size: 24, bg: alpha(PAL.panel, 0.85) }); dot(ctx, g.px, GY, PAL.ink, true, 7); }
    cgDot(ctx, cgx, cgy);
    const tx = Math.min(lx, hx, cgx - 60) - 34;
    lead(ctx, hx - 8, hy, tx, hy - 22, 'hip joint', PAL.muted, 'right');
    text(ctx, 'cg', cgx - 14, cgy - 14, PAL.ink, { size: 18, align: 'right', bg: alpha(PAL.panel, 0.85) });
    hbracket(ctx, BX - a * SC, BX + a * SC, GY + 52, cp);
    dot(ctx, cgx, GY + 52, cf, true, 6);
    text(ctx, 'base of support', BX, GY + 80, cp, { size: 19, align: 'center' });
    if (!g.up) {
      const mid = -20 * RAD, half = 13 * RAD, R = 190;
      turn(ctx, g.px, GY, R, topple ? mid - half : mid + half, topple ? mid + half : mid - half, ct);
      text(ctx, topple ? 'τ tips it over' : 'τ brings it back', g.px + (R + 18) * Math.cos(mid), GY + (R + 18) * Math.sin(mid), ct, { weight: 600, size: 20 });
    }
    /* the map: every body is one point, its height-to-base ratio across and its lean up. h/d runs
       from 12/28 to 26/8 on the sliders, so the axis is fixed at 0 to 4; the lean axis at 0 to 60° */
    const ax = axes(ctx, box, [0, 4], [0, 60], { xl: 'height of the cg ÷ width of the base, h/d', yl: 'lean θ (°)', yc: ca, nx: 4, ny: 4, fy: (v) => fmt(v, 0) });
    F.shade(ctx, ax, () => 60, (r) => Math.min(60, critOf(Math.max(r, 0.01))), 0, 4, PAL.ink, { alpha: 0.07 });
    F.plot(ctx, ax, critOf, ca, { w: 4, x: [0.29, 4] });
    F.legend(ctx, ax, [{ s: 'tips over', color: alpha(PAL.ink, 0.14), kind: 'swatch' }, { s: 'the chicken', color: cc, kind: 'dot' }], { corner: 'above' });
    const r = h / D.v, yl = ax.Y(TH.v);
    line(ctx, box.l, yl, box.r, yl, alpha(PAL.ink, 0.4), 2, [10, 10]);
    for (const p of PEOPLE) {                             /* the people of Figure 9.16, each marked with its letter */
      const X = ax.X(p.r), Y = ax.Y(critOf(p.r));
      dot(ctx, X, Y, PAL.ink, false, 13);
      text(ctx, p.name.slice(8, 9), X, Y - 1, PAL.ink, { size: 17, weight: 600, align: 'center' });
    }
    line(ctx, ax.X(r), yl, ax.X(r), ax.Y(g.crit), alpha(cc, 0.6), 2, [4, 6]);
    dot(ctx, ax.X(r), ax.Y(g.crit), cc, false, 8);
    dot(ctx, ax.X(r), yl, cc, true, 9);
    headline(ctx, g.up ? 'Standing straight, the chicken has its center of gravity below its hip joints and over the middle of its base of support.'
      : topple ? 'Leaned ' + fmt(TH.v, 1) + '°, the weight acts outside the base of support and the chicken goes over.'
        : TH.v > CA ? 'Leaned ' + fmt(TH.v, 1) + '°, the chicken still has its weight inside its base of support. Person (a) of Figure 9.16 went over at ' + fmt(CA, 1) + '°.'
          : 'Leaned ' + fmt(TH.v, 1) + '°, the chicken has its weight inside its base of support, so the torque brings it back.');
    tex(d.readout, `\\text{tips past } \\tan^{-1}\\frac{d/2}{h} = \\tan^{-1}\\frac{${fmt(a, 1)}\\ \\text{cm}}{${fmt(h, 0)}\\ \\text{cm}} = ${fmt(g.crit, 1)}^\\circ`);
    hits = [{ x: cgx, y: cgy, r: 100, name: 'the chicken' }, { x: cgx, y: GY + 52, r: 12, name: 'where the weight’s line meets the ground' },
      ...PEOPLE.map((p) => ({ x: ax.X(p.r), y: ax.Y(critOf(p.r)), r: 15, name: p.name + ' of Figure 9.16 tips past ' + fmt(critOf(p.r), 1) + '°' })), { x: box.l + 60, y: yl, r: 10, name: 'this lean' },
      { x: ax.X(r), y: ax.Y(g.crit), r: 14, name: 'the lean that tips the chicken, ' + fmt(g.crit, 1) + '°' }, { x: ax.X(r), y: yl, r: 14, name: 'the chicken at this lean' }];
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: () => {}, draw });
})();
};
