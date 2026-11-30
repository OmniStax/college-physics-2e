/* Figures for section 8.1 Linear Momentum and Force. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.1'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, rich, topline, strip, scale, axes, legend, hbracket } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- helpers shared by the two figures ---------- */
const TAU = 2 * Math.PI;
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* three significant figures, never in exponent form, with commas above a thousand */
const sig3 = (x) => { const a = Math.abs(x); const s = a.toPrecision(3); return (x < 0 ? '−' : '') + (a >= 1000 ? commas(Math.round(Number(s))) : s); };
/* the same inside TeX, where a bare comma is punctuation and takes a space after it */
const sig3t = (x) => sig3(x).replace(/,/g, '{,}');

/* ---------- sprites, in the colour they are handed ---------- */
/* a football lying on its long axis, centered on (x, y) */
function football(ctx, x, y, color, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0, 30, 17, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = PAL.panel; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(11, 0);
  for (let i = -1; i <= 1; i++) { ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); }
  ctx.stroke(); ctx.restore();
}
/* a tennis ball centered on (x, y) */
function tennisBall(ctx, x, y, color, r = 21, filled = true) {
  ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = color; ctx.fillStyle = filled ? color : PAL.panel;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = filled ? PAL.panel : color; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x - r * 1.1, y, r * 1.1, -0.8, 0.8); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + r * 1.1, y, r * 1.1, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke(); ctx.restore();
}

