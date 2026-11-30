/* Figures for section 7.2 Kinetic Energy and the Work-Energy Theorem.
   Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.2'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, topline, hbracket, vbracket, axes, nice, block, pinned } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) host.appendChild(el('small', null, small)); }

/* ---------- helpers shared by the figures ---------- */
const TAU = 2 * Math.PI;
const commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* a number with no trailing noise: three significant figures, grouped in thousands */
const sig3 = (x) => { const a = Math.abs(x); const s = a >= 1000 ? commas(String(Math.round(a))) : a.toPrecision(3); return (x < 0 ? '−' : '') + s; };
/* an energy stated in the unit that reads best at its size */
const joules = (j) => (Math.abs(j) >= 10000 ? sig3(j / 1000) + ' kJ' : sig3(j) + ' J');
/* the decimals a tick label needs for the step nice() chose */
const decs = (r) => { const st = (r.hi - r.lo) / r.n; return st >= 1 ? 0 : st >= 0.1 ? 1 : 2; };
/* a roller belt running from x1 to x2 at the height y: a rail and its rollers */
function belt(ctx, x1, x2, y) {
  line(ctx, x1, y, x2, y, PAL.muted, 4);
  ctx.save(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3;
  for (let x = x1 + 26; x < x2; x += 52) { ctx.beginPath(); ctx.arc(x, y + 17, 15, 0, TAU); ctx.stroke(); }
  ctx.restore();
  line(ctx, x1, y + 34, x2, y + 34, PAL.rule, 3);
}
/* a filled rectangle between two levels, in logical units */
function bar(ctx, x, w, y1, y2, color, a) {
  ctx.save(); ctx.fillStyle = alpha(color, a); ctx.fillRect(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1)); ctx.restore();
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1)); ctx.restore();
}

