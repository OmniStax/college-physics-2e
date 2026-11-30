/* Figures for section 7.6 Conservation of Energy. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.6'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, topline, vbracket, hbracket, axes, runner, FONT } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) host.appendChild(el('small', null, small)); }

/* ---------- small helpers shared by the figures ---------- */
/* A row of one of the chapter's tables is a named state, not a quantity, so it is picked from a
   list by its name rather than reached by sliding an index (rule 26.1). The figure still reads
   the index it always read. */
function pickRow(host, o) {
  const c = F.select(host, { label: o.label, aria: o.aria, options: o.names.map((n, i) => ({ value: String(i), label: n })), value: String(o.value ?? 0), onInput: () => o.onInput?.() });
  return { get v() { return +c.value; }, set(x) { c.set(String(x)); } };
}
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (n) => String(n).split('').map((ch) => SUP[ch] ?? ch).join('');
const commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* a whole number of joules, grouped in threes, for a canvas label */
const J = (x) => commas(String(Math.round(x)));
/* the same for a KaTeX readout, where a comma inside a number needs bracing */
const Jtex = (x) => J(x).replace(/,/g, '{,}');
const G = 9.80;
/* a filled rectangle in the energy hue at the given opacity, outlined in that hue */
function band(ctx, x1, y1, x2, y2, a, dash) {
  ctx.save(); ctx.fillStyle = alpha(C('energy'), a); ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
  ctx.strokeStyle = C('energy'); ctx.lineWidth = 2; if (dash) ctx.setLineDash(dash);
  ctx.strokeRect(x1, y1, x2 - x1, y2 - y1); ctx.restore();
}
/* a quadrilateral band between two stacked levels, drawn across the graph */
function stack(ctx, X, Y, t0, t1, lo0, hi0, lo1, hi1, a) {
  ctx.save(); ctx.fillStyle = alpha(C('energy'), a);
  ctx.beginPath(); ctx.moveTo(X(t0), Y(lo0)); ctx.lineTo(X(t1), Y(lo1)); ctx.lineTo(X(t1), Y(hi1)); ctx.lineTo(X(t0), Y(hi0));
  ctx.closePath(); ctx.fill(); ctx.restore();
}

