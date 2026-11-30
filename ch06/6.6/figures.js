/* Figures for section 6.6 Satellites and Kepler's Laws: An Argument for
   Simplicity. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['6.6'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, axes, plot, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- numbers and helpers shared by the figures ---------- */
const TAU = 2 * Math.PI, RAD = Math.PI / 180;
const GRAV = 6.67e-11;                       /* N·m²/kg², as the book writes it */
const M_EARTH = 5.98e24;                     /* kg, the book's value (6.5) */
const DAY = 86400, YEAR = 365.25;            /* s in a day, d in a year */
const commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* three significant figures, never in exponent form, with commas */
const sig3 = (x) => { const s = Math.abs(x).toPrecision(3); return (x < 0 ? '−' : '') + (s.includes('e') || Math.abs(x) >= 1000 ? commas(String(Math.round(Number(s)))) : s); };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = (n) => String(n).split('').map((ch) => SUP[ch]).join('');
/* a number as 7.88 × 10³, for a label, and the same for a readout */
const sciParts = (x) => { let p = Math.floor(Math.log10(x)), m = x / Math.pow(10, p); if (+m.toFixed(2) >= 10) { m /= 10; p += 1; } return [m.toFixed(2), p]; };
const sciText = (x) => { const [m, p] = sciParts(x); return m + ' × 10' + sup(p); };
const sciTex = (x) => { const [m, p] = sciParts(x); return m + '\\times 10^{' + p + '}'; };
/* the period in days of a circular orbit of radius r (km) about a parent of mE Earth masses */
const orbitT = (r, mE) => (TAU * Math.sqrt(Math.pow(r * 1e3, 3) / (GRAV * M_EARTH * mE))) / DAY;
/* the orbital speed in km/s at that radius */
const orbitV = (r, mE) => Math.sqrt((GRAV * M_EARTH * mE) / (r * 1e3)) / 1000;
/* a period in days, said in hours, days or years as its size asks */
const sayT = (dd) => (dd * 1440 < 1 ? sig3(dd * DAY) + ' s' : dd * 24 < 1 ? sig3(dd * 1440) + ' min' : dd < 2 ? sig3(dd * 24) + ' h' : dd < 2 * YEAR ? sig3(dd) + ' d' : sig3(dd / YEAR) + ' y');
/* Kepler's equation E − e sin E = M, solved for E by Newton's method */
function anomaly(mean, e) {
  let E = mean;
  for (let i = 0; i < 14; i++) E -= (E - e * Math.sin(E) - mean) / (1 - e * Math.cos(E));
  return E;
}
/* an ellipse of semi-major axis a and eccentricity e, drawn about the focus at (fx, fy)
   with the nearest point of the curve to the left of that focus */
function orbitPoint(fx, fy, a, e, E) {
  const b = a * Math.sqrt(1 - e * e);
  return { x: fx - a * (Math.cos(E) - e), y: fy + b * Math.sin(E), r: a * (1 - e * Math.cos(E)) };
}
/* the whole curve, as a path through the scales the scene uses */
function ellipsePath(ctx, fx, fy, a, e, color, w, dash) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let i = 0; i <= 180; i++) { const p = orbitPoint(fx, fy, a, e, (i * TAU) / 180); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
  ctx.closePath(); ctx.stroke(); ctx.restore();
}

