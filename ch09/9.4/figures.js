/* Figures for section 9.4 Applications of Statics, Including Problem-Solving Strategies.
   Boots against the section's text article. Every figure of this section is still: a pole
   held at rest has no time in it, so nothing registers a cycle and nothing carries a transport. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['9.4'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, register, begin, line, arrow, dot, text, headline, hbracket, axes, pinned } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- helpers shared by the figures ---------- */
const G = 9.80, TAU = 2 * Math.PI;
const MASS = 5, WGT = MASS * G;                       /* the book's pole: 5.00 kg, 49.0 N */
const r1 = (v) => Math.round(v * 10) / 10;
/* a signed number for the canvas, with the typographic minus the rest of the book uses */
const neg = (v, d) => (v < -5e-4 ? '−' : '') + fmt(Math.abs(v), d);
/* a limb or a body part as one filled shape: a tapered bar with round ends */
function capsule(ctx, x1, y1, x2, y2, w1, w2) {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a);
  ctx.beginPath(); ctx.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2); ctx.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
  ctx.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2); ctx.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(x1, y1, w1 / 2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x2, y2, w2 / 2, 0, TAU); ctx.fill();
}
/* The vaulter as the book draws him: standing square to the reader, feet apart, upper arms down
   his sides and forearms out to the two grips. Lengths are in metres, U canvas units to the metre,
   (cx, yF) the point on the ground between his feet, half the half-distance between his hands and
   hy the height of the pole. One flat tint, so the forces read over him. */
