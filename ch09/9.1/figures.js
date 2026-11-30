/* Figures for section 9.1 The First Condition for Equilibrium.
   Boots against the section's text article. Figure 9.2, the motionless person,
   is the book's own image. The car drives, because the book's v arrow says it
   does, and the second hockey stick turns, because the book's curved arrows
   say so. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['9.1'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, register, begin, line, arrow, dot, text, headline, vbracket, car, axes, curve, cycle, hover } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- helpers shared by the figures ---------- */
const G = 9.80;
const commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const N0 = (x) => commas(fmt(x, 0)).replace(/^-/, '\u2212');   /* a force in whole newtons, with commas and a true minus */
const NT = (x) => commas(fmt(x, 0)).replace(/,/g, '{,}');              /* the same number, written for KaTeX */
const cap = (L, m) => Math.max(0, Math.min(L, m));


/* =====================================================================
   FIGURE 9.3: the car in dynamic equilibrium. The book's green arrow says
   the car moves, so it does: it crosses the stage with its forces attached,
   20 s of the drive in 5 s, and the graph below draws its speed. While the
   tires' force and the air friction are equal the line is flat; set them
   apart and it tilts. The book prints no numbers: the 1,200 kg, the forces
   and the speed are ours.
   Scales: F_app and f share 0.1 unit per newton (1,400 N is 140 units). The
   weight and the four normal forces are on a scale of their own, w 150 units
   and each N a quarter of it, and carry no numbers in the scene. The graph
   runs 0 to 20 s and 0 to 50 m/s (25 m/s gaining 1.17 m/s each second over
   the 500 m of road takes 14.8 s and reaches 42.3 m/s).
===================================================================== */
(function () {
  const d = sim('sim-car', 794);
  const Fa = ctl(d.controls, { label: '\\kFa', cls: 'force', min: 0, max: 1400, step: 10, value: 700, unit: 'N', dec: 0, aria: 'applied force between the tires and the road', onInput: reset,
    specials: [{ at: () => ff.v, label: 'equilibrium' }] });
  const ff = ctl(d.controls, { label: '\\kff', cls: 'force', min: 0, max: 1400, step: 10, value: 700, unit: 'N', dec: 0, aria: 'air friction on the car', onInput: reset,
    specials: [{ at: () => Fa.v, label: 'equilibrium' }] });
  const v0 = ctl(d.controls, { label: '\\kv_0', cls: 'velocity', min: 10, max: 25, step: 0.5, value: 20, unit: 'm/s', dec: 1, aria: 'speed the car starts with', onInput: reset });
  Fa.refresh();
  const M = 1200, ROAD = 500, TMAX = 20;
  const acc = () => (Fa.v - ff.v) / M;
  /* the drive ends after 20 s, at the end of the 500 m of road, or where the car stops, whichever comes first */
  function span() {
    const a = acc(); let T = TMAX;
    if (a < 0) T = Math.min(T, -v0.v / a);
    const q = a === 0 ? ROAD / v0.v : (-v0.v + Math.sqrt(Math.max(0, v0.v * v0.v + 2 * a * ROAD))) / a;
    if (q > 0) T = Math.min(T, q);
    return T;
  }
  const cy = cycle(span, 1.2);
  function reset() { cy.reset(); }
  const GY = 352, S = 4, X0 = 306, X1 = 1060, KH = 0.1, LW = 160;
  const GB = { l: 170, r: 1250, t: 524, b: 714 };
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const cf = C('force'), cv = C('velocity'), cc = F.ref('car');
    const a = acc(), net = Fa.v - ff.v, ok = Math.abs(net) < 1e-9, T = span(), t = Math.min(cy.now(), T);
    const s = v0.v * t + 0.5 * a * t * t, v = Math.max(0, v0.v + a * t);
    const x = X0 + (X1 - X0) * Math.min(1, s / ROAD), cgy = GY - 78;
    hits = [];
    /* the road, and the car on it with its windows */
    line(ctx, 30, GY, 1370, GY, PAL.muted, 3);
    car(ctx, x, GY - 16 * S, cc, S);
    ctx.save(); ctx.translate(x, GY - 16 * S); ctx.scale(S, S); ctx.fillStyle = PAL.panel;
    ctx.beginPath(); ctx.moveTo(4, -21); ctx.lineTo(14, -21); ctx.lineTo(24, -11); ctx.lineTo(4, -11); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, -21); ctx.lineTo(0, -21); ctx.lineTo(0, -11); ctx.lineTo(-19, -11); ctx.closePath(); ctx.fill();
    ctx.restore();
    hits.push({ x, y: GY - 90, r: 70, name: 'the car, ' + N0(M) + ' kg' });
    /* the four normal forces, one up into each tire, the far pair a little to the right as the book's view shows them */
    [-96, -62, 96, 130].forEach((o, i) => {
      arrow(ctx, x + o, GY + 8 + LW / 4, x + o, GY + 8, cf, 4);
      text(ctx, 'N', x + o + (i % 2 ? 17 : -17), GY + 36, cf, { size: 20, weight: 600, align: 'center' });
      hits.push({ x: x + o, y: GY + 26, r: 16, name: 'normal force on one tire, a quarter of ' + N0(M * G) + ' N' });
    });
    /* the weight, from the middle of the body */
    dot(ctx, x + 14, cgy, PAL.panel, true, 6);
    arrow(ctx, x + 14, cgy, x + 14, cgy + LW, cf, 5);
    text(ctx, 'w', x + 32, cgy + LW - 14, cf, { size: 22, weight: 600, align: 'center' });
    hits.push({ x: x + 14, y: cgy + LW - 30, r: 26, name: 'weight of the car, ' + N0(M * G) + ' N' });
    /* the tires' push forward, ending where the rear tire meets the road, and the air friction, ending at the nose */
    const La = Fa.v * KH, Lf = ff.v * KH, ya = GY - 14, yf = GY - 76;
    if (La >= 4) arrow(ctx, x - 132 - La, ya, x - 132, ya, cf, 5);
    text(ctx, 'F_app = ' + N0(Fa.v) + ' N', x - 178, ya - 28, cf, { size: 21, weight: 600, align: 'right' });
    if (Lf >= 4) arrow(ctx, x + 172 + Lf, yf, x + 172, yf, cf, 5);
    text(ctx, 'f = ' + N0(ff.v) + ' N', x + 180, yf - 28, cf, { size: 21, weight: 600, align: 'left' });
    hits.push({ x: x - 132 - La / 2, y: ya, r: 30, name: 'applied force between the tires and the road' }, { x: x + 172 + Lf / 2, y: yf, r: 30, name: 'air friction' });
    /* the velocity, above the roof: 6 units to the m/s */
    if (v > 0.05) arrow(ctx, x - 90, GY - 186, x - 90 + v * 6, GY - 186, cv, 5);
    text(ctx, 'v = ' + fmt(v, 1) + ' m/s' + (ok ? ', constant' : ''), x - 90, GY - 214, cv, { size: 22, weight: 600, align: 'left' });
    /* the speed against the clock */
    const g = axes(ctx, GB, [0, TMAX], [0, 50], { xl: 't (s)', xc: C('time'), yl: 'v (m/s)', yc: cv, nx: 4, ny: 5, fx: (q) => fmt(q, 0), fy: (q) => fmt(q, 0) });
    if (!ok) line(ctx, g.X(0), g.Y(v0.v), g.X(TMAX), g.Y(v0.v), alpha(PAL.ink, 0.4), 2, [10, 10]);
    const vt = (q) => Math.max(0, v0.v + a * q);
    curve(ctx, vt, 0, T, g.X, g.Y, alpha(cv, 0.3), 3);
    if (t > 0) curve(ctx, vt, 0, t, g.X, g.Y, cv, 5);
    line(ctx, g.X(t), GB.t, g.X(t), GB.b, alpha(PAL.ink, 0.35), 2, [4, 8]);
    dot(ctx, g.X(0), g.Y(v0.v), cv, false, 10);
    dot(ctx, g.X(t), g.Y(v), cv, true, 9);
    const rate = fmt(Math.abs(a), 2) + ' m/s';
    F.rich(ctx, ok ? ['the speed stays at ', [fmt(v0.v, 1) + ' m/s', cv], ': dynamic equilibrium']
      : ['the ' + N0(M) + ' kg car ' + (a > 0 ? 'gains ' : 'loses '), [rate, cv], ' each second: no equilibrium'],
      GB.r, GB.t - 24, { size: 19, align: 'right' });
    headline(ctx, ok
      ? 'The ' + N0(Fa.v) + ' N from the tires and the ' + N0(ff.v) + ' N of air friction cancel, so the car keeps its ' + fmt(v0.v, 1) + ' m/s.'
      : 'A net force of ' + N0(Math.abs(net)) + ' N ' + (net > 0 ? 'forward speeds the car up' : 'backward slows the car down') + ', so it is not in equilibrium.');
    readout(d.readout, `\\text{net}\\;\\kFx = \\kFa - \\kff = ${NT(Fa.v)}\\ \\text{N} - ${NT(ff.v)}\\ \\text{N} = ${NT(net)}\\ \\text{N}`,
      `$\\text{net}\\;\\kFy = \\kN - \\kwgt = ${NT(M * G)}\\ \\text{N} - ${NT(M * G)}\\ \\text{N} = 0$`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => 4), draw });
})();

