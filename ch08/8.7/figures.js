/* Figures for section 8.7 Introduction to Rocket Propulsion. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.7'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, measure, topline, vbracket, axes, curve, pinned, hover, legend } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- numbers ---------- */
const G = 9.80;
const SUP = { '-': '\u207b', 0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074', 5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' };
/* a number in scientific notation for a drawn label, 3.36 × 10⁷ */
function sciT(v, d = 2) {
  if (!isFinite(v) || v === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
  return fmt(m, d) + ' \u00d7 10' + String(e).split('').map((c) => SUP[c]).join('');
}
/* the same for a readout, in LaTeX */
function sciX(v, d = 2) {
  if (!isFinite(v) || v === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
  return `${fmt(m, d)}\\times10^{${e}}`;
}
/* thousands separated, so a tick reads 15,000 rather than 15000 */
const commas = (t) => t.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ---------- the rocket, standing on its nozzle ----------
   Nose tip at (x, top), body w wide from top + nose to bot, engine bell and fins below it.
   The tank is the stretch of the body from y1 down to y2, cut open: `level` (0 to 1) of it is
   fuel, in the colour handed in. Body strokes in the rocket's colour, thinner than a force arrow. */
function rocket(ctx, x, top, bot, w, nose, cr, tank) {
  const h = w / 2;
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = cr; ctx.fillStyle = PAL.panel;
  /* fins and engine bell first, so the body's edge runs over them */
  ctx.beginPath(); ctx.moveTo(-h + x, bot - 70); ctx.lineTo(x - h - 34, bot + 30); ctx.lineTo(x - h, bot + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(h + x, bot - 70); ctx.lineTo(x + h + 34, bot + 30); ctx.lineTo(x + h, bot + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 18, bot); ctx.lineTo(x - 30, bot + 30); ctx.lineTo(x + 30, bot + 30); ctx.lineTo(x + 18, bot); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, top); ctx.quadraticCurveTo(x + h, top + nose * 0.55, x + h, top + nose); ctx.lineTo(x + h, bot); ctx.lineTo(x - h, bot); ctx.lineTo(x - h, top + nose);
  ctx.quadraticCurveTo(x - h, top + nose * 0.55, x, top); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (tank) {
    const { y1, y2, level, color } = tank, yl = y2 - (y2 - y1) * Math.max(0, Math.min(1, level));
    ctx.fillStyle = alpha(color, 0.45); ctx.fillRect(x - h + 2, yl, w - 4, y2 - yl);
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - h, y1); ctx.lineTo(x + h, y1); ctx.stroke();
    if (level > 0.004 && level < 0.996) { ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - h + 2, yl); ctx.lineTo(x + h - 2, yl); ctx.stroke(); }
  }
  ctx.restore();
}
/* the exhaust streaming from the engine bell at (x, y), len long */
function plume(ctx, x, y, len, color) {
  ctx.save(); ctx.fillStyle = alpha(color, 0.3);
  ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.quadraticCurveTo(x - 44, y + len * 0.5, x, y + len); ctx.quadraticCurveTo(x + 44, y + len * 0.5, x + 30, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = alpha(color, 0.35);
  ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.quadraticCurveTo(x - 20, y + len * 0.35, x, y + len * 0.62); ctx.quadraticCurveTo(x + 20, y + len * 0.35, x + 16, y);
  ctx.closePath(); ctx.fill(); ctx.restore();
}

/* =====================================================================
   FIGURE 8.12: one burn of the rocket, liftoff to burnout. Section 4.4 has
   the thrust of gas thrown back in empty space at constant mass; this
   section adds gravity and the falling mass. The thrust stays, the weight
   shrinks as the tank empties, and the acceleration climbs to its greatest
   value at burnout. Opens on the Saturn V of Example 8.8. Three quarters
   of the liftoff mass is fuel, our choice, so that the burn has an end.
===================================================================== */
(function () {
  const d = sim('sim-rocket', 800);
  /* 1.0 to 2.5 × 10³ m/s, the top being the practical limit the text gives for hot gas */
  const ve = ctl(d.controls, { label: '\\kve', cls: 'velocity', min: 1, max: 2.5, step: 0.05, value: 2.4, unit: '\u00d7 10\u00b3 m/s', dec: 2, onInput: reset, aria: 'exhaust velocity' });
  const rate = ctl(d.controls, { label: '\\kdm / \\kdt', cls: '', min: 11, max: 20, step: 0.5, value: 14, unit: '\u00d7 10\u00b3 kg/s', dec: 1, onInput: reset, aria: 'rate at which gas is ejected' });
  const m0 = ctl(d.controls, { label: '\\kmo', cls: 'mass', min: 1.5, max: 3.5, step: 0.05, value: 2.8, unit: '\u00d7 10\u2076 kg', dec: 2, onInput: reset, aria: 'mass at liftoff' });
  const FUEL = 0.75;
  const V = () => ve.v * 1e3, R = () => rate.v * 1e3, M0 = () => m0.v * 1e6;
  const burn = () => (FUEL * M0()) / R();               /* the time the fuel lasts */
  const mass = (t) => M0() - R() * t;
  const formula = (t) => (V() * R()) / mass(t) - G;     /* what the equation gives, negative while the pad still holds the rocket */
  /* the rocket leaves the pad when its weight has fallen to the thrust */
  const tLift = () => Math.max(0, (M0() - (V() * R()) / G) / R());
  const acc = (t) => (t < tLift() ? 0 : formula(t));
  const vel = (t) => { const tl = tLift(); return t <= tl ? 0 : V() * Math.log(mass(tl) / mass(t)) - G * (t - tl); };
  const height = (t) => { const tl = tLift(); if (t <= tl) return 0; const mL = mass(tl), A = mass(t), u = t - tl; return (V() / R()) * (R() * u - A * Math.log(mL / A)) - 0.5 * G * u * u; };
  const cy = cycle(() => burn(), 1.2);
  function reset() { cy.reset(); }
  /* fixed scales. Forces: 4 units per 10⁶ N on both arrows (5.0 × 10⁷ N of thrust at most, 200
     units; 3.43 × 10⁷ N of weight at most, 137). The rocket's velocity: 100 units at 3500 m/s,
     more than any burn here reaches. The pad drops by the true height at the rocket's own scale,
     486 units for the 111 m of a Saturn V. Graph: 0 to 250 s (the longest burn is
     0.75 × 3.5 × 10⁶ / 1.1 × 10⁴ = 239 s) by −10 to 50 m/s²; a faster climb leaves the top and
     is pinned there. */
  const KF = 4e-6, KV = 100 / 3500, KH = 486 / 111, RX = 300, TOP = 212, BOT = 668, W = 104, NOSE = 96, T1 = 356, T2 = 660;
  const FX = 600, FY = 452, box = { l: 850, r: 1335, t: 170, b: 650 }, TR = 250, ALO = -10, AHI = 50;
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const T = burn(), tau = Math.min(cy.now(), T), done = tau >= T - 1e-9, tl = tLift();
    const m = mass(tau), a = acc(tau), v = vel(tau), hgt = height(tau);
    const thrust = V() * R(), weight = m * G, onPad = tau < tl || (tl > 0 && tau === 0);
    const cr = F.ref('rocket'), cg = F.ref('gas'), cf = C('force'), ca = C('acceleration'), cv = C('velocity'), cm = C('mass');

    /* the pad, falling away below once the rocket is up */
    const py = BOT + 34 + hgt * KH;
    if (py < 800) {
      line(ctx, 90, py, 510, py, PAL.ink, 3);
      for (let x = 100; x < 510; x += 28) line(ctx, x, py, x - 14, py + 14, PAL.muted, 2);
      text(ctx, 'launch pad', 96, py - 16, PAL.muted, { size: 17 });
    }
    plume(ctx, RX, BOT + 30, 60 + 40 * (R() / 2e4), cg);
    rocket(ctx, RX, TOP, BOT, W, NOSE, cr, { y1: T1, y2: T2, level: (m - (1 - FUEL) * M0()) / (FUEL * M0()), color: cg });
    /* the exhaust velocity, relative to the rocket, and the rocket's own velocity at its nose */
    const Le = 26 + 34 * (V() / 2500);
    arrow(ctx, RX, BOT + 38, RX, BOT + 38 + Le, cv, 5);
    text(ctx, 'v_e = ' + sciT(V()) + ' m/s', RX + 52, BOT + 84, cv, { size: 20, weight: 600 });
    const Lv = v * KV;
    if (Lv > 6) arrow(ctx, RX, TOP - 8, RX, TOP - 8 - Lv, cv, 5);
    text(ctx, 'v = ' + commas(fmt(Math.max(0, v), 0)) + ' m/s', RX + 22, TOP - 30, cv, { size: 20, weight: 600 });
    /* what is left of the rocket */
    text(ctx, 'm = ' + sciT(m) + ' kg', 232, 330, cm, { size: 20, weight: 600, align: 'right' });
    text(ctx, done ? 'no fuel left' : 'fuel left ' + sciT(m - (1 - FUEL) * M0()) + ' kg', 232, 508, PAL.ink, { size: 18, align: 'right' });
    text(ctx, 'height ' + (hgt < 1000 ? fmt(hgt, 0) + ' m' : fmt(hgt / 1000, 1) + ' km'), 232, 150, PAL.muted, { size: 18, align: 'right' });

    /* the free-body diagram: one scale for both forces */
    const Lt = thrust * KF, Lw = weight * KF;
    arrow(ctx, FX, FY, FX, FY - Lt, cf, 5);
    arrow(ctx, FX, FY, FX, FY + Lw, cf, 5);
    dot(ctx, FX, FY, cr, true, 10);
    text(ctx, 'thrust ' + sciT(thrust) + ' N', FX, FY - Lt - 24, cf, { size: 20, weight: 600, align: 'center' });
    text(ctx, 'weight mg = ' + sciT(weight) + ' N', FX, FY + Lw + 26, cf, { size: 20, weight: 600, align: 'center' });
    if (onPad) text(ctx, 'the pad holds up the rest', FX, FY + Lw + 54, PAL.muted, { size: 17, align: 'center' });

    /* the graph: the acceleration against the time */
    const ax = axes(ctx, box, [0, TR], [ALO, AHI], { xl: 't (s)', yl: 'a (m/s\u00b2)', xc: C('time'), yc: ca, nx: 5, ny: 6, fx: (u) => fmt(u, 0), fy: (u) => fmt(u, 0) });
    const { X, Y } = ax;
    line(ctx, box.l, Y(0), box.r, Y(0), alpha(PAL.ink, 0.35), 2);
    ctx.save(); ctx.beginPath(); ctx.rect(box.l, box.t - 2, box.r - box.l + 2, box.b - box.t + 2); ctx.clip();
    if (tl > 0) { F.plot(ctx, ax, formula, alpha(ca, 0.5), { w: 3, x: [0, Math.min(tl, TR)], dash: [10, 10] }); curve(ctx, () => 0, 0, Math.min(tl, TR), X, Y, alpha(ca, 0.35), 5, 2); }
    curve(ctx, formula, tl, Math.min(T, TR), X, Y, alpha(ca, 0.35), 5, 120);
    if (tau > 1e-6) { curve(ctx, () => 0, 0, Math.min(tau, tl), X, Y, ca, 5, 2); if (tau > tl) curve(ctx, formula, tl, tau, X, Y, ca, 5, 120); }
    ctx.restore();
    /* liftoff and burnout, the two ends of the climb */
    dot(ctx, X(tl), Y(acc(tl)), ca, false, 10);
    const liftLeft = X(tl) + 250 > box.r;   /* no room to the right: above the zero line, clear of the dashed curve below it */
    text(ctx, tl > 0 ? 'leaves the pad at ' + fmt(tl, 0) + ' s' : fmt(formula(0), 2) + ' m/s\u00b2 at liftoff', X(tl) + (liftLeft ? -16 : 16), Y(0) + (liftLeft ? -22 : 34), ca, { size: 19, weight: 600, align: liftLeft ? 'right' : 'left' });
    const aT = formula(T), sEnd = fmt(aT, 1) + ' m/s\u00b2 at burnout';
    if (aT <= AHI) {
      dot(ctx, X(T), Y(aT), ca, done, 10);
      const wEnd = measure(ctx, sEnd, { size: 19, weight: 600 }), right = X(T) + 18 + wEnd < 1392;
      text(ctx, sEnd, X(T) + (right ? 18 : -18), Y(aT) - (right ? 0 : 32), ca, { size: 19, weight: 600, align: right ? 'left' : 'right' });
    } else text(ctx, sEnd, box.r - 8, box.t + 20, ca, { size: 19, weight: 600, align: 'right' });
    if (!done || aT > AHI) {
      pinned(ctx, box, X, Y, tau, a, ca, '');
    }

    topline(ctx, tau < 1e-9 && tl > 0 ? 'The thrust is less than the weight, so the rocket sits on the pad and burns fuel until it is light enough to lift.'
      : tau < 1e-9 ? 'At liftoff the thrust is only a little more than the weight, and the rocket starts up at $\\ka = ' + fmt(a, 2) + '\\ \\text{m/s}^2$.'
      : tau < tl ? 'After $\\kt = ' + fmt(tau, 0) + '\\ \\text{s}$ the rocket is still too heavy for its thrust and has not left the pad.'
      : done ? 'The fuel runs out after $\\kt = ' + fmt(T, 0) + '\\ \\text{s}$, with the rocket at its lightest and its acceleration greatest, $' + fmt(a, 1) + '\\ \\text{m/s}^2$.'
      : 'After $\\kt = ' + fmt(tau, 0) + '\\ \\text{s}$ the same thrust pushes a lighter rocket, and its acceleration is $' + fmt(a, 1) + '\\ \\text{m/s}^2$.');
    hits = [{ x: RX, y: 290, r: 60, name: 'the rocket' }, { x: RX, y: (T1 + T2) / 2, r: 80, name: 'the fuel tank, three quarters of the liftoff mass when full' }, { x: RX, y: BOT + 70, r: 44, name: 'the hot gas the rocket ejects' },
      { x: FX, y: FY, r: 40, name: 'free-body diagram of the rocket, both forces to one scale' }, { x: 300, y: py, r: 30, name: 'the launch pad' }];
    tex(d.readout, `\\ka = \\frac{\\kve}{\\km}\\;\\frac{\\kdm}{\\kdt} - \\kg = \\frac{${sciX(V())}\\ \\text{m/s}}{${sciX(m)}\\ \\text{kg}}(${sciX(R())}\\ \\text{kg/s}) - 9.80\\ \\text{m/s}^2 = ${fmt(formula(tau), 2)}\\ \\text{m/s}^2`
      + ` \\\\ \\kFthrust = \\kve\\,\\frac{\\kdm}{\\kdt} = (${sciX(V())}\\ \\text{m/s})(${sciX(R())}\\ \\text{kg/s}) = ${sciX(thrust)}\\ \\text{N}`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => burn() / 5), draw });
})();