function vaulter(ctx, cx, yF, U, half, hy, color) {
  const X = (x) => cx + x * U, Y = (y) => yF - y * U;
  ctx.save(); ctx.fillStyle = color;
  for (const sgn of [-1, 1]) {
    capsule(ctx, X(sgn * 0.09), Y(0.93), X(sgn * 0.13), Y(0.07), 0.17 * U, 0.105 * U);                /* a leg */
    capsule(ctx, X(sgn * 0.10), Y(0.035), X(sgn * 0.21), Y(0.035), 0.07 * U, 0.07 * U);               /* its shoe */
    /* the arm, shoulder to elbow to fist, the elbow out to the side as the book draws it */
    const sx = sgn * 0.2, sy = 1.43, dx = sgn * half - sx, dy = hy - sy, L = Math.min(Math.hypot(dx, dy), 0.575), l1 = 0.3, l2 = 0.28;
    const q = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - q * q)), D = Math.hypot(dx, dy);
    const ex = sx + (dx / D) * q - sgn * (dy / D) * h, ey = sy + (dy / D) * q + (Math.abs(dx) / D) * h;
    capsule(ctx, X(sx), Y(sy), X(ex), Y(ey), 0.105 * U, 0.09 * U);
    capsule(ctx, X(ex), Y(ey), X(sgn * half), Y(hy), 0.09 * U, 0.075 * U);
  }
  ctx.beginPath(); ctx.moveTo(X(-0.215), Y(1.45)); ctx.quadraticCurveTo(X(-0.2), Y(1.52), X(-0.1), Y(1.525)); ctx.lineTo(X(0.1), Y(1.525));
  ctx.quadraticCurveTo(X(0.2), Y(1.52), X(0.215), Y(1.45)); ctx.lineTo(X(0.17), Y(0.9)); ctx.lineTo(X(-0.17), Y(0.9)); ctx.closePath(); ctx.fill();   /* the trunk */
  ctx.fillRect(X(-0.05), Y(1.6), 0.1 * U, 0.1 * U);                                                   /* the neck */
  ctx.beginPath(); ctx.ellipse(X(0), Y(1.685), 0.1 * U, 0.115 * U, 0, 0, TAU); ctx.fill();            /* the head */
  ctx.restore();
}
/* the pole between two points along it: a round bar in the pole's own colour */
function pole(ctx, x1, x2, y, open) {
  const c = F.ref('pole');
  ctx.save(); ctx.fillStyle = F.mixColor(c, PAL.panel, 0.55); ctx.strokeStyle = c; ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (open) { ctx.rect(x1, y - 6, x2 - x1, 12); ctx.fill(); ctx.beginPath(); ctx.moveTo(x1, y - 6); ctx.lineTo(x2, y - 6); ctx.moveTo(x1, y + 6); ctx.lineTo(x2, y + 6); ctx.stroke(); }
  else { ctx.moveTo(x1 + 6, y - 6); ctx.lineTo(x2 - 6, y - 6); ctx.arc(x2 - 6, y, 6, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x1 + 6, y + 6); ctx.arc(x1 + 6, y, 6, Math.PI / 2, -Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
/* A force on the pole at x, up when positive and down when negative, K canvas units to the newton,
   never capped. Its name and value stand beside the head, on the side given, and the hand it
   belongs to is named on the line above; `low` sets a downward force's label below a fulcrum standing there. A force of nothing keeps its label. */
function force(ctx, x, yP, f, K, label, side, who, whoColor, low) {
  const col = C('force'), len = Math.abs(f) * K, up = f >= 0, tip = up ? yP - len : yP + len;
  if (len >= 2) arrow(ctx, x, yP, x, tip, col, 5);
  const yl = up ? Math.min(tip + 12, yP - 30) : Math.max(tip - 12, yP + (low ? 90 : 60)), al = side > 0 ? 'left' : 'right';
  text(ctx, label, x + side * 16, yl, col, { size: 22, weight: 600, align: al, bg: PAL.panel });
  if (who) text(ctx, who, x + side * 16, yl - 25, whoColor, { size: 18, align: al, bg: PAL.panel });
}
/* the cg's name above its dot, moved to one side of a hand's arrow where the two would meet */
function cgName(ctx, x, yP, hands) {
  let lx = x;
  for (const hx of hands) if (Math.abs(x - hx) < 34) lx = hx + (x < hx - 0.5 ? -34 : 34);
  text(ctx, 'cg', lx, yP - 28, PAL.ink, { size: 20, weight: 600, align: 'center', bg: PAL.panel });
}

/* =====================================================================
   FIGURE 9.18 + 9.19 + 9.20: the pole vaulter's three holds of one pole.
   The pole slides through his hands. The weight arrow keeps its length
   and the two hand arrows change to the same scale; with the cg beyond
   the left hand the right hand's force points down. Still: no cycle.
===================================================================== */
(function () {
  const H = 1030;
  const d = sim('sim-pole', H);
  const P = ctl(d.controls, { label: '\\text{cg}', cls: 'position', min: 0, max: 2.3, step: 0.05, value: 0.3, unit: 'm', dec: 3, aria: 'distance from the right hand to the center of gravity of the pole',
    specials: [{ at: () => (Math.abs(D.v - 0.9) < 1e-9 ? 0.3 : NaN), label: 'Figure 9.19 and Example 9.2' }, { at: () => D.v / 2, label: 'halfway between the hands, Figure 9.18' }, { at: () => D.v, label: 'over the left hand' }] });
  const D = ctl(d.controls, { label: '\\text{hands}', cls: 'position', min: 0.8, max: 1.2, step: 0.05, value: 0.9, unit: 'm', dec: 3, aria: 'distance between the hands' });
  P.refresh();
  /* One fixed scale. The pole is drawn 5.4 m long, which is what the book's three images scale to
     with the hands 0.900 m apart (the book gives no length), so with the cg anywhere from 0 to
     2.30 m from the right hand the pole lies between −2.70 m and 5.00 m: 175 units to the metre
     with the right hand at 495 keeps both ends on the canvas. Forces are 1.8 units to the newton;
     the largest the sliders reach is 49.0 × 2.30 / 0.80 = 141 N up (254 units, the pole is 385
     below the top) and 92 N down (165 units, the ground is 178 below the pole). */
  const U = 175, X0 = 495, YP = 385, HY = 1.02, YF = YP + HY * U, LEN = 5.4, K = 1.8, RA = YF + 52, RB = YF + 96;
  const X = (x) => X0 + x * U;
  function draw() {
    const { ctx } = begin(d.c);
    const p = P.v, s = D.v, w = WGT, col = C('force'), pos = C('position');
    const FR = r1((w * (s - p)) / s), FL = r1(w - FR);          /* as the example does: the torques give F_R, the forces then give F_L */
    const rL = s - p, half = Math.abs(p - s / 2) < 1e-6, atR = p < 1e-6, atL = Math.abs(rL) < 1e-6, beyond = rL < -1e-6;
    headline(ctx, half ? 'The cg is halfway between the hands, so each hand carries half the weight, ' + fmt(w / 2, 1) + ' N.'
      : atR ? 'The cg is over the right hand, so that hand carries all ' + fmt(w, 1) + ' N and the left hand none.'
      : atL ? 'The cg is over the left hand, so that hand carries all ' + fmt(w, 1) + ' N and the right hand none.'
      : beyond ? 'With the cg ' + fmt(-rL, 3) + ' m beyond the left hand, the right hand pushes down with ' + fmt(-FR, 1) + ' N and the left lifts with ' + fmt(FL, 1) + ' N.'
      : 'The cg is ' + fmt(p, 3) + ' m from the right hand and ' + fmt(rL, 3) + ' m from the left, so the right carries ' + fmt(FR, 1) + ' N and the left ' + fmt(FL, 1) + ' N.');
    /* the scene */
    line(ctx, 20, YF + 2, 1380, YF + 2, PAL.muted, 3);
    const body = F.mixColor(F.ref('vaulter'), PAL.panel, 0.55);
    vaulter(ctx, X(s / 2), YF, U, s / 2, HY, body);
    line(ctx, X(0), YP + 10, X(0), RB, alpha(PAL.ink, 0.35), 2, [4, 8]); line(ctx, X(s), YP + 10, X(s), RB, alpha(PAL.ink, 0.35), 2, [4, 8]);
    line(ctx, X(p), YP + 10, X(p), RA, alpha(PAL.ink, 0.35), 2, [4, 8]);
    pole(ctx, X(p - LEN / 2), X(p + LEN / 2), YP, false);
    ctx.save(); ctx.fillStyle = F.ref('vaulter');
    for (const x of [0, s]) { ctx.beginPath(); ctx.arc(X(x), YP, 10, 0, TAU); ctx.fill(); }
    ctx.restore();
    if (w * K >= 2) arrow(ctx, X(p), YP, X(p), YP + w * K, col, 5);
    force(ctx, X(0), YP, FR, K, 'F_R = ' + neg(FR, 1) + ' N', -1, 'right hand', F.ref('right-hand'));
    force(ctx, X(s), YP, FL, K, 'F_L = ' + neg(FL, 1) + ' N', 1, 'left hand', F.ref('left-hand'));
    text(ctx, 'w = ' + fmt(w, 1) + ' N', X(p) + 16, YP + w * K - 10, col, { size: 22, weight: 600, bg: PAL.panel });
    dot(ctx, X(p), YP, PAL.ink, true, 10);
    cgName(ctx, X(p), YP, [X(0), X(s)]);
    /* the example's two givens */
    if (!atL) hbracket(ctx, Math.min(X(p), X(s)), Math.max(X(p), X(s)), RA, pos);
    text(ctx, atL ? 'cg over the left hand' : 'cg ' + fmt(Math.abs(rL), 3) + (beyond ? ' m beyond the left hand' : ' m from the left hand'), Math.max(X(p), X(s)) + 18, RA, pos, { size: 20, weight: 600 });
    hbracket(ctx, X(0), X(s), RB, pos);
    text(ctx, 'hands ' + fmt(s, 3) + ' m apart', X(s) + 18, RB, pos, { size: 20, weight: 600 });
    /* The graph: both hand forces against the position of the cg. Fixed axes: the cg slider ends at
       2.30 m, so 0 to 2.5 m ticked every 0.5; the forces the sliders reach lie between −92 N and
       141 N, so −100 to 150 N ticked every 50. Neither range moves. */
    const box = { l: 230, r: 1260, t: 750, b: 940 };
    const A = axes(ctx, box, [0, 2.5], [-100, 150], { xl: 'cg, measured from the right hand (m)', yl: 'force on the pole (N)', xc: pos, yc: col, nx: 5, ny: 5, fx: (v) => fmt(v, 1), fy: (v) => neg(v, 0) });
    line(ctx, box.l, A.Y(0), box.r, A.Y(0), alpha(PAL.ink, 0.55), 2);
    line(ctx, box.l, A.Y(w), box.r, A.Y(w), alpha(PAL.ink, 0.45), 2, [10, 10]);
    text(ctx, 'w = ' + fmt(w, 1) + ' N', box.r + 14, A.Y(w), PAL.muted, { size: 17, align: 'left' });
    for (const [x, name] of [[s / 2, 'halfway'], [s, 'over the left hand']]) {
      line(ctx, A.X(x), box.t, A.X(x), box.b, alpha(PAL.ink, 0.35), 2, [4, 8]);
      text(ctx, name, A.X(x), box.t + 16, PAL.muted, { size: 17, align: 'center', bg: PAL.panel });
    }
    F.plot(ctx, A, (x) => (w * x) / s, col, { w: 5 });
    F.plot(ctx, A, (x) => (w * (s - x)) / s, col, { w: 5, dash: [10, 10] });
    F.legend(ctx, A, [{ s: 'F_L, left hand', color: col, w: 5 }, { s: 'F_R, right hand', color: col, w: 5, dash: [10, 10] }], { corner: 'above' });
    line(ctx, A.X(p), A.Y(Math.max(FL, FR)), A.X(p), A.Y(Math.min(FL, FR, 0)), PAL.ink, 2, [4, 8]);
    pinned(ctx, box, A.X, A.Y, p, FL, col); pinned(ctx, box, A.X, A.Y, p, FR, col);
    /* the example's two steps, each whole on its line */
    const N = (v) => (v < -5e-4 ? '(-' + fmt(-v, 1) + '\\ \\text{N})' : fmt(Math.abs(v), 1) + '\\ \\text{N}');
    const R = (v) => (v < -5e-4 ? '-' : '') + fmt(Math.abs(v), 3) + '\\ \\text{m}';
    tex(d.readout, `\\kFR = \\frac{(${R(rL)})\\,\\kwgt}{${fmt(s, 3)}\\ \\text{m}} = \\frac{(${R(rL)})(${fmt(w, 1)}\\ \\text{N})}{${fmt(s, 3)}\\ \\text{m}} = ${(FR < -5e-4 ? '-' : '') + fmt(Math.abs(FR), 1)}\\ \\text{N}`
      + ` \\\\ \\kFL = \\kwgt - \\kFR = ${fmt(w, 1)}\\ \\text{N} - ${N(FR)} = ${fmt(FL, 1)}\\ \\text{N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: the pivot is yours to choose. The pole of Example 9.2 is held at
   rest and the torques are taken about a pivot the reader moves. The
   clockwise and counterclockwise torques stay equal wherever it is, and
   only a pivot at a hand leaves the equation with one unknown. Still.
===================================================================== */
(function () {
  const H = 890, S = 0.9;
  const d = sim('sim-pivot', H);
  const Q = ctl(d.controls, { label: '\\text{pivot}', cls: 'position', min: 0, max: 1.4, step: 0.05, value: 0.9, unit: 'm', dec: 3, aria: 'position of the pivot, measured from the right hand',
    specials: [{ at: 0, label: 'at the right hand' }, { at: () => P.v, label: 'at the center of gravity' }, { at: S, label: 'at the left hand, as Example 9.2 chooses' }] });
  const P = ctl(d.controls, { label: '\\text{cg}', cls: 'position', min: 0.1, max: 1.2, step: 0.05, value: 0.3, unit: 'm', dec: 3, aria: 'distance from the right hand to the center of gravity of the pole',
    specials: [{ at: 0.3, label: 'Example 9.2' }, { at: 0.45, label: 'halfway between the hands, Figure 9.18' }] });
  Q.refresh();
  /* A close view, 540 units to the metre with the right hand at 330: the pivot's 1.40 m is at 1086
     and the pole runs off both edges. Forces are 2.2 units to the newton (the largest, 65.3 N with
     the cg at 1.20 m, is 144 units). The bars are on a fixed 0 to 70 N·m axis: the largest total
     the sliders reach is 49.0 N × 1.30 m = 63.7 N·m. */
  const U = 540, X0 = 330, YP = 270, K = 2.2, BX = 330, BW = 900, TMAX = 70;
  const X = (x) => X0 + x * U;
  const richW = (ctx, parts, size) => parts.reduce((a, q) => a + F.measure(ctx, typeof q === 'string' ? q : q[0], { size, weight: typeof q === 'string' ? 400 : 600 }), 0);
  function draw() {
    const { ctx } = begin(d.c);
    const q = Q.v, p = P.v, w = WGT, col = C('force'), pos = C('position'), tq = C('torque');
    const FR = r1((w * (S - p)) / S), FL = r1(w - FR);
    /* about the pivot, counterclockwise positive: an upward force to the right of it turns the pole counterclockwise */
    const parts = [
      { name: 'right hand', x: 0, f: FR, t: (0 - q) * ((w * (S - p)) / S) },
      { name: 'weight', x: p, f: w, t: (q - p) * w },
      { name: 'left hand', x: S, f: FL, t: (S - q) * ((w * p) / S) },
    ];
    const atR = q < 1e-6, atL = Math.abs(q - S) < 1e-6, atW = Math.abs(q - p) < 1e-6;
    const total = parts.reduce((a, b) => a + Math.max(0, b.t), 0);
    headline(ctx, atL ? 'With the pivot at the left hand, $\\kFL$ has no lever arm, and the torques alone give $\\kFR$ = ' + fmt(FR, 1) + ' N.'
      : atR ? 'With the pivot at the right hand, $\\kFR$ has no lever arm, and the torques alone give $\\kFL$ = ' + fmt(FL, 1) + ' N.'
      : atW ? 'With the pivot at the cg the weight has no lever arm, and the two hands’ torques cancel at ' + fmt(total, 1) + ' N·m each.'
      : 'About this pivot the torques are ' + fmt(total, 1) + ' N·m each way, but both unknown hand forces are in the equation.');
    /* the scene */
    pole(ctx, 0, 1400, YP, true);
    /* the pivot: a fulcrum under the pole, its name on whichever side no downward arrow crosses */
    const xq = X(q), downs = [X(p)].concat(FR < 0 ? [X(0)] : []);
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(xq, YP + 9); ctx.lineTo(xq - 24, YP + 52); ctx.lineTo(xq + 24, YP + 52); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    const right = downs.some((x) => x > xq - 100 && x < xq - 8) || (FR < 0 && q < 0.15);   /* the second: a right hand pushing down is named where the pivot's name would stand */
    text(ctx, 'pivot', xq + (right ? 30 : -30), YP + 40, PAL.ink, { size: 20, weight: 600, align: right ? 'left' : 'right', bg: PAL.panel });
    arrow(ctx, X(p), YP, X(p), YP + w * K, col, 5);
    force(ctx, X(0), YP, FR, K, 'F_R = ' + neg(FR, 1) + ' N', -1, 'right hand', PAL.muted, q < 0.15);
    force(ctx, X(S), YP, FL, K, 'F_L = ' + neg(FL, 1) + ' N', 1, 'left hand', PAL.muted);
    text(ctx, 'w = ' + fmt(w, 1) + ' N', X(p) + 16, YP + w * K - 10, col, { size: 22, weight: 600, bg: PAL.panel });
    dot(ctx, X(p), YP, PAL.ink, true, 10);
    cgName(ctx, X(p), YP, [X(0), X(S)]);
    /* one lever arm for each force, from the pivot, with the torque it makes */
    parts.forEach((b, i) => {
      const y = 450 + i * 56, r = Math.abs(b.x - q), mag = Math.abs(b.t);
      const rich = r < 1e-6 ? [b.name + ': at the pivot, so no lever arm and no torque']
        : [b.name + ': ', [fmt(r, 3) + ' m', pos], ' × ', [fmt(Math.abs(b.f), 1) + ' N', col], ' = ', [fmt(mag, 1) + ' N·m', tq], mag < 0.05 ? '' : b.t > 0 ? ' counterclockwise' : ' clockwise'];
      if (r >= 1e-6) hbracket(ctx, Math.min(X(b.x), xq), Math.max(X(b.x), xq), y, pos);
      const tw = richW(ctx, rich, 19), cx = Math.min(Math.max((X(b.x) + xq) / 2, 20 + tw / 2), 1380 - tw / 2);
      F.rich(ctx, rich, cx, y - 24, { size: 19, align: 'center', bg: PAL.panel });
    });
    /* the two bars */
    const TX = (t) => BX + (t / TMAX) * BW, rows = [{ name: 'counterclockwise', y: 668, sign: 1 }, { name: 'clockwise', y: 742, sign: -1 }];
    line(ctx, BX, 640, BX, 804, PAL.muted, 2);
    line(ctx, BX, 804, BX + BW, 804, PAL.muted, 2);
    for (let t = 0; t <= TMAX; t += 10) { line(ctx, TX(t), 804, TX(t), 812, PAL.muted, 2); text(ctx, String(t), TX(t), 828, PAL.muted, { size: 17, align: 'center' }); }
    text(ctx, 'torque about the pivot (N·m)', BX + BW, 858, tq, { size: 17, align: 'right' });
    line(ctx, TX(total), 636, TX(total), 804, alpha(PAL.ink, 0.45), 2, [4, 8]);
    rows.forEach((row) => {
      text(ctx, row.name, BX - 18, row.y, PAL.ink, { size: 19, align: 'right' });
      const segs = parts.filter((b) => b.t * row.sign > 0.05);
      let t0 = 0; const labs = [];
      segs.forEach((b) => {
        const a = TX(t0), e = TX(t0 + Math.abs(b.t)); t0 += Math.abs(b.t);
        ctx.save(); ctx.fillStyle = alpha(tq, 0.55); ctx.strokeStyle = tq; ctx.lineWidth = 2.5;
        ctx.fillRect(a + 1.5, row.y - 20, e - a - 3, 40); ctx.strokeRect(a + 1.5, row.y - 20, e - a - 3, 40); ctx.restore();
        const rich = [b.name + ' ', [fmt(Math.abs(b.t), 1) + ' N·m', tq]];
        labs.push({ rich, c: (a + e) / 2, w: richW(ctx, rich, 18), edge: e });
      });
      /* each part's name outside its bar, kept right of the axis and clear of the other */
      if (labs.length) labs[0].c = Math.max(labs[0].c, BX + 6 + labs[0].w / 2);
      if (labs.length === 2) labs[1].c = Math.max(labs[1].c, labs[0].c + labs[0].w / 2 + 18 + labs[1].w / 2);
      labs.forEach((l) => F.rich(ctx, l.rich, l.c, row.y + row.sign * -36, { size: 18, align: 'center' }));
      if (labs.length === 2) text(ctx, '= ' + fmt(total, 1) + ' N·m', TX(total) + 12, row.y, tq, { size: 18, weight: 600, align: 'left' });
    });
    /* the second condition about this pivot, the two hand forces left as the unknowns they are */
    const term = (c, body, first) => (Math.abs(c) < 1e-6 ? '' : (c < 0 ? '-' : first ? '' : '+') + `(${fmt(Math.abs(c), 3)}\\ \\text{m})${body}`);
    let eq = term(0 - q, '\\,\\kFR', true);
    eq += term(S - q, '\\,\\kFL', eq === '');
    eq += term(q - p, `(${fmt(w, 1)}\\ \\text{N})`, eq === '');
    const ratio = p / (S - p);
    const then = atL ? `\\;\\Rightarrow\\; \\kFR = ${neg(FR, 1).replace('−', '-')}\\ \\text{N}`
      : atR ? `\\;\\Rightarrow\\; \\kFL = ${fmt(FL, 1)}\\ \\text{N}`
      : atW ? `\\;\\Rightarrow\\; \\kFL = ${Math.abs(ratio - 1) < 1e-6 ? '' : (ratio < 0 ? '-' : '') + fmt(Math.abs(ratio), 3) + '\\,'}\\kFR` : '';
    tex(d.readout, `\\text{net}\\;\\ktau = ${eq} = 0${then}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

};
