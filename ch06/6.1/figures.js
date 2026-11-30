/* Figures for section 6.1 Rotation Angle and Angular Velocity. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['6.1'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, REDUCED, ctl, choice, cycle, register, begin, line, arrow, dot, text, headline, hbracket, axes, nice, curve, fixed, pinned, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);
const TAU = 2 * Math.PI, DEG = 180 / Math.PI;
const bar = (ctx, x1, x2, y, h, color) => { ctx.save(); ctx.fillStyle = color; ctx.fillRect(x1, y - h / 2, x2 - x1, h); ctx.restore(); };

/* Angles are measured counterclockwise from the right, as the book draws them,
   so a point at angle u sits at (cx + r cos u, cy − r sin u). */
const at = (cx, cy, r, u) => [cx + r * Math.cos(u), cy - r * Math.sin(u)];
/* An arc of a circle from u0 to u1, which is the path a point has already swept. */
function arcAt(ctx, cx, cy, r, u0, u1, color, w) {
  const n = Math.max(8, Math.ceil(Math.abs(u1 - u0) * 24));
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath();
  for (let i = 0; i <= n; i++) { const [x, y] = at(cx, cy, r, u0 + ((u1 - u0) * i) / n); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
/* A curved arrow over the top of a circle, turning the way the object turns. */
function curl(ctx, cx, cy, r, color, ccw) {
  const u0 = ccw ? Math.PI * 0.28 : Math.PI * 0.72, u1 = ccw ? Math.PI * 0.72 : Math.PI * 0.28;
  arcAt(ctx, cx, cy, r, u0, u1, color, 3);
  arrow(ctx, ...at(cx, cy, r, u1 - (u1 - u0) * 0.1), ...at(cx, cy, r, u1), color, 3);
}
/* A fly seen from above, heading along (ux, uy): a body, a head and two wings swept back. */
function fly(ctx, x, y, ux, uy, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(uy, ux)); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(-2, 0, 15, 8, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(15, 0, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = alpha(PAL.panel, 0.7);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-9, s * 9, 14, 6, s * -0.75, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
/* A wheel in its tire, seen from the side: the tire a dark ring, the rim inside it, five spokes that
   stop inside the rim, and one spot of paint on the tread at angle u. */
function tire(ctx, x, y, R, u, color) {
  const IN = R * 0.7;
  ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.78); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
  ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.arc(x, y, IN, 0, TAU); ctx.fill(); ctx.restore();
  for (let k = 0; k < 5; k++) line(ctx, x, y, ...at(x, y, IN - 3, u + (k * TAU) / 5), alpha(PAL.muted, 0.75), Math.max(2.5, R * 0.05));
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, IN, 0, TAU); ctx.stroke(); ctx.restore();
  dot(ctx, x, y, PAL.ink, true, Math.max(4, R * 0.09));
  dot(ctx, ...at(x, y, R - 5, u), color, true, Math.max(5, Math.min(9, R * 0.12)));
}

/* =====================================================================
   FIGURE 6.3 + 6.4: one radius of a CD turned through the rotation angle.
   Pit 2 on the rim and pit 1 nearer the axis sweep the same angle, and
   their two arcs are laid out straight beside the disc, banded in lengths
   of their own radius: both bars hold the same number of bands, which is
   the angle in radians.
===================================================================== */
(function () {
  const d = sim('sim-rotation-angle', 700);
  const A = ctl(d.controls, { label: '\\kdtheta', cls: 'angle', min: 0.1, max: 6.28, step: 0.01, value: 2, unit: 'rad', dec: 2, aria: 'rotation angle',
    detents: [{ v: 1, label: '1 rad' }, { v: 3.14, label: 'π' }, { v: 6.28, label: '2π' }] });
  const r1c = ctl(d.controls, { label: 'r_1', cls: 'position', min: 1.5, max: 5.5, step: 0.1, value: 3, unit: 'cm', dec: 1, aria: 'distance of pit 1 from the center' });
  /* a CD is 12 cm across, so the pit on the rim is 6.0 cm from the center */
  const R = 6;
  function draw() {
    const { ctx } = begin(d.c);
    /* the slider steps in hundredths of a radian; a quarter turn is taken exactly where it lands on one */
    const q = Math.round(A.v / (Math.PI / 2)), th = Math.abs(A.v - (q * Math.PI) / 2) < 0.006 ? (q * Math.PI) / 2 : A.v;
    const r1 = r1c.v, PX = 42, cx = 350, cyc = 400, s2 = R * th, s1 = r1 * th;
    const L = labeller(ctx, 700, { headline: true });
    /* the disc: the clear hub, the hole through it and faint tracks of pits */
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.arc(cx, cyc, PX * R, 0, TAU); ctx.fill();
    ctx.strokeStyle = F.ref('cd'); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    for (let k = 1; k <= 4; k++) { ctx.save(); ctx.strokeStyle = alpha(PAL.muted, 0.3); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cyc, 34 + ((PX * R - 34) * k) / 5, 0, TAU); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.rule; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cyc, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    /* the swept sector, and a faint radius at each whole radian turned through */
    ctx.save(); ctx.fillStyle = alpha(C('angle'), 0.1); ctx.beginPath(); ctx.moveTo(cx, cyc); ctx.arc(cx, cyc, PX * R - 2, 0, -th, true); ctx.closePath(); ctx.fill(); ctx.restore();
    for (let k = 1; k < th - 1e-6; k++) line(ctx, ...at(cx, cyc, 34, k), ...at(cx, cyc, PX * R - 3, k), alpha(PAL.ink, 0.35), 2, [4, 8]);
    /* the radius where it started and where it is now */
    line(ctx, cx, cyc, ...at(cx, cyc, PX * R - 3, 0), PAL.muted, 3, [10, 10]);
    line(ctx, cx, cyc, ...at(cx, cyc, PX * R - 3.5, th), PAL.ink, 4);
    /* the two arcs, banded in lengths of their own radius: a band is one radian of arc */
    for (const rad of [R, r1]) for (let j = 0; j < th - 1e-6; j++) arcAt(ctx, cx, cyc, PX * rad, j, Math.min(j + 1, th), j % 2 ? alpha(C('position'), 0.45) : C('position'), 8);
    const aR = 66; arcAt(ctx, cx, cyc, aR, 0, th, C('angle'), 3);
    L.add('Δθ', ...at(cx, cyc, aR, th / 2), Math.cos(th / 2), -Math.sin(th / 2), C('angle'), 22, 22);
    dot(ctx, cx, cyc, PAL.muted, true, 5);
    for (const [rad, who, name] of [[R, 'pit-2', '2'], [r1, 'pit-1', '1']]) {
      dot(ctx, ...at(cx, cyc, PX * rad, 0), F.ref(who), false, 9);
      dot(ctx, ...at(cx, cyc, PX * rad, th), F.ref(who), true, 10);
      /* each pit is named ahead of where it now stands, off the radius and off its arc */
      const [px, py] = at(cx, cyc, PX * rad, th);
      L.add('pit ' + name, px, py, -Math.sin(th), -Math.cos(th), F.ref(who), 19, 24);
    }
    /* the two arcs laid out straight on one scale of centimeters, the full circumference of each drawn faint */
    const bx = 760, BW = 560 / 40, X = (cm) => bx + BW * cm;
    for (const [s, rad, by, who, name] of [[s2, R, 270, 'pit-2', 'pit 2'], [s1, r1, 440, 'pit-1', 'pit 1']]) {
      bar(ctx, X(0), X(TAU * rad), by, 18, alpha(PAL.ink, 0.14));
      for (let j = 0; j < th - 1e-6; j++) bar(ctx, X(j * rad), X(Math.min(j + 1, th) * rad), by, 18, j % 2 ? alpha(C('position'), 0.45) : C('position'));
      dot(ctx, X(0), by, F.ref(who), false, 9); dot(ctx, X(s), by, F.ref(who), true, 10);
      F.rich(ctx, [[name, F.ref(who)], ', r = ' + fmt(rad, 1) + ' cm:  ', ['Δs = ' + fmt(s, 2) + ' cm', C('position')]], bx, by - 46, { size: 21 });
      F.rich(ctx, [[fmt(th, 2), C('angle')], ' lengths of its radius'], bx, by + 42, { size: 19 });
    }
    line(ctx, X(0), 540, X(40), 540, PAL.muted, 2);
    F.scale(ctx, X, 0, 40, 5, 540, 'cm', 2);
    F.legend(ctx, { l: bx, r: 1340, t: 600, b: 680 }, [{ s: 'one band is one radius of arc, which is 1 rad', color: C('position'), w: 10 }, { s: 'the whole circle', color: alpha(PAL.ink, 0.14), kind: 'swatch' }], { corner: 'tl', panel: false });
    L.flush();
    headline(ctx, 'Both pits turn through $\\kdtheta = ' + fmt(th, 2) + '$ rad, but pit 2 travels ' + fmt(s2, 2) + ' cm and pit 1 only ' + fmt(s1, 2) + ' cm.');
    tex(d.readout, `\\kdtheta = \\frac{\\kds}{\\kr} = \\frac{${fmt(s2, 2)}\\ \\text{cm}}{${fmt(R, 1)}\\ \\text{cm}} = \\frac{${fmt(s1, 2)}\\ \\text{cm}}{${fmt(r1, 1)}\\ \\text{cm}} = ${fmt(th, 2)}\\ \\text{rad} \\\\ ${fmt(th, 2)}\\ \\text{rad} \\times \\frac{360^\\circ}{2\\pi\\ \\text{rad}} = ${fmt(th * DEG, 1)}^\\circ`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: the angular velocity as a rate. A wheel turns in real time for
   four seconds at the set angular velocity. Its mark is recorded at each
   whole second, on the wheel and as a step under the graph of angle
   against time: the steps are equal, and their height is the angular
   velocity.
===================================================================== */
(function () {
  const d = sim('sim-omega', 640);
  const om = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 1, max: 5, step: 0.1, value: 3, unit: 'rad/s', dec: 1, onInput: reset, aria: 'angular velocity' });
  const TT = 4, cy = cycle(() => TT, 1.2);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const t = REDUCED ? TT : cy.now(), w = om.v, th = w * t;
    const cx = 290, cyc = 350, RW = 170, IN = RW - 2.5;
    const L = labeller(ctx, 640, { headline: true });
    /* the angle swept since the last whole second, shaded */
    const k0 = Math.min(TT - 1, Math.floor(t + 1e-9));
    ctx.save(); ctx.fillStyle = alpha(C('angle'), 0.16); ctx.beginPath(); ctx.moveTo(cx, cyc); ctx.arc(cx, cyc, IN, -w * k0, -th, true); ctx.closePath(); ctx.fill(); ctx.restore();
    for (let k = 1; k < 6; k++) line(ctx, cx, cyc, ...at(cx, cyc, IN - 1.5, th + (k * TAU) / 6), alpha(PAL.muted, 0.45), 3);
    /* where the mark stood at the start and at each whole second since */
    line(ctx, cx, cyc, ...at(cx, cyc, IN - 1.5, 0), PAL.muted, 3, [10, 10]);
    for (let k = 1; k <= Math.floor(t + 1e-9); k++) {
      line(ctx, cx, cyc, ...at(cx, cyc, IN - 1.5, w * k), alpha(C('time'), 0.7), 3, [10, 10]);
      const [px, py] = at(cx, cyc, RW, w * k);
      L.add(k + ' s', px, py, Math.cos(w * k), -Math.sin(w * k), C('time'), 18, 20);
    }
    line(ctx, cx, cyc, ...at(cx, cyc, IN - 2.5, th), C('angular-rate'), 5);
    ctx.save(); ctx.strokeStyle = F.ref('wheel'); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cyc, RW, 0, TAU); ctx.stroke(); ctx.restore();
    dot(ctx, cx, cyc, PAL.muted, true, 10);
    dot(ctx, ...at(cx, cyc, RW, th), C('angular-rate'), true, 11);
    L.add('start', ...at(cx, cyc, RW, 0), 1, 0, PAL.muted, 18, 20);
    /* fixed axes: the run lasts 4 s and the fastest wheel turns 5 rad/s × 4 s = 20 rad in it */
    const box = { l: 700, r: 1240, t: 130, b: 530 };
    const ax = axes(ctx, box, [0, TT], [0, 20], { xl: 'Δt (s)', xc: C('time'), yl: 'Δθ (rad)', yc: C('angle'), nx: 4, ny: 4 }), { X, Y } = ax;
    for (let k = 1; k <= 3; k++) {
      line(ctx, box.l, Y(TAU * k), box.r, Y(TAU * k), alpha(PAL.ink, 0.35), 2, [7, 7]);
      text(ctx, k === 1 ? '1 turn' : k + ' turns', box.r + 12, Y(TAU * k), PAL.muted, { size: 17, align: 'left' });
    }
    /* a step for each whole second run: one second across, and up by the angle turned in it */
    for (let k = 1; k <= Math.floor(t + 1e-9); k++) {
      line(ctx, X(k - 1), Y(w * (k - 1)), X(k), Y(w * (k - 1)), C('time'), 2.5, [6, 6]);
      line(ctx, X(k), Y(w * (k - 1)), X(k), Y(w * k), C('angle'), 2.5, [6, 6]);
    }
    F.plot(ctx, ax, (s) => w * s, C('angular-rate'), { x: [0, Math.max(t, 1e-3)] });
    dot(ctx, X(t), Y(th), C('angular-rate'), true, 9);
    F.legend(ctx, ax, [{ s: 'one second', color: C('time'), w: 2.5, dash: [6, 6] }, { s: fmt(w, 1) + ' rad turned in it', color: C('angle'), w: 2.5, dash: [6, 6] }], { corner: 'tl' });
    L.flush();
    const tt = Math.max(t, 0.02);
    headline(ctx, 'In ' + fmt(t, 2) + ' s the wheel has turned ' + fmt(th, 2) + ' rad: ' + fmt(w, 1) + ' rad in every second.');
    tex(d.readout, `\\kw = \\frac{\\kdtheta}{\\kdt} = \\frac{${fmt(w * tt, 2)}\\ \\text{rad}}{${fmt(tt, 2)}\\ \\text{s}} = ${fmt(w, 2)}\\ \\text{rad/s} \\\\ ${fmt(w, 2)}\\ \\frac{\\text{rad}}{\\text{s}} \\times \\frac{1\\ \\text{rev}}{2\\pi\\ \\text{rad}} \\times \\frac{60\\ \\text{s}}{1\\ \\text{min}} = ${fmt((w * 60) / TAU, 1)}\\ \\text{rev/min}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   FIGURE 6.5: the car tire and the earth mover's tire of Example 6.1,
   drawn to one scale and rolled along two roads at the same speed, ten
   times slower than life. The run lasts one turn of the large tire, and
   each tire leaves a mark on its road every time its spot of paint comes
   round, so the turns can be counted.
===================================================================== */
(function () {
  const d = sim('sim-tire', 670);
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 10, max: 30, step: 0.5, value: 15, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of both vehicles' });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.2, max: 0.6, step: 0.01, value: 0.3, unit: 'm', dec: 2, onInput: reset, aria: 'radius of the car tire', detents: [{ v: 0.3, label: 'Example 6.1' }] });
  const RE = 1.2, DIST = TAU * RE, PXM = 95, x0 = 190;
  const total = () => DIST / v.v;
  const cy = cycle(total, 1.2);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const t = REDUCED ? total() : cy.now(), s = v.v * t, LV = 40 + 3 * v.v;
    const lanes = [[r.v, 270, 'tire', 'car tire', 116], [RE, 610, 'earth-mover', 'earth mover’s tire', 350]];
    for (const [rad, roadY, who, name, ty] of lanes) {
      const R = PXM * rad, cx = x0 + PXM * s, wy = roadY - R, th = s / rad, col = F.ref(who), om = v.v / rad;
      fixed(ctx, 40, roadY, 1320, 22);
      /* a mark on the road wherever the spot of paint has touched down */
      for (let k = 0; k <= Math.floor(th / TAU + 1e-9); k++) { const mx = x0 + PXM * TAU * rad * k; line(ctx, mx, roadY - 1, mx, roadY + 26, col, 5); }
      tire(ctx, cx, wy, R, -Math.PI / 2 - th, col);
      arrow(ctx, cx, wy, cx + R + LV, wy, C('velocity'), 5);
      text(ctx, 'v = ' + fmt(v.v, 1) + ' m/s', cx + R + LV + 12, wy, C('velocity'), { size: 20, weight: 600, align: 'left' });
      curl(ctx, cx, wy, R + 16, C('angular-rate'), false);
      text(ctx, 'ω = ' + fmt(om, 1) + ' rad/s', cx, wy - R - 40, C('angular-rate'), { size: 20, weight: 600, align: 'center' });
      F.rich(ctx, [[name, col], ', r = ' + fmt(rad, 2) + ' m'], 1370, ty, { size: 21, align: 'right' });
      F.rich(ctx, [[fmt(th / TAU, 2), col], ' turns, a mark every 2πr = ', [fmt(TAU * rad, 2) + ' m', C('position')]], 1370, ty + 32, { size: 19, align: 'right' });
    }
    text(ctx, 'shown 10 times slower', 1370, 652, PAL.muted, { size: 17, align: 'right' });
    headline(ctx, 'After ' + fmt(s, 2) + ' m at ' + fmt(v.v, 1) + ' m/s the car tire has made ' + fmt(s / r.v / TAU, 2) + ' turns and the earth mover’s tire ' + fmt(s / RE / TAU, 2) + '.');
    tex(d.readout, `\\text{car tire: }\\kw = \\frac{\\kv}{\\kr} = \\frac{${fmt(v.v, 1)}\\ \\text{m/s}}{${fmt(r.v, 3)}\\ \\text{m}} = ${fmt(v.v / r.v, 1)}\\ \\text{rad/s} \\\\ \\text{earth mover: }\\kw = \\frac{\\kv}{\\kr} = \\frac{${fmt(v.v, 1)}\\ \\text{m/s}}{${fmt(RE, 2)}\\ \\text{m}} = ${fmt(v.v / RE, 1)}\\ \\text{rad/s}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 0.1), draw });
})();

/* =====================================================================
   FIGURE 6.6: the flies on the record. The record turns in real time, one
   fly on its edge and one that can be moved in toward the center. Each
   velocity arrow lies along the tangent to its fly's circle, drawn to one
   scale, so the arrow shortens as the fly moves in and turns round when
   the record turns the other way.
===================================================================== */
(function () {
  const d = sim('sim-record', 800);
  const RREC = 0.152; /* a 12-inch record is 0.152 m in radius */
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.04, max: RREC, step: 0.002, value: RREC, unit: 'm', dec: 3, aria: 'distance of the second fly from the center', detents: [{ v: 0.076, label: 'halfway' }, { v: RREC, label: 'edge' }] });
  const om = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 1, max: 6, step: 0.01, value: 3.49, unit: 'rad/s', dec: 2, onInput: reset, aria: 'angular velocity of the record', detents: [{ v: 3.49, label: '33⅓ rev/min' }] });
  const dir = choice(d.controls, { label: 'turning', options: [{ value: 'cw', label: 'clockwise' }, { value: 'ccw', label: 'counterclockwise' }], value: 'cw', aria: 'direction of the angular velocity', onInput: reset });
  /* whole turns that last about five seconds, in real time */
  const total = () => (Math.max(1, Math.round((5 * om.v) / TAU)) * TAU) / om.v;
  const cy = cycle(total, 0.6);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const t = REDUCED ? 0 : cy.now(), sg = dir.value === 'cw' ? -1 : 1, u = sg * om.v * t;
    const cx = 700, cyc = 440, PXM = 290 / RREC, RR = 290, KV = 190;
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.arc(cx, cyc, RR, 0, TAU); ctx.fill();
    ctx.strokeStyle = F.ref('record'); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    for (let k = 0; k <= 4; k++) { ctx.save(); ctx.strokeStyle = PAL.rule; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cyc, RR * (0.42 + 0.13 * k), 0, TAU); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cyc, RR * 0.33, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    /* the sense of the rotation, on the record's label as the book draws it, turning with the record */
    { const a0 = u + Math.PI * 1.25, a1 = a0 + sg * 1.3; arcAt(ctx, cx, cyc, 46, a0, a1, C('angular-rate'), 4); arrow(ctx, ...at(cx, cyc, 46, a1 - sg * 0.2), ...at(cx, cyc, 46, a1 + sg * 0.12), C('angular-rate'), 4);
      const [lx, ly] = at(cx, cyc, 24, a0 + sg * 0.65); text(ctx, 'ω', lx, ly, C('angular-rate'), { size: 22, weight: 600, align: 'center' }); }
    const L = labeller(ctx, 800, { headline: 2 });
    const flies = [[RREC, u + Math.PI / 2, 'fly-1'], [r.v, u, 'fly-2']];
    /* the circle the second fly rides, where it is not the edge itself */
    if (r.v < RREC - 1e-6) { ctx.save(); ctx.strokeStyle = alpha(F.ref('fly-2'), 0.7); ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(cx, cyc, PXM * r.v, 0, TAU); ctx.stroke(); ctx.restore(); }
    for (const [rad, a] of flies) line(ctx, cx, cyc, ...at(cx, cyc, PXM * rad - 14, a), C('position'), 3.5);
    dot(ctx, cx, cyc, PAL.muted, true, 6);
    for (const [rad, a, who] of flies) {
      const [px, py] = at(cx, cyc, PXM * rad, a), tx = -sg * Math.sin(a), ty = -sg * Math.cos(a), sp = rad * om.v, LA = KV * sp;
      arrow(ctx, px, py, px + LA * tx, py + LA * ty, C('velocity'), 5);
      fly(ctx, px, py, tx, ty, F.ref(who));
      L.block(px - 20, py - 20, px + 20, py + 20);
      L.add('v = ' + fmt(sp, 2) + ' m/s', px + LA * tx, py + LA * ty, tx, ty, C('velocity'), 20, 22);
      const [mx, my] = at(cx, cyc, PXM * rad * 0.62, a);
      L.add('r = ' + fmt(rad, 3) + ' m', mx, my, sg * Math.sin(a), sg * Math.cos(a), C('position'), 18, 34);
    }
    L.flush();
    const ve = RREC * om.v, vi = r.v * om.v, same = r.v > RREC - 1e-6, way = dir.value === 'cw' ? 'clockwise' : 'counterclockwise';
    headline(ctx, same ? 'Turning ' + way + ' at ' + fmt(om.v, 2) + ' rad/s, both flies move at ' + fmt(ve, 2) + ' m/s along the tangent.'
      : 'Turning ' + way + ' at ' + fmt(om.v, 2) + ' rad/s, the fly on the edge moves at ' + fmt(ve, 2) + ' m/s and the fly nearer the center at ' + fmt(vi, 2) + ' m/s.');
    const ln = (rad, sp) => `\\kv = \\kr\\kw = (${fmt(rad, 3)}\\ \\text{m})(${fmt(om.v, 2)}\\ \\text{rad/s}) = ${fmt(sp, 2)}\\ \\text{m/s}`;
    tex(d.readout, same ? ln(RREC, ve) : ln(RREC, ve) + ' \\\\ ' + ln(r.v, vi));
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();
};