/* =====================================================================
   SIM: the energy account of a climb. The section's own example of other
   energy is the person who eats, so a 60.0-kg person walks up a flight of
   stairs and the two sides of the general equation stand beside her as
   two columns of one height: what she had at the bottom, and what that
   has become by now. The climb has a time in it, so the figure loops
   once per climb and gets the transport.
===================================================================== */
(function () {
  const d = sim('sim-account', 560);
  const H = ctl(d.controls, { label: '\\kh', cls: 'position', min: 1, max: 4, step: 0.5, value: 3, unit: 'm', dec: 1, onInput: reset, aria: 'height of the stairs' });
  const E = ctl(d.controls, { label: '\\text{Eff}', cls: '', min: 15, max: 25, step: 1, value: 20, unit: '%', dec: 0, onInput: reset, aria: 'efficiency of the body' });
  /* 60.0 kg and 3.00 m are the stairs of the chapter's own climber (Example 7.11). She walks at a
     steady 1.0 m/s up stairs that rise at 30 degrees, so she gains height at 0.50 m/s. */
  const M = 60, V = 1.0, SIN = 0.5;
  const T = () => H.v / (V * SIN);
  const cy = cycle(T, 1.2);
  function reset() { cy.reset(); }
  /* every energy in units of 10 J, whole, so that the parts shown add up to the total shown */
  function state(tau) {
    const f = Math.min(1, Math.max(0, tau / T())), u = (x) => Math.round(x / 10);
    const ke = u(0.5 * M * V * V), peAll = M * G * H.v, food = u(peAll / (E.v / 100));
    const pe = u(peAll * f), chem = u((peAll / (E.v / 100)) * (1 - f)), total = ke + food;
    return { f, y: H.v * f, ke, pe, chem, th: total - ke - pe - chem, food, total };
  }
  const kj = (n) => fmt(n / 100, 2), KJ = (n) => kj(n) + ' kJ';
  /* the scene's one scale: 72 units to the metre, risers of 0.25 m */
  const PX = 72, X0 = 110, YB = 510, RISE = 0.25 * PX, TREAD = RISE / Math.tan(Math.PI / 6), PS = (1.7 * PX) / 150;
  function draw() {
    const { ctx } = begin(d.c);
    const tau = cy.now(), done = tau >= T() - 1e-9, s = state(tau), N = Math.round(H.v * 4);
    const lx = (L) => X0 + TREAD * (L - 0.5), ly = (L) => YB - RISE * L, yTop = ly(N);
    /* ---- the stairs, to scale ---- */
    line(ctx, X0, yTop, 690, yTop, PAL.rule, 2, [10, 10]);
    line(ctx, 40, YB, 690, YB, PAL.rule, 2, [10, 10]);
    ctx.save(); ctx.beginPath(); ctx.moveTo(40, YB); ctx.lineTo(X0, YB);
    for (let i = 1; i <= N; i++) { ctx.lineTo(X0 + TREAD * (i - 1), ly(i)); ctx.lineTo(X0 + TREAD * i, ly(i)); }
    ctx.lineTo(700, yTop); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
    /* ---- the climber: one foot planted on the step above while the other swings past it ---- */
    const u = s.f * N, L = Math.min(N, Math.max(1, Math.ceil(u - 1e-9))), p = Math.min(1, Math.max(0, u - (L - 1)));
    const ox = lx(u) + 0.3 * TREAD, oy = ly(u);
    const toX = L < N ? lx(L + 1) : lx(N) + 0.45 * TREAD, toY = L < N ? ly(L + 1) : ly(N);
    const stance = { x: (lx(L) - ox) / PS, y: (ly(L) - oy) / PS };
    const swing = { x: (lx(L - 1) + (toX - lx(L - 1)) * p - ox) / PS, y: (ly(L - 1) + (toY - ly(L - 1)) * p - oy) / PS - 12 * Math.sin(Math.PI * p) };
    if (done) F.silhouette(ctx, { x: lx(N) + 0.2 * TREAD, y: yTop, s: PS, pose: 'stand', color: F.ref('climber') });
    else F.silhouette(ctx, { x: ox, y: oy, s: PS, pose: 'walk', color: F.ref('climber'), phase: ((L % 2) + p) / 2, feet: L % 2 ? [stance, swing] : [swing, stance] });
    /* her steady speed, along the stairs */
    if (!done) {
      const ax = ox + 40, ay = oy - 0.62 * 150 * PS;
      arrow(ctx, ax, ay, ax + 70, ay - 70 * Math.tan(Math.PI / 6), C('velocity'), 5);
      text(ctx, fmt(V, 1) + ' m/s', ax + 20, ay - 64, C('velocity'), { weight: 600, size: 20, align: 'center' });
    }
    /* the height gained so far */
    if (s.y > 0.02) vbracket(ctx, 712, YB - s.y * PX, YB, C('position'), fmt(s.y, 1) + ' m', 1);
    text(ctx, 't = ' + fmt(tau, 1) + ' s', 60, 136, C('time'), { weight: 600, size: 24 });
    /* ---- the two sides of the equation, as two columns on one fixed scale ----
       The hungriest climb the sliders reach is 60.0 kg × 9.80 m/s² × 4.0 m / 0.15 = 15.7 kJ, so the
       axis runs 0 to 16 kJ, ticked every 4 kJ, and never moves. */
    const box = { l: 856, r: 1350, t: 140, b: 440 };
    const { Y } = axes(ctx, box, [0, 1], [0, 16], { yl: 'energy (kJ)', yc: C('energy'), nx: 0, ny: 4, fy: (v) => fmt(v, 0) });
    const A = [882, 1002], B = [1082, 1202], yv = (n) => Y(n / 100);
    const seg = (c, lo, hi, a) => { if (hi > lo) band(ctx, c[0], yv(hi), c[1], yv(lo), a); };
    seg(A, 0, s.ke, 0.95); seg(A, s.ke, s.total, 0.15);
    seg(B, 0, s.ke, 0.95); seg(B, s.ke, s.ke + s.pe, 0.7); seg(B, s.ke + s.pe, s.ke + s.pe + s.th, 0.4); seg(B, s.ke + s.pe + s.th, s.total, 0.15);
    line(ctx, A[0] - 14, yv(s.total), B[1] + 14, yv(s.total), C('energy'), 3, [10, 10]);
    text(ctx, 'total ' + KJ(s.total), (A[1] + B[0]) / 2, yv(s.total) - 20, C('energy'), { size: 18, weight: 600, align: 'center', bg: PAL.panel });
    /* the first column holds one thing worth naming */
    text(ctx, 'chemical', (A[0] + A[1]) / 2, (yv(s.ke) + yv(s.total)) / 2 - 11, PAL.ink, { size: 17, align: 'center' });
    text(ctx, KJ(s.food), (A[0] + A[1]) / 2, (yv(s.ke) + yv(s.total)) / 2 + 11, C('energy'), { size: 17, align: 'center', weight: 600 });
    /* the second column's four, each beside its band and stepped clear of the one below */
    const rows = [['kinetic', s.ke, 0, s.ke], ['potential', s.pe, s.ke, s.ke + s.pe], ['thermal', s.th, s.ke + s.pe, s.ke + s.pe + s.th], ['chemical', s.chem, s.ke + s.pe + s.th, s.total]];
    let last = box.b + 14;
    rows.forEach(([name, val, lo, hi]) => {
      const mid = (yv(lo) + yv(hi)) / 2, y = Math.min(mid, last - 25); last = y;
      line(ctx, B[1] + 2, mid, B[1] + 14, y, alpha(PAL.ink, 0.4), 2);
      F.rich(ctx, [name + ' ', [KJ(val), C('energy')]], B[1] + 20, y, { size: 18 });
    });
    text(ctx, 'at the bottom', (A[0] + A[1]) / 2, box.b + 28, PAL.ink, { size: 18, align: 'center' });
    text(ctx, 'KE_i + PE_i + OE_i', (A[0] + A[1]) / 2, box.b + 56, PAL.muted, { size: 17, align: 'center' });
    text(ctx, done ? 'at the top' : 'at ' + fmt(tau, 1) + ' s', (B[0] + B[1]) / 2, box.b + 28, PAL.ink, { size: 18, align: 'center' });
    text(ctx, 'KE_f + PE_f + OE_f', (B[0] + B[1]) / 2, box.b + 56, PAL.muted, { size: 17, align: 'center' });
    topline(ctx, (done ? 'At the top, ' + fmt(H.v, 1) + ' m up, ' : 'After ' + fmt(tau, 1) + ' s she is ' + fmt(s.y, 1) + ' m up: ')
      + KJ(s.food - s.chem) + ' of food energy has become ' + KJ(s.pe) + ' of potential energy and ' + KJ(s.th) + ' of thermal energy.');
    const u2 = (n) => kj(n) + '\\ \\text{kJ}';
    tex(d.readout, `\\kKEi + \\kPEi + \\kWnc + \\kOEi = ${u2(s.ke)} + 0\\ \\text{kJ} + 0\\ \\text{kJ} + ${u2(s.food)} = ${u2(s.total)} \\\\ `
      + `\\kKEf + \\kPEf + \\kOEf = ${u2(s.ke)} + ${u2(s.pe)} + ${u2(s.chem + s.th)} = ${u2(s.total)}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T() / 5), draw });
})();

/* =====================================================================
   SIM: the ladder of Table 7.1. Every energy of the table stands on one
   logarithmic ladder; two are chosen, and the stretch between them is
   opened out underneath with what lies there named. A list of energies
   has no time in it, so the figure is still.
===================================================================== */
(function () {
  const d = sim('sim-ladder', 500);
  /* name, mantissa, exponent, and the value exactly as the book prints it */
  const ROW = [
    ['the Big Bang', 1, 68, '10⁶⁸'],
    ['the energy released in a supernova', 1, 44, '10⁴⁴'],
    ['fusion of all the hydrogen in Earth’s oceans', 1, 34, '10³⁴'],
    ['annual world energy use', 4, 20, '4 × 10²⁰'],
    ['a large fusion bomb (9 megaton)', 3.8, 16, '3.8 × 10¹⁶'],
    ['1 kg of hydrogen, fused to helium', 6.4, 14, '6.4 × 10¹⁴'],
    ['1 kg of uranium, by nuclear fission', 8.0, 13, '8.0 × 10¹³'],
    ['a Hiroshima-size fission bomb (10 kiloton)', 4.2, 13, '4.2 × 10¹³'],
    ['a 90,000-metric ton aircraft carrier at 30 knots', 1.1, 10, '1.1 × 10¹⁰'],
    ['1 barrel of crude oil', 5.9, 9, '5.9 × 10⁹'],
    ['1 ton of TNT', 4.2, 9, '4.2 × 10⁹'],
    ['1 gallon of gasoline', 1.2, 8, '1.2 × 10⁸'],
    ['daily home electricity use in a developed country', 7, 7, '7 × 10⁷'],
    ['the recommended daily adult food intake', 1.2, 7, '1.2 × 10⁷'],
    ['a 1000-kg car at 90 km/h', 3.1, 5, '3.1 × 10⁵'],
    ['1 g of fat (9.3 kcal)', 3.9, 4, '3.9 × 10⁴'],
    ['an ATP hydrolysis reaction', 3.2, 4, '3.2 × 10⁴'],
    ['1 g of carbohydrate (4.1 kcal)', 1.7, 4, '1.7 × 10⁴'],
    ['1 g of protein (4.1 kcal)', 1.7, 4, '1.7 × 10⁴'],
    ['a tennis ball at 100 km/h', 2.2, 1, '22'],
    ['a mosquito at 0.5 m/s', 1.3, -6, '1.3 × 10⁻⁶'],
    ['a single electron in a TV tube beam', 4.0, -15, '4.0 × 10⁻¹⁵'],
    ['breaking one DNA strand', 1, -19, '10⁻¹⁹'],
  ];
  const A = pickRow(d.controls, { label: '\\text{compare}', aria: 'the row of Table 7.1 to mark', names: ROW.map((r) => r[0]), value: 11 });
  const B = pickRow(d.controls, { label: '\\text{with}', aria: 'the row of Table 7.1 to compare it with', names: ROW.map((r) => r[0]), value: 14 });
  const LO = -20, HI = 70, L = 100, R = 1300, YT = 150, YZ = 356;
  const pos = (r) => r[2] + Math.log10(r[1]);
  const X = (e) => L + ((R - L) * (e - LO)) / (HI - LO);
  function ratio(x) {
    if (x < 1000) return fmt(x, x < 10 ? 2 : 0);
    const e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e);
    return fmt(m, 1) + ' × 10' + sup(e);
  }
  function ratioTex(x) {
    if (x < 1000) return fmt(x, x < 10 ? 2 : 0);
    const e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e);
    return fmt(m, 1) + ' \\times 10^{' + e + '}';
  }
  /* the stretch opened out: whole powers of ten, one clear of each chosen row, at least four wide */
  function windowOf(pa, pb) {
    let lo = Math.floor(Math.min(pa, pb)) - 1, hi = Math.ceil(Math.max(pa, pb)) + 1;
    while (hi - lo < 4) { hi++; if (hi - lo < 4) lo--; }
    return [lo, hi];
  }
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const a = ROW[A.v], b = ROW[B.v], pa = pos(a), pb = pos(b);
    const va = a[1] * Math.pow(10, a[2]), vb = b[1] * Math.pow(10, b[2]);
    const [wl, wh] = windowOf(pa, pb), Z = (e) => L + ((R - L) * (e - wl)) / (wh - wl);
    hits = [];
    /* ---- the whole ladder, a tick to two powers of ten ---- */
    ctx.save(); ctx.fillStyle = alpha(C('energy'), 0.16); ctx.fillRect(X(wl), YT - 18, X(wh) - X(wl), 36); ctx.restore();
    line(ctx, X(wl), YT + 18, L, YZ - 14, PAL.rule, 2); line(ctx, X(wh), YT + 18, R, YZ - 14, PAL.rule, 2);
    line(ctx, X(LO), YT, X(HI), YT, PAL.ink, 3);
    for (let e = LO; e <= HI; e += 2) {
      const big = (e - LO) % 10 === 0;
      line(ctx, X(e), YT - (big ? 12 : 6), X(e), YT + (big ? 12 : 6), PAL.ink, 2);
      if (big) text(ctx, '10' + sup(e), X(e), YT + 34, PAL.muted, { size: 17, align: 'center' });
    }
    text(ctx, 'J', X(HI) + 34, YT + 34, PAL.muted, { size: 17 });
    ROW.forEach((r) => { dot(ctx, X(pos(r)), YT, PAL.muted, true, 5); hits.push({ x: X(pos(r)), y: YT, r: 12, name: r[0] + ', ' + r[3] + ' J' }); });
    [[22, 'left', 'breaking one DNA strand'], [3, 'center', 'annual world energy use'], [1, 'center', 'a supernova'], [0, 'right', 'the Big Bang']].forEach(([i, align, s]) => {
      const x = X(pos(ROW[i])); line(ctx, x, YT - 12, x, YT - 30, PAL.muted, 2);
      text(ctx, s, x + (align === 'left' ? -8 : align === 'right' ? 8 : 0), YT - 44, PAL.muted, { size: 17, align });
    });
    dot(ctx, X(pb), YT, C('energy'), false, 9); dot(ctx, X(pa), YT, C('energy'), true, 9);
    /* ---- the stretch between the two, opened out ---- */
    const span = wh - wl, stepE = span <= 12 ? 1 : span <= 24 ? 2 : span <= 60 ? 5 : 10;
    ctx.save(); ctx.fillStyle = alpha(C('energy'), 0.08); ctx.fillRect(L, YZ - 14, R - L, 28); ctx.restore();
    line(ctx, L, YZ, R, YZ, PAL.ink, 3);
    for (let e = wl; e <= wh; e++) {
      const big = (e - wl) % stepE === 0;
      if (span <= 30 || big) line(ctx, Z(e), YZ - (big ? 12 : 6), Z(e), YZ + (big ? 12 : 6), PAL.ink, 2);
      if (big) text(ctx, '10' + sup(e), Z(e), YZ + 34, PAL.muted, { size: 17, align: 'center' });
    }
    text(ctx, 'J', R + 34, YZ + 34, PAL.muted, { size: 17 });
    /* names: the two chosen first, then whatever else lies there and finds room on one of four lines */
    const inWin = ROW.map((r, i) => i).filter((i) => pos(ROW[i]) >= wl && pos(ROW[i]) <= wh);
    const order = [A.v].concat(B.v === A.v ? [] : [B.v], inWin.filter((i) => i !== A.v && i !== B.v));
    const LEV = [YZ - 46, YZ - 78, YZ - 110, YZ - 142], placed = [], leaders = [];
    const full = (r) => r[0] + ', ' + r[3] + ' J', wide = (r) => F.measure(ctx, full(r), { size: 20, weight: 600 }) + 16;
    /* two chosen rows too close for their names to stand side by side: the left one's name runs left of its mark, the right one's right */
    const close = B.v !== A.v && Math.abs(Z(pa) - Z(pb)) < (wide(a) + wide(b)) / 2 + 24;
    order.forEach((i, k) => {
      const r = ROW[i], x = Z(pos(r)), chosen = k < (B.v === A.v ? 1 : 2);
      const s = chosen ? full(r) : r[0], size = chosen ? 20 : 17, weight = chosen ? 600 : 400;
      const w = F.measure(ctx, s, { size, weight }) + 16;
      const lean = chosen && close ? ((k === 0 ? pa <= pb : pb < pa) ? -1 : 1) * (w / 2 - 14) : 0;
      const cx = Math.min(Math.max(x + lean, 24 + w / 2), 1376 - w / 2);
      const lev = chosen && k === 1 && close && placed[0] && cx - w / 2 < placed[0].r + 12 && cx + w / 2 > placed[0].l - 12 ? 1 : LEV.findIndex((y, j) => !placed.some((q) => (q.j === j && cx - w / 2 < q.r + 12 && cx + w / 2 > q.l - 12) || (q.j < j && x > q.l - 6 && x < q.r + 6))
        && !leaders.some((q) => q.j > j && q.x > cx - w / 2 - 6 && q.x < cx + w / 2 + 6));
      if (!chosen) dot(ctx, x, YZ, PAL.muted, true, 6);
      hits.push({ x, y: YZ, r: 13, name: r[0] + ', ' + r[3] + ' J' });
      if (lev < 0) return;
      placed.push({ j: lev, l: cx - w / 2, r: cx + w / 2 }); leaders.push({ j: lev, x });
      line(ctx, x, YZ - 14, x, LEV[lev] + 13, chosen ? C('energy') : PAL.muted, 2);
      text(ctx, s, cx, LEV[lev], chosen ? PAL.ink : PAL.muted, { size, weight, align: 'center', bg: PAL.panel });
    });
    dot(ctx, Z(pb), YZ, C('energy'), false, 11); dot(ctx, Z(pa), YZ, C('energy'), true, 11);
    const same = Math.abs(va - vb) < 1e-12 * Math.max(va, vb), big = va >= vb ? a : b, small = va >= vb ? b : a;
    const q = Math.max(va, vb) / Math.min(va, vb);
    if (!same) hbracket(ctx, Math.min(Z(pa), Z(pb)), Math.max(Z(pa), Z(pb)), YZ + 76, C('energy'), ratio(q) + ' times', { side: 'below' });
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    topline(ctx, same
      ? cap(a[0]) + ' and ' + b[0] + ' are the same energy, ' + a[3] + ' J.'
      : cap(big[0]) + ', ' + big[3] + ' J, is ' + ratio(q) + ' times ' + small[0] + ', ' + small[3] + ' J.');
    tex(d.readout, same ? `${tx(a)} = ${tx(b)}` : `\\frac{${tx(big)}}{${tx(small)}} = ${ratioTex(q)}`);
  }
  /* a row's value as LaTeX, so that the readout sets it the way the table prints it */
  function tx(r) {
    if (Math.abs(r[2]) <= 2) return fmt(r[1] * Math.pow(10, r[2]), 0) + '\\ \\text{J}';
    return (r[1] === 1 ? '' : fmt(r[1], r[1] === Math.round(r[1]) ? 0 : 1) + ' \\times ') + '10^{' + r[2] + '}\\ \\text{J}';
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: efficiency, and a chain of conversions. A hundred joules flow in
   from the left through a device of Table 7.2: the useful part flows on,
   the rest turns down and leaves as thermal energy, and every stream is
   as wide as its joules. The useful part can go on through a second
   device, which is the book's solar cell feeding an electric motor, or a
   coal power plant feeding a lamp. A ratio of two energies has no time
   in it, so the figure is still.
===================================================================== */
(function () {
  const d = sim('sim-conversion', 580);
  /* Table 7.2, as the book prints it */
  const DEV = [
    ['Cycling and climbing', 20], ['Swimming, surface', 2], ['Swimming, submerged', 4], ['Shoveling', 3],
    ['Weightlifting', 9], ['Steam engine', 17], ['Gasoline engine', 30], ['Diesel engine', 35],
    ['Nuclear power plant', 35], ['Coal power plant', 42], ['Electric motor', 98], ['Compact fluorescent light', 20],
    ['Gas heater (residential)', 90], ['Solar cell', 10],
  ];
  const names = DEV.map((r) => r[0] + ', ' + r[1] + '%');
  const D1 = pickRow(d.controls, { label: '\\text{through}', aria: 'the device or activity of Table 7.2 the energy passes through', names, value: 9 });
  const D2 = pickRow(d.controls, { label: '\\text{then through}', aria: 'a second row of Table 7.2, or none', names: ['nothing further'].concat(names), value: 12 });
  /* one scale: 2.4 units to the joule, so the 100 J that go in are 240 units deep */
  const EIN = 100, K = 2.4, YT = 196, BT = YT - 22, BB = YT + EIN * K + 22, BW = 280, X1 = 330, X2 = 770, XE = 1290;
  const sj = (x) => fmt(x, x >= 100 ? 0 : x >= 99.95 ? 2 : x >= 10 ? 1 : x >= 1 ? 2 : 3), SJ = (x) => sj(x) + ' J';
  const se = (x) => fmt(x, x >= 0.1 ? 3 : x >= 0.01 ? 4 : 5);
  function fill(ctx, a, path) { ctx.save(); ctx.beginPath(); path(); ctx.closePath(); ctx.fillStyle = alpha(C('energy'), a); ctx.fill(); ctx.strokeStyle = C('energy'); ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  const STRONG = 0.75, FAINT = 0.2;
  /* a stream from x1 to x2, hj joules deep, with an arrowhead where it ends */
  function stream(ctx, x1, x2, hj, head) {
    const h = Math.max(hj * K, 2);
    fill(ctx, STRONG, () => {
      ctx.moveTo(x1, YT); ctx.lineTo(x2, YT);
      if (head) { ctx.lineTo(x2, YT - 9); ctx.lineTo(x2 + 34, YT + h / 2); ctx.lineTo(x2, YT + h + 9); }
      ctx.lineTo(x2, YT + h); ctx.lineTo(x1, YT + h);
    });
  }
  /* a device: what comes in at its left side splits, the useful part straight on and the rest down and out */
  function device(ctx, x, inJ, eff, name, pct) {
    const hu = Math.max(inJ * eff * K, 2), hin = Math.max(inJ * K, 2), ww = Math.max(inJ * (1 - eff) * K, 2), wl = x + 22;
    fill(ctx, FAINT, () => {
      ctx.moveTo(x, YT + hu); ctx.quadraticCurveTo(wl + ww, YT + hu, wl + ww, BB);
      ctx.lineTo(wl + ww, BB + 44); ctx.lineTo(wl + ww + 9, BB + 44); ctx.lineTo(wl + ww / 2, BB + 74); ctx.lineTo(wl - 9, BB + 44); ctx.lineTo(wl, BB + 44);
      ctx.lineTo(wl, BB); ctx.quadraticCurveTo(wl, YT + hin, x, YT + hin);
    });
    fill(ctx, STRONG, () => { ctx.moveTo(x, YT); ctx.lineTo(x + BW, YT); ctx.lineTo(x + BW, YT + hu); ctx.lineTo(x, YT + hu); });
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, BT, BW, BB - BT, 10); ctx.stroke(); ctx.restore();
    text(ctx, name, x + BW / 2, BT - 46, PAL.ink, { size: 20, weight: 600, align: 'center' });
    text(ctx, 'efficiency ' + pct + '%', x + BW / 2, BT - 20, PAL.muted, { size: 17, align: 'center' });
    const cx = Math.max(wl + ww / 2, x + 96);
    F.rich(ctx, ['thermal energy ', [SJ(inJ * (1 - eff)), C('energy')]], cx, BB + 96, { size: 18, align: 'center' });
  }
  function draw() {
    const { ctx } = begin(d.c);
    const e1 = DEV[D1.v][1] / 100, two = D2.v > 0, e2 = two ? DEV[D2.v - 1][1] / 100 : 1;
    const out1 = EIN * e1, out2 = out1 * e2;
    stream(ctx, 70, X1, EIN, false);
    F.rich(ctx, ['energy in ', [SJ(EIN), C('energy')]], 70, YT - 22, { size: 18 });
    device(ctx, X1, EIN, e1, DEV[D1.v][0], DEV[D1.v][1]);
    if (two) {
      stream(ctx, X1 + BW, X2, out1, false);
      text(ctx, 'useful', (X1 + BW + X2) / 2, YT - 44, PAL.ink, { size: 18, align: 'center' });
      text(ctx, SJ(out1), (X1 + BW + X2) / 2, YT - 20, C('energy'), { size: 18, weight: 600, align: 'center' });
      device(ctx, X2, out1, e2, DEV[D2.v - 1][0], DEV[D2.v - 1][1]);
      stream(ctx, X2 + BW, XE, out2, true);
      F.rich(ctx, ['useful energy out ', [SJ(out2), C('energy')]], (X2 + BW + XE) / 2 + 16, YT - 22, { size: 18, align: 'center' });
    } else {
      stream(ctx, X1 + BW, XE, out1, true);
      F.rich(ctx, ['useful energy out ', [SJ(out1), C('energy')]], (X1 + BW + XE) / 2, YT - 22, { size: 18, align: 'center' });
    }
    topline(ctx, 'Of every 100 J put in, ' + SJ(out2) + ' comes out as useful energy, and the other ' + SJ(EIN - out2) + ' has become thermal energy.');
    tex(d.readout, `\\text{Eff} = \\frac{\\kWout}{\\kEin} = \\frac{${sj(out2)}\\ \\text{J}}{100\\ \\text{J}} = ${se(e1 * e2)}`
      + (two ? ` \\\\ \\text{Eff} = ${fmt(e1, 2)} \\times ${fmt(e2, 2)} = ${se(e1 * e2)}` : ''));
  }
  register(d.fig, { update: () => {}, draw });
})();
};
