/* Figures for section 7.3 Gravitational Potential Energy. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.3'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, hbracket, vbracket, strip, axes, curve } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- helpers shared by the figures ---------- */
const G = 9.80, TAU = 2 * Math.PI, RAD = Math.PI / 180;
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const num = (x, d) => commas(fmt(x, d));
const rnd = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
/* a value in scientific form, for the readout and for a label, as the book writes it */
function sci(v, d = 2) { const e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e); return `${fmt(m, d)}\\times10^{${e}}`; }
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
function sciPlain(v, d = 2) { const e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e); return `${fmt(m, d)} × 10${String(e).split('').map((c) => SUP[c]).join('')}`; }
function poly(ctx, pts, color, w, dash) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  pts.forEach(([x, y], i) => { if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
}

/* ---------- sprites ---------- */
/* a cuckoo clock on the wall: a gabled case with its dial, the apex of the roof at (x, y); `turn` moves the minute hand */
function clockCase(ctx, x, y, color, turn) {
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = PAL.panel; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.rect(x - 100, y + 64, 200, 116); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x - 138, y + 70); ctx.lineTo(x, y); ctx.lineTo(x + 138, y + 70); ctx.lineTo(x + 112, y + 70); ctx.lineTo(x, y + 26); ctx.lineTo(x - 112, y + 70); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.arc(x, y + 124, 42, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 2; for (let k = 0; k < 12; k++) { const a = (k * TAU) / 12; ctx.beginPath(); ctx.moveTo(x + 34 * Math.sin(a), y + 124 - 34 * Math.cos(a)); ctx.lineTo(x + 39 * Math.sin(a), y + 124 - 39 * Math.cos(a)); ctx.stroke(); }
  ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 124); ctx.lineTo(x + 18 * Math.sin(2.2 + turn / 12), y + 124 - 18 * Math.cos(2.2 + turn / 12)); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + 124); ctx.lineTo(x + 30 * Math.sin(turn), y + 124 - 30 * Math.cos(turn)); ctx.stroke();
  ctx.restore();
}
/* the pine-cone weight of a cuckoo clock, hanging with its top at (x, y), 80 tall */
function coneWeight(ctx, x, y, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x, y); ctx.bezierCurveTo(x + 30, y + 8, x + 30, y + 46, x, y + 80); ctx.bezierCurveTo(x - 30, y + 46, x - 30, y + 8, x, y); ctx.fill(); ctx.restore();
}
/* a chain: a dashed stroke of links */
const chain = (ctx, x, y1, y2) => { if (y2 > y1) line(ctx, x, y1, x, y2, PAL.muted, 4, [9, 5]); };
/* a television set, its base centred on (x, y): a bezel round a screen, a pedestal stand */
function tv(ctx, x, y, color, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.fillStyle = color; ctx.beginPath(); ctx.rect(-34, -50, 68, 44); ctx.fill();
  ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.rect(-29, -45, 58, 32); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.rect(-4, -6, 8, 6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke(); ctx.restore();
}

/* =====================================================================
   SIM: the ladder. The staircase of energies never moves; only the line
   called zero does. Two climbs of one rung each, the first two rungs and
   a pair higher up, keep the same difference. Still: it answers its
   controls and nothing travels.
===================================================================== */
(function () {
  const H = 780, d = sim('sim-ladder', H);
  const M = 20, RISE = 0.3, NR = 8, STEP = M * G * RISE;       /* a 20-kg crate, eight rungs 0.30 m apart, 58.8 J a rung */
  const climbs = Array.from({ length: 6 }, (_, i) => ({ value: String(i + 2), label: `rung ${i + 2} to rung ${i + 3}` }));
  const pick = F.select(d.controls, { label: '\\text{second climb}', options: climbs, value: '7', aria: 'the second climb' });
  const z = ctl(d.controls, { label: '\\text{zero level}', cls: 'position', min: 0, max: 2.4, step: 0.3, value: 0, unit: 'm', dec: 2, aria: 'height at which the potential energy is called zero' });
  function draw() {
    const { ctx } = begin(d.c);
    const lo = Number(pick.value), g = pick.mix(Number), ce = C('energy'), cp = C('position');
    const ground = 690, SC = 200, Yp = (met) => ground - met * SC;
    const pe = (n) => M * G * (n * RISE - z.v), J = (n) => fmt(pe(n), 1) + ' J';
    const inPair = (n) => n === 1 || n === 2 || n === lo || n === lo + 1;
    strip(ctx, 60, 700, ground + 14, 26);
    /* the ladder */
    line(ctx, 300, ground, 300, Yp(2.74), PAL.ink, 6); line(ctx, 440, ground, 440, Yp(2.74), PAL.ink, 6);
    for (let n = 1; n <= NR; n++) {
      const y = Yp(n * RISE), on = inPair(n);
      line(ctx, 300, y, 440, y, PAL.ink, on ? 5 : 3);
      text(ctx, String(n), 280, y, PAL.muted, { size: 20, align: 'right' });
      text(ctx, J(n), 462, y, on ? ce : alpha(ce, 0.75), { size: 24, weight: on ? 600 : 400 });
      line(ctx, 610, y, 760, y, PAL.rule, 1.5);
    }
    F.crate(ctx, 370, Yp((g + 1) * RISE) - 24, 84, 44, F.ref('crate'));
    /* the two climbs, each one rung high */
    vbracket(ctx, 200, Yp(RISE), Yp(2 * RISE), cp, 'h = 0.30 m', -1);
    vbracket(ctx, 200, Yp(g * RISE), Yp((g + 1) * RISE), cp, 'h = 0.30 m', -1);
    /* the level called zero, across the scene and broken round the rung numbers and energies */
    line(ctx, 40, Yp(z.v), 246, Yp(z.v), ce, 3, [10, 8]); line(ctx, 610, Yp(z.v), 700, Yp(z.v), ce, 3, [10, 8]);
    /* the energies as bars: tips fixed, 1.02 units to the joule (200 units to the metre of height); the zero line slides */
    const K = SC / (M * G), tip = (n) => 800 + n * RISE * SC, x0 = 800 + z.v * SC;
    for (let n = 1; n <= NR; n++) {
      const y = Yp(n * RISE), a = Math.min(x0, tip(n)), b = Math.max(x0, tip(n));
      ctx.save(); ctx.fillStyle = alpha(ce, inPair(n) ? 0.85 : 0.4); ctx.fillRect(a, y - 13, b - a, 26); ctx.restore();
    }
    for (const n of [1, g]) {
      const ym = Yp((n + 0.5) * RISE);
      hbracket(ctx, tip(n), tip(n + 1), ym, ce);
      text(ctx, fmt(STEP, 1) + ' J', tip(n + 1) + 18, ym, ce, { size: 22, weight: 600, bg: PAL.panel });
    }
    line(ctx, 780, ground, 1340, ground, PAL.muted, 2);
    for (let k = -5; k <= 5; k++) {
      const x = x0 + k * 100 * K; if (x < 790 || x > 1330) continue;
      line(ctx, x, ground, x, ground + 8, PAL.muted, 2);
      text(ctx, fmt(k * 100, 0), x, ground + 26, PAL.muted, { size: 17, align: 'center' });
    }
    text(ctx, 'PE_g (J)', 1340, ground + 58, ce, { size: 20, weight: 600, align: 'right' });
    line(ctx, x0, ground, x0, 150, ce, 3, [10, 8]);
    text(ctx, 'PE_g = 0', x0, 128, ce, { size: 22, weight: 600, align: x0 > 1200 ? 'right' : 'center' });
    topline(ctx, (z.v < 0.01 ? 'With zero at the ground' : `With zero ${fmt(z.v, 2)} m up, at rung ${Math.round(z.v / RISE)}`) + `, each climb of one rung still adds ${fmt(STEP, 1)} J.`);
    const jt = (n) => (pe(n) < -0.01 ? `(${fmt(pe(n), 1)}\\ \\text{J})` : `${fmt(pe(n), 1)}\\ \\text{J}`);
    const row = (n) => `\\text{rung ${n} to ${n + 1}:}\\quad \\kdPEg = ${jt(n + 1)} - ${jt(n)} = ${fmt(STEP, 1)}\\ \\text{J}`;
    tex(d.readout, `${row(1)} \\\\ ${row(lo)} \\\\ \\km\\kg\\kh = (${fmt(M, 1)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(RISE, 2)}\\ \\text{m}) = ${fmt(STEP, 1)}\\ \\text{J}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 7.5: the cuckoo clock wound and running. A hand pulls the ring
   down through d with a force equal to the weight and the weight rises
   through h; then the weight comes slowly down and the clock takes the
   energy back. Three bars keep the account. One winding and one run make
   the loop.
===================================================================== */
(function () {
  const H = 770, d = sim('sim-cuckoo', H);
  const m = ctl(d.controls, { label: '\\km', cls: 'mass', min: 0.1, max: 0.8, step: 0.05, value: 0.5, unit: 'kg', dec: 3, onInput: reset, aria: 'mass of the weight' });
  const h = ctl(d.controls, { label: '\\kh', cls: 'position', min: 0.2, max: 1.25, step: 0.05, value: 1, unit: 'm', dec: 2, onInput: reset, aria: 'height the weight is raised' });
  const TW = 1.6, TT = 5;                                       /* the winding takes 1.6 of the loop's 5 seconds, the run the rest */
  const cy = cycle(() => TT, 1.2);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const tau = cy.now(), winding = tau < TW, f = winding ? tau / TW : 1 - (tau - TW) / (TT - TW);
    const Fw = m.v * G, E = Fw * h.v, PE = E * f, Win = winding ? PE : E, out = winding ? 0 : E - PE;
    const ce = C('energy'), cp = C('position'), cf = C('force');
    /* the scene: 250 units to the metre, forces 10 units to the newton */
    const SC = 250, KF = 10, CX = 430, xw = CX - 50, xr = CX + 50, yLow = 600, yRing0 = 304;
    const yw = yLow - f * h.v * SC, yr = yRing0 + f * h.v * SC, yTop = yLow - h.v * SC;
    clockCase(ctx, CX, 100, F.ref('clock'), winding ? 0 : ((tau - TW) / (TT - TW)) * TAU);
    chain(ctx, xw, 280, yw); chain(ctx, xr, 280, yr - 12);
    ctx.save(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(xr, yr, 12, 0, TAU); ctx.stroke(); ctx.restore();
    /* where the weight starts and where the winding leaves it */
    ctx.save(); ctx.globalAlpha = 0.22; coneWeight(ctx, xw, yLow, F.ref('clock-weight')); coneWeight(ctx, xw, yTop, F.ref('clock-weight')); ctx.restore();
    line(ctx, 175, yLow + 40, xw - 34, yLow + 40, cp, 2, [8, 8]); line(ctx, 175, yTop + 40, xw - 34, yTop + 40, cp, 2, [8, 8]);
    vbracket(ctx, 175, yLow + 40, yTop + 40, cp, 'h = ' + fmt(h.v, 2) + ' m', -1);
    vbracket(ctx, 590, yRing0, yRing0 + h.v * SC, cp, 'd = ' + fmt(h.v, 2) + ' m', 1);
    line(ctx, xr + 20, yRing0, 590, yRing0, cp, 2, [8, 8]); line(ctx, xr + 44, yRing0 + h.v * SC, 590, yRing0 + h.v * SC, cp, 2, [8, 8]);
    coneWeight(ctx, xw, yw, F.ref('clock-weight'));
    /* the weight's own weight, always; the hand's pull on the ring while winding */
    arrow(ctx, xw - 46, yw + 40, xw - 46, yw + 40 + Fw * KF, cf, 5);
    text(ctx, 'mg = ' + fmt(Fw, 2) + ' N', xw - 62, yw + 40 + Fw * KF, cf, { size: 22, weight: 600, align: 'right', bg: PAL.panel });
    if (winding) {
      arrow(ctx, xr + 24, yr - Fw * KF, xr + 24, yr, cf, 5);
      text(ctx, 'F = ' + fmt(Fw, 2) + ' N', xr, yr + 38, cf, { size: 22, weight: 600, align: 'center', bg: PAL.panel });
    }
    /* the account: three bars on one fixed axis, 0 to 10 J (the sliders reach 0.8 kg × 9.80 m/s² × 1.25 m = 9.8 J) */
    const base = 620, top = 170, Yb = (j) => base - (j / 10) * (base - top), bx = [850, 1005, 1160], bw = 110;
    line(ctx, 800, base, 1300, base, PAL.muted, 2); line(ctx, 800, base, 800, top, PAL.muted, 2);
    for (const j of [0, 2, 4, 6, 8, 10]) { if (j) line(ctx, 800, Yb(j), 1300, Yb(j), PAL.rule, 1.5); text(ctx, String(j), 786, Yb(j), PAL.muted, { size: 17, align: 'right' }); }
    text(ctx, 'energy (J)', 800, top - 24, ce, { size: 20, weight: 600 });
    const bars = [[Win, 'work done, W'], [PE, 'stored, PE_g'], [out, 'given to the clock']];
    bars.forEach(([v, name], i) => {
      ctx.save(); ctx.fillStyle = alpha(ce, i === 1 ? 0.85 : 0.5); ctx.fillRect(bx[i], Yb(v), bw, base - Yb(v)); ctx.restore();
      text(ctx, name, bx[i] + bw / 2, base + 30, PAL.ink, { size: 20, align: 'center' });
      text(ctx, fmt(v, 2) + ' J', bx[i] + bw / 2, base + 62, ce, { size: 24, weight: 600, align: 'center' });
    });
    line(ctx, 800, Yb(E), 1300, Yb(E), ce, 2, [10, 8]);
    text(ctx, 'mgh', 1308, Yb(E), ce, { size: 22, weight: 600 });
    topline(ctx, winding
      ? `Pulling the ring ${fmt(f * h.v, 2)} m down has lifted the weight ${fmt(f * h.v, 2)} m and stored ${fmt(PE, 2)} J.`
      : f < 0.005 ? `The weight is down again, and the clock has had all ${fmt(E, 2)} J.`
        : `The clock is running: the weight is ${fmt(f * h.v, 2)} m up and has given the clock ${fmt(out, 2)} J of its ${fmt(E, 2)} J.`);
    tex(d.readout, `\\kW = \\kF\\kd = (${fmt(Fw, 2)}\\ \\text{N})(${fmt(h.v, 2)}\\ \\text{m}) = ${fmt(E, 2)}\\ \\text{J} \\\\ `
      + `\\kdPEg = \\km\\kg\\kh = (${fmt(m.v, 3)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(h.v, 2)}\\ \\text{m}) = ${fmt(E, 2)}\\ \\text{J}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   FIGURE 7.6: one television carried up three flights and across three
   floors, its twin hoisted straight up outside the wall. Both move at one
   speed. The graph is the energy each has gained against how far it has
   travelled: the two lines end level, far apart.
===================================================================== */
(function () {
  const H = 800, d = sim('sim-paths', H);
  const m = ctl(d.controls, { label: '\\km', cls: 'mass', min: 10, max: 30, step: 1, value: 20, unit: 'kg', dec: 0, onInput: reset, aria: 'mass of each television' });
  const h = ctl(d.controls, { label: '\\kh', cls: 'position', min: 6, max: 10, step: 0.5, value: 9, unit: 'm', dec: 1, onInput: reset, aria: 'height from A to B' });
  /* each floor: a flight 5.0 m along and h/3 up, then 5.0 m back along the floor to the foot of the next */
  const RUN = 5, NF = 3, hf = () => h.v / NF, Lf = () => Math.hypot(RUN, hf()), L1 = () => NF * (Lf() + RUN);
  const cy = cycle(() => L1(), 1.4);
  function reset() { cy.reset(); }
  /* the carried set after s metres: where it is, whether on a flight, and which way the carrier faces */
  function carried(s) {
    const per = Lf() + RUN, k = Math.min(NF - 1, Math.floor(s / per)), r = s - k * per;
    if (r <= Lf()) { const u = r / Lf(); return { x: 0.5 + RUN * u, y: (k + u) * hf(), u, k, stair: true }; }
    return { x: 0.5 + RUN - Math.min(RUN, r - Lf()), y: (k + 1) * hf(), k, stair: false };
  }
  function draw() {
    const { ctx } = begin(d.c);
    const s1 = Math.min(cy.now(), L1()), s2 = Math.min(cy.now(), h.v), done = s1 >= L1() - 1e-9;
    const SC = 48, ground = 720, xL = 270, Xp = (met) => xL + met * SC, Yp = (met) => ground - met * SC, xR = Xp(6);
    const ca = F.ref('tv-stairs'), cb = F.ref('tv-rope'), ce = C('energy'), cp = C('position');
    const E = m.v * G * h.v, p1 = carried(s1), pe1 = m.v * G * p1.y, pe2 = m.v * G * s2;
    strip(ctx, 40, 660, ground + 14, 26);
    /* the building: two walls, a roof, three floors, a flight of eight steps to each */
    const yRoof = Yp(h.v + 1.9);
    poly(ctx, [[xL, ground], [xL, yRoof], [xR, yRoof], [xR, ground]], PAL.ink, 4);
    for (let k = 0; k < NF; k++) {
      line(ctx, xL, Yp((k + 1) * hf()), xR, Yp((k + 1) * hf()), PAL.ink, 3);
      const pts = [[Xp(0.5), Yp(k * hf())]];
      for (let i = 0; i < 8; i++) { pts.push([Xp(0.5 + (RUN * (i + 1)) / 8), Yp((k + i / 8) * hf())]); pts.push([Xp(0.5 + (RUN * (i + 1)) / 8), Yp((k + (i + 1) / 8) * hf())]); }
      poly(ctx, pts, PAL.muted, 3);
    }
    /* the pulley on its bracket, the rope over it, the hoisted set and the person hauling */
    const PS = (1.75 * SC) / 150, px = 196, py = Yp(h.v + 1.3), xt = px + 16, xh = px - 16;
    line(ctx, xL, py + 34, px, py, PAL.ink, 4); line(ctx, xL, py - 6, px, py, PAL.ink, 4);
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.fillStyle = PAL.panel; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, py, 16, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    const handY = ground - 104 * PS;
    line(ctx, xt, py, xt, Yp(s2) - 62 * PS, PAL.muted, 3); line(ctx, xh, py, 118, handY, PAL.muted, 3);
    F.silhouette(ctx, { x: 84, y: ground, s: PS, pose: 'pull', hands: [{ x: 34 / PS, y: -104 }, { x: 30 / PS, y: -92 }] });
    tv(ctx, xt, Yp(s2), cb, PS * 1.15);
    /* the carrier: feet on the tread, the set at the chest */
    const riser = (hf() / 8) * SC, face = p1.stair || done ? 1 : -1;
    const fy = p1.stair ? Yp((p1.k + Math.min(7, Math.floor(p1.u * 8)) / 8) * hf()) : Yp(p1.y);
    const walking = s1 > 0 && !done;
    F.silhouette(ctx, { x: Xp(p1.x), y: fy, s: PS, face, pose: 'walk', phase: walking && !p1.stair ? (s1 * 0.7) % 1 : undefined, hands: [{ x: 30, y: -96 }, { x: 26, y: -88 }],
      feet: p1.stair && walking ? [{ x: 20, y: -riser / PS }, { x: -14, y: 0 }] : undefined });
    tv(ctx, Xp(p1.x) + face * 40 * PS, Yp(p1.y) - 80 * PS, ca, PS * 1.15);
    text(ctx, 'A', 160, ground - 18, PAL.ink, { size: 24, weight: 600, align: 'center' });
    text(ctx, 'B', 140, Yp(h.v) - 18, PAL.ink, { size: 24, weight: 600, align: 'center' });
    line(ctx, 124, Yp(h.v), xL, Yp(h.v), alpha(PAL.ink, 0.4), 2, [4, 8]);
    vbracket(ctx, xR + 42, Yp(0), Yp(h.v), cp, 'h = ' + fmt(h.v, 1) + ' m', 1);
    /* the graph beside: energy gained against distance travelled. Fixed axes: the longest carry the sliders
       allow is 33.0 m and the most energy 30 kg × 9.80 m/s² × 10 m = 2,940 J, so 0 to 40 m by 0 to 3,000 J. */
    const box = { l: 850, r: 1320, t: 180, b: 640 };
    const { X, Y } = axes(ctx, box, [0, 40], [0, 3000], { xl: 'distance travelled (m)', xc: cp, yl: 'PE_g gained (J)', yc: ce, nx: 4, ny: 3, fy: (v) => num(v, 0) });
    const mg = m.v * G, pathPts = (upto) => {
      const pts = [[X(0), Y(0)]], per = Lf() + RUN;
      for (let k = 0; k < NF; k++) for (const [s, y] of [[k * per + Lf(), (k + 1) * hf()], [(k + 1) * per, (k + 1) * hf()]]) {
        if (s <= upto) pts.push([X(s), Y(mg * y)]); else { const c = carried(upto); pts.push([X(upto), Y(mg * c.y)]); return pts; }
      }
      return pts;
    };
    line(ctx, box.l, Y(E), box.r, Y(E), ce, 2, [10, 8]);
    text(ctx, 'mgh = ' + num(E, 0) + ' J', box.r, Y(E) - 20, ce, { size: 22, weight: 600, align: 'right' });
    poly(ctx, pathPts(L1()), alpha(ca, 0.3), 4); poly(ctx, [[X(0), Y(0)], [X(h.v), Y(E)]], alpha(cb, 0.3), 4);
    poly(ctx, pathPts(s1), ca, 5); poly(ctx, [[X(0), Y(0)], [X(s2), Y(pe2)]], cb, 5);
    dot(ctx, X(h.v), Y(E), cb, false, 10); dot(ctx, X(L1()), Y(E), ca, false, 10);
    dot(ctx, X(s2), Y(pe2), cb, true, 9); dot(ctx, X(s1), Y(pe1), ca, true, 9);
    line(ctx, X(h.v), Y(E), X(h.v), box.b, alpha(cb, 0.6), 2, [4, 8]); line(ctx, X(L1()), Y(E), X(L1()), box.b, alpha(ca, 0.6), 2, [4, 8]);
    text(ctx, 'hoisted, ' + fmt(h.v, 1) + ' m', box.l + 12, Y(E) - 22, cb, { size: 22, weight: 600, bg: PAL.panel });
    text(ctx, 'carried, ' + fmt(L1(), 1) + ' m', X(L1()) - 12, box.b - 22, ca, { size: 22, weight: 600, align: 'right', bg: PAL.panel });
    topline(ctx, done
      ? `Both sets are at B. One travelled ${fmt(L1(), 1)} m and the other ${fmt(h.v, 1)} m, and each gained ${num(E, 0)} J.`
      : `After ${fmt(s1, 1)} m the carried set is ${fmt(p1.y, 1)} m up with ${num(pe1, 0)} J. The hoisted set has ${num(pe2, 0)} J after ${fmt(s2, 1)} m.`);
    tex(d.readout, `\\kdPEg = \\km\\kg\\kh = (${fmt(m.v, 0)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(h.v, 1)}\\ \\text{m}) = ${num(E, 0)}\\ \\text{J}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => L1() / 6.5), draw });
})();

/* =====================================================================
   SIM: the force that stops a fall (Example 7.6). The person falls
   through h and the floor takes all of the kinetic energy away over the
   distance d the knees bend, so the force goes as 1/d. The graph has
   ratio scales, since the two landings the example compares are a
   hundredfold apart.
===================================================================== */
(function () {
  const H = 790, d = sim('sim-landing', H);
  const h = ctl(d.controls, { label: '\\kh', cls: 'position', min: 0.5, max: 3.5, step: 0.1, value: 3, unit: 'm', dec: 2, onInput: reset, aria: 'height of the fall' });
  const kb = ctl(d.controls, { label: '\\kd', cls: 'position', min: 0.005, max: 0.6, step: 0.005, value: 0.005, unit: 'm', dec: 3, onInput: reset, aria: 'distance the knees bend', specials: [{ at: 0.005, label: 'stiff' }, { at: 0.5, label: 'legs bent' }] });
  const m = ctl(d.controls, { label: '\\km', cls: 'mass', min: 40, max: 100, step: 1, value: 60, unit: 'kg', dec: 1, onInput: reset, aria: 'mass of the person' });
  const cy = cycle(() => 1.6, 1.4);
  function reset() { cy.reset(); }
  const lg = (v) => Math.log10(v);
  function draw() {
    const { ctx } = begin(d.c);
    const tau = cy.now(), falling = tau < 1, p = falling ? 0 : Math.min(1, (tau - 1) / 0.6);
    const KE = m.v * G * h.v, Fst = KE / kb.v, wgt = m.v * G;
    const cp = C('position'), cf = C('force'), ce = C('energy');
    /* one fixed scale, 110 units to the metre: a 3.5 m fall and a 1.75 m person stop short of the headline */
    const floorY = 700, SC = 110, LS = (1.75 * SC) / 150, PX = 360;
    const feet = falling ? floorY - h.v * SC * (1 - tau * tau) : floorY;
    strip(ctx, 60, 680, floorY + 14, 26);
    line(ctx, 120, floorY - h.v * SC, PX + 40, floorY - h.v * SC, cp, 2, [8, 8]);
    vbracket(ctx, 150, floorY, floorY - h.v * SC, cp, 'h = ' + fmt(h.v, 2) + ' m', -1);
    /* the body comes down through d while it stops: hips, shoulders and head sink by d, the feet stay put */
    const q = (kb.v * SC * p) / LS, lean = 0.3 * q;
    F.silhouette(ctx, { x: PX, y: feet, s: LS, color: F.ref('jumper'), hip: { x: -0.2 * q, y: -72 + q }, shoulder: { x: 2 + lean, y: -118 + q }, head: { x: 6 + 1.3 * lean, y: -140 + q },
      feet: [{ x: 12, y: 0 }, { x: -10, y: 0 }], hands: [{ x: 8 + 1.6 * lean, y: -61 + q * 0.6 }, { x: -4 + 1.6 * lean, y: -61 + q * 0.6 }], kneeSide: -1 });
    /* d beside the hips, where the stop is measured */
    const yHip = floorY - 72 * LS;
    const dTxt = kb.v < 0.01 ? fmt(kb.v * 100, 3) + ' cm' : kb.v < 0.1 ? fmt(kb.v * 100, 2) + ' cm' : fmt(kb.v, 3) + ' m';
    vbracket(ctx, PX + 110, yHip, yHip + kb.v * SC, cp, 'd = ' + dTxt, 1);
    text(ctx, 'KE at the floor = ' + num(KE, 0) + ' J', PX, floorY + 58, ce, { size: 22, weight: 600, align: 'center' });
    /* the graph beside: the force on the knees against the distance they bend, 1 mm to 1 m by 100 N to 1 MN.
       The sliders reach 6.9 × 10⁵ N (100 kg, 3.5 m, stiff) and 327 N (40 kg, 0.5 m, 0.6 m), both inside. */
    const box = { l: 830, r: 1320, t: 180, b: 650 };
    const fx = (v) => ['1 mm', '1 cm', '10 cm', '1 m'][Math.round(v) + 3] ?? '';
    const fy = (v) => ['100 N', '1 kN', '10 kN', '100 kN', '1 MN'][Math.round(v) - 2] ?? '';
    const { X, Y } = axes(ctx, box, [-3, 0], [2, 6], { xl: 'distance the knees bend, d', xc: cp, yl: 'force on the knees, F', yc: cf, nx: 3, ny: 4, fx, fy });
    ctx.save(); ctx.beginPath(); ctx.rect(box.l, box.t, box.r - box.l, box.b - box.t); ctx.clip();
    curve(ctx, (u) => lg(KE) - u, -3, 0, X, Y, cf, 5, 40);
    ctx.restore();
    line(ctx, box.l, Y(lg(wgt)), box.r, Y(lg(wgt)), cf, 2, [10, 10]);
    text(ctx, 'the weight, mg = ' + fmt(wgt, 0) + ' N', box.l + 14, Y(lg(wgt)) + 24, cf, { size: 20, weight: 600 });
    const px = X(lg(kb.v)), py = Y(lg(Fst));
    line(ctx, px, py, px, box.b, alpha(PAL.ink, 0.4), 2, [4, 8]); line(ctx, box.l, py, px, py, alpha(PAL.ink, 0.4), 2, [4, 8]);
    for (const b of [0.005, 0.5]) dot(ctx, X(lg(b)), Y(lg(KE / b)), cf, false, 10);
    dot(ctx, px, py, cf, true, 9);
    text(ctx, 'stiff, 0.500 cm: ' + sciPlain(KE / 0.005) + ' N', X(lg(0.005)) + 18, Math.max(Y(lg(KE / 0.005)) - 22, box.t + 16), cf, { size: 20, weight: 600, bg: PAL.panel });
    text(ctx, 'legs bent 0.5 m: ' + sciPlain(KE / 0.5) + ' N', X(lg(0.5)) - 14, Y(lg(KE / 0.5)) + 34, cf, { size: 20, weight: 600, align: 'right', bg: PAL.panel });
    topline(ctx, falling ? `A fall of ${fmt(h.v, 2)} m brings the person to the floor with ${num(KE, 0)} J of kinetic energy.`
      : `The floor takes away ${num(KE, 0)} J while the knees bend ${dTxt}, so it pushes with ${sciPlain(Fst)} N.`);
    tex(d.readout, `\\kF = -\\frac{\\km\\kg\\kh}{\\kd} = -\\frac{(${fmt(m.v, 1)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(-${fmt(h.v, 2)}\\ \\text{m})}{${sci(kb.v)}\\ \\text{m}} = ${sci(Fst)}\\ \\text{N}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => (cy.now() < 1 ? 0.62 : 0.5)), draw });
})();

/* =====================================================================
   FIGURE 7.8: the roller coaster of Example 7.7 on the book's track: over
   the crest, down 25 m into the dip and up again to a level finish 20.0 m
   below the start. Track and speed graph share one horizontal scale, so
   the speed under any point of the track is the speed there.
===================================================================== */
(function () {
  const H = 900, d = sim('sim-coaster', H);
  const v0 = ctl(d.controls, { label: '\\kvo', cls: 'velocity', min: 0, max: 10, step: 0.25, value: 0, unit: 'm/s', dec: 2, onInput: reset, aria: 'speed at the start', specials: [{ at: 0, label: 'part (a)' }, { at: 5, label: 'part (b)' }] });
  const hf = ctl(d.controls, { label: '\\kh', cls: 'position', min: 5, max: 25, step: 0.5, value: 20, unit: 'm', dec: 1, onInput: reset, aria: 'how far the finish lies below the start', fmt: (v) => fmt(v, 1) + ' m down', specials: [{ at: 20, label: 'the example' }] });
  /* the track, in metres: horizontal position xm, drop below the start. Crest at 10 m, the dip 25 m down at 36 m,
     level from 58 m on; the car runs from the crest to 92 m. One scale both ways, 11 units to the metre. */
  const DIP = 25, XS = 10, XD = 36, XL = 58, XE = 92, SC = 11, X0 = 150, Y0 = 230;
  const drop = (xm) => xm < XS ? 9 * (1 - Math.cos((Math.PI * (XS - xm)) / 14)) / 2
    : xm < XD ? (DIP * (1 - Math.cos((Math.PI * (xm - XS)) / (XD - XS)))) / 2
      : xm < XL ? DIP - ((DIP - hf.v) * (1 - Math.cos((Math.PI * (xm - XD)) / (XL - XD)))) / 2 : hf.v;
  const Xs = (xm) => X0 + xm * SC, Ys = (dr) => Y0 + dr * SC;
  const speed = (dr) => Math.sqrt(v0.v * v0.v + 2 * G * dr);
  let tab = null;
  /* the run sampled once per setting: where the car is at each moment of its own clock */
  function table() {
    if (tab) return tab;
    const N = 500, xs = [], ts = [];
    let t = 0;
    for (let i = 0; i <= N; i++) {
      const xm = XS + ((XE - XS) * i) / N;
      if (i) { const xp = xs[i - 1], ds = Math.hypot(xm - xp, drop(xm) - drop(xp)); t += ds / Math.max(1.2, (speed(drop(xm)) + speed(drop(xp))) / 2); }
      xs.push(xm); ts.push(t);
    }
    tab = { xs, ts, T: t };
    return tab;
  }
  function reset() { tab = null; cy.reset(); }
  const cy = cycle(() => table().T, 1.4);
  function draw() {
    const { ctx } = begin(d.c);
    const tb = table(), tau = Math.min(cy.now(), tb.T);
    let i = 1; while (i < tb.ts.length - 1 && tb.ts[i] < tau) i++;
    const fr = tau <= 0 ? 0 : Math.min(1, (tau - tb.ts[i - 1]) / Math.max(1e-9, tb.ts[i] - tb.ts[i - 1]));
    const xm = tau <= 0 ? XS : tb.xs[i - 1] + (tb.xs[i] - tb.xs[i - 1]) * fr, atEnd = tau >= tb.T - 1e-9;
    const dr = rnd(drop(xm), 1), v = speed(dr);
    const cp = C('position'), cv = C('velocity'), cc = F.ref('coaster');
    /* the scene: ground, trestle posts, the track */
    const yG = Ys(30);
    line(ctx, X0, yG, Xs(100), yG, PAL.muted, 3);
    for (let q = 2; q <= 98; q += 4) line(ctx, Xs(q), Ys(drop(q)), Xs(q), yG, PAL.rule, 2);
    for (const lev of [10, 20]) { const pts = []; for (let q = 0; q <= 100; q += 1) if (drop(q) < lev - 0.5) pts.push(q); if (pts.length) { let a = pts[0]; for (let k = 1; k <= pts.length; k++) if (k === pts.length || pts[k] !== pts[k - 1] + 1) { line(ctx, Xs(a), Ys(lev), Xs(pts[k - 1]), Ys(lev), PAL.rule, 2); a = pts[k]; } } }
    const tr = []; for (let k = 0; k <= 200; k++) tr.push([Xs(k / 2), Ys(drop(k / 2))]);
    poly(ctx, tr, PAL.ink, 5);
    /* the start level, and a scale of the drop below it */
    line(ctx, Xs(XS), Y0, Xs(100), Y0, alpha(PAL.ink, 0.4), 2, [8, 8]);
    line(ctx, 112, Y0, 112, Ys(DIP), cp, 3);
    for (let q = 0; q <= DIP; q += 5) { line(ctx, 104, Ys(q), 120, Ys(q), cp, 2); text(ctx, String(q), 94, Ys(q), PAL.muted, { size: 17, align: 'right' }); }
    text(ctx, '|h| (m)', 112, Y0 - 34, cp, { size: 20, weight: 600, align: 'center' });
    text(ctx, 'lowest point, 25 m down', Xs(XD), Ys(DIP) + 30, PAL.ink, { size: 20, align: 'center', bg: PAL.panel });
    text(ctx, 'finish, ' + fmt(hf.v, 1) + ' m down', Xs(80), Math.min(Ys(hf.v) + 30, yG - 22), PAL.ink, { size: 20, align: 'center', bg: PAL.panel });
    text(ctx, 'start', Xs(XS) - 50, Y0 - 12, PAL.ink, { size: 20, align: 'right' });
    /* the car, its drop read across to the scale, and its speed along the track, 5 units to the m/s */
    const e = 0.2, yc = Ys(drop(xm)), rot = Math.atan2((drop(xm + e) - drop(xm - e)), 2 * e);
    line(ctx, 112, yc, Xs(xm), yc, alpha(cp, 0.7), 2, [4, 8]); dot(ctx, 112, yc, cp, true, 7);
    ctx.save(); ctx.translate(Xs(xm), yc - 3); ctx.rotate(rot); F.coasterCar(ctx, 0, 0, 1, cc); ctx.restore();
    if (v > 0.4) {
      const ux = Math.cos(rot), uy = Math.sin(rot), ax = Xs(xm) + uy * 76, ay = yc - 3 - ux * 76, al = v * 5;
      arrow(ctx, ax - (ux * al) / 2, ay - (uy * al) / 2, ax + (ux * al) / 2, ay + (uy * al) / 2, cv, 5);
      text(ctx, 'v = ' + fmt(v, 1) + ' m/s', ax, ay - 26, cv, { size: 22, weight: 600, align: 'center', bg: PAL.panel });
    }
    /* the graph below, on the track's own horizontal scale: speed against position. Fixed axes, 0 to 100 m by
       0 to 30 m/s; the fastest the sliders give is √(10² + 2 × 9.80 × 25) = 24.3 m/s. */
    const box = { l: X0, r: Xs(100), t: 640, b: 820 };
    const ax = axes(ctx, box, [0, 100], [0, 30], { xl: 'distance along the ground (m)', xc: cp, yl: 'speed v (m/s)', yc: cv, nx: 5, ny: 3 });
    const { X, Y } = ax, vAt = (q) => speed(drop(q)), rest = (q) => Math.sqrt(2 * G * drop(q));
    F.plot(ctx, ax, vAt, alpha(cv, 0.3), { w: 4, x: [XS, XE] });
    if (xm > XS + 0.05) F.plot(ctx, ax, vAt, cv, { w: 5, x: [XS, xm] });
    if (v0.v > 0.01) {
      F.plot(ctx, ax, rest, cv, { w: 3, x: [XS, XE], dash: [10, 10] });
      F.legend(ctx, ax, [{ s: 'starting at ' + fmt(v0.v, 2) + ' m/s', color: cv, w: 5 }, { s: 'starting from rest', color: cv, w: 3, dash: [10, 10] }], { corner: 'above', size: 20 });
    }
    line(ctx, Xs(xm), yc + 6, Xs(xm), Y(v), alpha(PAL.ink, 0.4), 2, [4, 8]);
    dot(ctx, X(XD), Y(vAt(XD)), cv, false, 10); dot(ctx, X(XE), Y(vAt(XE)), cv, false, 10);
    dot(ctx, X(xm), Y(v), cv, true, 9);
    text(ctx, fmt(vAt(XD), 1) + ' m/s', X(XD), Y(vAt(XD)) - 28, cv, { size: 22, weight: 600, align: 'center', bg: PAL.panel });
    text(ctx, fmt(vAt(XE), 1) + ' m/s', X(XE) + 18, Y(vAt(XE)), cv, { size: 22, weight: 600, bg: PAL.panel });
    topline(ctx, atEnd ? `At the finish, ${fmt(hf.v, 1)} m below the start, the car is doing ${fmt(v, 1)} m/s. The dip on the way changed nothing.`
      : dr < 0.05 ? `At the start the car is doing ${fmt(v0.v, 2)} m/s.`
        : `The car is ${fmt(dr, 1)} m below the start and doing ${fmt(v, 1)} m/s.`);
    tex(d.readout, `\\kv = \\sqrt{2\\kg|\\kh| + \\kvo^2} = \\sqrt{2(9.80\\ \\text{m/s}^2)(${fmt(dr, 1)}\\ \\text{m}) + (${fmt(v0.v, 2)}\\ \\text{m/s})^2} = ${fmt(v, 1)}\\ \\text{m/s}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => table().T / 6), draw });
})();

/* =====================================================================
   FIGURE 7.9: the take-home investigation. A marble is let go on a ruler
   propped on a book, rolls off its low end and is timed over one meter of
   level surface. It runs in real time, so the stopwatch reads what a
   stopwatch would. A marble rolls, and a rolling ball keeps 5/7 of 2g|h|
   as v²: the plot is still a straight line, lower than the section's
   equation for a body that only slides.
===================================================================== */
(function () {
  const H = 770, d = sim('sim-marble', H);
  const rel = ctl(d.controls, { label: '\\kd', cls: 'position', min: 5, max: 30, step: 1, value: 10, unit: 'cm', dec: 0, onInput: reset, aria: 'release position along the ruler', specials: [{ at: 10 }, { at: 20 }, { at: 30 }] });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 4, max: 10, step: 0.5, value: 8, unit: '°', dec: 1, onInput: reset, aria: 'angle of the ruler' });
  const ROLL = 5 / 7;
  const dm = () => rel.v / 100, sn = () => Math.sin(th.v * RAD), cs = () => Math.cos(th.v * RAD);
  const acc = () => ROLL * G * sn(), vEnd = () => Math.sqrt(2 * acc() * dm());
  const t1 = () => Math.sqrt((2 * dm()) / acc()), t2 = () => 1 / vEnd();
  const cy = cycle(() => t1() + t2(), 1.6);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const tau = cy.now(), SC = 820, table = 270, RL = 0.3, xB = 1040;
    const cp = C('position'), cv = C('velocity'), ct = C('time'), cr = F.ref('ruler');
    const onRuler = tau < t1();
    const s = onRuler ? dm() - 0.5 * acc() * tau * tau : 0;                        /* metres still to go on the ruler */
    const along = onRuler ? 0 : Math.min(1, vEnd() * (tau - t1()));                /* metres across the level */
    const v = onRuler ? acc() * tau : vEnd(), clock = onRuler ? 0 : Math.min(t2(), tau - t1());
    const P = (a) => [xB + a * cs() * SC, table - a * sn() * SC];                    /* the point a metres up the ruler */
    /* the scene, as the book draws it: the book on the right, the ruler sloping down to the left */
    strip(ctx, 60, 1370, table + 14, 26);
    const [xT, yT] = P(RL), bl = xT - 26, bh = (bl - xB) * Math.tan(th.v * RAD);
    F.book(ctx, (bl + 1366) / 2, table - bh / 2, 1366 - bl, bh, PAL.ink);
    poly(ctx, [[xB, table - 4], [xT, yT - 4]], cr, 8);
    for (let c = 5; c <= 30; c += 5) { const [x, y] = P(c / 100); line(ctx, x, y - 8, x, y - (c % 10 ? 14 : 20), PAL.muted, 2); if (c % 10 === 0) text(ctx, c + ' cm', x, y - 62, PAL.muted, { size: 20, align: 'center' }); }
    const [xr, yr] = P(dm());
    line(ctx, xr, yr, xr, table, cp, 3);
    text(ctx, '|h| = ' + fmt(dm() * sn() * 100, 2) + ' cm', Math.min(xr, 1290), table + 52, cp, { size: 22, weight: 600, align: 'center' });
    hbracket(ctx, xB - SC, xB, table + 52, cp, '1.00 m', { side: 'below' });
    dot(ctx, xr, yr - 18, cp, false, 11);
    const [mx, my] = onRuler ? P(s) : [xB - along * SC, table];
    dot(ctx, mx, my - 18, F.ref('marble'), true, 11);
    if (v > 0.03) { const al = v * 150, ux = onRuler ? -cs() : -1, uy = onRuler ? sn() : 0; arrow(ctx, mx + ux * 20, my - 18 + uy * 20, mx + ux * (20 + al), my - 18 + uy * (20 + al), cv, 5); text(ctx, fmt(v, 2) + ' m/s', mx, my - 64, cv, { size: 22, weight: 600, align: 'center', bg: PAL.panel }); }
    text(ctx, 'stopwatch  ' + fmt(clock, 2) + ' s', xB - SC / 2, 140, ct, { size: 26, weight: 600, align: 'center' });
    /* the plot the investigation asks for. Fixed axes: at 10° a release at 30 cm gives 2g|h| = 1.02 m²/s²,
       so 0 to 30 cm by 0 to 1.2 m²/s², ticked every 0.3. */
    const tR = rnd(t2(), 2), vS = 1 / tR, hR = rnd(dm() * sn(), 4), slide = 2 * G * hR;
    const box = { l: 240, r: 1300, t: 410, b: 670 };
    const ax = axes(ctx, box, [0, 30], [0, 1.2], { xl: 'release position d (cm)', xc: cp, yl: 'v² on the level (m²/s²)', yc: cv, nx: 3, ny: 4 });
    const { X, Y } = ax, v2 = (c) => 2 * ROLL * G * (c / 100) * sn(), sl = (c) => 2 * G * (c / 100) * sn();
    F.plot(ctx, ax, sl, alpha(cv, 0.7), { w: 3, dash: [10, 10] });
    F.plot(ctx, ax, v2, cv, { w: 5 });
    for (const c of [10, 20, 30]) dot(ctx, X(c), Y(v2(c)), cv, false, 10);
    dot(ctx, X(rel.v), Y(v2(rel.v)), cv, true, 9);
    line(ctx, X(rel.v), Y(v2(rel.v)), X(rel.v), box.b, alpha(PAL.ink, 0.4), 2, [4, 8]);
    F.legend(ctx, ax, [{ s: 'the marble', color: cv, w: 5 }, { s: '2g|h|, if none of the energy went into spinning', color: alpha(cv, 0.7), w: 3, dash: [10, 10] }], { corner: 'tl', size: 20 });
    topline(ctx, onRuler ? `Let go at ${fmt(rel.v, 0)} cm, the marble has ${fmt(Math.max(0, s) * 100, 1)} cm of ruler left.`
      : along >= 1 ? `The meter took ${fmt(tR, 2)} s, so the marble crossed it at ${fmt(vS, 3)} m/s.`
        : `The marble is ${fmt(along * 100, 0)} cm across the level meter after ${fmt(clock, 2)} s.`);
    tex(d.readout, `\\kv = \\frac{1.00\\ \\text{m}}{\\kt} = \\frac{1.00\\ \\text{m}}{${fmt(tR, 2)}\\ \\text{s}} = ${fmt(vS, 3)}\\ \\text{m/s} \\\\ \\kv^2 = (${fmt(vS, 3)}\\ \\text{m/s})^2 = ${fmt(vS * vS, 3)}\\ \\text{m}^2/\\text{s}^2 \\\\ `
      + `2\\kg|\\kh| = 2(9.80\\ \\text{m/s}^2)(${fmt(hR, 4)}\\ \\text{m}) = ${fmt(slide, 3)}\\ \\text{m}^2/\\text{s}^2`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();
};