/* =====================================================================
   FIGURE 7.3: the work as the area under the F cos θ against d graph.
   Part (a) is one rectangle; part (b) cuts the area under a varying
   force into strips. The reader picks how the force varies and how many
   strips to cut, and sees the strips' sum close on the area. No clock.
===================================================================== */
(function () {
  const d = sim('sim-area', 650);
  const shape = F.choice(d.controls, { label: '\\text{force}', key: 'shape', value: 'steady', aria: 'how the force varies along the push',
    options: [{ value: 'steady', label: 'steady' }, { value: 'rising', label: 'rising' }, { value: 'hump', label: 'builds and fades' }] });
  const ff = ctl(d.controls, { label: '(\\kF\\cos\\ktheta)_{\\text{max}}', cls: 'force', min: 20, max: 200, step: 5, value: 115, unit: 'N', dec: 0, aria: 'the greatest force component along the displacement' });
  const dd = ctl(d.controls, { label: '\\kd', cls: 'position', min: 0.2, max: 1, step: 0.05, value: 0.8, unit: 'm', dec: 2, aria: 'the distance the force acts through' });
  const nn = ctl(d.controls, { label: '\\text{strips}', cls: '', key: 'strips', min: 1, max: 16, step: 1, value: 6, unit: '', dec: 0, aria: 'the number of strips' });
  const ro = F.readout(d);
  function draw() {
    const { ctx } = begin(d.c);
    const Fm = ff.v, D = dd.v, n = Math.round(nn.v), kind = shape.value;
    const cF = C('force'), cE = C('energy'), cD = C('position');
    /* the force component at the distance x: steady, rising in a straight line from 0.4 of its greatest
       value (the book's part (b) is such a line), or building from zero and fading back to it */
    const f = (x) => { const s = x / D; return kind === 'steady' ? Fm : kind === 'rising' ? Fm * (0.4 + 0.6 * s) : Fm * 4 * s * (1 - s); };
    const exact = kind === 'steady' ? Fm * D : kind === 'rising' ? 0.7 * Fm * D : (2 / 3) * Fm * D;
    /* fixed axes: the sliders' own ranges, 0 to 1.0 m by 0 to 200 N */
    const box = { l: 170, r: 1290, t: 150, b: 520 };
    const g = axes(ctx, box, [0, 1], [0, 200], { xl: 'd (m)', xc: cD, yl: 'F cos θ (N)', yc: cF, nx: 5, ny: 4, fx: (v) => fmt(v, 1) });
    /* the strips: each as wide as d / n and as tall as the force at its middle */
    const di = D / n, Fi = [], Wi = [];
    for (let i = 0; i < n; i++) { Fi.push(f((i + 0.5) * di)); Wi.push(Fi[i] * di); }
    const sum = Wi.reduce((a, b) => a + b, 0), mk = Math.floor((n - 1) / 2);
    for (let i = 0; i < n; i++) bar(ctx, g.X((i + 0.5) * di), g.X(di) - g.X(0), g.Y(0), g.Y(Fi[i]), cE, i === mk && n > 1 ? 0.5 : 0.2);
    /* the force itself over the strips, and where it stops */
    F.plot(ctx, g, f, cF, { x: [0, D], w: 5 });
    dot(ctx, g.X(0), g.Y(f(0)), cF, false, 10); dot(ctx, g.X(D), g.Y(f(D)), cF, true, 10);
    /* one strip named, as the book names one: its width under the axis, its work over its top */
    const xa = g.X(mk * di), xb = g.X((mk + 1) * di);
    const dS = n > 1 ? sig3(di) : fmt(di, 2);
    hbracket(ctx, xa, xb, box.b + 62, cD, (n > 1 ? 'd_i = ' : 'd = ') + dS + ' m', { side: 'below' });
    const top = Math.min(g.Y(Fi[mk]), g.Y(f(mk * di)), g.Y(f((mk + 1) * di)));
    const wS = (n > 1 ? 'W_i = ' : 'W = ') + sig3(Fi[mk]) + ' N × ' + dS + ' m = ' + sig3(Wi[mk]) + ' J';
    /* kept clear of the force axis when the strip is narrow and at the left */
    F.label(ctx, wS, Math.max((xa + xb) / 2, box.l + 24 + F.measure(ctx, wS, { size: 20, weight: 600 }) / 2), top, { side: 'above', color: cE, weight: 600, gap: 30, bg: PAL.panel });
    const many = n > 1 ? n + ' strips add to ' : 'One strip holds ';
    topline(ctx, kind === 'steady'
      ? 'The force holds at ' + sig3(Fm) + ' N through ' + fmt(D, 2) + ' m, and the area under it is ' + sig3(exact) + ' J of work.'
      : kind === 'rising'
        ? many + sig3(sum) + ' J, the whole area under the line: what a strip leaves out on one side it adds on the other.'
        : many + sig3(sum) + ' J; the area under the curve is ' + sig3(exact) + ' J.');
    const terms = n === 1 ? `(${sig3(Fi[0])}\\ \\text{N})(${fmt(D, 2)}\\ \\text{m})` : n <= 4 ? Wi.map((w) => sig3(w) + '\\ \\text{J}').join(' + ') : `${sig3(Wi[0])}\\ \\text{J} + ${sig3(Wi[1])}\\ \\text{J} + \\cdots + ${sig3(Wi[n - 1])}\\ \\text{J}`;
    const sumLine = `\\kW ${kind === 'hump' ? '\\approx' : '='} \\sum_i (\\kF\\cos\\ktheta)_{i(\\text{ave})}\\,{\\kd}_i = ${terms} = ${sig3(sum)}\\ \\text{J}`;
    const N = '\\ \\text{N}', M = '\\ \\text{m}';
    ro.set(kind === 'steady'
      ? (n === 1 ? '' : sumLine + '\\\\') + `\\kW = (\\kF\\cos\\ktheta)\\kd = (${sig3(Fm)}${N})(${fmt(D, 2)}${M}) = ${sig3(exact)}\\ \\text{J}`
      : kind === 'rising'
        ? sumLine + `\\\\ \\text{area under the line} = \\tfrac{1}{2}(${sig3(0.4 * Fm)}${N} + ${sig3(Fm)}${N})(${fmt(D, 2)}${M}) = ${sig3(exact)}\\ \\text{J}`
        : sumLine + `\\\\ \\text{area under the curve} = \\tfrac{2}{3}(${sig3(Fm)}${N})(${fmt(D, 2)}${M}) = ${sig3(exact)}\\ \\text{J}`,
      undefined, { form: kind + (n === 1 ? 1 : 2) });
  }
  register(d.fig, { update: () => {}, draw, arrive: false });
})();