/* =====================================================================
   FIGURE 9.4 + 9.5: two ice hockey sticks seen from above, side by side
   under one free-body diagram. On the left the two forces share a line
   (Figure 9.4) and the stick stays where it is. On the right the same two
   forces act d apart (Figure 9.5): the rightward one higher, the leftward
   one lower, so the stick turns clockwise as the book's curved arrows show.
   Its lines of action stay fixed in space, so the turning effect is
   constant and the angle grows exactly as t²; a faint copy is left every
   second of the loop and the widening gaps are the speeding up. It turns
   about its center of mass, which stays put because the net force is zero.
   The book prints no numbers; the turn is slowed and on no real clock:
   35° in 4 s at 30 N and 0.30 m, the rate proportional to F d, and the loop
   ends at 35°, where both lines still cross the shaft.
===================================================================== */
(function () {
  const d = sim('sim-stick', 690);
  const Fm = ctl(d.controls, { label: '\\kF', cls: 'force', min: 10, max: 60, step: 0.5, value: 30, unit: 'N', dec: 1, aria: 'size of each of the two forces', onInput: reset });
  const dd = ctl(d.controls, { label: 'd', cls: '', key: 'd', min: 0, max: 0.6, step: 0.02, value: 0.3, unit: 'm', dec: 2, aria: 'distance between the two lines of action on the right stick',
    specials: [{ at: 0, label: 'one line' }], onInput: reset });
  const SC = 300;                                          /* logical units to the metre */
  const LEAN = 15 * Math.PI / 180, MAXT = 35 * Math.PI / 180, KA = (2 * MAXT / 16) / (30 * 0.3);
  const AXX = 12, TOP = -282, HEEL = 148, HW = 17;         /* the shaft in the stick's own frame, the center of mass at the origin */
  const PY = -21;                                          /* the middle of the pair of lines, above the center of mass */
  const alphaOf = () => KA * Fm.v * dd.v;
  const span = () => (dd.v > 0 ? Math.min(5, Math.sqrt(2 * MAXT / alphaOf())) : 5);
  const cy = cycle(span, 1.2);
  function reset() { cy.reset(); }
  /* the stick in its own frame: shaft up the y-axis, blade off the lower end, two bands of tape */
  function stick(ctx, cx, cyy, turn, color, tapes) {
    const paint = () => { if (tapes) ctx.fill(); else ctx.stroke(); };   /* a copy of where it was is an outline only */
    ctx.save(); ctx.translate(cx, cyy); ctx.rotate(LEAN + turn); ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(AXX - HW, TOP, 2 * HW, HEEL - TOP, 5); paint();
    ctx.save(); ctx.translate(AXX + HW, HEEL); ctx.rotate(-LEAN); ctx.beginPath(); ctx.roundRect(-190, -40, 190, 40, 6); paint(); ctx.restore();
    if (tapes) {
      [[-262, -120], [30, 64]].forEach(([a, b]) => {
        ctx.fillStyle = PAL.soft; ctx.fillRect(AXX - HW - 3, a, 2 * HW + 6, b - a);
        ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.strokeRect(AXX - HW - 3, a, 2 * HW + 6, b - a);
        ctx.beginPath(); for (let y = a + 9; y < b - 2; y += 9) { ctx.moveTo(AXX - HW - 3, y); ctx.lineTo(AXX + HW + 3, y); } ctx.lineWidth = 1.5; ctx.stroke();
      });
    }
    ctx.restore();
  }
  /* where the horizontal line Y (measured from the center of mass) meets the shaft's axis when the shaft leans by phi */
  const meet = (Y, phi) => { const s = (Y - AXX * Math.sin(phi)) / Math.cos(phi); return AXX * Math.cos(phi) - s * Math.sin(phi); };
  let hits = [];
  function draw() {
    const { ctx } = begin(d.c);
    const cf = C('force'), cs = F.ref('stick'), L = Fm.v * (200 / 60), h = dd.v * SC / 2;
    const T = span(), t = Math.min(cy.now(), T), al = alphaOf(), th = Math.min(MAXT, 0.5 * al * t * t), apart = dd.v > 0;
    const CY = 432, XL = 300, XR = 1090;
    hits = [];
    const fs = fmt(Fm.v, 1) + ' N';
    /* one stick with its two forces on the lines Yu and Yl */
    function scene(cx, turn, Yu, Yl, moving) {
      const phi = LEAN + turn, gap = HW / Math.cos(phi) + 6;
      const two = Math.abs(Yl - Yu) > 1;
      line(ctx, cx - 250, CY + Yu, cx + 260, CY + Yu, alpha(PAL.ink, 0.4), 2, [10, 10]);
      if (two) line(ctx, cx - 250, CY + Yl, cx + 260, CY + Yl, alpha(PAL.ink, 0.4), 2, [10, 10]);
      if (moving) {
        /* where it lay, and where it was at each whole second since */
        for (let k = 0; k <= Math.floor(t + 1e-9) && k < T; k += 1) { const tk = 0.5 * al * k * k; if (th - tk > 0.012) stick(ctx, cx, CY, tk, alpha(cs, 0.5), false); }
      }
      stick(ctx, cx, CY, turn, cs, true);
      dot(ctx, cx, CY, PAL.panel, true, 7); dot(ctx, cx, CY, PAL.ink, true, 4);
      const xu = cx + meet(Yu, phi) - gap, xl = cx + meet(Yl, phi) + gap;
      arrow(ctx, xu - L, CY + Yu, xu, CY + Yu, cf, 5);
      arrow(ctx, xl + L, CY + Yl, xl, CY + Yl, cf, 5);
      text(ctx, 'F = ' + fs, xu - 6, CY + Yu - 26, cf, { size: 21, weight: 600, align: 'right', bg: PAL.panel });
      text(ctx, 'F = ' + fs, xl + 6, CY + Yl + 28, cf, { size: 21, weight: 600, align: 'left', bg: PAL.panel });
      hits.push({ x: cx, y: CY, r: 14, name: 'center of mass' }, { x: cx + 40, y: CY - 150, r: 40, name: 'ice hockey stick, seen from above' },
        { x: xu - L / 2, y: CY + Yu, r: 26, name: 'force of ' + fs + ' to the right' }, { x: xl + L / 2, y: CY + Yl, r: 26, name: 'force of ' + fs + ' to the left' },
        { x: cx - 220, y: CY + Yu, r: 18, name: 'line of action' });
    }
    scene(XL, 0, PY, PY, false);
    scene(XR, th, PY - h, PY + h, apart);
    if (apart) vbracket(ctx, XR + 272, CY + PY - h, CY + PY + h, PAL.ink, 'd = ' + fmt(dd.v, 2) + ' m', -1);
    /* the book's two titles */
    text(ctx, 'Equilibrium: remains stationary', XL, 134, PAL.ink, { size: 22, align: 'center' });
    text(ctx, apart ? 'Nonequilibrium: rotation accelerates' : 'Equilibrium: remains stationary', XR, 134, PAL.ink, { size: 22, align: 'center' });
    /* the one free-body diagram, between them */
    const fx = 700, fy = 310, k = 150 / 60, Lb = Fm.v * k;
    text(ctx, 'Free-body diagram', fx, fy - 70, PAL.ink, { size: 21, align: 'center' });
    text(ctx, 'of either stick', fx, fy - 44, PAL.muted, { size: 18, align: 'center' });
    arrow(ctx, fx, fy, fx + Lb, fy, cf, 4); arrow(ctx, fx, fy, fx - Lb, fy, cf, 4);
    dot(ctx, fx, fy, cs, true, 8);
    text(ctx, 'F', fx + Math.max(Lb / 2, 26), fy + 28, cf, { size: 21, weight: 600, align: 'center' });
    text(ctx, 'F', fx - Math.max(Lb / 2, 26), fy + 28, cf, { size: 21, weight: 600, align: 'center' });
    F.legend(ctx, { l: 540, r: 860, t: 500, b: 668 }, [
      { s: 'center of mass', color: PAL.ink, kind: 'dot' },
      { s: 'line of action', color: alpha(PAL.ink, 0.4), w: 2, dash: [10, 10] },
      { s: 'where the stick was, each second', color: alpha(cs, 0.5), w: 2.5 },
    ], { corner: 'bottom', panel: false, size: 17 });
    headline(ctx, apart
      ? 'Both sticks feel ' + fs + ' and ' + fs + ', a net force of zero, yet the one whose forces are ' + fmt(dd.v, 2) + ' m apart turns faster and faster.'
      : 'With both pairs of forces on one line, neither stick moves.');
    readout(d.readout, `\\text{net}\\;\\kF = \\kF - \\kF = ${fmt(Fm.v, 1)}\\ \\text{N} - ${fmt(Fm.v, 1)}\\ \\text{N} = 0`);
  }
  hover(d.stage, () => hits);
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();
};