/* =====================================================================
   SIM: what a momentum is worth. The football player and the football of
   Example 8.1 meet the same steady opposing force at the same line. The
   force takes momentum from each at the same rate, so the football, with
   1/85.9 of the player's momentum, is at rest almost at once and the
   player runs on. One stop of the player per loop, with the scrubber.
===================================================================== */
(function () {
  const d = sim('sim-momentum', 850);
  const Fo = ctl(d.controls, { label: '\\kFnet', cls: 'force', min: 100, max: 500, step: 10, value: 100, unit: 'N', dec: 0, onInput: reset, aria: 'force opposing each of them' });
  const mp = ctl(d.controls, { label: '\\km_{\\htmlData{ref=player}{\\text{player}}}', cls: 'mass', min: 60, max: 130, step: 1, value: 110, unit: 'kg', dec: 0, onInput: reset, aria: 'mass of the player' });
  const vp = ctl(d.controls, { label: '\\kv_{\\htmlData{ref=player}{\\text{player}}}', cls: 'velocity', min: 2, max: 8, step: 0.25, value: 8, unit: 'm/s', dec: 2, onInput: reset, aria: 'speed of the player' });
  /* the football of the example is fixed: 0.410 kg at 25.0 m/s, 10.25 kg·m/s */
  const MB = 0.41, VB = 25, PB = 10.25;
  const r3 = (x) => fmt(Math.round(x * 1000 + 1e-6) / 1000, 3);
  const TP = () => (mp.v * vp.v) / Fo.v;            /* the player's stopping time, the loop */
  const cy = cycle(TP, 1.6);
  function reset() { cy.reset(); }
  /* Fixed frames, from the slider limits. The ground is −2 to 44 m: the longest stop is
     130 kg × (8 m/s)² / (2 × 100 N) = 41.6 m. The graph is 0 to 12 s by 0 to 1200 kg·m/s: the
     most momentum is 130 × 8 = 1040 kg·m/s and the longest stop 10.4 s. Velocity arrows are
     12 units per m/s and force arrows 0.5 unit per newton in both lanes. */
  const L = 70, R = 1330, X = (m) => L + ((m + 2) / 46) * (R - L);
  function draw() {
    const { ctx } = begin(d.c);
    const F0 = Fo.v, pp = mp.v * vp.v, Tp = pp / F0, Tb = PB / F0, t = cy.now();
    const at = (m, v, T) => { const u = Math.min(t, T); return { x: v * u - 0.5 * (F0 / m) * u * u, v: Math.max(0, v - (F0 / m) * u), p: Math.max(0, m * v - F0 * u), done: t >= T - 1e-9 }; };
    const P = at(mp.v, vp.v, Tp), B = at(MB, VB, Tb), cp = F.ref('player'), cb = F.ref('football');
    topline(ctx, t < 1e-6 ? 'The same steady ' + fmt(F0, 0) + ' N pushes back on each of them from the dashed line on.'
      : P.done ? 'The player has ' + sig3(pp / PB) + ' times the momentum of the football and takes ' + sig3(pp / PB) + ' times as long to stop.'
      : 'At $\\kt = ' + fmt(t, 2) + '\\ \\text{s}$ ' + (B.done ? 'the football is at rest and the player still has ' + fmt(P.p, 0) + ' kg·m/s.' : 'the football has ' + fmt(B.p, 1) + ' kg·m/s left and the player ' + fmt(P.p, 0) + ' kg·m/s.'));
    line(ctx, X(0), 92, X(0), 478, PAL.muted, 2, [8, 10]);
    text(ctx, 'the force acts from here on', X(0) + 14, 304, PAL.muted, { size: 17 });
    /* one lane: the ground, the body, its velocity above it and the force meeting its front */
    function lane(S, yG, yBody, yV, front, body, name, T, col, side) {
      strip(ctx, L, R, yG, 44);
      const x = X(S.x);
      body(x);
      if (S.v * 12 > 14) { arrow(ctx, x, yV, x + S.v * 12, yV, C('velocity'), 5); text(ctx, fmt(S.v, S.v < 10 ? 2 : 1) + ' m/s', x + S.v * 12 + 12, yV, C('velocity'), { size: 20, weight: 600 }); }
      if (!S.done) { arrow(ctx, x + front + F0 * 0.5, yBody, x + front, yBody, C('force'), 5); text(ctx, fmt(F0, 0) + ' N', x + front + F0 * 0.5 + 10, yBody, C('force'), { size: 20, weight: 600 }); }
      else if (side) rich(ctx, ['at rest after ', [T + ' s', C('time')]], x + front + 12, yBody, { size: 20 });
      else rich(ctx, ['at rest after ', [T + ' s', C('time')]], Math.min(x, R - 130), yV, { size: 20, align: 'center' });
      text(ctx, name, R, yG + 46, col, { size: 20, weight: 600, align: 'right' });
    }
    lane(P, 236, 176, 100, 34, (x) => F.silhouette(ctx, { x, y: 240, s: 0.8, pose: P.done ? 'stand' : 'run', phase: (P.x * 0.45) % 1, color: cp }),
      'the football player, ' + fmt(mp.v, 0) + ' kg', fmt(Tp, 2), cp);
    lane(B, 424, 386, 342, 38, (x) => football(ctx, x, 386, cb),
      'the hard-thrown football, 0.410 kg', r3(Tb), cb, true);
    scale(ctx, X, 0, 40, 10, 500, 'm', 1);
    /* the momentum each still has, against the time since the force came on */
    const box = { l: 150, r: 1300, t: 596, b: 796 };
    const ax = axes(ctx, box, [0, 12], [0, 1200], { nx: 6, ny: 4, xl: 't (s)', yl: 'p (kg·m/s)', xc: C('time'), yc: C('momentum') });
    line(ctx, ax.X(0), ax.Y(pp), ax.X(Tp), ax.Y(0), cp, 5);
    line(ctx, ax.X(0), ax.Y(PB), ax.X(Tb), ax.Y(0), cb, 5);
    line(ctx, ax.X(t), ax.Y(0), ax.X(t), ax.Y(P.p), PAL.muted, 2, [4, 8]);
    dot(ctx, ax.X(Math.min(t, Tb)), ax.Y(B.p), cb, true, 7);
    dot(ctx, ax.X(t), ax.Y(P.p), cp, true, 9);
    rich(ctx, ['both slopes: ', ['−' + fmt(F0, 0) + ' kg·m/s', C('momentum')], ' every second, the force of ', [fmt(F0, 0) + ' N', C('force')]], box.r - 14, box.t + 24, { size: 19, align: 'right' });
    legend(ctx, ax, [{ s: 'player: ' + sig3(pp) + ' kg·m/s, gone in ' + fmt(Tp, 2) + ' s', color: cp }, { s: 'football: 10.3 kg·m/s, gone in ' + r3(Tb) + ' s', color: cb }], { corner: 'above' });
    const one = (sym, m, v, T) => `\\kdt = \\frac{${sym}}{\\kFnet} = \\frac{(${m}\\ \\text{kg})(${v}\\ \\text{m/s})}{${fmt(F0, 0)}\\ \\text{N}} = ${T}\\ \\text{s}`;
    tex(d.readout, one('\\kpplayer', fmt(mp.v, 0), fmt(vp.v, 2), fmt(Tp, 2)) + ' \\\\ ' + one('\\kpball', '0.410', '25.0', r3(Tb)));
  }
  F.hover(d.stage, () => { const t = cy.now(), F0 = Fo.v, u = Math.min(t, TP()), ub = Math.min(t, PB / F0);
    return [{ x: X(vp.v * u - 0.5 * (F0 / mp.v) * u * u), y: 190, r: 55, name: 'the football player' }, { x: X(VB * ub - 0.5 * (F0 / MB) * ub * ub), y: 386, r: 34, name: 'the hard-thrown football' }]; });
  register(d.fig, { update: (dt) => cy.step(dt, () => TP() / 5.5), draw });
})();

