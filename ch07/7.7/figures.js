/* Figures for section 7.7 Power. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.7'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, vbracket, hbracket, axes } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const G = 9.80, HP = 746;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (n) => String(n).split('').map((ch) => SUP[ch] ?? ch).join('');
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
/* an energy or a power in joules or watts, to the whole unit as Example 7.11 prints them */
const whole = (x) => String(Math.round(x));
/* money in a canvas string: the fullwidth sign, since two plain ones in a headline would open a TeX run */
const money = (x) => '＄' + x.toFixed(2);

/* =====================================================================
   FIGURE 7.21: the woman running up the stairs (Example 7.11). The scene
   is the book's: she starts from rest at the foot and reaches the top at
   v_f. The graph beside it plots the work she has done against the time,
   so her power is the slope of her line, read against rays of ½, 1 and
   2 hp. A change of time slides the end of the line along the same
   level of work. Finite motion, so it gets the scrubber.
===================================================================== */
(function () {
  const d = sim('sim-stairs', 640);
  const m = ctl(d.controls, { label: '\\km', cls: 'mass', min: 40, max: 100, step: 1, value: 60, unit: 'kg', dec: 1, onInput: reset, aria: 'her mass' });
  const h = ctl(d.controls, { label: '\\kh', cls: 'position', min: 1, max: 4, step: 0.25, value: 3, unit: 'm', dec: 2, onInput: reset, aria: 'height of the stairs' });
  const T = ctl(d.controls, { label: '\\kt', cls: 'time', min: 1.5, max: 8, step: 0.25, value: 3.5, unit: 's', dec: 2, onInput: reset, aria: 'the time she takes' });
  const vf = ctl(d.controls, { label: '\\kvf', cls: 'velocity', min: 0, max: 3, step: 0.1, value: 2, unit: 'm/s', dec: 2, onInput: reset, aria: 'her speed at the top' });
  const cy = cycle(() => T.v, 1.2);
  function reset() { cy.reset(); }
  /* one fixed scale, 86 units to the metre: the tallest stairs (4 m) with her 1.7 m on top stay under the headline */
  const SC = 86, x0 = 190, y0 = 570, LAND = 800, PS = (1.7 * SC) / F.silhouette.height(1);
  function stairs(ctx, rise, run, n) {
    const dx = run / n, dy = rise / n;
    const walk = (c) => { c.moveTo(x0, y0); for (let i = 0; i < n; i++) { c.lineTo(x0 + i * dx, y0 - (i + 1) * dy); c.lineTo(x0 + (i + 1) * dx, y0 - (i + 1) * dy); } c.lineTo(LAND, y0 - rise); };
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); walk(ctx); ctx.lineTo(LAND, y0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); walk(ctx); ctx.stroke(); ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const tau = cy.now(), done = tau >= T.v - 1e-9, f = clamp(tau / T.v, 0, 1);
    const KE = 0.5 * m.v * vf.v * vf.v, PE = m.v * G * h.v, W = KE + PE, P = W / T.v;
    const ce = C('energy'), cp = C('power'), cw = F.ref('woman');
    /* the stairs: risers of about 0.2 m, treads of 0.25 m */
    const n = Math.round(h.v / 0.2), rise = h.v * SC, run = n * 0.25 * SC, top = y0 - rise;
    line(ctx, 40, y0, LAND, y0, PAL.muted, 3);
    stairs(ctx, rise, run, n);
    /* where she starts, at rest, as the book draws her */
    const ghost = F.mixColor(cw, PAL.panel, 0.68);
    F.silhouette(ctx, { x: 110, y: y0, s: PS, pose: 'stand', color: tau < 1e-9 ? cw : ghost });
    text(ctx, 'v_0 = 0', 110, y0 + 30, C('velocity'), { size: 20, weight: 600, align: 'center' });
    /* she climbs: a foot on the tread above; at the top she runs on along the landing */
    const xl = x0 + run + 55;
    if (done) F.silhouette(ctx, { x: xl, y: top, s: PS, pose: 'run', phase: 0.2, color: cw });
    else F.silhouette(ctx, { x: xl, y: top, s: PS, pose: 'run', phase: 0.2, color: ghost });
    if (!done && tau >= 1e-9) {
      const tread = Math.min(n - 1, Math.floor(f * n)), sw = Math.sin(tau * 9), up = rise / n;
      F.silhouette(ctx, { x: x0 + f * run, y: y0 - ((tread + 1) * rise) / n, s: PS, pose: 'run', color: cw,
        feet: [{ x: 26 + 6 * sw, y: -up / PS }, { x: -24 - 6 * sw, y: 0 }], hands: [{ x: 30 + 14 * sw, y: -96 }, { x: -20 - 14 * sw, y: -92 }] });
    }
    /* the height of the stairs, inside the block as the book has it, and her speed at the top */
    vbracket(ctx, LAND - 30, y0, top, C('position'), 'h = ' + fmt(h.v, 2) + ' m', -1);
    if (vf.v > 0.05) {
      const ax = xl + 50, ay = top - 0.62 * 1.7 * SC;
      arrow(ctx, ax, ay, ax + vf.v * 30, ay, C('velocity'), 5);
      text(ctx, 'v_f = ' + fmt(vf.v, 2) + ' m/s', ax, ay - 26, C('velocity'), { size: 20, weight: 600 });
    }
    /* the graph: the work done against the time. Fixed axes: the time slider stops at 8 s and the
       most work the sliders ask for is ½ × 100 kg × (3 m/s)² + 100 kg × 9.80 m/s² × 4 m = 4370 J,
       so 0 to 12 s by 0 to 5000 J holds every case and leaves the right of the frame for the rays. */
    const box = { l: 905, r: 1255, t: 150, b: 500 }, TR = 12, WR = 5000;
    const { X, Y } = axes(ctx, box, [0, TR], [0, WR], { xl: 't (s)', xc: C('time'), yl: 'W (J)', yc: ce, nx: 4, ny: 5, fx: (v) => fmt(v, 0), fy: (v) => fmt(v, 0) });
    /* rays of constant power: every line through the origin with the same slope is the same power */
    [[0.5, '½ hp'], [1, '1 hp'], [2, '2 hp']].forEach(([k, s]) => {
      const p = k * HP, te = Math.min(TR, WR / p), we = p * te;
      line(ctx, X(0), Y(0), X(te), Y(we), alpha(cp, 0.55), 2, [10, 10]);
      if (te < TR - 0.01) text(ctx, s, X(te), box.t - 16, cp, { size: 17, align: 'center' });
      else text(ctx, s, box.r + 10, Y(we), cp, { size: 17 });
    });
    /* the level of the work, which the time does not move, and her line up to it */
    line(ctx, box.l, Y(W), box.r, Y(W), ce, 2, [4, 8]);
    /* its value in the margin, stepped clear of the ½ hp ray's name when the two meet */
    const yh = Y(0.5 * HP * TR), yw = Math.abs(Y(W) - yh) < 22 ? yh + 22 : Y(W);
    text(ctx, 'W = ' + whole(W) + ' J', box.r + 10, yw, ce, { size: 17, weight: 600 });
    line(ctx, X(0), Y(0), X(T.v), Y(W), ce, 5);
    line(ctx, X(T.v), Y(0), X(T.v), Y(W), PAL.muted, 2, [4, 8]);
    dot(ctx, X(0), Y(0), ce, false, 10);
    dot(ctx, X(T.v), Y(W), ce, false, 10);
    if (!done) dot(ctx, X(tau), Y(W * f), ce, true, 9);
    else dot(ctx, X(T.v), Y(W), ce, true, 10);
    /* her power beside the end of her line: below the level where there is room, above it near the axis, and left of the end near the frame's edge */
    const far = X(T.v) + 170 > box.r, low = Y(W) + 26 > box.b - 18;
    text(ctx, 'slope ' + whole(P) + ' W', far ? X(T.v) - 16 : X(T.v) + 16, far || low ? Y(W) - 26 : Y(W) + 26, cp, { size: 20, weight: 600, align: far ? 'right' : 'left', bg: PAL.panel });
    topline(ctx, 'She does ' + whole(W) + ' J of work in ' + fmt(T.v, 2) + ' s, a power output of ' + whole(P) + ' W.');
    tex(d.readout, `\\kP = \\frac{\\kW}{\\kt} = \\frac{\\tfrac{1}{2}\\km{\\kvf}^2 + \\km\\kg\\kh}{\\kt} = \\frac{${whole(KE)}\\ \\text{J} + ${whole(PE)}\\ \\text{J}}{${fmt(T.v, 2)}\\ \\text{s}} = ${whole(P)}\\ \\text{W}`
      + ` \\\\ ${whole(P)}\\ \\text{W} \\times \\frac{1\\ \\text{hp}}{746\\ \\text{W}} = ${fmt(P / HP, 2)}\\ \\text{hp}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T.v / 5), draw });
})();

/* =====================================================================
   SIM: Table 7.3 on one scale of powers of ten. Each row is a point, and
   the reader picks two rows: the distance between them along the scale
   is the factor between their powers, which the bracket and the readout
   state. Still: it answers its two choices.
===================================================================== */
(function () {
  const d = sim('sim-power-ladder', 664);
  /* the rows of Table 7.3 in the book's order: mantissa, exponent, the name, and a short name for the readout */
  const ROWS = [
    [5, 37, 'a supernova at its peak', 'supernova'], [1, 37, 'the Milky Way galaxy', 'galaxy'], [1, 28, 'the Crab Nebula pulsar', 'pulsar'],
    [4, 26, 'the Sun', 'Sun'], [4, 15, 'a volcanic eruption at its maximum', 'volcano'], [2, 12, 'a lightning bolt', 'lightning'],
    [3, 9, 'a nuclear power plant', 'plant'], [1, 8, 'an aircraft carrier', 'carrier'], [2, 6, 'a dragster', 'dragster'], [8, 4, 'a car', 'car'],
    [5, 3, 'a football player', 'player'], [4, 3, 'a clothes dryer', 'dryer'], [1, 2, 'a person at rest', 'person'],
    [6, 1, 'an incandescent light bulb', 'bulb'], [8, 0, 'the heart of a person at rest', 'heart'], [3, 0, 'an electric clock', 'clock'], [1, -3, 'a pocket calculator', 'calculator'],
  ].map(([mm, e, name, tag]) => ({ v: mm * 10 ** e, u: Math.log10(mm) + e, mm, e, name, tag }));
  /* a power as Table 7.3 prints it (100, 60, 8, 3 written out), for the canvas and for TeX */
  const plain = (r) => (r.e >= 0 && r.e <= 2 ? String(r.mm * 10 ** r.e) : (r.mm === 1 ? '' : r.mm + ' × ') + '10' + sup(r.e));
  const texP = (r) => (r.e >= 0 && r.e <= 2 ? String(r.mm * 10 ** r.e) : (r.mm === 1 ? '' : r.mm + ' \\times ') + `10^{${r.e}}`);
  /* a factor to two significant figures */
  const parts = (x) => { let e = Math.floor(Math.log10(x)), mm = Number((x / 10 ** e).toPrecision(2)); if (mm >= 10) { mm /= 10; e += 1; } return { mm, e }; };
  const small = (x) => String(Number(x.toPrecision(2)));
  const fac = (x) => { if (x >= 0.01 && x < 1000) return small(x); const { mm, e } = parts(x); return (mm === 1 ? '' : mm + ' × ') + '10' + sup(e); };
  const facTex = (x) => { if (x >= 0.01 && x < 1000) return small(x); const { mm, e } = parts(x); return (mm === 1 ? '' : mm + ' \\times ') + `10^{${e}}`; };
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const opts = ROWS.map((r, i) => ({ value: String(i), label: r.name }));
  const A = F.select(d.controls, { label: '\\text{compare}', options: opts, value: '3', key: 'row-a', aria: 'the first row of Table 7.3' });
  const B = F.select(d.controls, { label: '\\text{with}', options: opts, value: '6', key: 'row-b', aria: 'the second row of Table 7.3' });
  /* the scale: 10⁻⁴ W to 10³⁸ W, 18.5 units to the power of ten */
  const LO = -4, HI = 38, BL = 470, BR = 1247, X = (u) => BL + ((BR - BL) * (u - LO)) / (HI - LO);
  const TOP = 158, DY = 26, AX = 600;
  function draw() {
    const { ctx } = begin(d.c);
    const a = ROWS[+A.value], b = ROWS[+B.value], cp = C('power');
    const hi = a.v >= b.v ? a : b, lo = hi === a ? b : a, same = a === b;
    /* the scale, a faint line at every fifth power of ten */
    for (let k = LO + 4; k <= 35; k += 5) {
      line(ctx, X(k), TOP - 18, X(k), AX, PAL.rule, 1.5);
      text(ctx, '10' + sup(k) + ' W', X(k), AX + 30, PAL.muted, { size: 17, align: 'center' });
    }
    line(ctx, BL, AX, BR, AX, PAL.muted, 2);
    for (let k = LO; k <= HI; k++) line(ctx, X(k), AX, X(k), AX + (k % 5 === 0 ? 10 : 5), PAL.muted, 2);
    /* the gap between the two rows picked: drop lines from the bracket to their points */
    if (!same) {
      line(ctx, X(lo.u), 112, X(lo.u), TOP + ROWS.indexOf(lo) * DY, alpha(PAL.ink, 0.4), 2, [4, 8]);
      line(ctx, X(hi.u), 112, X(hi.u), TOP + ROWS.indexOf(hi) * DY, alpha(PAL.ink, 0.4), 2, [4, 8]);
      hbracket(ctx, X(lo.u), X(hi.u), 112, PAL.ink);
      text(ctx, '× ' + fac(hi.v / lo.v), clamp((X(lo.u) + X(hi.u)) / 2, BL + 60, BR - 20), 88, PAL.ink, { size: 22, weight: 600, align: 'center' });
    }
    /* one row to the entry: its name, a guide to its point, and the table's figure */
    ROWS.forEach((r, i) => {
      const x = X(r.u), y = TOP + i * DY, hot = r === a || r === b;
      text(ctx, r.name, BL - 22, y, hot ? PAL.ink : PAL.muted, { size: 17, align: 'right', weight: hot ? 600 : 400 });
      line(ctx, BL, y, x, y, hot ? alpha(cp, 0.5) : PAL.rule, hot ? 3 : 1.5);
      dot(ctx, x, y, hot ? cp : alpha(cp, 0.55), true, hot ? 9 : 6);
      text(ctx, plain(r) + ' W', x + 20, y, hot ? cp : PAL.muted, { size: 17, weight: hot ? 600 : 400, bg: PAL.panel });
    });
    topline(ctx, same ? 'Pick two different rows of Table 7.3.' : cap(hi.name) + ' puts out ' + fac(hi.v / lo.v) + ' times the power of ' + lo.name + '.');
    tex(d.readout, `\\frac{\\kP_{\\text{${a.tag}}}}{\\kP_{\\text{${b.tag}}}} = \\frac{${texP(a)}\\ \\text{W}}{${texP(b)}\\ \\text{W}} = ${facTex(a.v / b.v)}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: the energy an appliance takes as an area. Hours a day run along,
   power stands up, and the rectangle between them is the energy for one
   day; thirty of them at the price make the month's bill. The curve
   through the corner joins every power and time that cost the same, so
   a strong appliance run briefly sits beside a weak one left on. Opens
   on Example 7.12. Still: it answers its sliders and the dragged corner.
===================================================================== */
(function () {
  const d = sim('sim-bill', 600);
  const P = ctl(d.controls, { label: '\\kP', cls: 'power', min: 0.01, max: 2, step: 0.01, value: 0.2, unit: 'kW', dec: 3, aria: 'the power the appliance draws' });
  const HRS = ctl(d.controls, { label: '\\kt', cls: 'time', min: 0.25, max: 24, step: 0.25, value: 6, unit: 'h/d', dec: 2, aria: 'the hours it runs each day' });
  const PR = ctl(d.controls, { label: '\\text{price}', cls: '', key: 'price', min: 0.05, max: 0.4, step: 0.005, value: 0.12, fmt: (v) => '＄' + v.toFixed(3) + ' per kW·h', aria: 'the price of a kilowatt-hour' });
  const corner = F.drag(d, { x: HRS, y: P });
  const DAYS = 30, CLOCK = 0.003;     /* the month of Example 7.12; the 3 W of Table 7.3's electric clock, in kilowatts */
  function draw() {
    const { ctx } = begin(d.c);
    const ce = C('energy'), day = P.v * HRS.v, E = day * DAYS, cost = E * PR.v;
    /* fixed axes: the whole day, and 0 to 2 kW, the power slider's own range */
    const box = { l: 130, r: 1130, t: 130, b: 480 }, PMAX = 2;
    const ax = axes(ctx, box, [0, 24], [0, PMAX], { xl: 't (hours a day)', xc: C('time'), yl: 'P (kW)', yc: C('power'), nx: 4, ny: 4, fx: (v) => fmt(v, 0), fy: (v) => fmt(v, 1) });
    const { X, Y } = ax;
    /* curves of equal monthly cost at this price: P = cost / (price × 30 d × t) */
    const along = (c) => (t) => c / (PR.v * DAYS * t);
    let lastY = box.b, lastX = box.r + 60;
    [5, 10, 25, 50, 100, 200, 400].forEach((c) => {
      const f = along(c), t0 = c / (PR.v * DAYS * PMAX);
      if (t0 >= 23.5) return;
      F.plot(ctx, ax, f, alpha(PAL.ink, 0.35), { w: 2, x: [Math.max(t0, 0.05), 24] });
      const pe = f(24);
      if (pe <= PMAX) { if (lastY - Y(pe) >= 24) { text(ctx, money(c).replace('.00', '') + ' a month', box.r + 12, Y(pe), PAL.muted, { size: 17 }); lastY = Y(pe); } }
      else if (lastX - X(t0) >= 110) { text(ctx, money(c).replace('.00', ''), X(t0), box.t - 16, PAL.muted, { size: 17, align: 'center' }); lastX = X(t0); }
    });
    /* the day's energy: the rectangle of the power by the hours */
    ctx.save(); ctx.fillStyle = alpha(ce, 0.28); ctx.fillRect(X(0), Y(P.v), X(HRS.v) - X(0), Y(0) - Y(P.v)); ctx.restore();
    line(ctx, X(0), Y(P.v), X(HRS.v), Y(P.v), ce, 3); line(ctx, X(HRS.v), Y(P.v), X(HRS.v), Y(0), ce, 3);
    /* every power and time on this curve costs the same as the corner */
    F.plot(ctx, ax, along(cost), ce, { w: 4, dash: [10, 10], x: [Math.max(cost / (PR.v * DAYS * PMAX), 0.05), 24] });
    /* the electric clock of Table 7.3: on all day, and almost no area */
    dot(ctx, X(24), Y(CLOCK), PAL.ink, false, 8);
    text(ctx, 'a 3 W clock: ' + money(CLOCK * 24 * DAYS * PR.v), box.r + 18, Y(0), PAL.ink, { size: 17 });
    corner.draw(ctx, ax, ce);
    /* what the rectangle holds, beside its corner */
    const right = X(HRS.v) < box.r - 330, lx = right ? X(HRS.v) + 18 : X(HRS.v) - 18, ly = Math.max(Y(P.v) - 26, box.t + 18);
    F.rich(ctx, [[fmt(day, 2) + ' kW·h', ce, 600], ' a day, ', [money(cost), PAL.ink, 600], ' a month'], lx, ly, { size: 20, align: right ? 'left' : 'right', bg: PAL.panel });
    topline(ctx, 'Every power and time on the dashed curve costs ' + money(cost) + ' a month.');
    tex(d.readout, `\\kE = \\kP\\kt = (${fmt(P.v, 3)}\\ \\text{kW})(${fmt(HRS.v, 2)}\\ \\text{h/d})(30.0\\ \\text{d}) = ${fmt(E, 1)}\\ \\text{kW}\\cdot\\text{h}`
      + ` \\\\ \\text{cost} = (${fmt(E, 1)}\\ \\text{kW}\\cdot\\text{h})(\\text{＄}${PR.v.toFixed(3)}\\ \\text{per kW}\\cdot\\text{h}) = \\text{＄}${cost.toFixed(2)}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

};