/* =====================================================================
   SIM: the final velocity of a one-stage rocket and its mass ratio. The
   body's length stands for the liftoff mass, and the band at its top is
   what is left at burnout, to scale; the curve beside it is the logarithm
   that makes that band so thin. Opens on the text's escape from Earth:
   2.5 × 10³ m/s and a ratio of 88. A whole burn's result, so no clock.
===================================================================== */
(function () {
  const d = sim('sim-mass-ratio', 660);
  const ve = ctl(d.controls, { label: '\\kve', cls: 'velocity', min: 1, max: 4.5, step: 0.1, value: 2.5, unit: '\u00d7 10\u00b3 m/s', dec: 1, aria: 'exhaust velocity',
    detents: [{ v: 2.5, label: 'hot-gas limit' }] });
  const ratio = ctl(d.controls, { label: '\\kmo / \\kmr', cls: '', min: 1, max: 200, step: 1, value: 88, unit: '', dec: 0, aria: 'mass ratio',
    specials: [{ at: () => Math.exp(11.2 / ve.v), label: 'escape velocity' }] });
  const ESCAPE = 11.2;                                   /* × 10³ m/s, the text's value */
  /* fixed axes: 4.5 ln 200 = 23.8, so 0 to 200 by 0 to 25 × 10³ m/s, ticked every 5 */
  const box = { l: 700, r: 1330, t: 170, b: 540 }, RX = 210, TOP = 112, BOT = 560, W = 130, NOSE = 78, B1 = TOP + NOSE;
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const Rm = ratio.v, v = ve.v * Math.log(Rm), left = 100 / Rm, cr = F.ref('escape-rocket'), cv = C('velocity');

    /* the rocket: the body from B1 to BOT is the liftoff mass, the band at its top what is left */
    const keep = (BOT - B1) / Rm;
    rocket(ctx, RX, TOP, BOT, W, NOSE, cr, null);
    ctx.save(); ctx.fillStyle = alpha(PAL.muted, 0.28); ctx.fillRect(RX - W / 2 + 2, B1 + keep, W - 4, BOT - B1 - keep - 2);
    ctx.fillStyle = cr; ctx.fillRect(RX - W / 2, B1, W, Math.max(2, keep)); ctx.restore();
    if (Rm > 1) vbracket(ctx, RX + W / 2 + 26, B1 + keep, BOT, PAL.ink, 'fuel, ' + fmt(100 - left, 1) + '%', 1);
    const ly = B1 + Math.min(keep / 2, 150);
    line(ctx, RX + W / 2 + 8, ly, RX + W / 2 + 62, ly - 50, alpha(PAL.ink, 0.4), 2);
    text(ctx, 'left at burnout', RX + W / 2 + 70, ly - 64, cr, { size: 20, weight: 600 });
    text(ctx, 'm_r = m_0/' + fmt(Rm, 0) + ' = ' + fmt(left, 1) + '%', RX + W / 2 + 70, ly - 38, cr, { size: 20, weight: 600 });
    text(ctx, 'whole body: liftoff mass m_0', RX, BOT + 62, PAL.muted, { size: 17, align: 'center' });

    /* the graph: the final velocity against the mass ratio */
    const ax = axes(ctx, box, [0, 200], [0, 25], { xl: 'mass ratio m_0 / m_r', yl: 'v (10\u00b3 m/s)', xc: PAL.ink, yc: cv, nx: 4, ny: 5, fx: (u) => fmt(u, 0), fy: (u) => fmt(u, 0) });
    const { X, Y } = ax;
    line(ctx, box.l, Y(ESCAPE), box.r, Y(ESCAPE), PAL.muted, 3, [10, 10]);
    legend(ctx, ax, [{ s: 'escape velocity, 11.2 \u00d7 10\u00b3 m/s', color: PAL.muted, w: 3, dash: [10, 10] }], { corner: 'above' });
    curve(ctx, (r) => ve.v * Math.log(r), 1, 200, X, Y, cv, 5, 200);
    /* the ratio the text says drag and gravity demand, at its own exhaust velocity */
    if (Math.abs(ve.v - 2.5) < 0.01) {
      dot(ctx, X(180), Y(2.5 * Math.log(180)), cv, false, 8);
      text(ctx, 'm_0/180, what drag and gravity demand', X(180) + 6, Y(2.5 * Math.log(180)) - 30, PAL.ink, { size: 17, align: 'right', bg: PAL.panel });
    }
    line(ctx, X(Rm), Y(v), X(Rm), box.b, cv, 2, [4, 8]);
    dot(ctx, X(Rm), Y(v), cv, true, 9);
    const lx = X(Rm) + 190 > box.r;
    text(ctx, fmt(v, 1) + ' \u00d7 10\u00b3 m/s', X(Rm) + (lx ? -14 : 14), Y(v) + 28, cv, { size: 19, weight: 600, align: lx ? 'right' : 'left', bg: PAL.panel });

    topline(ctx, Rm <= 1 ? 'With no fuel the rocket gains no velocity.'
      : 'A rocket that is ' + fmt(100 - left, 1) + '% fuel at liftoff ' + (v >= ESCAPE - 0.05 ? 'reaches' : 'gains only') + ' $\\kv = ' + fmt(v, 1) + ' \\times 10^3\\ \\text{m/s}$' + (v >= ESCAPE - 0.05 ? ', enough to escape Earth.' : '.'));
    hits = [{ x: RX, y: (B1 + BOT) / 2, r: 110, name: 'the rocket: the length of its body stands for its liftoff mass' }, { x: X(Rm), y: Y(v), r: 24, name: 'final velocity at this mass ratio' }];
    tex(d.readout, `\\kv = \\kve\\;\\text{ln}\\;\\frac{\\kmo}{\\kmr} = (${fmt(ve.v, 1)}\\times10^{3}\\ \\text{m/s})\\,\\text{ln}\\;${fmt(Rm, 0)} = ${fmt(v, 1)}\\times10^{3}\\ \\text{m/s}`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: () => {}, draw });
})();

};