/* ---------- sprites, in ink ---------- */
/* a planet of radius rad centred on (x, y), with a lit edge so it reads as a body */
function planet(ctx, x, y, rad, color) {
  ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill(); ctx.stroke();
  /* a band of cloud and a shaded limb, so that the disc reads as a world */
  ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.clip();
  ctx.fillStyle = PAL.muted; ctx.beginPath(); ctx.ellipse(x - rad * 0.2, y - rad * 0.25, rad * 0.5, rad * 0.22, -0.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + rad * 0.35, y + rad * 0.3, rad * 0.32, rad * 0.18, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = alpha(color, 0.3); ctx.beginPath(); ctx.arc(x + rad * 0.55, y + rad * 0.35, rad, 0, TAU); ctx.fill(); ctx.restore();
}
/* the Sun at (x, y): a disc with eight short rays */
function sun(ctx, x, y, rad, color) {
  ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; ctx.moveTo(x + rad * 1.45 * Math.cos(a), y + rad * 1.45 * Math.sin(a)); ctx.lineTo(x + rad * 2.1 * Math.cos(a), y + rad * 2.1 * Math.sin(a)); }
  ctx.stroke(); ctx.restore();
}
/* a drawing pin at (x, y) */
function pin(ctx, x, y, color) {
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 30); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 34, 9, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); ctx.restore();
}
/* a pencil whose point rests on (x, y), its body running off at the canvas angle a */
function pencil(ctx, x, y, a, color, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 2.5 / s; ctx.lineJoin = 'round';
  /* the sharpened cone with its lead, the body with a ridge line, and the eraser at the end */
  ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, -7); ctx.lineTo(22, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(7, -2.3); ctx.lineTo(7, 2.3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.rect(22, -7, 68, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.muted; ctx.beginPath(); ctx.rect(22, -7, 68, 4.5); ctx.fill();
  ctx.fillStyle = PAL.muted; ctx.beginPath(); ctx.rect(90, -7, 6, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.soft2; ctx.beginPath(); ctx.rect(96, -7, 12, 14); ctx.fill(); ctx.stroke();
  ctx.restore();
}

/* a circle stroked about (x, y) */
function ring(ctx, x, y, r, color, w, dash) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
}

/* =====================================================================
   FIGURE 6.26: the ellipse of Kepler's first law. A 20 cm string runs from
   one pin round the pencil to the other pin; the reader drags the pencil,
   and the string laid straight beside the drawing keeps its length while
   its two parts trade. Pulling the pins together gives the circle. The
   book's opening state: pins 10 cm apart, the pencil straight above f₂.
   Nothing here has a time in it, so the figure is still.
===================================================================== */
(function () {
  const H = 730, SUM = 20, S = 24, CX = 380, CY = 440;   /* a 20 cm string, 24 units to the centimetre */
  const d = sim('sim-ellipse', H);
  const pins = ctl(d.controls, { label: '\\text{pins apart}', cls: 'position', min: 0, max: 16, step: 0.5, value: 10, unit: 'cm', dec: 1, aria: 'distance between the two pins', specials: [{ at: 0, label: 'circle' }] });
  const ang = ctl(d.controls, { label: '\\text{pencil}', cls: 'angle', min: 0, max: 360, step: 1, value: 60, unit: '°', dec: 0, aria: 'where the pencil is on the curve' });
  const geo = () => { const a = SUM / 2, c = pins.v / 2; return { a, c, b: Math.sqrt(a * a - c * c) }; };
  const at = (deg) => { const g = geo(); return [g.a * Math.cos(deg * RAD), g.b * Math.sin(deg * RAD)]; };
  const scene = { l: 40, r: 720, t: 80, b: H - 10 };
  const SX = (v) => CX + v * S, SY = (v) => CY - v * S;
  const sax = { X: SX, Y: SY, box: scene, xr: [(scene.l - CX) / S, (scene.r - CX) / S], yr: [(CY - scene.b) / S, (CY - scene.t) / S] };
  const grip = F.polar.grip(d, { t: ang, at, span: 80 });
  function draw() {
    const { ctx } = begin(d.c);
    const { a, b, c } = geo(), th = ang.v * RAD, round = c < 0.01;
    const cp = C('position'), pen = F.ref('pencil');
    const d1 = a + c * Math.cos(th), d2 = a - c * Math.cos(th);
    const P = { x: SX(a * Math.cos(th)), y: SY(b * Math.sin(th)) }, f1 = { x: SX(-c), y: CY }, f2 = { x: SX(c), y: CY };
    const L = labeller(ctx, H, { headline: true });
    /* the line through the pins, the curve, and the string in its two parts: the heavy part to f₁, the light part to f₂ */
    line(ctx, SX(-a) - 26, CY, SX(a) + 26, CY, PAL.rule, 2, [8, 8]);
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(CX, CY, a * S, b * S, 0, 0, TAU); ctx.stroke(); ctx.restore();
    line(ctx, f2.x, f2.y, P.x, P.y, cp, 3);
    line(ctx, f1.x, f1.y, P.x, P.y, cp, 6.5);
    /* the pencil leans away from the center, as a hand holding the string taut would lean it */
    const PA = Math.atan2(P.y - CY, P.x - CX), ox = Math.cos(PA), oy = Math.sin(PA);
    for (let k = 20; k <= 98; k += 16) L.block(P.x + ox * k - 10, P.y + oy * k - 10, P.x + ox * k + 10, P.y + oy * k + 10);
    const pinName = (s, f) => { text(ctx, s, f.x, f.y + 26, PAL.muted, { size: 20, align: 'center', bg: PAL.panel }); L.block(f.x - 40, f.y + 12, f.x + 40, f.y + 40); L.block(f.x - 12, f.y - 46, f.x + 12, f.y + 6); };
    if (round) {
      pin(ctx, f1.x, f1.y, PAL.ink); pinName('f₁ and f₂', f1);
      L.beside({ x1: f1.x, y1: f1.y, x2: P.x, y2: P.y }, 'left', 'r', cp, 22);
    } else {
      pin(ctx, f1.x, f1.y, PAL.ink); pin(ctx, f2.x, f2.y, PAL.ink); pinName('f₁', f1); pinName('f₂', f2);
      L.beside({ x1: f1.x, y1: f1.y, x2: P.x, y2: P.y }, Math.sin(th) >= 0 ? 'left' : 'right', 'd₁', cp, 22);
      L.beside({ x1: f2.x, y1: f2.y, x2: P.x, y2: P.y }, Math.sin(th) >= 0 ? 'right' : 'left', 'd₂', cp, 22);
    }
    { const sd = P.x >= f1.x ? -1 : 1; text(ctx, 'M', f1.x + sd * 30, f1.y - 30, C('mass'), { size: 22, weight: 600, align: 'center', bg: PAL.panel }); L.block(f1.x + sd * 30 - 16, f1.y - 46, f1.x + sd * 30 + 16, f1.y - 14); }
    pencil(ctx, P.x, P.y, PA, pen, 0.9);
    grip.draw(ctx, sax, pen);
    L.add('m', P.x, P.y, -oy, ox, C('mass'), 22, 28);
    /* the string laid straight: the same two parts end to end, always 20 cm */
    const BL = 800, BS = 27, BT = 134, BB = 170, mid = BL + d1 * BS, BR = BL + SUM * BS;
    F.hbracket(ctx, BL, BR, 112, PAL.ink, 'the string, laid straight: ' + fmt(SUM, 1) + ' cm', { size: 20 });
    ctx.save(); ctx.fillStyle = alpha(cp, 0.85); ctx.fillRect(BL, BT, mid - BL, BB - BT);
    ctx.fillStyle = alpha(cp, 0.22); ctx.fillRect(mid, BT, BR - mid, BB - BT);
    ctx.strokeStyle = cp; ctx.lineWidth = 2; ctx.strokeRect(BL, BT, BR - BL, BB - BT); ctx.restore();
    line(ctx, mid, BT - 8, mid, BB + 8, PAL.ink, 3);
    text(ctx, (round ? 'r' : 'd₁') + ' = ' + fmt(d1, 1) + ' cm', BL, BB + 26, cp, { size: 20, weight: 600, align: 'left' });
    text(ctx, (round ? 'r' : 'd₂') + ' = ' + fmt(d2, 1) + ' cm', BR, BB + 26, cp, { size: 20, weight: 600, align: 'right' });
    /* the two distances all the way round the curve, and their sum */
    const box = { l: 800, r: 1340, t: 310, b: 612 };
    const ax = axes(ctx, box, [0, 360], [0, 25], { xl: 'pencil’s place on the curve', yl: 'distance from each pin (cm)', xc: C('angle'), yc: cp, nx: 4, ny: 5, fx: (v) => fmt(v, 0) + '°' });
    plot(ctx, ax, () => SUM, PAL.ink, { w: 3, dash: [10, 10] });
    plot(ctx, ax, (x) => a - c * Math.cos(x * RAD), cp, { w: 2.5 });
    plot(ctx, ax, (x) => a + c * Math.cos(x * RAD), cp, { w: 6 });
    line(ctx, ax.X(ang.v), box.t, ax.X(ang.v), box.b, alpha(PAL.ink, 0.4), 2, [4, 8]);
    dot(ctx, ax.X(ang.v), ax.Y(d2), cp, true, 7); dot(ctx, ax.X(ang.v), ax.Y(d1), cp, true, 10);
    /* each curve named at its right-hand end, the two names held apart where the curves run close */
    if (round) text(ctx, 'r', box.r + 12, ax.Y(a), cp, { size: 20, weight: 600, align: 'left' });
    else { const gap = Math.max(c * (box.b - box.t) / 25, 14); text(ctx, 'd₁', box.r + 12, ax.Y(a) - gap, cp, { size: 20, weight: 600, align: 'left' }); text(ctx, 'd₂', box.r + 12, ax.Y(a) + gap, cp, { size: 20, weight: 600, align: 'left' }); }
    text(ctx, round ? 'r + r' : 'd₁ + d₂', box.r - 10, ax.Y(SUM) - 18, PAL.ink, { size: 20, weight: 600, align: 'right', bg: PAL.panel });
    L.flush();
    headline(ctx, round
      ? 'With the pins together the pencil stays ' + fmt(a, 1) + ' cm from them all the way round: a circle.'
      : 'From the pencil it is ' + fmt(d1, 1) + ' cm to one pin and ' + fmt(d2, 1) + ' cm to the other, ' + fmt(SUM, 1) + ' cm of string in all.');
    readout(d.readout, `d_1 + d_2 = ${fmt(d1, 1)}\\ \\text{cm} + ${fmt(d2, 1)}\\ \\text{cm} = ${fmt(SUM, 1)}\\ \\text{cm}`,
      round ? 'A circle is the ellipse whose two foci coincide, and $\\km$ stays one distance from $\\kM$.'
        : 'With $\\kM$ at f₁ and $\\km$ at the pencil’s point, d₁ is the orbit’s $\\kr$: from ' + fmt(a - c, 1) + ' cm to ' + fmt(a + c, 1) + ' cm on this curve.');
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 6.27: equal areas in equal times. A planet runs an orbit of
   1.00 AU and one year about the Sun at the speed Kepler's second law
   gives it; three sectors swept in the same number of days are shaded, as
   the book shades them from A to B, C to D and E to F, and the same three
   stretches of time are marked on the graph of speed against time, where
   they are equally wide. The velocity arrow is drawn to one scale.
===================================================================== */
(function () {
  const H = 700, CX = 370, CY = 405, A = 265;              /* 1 AU = 265 units */
  const VC = (TAU * 1.496e8) / (YEAR * DAY);               /* 29.8 km/s, a circular orbit of 1 AU */
  const VS = 2.5;                                          /* units per km/s; the fastest arrow, 71 km/s, is 177 long */
  const d = sim('sim-equal-areas', H);
  const near = ctl(d.controls, { label: '\\kr_{\\text{near}}', cls: 'position', min: 0.3, max: 1, step: 0.01, value: 0.5, unit: 'AU', dec: 2, aria: 'nearest distance from the Sun', specials: [{ at: 1, label: 'circle' }] });
  const dur = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 7, max: 45, step: 1, value: 30, unit: 'd', dec: 0, aria: 'days each sector takes to sweep' });
  const cy = cycle(() => 1, 1.2);
  const STARTS = [0.02, 0.22, 0.5], MARKS = [['A', 'B'], ['C', 'D'], ['E', 'F']];
  const speed = (rAU) => VC * Math.sqrt(Math.max(0, 2 / rAU - 1));    /* vis-viva with a = 1 AU */
  function draw() {
    const { ctx } = begin(d.c);
    const e = 1 - near.v, dt = dur.v / YEAR, tau = cy.now(), bAU = Math.sqrt(1 - e * e);
    const FX = CX - A * e, ca = C('area'), cv = C('velocity'), cp = C('position');
    const at = (f) => orbitPoint(FX, CY, A, e, anomaly((((f % 1) + 1) % 1) * TAU, e));
    const L = labeller(ctx, H, { headline: true });
    /* the three sectors, each swept in the same time */
    const lit = STARTS.map((s) => tau >= s && tau <= s + dt);
    STARTS.forEach((s, i) => {
      ctx.save(); ctx.fillStyle = alpha(ca, lit[i] ? 0.5 : 0.24); ctx.beginPath(); ctx.moveTo(FX, CY);
      for (let k = 0; k <= 40; k++) { const q = at(s + (dt * k) / 40); ctx.lineTo(q.x, q.y); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      const p0 = at(s), p1 = at(s + dt), pm = at(s + dt / 2);
      line(ctx, FX, CY, p0.x, p0.y, alpha(ca, 0.9), 2); line(ctx, FX, CY, p1.x, p1.y, alpha(ca, 0.9), 2);
      /* the two letters of a sector lean apart along the orbit, so a narrow sector keeps them separate */
      const tn = Math.hypot(p1.x - p0.x, p1.y - p0.y) || 1, tx = (p1.x - p0.x) / tn, ty = (p1.y - p0.y) / tn;
      [p0, p1].forEach((q, k) => { const n = Math.hypot(q.x - CX, q.y - CY) || 1, sg = k ? 0.8 : -0.8, wx = (q.x - CX) / n + sg * tx, wy = (q.y - CY) / n + sg * ty, wn = Math.hypot(wx, wy) || 1; dot(ctx, q.x, q.y, PAL.ink, true, 5); L.add(MARKS[i][k], q.x, q.y, wx / wn, wy / wn, PAL.ink, 22, 24); });
      { const lx = FX + (pm.x - FX) * 0.64, ly = CY + (pm.y - CY) * 0.64; text(ctx, 'A' + '₁₂₃'[i], lx, ly, ca, { size: 22, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.8) }); L.block(lx - 22, ly - 16, lx + 22, ly + 16); }
    });
    ellipsePath(ctx, FX, CY, A, e, PAL.ink, 4);
    /* the planet, the line from the Sun to it, and its velocity along the tangent, to scale */
    const p = at(tau), pn = at(tau + 0.0015), v = speed(p.r / A);
    const ux = pn.x - p.x, uy = pn.y - p.y, un = Math.hypot(ux, uy) || 1, hx = p.x + (ux / un) * v * VS, hy = p.y + (uy / un) * v * VS;
    line(ctx, FX, CY, p.x, p.y, cp, 4);
    L.block(p.x - 18, p.y - 18, p.x + 18, p.y + 18); L.block(FX - 32, CY - 32, FX + 32, CY + 32);
    for (let k = 0; k <= v * VS; k += 14) L.block(p.x + (ux / un) * k - 7, p.y + (uy / un) * k - 7, p.x + (ux / un) * k + 7, p.y + (uy / un) * k + 7);
    L.beside({ x1: FX, y1: CY, x2: p.x, y2: p.y }, 'left', 'r', cp, 22);
    arrow(ctx, p.x, p.y, hx, hy, cv, 5);
    L.add('v', hx, hy, ux / un, uy / un, cv, 22, 20);
    sun(ctx, FX, CY, 15, F.ref('sun'));
    L.add('M, the Sun', FX, CY, 0.35, -0.94, F.ref('sun'), 20, 44);
    planet(ctx, p.x, p.y, 14, F.ref('planet'));
    { const n = Math.hypot(p.x - CX, p.y - CY) || 1; const wx = (p.x - CX) / n - (ux / un) * 0.8, wy = (p.y - CY) / n - (uy / un) * 0.8, wn = Math.hypot(wx, wy) || 1; L.add('m', p.x, p.y, wx / wn, wy / wn, F.ref('planet'), 22, 30); }
    /* the graph: speed against time for one orbit, the three stretches of time as bands of one width */
    const box = { l: 820, r: 1340, t: 170, b: 560 };
    const ax = axes(ctx, box, [0, YEAR], [0, 80], { xl: 't (d)', yl: 'v (km/s)', xc: C('time'), yc: cv, nx: 0, ny: 4 });
    [0, 100, 200, 300].forEach((dd) => { if (dd) line(ctx, ax.X(dd), box.t, ax.X(dd), box.b, PAL.rule, 1.5); text(ctx, String(dd), ax.X(dd), box.b + 26, PAL.muted, { size: 17, align: 'center' }); });
    STARTS.forEach((s, i) => {
      ctx.save(); ctx.fillStyle = alpha(ca, lit[i] ? 0.5 : 0.24); ctx.fillRect(ax.X(s * YEAR), box.t, ax.X((s + dt) * YEAR) - ax.X(s * YEAR), box.b - box.t); ctx.restore();
    });
    plot(ctx, ax, () => VC, PAL.muted, { w: 2.5, dash: [10, 10] });
    plot(ctx, ax, (dd) => speed(at(dd / YEAR).r / A), cv, { w: 5 });
    STARTS.forEach((s, i) => text(ctx, MARKS[i][0] + ' to ' + MARKS[i][1], clamp(ax.X((s + dt / 2) * YEAR), box.l + 34, box.r - 34), box.b - 18, PAL.ink, { size: 17, align: 'center', bg: alpha(PAL.panel, 0.85) }));
    line(ctx, ax.X(tau * YEAR), ax.Y(v), ax.X(tau * YEAR), box.b, cv, 2, [4, 8]);
    dot(ctx, ax.X(tau * YEAR), ax.Y(v), cv, true, 9);
    F.legend(ctx, ax, [{ s: 'a circular orbit of 1.00 AU, ' + fmt(VC, 1) + ' km/s', color: PAL.muted, w: 2.5, dash: [10, 10] }], { corner: 'above' });
    L.flush();
    headline(ctx, e < 0.005
      ? 'On a circle the planet stays 1.00 AU from the Sun and moves at ' + fmt(VC, 1) + ' km/s all the way round.'
      : 'The planet is ' + fmt(p.r / A, 2) + ' AU from the Sun and moving at ' + fmt(v, 1) + ' km/s.');
    readout(d.readout, `\\frac{\\kv_{\\text{near}}}{\\kv_{\\text{far}}} = \\frac{\\kr_{\\text{far}}}{\\kr_{\\text{near}}} = \\frac{${fmt(1 + e, 2)}\\ \\text{AU}}{${fmt(1 - e, 2)}\\ \\text{AU}} = ${fmt((1 + e) / (1 - e), 2)}`,
      'Each shaded sector covers ' + fmt(dt * Math.PI * bAU, 3) + ' AU² and takes ' + fmt(dur.v, 0) + ' d to sweep.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1 / 6), draw });
})();

/* =====================================================================
   SIM: Kepler's third law as one straight line. On logarithmic axes the
   period of a circular orbit against its radius is a line of slope 3/2,
   and the parent's mass sets where the line lies. The thirteen satellites
   of Table 6.2 are marked as observations: sliding M carries the line
   through the Moon at 1 Earth mass, through Jupiter's four moons at 318
   and through the planets at 333,000, which is how a parent is weighed.
   It opens on the satellite of Example 6.7. A graph of a law has no clock
   in it, so the figure is still.
===================================================================== */
(function () {
  const H = 720;
  const d = sim('sim-third-law', H);
  const LR0 = Math.log10(7880), LMOON = Math.log10(3.84e5), LJ = Math.log10(318), LS = Math.log10(333000);
  const rad = ctl(d.controls, { label: '\\kr', cls: 'position', min: LR0 - 0.1, max: LR0 + 5.9, step: 0.01, value: LR0, unit: '', fmt: (lg) => sciText(Math.pow(10, lg)) + ' km', aria: 'orbital radius',
    specials: [{ at: LR0, label: 'the satellite of Example 6.7' }, { at: LMOON, label: 'the Moon’s orbit' }] });
  const mass = ctl(d.controls, { label: '\\kM', cls: 'mass', min: -1, max: 6, step: 0.01, value: 0, unit: '', fmt: (lg) => sig3(Math.pow(10, lg)) + ' Earth masses', aria: 'mass of the parent body',
    specials: [{ at: 0, label: 'Earth' }, { at: LJ, label: 'Jupiter' }, { at: LS, label: 'the Sun' }] });
  /* Table 6.2: parent, satellite, r (km), T (y), and the side its name is set on. The axes are fixed, so each name has one
     place: below and to the right of its circle (1) or above and to the left (−1), clear of a line through the circles. */
  const FAM = [
    { parent: 'Earth', key: 'Earth’s Moon', lm: 0, hit: 'the Moon, so the parent is Earth', sats: [['Moon', 3.84e5, 0.07481, -1]] },
    { parent: 'Jupiter', key: 'Jupiter’s moons', lm: LJ, hit: 'Jupiter’s four moons, so Jupiter has 318 times Earth’s mass', sats: [['Io', 4.22e5, 0.00485, 1], ['Europa', 6.71e5, 0.00972, -1], ['Ganymede', 1.07e6, 0.0196, 1], ['Callisto', 1.88e6, 0.0457, -1]] },
    { parent: 'the Sun', key: 'the Sun’s planets', lm: LS, hit: 'all eight planets of Table 6.2, so the Sun has 333,000 times Earth’s mass', sats: [['Mercury', 5.79e7, 0.2409, 1], ['Venus', 1.082e8, 0.6150, -1], ['Earth', 1.496e8, 1.000, 1], ['Mars', 2.279e8, 1.881, -1], ['Jupiter', 7.783e8, 11.86, 1], ['Saturn', 1.427e9, 29.46, -1], ['Neptune', 4.497e9, 164.8, 1], ['Pluto', 5.90e9, 248.3, -1]] },
  ];
  const hits = [];
  F.hover(d.stage, () => hits);
  /* the graph's own coordinates: log₁₀ of r in km, and log₁₀ of T in days raised by 2, so no gridline is the zero line */
  const LT = (days) => Math.log10(days) + 2;
  const decade = (u) => { const v = u - 2; return v >= 0 && v <= 3 ? commas(String(Math.pow(10, v))) : v < 0 ? String(+Math.pow(10, v).toFixed(2)) : '10^{' + v + '}'; };
  function draw() {
    const { ctx } = begin(d.c);
    const lr = rad.v, lm = mass.v, r = Math.pow(10, lr), mE = Math.pow(10, lm), T = orbitT(r, mE), v = orbitV(r, mE);
    const ct = C('time'), cp = C('position');
    headline(ctx, 'A satellite ' + sciText(r) + ' km from a parent of ' + sig3(mE) + ' Earth masses goes round in ' + sayT(T) + ' at ' + sig3(v) + ' km/s.');
    /* fixed axes: r from 10³ to 10¹⁰ km and T from 0.01 to 10⁶ d, a decade to a tick */
    const box = { l: 150, r: 1320, t: 140, b: 600 };
    const ax = axes(ctx, box, [3, 10], [0, 8], { xl: 'r (km)', yl: 'T (d)', xc: cp, yc: ct, nx: 7, ny: 8, fx: (x) => '10^{' + x + '}', fy: decade });
    const hit = FAM.find((f) => Math.abs(f.lm - lm) < 0.012);
    plot(ctx, ax, (x) => LT(orbitT(Math.pow(10, x), mE)), ct, { w: 5 });
    F.legend(ctx, ax, [{ s: 'T against r for a parent of ' + sig3(mE) + ' Earth masses', color: ct, w: 5 }, { s: 'the satellite, on that line', kind: 'dot', color: F.ref('satellite') }, ...FAM.map((f, i) => ({ s: f.key + ', from Table 6.2', kind: 'dot', hollow: true, color: i ? F.cat(i) : F.ref('moon') }))], { corner: 'tl' });
    /* the satellite on the line, dropped to both axes */
    const sx = ax.X(lr), sy = ax.Y(LT(T));
    if (sy >= box.t && sy <= box.b) { line(ctx, sx, sy, sx, box.b, cp, 2, [4, 8]); line(ctx, box.l, sy, sx, sy, ct, 2, [4, 8]); }
    const cs = F.ref('satellite'), pt = F.pinned(ctx, box, ax.X, ax.Y, lr, LT(T), cs);
    /* the names of the observations go on top of the satellite's point, each on its own small panel */
    /* the observations of Table 6.2 */
    hits.length = 0;
    FAM.forEach((f, i) => f.sats.forEach(([name, rk, Ty, side]) => {
      const x = ax.X(Math.log10(rk)), y = ax.Y(LT(Ty * YEAR)), col = i ? F.cat(i) : F.ref('moon');
      dot(ctx, x, y, PAL.panel, true, 8); dot(ctx, x, y, col, false, 8);
      text(ctx, name, x + side * 12, y + side * 16 - (side < 0 ? -2 : 0), col, { size: 17, weight: 600, align: side > 0 ? 'left' : 'right', bg: alpha(PAL.panel, 0.85) });
      hits.push({ x, y, r: 14, name: name + ', of ' + f.parent + ': r = ' + sciText(rk) + ' km, T = ' + sayT(Ty * YEAR) });
    }));
    readout(d.readout, `\\kT = \\sqrt{\\frac{4\\pi^2\\kr^3}{G\\kM}} = \\sqrt{\\frac{4\\pi^2\\,(${sciTex(r * 1e3)}\\ \\text{m})^3}{G\\,(${sciTex(mE * M_EARTH)}\\ \\text{kg})}} = ${sayT(T).replace(/ (\w)$/, '\\ \\text{$1}')}`,
      hit ? 'The line runs through ' + hit.hit + '.' : 'The line misses every satellite of Table 6.2: no parent listed there has this mass.');
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 6.28: the same two motions drawn twice on one scale, once with
   Earth held still and once with the Sun. With Earth at the center the
   planet rides an epicycle on a larger circle, as the book's Ptolemaic
   view draws Mars, and its track loops back whenever Earth overtakes it;
   with the Sun at the center both run plain circles. The epicycle is
   Earth's own orbit, the same size and the same year. It opens on Mars
   and runs from one conjunction through two loops.
===================================================================== */
(function () {
  const H = 700, CY = 392, CX1 = 380, CX2 = 1040, RMAX = 245;
  const d = sim('sim-frames', H);
  const R_MARS = 1.523, R_JUP = 5.203;                     /* AU, from Table 6.2's radii */
  const rad = ctl(d.controls, { label: '\\kr', cls: 'position', min: 1.203, max: 5.403, step: 0.01, value: R_MARS, unit: 'AU', dec: 3, onInput: reset, aria: 'orbital radius of the outer planet',
    specials: [{ at: R_MARS, label: 'Mars' }, { at: R_JUP, label: 'Jupiter' }] });
  const period = () => Math.pow(rad.v, 1.5), synodic = () => 1 / (1 - 1 / period());
  const cy = cycle(() => 2 * synodic(), 1.2);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const r = rad.v, P = period(), syn = synodic(), t = cy.now(), S = RMAX / (r + 1);
    const name = Math.abs(r - R_MARS) < 0.004 ? 'Mars' : Math.abs(r - R_JUP) < 0.004 ? 'Jupiter' : 'the planet';
    const cE = F.ref('earth'), cS = F.ref('sun'), cO = F.ref('outer-planet'), cp = C('position'), sight = alpha(PAL.ink, 0.55);
    /* heliocentric positions in AU, y up; the planet starts on the far side of the Sun from Earth */
    const earth = (s) => [Math.cos(TAU * s), Math.sin(TAU * s)];
    const outer = (s) => [r * Math.cos(Math.PI + (TAU * s) / P), r * Math.sin(Math.PI + (TAU * s) / P)];
    const geoc = (s) => { const e = earth(s), o = outer(s); return [o[0] - e[0], o[1] - e[1]]; };
    /* backward as seen from Earth: the direction to the planet turns clockwise */
    const back = (s) => { const g = geoc(s), w = TAU / P, e = earth(s), o = outer(s); const gx = -w * o[1] + TAU * e[1], gy = w * o[0] - TAU * e[0]; return g[0] * gy - g[1] * gx < 0; };
    const e1 = earth(t), o1 = outer(t), g1 = geoc(t), retro = back(t);
    const L = labeller(ctx, H, { headline: true });
    text(ctx, '(a) Earth held still: the Ptolemaic view', CX1, 112, PAL.muted, { size: 20, align: 'center' });
    text(ctx, '(b) the Sun held still: the Copernican view', CX2, 112, PAL.muted, { size: 20, align: 'center' });
    L.block(0, 0, 1400, 132);
    /* (a) Earth at the center: the Sun's circle, the large circle, the epicycle riding on it, and the track */
    const A1 = (q) => ({ x: CX1 + q[0] * S, y: CY - q[1] * S });
    ring(ctx, CX1, CY, S, PAL.rule, 2, [8, 8]);
    ring(ctx, CX1, CY, r * S, alpha(PAL.ink, 0.4), 2, [8, 8]);
    const N = 420, pts = [];
    for (let i = 0; i <= N; i++) { const s = (t * i) / N; pts.push({ ...A1(geoc(s)), b: back(s) }); }
    [false, true].forEach((bk) => {
      ctx.save(); ctx.strokeStyle = bk ? cO : alpha(cO, 0.55); ctx.lineWidth = bk ? 7 : 3; ctx.lineCap = 'round'; ctx.beginPath();
      for (let i = 1; i <= N; i++) if (pts[i].b === bk) { ctx.moveTo(pts[i - 1].x, pts[i - 1].y); ctx.lineTo(pts[i].x, pts[i].y); }
      ctx.stroke(); ctx.restore();
    });
    const D = A1(o1), G = A1(g1), sunG = A1([-e1[0], -e1[1]]);
    ring(ctx, D.x, D.y, S, PAL.muted, 2.5);
    line(ctx, D.x, D.y, G.x, G.y, PAL.muted, 2); dot(ctx, D.x, D.y, PAL.muted, true, 4);
    arrow(ctx, CX1, CY, G.x, G.y, sight, 3);
    sun(ctx, sunG.x, sunG.y, Math.min(13, S * 0.26), cS);
    planet(ctx, CX1, CY, 12, cE); planet(ctx, G.x, G.y, 11, cO);
    L.block(CX1 - 16, CY - 16, CX1 + 16, CY + 16); L.block(G.x - 15, G.y - 15, G.x + 15, G.y + 15); L.block(sunG.x - 24, sunG.y - 24, sunG.x + 24, sunG.y + 24);
    const un = (x, y) => { const n = Math.hypot(x, y) || 1; return [x / n, y / n]; };
    { const u = un(sunG.x - CX1, sunG.y - CY), w = un(G.x - D.x, G.y - D.y), q = un(D.x - CX1, D.y - CY);
      L.add('Earth', CX1, CY, -u[0], -u[1], cE, 19, 30);
      L.add('Sun', sunG.x, sunG.y, u[0], u[1], cS, 19, 36);
      { const nx = -(G.y - CY), ny = G.x - CX1, k = un(nx, ny), sgn = (D.x - G.x) * k[0] + (D.y - G.y) * k[1] > 0 ? -1 : 1; L.add(name, G.x, G.y, k[0] * sgn, k[1] * sgn, cO, 19, 28); }
      /* each circle is named at the point of its rim that is furthest from the three bodies and still well inside the stage */
      const rim = (c, R, s) => { let best = null, bs = -1; for (let k = 0; k < 16; k++) { const a = (k * TAU) / 16, x = c.x + (R + 22) * Math.cos(a), y = c.y + (R + 22) * Math.sin(a);
        const sc = x < 70 || x > 660 || y < 160 || y > H - 90 ? -1 : Math.min(Math.hypot(x - G.x, y - G.y), Math.hypot(x - CX1, y - CY), Math.hypot(x - sunG.x, y - sunG.y), s ? Math.hypot(x - D.x, y - D.y) - S : 999);
        if (sc > bs) { bs = sc; best = [c.x + R * Math.cos(a), c.y + R * Math.sin(a), Math.cos(a), Math.sin(a)]; } } return best; };
      const ep = rim(D, S, false), lc = rim({ x: CX1, y: CY }, r * S, true);
      if (ep) L.add('epicycle', ep[0], ep[1], ep[2], ep[3], PAL.muted, 17, 20);
      if (lc) L.add('large circle', lc[0], lc[1], lc[2], lc[3], PAL.muted, 17, 20); }
    /* (b) the Sun at the center: two plain circles */
    const A2 = (q) => ({ x: CX2 + q[0] * S, y: CY - q[1] * S });
    ring(ctx, CX2, CY, S, PAL.rule, 2, [8, 8]); ring(ctx, CX2, CY, r * S, PAL.rule, 2, [8, 8]);
    const eH = A2(e1), oH = A2(o1);
    line(ctx, CX2, CY, oH.x, oH.y, cp, 3.5);
    arrow(ctx, eH.x, eH.y, oH.x, oH.y, sight, 3);
    sun(ctx, CX2, CY, Math.min(15, S * 0.28), cS);
    planet(ctx, eH.x, eH.y, 12, cE); planet(ctx, oH.x, oH.y, 11, cO);
    L.block(CX2 - 26, CY - 26, CX2 + 26, CY + 26); L.block(eH.x - 16, eH.y - 16, eH.x + 16, eH.y + 16); L.block(oH.x - 15, oH.y - 15, oH.x + 15, oH.y + 15);
    { const u = un(eH.x - CX2, eH.y - CY), w = un(oH.x - CX2, oH.y - CY);
      L.add('Earth', eH.x, eH.y, u[1], -u[0], cE, 19, 28);
      L.add(name, oH.x, oH.y, w[0], w[1], cO, 19, 28);
      L.beside({ x1: CX2, y1: CY, x2: oH.x, y2: oH.y }, (oH.x - CX2) * (eH.y - CY) - (oH.y - CY) * (eH.x - CX2) > 0 ? 'left' : 'right', 'r', cp, 22, { offset: 0.6 }); }
    F.legend(ctx, { l: 40, r: 1360, t: H - 64, b: H - 8 }, [{ s: 'from Earth to ' + name + ', the same arrow in both', color: sight, w: 3 }, { s: 'track seen from Earth', color: alpha(cO, 0.55), w: 3 }, { s: 'moving backward', color: cO, w: 7 }], { corner: 'bottom', row: true, panel: false });
    L.flush();
    headline(ctx, 'Year ' + fmt(t, 1) + ': ' + (retro ? 'Earth is overtaking ' + name + ', which slips backward in Earth’s sky.' : 'seen from Earth, ' + name + ' is moving forward.'));
    readout(d.readout, `\\kTorbtwo = \\kTorbone\\left(\\frac{\\krtwo}{\\krone}\\right)^{3/2} = (1.00\\ \\text{y})\\left(\\frac{${fmt(r, 3)}\\ \\text{AU}}{1.000\\ \\text{AU}}\\right)^{3/2} = ${fmt(P, 2)}\\ \\text{y}`,
      'Earth overtakes ' + name + ' every ' + fmt(syn, 2) + ' y. The epicycle is Earth’s own orbit over again: 1 AU in radius, 1 y round.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => (2 * synodic()) / 7), draw });
})();

};
