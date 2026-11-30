/* Figures for section 7.8 Work, Energy, and Power in Humans. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.8'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, topline } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the two figures ---------- */
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* a number of kilojoules as the book writes one, to the nearest kilojoule with thousands marked */
const kj = (v) => commas(Math.round(v));
/* the same number inside math, where KaTeX wants the comma in a group of its own */
const tkj = (v) => kj(v).replace(/,/g, '{,}');
/* the time of day as a clock reads it */
function clock(h) {
  const tot = Math.min(1440, Math.max(0, Math.round(h * 60))), hh = Math.floor(tot / 60), mm = tot % 60;
  return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
}
/* a filled and outlined rectangle, which is how every share of an energy is drawn here */
function bar(ctx, x1, x2, y, h, fill, stroke, dash) {
  ctx.save();
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(x1, y, x2 - x1, h); }
  ctx.strokeStyle = stroke; ctx.lineWidth = 3; if (dash) ctx.setLineDash(dash);
  ctx.strokeRect(x1, y, x2 - x1, h); ctx.restore();
}

/* =====================================================================
   FIGURE 7.23: where the food energy goes, as the book draws it (food
   energy on the left, arrows to work, thermal energy and stored fat on
   the right), with every box and every arrow as tall as its energy. When
   the body spends more than it eats, the fat moves to the left and
   becomes a second source. No time runs in it, so it is still.
===================================================================== */
(function () {
  const d = sim('sim-food-energy', 600);
  const Ee = ctl(d.controls, { label: '\\kE_{\\text{food}}', cls: 'energy', min: 6000, max: 18000, step: 100, value: 13000, unit: 'kJ', dec: 0, aria: 'food energy eaten today' });
  const Ei = ctl(d.controls, { label: '\\kE_{\\text{used}}', cls: 'energy', key: 'energy-2', min: 6000, max: 18000, step: 100, value: 12000, unit: 'kJ', dec: 0, aria: 'energy the body uses today' });
  const ef = ctl(d.controls, { label: '\\text{Eff}', cls: '', min: 2, max: 25, step: 1, value: 10, unit: '%', dec: 0, aria: 'efficiency with which the body does useful work' });
  /* eating exactly what the body uses stores no fat and draws on none */
  Ee.mark([{ at: () => Ei.v, label: 'balance' }]); Ei.mark([{ at: () => Ee.v, label: 'balance' }]);
  /* one scale for every energy: 18,000 kJ and two gaps fit between the headline and the foot of the canvas */
  const K = 0.022, GAP = 30, CY = 344, SL = 270, SR = 450, TL = 790, TIP = 808, TR = 848, LX = 866;
  let hits = [];
  F.hover(d.stage, () => hits);
  function box(ctx, x1, x2, y, h, a, ce, name) {
    bar(ctx, x1, x2, y, Math.max(h, 1), alpha(ce, a), ce);
    hits.push({ x: (x1 + x2) / 2, y: y + h / 2, r: Math.max(20, Math.min(h, x2 - x1) / 2), name });
  }
  /* an arrow as tall as the energy it carries, from a slice of a source to a slice of a destination */
  function flow(ctx, ya, yb, h, a, ce) {
    const xm = (SR + TL) / 2, hh = Math.max(h, 1.5);
    ctx.save(); ctx.fillStyle = alpha(ce, a); ctx.beginPath();
    ctx.moveTo(SR, ya); ctx.bezierCurveTo(xm, ya, xm, yb, TL, yb);
    ctx.lineTo(TL, yb - Math.min(8, hh)); ctx.lineTo(TIP, yb + hh / 2); ctx.lineTo(TL, yb + hh + Math.min(8, hh)); ctx.lineTo(TL, yb + hh);
    ctx.bezierCurveTo(xm, yb + hh, xm, ya + hh, SR, ya + hh); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const E = Ee.v, Ein = Ei.v, eff = ef.v / 100, ce = C('energy');
    const Wout = eff * Ein, therm = Ein - Wout, fat = E - Ein, grams = Math.abs(fat) / 39;
    const store = fat > 40, burn = fat < -40;
    hits = [];
    /* the two columns, each centred on the same line */
    const hl = E * K + (burn ? GAP + -fat * K : 0), hr = Ein * K + GAP + (store ? GAP + fat * K : 0);
    const yl = CY - hl / 2, yr = CY - hr / 2;
    const yW = yr, yT = yW + Wout * K + GAP, yF = yT + therm * K + GAP, yB = yl + E * K + GAP;
    /* the arrows first, so that the boxes and their names sit on top */
    flow(ctx, yl, yW, Wout * K, 0.8, ce);
    flow(ctx, yl + Wout * K, yT, (burn ? E - Wout : therm) * K, 0.3, ce);
    if (store) flow(ctx, yl + Ein * K, yF, fat * K, 0.14, ce);
    if (burn) flow(ctx, yB, yT + (E - Wout) * K, -fat * K, 0.3, ce);
    /* what goes in */
    box(ctx, SL, SR, yl, E * K, 0.4, ce, 'the food energy eaten today');
    text(ctx, 'food energy', (SL + SR) / 2, yl + E * K / 2 - 15, PAL.ink, { size: 21, align: 'center' });
    text(ctx, kj(E) + ' kJ', (SL + SR) / 2, yl + E * K / 2 + 15, ce, { size: 22, weight: 600, align: 'center' });
    if (burn) {
      box(ctx, SL, SR, yB, -fat * K, 0.14, ce, 'the energy drawn from body fat');
      F.rich(ctx, ['from body fat ', [kj(-fat) + ' kJ', ce], ' = ', [fmt(grams, 0) + ' g', PAL.ink]], SR, yB + -fat * K + 26, { size: 20, align: 'right' });
    }
    F.vbracket(ctx, SL - 26, yl, yl + hl, ce, 'OE_i = ' + kj(E + (burn ? -fat : 0)) + ' kJ', -1, { size: 21 });
    /* where it goes */
    box(ctx, TIP, TR, yW, Wout * K, 0.8, ce, 'the useful work done on the outside world');
    F.rich(ctx, ['work ', [kj(Wout) + ' kJ', ce], ', so W_{nc} = ', ['−' + kj(Wout) + ' kJ', ce]], LX, yW + Wout * K / 2, { size: 20 });
    box(ctx, TIP, TR, yT, therm * K, 0.3, ce, 'the thermal energy the body gives off');
    F.rich(ctx, ['thermal energy ', [kj(therm) + ' kJ', ce]], LX, yT + therm * K / 2, { size: 20 });
    if (store) {
      box(ctx, TIP, TR, yF, fat * K, 0.14, ce, 'the energy stored as fat');
      F.rich(ctx, ['stored fat ', [kj(fat) + ' kJ', ce], ' = ', [fmt(grams, 0) + ' g', PAL.ink]], LX, yF + fat * K / 2, { size: 20 });
    }
    F.vbracket(ctx, 1178, yT, yr + hr, ce, 'OE_f = ' + kj(therm + (store ? fat : 0)) + ' kJ', 1, { size: 21 });
    /* the headline and the readout */
    topline(ctx, !store && !burn
      ? 'You eat ' + kj(E) + ' kJ and use the same, so no fat is stored and none is used.'
      : store
        ? 'You eat ' + kj(E) + ' kJ and use ' + kj(Ein) + ' kJ, so ' + kj(fat) + ' kJ is stored as ' + fmt(grams, 0) + ' g of fat.'
        : 'You eat ' + kj(E) + ' kJ and use ' + kj(Ein) + ' kJ, so ' + kj(-fat) + ' kJ comes from ' + fmt(grams, 0) + ' g of body fat.');
    const OEi = E + (burn ? -fat : 0), OEf = OEi - Wout;
    tex(d.readout, `\\kOEi + \\kWnc = ${tkj(OEi)}\\ \\text{kJ} + (-${tkj(Wout)}\\ \\text{kJ}) = ${tkj(OEf)}\\ \\text{kJ} = \\kOEf`
      + (store || burn ? ` \\\\ \\text{fat ${store ? 'gain' : 'loss'}} = (${tkj(Math.abs(fat))}\\ \\text{kJ})\\left(\\frac{1.0\\ \\text{g fat}}{39\\ \\text{kJ}}\\right) = ${fmt(grams, 0)}\\ \\text{g}` : ''));
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: a day's energy budget, built from the rates of Table 7.5. The
   power steps between the rates for sleeping, for sitting in class, for
   cycling and for sitting at rest, each block of the graph is one
   activity's power times its hours, and the area fills as the day runs.
   The energy accumulates as a clock runs, so the figure moves.
===================================================================== */
(function () {
  const d = sim('sim-day', 690);
  const sl = ctl(d.controls, { label: '\\kt_{\\text{sleep}}', cls: 'time', min: 4, max: 12, step: 0.5, value: 8, unit: 'h', dec: 1, onInput: reset, aria: 'hours asleep' });
  const cl = ctl(d.controls, { label: '\\kt_{\\text{class}}', cls: 'time', min: 0, max: 8, step: 0.5, value: 6, unit: 'h', dec: 1, onInput: reset, aria: 'hours sitting in class' });
  const cy = ctl(d.controls, { label: '\\kt_{\\text{cycle}}', cls: 'time', min: 0, max: 4, step: 0.5, value: 1, unit: 'h', dec: 1, onInput: reset, aria: 'hours cycling' });
  const cyc = cycle(() => 24, 1.2);                  /* one day per loop, five real seconds long */
  function reset() { cyc.reset(); }
  /* power to 500 W (cycling is 400 W, the largest rate used); the bar to 18,000 kJ (the costliest day the sliders allow is 16,459 kJ) */
  const BOX = { l: 200, r: 1330, t: 128, b: 478 }, PMAX = 500;
  const BARY = 582, BARH = 44, EMAX = 18000, TYPICAL = 12000;
  const Xe = (e) => BOX.l + (e / EMAX) * (BOX.r - BOX.l);
  /* the day as the sliders lay it out: sleep, then class, then cycling, then whatever is left sitting at rest */
  function day() {
    const runs = [{ name: 'sleeping', P: 83, h: sl.v }, { name: 'sitting in class', P: 210, h: cl.v }, { name: 'cycling', P: 400, h: cy.v }];
    const used = runs.reduce((s, r) => s + r.h, 0);
    runs.push({ name: 'sitting at rest', P: 120, h: Math.max(0, 24 - used) });
    let t = 0;
    return runs.filter((r) => r.h > 0.01).map((r) => { const b = { ...r, t0: t, t1: t + r.h, kJ: r.P * r.h * 3.6 }; t = b.t1; return b; });
  }
  /* the energy spent by the hour h, in kilojoules */
  const spentBy = (runs, h) => runs.reduce((s, r) => s + r.P * Math.max(0, Math.min(r.h, h - r.t0)) * 3.6, 0);
  const runAt = (runs, h) => runs.find((r) => h < r.t1) ?? runs[runs.length - 1];
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const runs = day(), now = Math.min(24, cyc.now()), here = runAt(runs, Math.min(23.999, now));
    const spent = spentBy(runs, now), total = spentBy(runs, 24), ce = C('energy'), cp = C('power'), ct = C('time');
    hits = [];
    /* the graph: the power against the hour of the day, whose area up to now is the energy spent */
    const { X, Y } = F.axes(ctx, BOX, [0, 24], [0, PMAX], {
      xl: 'hour of the day', xc: ct, yl: 'power (W)', yc: cp, nx: 6, ny: 5, fx: (v) => fmt(v, 0), fy: (v) => fmt(v, 0),
    });
    runs.forEach((r, i) => {
      if (now > r.t0) { ctx.save(); ctx.fillStyle = alpha(ce, 0.26); ctx.fillRect(X(r.t0), Y(r.P), X(Math.min(r.t1, now)) - X(r.t0), Y(0) - Y(r.P)); ctx.restore(); }
      if (i) line(ctx, X(r.t0), Y(0), X(r.t0), Y(Math.min(r.P, runs[i - 1].P)), alpha(PAL.ink, 0.3), 2, [4, 8]);
    });
    runs.forEach((r, i) => {
      line(ctx, X(r.t0), Y(r.P), X(r.t1), Y(r.P), cp, 5);
      if (i) line(ctx, X(r.t0), Y(runs[i - 1].P), X(r.t0), Y(r.P), cp, 5);
    });
    /* each block's name and its power times its hours, above its step; a block too narrow for that keeps its energy, or its hover name alone */
    runs.forEach((r) => {
      const x0 = X(r.t0), x1 = X(r.t1), w = x1 - x0, y = Y(r.P);
      const parts = [[r.P + ' W', cp], ' × ', [fmt(r.h, 1) + ' h', ct], ' = ', [kj(r.kJ) + ' kJ', ce]];
      const full = F.measure(ctx, r.P + ' W × ' + fmt(r.h, 1) + ' h = ' + kj(r.kJ) + ' kJ', { size: 18, weight: 600 });
      const top = r.P === 400;
      hits.push({ x: (x0 + x1) / 2, y: (y + Y(0)) / 2, r: Math.max(16, Math.min(w, Y(0) - y) / 2), name: r.name + ', ' + r.P + ' W for ' + fmt(r.h, 1) + ' h' });
      if (w >= full + 16 || top) {
        const cx = Math.max(BOX.l + full / 2 + 8, Math.min(BOX.r - full / 2 - 8, (x0 + x1) / 2));
        text(ctx, r.name, cx, y - 52, PAL.ink, { size: 18, align: 'center' });
        F.rich(ctx, parts, cx, y - 27, { size: 18, align: 'center' });
      } else if (w >= 96) text(ctx, kj(r.kJ) + ' kJ', (x0 + x1) / 2, y - 27, ce, { size: 18, weight: 600, align: 'center' });
    });
    if (now < 24) line(ctx, X(now), Y(here.P), X(now), BOX.b, PAL.ink, 2, [4, 8]);
    if (now < 24) dot(ctx, X(now), Y(here.P), cp, true, 9);
    /* the bar: the day's running total, an activity to a segment, against a typical day's food energy */
    F.rich(ctx, ['energy spent by ' + clock(now) + ': ', [kj(spent) + ' kJ', ce]], BOX.l, BARY - 24, { size: 20 });
    bar(ctx, BOX.l, BOX.r, BARY, BARH, null, PAL.rule);
    let e0 = 0;
    runs.forEach((r) => {
      const e1 = e0 + r.kJ, upto = Math.min(e1, spent);
      if (upto > e0) bar(ctx, Xe(e0), Xe(upto), BARY, BARH, alpha(ce, 0.26), ce);
      hits.push({ x: (Xe(e0) + Xe(e1)) / 2, y: BARY + BARH / 2, r: Math.max(14, Math.min(BARH, Xe(e1) - Xe(e0)) / 2), name: r.name + ', ' + kj(r.kJ) + ' kJ' });
      e0 = e1;
    });
    line(ctx, Xe(TYPICAL), BARY - 12, Xe(TYPICAL), BARY + BARH + 12, PAL.ink, 3, [10, 10]);
    text(ctx, 'an average day’s food energy, 12,000 kJ', Xe(TYPICAL), BARY + BARH + 34, PAL.muted, { size: 18, align: 'center' });
    topline(ctx, now >= 24 ? 'The day is over, and it cost ' + kj(total) + ' kJ.' : 'At ' + clock(now) + ' you are ' + here.name + ', using ' + here.P + ' W.');
    /* the readout: the day's sum, and the oxygen it takes */
    tex(d.readout, `\\kE = \\sum \\kP\\kt = ${runs.map((r) => tkj(r.kJ) + '\\ \\text{kJ}').join(' + ')} = ${tkj(total)}\\ \\text{kJ}`
      + ` \\\\ \\text{oxygen} = \\frac{${tkj(total)}\\ \\text{kJ}}{20\\ \\text{kJ/L}} = ${tkj(total / 20)}\\ \\text{L}`);
  }
  register(d.fig, { update: (dt) => cyc.step(dt, () => 24 / 5), draw });
})();
};