/* =====================================================================
   FIGURE 7.4: the package on the roller belt. The push runs once per
   loop. Under the belt, on the belt's own distance scale, each force is
   plotted against the distance, and the area swept under it is the work
   it has done; the bars add those works to the starting kinetic energy.
===================================================================== */
(function () {
  const M = 30, G = 9.80;                        /* the book's 30.0-kg package, and its g */
  const d = sim('sim-package', 940);
  const fa = ctl(d.controls, { label: '\\kFa', cls: 'force', min: 40, max: 160, step: 5, value: 120, unit: 'N', dec: 0, onInput: reset, aria: 'the applied force' });
  const fr = ctl(d.controls, { label: '\\kff', cls: 'force', min: 0, max: 30, step: 1, value: 5, unit: 'N', dec: 2, onInput: reset, aria: 'the friction force' });
  const dd = ctl(d.controls, { label: '\\kd', cls: 'position', min: 0.2, max: 1, step: 0.05, value: 0.8, unit: 'm', dec: 3, onInput: reset, aria: 'the distance of the push' });
  const v0 = ctl(d.controls, { label: '\\kvo', cls: 'velocity', min: 0, max: 1.5, step: 0.1, value: 0.5, unit: 'm/s', dec: 3, onInput: reset, aria: 'the initial speed' });
  /* the push: a constant net force from v0 through the distance d */
  const push = () => {
    const Fn = fa.v - fr.v, a = Fn / M, D = dd.v, u = v0.v;
    const vf = Math.sqrt(u * u + 2 * a * D), T = (vf - u) / a;
    return { Fn, a, D, u, vf, T, x: (t) => u * t + 0.5 * a * t * t };
  };
  const cy = cycle(() => push().T, 1.6);
  function reset() { cy.reset(); }
  const ro = F.readout(d);
  const J = (x) => fmt(x, 2);
  function draw() {
    const { ctx } = begin(d.c);
    const p = push(), t = cy.now(), done = t >= p.T - 1e-9;
    const x = done ? p.D : Math.min(p.D, p.x(t));
    /* every number shown comes from the distance to the centimetre, so the sums add up as written */
    const xq = done ? p.D : Math.round(x * 100) / 100;
    const KE0 = 0.5 * M * p.u * p.u, Wapp = fa.v * xq, Wfr = -fr.v * xq, Wnet = Wapp + Wfr, KE = KE0 + Wnet, v = Math.sqrt((2 * KE) / M);
    const cF = C('force'), cE = C('energy'), cD = C('position'), cV = C('velocity');
    /* one distance scale for the belt and the graph under it: 600 units to the metre from x = 300 */
    const X = (m) => 300 + 600 * m, yB = 320, bw = 140, bh = 100, px = X(x), py = yB - bh / 2;
    /* one length to the newton for all four forces: 0.6 units, so the 294-N weight is 176 long */
    const FS = 0.6, wl = M * G * FS;
    belt(ctx, 90, 1350, yB);
    dot(ctx, X(0), yB - 8, cD, false, 9);
    hbracket(ctx, X(0), Math.max(X(0) + 2, px), 128, cD, 'd = ' + fmt(xq, 2) + ' m');
    F.cardboardBox(ctx, px, py, bw, bh, F.ref('package'));
    text(ctx, 'm = 30.0 kg', px, py - 26, C('mass'), { size: 17, weight: 600, align: 'center', bg: PAL.soft });
    /* the push arrives at the left face and friction at the right, as the book draws them */
    arrow(ctx, px - bw / 2 - fa.v * FS - 4, py + 12, px - bw / 2 - 4, py + 12, cF, 5);
    text(ctx, 'F_app = ' + sig3(fa.v) + ' N', px - bw / 2 - 10, py - 18, cF, { size: 20, weight: 600, align: 'right' });
    if (fr.v > 0.01) {
      const fl = Math.max(16, fr.v * FS), xr = px + bw / 2 + bh / 4 + 4;   /* 5 N is 3 units long: the head alone */
      arrow(ctx, xr + fl, py + 12, xr, py + 12, cF, 5);
      text(ctx, 'f = ' + fmt(fr.v, 2) + ' N', xr + fl + 10, py + 12, cF, { size: 20, weight: 600 });
    }
    arrow(ctx, px, 168, px + Math.max(12, v * 40), 168, cV, 5);
    text(ctx, 'v = ' + fmt(v, 2) + ' m/s', px + Math.max(12, v * 40) + 12, 168, cV, { size: 20, weight: 600 });
    /* the weight and the normal force under the belt, equal and opposite, doing no work */
    arrow(ctx, px - 30, yB + 2, px - 30, yB + 2 + wl, cF, 5); text(ctx, 'w = 294 N', px - 44, yB + 2 + wl - 22, cF, { size: 20, weight: 600, align: 'right' });
    arrow(ctx, px + 30, yB + 2 + wl, px + 30, yB + 2, cF, 5); text(ctx, 'N = 294 N', px + 44, yB + 2 + wl - 22, cF, { size: 20, weight: 600 });
    /* the forces along the belt against the distance. Fixed axes: 0 to 1.0 m, the distance slider's
       range, by −90 to 180 N, which holds the 160 N and the −30 N the force sliders reach. */
    const gbox = { l: X(0), r: X(1), t: 590, b: 850 };
    const g = axes(ctx, gbox, [0, 1], [-90, 180], { xl: 'd (m)', xc: cD, yl: 'force (N)', yc: cF, nx: 5, ny: 3, fx: (u) => fmt(u, 1), fy: (u) => fmt(u, 0) });
    bar(ctx, (g.X(0) + g.X(xq)) / 2, g.X(xq) - g.X(0), g.Y(0), g.Y(fa.v), cE, 0.28);
    if (fr.v > 0.01) bar(ctx, (g.X(0) + g.X(xq)) / 2, g.X(xq) - g.X(0), g.Y(0), g.Y(-fr.v), cE, 0.6);
    line(ctx, g.X(0), g.Y(0), g.X(1), g.Y(0), PAL.muted, 2);
    line(ctx, g.X(0), g.Y(fa.v), g.X(p.D), g.Y(fa.v), cF, 5);
    line(ctx, g.X(p.D), g.Y(fa.v), g.X(p.D), g.Y(-fr.v), cF, 2, [4, 8]);
    text(ctx, 'F_app', g.X(p.D) + 12, g.Y(fa.v) - 12, cF, { size: 18, weight: 600 });
    if (fr.v > 0.01) { line(ctx, g.X(0), g.Y(-fr.v), g.X(p.D), g.Y(-fr.v), cF, 3); text(ctx, '−f', g.X(p.D) + 12, g.Y(-fr.v) + 18, cF, { size: 18, weight: 600 }); }
    /* the package's place on the graph, straight under it, broken where the axis title stands */
    line(ctx, px, yB + 38, px, gbox.t - 40, cD, 2, [4, 8]); line(ctx, px, gbox.t, px, gbox.b, cD, 2, [4, 8]);
    /* each work named inside its area, or beside it where a short push leaves the area too narrow */
    const wide = g.X(p.D) - g.X(0) >= 280, lx = wide ? g.X(p.D / 2) : g.X(p.D) + 56, la = wide ? 'center' : 'left';
    text(ctx, 'W_app = ' + J(Wapp) + ' J', lx, g.Y(fa.v / 2) + (wide ? 0 : 8), cE, { size: 20, weight: 600, align: la, bg: PAL.panel });
    if (fr.v > 0.01) text(ctx, 'W_fr = ' + J(Wfr) + ' J', lx, g.Y(-fr.v) + (wide ? 22 : 18), cE, { size: 20, weight: 600, align: la, bg: PAL.panel });
    /* the account: the starting kinetic energy, plus the work of the push, less the work of friction.
       Fixed axis 0 to 200 J: ½ × 30 kg × (1.5 m/s)² + 160 N × 1.0 m = 193.75 J is the most the sliders reach. */
    const ebox = { l: 1060, r: 1370, t: 590, b: 850 };
    const e = axes(ctx, ebox, [0, 4], [0, 200], { yl: 'energy (J)', yc: cE, nx: 0, ny: 4, fy: (u) => fmt(u, 0) });
    const bx = [0.5, 1.5, 2.5, 3.5].map((u) => e.X(u)), w = 52;
    const lv = [[0, KE0], [KE0, KE0 + Wapp], [KE0 + Wapp, KE], [0, KE]], al = [0.12, 0.28, 0.6, 0.85];
    const nm = ['KE_0', 'W_app', 'W_fr', 'KE'], val = [J(KE0), '+' + J(Wapp), J(Wfr), J(KE)];
    lv.forEach(([a, b], i) => {
      bar(ctx, bx[i], w, e.Y(a), e.Y(b), cE, al[i]);
      if (i < 3) line(ctx, bx[i] + w / 2, e.Y(b), bx[i + 1] - w / 2, e.Y(b), PAL.muted, 2, [4, 6]);
      text(ctx, nm[i], bx[i], ebox.b + 26, cE, { size: 18, weight: 600, align: 'center' });
      text(ctx, val[i], bx[i], ebox.b + 52, cE, { size: 16, weight: 600, align: 'center' });
    });
    topline(ctx, xq < 0.005
      ? 'The package starts at ' + fmt(p.u, 2) + ' m/s with ' + J(KE0) + ' J of kinetic energy.'
      : done
        ? 'Over ' + fmt(p.D, 2) + ' m the net work is ' + J(Wnet) + ' J, and the package leaves the push at ' + fmt(v, 2) + ' m/s with ' + J(KE) + ' J.'
        : 'After ' + fmt(xq, 2) + ' m the net work is ' + J(Wnet) + ' J, and the package moves at ' + fmt(v, 2) + ' m/s.');
    const KEf = KE0 + p.Fn * p.D;
    ro.set(
      `\\kWnet = \\kFnet\\kd = (${sig3(fa.v)}\\ \\text{N} - ${fmt(fr.v, 2)}\\ \\text{N})(${fmt(xq, 2)}\\ \\text{m}) = ${J(Wnet)}\\ \\text{J}`
      + `\\\\ \\kWnet = \\tfrac{1}{2}\\km\\kv^2 - \\tfrac{1}{2}\\km\\kvo^2 = ${J(KE)}\\ \\text{J} - ${J(KE0)}\\ \\text{J} = ${J(Wnet)}\\ \\text{J}`,
      fr.v > 0.01
        ? 'After the push, friction alone takes the ' + J(KEf) + ' J away over ' + J(KEf) + ' J ÷ ' + fmt(fr.v, 2) + ' N = ' + (KEf / fr.v >= 10 ? fmt(Math.round((KEf / fr.v) * 10 + 1e-6) / 10, 1) : fmt(KEf / fr.v, 2)) + ' m.'
        : 'With no friction nothing takes the kinetic energy away after the push, and the package keeps its speed.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => push().T / 5), draw, arrive: false });
})();

/* =====================================================================
   SIM: kinetic energy against speed, for the book's car at 100 km/h and
   at 50 km/h. Kinetic energy is a property of a speed rather than of a
   history, so nothing runs: the figure answers its two sliders.
===================================================================== */
(function () {
  const d = sim('sim-ke', 640);
  const kmh = (v) => fmt(v * 3.6, 0) + ' km/h';
  const mm = ctl(d.controls, { label: '\\km', cls: 'mass', min: 600, max: 1200, step: 50, value: 900, unit: 'kg', dec: 0, aria: 'the mass of the car' });
  const vv = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 0, max: 36, step: 0.1, value: 27.8, unit: 'm/s', dec: 1, aria: 'the speed of the car',
    detents: [{ v: 13.9, label: '50 km/h' }, { v: 27.8, label: '100 km/h' }], snap: true });
  function draw() {
    const { ctx } = begin(d.c);
    const m = mm.v, v = vv.v, half = v / 2, cE = C('energy'), cV = C('velocity');
    const ke = (u) => 0.5 * m * u * u / 1000;      /* in kJ */
    /* fixed axes: the speed slider's 0 to 36 m/s, shown to 40, by 0 to 800 kJ, which holds the
       778 kJ of the heaviest car at the greatest speed. Neither range moves. */
    const box = { l: 170, r: 900, t: 140, b: 520 };
    const g = axes(ctx, box, [0, 40], [0, 800], { xl: 'v (m/s)', xc: cV, yl: 'KE (kJ)', yc: cE, nx: 4, ny: 4, fx: (u) => fmt(u, 0), fy: (u) => fmt(u, 0) });
    F.plot(ctx, g, ke, cE, { x: [0, 36], w: 5 });
    /* the same two energies as bars on the graph's own scale: the tall one cut into blocks the size of the short one */
    const bx = [1040, 1230], bw = 130;
    [[half, 0], [v, 1]].forEach(([u, i]) => {
      const y = g.Y(ke(u));
      line(ctx, g.X(u), box.b, g.X(u), y, cV, 2, [4, 8]);
      line(ctx, g.X(u), y, bx[i] - bw / 2, y, cE, 2, [10, 10]);
      bar(ctx, bx[i], bw, box.b, y, cE, 0.4);
      if (i) for (let k = 1; k < 4; k++) line(ctx, bx[i] - bw / 2, g.Y(ke(half) * k), bx[i] + bw / 2, g.Y(ke(half) * k), PAL.panel, 3);
      dot(ctx, g.X(u), y, cE, !!i, 10);
      text(ctx, fmt(u, 1) + ' m/s', bx[i], box.b + 30, cV, { size: 19, weight: 600, align: 'center' });
      text(ctx, sig3(ke(u)) + ' kJ', bx[i], box.b + 58, cE, { size: 19, weight: 600, align: 'center' });
    });
    line(ctx, bx[0] - bw / 2 - 20, box.b, bx[1] + bw / 2 + 20, box.b, PAL.muted, 2);
    topline(ctx, v < 0.05
      ? 'A car at rest has no kinetic energy, whatever its mass.'
      : 'At ' + fmt(v, 1) + ' m/s (' + kmh(v) + ') the ' + fmt(m, 0) + '-kg car carries ' + sig3(ke(v)) + ' kJ, four times the ' + sig3(ke(half)) + ' kJ it carries at ' + kmh(half) + '.');
    readout(d.readout, `\\kKE = \\tfrac{1}{2}\\km\\kv^2 = \\tfrac{1}{2}(${fmt(m, 0)}\\ \\text{kg})(${fmt(v, 1)}\\ \\text{m/s})^2 = ${sig3(ke(v))}\\ \\text{kJ}`);
  }
  register(d.fig, { update: () => {}, draw, arrive: false });
})();

};
