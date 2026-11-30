/* Figures for section 8.2 Impulse. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.2'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, strip, axes, nice, curve, fixed, pinned } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) host.appendChild(el('small', null, small)); }

const RAD = Math.PI / 180, TAU = 2 * Math.PI;
/* a whole number with thousands separators, which is how this section's forces read */
const whole = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* the same inside TeX, where a bare comma is punctuation and takes a space after it */
const wholeT = (x) => whole(x).replace(/,/g, '{,}');

/* ---------- sprites drawn here ---------- */
/* a car seat facing right, the hips of its passenger over (x, y − 74): a cushion and a backrest, in the muted ink of the scene's furniture */
function seat(ctx, x, y) {
  ctx.save(); ctx.fillStyle = PAL.muted; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - 58, y - 190); ctx.lineTo(x - 44, y - 58); ctx.lineTo(x + 34, y - 58); ctx.stroke();
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 30, y - 50); ctx.lineTo(x - 30, y); ctx.moveTo(x + 16, y - 50); ctx.lineTo(x + 16, y); ctx.stroke();
  ctx.restore();
}
/* a rounded block from x1 to x2 between y1 and y2, tinted in its colour and outlined */
function pad(ctx, x1, y1, x2, y2, r, color) {
  ctx.save(); ctx.fillStyle = alpha(color, 0.3); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
  r = Math.min(r, (x2 - x1) / 2);
  ctx.moveTo(x1 + r, y1); ctx.lineTo(x2, y1); ctx.lineTo(x2, y2); ctx.lineTo(x1 + r, y2);
  ctx.quadraticCurveTo(x1, y2, x1, y2 - r); ctx.lineTo(x1, y1 + r); ctx.quadraticCurveTo(x1, y1, x1 + r, y1);
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
/* a billiard ball centered on (x, y), its number in a pale disc as a pool ball carries it */
function ball(ctx, x, y, color, n, r = 20) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.arc(x, y, r * 0.56, 0, TAU); ctx.fill(); ctx.restore();
  text(ctx, String(n), x, y + 1, PAL.ink, { size: 17, weight: 600, align: 'center', base: 'middle' });
}
/* =====================================================================
   SIM: two passengers of 75 kg ride into a sudden stop, one against the
   dashboard and one against an airbag. Both lose the same momentum; the
   airbag takes longer over it and pushes with less force. The scene is a
   close-up in slow motion on one scale: 150 units to the metre and 60
   seconds of the drawing's clock to the second, so the approach, the give
   of each surface (v Δt / 2) and the two contact times are all in
   proportion. Below, each stop is a rectangle of force against time, and
   the two rectangles have the same area.
===================================================================== */
(function () {
  const d = sim('sim-impulse', 860);
  const M = 75, TH = 0.004, SC = 150, SLOW = 60, GAP = 60;
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 10, max: 30, step: 1, value: 20, unit: 'm/s', dec: 0, onInput: reset, aria: 'speed before the stop' });
  const dt = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 0.005, max: 0.04, step: 0.001, value: 0.02, unit: 's', dec: 3, onInput: reset, aria: 'time the airbag takes to stop the passenger' });
  const approach = () => GAP / ((SC * v.v) / SLOW);
  const cy = cycle(() => approach() + SLOW * Math.max(dt.v, TH), 1.2);
  function reset() { cy.reset(); }
  /* the arrows are on scales fixed from the slider maxima: 200 units at 2,250 kg·m/s (75 kg at 30 m/s)
     and 300 units at 600,000 N, which holds the dashboard's 562,500 N at 30 m/s. Neither is capped. */
  const PK = 200 / 2250, FK = 300 / 600000, FL = 430;
  function draw() {
    const { ctx } = begin(d.c);
    const p = M * v.v, tr = (cy.now() - approach()) / SLOW;
    const cp = C('momentum'), cf = C('force'), cpass = F.ref('passenger');
    const lanes = [
      { x: 200, T: TH, color: F.ref('dashboard'), name: 'no airbag: the dashboard', bag: 0 },
      { x: 880, T: dt.v, color: F.ref('airbag'), name: 'an airbag', bag: 120 },
    ];
    lanes.forEach((L) => {
      const k = Math.min(1, Math.max(0, tr / L.T)), Fn = p / L.T;
      /* the chest closes the gap at v, then is slowed evenly to rest over T, sinking v T / 2 into the surface */
      const give = v.v * L.T * (k - (k * k) / 2) * SC, gap = tr < 0 ? -tr * v.v * SC : 0;
      const face0 = L.x + 16 + GAP, face = face0 + give, px = face - 16 - gap, dash = face0 + L.bag;
      line(ctx, L.x - 130, FL, L.x + 470, FL, PAL.muted, 3);
      /* the dashboard over the footwell, and the airbag standing out of it */
      ctx.save(); ctx.fillStyle = alpha(lanes[0].color, 0.3); ctx.strokeStyle = lanes[0].color; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
      const dx = dash + (L.bag ? 0 : give);
      ctx.moveTo(dx, FL - 235); ctx.lineTo(L.x + 470, FL - 235); ctx.lineTo(L.x + 470, FL); ctx.lineTo(dash + 150, FL); ctx.lineTo(dash + 150, FL - 100); ctx.lineTo(dx, FL - 100);
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      if (L.bag) pad(ctx, face, FL - 228, dash, FL - 108, 46, L.color);
      text(ctx, L.name, L.x + 170, 104, L.color, { size: 22, weight: 600, align: 'center' });
      seat(ctx, L.x, FL);
      F.silhouette(ctx, { x: px, y: FL, s: 1.6, pose: 'sit', color: cpass });
      /* the momentum still to be taken away, above the passenger's head */
      const len = p * (1 - k) * PK;
      if (k < 1) {
        arrow(ctx, px - 20, FL - 262, px - 20 + len, FL - 262, cp, 5);
        text(ctx, 'p = ' + whole(p * (1 - k)) + ' kg·m/s', px - 20, FL - 290, cp, { size: 20, weight: 600 });
      } else text(ctx, 'p = 0', px - 20, FL - 290, cp, { size: 20, weight: 600 });
      /* the push of the surface on the chest, its head where it acts; it stays, faint, once the stop is over */
      if (tr >= 0) {
        ctx.save(); ctx.globalAlpha = k < 1 ? 1 : 0.4; arrow(ctx, face + 6 + Fn * FK, FL - 150, face + 6, FL - 150, cf, 5); ctx.restore();
        text(ctx, 'F = ' + whole(Fn) + ' N for ' + fmt(L.T, 3) + ' s', L.x - 130, FL + 44, cf, { size: 20, weight: 600 });
      }
    });
    /* the graph: each stop as a rectangle of force against time. Fixed axes: the time is the slider's
       own range, 0 to 0.04 s, and the force runs to 600,000 N, above the 562,500 N of the dashboard at 30 m/s. */
    const box = { l: 230, r: 1290, t: 560, b: 770 };
    const g = axes(ctx, box, [0, 0.04], [0, 600000], { xl: 't (s)', xc: C('time'), yl: 'F (N)', yc: cf, nx: 4, ny: 3, fx: (t) => fmt(t, 2), fy: (q) => whole(q) });
    lanes.forEach((L) => {
      const Fn = p / L.T;
      ctx.save(); ctx.fillStyle = alpha(cp, 0.22); ctx.fillRect(g.X(0), g.Y(Fn), g.X(L.T) - g.X(0), g.Y(0) - g.Y(Fn));
      ctx.strokeStyle = L.color; ctx.lineWidth = 4; ctx.strokeRect(g.X(0), g.Y(Fn), g.X(L.T) - g.X(0), g.Y(0) - g.Y(Fn)); ctx.restore();
    });
    if (tr > 0) {
      const tc = Math.min(tr, Math.max(dt.v, TH));
      line(ctx, g.X(tc), box.t, g.X(tc), box.b, C('time'), 2, [4, 8]);
      text(ctx, 't = ' + fmt(tc, 3) + ' s', Math.max(g.X(tc), box.l + 150), box.t - 14, C('time'), { size: 17, weight: 600, align: 'center' });
    }
    F.legend(ctx, g, [
      { s: 'the dashboard', color: lanes[0].color, w: 4 },
      { s: 'the airbag', color: lanes[1].color, w: 4 },
      { s: 'each area is Δp = ' + whole(p) + ' kg·m/s', color: alpha(cp, 0.3), kind: 'swatch' },
    ], { corner: 'tr' });
    const ratio = String(+(dt.v / TH).toFixed(2));
    topline(ctx, 'The airbag takes ' + ratio + ' times as long to stop the passenger, so its force is ' + ratio + ' times smaller.');
    const row = (name, T) => `\\text{${name}: }\\kFnet = \\frac{\\kdp}{\\kdt} = \\frac{(${M}\\ \\text{kg})(${fmt(v.v, 0)}\\ \\text{m/s})}{${fmt(T, 3)}\\ \\text{s}} = ${wholeT(p / T)}\\ \\text{N}`;
    readout(d.readout, row('dashboard', TH) + ' \\\\ ' + row('airbag', dt.v));
  }
  register(d.fig, { update: (s) => cy.step(s, () => 1), draw });
})();

