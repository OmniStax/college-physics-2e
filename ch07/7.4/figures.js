/* Figures for section 7.4 Conservative Forces and Potential Energy. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.4'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, REDUCED, ctl, cycle, register, begin, line, arrow, dot, text, measure, topline, hbracket, vbracket, axes, pinned, spring, fixed, car } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) host.appendChild(el('small', null, small)); }

const G = 9.80, TAU = 2 * Math.PI;
const SMOOTH = (u) => u * u * (3 - 2 * u);
const tri = (ctx, pts, fill, stroke) => {
  ctx.save(); ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.stroke(); }
  ctx.restore();
};

/* =====================================================================
   FIGURE 7.10: the spring stretched or squeezed, standing over the graph
   of the force against x on the same x scale, and the triangle under the
   force line whose area is the stored energy. Still: the energy depends
   only on where the spring is left.
===================================================================== */
(function () {
  const d = sim('sim-spring-energy', 830);
  const x = ctl(d.controls, { label: '\\kx', cls: 'position', min: -0.08, max: 0.08, step: 0.005, value: 0.04, unit: 'm', dec: 3, detents: [0], aria: 'stretch of the spring, negative for a squeeze' });
  const k = ctl(d.controls, { label: '\\kk', cls: 'stiffness', min: 100, max: 300, step: 10, value: 250, unit: 'N/m', dec: 0, aria: 'force constant of the spring' });
  /* fixed axes: x is the slider's own −0.08 to 0.08 m, and the force runs −25 to 25 N, which holds
     the 24 N the stiffest spring needs at either end */
  const XM = 0.08, FR = 25, box = { l: 180, r: 1220, t: 380, b: 740 };
  function draw() {
    const { ctx } = begin(d.c);
    const xv = Math.abs(x.v) < 1e-9 ? 0 : x.v, kv = k.v, Fv = kv * xv, pe = 0.5 * kv * xv * xv, sg = xv < 0 ? -1 : 1, on = xv !== 0, eJ = fmt(pe, on && pe < 0.1 ? 4 : 3);
    const cf = C('force'), ce = C('energy'), cp = C('position');
    const ax = axes(ctx, box, [-XM, XM], [-FR, FR], { xl: 'squeezed  ←  x (m)  →  stretched', xc: cp, yl: 'force applied, F (N)', yc: cf, nx: 8, ny: 10, fx: (v) => fmt(v, 2), fy: (v) => fmt(v, 0) });
    const { X, Y } = ax, x0 = X(0), plate = X(xv), y = 215;
    /* the scene, on the graph's own x scale: the free end stands over its point on the line */
    fixed(ctx, 40, y - 70, 40, 140);
    line(ctx, x0, y - 66, x0, y + 56, PAL.muted, 2, [8, 8]);
    text(ctx, 'undeformed length', x0, y - 100, PAL.muted, { size: 18, align: 'center' });
    spring(ctx, 80, y, plate - 6, y, 14, 28, F.ref('spring'), 4);
    line(ctx, plate, y - 40, plate, y + 40, F.ref('spring'), 8);
    if (on) {
      line(ctx, plate, y + 44, plate, y + 82, cp, 2, [4, 8]);
      line(ctx, plate, box.t, plate, Y(Math.max(-FR, Math.min(FR, Fv))), cp, 2, [4, 8]);
      hbracket(ctx, x0, plate, y + 82, cp, 'x = ' + fmt(xv, 3) + ' m', { side: 'below' });
      const len = Math.min(24 + 5 * Math.abs(Fv), 1380 - plate - 14), a0 = plate + 14;
      if (sg > 0) arrow(ctx, a0, y, a0 + len, y, cf, 5); else arrow(ctx, a0 + len, y, a0, y, cf, 5);
      const s = 'F = kx = ' + fmt(Fv, 1) + ' N';
      text(ctx, s, Math.min(plate + 16, 1384 - measure(ctx, s, { weight: 600 })), y - 62, cf, { weight: 600 });
    }
    /* the graph */
    F.plot(ctx, ax, (v) => kv * v, cf, { w: 5 });
    if (on) {
      const lo = Math.min(0, xv), hi = Math.max(0, xv);
      F.shade(ctx, ax, (v) => kv * v, 0, lo, hi, ce, { alpha: 0.32 });
      F.shade(ctx, ax, (v) => kv * v, 0, -hi, -lo, ce, { alpha: 0.1 });
      ctx.save(); ctx.beginPath(); ctx.rect(box.l, box.t, box.r - box.l, box.b - box.t); ctx.clip();
      line(ctx, X(-xv), Y(0), X(-xv), Y(-Fv), ce, 2, [6, 6]);
      line(ctx, x0, Y(Fv), plate, Y(Fv), cf, 2, [4, 8]);
      line(ctx, x0, Y(Fv / 2), plate, Y(Fv / 2), cf, 3, [10, 10]);
      ctx.restore();
      const p = pinned(ctx, box, X, Y, xv, Fv, cf, fmt(Fv, 1) + ' N');
      /* the two forces are named on the F axis, in the empty quadrant beside the triangle */
      const al = sg > 0 ? 'right' : 'left', lx = x0 - sg * 14, gap = Math.abs(Y(Fv) - Y(0));
      if (!p.out) text(ctx, 'kx = ' + fmt(Fv, 1) + ' N', lx, Y(0) - sg * Math.max(gap, 18), cf, { size: 19, weight: 600, align: al });
      if (gap >= 64 && Math.abs(Fv / 2) <= FR) text(ctx, 'average ½kx = ' + fmt(Fv / 2, 1) + ' N', lx, Y(Fv / 2), cf, { size: 19, weight: 600, align: al });
      F.legend(ctx, ax, [
        { s: 'work done = ½kx² = ' + eJ + ' J, stored as PE_s', color: alpha(ce, 0.45), kind: 'swatch' },
        { s: (sg > 0 ? 'squeezed' : 'stretched') + ' ' + fmt(Math.abs(xv), 3) + ' m instead: ' + eJ + ' J again', color: alpha(ce, 0.16), kind: 'swatch' },
      ], { corner: sg > 0 ? 'br' : 'tl', size: 18 });
    }
    const st = 'slope k = ' + fmt(kv, 0) + ' N/m';
    if (sg > 0) text(ctx, st, box.l + 18, box.t + 26, C('stiffness'), { size: 19, weight: 600 });
    else text(ctx, st, box.r - 18, box.b - 26, C('stiffness'), { size: 19, weight: 600, align: 'right' });
    topline(ctx, !on ? 'At its undeformed length the spring stores nothing.'
      : (sg > 0 ? 'Stretched' : 'Squeezed') + ' by ' + fmt(Math.abs(xv), 3) + ' m, the spring stores ' + eJ + ' J, and ' + (sg > 0 ? 'squeezed' : 'stretched') + ' as far it stores the same.');
    const xs = `(${fmt(xv, 3)}\\ \\text{m})`;
    readout(d.readout, `\\kWs = \\tfrac{1}{2}\\kk\\kx \\cdot \\kx = (${fmt(Fv / 2, 2)}\\ \\text{N})${xs} = ${eJ}\\ \\text{J} \\\\ \\kPEs = \\tfrac{1}{2}\\kk\\kx^2 = \\tfrac{1}{2}(${fmt(kv, 0)}\\ \\text{N/m})${xs}^2 = ${eJ}\\ \\text{J}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: two squeezes of the same spring, x and 2x or 3x. The graph is
   ruled in steps of x and kx, so the larger triangle is seen to hold
   four or nine copies of the smaller. Still: two configurations compared.
===================================================================== */
(function () {
  const d = sim('sim-double', 700);
  const n = F.choice(d.controls, { label: '\\text{second squeeze}', options: [{ value: '2', label: '$2\\kx$' }, { value: '3', label: '$3\\kx$' }], value: '2', aria: 'how far the second spring is squeezed' });
  const x = ctl(d.controls, { label: '\\kx', cls: 'position', min: 0.01, max: 0.03, step: 0.01, value: 0.02, unit: 'm', dec: 3, aria: 'squeeze of the first spring' });
  const K = 250, SC = 3000, box = { l: 300, r: 1200, t: 380, b: 620 };
  function draw() {
    const { ctx } = begin(d.c);
    const xv = x.v, N = +n.value, pe1 = 0.5 * K * xv * xv, ce = C('energy'), cp = C('position');
    const refs = [F.ref('spring-1'), F.ref('spring-2')];
    /* the two springs */
    [[0, 1], [1, N]].forEach(([i, m]) => {
      const y = 150 + i * 115, wall = 300, rest = wall + 40 + 420, plate = rest - m * xv * SC, sc = refs[i];
      fixed(ctx, wall, y - 40, 40, 80);
      spring(ctx, wall + 40, y, plate - 5, y, 10, 20, sc, 4);
      line(ctx, plate, y - 30, plate, y + 30, sc, 7);
      line(ctx, rest, y - 44, rest, y + 40, PAL.muted, 2, [8, 8]);
      if (!i) text(ctx, 'undeformed length', rest, y - 60, PAL.muted, { size: 18, align: 'center' });
      hbracket(ctx, plate, rest, y + 54, cp);
      text(ctx, fmt(m * xv, 3) + ' m', rest + 16, y + 54, cp, { size: 20, weight: 600 });
      text(ctx, i ? 'squeezed ' + N + 'x' : 'squeezed x', wall - 18, y, sc, { size: 20, weight: 600, align: 'right' });
      F.rich(ctx, i ? ['½k(' + N + 'x)² = ', [fmt(pe1 * N * N, 4) + ' J', ce], ' = ' + N * N + ' × ', [fmt(pe1, 4) + ' J', ce]] : ['½kx² = ', [fmt(pe1, 4) + ' J', ce]], rest + 44, y, { size: 21 });
    });
    /* the graph: a fixed frame of three steps of x by three steps of kx; only the tick values follow the slider */
    const ax = axes(ctx, box, [0, 3], [0, 3], { yl: 'force needed', yc: C('force'), nx: 3, ny: 3, fx: (v) => (v ? fmt(v * xv, 3) + ' m' : '0'), fy: (v) => (v ? fmt(v * K * xv, 1) + ' N' : '0') });
    const { X, Y } = ax, P = (u, v) => [X(u), Y(v)], shade = [0.4, 0.24, 0.13];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j <= i; j++) {
        tri(ctx, [P(i, j), P(i + 1, j), P(i + 1, j + 1)], alpha(ce, shade[i]), ce);
        text(ctx, fmt(pe1, 4) + ' J', X(i + 0.68), Y(j + 0.3), ce, { size: 17, weight: 600, align: 'center' });
        if (j < i) {
          tri(ctx, [P(i, j), P(i + 1, j + 1), P(i, j + 1)], alpha(ce, shade[i]), ce);
          text(ctx, fmt(pe1, 4) + ' J', X(i + 0.32), Y(j + 0.7), ce, { size: 17, weight: 600, align: 'center' });
        }
      }
      text(ctx, i ? 2 * i + 1 + ' more' : '1 triangle', X(i + 0.5), box.b + 60, ce, { size: 19, weight: 600, align: 'center' });
    }
    text(ctx, 'each further x costs', box.l - 16, box.b + 60, PAL.muted, { size: 18, align: 'right' });
    F.plot(ctx, ax, (v) => v, C('force'), { w: 5 });
    dot(ctx, X(1), Y(1), refs[0], true, 10); dot(ctx, X(N), Y(N), refs[1], true, 10);
    topline(ctx, N === 2 ? 'The second ' + fmt(xv, 3) + ' m costs three times the first, because the force is already ' + fmt(K * xv, 1) + ' N when it starts.'
      : 'Each further ' + fmt(xv, 3) + ' m costs more than the last: 1, then 3, then 5 triangles of ' + fmt(pe1, 4) + ' J.');
    readout(d.readout, `\\frac{\\tfrac{1}{2}\\kk(${N}\\kx)^2}{\\tfrac{1}{2}\\kk\\kx^2} = \\frac{${fmt(pe1 * N * N, 4)}\\ \\text{J}}{${fmt(pe1, 4)}\\ \\text{J}} = ${N * N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 7.11: the plucked guitar string. It swings through its rest
   line without end, trading the energy of its shape for the energy of
   its motion, so it moves; an endless swing has no period to scrub.
===================================================================== */
(function () {
  const d = sim('sim-guitar', 520);
  const x0 = ctl(d.controls, { label: '\\kx', cls: 'position', min: 0.002, max: 0.02, step: 0.001, value: 0.01, unit: 'm', dec: 3, onInput: reset, aria: 'pluck of the string' });
  const k = ctl(d.controls, { label: '\\kk', cls: 'stiffness', min: 200, max: 2000, step: 50, value: 800, unit: 'N/m', dec: 0, onInput: reset, aria: 'force constant of the string' });
  const cy = cycle(() => Infinity, 0);
  function reset() { cy.reset(); }
  /* A real string swings far too fast to watch, so a swing takes five seconds at the default
     800 N/m and goes as the square root of the force constant: a stiffer string comes back sooner. */
  const KREF = 800, SWING = 5, SC = 6000, GX = 40, GY = 285, GS = 1.02;
  const period = () => SWING * Math.sqrt(KREF / k.v);
  function draw() {
    const { ctx } = begin(d.c), mJ = (e) => fmt(e * 1000, 1) + ' mJ';
    const tau = REDUCED ? period() * 0.15 : cy.now();
    const xv = x0.v * Math.cos((TAU / period()) * tau);
    const E = 0.5 * k.v * x0.v * x0.v, PE = 0.5 * k.v * xv * xv, KE = Math.max(0, E - PE), ce = C('energy'), cs = F.ref('string');
    /* the guitar, and its string pulled aside over the sound hole, where the book pulls it */
    F.guitar(ctx, GX, GY, GS);
    const { nut, bridge } = F.guitar.string(GX, GS), px = GX + 656 * GS, dy = xv * SC;
    line(ctx, nut, GY, bridge, GY, PAL.muted, 2, [10, 10]);
    ctx.save(); ctx.strokeStyle = cs; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(GX + 20 * GS, GY - 8); ctx.lineTo(nut, GY); ctx.lineTo(px, GY + dy); ctx.lineTo(bridge, GY); ctx.stroke(); ctx.restore();
    dot(ctx, px, GY + dy, cs, true, 8);
    if (Math.abs(dy) > 26) {
      vbracket(ctx, px, GY, GY + dy, C('position'));
      text(ctx, 'x = ' + fmt(Math.abs(xv), 4) + ' m', px + 18, GY + dy / 2, C('position'), { weight: 600, bg: PAL.panel });
    }
    text(ctx, 'rest line', nut + 150, GY - 36, PAL.muted, { size: 18 });
    /* one bar, as tall as the energy the pluck put in, shared between shape and motion */
    const bx = 1130, bw = 100, bt = 140, bh = 290, hp = E > 0 ? (bh * PE) / E : 0;
    ctx.save(); ctx.fillStyle = alpha(ce, 0.8); ctx.fillRect(bx, bt + bh - hp, bw, hp); ctx.fillStyle = alpha(ce, 0.28); ctx.fillRect(bx, bt, bw, bh - hp);
    ctx.strokeStyle = ce; ctx.lineWidth = 2; ctx.strokeRect(bx, bt, bw, bh); ctx.restore();
    text(ctx, 'total ' + mJ(E), bx + bw / 2, bt - 26, ce, { size: 19, weight: 600, align: 'center' });
    [['KE', KE, bt + (bh - hp) / 2], ['PE_s', PE, bt + bh - hp / 2]].forEach(([s, v, ly]) => {
      text(ctx, s, bx + bw + 16, ly - 12, ce, { size: 20, weight: 600 });
      text(ctx, mJ(v), bx + bw + 16, ly + 12, ce, { size: 18 });
    });
    topline(ctx, KE < 0.02 * E ? 'At the full pluck the string is still, and all ' + mJ(E) + ' is in its shape.'
      : PE < 0.02 * E ? 'On the rest line the string is straight, and all ' + mJ(E) + ' is in its motion.'
      : 'Between the two, shape and motion share the same ' + mJ(E) + '.');
    const m = (e) => `${fmt(e * 1000, 1)}\\ \\text{mJ}`;
    readout(d.readout, `\\tfrac{1}{2}\\kk\\kx^2 = \\tfrac{1}{2}(${fmt(k.v, 0)}\\ \\text{N/m})(${fmt(x0.v, 3)}\\ \\text{m})^2 = ${m(E)} \\\\ \\kPEs + \\kKE = ${m(PE)} + ${m(KE)} = ${m(E)}`,
      'Slowed down: a real string swings hundreds of times a second.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   FIGURE 7.12: the toy car of Example 7.8, launched by a compressed
   spring and coasting to a shelf by either of two paths. A journey with
   a time in it, so it runs a finite loop with the scrubber; a bar per
   car keeps its account on one fixed joule scale.
===================================================================== */
(function () {
  const d = sim('sim-toy-car', 620);
  const xi = ctl(d.controls, { label: '\\kxi', cls: 'position', min: 0.03, max: 0.05, step: 0.0025, value: 0.04, unit: 'm', dec: 4, onInput: reset, aria: 'compression of the spring' });
  const hf = ctl(d.controls, { label: '\\khf', cls: 'position', min: 0, max: 0.24, step: 0.01, value: 0.18, unit: 'm', dec: 2, onInput: reset, aria: 'height of the shelf' });
  /* the example's car and spring; 600 units to the metre on the track, the compression drawn 1,500 */
  const M = 0.100, K = 250, SC = 600, GY = 265, X0 = 260, X1 = 1180, LSC = 1500, R = 54, DIPY = GY + 2 * R, LX = 600, CS = 0.7;
  function reset() { cy.reset(); }
  const energy = () => 0.5 * K * xi.v * xi.v;
  const speedAt = (E, h) => Math.sqrt(Math.max(0, (2 * (E - M * G * h)) / M));
  function buildA(h) {
    const pts = [];
    for (let px = X0; px <= X1; px += 10) pts.push([px, GY - SC * (px <= 320 ? 0 : px >= 800 ? h : h * SMOOTH((px - 320) / 480))]);
    return pts;
  }
  /* the alternate path: down from the release point, a dip, a loop whose top touches the starting level, and up to the same shelf */
  function buildB(h) {
    const pts = [[X0, GY], [280, GY]];
    for (let i = 1; i <= 24; i++) { const u = i / 24; pts.push([280 + u * 190, GY + SMOOTH(u) * (DIPY - GY)]); }
    for (let i = 1; i <= 13; i++) pts.push([470 + i * 10, DIPY]);
    for (let i = 1; i <= 48; i++) { const th = (i / 48) * TAU; pts.push([LX + R * Math.sin(th), DIPY - R + R * Math.cos(th)]); }
    for (let i = 1; i <= 18; i++) pts.push([LX + i * 10, DIPY]);
    for (let i = 1; i <= 36; i++) { const u = i / 36; pts.push([780 + u * 270, DIPY + SMOOTH(u) * (GY - h * SC - DIPY)]); }
    for (let px = 1060; px <= X1 - 90; px += 10) pts.push([px, GY - h * SC]);   /* it stops a car's length behind the other */
    return pts;
  }
  /* when each point of a path is reached; a car without the energy for the climb stops where its speed runs out */
  function timeline(all, E) {
    const ts = [0], hmax = E / (M * G), hOf = (p) => (GY - p[1]) / SC; let pts = all, stall = -1;
    for (let i = 1; i < all.length; i++) {
      const a = all[i - 1], b = all[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]) / SC;
      if (hOf(b) >= hmax) {
        const u = Math.max(0, Math.min(1, (hmax - hOf(a)) / (hOf(b) - hOf(a) || 1)));
        pts = all.slice(0, i).concat([[a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1])]]);
        ts.push(ts[i - 1] + (u * len) / Math.max(0.05, speedAt(E, hOf(a)) / 2)); stall = i; break;
      }
      ts.push(ts[i - 1] + len / speedAt(E, (hOf(a) + hOf(b)) / 2));
    }
    return { pts, all, ts, stall, T: ts[ts.length - 1] };
  }
  let memo = null;
  function tracks() {
    const key = xi.v + '|' + hf.v;
    if (memo && memo.key === key) return memo;
    const E = energy();
    memo = { key, E, A: timeline(buildA(hf.v), E), B: timeline(buildB(hf.v), E), rel: (Math.PI / 2) * Math.sqrt(M / K) };
    memo.T = memo.rel + Math.max(memo.A.T, memo.B.T);
    return memo;
  }
  const cy = cycle(() => tracks().T, 1.4);
  function at(tr, t) {
    const ts = tr.ts, last = ts.length - 1;
    if (t >= ts[last]) { const a = tr.pts[Math.max(0, last - 1)], b = tr.pts[last]; return { p: b, ang: tr.stall >= 0 ? Math.atan2(b[1] - a[1], b[0] - a[0]) : 0, done: true }; }
    let i = 1; while (i < last && ts[i] < t) i++;
    const u = (t - ts[i - 1]) / (ts[i] - ts[i - 1] || 1), a = tr.pts[i - 1], b = tr.pts[i];
    return { p: [a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1])], ang: Math.atan2(b[1] - a[1], b[0] - a[0]), done: false };
  }
  function trace(ctx, pts, color, w) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath();
    pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); ctx.restore();
  }
  /* a car with its wheels on the track at p, turned to the track's slope, and its velocity arrow */
  function drawCar(ctx, p, ang, color, v) {
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang); car(ctx, 0, -16 * CS, color, CS);
    if (v > 0.02) arrow(ctx, 38, -44, 38 + 45 * v, -44, C('velocity'), 5);
    ctx.restore();
  }
  /* the joule scale of the two bars: fixed, from the dip's −0.176 J to the 0.3125 J the largest compression stores */
  const J0 = 372, JS = 1050, XJ = (e) => J0 + e * JS;
  function row(ctx, y, color, E, peS, ke, peG, v) {
    const ce = C('energy'), bh = 34, band = (a, b, al) => { if (b - a > 1e-5) { ctx.save(); ctx.fillStyle = alpha(ce, al); ctx.fillRect(XJ(a), y, (b - a) * JS, bh); ctx.restore(); } };
    car(ctx, 96, y + bh / 2 - 2, color, 0.55);
    /* PE_g runs from zero, KE from where PE_g ends, PE_s after it, so the last band ends on the total */
    if (peG > 0) band(0, peG, 0.3);
    band(peG, peG + ke, 0.85);
    band(peG + ke, peG + ke + peS, 0.5);
    if (peG < -1e-4) {
      ctx.save(); ctx.fillStyle = alpha(ce, 0.3); ctx.fillRect(XJ(peG), y + bh + 5, -peG * JS, 10); ctx.restore();
    }
    text(ctx, fmt(v, 2) + ' m/s', 740, y + bh / 2, C('velocity'), { size: 19, weight: 600 });
    const J = (e) => [fmt(e, 3) + ' J', ce];
    F.rich(ctx, peS > 0.0005 ? ['PE_s ', J(peS), ' + KE ', J(ke), ' = ', J(E)] : ['KE ', J(ke), ' + PE_g ', J(peG), ' = ', J(E)], 872, y + bh / 2, { size: 19 });
  }
  function draw() {
    const { ctx } = begin(d.c);
    const T = tracks(), E = T.E, tau = cy.now(), ce = C('energy');
    const launching = tau < T.rel;
    const xc = launching ? xi.v * Math.cos(Math.sqrt(K / M) * tau) : 0, tr = Math.max(0, tau - T.rel);
    const A = launching ? { p: [X0 - xc * LSC, GY], ang: 0, done: false } : at(T.A, tr), B = launching ? A : at(T.B, tr);
    const hA = (GY - A.p[1]) / SC, hB = (GY - B.p[1]) / SC, peS = 0.5 * K * xc * xc;
    const keA = Math.max(0, E - peS - M * G * hA), keB = Math.max(0, E - peS - M * G * hB);
    const vA = Math.sqrt((2 * keA) / M), vB = Math.sqrt((2 * keB) / M);
    /* the launcher, the two paths, the starting level and the shelf's height */
    fixed(ctx, 40, GY - 80, 36, 80);
    line(ctx, 40, GY, X0, GY, PAL.ink, 4);
    line(ctx, X0, GY, X1 + 70, GY, PAL.muted, 2, [10, 10]);
    trace(ctx, T.B.all, PAL.muted, 3);
    trace(ctx, T.A.all, PAL.ink, 4);
    if (hf.v > 0.005) vbracket(ctx, X1 + 44, GY, GY - hf.v * SC, C('position'), 'h_f = ' + fmt(hf.v, 2) + ' m', 1);
    text(ctx, 'path of the car', 300, GY - 84, F.ref('toy-car'), { size: 19, weight: 600 });
    text(ctx, 'alternate path', 350, GY + 98, F.ref('loop-car'), { size: 19, weight: 600, align: 'right' });
    const rear = (launching ? A.p[0] : X0) - 30;
    spring(ctx, 76, GY - 20, rear, GY - 20, 8, 15, F.ref('launcher'), 4);
    if (launching && xc > 0.001) hbracket(ctx, rear, X0 - 30, GY + 34, C('position'), 'x = ' + fmt(xc, 3) + ' m', { side: 'below' });
    drawCar(ctx, B.p, B.ang, F.ref('loop-car'), launching ? 0 : vB);
    drawCar(ctx, A.p, A.ang, F.ref('toy-car'), vA);
    /* the account: each car's energies on one scale, every bar ending on the total */
    const yA = 442, yB = 508, bh = 34;
    row(ctx, yA, F.ref('toy-car'), E, peS, keA, M * G * hA, vA);
    row(ctx, yB, F.ref('loop-car'), E, peS, keB, M * G * hB, vB);
    line(ctx, XJ(0), yA - 12, XJ(0), yB + bh + 18, PAL.ink, 2);
    line(ctx, XJ(E), yA - 12, XJ(E), yB + bh + 18, ce, 2, [8, 6]);
    text(ctx, '0', XJ(0), yA - 26, PAL.muted, { size: 18, align: 'center' });
    text(ctx, 'total ' + fmt(E, 3) + ' J', XJ(E), yA - 26, ce, { size: 18, weight: 600, align: 'center' });
    F.legend(ctx, { l: 150, r: 1250, t: 566, b: 606 }, [
      { s: 'PE_g, of height (below zero in the dip)', color: alpha(ce, 0.3), kind: 'swatch' },
      { s: 'KE, of motion', color: alpha(ce, 0.85), kind: 'swatch' },
      { s: 'PE_s, in the spring', color: alpha(ce, 0.5), kind: 'swatch' },
    ], { corner: 'tl', row: true, panel: false, size: 18 });
    const short = T.A.stall >= 0 || T.B.stall >= 0;
    topline(ctx, launching ? 'The spring hands its ' + fmt(E, 3) + ' J to the car.'
      : short ? fmt(E, 3) + ' J cannot lift the car ' + fmt(hf.v, 2) + ' m, which would take ' + fmt(M * G * hf.v, 3) + ' J, so neither car reaches the shelf.'
      : A.done && B.done ? 'Both cars reach the ' + fmt(hf.v, 2) + ' m shelf at ' + fmt(speedAt(E, hf.v), 3) + ' m/s, whichever path they took.'
      : 'Each car carries the same ' + fmt(E, 3) + ' J the whole way, shared differently between motion and height.');
    const ke = E - M * G * hf.v;
    readout(d.readout, short
      ? `\\tfrac{1}{2}\\kk\\kxi^2 = ${fmt(E, 4)}\\ \\text{J} < \\km\\kg\\khf = ${fmt(M * G * hf.v, 4)}\\ \\text{J}`
      : `\\tfrac{1}{2}\\km\\kvf^2 = \\tfrac{1}{2}\\kk\\kxi^2 - \\km\\kg\\khf = ${fmt(E, 4)}\\ \\text{J} - ${fmt(M * G * hf.v, 4)}\\ \\text{J} = ${fmt(ke, 4)}\\ \\text{J} \\\\ \\kvf = \\sqrt{\\frac{2(${fmt(ke, 4)}\\ \\text{J})}{0.100\\ \\text{kg}}} = ${fmt(speedAt(E, hf.v), 3)}\\ \\text{m/s}`);
  }
  /* the launch lasts 0.03 s of the trip's 0.7 s or so, so it is shown slower than the run */
  register(d.fig, { update: (dt) => cy.step(dt, () => (cy.now() < tracks().rel ? tracks().rel / 0.9 : tracks().T / 5)), draw });
})();
};