/* =====================================================================
   SIM: the net force is the rate at which the momentum changes. The loop
   is the contact of Example 8.2: the strings push the tennis ball with a
   steady force, the ball's momentum climbs a straight line, and the slope
   of that line is the force. The scene is to scale, so a longer contact
   carries the ball farther on the strings.
===================================================================== */
(function () {
  const d = sim('sim-force', 820);
  /* contact 2 to 8 ms, the range of the time axis; both sliders catch on the example's values */
  const dt = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 2, max: 8, step: 0.5, value: 5, unit: 'ms', dec: 1, detents: [{ v: 5, label: 'Example 8.2' }], snap: true, onInput: reset, aria: 'contact time' });
  const vf = ctl(d.controls, { label: '\\kvf', cls: 'velocity', min: 20, max: 80, step: 1, value: 58, unit: 'm/s', dec: 0, detents: [{ v: 58, label: 'Example 8.2' }], snap: true, onInput: reset, aria: 'speed just after impact' });
  const M = 0.057, DPX = M * 58, FX = DPX / 0.005;        /* the ball, and the example's 3.306 kg·m/s and 661 N */
  const T = () => dt.v / 1000;
  const cy = cycle(T, 1.6);
  function reset() { cy.reset(); }
  /* The scene is 3000 units to the meter: the ball's radius of 3.35 cm is 100 units and the
     farthest it is carried, ½ × 80 m/s × 8 ms = 0.32 m, is 960. Velocity arrows are 3 units
     per m/s and the force arrow 0.2 unit per newton (2280 N at most, 456 units). */
  const SC = 3000, RB = 100, X0 = 200, YB = 245;
  const where = () => { const tc = T(), tau = Math.min(cy.now(), tc); return X0 + 0.5 * (vf.v / tc) * tau * tau * SC; };
  function draw() {
    const { ctx } = begin(d.c);
    const tc = T(), dp = M * vf.v, Fn = dp / tc;
    const tau = Math.min(cy.now(), tc), f = tau / tc, v = vf.v * f, p = dp * f, x = where();
    const cr = F.ref('racquet'), cb = F.ref('tennis-ball');
    topline(ctx, f < 0.01 ? 'The ball rests against the strings, about to be given ' + fmt(dp, 2) + ' kg·m/s in ' + fmt(dt.v, 1) + ' ms.'
      : f > 0.999 ? 'Giving the ball ' + fmt(dp, 2) + ' kg·m/s in ' + fmt(dt.v, 1) + ' ms takes a steady ' + sig3(Fn) + ' N.'
      : 'At $\\kt = ' + fmt(tau * 1000, 1) + '\\ \\text{ms}$ the ball has ' + fmt(p, 2) + ' of the ' + fmt(dp, 2) + ' kg·m/s it will leave with.');
    /* where the two met, then the strings (edge on, cropped above and below) and the ball now */
    line(ctx, X0 - RB - 4, 92, X0 - RB - 4, 408, PAL.muted, 2, [8, 10]);
    tennisBall(ctx, X0, YB, PAL.muted, RB, false);
    line(ctx, x - RB - 4, 92, x - RB - 4, 408, cr, 7);
    tennisBall(ctx, x, YB, cb, RB);
    text(ctx, 'strings', x - RB + 6, 106, cr, { size: 19, weight: 600 });
    if (v * 3 > 14) arrow(ctx, x, YB - RB - 26, x + v * 3, YB - RB - 26, C('velocity'), 5);
    text(ctx, 'v = ' + fmt(v, 1) + ' m/s', x, YB - RB - 54, C('velocity'), { size: 20, weight: 600 });
    line(ctx, x, YB, x + Fn * 0.2 - 10, YB, PAL.panel, 11);
    arrow(ctx, x, YB, x + Fn * 0.2, YB, C('force'), 6);
    text(ctx, 'F_{net} = ' + sig3(Fn) + ' N', Math.max(x + Fn * 0.2 + 12, x + RB + 12), YB, C('force'), { size: 22, weight: 600 });
    if (x - X0 > 4) hbracket(ctx, X0, x, 384, PAL.muted, 'carried ' + fmt(((x - X0) / SC) * 100, 1) + ' cm');
    /* the momentum the ball has, against the time in contact: 0 to 8 ms by 0 to 5 kg·m/s
       (0.057 kg × 80 m/s = 4.56 kg·m/s at most) */
    const box = { l: 170, r: 1150, t: 524, b: 744 };
    const ax = axes(ctx, box, [0, 8], [0, 5], { nx: 4, ny: 5, xl: 't (ms)', yl: 'p (kg·m/s)', xc: C('time'), yc: C('momentum') });
    const moved = Math.abs(dt.v - 5) > 1e-6 || Math.abs(vf.v - 58) > 1e-6;
    if (moved) line(ctx, ax.X(0), ax.Y(0), ax.X(5), ax.Y(DPX), alpha(C('momentum'), 0.55), 3, [10, 10]);
    line(ctx, ax.X(0), ax.Y(0), ax.X(dt.v), ax.Y(dp), C('momentum'), 5);
    /* the slope triangle: the run along the axis, the rise at the end of the contact */
    line(ctx, ax.X(0), ax.Y(0), ax.X(dt.v), ax.Y(0), C('time'), 5);
    line(ctx, ax.X(dt.v), ax.Y(0), ax.X(dt.v), ax.Y(dp), C('momentum'), 3, [10, 10]);
    const ym = (ax.Y(0) + ax.Y(dp)) / 2;
    text(ctx, 'Δp = ' + fmt(dp, 2) + ' kg·m/s', ax.X(dt.v) + 14, ym - 14, C('momentum'), { size: 20, weight: 600 });
    text(ctx, 'Δt = ' + fmt(dt.v, 1) + ' ms', ax.X(dt.v) + 14, ym + 14, C('time'), { size: 20, weight: 600 });
    const steep = dp / dt.v > 1.2;
    rich(ctx, ['slope = ', ['Δp', C('momentum')], ' / ', ['Δt', C('time')], ' = ', [sig3(Fn) + ' N', C('force')]], steep ? box.r - 18 : box.l + 18, box.t + 26, { size: 22, weight: 600, align: steep ? 'right' : 'left' });
    line(ctx, ax.X(0), ax.Y(p), ax.X(dt.v * f), ax.Y(p), PAL.muted, 2, [4, 8]);
    dot(ctx, ax.X(dt.v * f), ax.Y(p), C('momentum'), true, 9);
    if (moved) legend(ctx, ax, [{ s: 'this contact: ' + sig3(Fn) + ' N', color: C('momentum') }, { s: 'Example 8.2: ' + sig3(FX) + ' N', color: alpha(C('momentum'), 0.55), dash: [10, 10] }], { corner: 'above' });
    tex(d.readout, `\\kFnet = \\frac{\\kdp}{\\kdt} = \\frac{\\km(\\kvf - \\kvi)}{\\kdt} = \\frac{(0.057\\ \\text{kg})(${fmt(vf.v, 0)}\\ \\text{m/s} - 0\\ \\text{m/s})}{${fmt(dt.v, 1)}\\times 10^{-3}\\ \\text{s}} = ${sig3t(Fn)}\\ \\text{N}`);
  }
  F.hover(d.stage, () => [{ x: where(), y: YB, r: RB, name: 'the tennis ball' }, { x: where() - RB - 4, y: 130, r: 40, name: 'the racquet’s strings, edge on' }, { x: where() - RB - 4, y: 370, r: 40, name: 'the racquet’s strings, edge on' }, { x: X0, y: YB, r: RB, name: 'where the ball met the strings' }]);
  register(d.fig, { update: (dt2) => cy.step(dt2, () => T() / 5), draw });
})();
};