/* =====================================================================
   SIM: the two billiard balls of Example 8.3 striking the rigid wall,
   ball 1 along the perpendicular and ball 2 at θ from it, at one speed.
   The wall reverses the momentum across it and leaves the momentum along
   it alone, so each impulse is normal to the wall and ball 2's is the
   smaller. The scene is on the left; on the right each ball's two momenta
   are drawn from one tail with the change between their heads, the two
   changes one under the other so their lengths can be compared.
===================================================================== */
(function () {
  const d = sim('sim-billiard', 790);
  const M = 0.16;
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 60, step: 1, value: 30, unit: '°', dec: 0, onInput: reset, aria: 'angle of ball 2 from the perpendicular' });
  const u = ctl(d.controls, { label: '\\ku', cls: 'velocity', min: 1, max: 5, step: 0.5, value: 4, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of each ball' });
  const IN = 1.8, OUT = 1.8;
  const cy = cycle(() => IN + OUT, 1.2);
  function reset() { cy.reset(); }
  /* every momentum arrow is on one fixed scale, 300 units per kg·m/s: the largest momentum the slider
     reaches, 0.16 kg at 5 m/s, is 240 units, and the largest change, twice that, is 480. None is capped. */
  const K = 300, RUN = 280, R = 20;
  function draw() {
    const { ctx } = begin(d.c);
    const a = th.v * RAD, p = M * u.v, L = p * K, ca = Math.cos(a), sa = Math.sin(a);
    const tau = cy.now(), hit = tau >= IN, q = hit ? (tau - IN) / OUT : 1 - tau / IN;
    const cp = C('momentum'), cf = C('force'), cw = F.ref('wall'), cb = F.ref('ball'), cang = C('angle');
    const lab = F.labeller(ctx, 790);
    const WX = 470;
    fixed(ctx, WX, 124, 120, 616);
    line(ctx, WX, 124, WX, 740, cw, 4);
    text(ctx, 'a rigid wall', WX + 60, 766, cw, { size: 17, align: 'center' });
    /* the two balls: where each touches the wall, and the angle its path makes with the perpendicular */
    const balls = [{ n: 1, y: 165, c: 1, s: 0, row: 170 }, { n: 2, y: 510, c: ca, s: sa, row: 350 }];
    balls.forEach((B) => {
      const X = WX - R, Y = B.y;
      line(ctx, X - RUN * B.c, Y - RUN * B.s, X, Y, PAL.rule, 3, [8, 8]);
      if (B.s > 0) line(ctx, X, Y, X - RUN * B.c, Y + RUN * B.s, PAL.rule, 3, [8, 8]);
      /* the momentum on the way in and on the way out, each beside its leg of the path and clear of the wall */
      const ox = 44 * B.c - 36 * B.s, oy = 44 * B.s + 36 * B.c;
      arrow(ctx, X - ox - L * B.c, Y - oy - L * B.s, X - ox, Y - oy, cp, 5);
      if (hit) arrow(ctx, X - ox, Y + oy, X - ox - L * B.c, Y + oy + L * B.s, cp, 5);
      const bx = X - (q * RUN) * B.c, by = Y + (hit ? 1 : -1) * (q * RUN) * B.s;
      ball(ctx, bx, by, cb, B.n, R);
      if (hit) arrow(ctx, WX + 4, Y, WX + 4 + 2 * p * B.c * 60, Y, cf, 5);
    });
    if (hit) text(ctx, 'force on the wall', WX + 60, 102, cf, { size: 18, weight: 600, align: 'center' });
    const X2 = WX - R, Y2 = 510;
    line(ctx, X2 - 410, Y2, X2, Y2, PAL.muted, 2, [10, 10]);
    text(ctx, 'perpendicular', X2 - 410, Y2 + 24, PAL.muted, { size: 17 });
    if (th.v > 4) {
      F.angleArc(ctx, { x: X2, y: Y2 }, 110, Math.PI - a, Math.PI, 'θ = ' + fmt(th.v, 0) + '°', lab, cang);
      if (hit) F.angleArc(ctx, { x: X2, y: Y2 }, 110, Math.PI, Math.PI + a, 'θ = ' + fmt(th.v, 0) + '°', lab, cang);
    }
    /* on the right: both momenta of a ball from one tail, and the change from the head of one to the head of the
       other, drawn a row under the heads with a faint drop from each so that it never lies along the momenta */
    const OX = 1010, dps = [];
    balls.forEach((B) => {
      const oy = B.row, hx = L * B.c, hy = L * B.s, dy = oy + hy + 48, dp = 2 * p * B.c;
      text(ctx, 'ball ' + B.n, 640, oy, PAL.ink, { size: 22, weight: 600, base: 'middle' });
      dot(ctx, OX, oy, PAL.ink, true, 5);
      arrow(ctx, OX, oy, OX + hx, oy + hy, cp, 5);
      lab.beside({ x1: OX, y1: oy, x2: OX + hx, y2: oy + hy }, 'left', 'p before', cp, 20);
      if (hit) {
        arrow(ctx, OX, oy, OX - hx, oy + hy, cp, 5);
        lab.beside({ x1: OX, y1: oy, x2: OX - hx, y2: oy + hy }, 'right', 'p after', cp, 20);
        line(ctx, OX + hx, oy + hy + 8, OX + hx, dy, alpha(PAL.ink, 0.4), 1.5, [4, 6]); line(ctx, OX - hx, oy + hy + 8, OX - hx, dy, alpha(PAL.ink, 0.4), 1.5, [4, 6]);
        arrow(ctx, OX + hx, dy, OX - hx, dy, cp, 7);
        F.label(ctx, 'Δp = ' + fmt(dp, 2) + ' kg·m/s', OX, dy + 8, { side: 'below', color: cp, gap: 22, leader: false, H: 790 });
        dps.push(dy);
      }
    });
    /* ball 1's change carried down beside ball 2's, so the shortfall shows */
    if (hit && th.v > 0) [-1, 1].forEach((sg) => line(ctx, OX + sg * L, dps[0] + 54, OX + sg * L, dps[1] + 14, alpha(cp, 0.45), 2, [10, 10]));
    lab.flush();
    if (th.v > 0) F.rich(ctx, ['Along the wall ball 2 keeps its ', [fmt(p * sa, 2) + ' kg·m/s', cp], '.'], OX, 712, { size: 20, align: 'center' });
    F.rich(ctx, ['Across the wall its ', [fmt(p * ca, 2) + ' kg·m/s', cp], ' is reversed.'], OX, 742, { size: 20, align: 'center' });
    topline(ctx, !hit
      ? 'Each ball carries ' + fmt(p, 2) + ' kg·m/s into the wall at ' + fmt(u.v, 1) + ' m/s.'
      : th.v === 0
        ? 'Both balls strike head-on, and the wall gives them the same impulse.'
        : 'The wall gives ball 1 ' + fmt(1 / ca, 3) + ' times the impulse it gives ball 2, at any speed.');
    const sub = `(${fmt(M, 2)}\\ \\text{kg})(${fmt(u.v, 1)}\\ \\text{m/s})`;
    readout(d.readout, `\\text{ball 1: }\\Delta p_x = -2\\km\\ku = -2${sub} = -${fmt(2 * p, 2)}\\ \\text{kg}\\cdot\\text{m/s} \\\\ `
      + `\\text{ball 2: }\\Delta p_x = -2\\km\\ku\\cos\\ktheta = -2${sub}\\cos ${fmt(th.v, 0)}^\\circ = -${fmt(2 * p * ca, 2)}\\ \\text{kg}\\cdot\\text{m/s}`);
  }
  register(d.fig, { update: (s) => cy.step(s, () => 1), draw });
})();

/* =====================================================================
   FIGURE 8.2: the actual force on a bouncing ball and the steady force
   that gives the same impulse. The reader sets the steady force; where
   the part of the bump above it equals the gaps under it, the two areas
   are the same and the steady force is the effective force. No clock
   runs in it, so it is a still picture that answers its sliders.
===================================================================== */
(function () {
  const d = sim('sim-effective-force', 640);
  const fp = ctl(d.controls, { label: '\\kF_{\\text{peak}}', cls: 'force', min: 100, max: 400, step: 10, value: 300, unit: 'N', dec: 0, aria: 'peak of the actual force' });
  const dur = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 0.01, max: 0.04, step: 0.002, value: 0.03, unit: 's', dec: 3, aria: 'length of the contact' });
  /* the bump is F_peak sin²: its mean over the contact is half its peak, which is where the circle on the track sits */
  const lv = ctl(d.controls, { label: '\\text{steady }\\kF', cls: 'force', key: 'steady', min: 20, max: 400, step: 5, value: 150, unit: 'N', dec: 0, aria: 'steady force', specials: [{ at: () => fp.v / 2, label: 'the effective force' }] });
  const T1 = 0.005;
  function draw() {
    const { ctx } = begin(d.c);
    const D = dur.v, t2 = T1 + D, P = fp.v, Lv = lv.v, feff = P / 2, imp = feff * D, match = Math.abs(Lv - feff) < 0.5;
    const cf = C('force'), ct = C('time'), cp = C('momentum');
    /* fixed axes: 0 to 0.05 s holds the longest contact, which ends at 0.045 s, and 0 to 500 N holds the two force sliders' 400 N with room over the peak for its name */
    const box = { l: 200, r: 1300, t: 130, b: 500 };
    const g = axes(ctx, box, [0, 0.05], [0, 500], { xl: 't (s)', xc: ct, yl: 'F (N)', yc: cf, nx: 5, ny: 5, fx: (t) => fmt(t, 2), fy: (q) => fmt(q, 0) });
    const Fa = (t) => (t <= T1 || t >= t2 ? 0 : P * Math.pow(Math.sin((Math.PI * (t - T1)) / D), 2));
    const N = 240, ts = Array.from({ length: N + 1 }, (_, i) => T1 + (D * i) / N);
    const region = (top, bot, fill) => {
      ctx.save(); ctx.beginPath(); ts.forEach((t, i) => (i ? ctx.lineTo(g.X(t), g.Y(top(t))) : ctx.moveTo(g.X(t), g.Y(top(t)))));
      for (let i = N; i >= 0; i--) ctx.lineTo(g.X(ts[i]), g.Y(bot(ts[i])));
      ctx.closePath(); fill(); ctx.restore();
    };
    /* what the two share, pale; the bump above the steady force, solid; the gaps under the steady force, hatched */
    region((t) => Math.min(Fa(t), Lv), () => 0, () => { ctx.fillStyle = alpha(cp, 0.14); ctx.fill(); });
    region((t) => Math.max(Fa(t), Lv), () => Lv, () => { ctx.fillStyle = alpha(cp, 0.5); ctx.fill(); });
    const hatch = (x, y, w, h) => { ctx.strokeStyle = alpha(cp, 0.75); ctx.lineWidth = 2; ctx.beginPath(); for (let s = x - h; s < x + w; s += 11) { ctx.moveTo(s, y + h); ctx.lineTo(s + h, y); } ctx.stroke(); };
    region(() => Lv, (t) => Math.min(Fa(t), Lv), () => { ctx.clip(); hatch(g.X(T1), g.Y(Lv), g.X(t2) - g.X(T1), g.Y(0) - g.Y(Lv)); });
    let above = 0, below = 0;
    for (let i = 0; i < N; i++) { const f = Fa(T1 + (D * (i + 0.5)) / N) - Lv; if (f > 0) above += (f * D) / N; else below -= (f * D) / N; }
    ctx.save(); ctx.strokeStyle = cf; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
    ctx.strokeRect(g.X(T1), g.Y(Lv), g.X(t2) - g.X(T1), g.Y(0) - g.Y(Lv)); ctx.restore();
    line(ctx, g.X(0), g.Y(Lv), g.X(T1), g.Y(Lv), alpha(cf, 0.5), 2, [4, 8]);
    curve(ctx, Fa, 0, 0.05, g.X, g.Y, cf, 5, 300);
    text(ctx, 'F_{actual}', g.X(T1 + D / 2), g.Y(Math.max(P, Lv)) - 24, cf, { size: 21, weight: 600, align: 'center' });
    text(ctx, (match ? 'F_{eff} = ' : 'steady F = ') + fmt(Lv, 0) + ' N', g.X(t2) + 14, g.Y(Lv), cf, { size: 21, weight: 600, base: 'middle' });
    line(ctx, g.X(T1), g.Y(0) + 10, g.X(T1), g.Y(0) + 34, PAL.muted, 2);
    line(ctx, g.X(t2), g.Y(0) + 10, g.X(t2), g.Y(0) + 34, PAL.muted, 2);
    text(ctx, 't₁', g.X(T1), g.Y(0) + 54, PAL.ink, { size: 21, weight: 600, align: 'center' });
    text(ctx, 't₂', g.X(t2), g.Y(0) + 54, PAL.ink, { size: 21, weight: 600, align: 'center' });
    F.legend(ctx, g, [
      { s: 'above the steady force, ' + fmt(above, 2) + ' kg·m/s', color: alpha(cp, 0.5), kind: 'swatch' },
      { s: 'gaps under it, ' + fmt(below, 2) + ' kg·m/s', draw: (c, x, y) => { c.save(); c.beginPath(); c.rect(x - 14, y - 8, 28, 16); c.clip(); hatch(x - 14, y - 8, 28, 16); c.restore(); c.save(); c.strokeStyle = alpha(cp, 0.75); c.lineWidth = 1.5; c.strokeRect(x - 14, y - 8, 28, 16); c.restore(); } },
    ], { corner: 'above' });
    const st = fmt(Lv * D, 2), ac = fmt(imp, 2);
    topline(ctx, match
      ? 'A steady ' + fmt(Lv, 0) + ' N over the same ' + fmt(D, 3) + ' s gives the ball the same impulse, ' + ac + ' kg·m/s.'
      : 'A steady ' + fmt(Lv, 0) + ' N would give ' + st + ' kg·m/s, ' + (Lv > feff ? 'more' : 'less') + ' than the ' + ac + ' kg·m/s of the actual force.');
    readout(d.readout, match
      ? `\\kdp = \\kFeff\\kdt = (${fmt(Lv, 0)}\\ \\text{N})(${fmt(D, 3)}\\ \\text{s}) = ${ac}\\ \\text{kg}\\cdot\\text{m/s}`
      : `\\kF\\kdt = (${fmt(Lv, 0)}\\ \\text{N})(${fmt(D, 3)}\\ \\text{s}) = ${st}\\ \\text{kg}\\cdot\\text{m/s} ${Lv > feff ? '>' : '<'} \\kdp = ${ac}\\ \\text{kg}\\cdot\\text{m/s}`);
  }
  register(d.fig, { update: () => {}, draw });
})();
};
