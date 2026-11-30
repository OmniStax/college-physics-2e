/* Figures for section 9.6 Forces and Torques in Muscles and Joints. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['9.6'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, register, begin, line, arrow, dot, text, headline, hbracket, axes, pinned, label } = F;
const sim = (id, H) => F.sim(root, id, H);
const G = 9.80;                        /* the acceleration due to gravity, as the chapter takes it */
const RAD = Math.PI / 180;
/* a force to three significant figures, as the book's examples state theirs */
const sig = (x) => { const v = Number(x.toPrecision(3)); return fmt(v, Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2); };

/* A body part drawn as rounded limbs: each [x1, y1, x2, y2, width]. The outlines go down first and
   the fills over them, so limbs that meet at a joint read as one shape. */
function limbs(ctx, segs, color) {
  const fill = F.mixColor(color, PAL.panel, 0.74);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [0, 1].forEach((pass) => segs.forEach(([x1, y1, x2, y2, w]) => {
    ctx.strokeStyle = pass ? fill : color; ctx.lineWidth = pass ? w : w + 6;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 + 0.01, y2 + 0.01); ctx.stroke();
  }));
  ctx.restore();
}
/* a muscle: a spindle from a to b, hw its half-width at the belly, which lies k of the way along */
function spindle(ctx, a, b, hw, color, k = 0.4, fillA = 0.3) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const m = [a[0] + dx * k, a[1] + dy * k];
  ctx.save(); ctx.fillStyle = alpha(color, fillA); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo(m[0] + nx * hw * 2, m[1] + ny * hw * 2, b[0], b[1]);
  ctx.quadraticCurveTo(m[0] - nx * hw * 2, m[1] - ny * hw * 2, a[0], a[1]);
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
/* an arc about a centre with an arrowhead at its far end (canvas angles) */
function sweep(ctx, cx, cy, r, a0, a1, color, w = 4) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1, a1 < a0); ctx.stroke(); ctx.restore();
  const s = a1 > a0 ? 1 : -1, tan = a1 + s * Math.PI / 2;
  const tx = cx + r * Math.cos(a1), ty = cy + r * Math.sin(a1);
  arrow(ctx, tx - 16 * Math.cos(tan), ty - 16 * Math.sin(tan), tx, ty, color, w);
}

/* =====================================================================
   FIGURE 9.25: the forearm holding a book. The elbow is the pivot, the
   biceps pulls up a few centimeters along the forearm and the two
   weights pull down much farther out. The graph beneath has the forearm
   itself as its axis: the force the biceps needs against where its
   tendon is attached, with the weight held as a level far below it.
   Static equilibrium has no time in it, so the figure is still.
===================================================================== */
(function () {
  const d = sim('sim-forearm', 1060);
  /* the tendon stays inside the forearm's own centre of gravity, 16.0 cm out, so the elbow's force never changes sign */
  const R1 = ctl(d.controls, { label: '\\krone', cls: 'position', min: 3, max: 16, step: 0.5, value: 4, unit: 'cm', dec: 1, aria: 'distance from the elbow to the biceps' });
  const MB = ctl(d.controls, { label: '\\km_{\\htmlData{ref=book}{\\text{b}}}', cls: 'mass', min: 0, max: 6, step: 0.5, value: 4, unit: 'kg', dec: 2, aria: 'mass of the book' });
  const R3 = ctl(d.controls, { label: '\\krthree', cls: 'position', min: 25, max: 42, step: 1, value: 38, unit: 'cm', dec: 1, aria: 'distance from the elbow to the book' });
  const MA = 2.50, R2 = 0.160;         /* the book's forearm: 2.50 kg with its centre of gravity 16.0 cm out */
  const EX = 250, FY = 540, S = 22;    /* the elbow, and the units one centimeter is drawn in */
  /* One scale for all four arrows, 0.7 units to the newton, so Example 9.4's 470 N stands 329 units
     beside weights of 17 and 27. An arrow past 600 N is cut with the book's own break marks. */
  const K = 0.7, CAP = 600;
  const force = (r1, mb, r3) => (R2 * MA * G + r3 * mb * G) / r1;
  let hits = [];
  F.hover(d.stage, () => hits);

  /* a closed book standing on its edge, its foot centred on (x, bottom) */
  function upright(ctx, x, bottom, w, h, col) {
    const l = x - w / 2, t = bottom - h;
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = col;
    ctx.fillStyle = PAL.panel; ctx.fillRect(l + 8, t + 6, w, h - 6); ctx.strokeRect(l + 8, t + 6, w, h - 6);      /* the block of pages */
    ctx.fillStyle = F.mixColor(col, PAL.panel, 0.8); ctx.fillRect(l, t, w, h); ctx.strokeRect(l, t, w, h);          /* the cover */
    ctx.fillStyle = alpha(col, 0.55); ctx.fillRect(l, t, 20, h); ctx.restore();                                      /* the spine */
  }
  function vforce(ctx, x, y, dir, N, col) {     /* a vertical force from (x, y); returns its drawn length */
    const L = K * Math.min(N, CAP);
    arrow(ctx, x, y, x, y + dir * L, col, 5);
    if (N > CAP) {
      const ym = y + dir * L * 0.5;
      line(ctx, x - 16, ym, x + 16, ym, PAL.panel, 9);
      line(ctx, x - 14, ym + 11, x + 14, ym - 1, col, 3); line(ctx, x - 14, ym + 1, x + 14, ym - 11, col, 3);
    }
    return L;
  }

  function draw() {
    const { ctx } = begin(d.c);
    const cf = C('force'), cp = C('position'), cbi = F.ref('biceps'), cfa = F.ref('forearm'), cel = F.ref('elbow'), cbk = F.ref('book');
    const r1 = R1.v / 100, r3 = R3.v / 100, mb = MB.v, has = mb > 0;
    const wa = MA * G, wb = mb * G, FB = force(r1, mb, r3), FE = FB - wa - wb;
    const x1 = EX + R1.v * S, x2 = EX + R2 * 100 * S, x3 = EX + R3.v * S;
    headline(ctx, 'Pulling ' + fmt(R1.v, 1) + ' cm from the elbow, the biceps exerts ' + sig(FB) + '\u00a0N to hold ' + fmt(wa + wb, 1)
      + '\u00a0N, ' + fmt(FB / (wa + wb), 2) + ' times the weight it supports.');

    /* the upper arm, cut off at the top as the book cuts it, with the humerus inside it */
    ctx.save(); ctx.beginPath(); ctx.rect(0, 112, 1400, 948); ctx.clip();
    limbs(ctx, [[EX + 26, FY - 6, EX + 26, 40, 196]], PAL.muted);
    ctx.restore();
    line(ctx, EX + 14, 114, EX + 4, FY - 10, alpha(PAL.ink, 0.16), 26);
    spindle(ctx, [EX - 26, 128], [EX - 20, FY - 40], 17, PAL.muted, 0.45, 0.22);      /* the triceps, relaxed */
    /* the forearm out to the palm, its bone inside it */
    limbs(ctx, [[EX, FY, x3 + 46, FY, 84]], cfa);
    line(ctx, EX, FY, x3 + 30, FY, alpha(PAL.ink, 0.16), 18);
    if (has) upright(ctx, x3, FY - 45, 230, 200, cbk);
    /* the biceps, from the top of the upper arm down to its tendon on the forearm */
    spindle(ctx, [EX + 62, 122], [x1, FY - 6], 24, cbi, 0.36);
    text(ctx, 'biceps', EX + 140, 150, cbi, { size: 19, weight: 600, align: 'left' });
    text(ctx, 'triceps, relaxed', EX - 88, 150, PAL.muted, { size: 17, align: 'right' });

    /* the lever arms, each measured from the elbow, under faint drop lines */
    const rows = [[x1, 'r_1 = ' + fmt(R1.v, 1) + ' cm'], [x2, 'r_2 = 16.0 cm']].concat(has ? [[x3, 'r_3 = ' + fmt(R3.v, 1) + ' cm']] : []);
    const top = 760;
    line(ctx, EX, FY, EX, top, alpha(PAL.ink, 0.3), 2, [4, 8]);
    rows.forEach(([x, s], i) => {
      const y = FY + 92 + 32 * i;
      line(ctx, x, FY + 44, x, y, alpha(PAL.ink, 0.3), 2, [4, 8]);
      hbracket(ctx, EX, x, y, cp);
      text(ctx, s, x + 14, y, cp, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    });

    /* the four forces, to one scale */
    const lB = vforce(ctx, x1, FY - 6, -1, FB, cf);
    const right = x1 < EX + 200;
    text(ctx, 'F_B = ' + sig(FB) + ' N', x1 + (right ? 16 : -16), FY - 6 - Math.max(lB / 2, 46), cf, { size: 22, weight: 600, align: right ? 'left' : 'right', bg: PAL.panel });
    if (FE > 1.5) {
      const lE = K * Math.min(FE, CAP);
      vforce(ctx, EX, FY - lE, 1, FE, cf);
      label(ctx, 'F_E = ' + sig(FE) + ' N', EX - 76, FY - Math.max(lE / 2, 46), { side: 'left', gap: 12, color: cf, size: 22 });
    } else label(ctx, 'F_E = 0 N', EX - 76, FY - 46, { side: 'left', gap: 12, color: cf, size: 22 });
    dot(ctx, EX, FY, cel, true, 11);
    text(ctx, 'elbow, the pivot', EX - 88, FY + 44, cel, { size: 17, weight: 600, align: 'right' });
    arrow(ctx, x2, FY, x2, FY + K * wa, cf, 5); dot(ctx, x2, FY, PAL.ink, true, 5);
    text(ctx, 'm_a = 2.50 kg', x2 + 18, FY - 20, PAL.ink, { size: 18, align: 'left', bg: PAL.panel });
    text(ctx, 'w_a = ' + fmt(wa, 1) + ' N', x2 + 18, FY + 12, cf, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    if (has) {
      const yb = FY - 142;
      arrow(ctx, x3, yb, x3, yb + K * wb, cf, 5); dot(ctx, x3, yb, PAL.ink, true, 5);
      text(ctx, 'm_b = ' + fmt(mb, 2) + ' kg', x3 + 10, yb - 50, PAL.ink, { size: 18, align: 'center' });
      text(ctx, 'w_b = ' + fmt(wb, 1) + ' N', x3 + 18, yb + 12, cf, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    }
    if (FB > CAP) text(ctx, 'An arrow with a break is longer than drawn.', 1380, 128, PAL.muted, { size: 17, align: 'right' });

    /* the force against where the tendon is attached, the forearm above as its axis. Fixed axes:
       0 to 45 cm at the scene's own scale, 0 to 1000 N; the hardest case the sliders reach,
       6.00 kg at 42.0 cm on 3.00 cm, asks 954 N. */
    const box = { l: EX, r: EX + 45 * S, t: top, b: 980 };
    const ax = axes(ctx, box, [0, 45], [0, 1000], { xl: 'distance from the elbow to the biceps, r_1 (cm)', xc: cp, yl: 'F_B (N)', yc: cf, nx: 9, ny: 4 });
    const f = (r) => force(r / 100, mb, r3);
    F.plot(ctx, ax, f, cf, { x: [0.6, 3], dash: [10, 10], w: 3 });
    F.plot(ctx, ax, f, cf, { x: [16, has ? R3.v : 16], dash: [10, 10], w: 3 });
    F.plot(ctx, ax, f, cf, { x: [3, 16] });
    const yw = ax.Y(wa + wb);
    line(ctx, box.l, yw, box.r, yw, alpha(PAL.ink, 0.5), 2, [10, 10]);
    text(ctx, 'the weight held, ' + fmt(wa + wb, 1) + ' N', box.r - 12, yw - 16, PAL.ink, { size: 17, align: 'right' });
    const py = ax.Y(Math.min(FB, 1000));
    line(ctx, x1, FY + 92 + 12, x1, py, alpha(PAL.ink, 0.45), 2, [4, 8]);
    pinned(ctx, box, ax.X, ax.Y, R1.v, FB, cf);
    text(ctx, sig(FB) + ' N', x1 + 18, py - 4, cf, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    F.legend(ctx, ax, [{ s: 'where the slider reaches', color: cf, w: 5 }, { s: 'an attachment nearer or farther', color: cf, w: 3, dash: [10, 10] }], { corner: 'tr' });

    hits = [
      { x: EX, y: FY, r: 16, name: 'the elbow joint, the pivot' },
      { x: EX + 70, y: 260, r: 40, name: 'the biceps' }, { x: EX + 26, y: 200, r: 90, name: 'the upper arm' },
      { x: EX - 40, y: 300, r: 40, name: 'the triceps, relaxed' },
      { x: x2, y: FY, r: 14, name: 'the center of gravity of the forearm' },
      { x: x3 + 40, y: FY, r: 40, name: 'the hand' },
      ...(has ? [{ x: x3, y: FY - 142, r: 14, name: 'the center of gravity of the book' }, { x: x3, y: FY - 142, r: 100, name: 'the book' }] : []),
    ];
    tex(d.readout,
      `\\kFB = \\frac{\\krtwo\\kwarm + \\krthree\\kwbook}{\\krone} = \\frac{(${fmt(R2, 3)}\\ \\text{m})(${fmt(wa, 1)}\\ \\text{N}) + (${fmt(r3, 3)}\\ \\text{m})(${fmt(wb, 1)}\\ \\text{N})}{${fmt(r1, 4)}\\ \\text{m}} = ${sig(FB)}\\ \\text{N} \\\\ `
      + `\\kFE = \\kFB - \\kwarm - \\kwbook = ${sig(FB)}\\ \\text{N} - ${fmt(wa, 1)}\\ \\text{N} - ${fmt(wb, 1)}\\ \\text{N} = ${sig(FE)}\\ \\text{N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* The upper body of Figure 9.28, which Figure 9.26 shares: its centre of gravity lies 35.0 cm in
   front of the hips on a line ALPHA above the horizontal, and the back muscles pull along a line
   through it 29.0° above the horizontal, which passes 8.00 cm from the pivot. ALPHA is the 39° the
   book's image marks (39.2°), DCG is 0.452 m and the two lines are DEL = 10.2° apart. */
const RM = 0.0800, MUS = 29.0 * RAD;
const ALPHA = Math.atan((RM / 0.350 + Math.sin(MUS)) / Math.cos(MUS)), DCG = 0.350 / Math.cos(ALPHA), DEL = ALPHA - MUS;

/* =====================================================================
   FIGURE 9.26: good posture and bad posture. Upright, the upper body's
   weight acts through the pivot in the hips and the back muscles hold
   nothing. Leaning gives the weight a lever arm, and the muscles answer
   it on a lever arm of 8.00 cm. The lean is a slider, the figure still.
===================================================================== */
(function () {
  const d = sim('sim-posture', 810);
  const TH = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 50, step: 1, value: 15, unit: '°', dec: 0, aria: 'lean of the upper body away from the vertical', specials: [{ at: 0, label: 'upright' }] });
  const MU = ctl(d.controls, { label: '\\km_{\\text{ub}}', cls: 'mass', min: 40, max: 80, step: 1, value: 55, unit: 'kg', dec: 1, aria: 'mass of the upper body' });
  const SC = 300, FX = 410, GY = 670, LEG = 0.84, K = 0.1;   /* units to the metre; the ankle; the ground; hip to ankle; units to the newton */
  const muscle = (th, m) => m * G * DCG * Math.sin(th * RAD) / RM;
  let hits = [];
  F.hover(d.stage, () => hits);

  function draw() {
    const { ctx } = begin(d.c);
    const cf = C('force'), cp = C('position'), ca = C('angle'), cb = F.ref('person'), cm = F.ref('back-muscles');
    const th = TH.v * RAD, wub = MU.v * G, rw = DCG * Math.sin(th), FB = muscle(TH.v, MU.v), up = TH.v === 0;
    headline(ctx, up
      ? 'Standing straight, the weight of the upper body acts through the hips, and the back muscles have nothing to hold.'
      : 'Leaning ' + fmt(TH.v, 0) + '° puts the upper body’s center of gravity ' + fmt(rw * 100, 1) + '\u00a0cm in front of the hips, and the back muscles pull '
        + sig(FB) + '\u00a0N, ' + fmt(FB / wub, 2) + ' times its weight.');
    /* the hips move back as the body leans, which keeps the whole body's weight over the feet */
    const s = 0.815 * rw, ank = [FX, GY - 0.08 * SC];
    const hip = [ank[0] - s * SC, ank[1] - Math.sqrt(LEG * LEG - s * s) * SC];
    const u = [Math.sin(th), -Math.cos(th)], at = (k) => [hip[0] + k * SC * u[0], hip[1] + k * SC * u[1]];
    const e = [-Math.sin(th + DEL), Math.cos(th + DEL)];                 /* the way the back muscles pull on the upper body */
    const cg = at(DCG), sh = at(0.47), hd = at(0.74), knee = [(hip[0] + ank[0]) / 2 + 4, (hip[1] + ank[1]) / 2];

    line(ctx, 90, GY, 700, GY, PAL.muted, 3);
    hbracket(ctx, FX - 24, FX + 70, GY + 26, PAL.muted);
    text(ctx, 'base of support', FX + 84, GY + 26, PAL.muted, { size: 17, align: 'left' });
    limbs(ctx, [[hip[0], hip[1], knee[0], knee[1], 0.17 * SC], [knee[0], knee[1], ank[0], ank[1], 0.12 * SC], [ank[0], ank[1] + 0.035 * SC, ank[0] + 0.19 * SC, ank[1] + 0.04 * SC, 0.075 * SC],
      [hip[0], hip[1], sh[0], sh[1], 0.23 * SC], [sh[0], sh[1], hd[0], hd[1], 0.085 * SC], [hd[0], hd[1], hd[0], hd[1], 0.2 * SC]], cb);
    limbs(ctx, [[sh[0], sh[1] + 4, sh[0] + 4, sh[1] + 0.30 * SC, 0.08 * SC], [sh[0] + 4, sh[1] + 0.30 * SC, sh[0] + 14, sh[1] + 0.60 * SC, 0.07 * SC]], cb);   /* the arm, hanging */

    /* upright, the centre of gravity stands over the pivot */
    line(ctx, hip[0], hip[1], hip[0], hip[1] - 0.98 * SC, alpha(PAL.ink, 0.35), 2, [6, 8]);
    if (!up) dot(ctx, hip[0], hip[1] - DCG * SC, alpha(PAL.ink, 0.5), false, 8);
    line(ctx, hip[0], hip[1], cg[0], cg[1], alpha(PAL.ink, 0.5), 2.5);
    if (!up) {
      const R = 0.92 * SC, tip = at(0.98);
      line(ctx, cg[0], cg[1], tip[0], tip[1], alpha(PAL.ink, 0.35), 2, [6, 8]);
      ctx.save(); ctx.strokeStyle = ca; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(hip[0], hip[1], R, -90 * RAD, -90 * RAD + th); ctx.stroke(); ctx.restore();
      text(ctx, fmt(TH.v, 0) + '°', tip[0] + 14, tip[1] + 6, ca, { size: 20, weight: 600, align: 'left' });
    }
    if (!up) {
      /* the muscles' line of action and its perpendicular lever arm about the hips */
      const foot = [hip[0] + RM * SC * -Math.cos(th + DEL), hip[1] + RM * SC * -Math.sin(th + DEL)];
      line(ctx, cg[0], cg[1], cg[0] + (DCG * Math.cos(DEL) + 0.12) * SC * e[0], cg[1] + (DCG * Math.cos(DEL) + 0.12) * SC * e[1], alpha(cm, 0.7), 2, [6, 6]);
      line(ctx, hip[0], hip[1], foot[0], foot[1], cp, 4);
      label(ctx, 'r_b⊥ = 8.00 cm', foot[0] - 44, foot[1] - 30, { side: 'left', gap: 8, color: cp, size: 19 });
      line(ctx, foot[0] - 6, foot[1] - 4, foot[0] - 40, foot[1] - 26, alpha(cp, 0.6), 1.5);
      /* the weight's lever arm, measured below the ground */
      line(ctx, hip[0], hip[1], hip[0], GY + 78, alpha(PAL.ink, 0.3), 2, [4, 8]);
      line(ctx, cg[0], cg[1], cg[0], GY + 78, alpha(PAL.ink, 0.3), 2, [4, 8]);
      hbracket(ctx, hip[0], cg[0], GY + 78, cp);
      text(ctx, 'r⊥ = ' + fmt(rw * 100, 1) + ' cm', hip[0] - 14, GY + 78, cp, { size: 19, weight: 600, align: 'right', bg: PAL.panel });
      const hx = cg[0] + K * FB * e[0], hy = cg[1] + K * FB * e[1];
      arrow(ctx, cg[0], cg[1], hx, hy, cf, 5);
      label(ctx, 'F_B = ' + sig(FB) + ' N', hx, hy, { side: 'left', gap: 14, color: cf, size: 21 });
    }
    arrow(ctx, cg[0], cg[1], cg[0], cg[1] + K * wub, cf, 5);
    text(ctx, 'w_ub = ' + fmt(wub, 0) + ' N', cg[0] + 16, cg[1] + K * wub - 4, cf, { size: 21, weight: 600, align: 'left', bg: PAL.panel });
    dot(ctx, cg[0], cg[1], PAL.ink, true, 7);
    text(ctx, 'CG_ub', cg[0] + 16, cg[1] - 14, PAL.ink, { size: 18, align: 'left', bg: PAL.panel });
    dot(ctx, hip[0], hip[1], PAL.ink, true, 9);
    text(ctx, 'pivot', hip[0] + 18, hip[1] + 22, PAL.ink, { size: 18, align: 'left', bg: PAL.panel });

    /* the force in the back muscles against the lean. Fixed axes: 0 to 50° by 0 to 4000 N; the
       heaviest upper body, 80.0 kg, leaned 50° asks (784 N)(0.452 m)(sin 50°) / 0.0800 m = 3390 N. */
    const box = { l: 850, r: 1340, t: 180, b: 630 };
    const ax = axes(ctx, box, [0, 50], [0, 4000], { xl: 'lean from the vertical (°)', xc: ca, yl: 'F_B (N)', yc: cf, nx: 5, ny: 4 });
    const yw = ax.Y(wub);
    line(ctx, box.l, yw, box.r, yw, alpha(PAL.ink, 0.5), 2, [10, 10]);
    text(ctx, 'weight of the upper body, ' + fmt(wub, 0) + ' N', box.r - 10, yw + 18, PAL.ink, { size: 17, align: 'right' });
    F.plot(ctx, ax, (t) => muscle(t, MU.v), cf);
    line(ctx, ax.X(TH.v), ax.Y(FB), ax.X(TH.v), box.b, alpha(PAL.ink, 0.45), 2, [4, 8]);
    pinned(ctx, box, ax.X, ax.Y, TH.v, FB, cf);
    text(ctx, sig(FB) + ' N', ax.X(TH.v) - 14, ax.Y(FB) - 20, cf, { size: 19, weight: 600, align: 'right', bg: PAL.panel });

    hits = [
      { x: hd[0], y: hd[1], r: 34, name: 'the person standing' },
      { x: hip[0], y: hip[1], r: 14, name: 'the pivot in the hips' },
      { x: cg[0], y: cg[1], r: 12, name: 'the center of gravity of the upper body' },
      { x: hip[0], y: hip[1] - DCG * SC, r: 12, name: 'where the center of gravity is when upright' },
      ...(up ? [] : [{ x: cg[0] + 0.5 * DCG * SC * e[0], y: cg[1] + 0.5 * DCG * SC * e[1], r: 22, name: 'the line the back muscles pull along' }]),
    ];
    tex(d.readout,
      `\\krperp = (${fmt(DCG, 3)}\\ \\text{m})\\sin ${fmt(TH.v, 0)}^\\circ = ${fmt(rw, 3)}\\ \\text{m} \\\\ `
      + `\\kFB = \\frac{\\kwub\\,\\krperp}{\\krbperp} = \\frac{(${fmt(wub, 0)}\\ \\text{N})(${fmt(rw, 3)}\\ \\text{m})}{${fmt(RM, 4)}\\ \\text{m}} = ${sig(FB)}\\ \\text{N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 9.28: lifting a box with the back, from the side as the book
   draws it, with the book's own geometry. Beside it the four forces on
   the upper body are laid head to tail on the same scale: they close,
   which is the first condition, and the long side that closes them is
   the force on the vertebrae. The box rises at constant speed: still.
===================================================================== */
(function () {
  const d = sim('sim-lift', 790);
  const MBX = ctl(d.controls, { label: '\\km_{\\htmlData{ref=box}{\\text{box}}}', cls: 'mass', min: 0, max: 40, step: 1, value: 30, unit: 'kg', dec: 1, aria: 'mass of the box' });
  const RBX = ctl(d.controls, { label: 'r_{\\text{box}}', cls: 'position', min: 30, max: 60, step: 1, value: 50, unit: 'cm', dec: 1, aria: 'distance from the hips to the box' });
  const MUB = ctl(d.controls, { label: '\\km_{\\text{ub}}', cls: 'mass', min: 40, max: 80, step: 1, value: 55, unit: 'kg', dec: 1, aria: 'mass of the upper body' });
  const RUB = 0.350;
  const SC = 400, HX = 410, HY = 345, GY = HY + 0.80 * SC;     /* units to the metre; the pivot in the hips; the ground */
  /* One scale for every arrow, in the scene and in the polygon: 0.07 units to the newton. The
     heaviest box at the longest reach under the heaviest upper body asks 6370 N of the muscles,
     which is 446 units. */
  const K = 0.07;
  const P = (x, y) => [HX + x * SC, HY - y * SC];
  const ua = [Math.cos(ALPHA), Math.sin(ALPHA)];
  let hits = [];
  F.hover(d.stage, () => hits);

  function draw() {
    const { ctx } = begin(d.c);
    const cf = C('force'), cp = C('position'), ca = C('angle'), cl = F.ref('lifter'), cb = F.ref('box'), cm = F.ref('back-muscles');
    const wub = MUB.v * G, wbox = MBX.v * G, rbox = RBX.v / 100, has = MBX.v > 0;
    const FB = (RUB * wub + rbox * wbox) / RM;
    const FVy = wub + wbox + FB * Math.sin(MUS), FVx = FB * Math.cos(MUS), FV = Math.hypot(FVx, FVy), th = Math.atan2(FVy, FVx);
    headline(ctx, (has ? 'Lifting ' + fmt(MBX.v, 1) + '\u00a0kg with the back, the' : 'Bent over with no box, the') + ' muscles pull ' + sig(FB) + '\u00a0N and the vertebrae carry '
      + sig(FV) + '\u00a0N, ' + fmt(FV / (wub + wbox), 2) + ' times the weight supported.');

    /* the person: bent legs, the upper body on its 39° line, the arms down to the box */
    const hip = P(0, 0), knee = P(0.36, -0.30), ank = P(0.17, -0.715), toe = P(0.40, -0.76);
    const shm = [0.52 * ua[0], 0.52 * ua[1]], sh = P(shm[0], shm[1]), hd = P(shm[0] + 0.21 * Math.cos(18 * RAD), shm[1] + 0.21 * Math.sin(18 * RAD));
    const cgm = [RUB, RUB * Math.tan(ALPHA)], cg = P(cgm[0], cgm[1]);
    const bxm = [rbox, -0.06], BS = 0.36, bx = P(bxm[0], bxm[1]);
    const hm = has ? [rbox - 0.03, bxm[1] - BS / 2 - 0.02] : [shm[0] + 0.02, shm[1] - 0.64];
    /* the elbow, by the two bones of the arm, bent back toward the body */
    const A = 0.33, dxh = hm[0] - shm[0], dyh = hm[1] - shm[1], dh = Math.min(Math.hypot(dxh, dyh), 2 * A - 0.001);
    const mid = [shm[0] + dxh / 2, shm[1] + dyh / 2], off = Math.sqrt(A * A - dh * dh / 4), el = P(mid[0] + off * dyh / dh, mid[1] - off * dxh / dh), hand = P(hm[0], hm[1]);
    line(ctx, HX - 150, GY, 900, GY, PAL.muted, 3);
    limbs(ctx, [[hip[0], hip[1], knee[0], knee[1], 0.17 * SC], [knee[0], knee[1], ank[0], ank[1], 0.12 * SC], [ank[0], ank[1] + 6, toe[0], toe[1], 0.075 * SC],
      [hip[0], hip[1], sh[0], sh[1], 0.25 * SC], [sh[0], sh[1], hd[0], hd[1], 0.1 * SC], [hd[0], hd[1], hd[0], hd[1], 0.2 * SC]], cl);
    if (has) F.cardboardBox(ctx, bx[0], bx[1], BS * SC, BS * SC, cb);
    limbs(ctx, [[sh[0], sh[1], el[0], el[1], 0.085 * SC], [el[0], el[1], hand[0], hand[1], 0.075 * SC], [hand[0], hand[1], hand[0] + 14, hand[1] + 2, 0.085 * SC]], cl);
    line(ctx, hip[0], hip[1], cg[0], cg[1], alpha(PAL.ink, 0.5), 2.5);

    /* the lever arms, measured below the ground from faint drop lines */
    const B1 = GY + 40, B2 = GY + 78;
    line(ctx, HX, HY, HX, B2, alpha(PAL.ink, 0.3), 2, [4, 8]);
    line(ctx, cg[0], cg[1], cg[0], B1, alpha(PAL.ink, 0.3), 2, [4, 8]);
    hbracket(ctx, HX, cg[0], B1, cp);
    text(ctx, 'r_ub⊥ = 35.0 cm', HX - 14, B1, cp, { size: 19, weight: 600, align: 'right', bg: PAL.panel });
    if (has) {
      line(ctx, bx[0], bx[1], bx[0], B2, alpha(PAL.ink, 0.3), 2, [4, 8]);
      hbracket(ctx, HX, bx[0], B2, cp);
      text(ctx, 'r_box⊥ = ' + fmt(RBX.v, 1) + ' cm', HX - 14, B2, cp, { size: 19, weight: 600, align: 'right', bg: PAL.panel });
    }

    /* the back muscles pull from the centre of gravity along a line 29.0° above the horizontal,
       which passes 8.00 cm from the pivot */
    const eB = [-Math.cos(MUS), Math.sin(MUS)], foot = P(-RM * Math.sin(MUS), RM * Math.cos(MUS));
    const bh = [cg[0] + K * FB * eB[0], cg[1] + K * FB * eB[1]];
    line(ctx, cg[0], cg[1], cg[0] + (K * FB + 50) * eB[0], cg[1] + (K * FB + 50) * eB[1], alpha(cm, 0.6), 2, [6, 6]);
    line(ctx, hip[0], hip[1], foot[0], foot[1], cp, 4);
    label(ctx, 'r_b⊥ = 8.00 cm', foot[0] - 30, foot[1] - 54, { side: 'left', gap: 8, color: cp, size: 19 });
    line(ctx, foot[0] - 4, foot[1] - 8, foot[0] - 28, foot[1] - 48, alpha(cp, 0.6), 1.5);
    arrow(ctx, cg[0], cg[1], bh[0], bh[1], cf, 5);
    F.angleArc(ctx, { x: cg[0], y: cg[1] }, 70, 180 * RAD, 180 * RAD + MUS, undefined, undefined, ca);
    text(ctx, '29.0°', cg[0] - 108, cg[1] + 22, ca, { size: 17, weight: 600, align: 'center', bg: PAL.panel });
    label(ctx, 'F_B = ' + sig(FB) + ' N', bh[0], bh[1], { side: 'left', gap: 14, color: cf, size: 21 });
    /* the vertebrae push on the upper body at the pivot, at θ above the horizontal */
    const tl = [HX - K * FV * Math.cos(th), HY + K * FV * Math.sin(th)];
    arrow(ctx, tl[0], tl[1], HX, HY, cf, 5);
    F.angleArc(ctx, { x: tl[0], y: tl[1] }, 64, 0, th, undefined, undefined, ca);
    text(ctx, 'θ = ' + fmt(th / RAD, 1) + '°', tl[0] + 96, tl[1] - 16, ca, { size: 17, weight: 600, align: 'left', bg: PAL.panel });
    label(ctx, 'F_V = ' + sig(FV) + ' N', tl[0], tl[1], { side: 'below', gap: 22, color: cf, size: 21 });
    /* the two weights, from their centres of gravity */
    arrow(ctx, cg[0], cg[1], cg[0], cg[1] + K * wub, cf, 5); dot(ctx, cg[0], cg[1], PAL.ink, true, 6);
    text(ctx, 'CG_ub', cg[0] - 14, cg[1] - 20, PAL.ink, { size: 17, align: 'right', bg: PAL.panel });
    text(ctx, 'w_ub = ' + fmt(wub, 0) + ' N', cg[0] + 16, cg[1] + K * wub + 4, cf, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    if (has) {
      arrow(ctx, bx[0], bx[1], bx[0], bx[1] + K * wbox, cf, 5); dot(ctx, bx[0], bx[1], PAL.ink, true, 6);
      text(ctx, 'CG_box', bx[0] + 4, bx[1] - 22, PAL.ink, { size: 17, align: 'center', bg: PAL.panel });
      text(ctx, 'w_box = ' + fmt(wbox, 0) + ' N', bx[0] + 16, bx[1] + K * wbox + 6, cf, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    }
    dot(ctx, HX, HY, PAL.ink, true, 9);
    text(ctx, 'pivot', HX + 16, HY + 26, PAL.ink, { size: 17, align: 'left', bg: PAL.panel });

    /* the same four forces head to tail: the muscles' pull, the two weights, and the push of the vertebrae that closes them */
    const A0 = [1372, 250];
    const p1 = [A0[0] - K * FVx, A0[1] + K * FB * Math.sin(MUS)], p2 = [p1[0], p1[1] + K * wub], p3 = [p2[0], p2[1] + K * wbox];
    text(ctx, 'The same forces, head to tail', A0[0], 180, PAL.ink, { size: 19, align: 'right' });
    line(ctx, p3[0], p3[1], p3[0] + 150, p3[1], alpha(ca, 0.35), 2, [6, 6]);
    arrow(ctx, A0[0], A0[1], p1[0], p1[1], cf, 5);
    arrow(ctx, p1[0], p1[1], p2[0], p2[1], cf, 5);
    if (has) arrow(ctx, p2[0], p2[1], p3[0], p3[1], cf, 5);
    arrow(ctx, p3[0], p3[1], A0[0], A0[1], cf, 5);
    ctx.save(); ctx.strokeStyle = alpha(ca, 0.9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(p3[0], p3[1], 70, 0, -th, true); ctx.stroke(); ctx.restore();
    text(ctx, 'θ = ' + fmt(th / RAD, 1) + '°', p3[0] + 82, p3[1] - 22, ca, { size: 17, weight: 600, align: 'left', bg: PAL.panel });
    const mB = [(A0[0] + p1[0]) / 2, (A0[1] + p1[1]) / 2], mV = [(A0[0] + p3[0]) / 2, (A0[1] + p3[1]) / 2];
    text(ctx, 'F_B = ' + sig(FB) + ' N', mB[0] - 12, mB[1] - 24, cf, { size: 20, weight: 600, align: 'right', bg: PAL.panel });
    text(ctx, 'F_V = ' + sig(FV) + ' N', A0[0], mV[1] + 44, cf, { size: 20, weight: 600, align: 'right', bg: PAL.panel });
    const yu = (p1[1] + p2[1]) / 2 - (has ? Math.max(0, 13 - K * (wub + wbox) / 4) : 0);
    text(ctx, 'w_ub = ' + fmt(wub, 0) + ' N', p1[0] - 14, yu, cf, { size: 18, weight: 600, align: 'right' });
    if (has) text(ctx, 'w_box = ' + fmt(wbox, 0) + ' N', p1[0] - 14, Math.max((p2[1] + p3[1]) / 2, yu + 25), cf, { size: 18, weight: 600, align: 'right' });
    /* what one thousand newtons measures on this scale */
    hbracket(ctx, 1372 - 1000 * K, 1372, 660, PAL.muted);
    text(ctx, '1000 N', 1372 - 1000 * K - 12, 660, PAL.muted, { size: 17, align: 'right' });

    hits = [
      { x: hd[0], y: hd[1], r: 44, name: 'the person lifting' },
      { x: HX, y: HY, r: 14, name: 'the pivot in the hips' },
      { x: cg[0], y: cg[1], r: 12, name: 'the center of gravity of the upper body' },
      { x: (cg[0] + bh[0]) / 2, y: (cg[1] + bh[1]) / 2, r: 24, name: 'the pull of the back muscles' },
      { x: (tl[0] + HX) / 2, y: (tl[1] + HY) / 2, r: 24, name: 'the push of the vertebrae' },
      ...(has ? [{ x: bx[0], y: bx[1], r: 12, name: 'the center of gravity of the box' }, { x: bx[0], y: bx[1], r: BS * SC / 2, name: 'the box' }] : []),
    ];
    tex(d.readout,
      `\\kFB = \\frac{\\krperp\\kwub${has ? ' + r_{\\text{box}}\\kwbox' : ''}}{\\krbperp} = \\frac{(${fmt(RUB, 3)}\\ \\text{m})(${fmt(wub, 0)}\\ \\text{N})${has ? ` + (${fmt(rbox, 3)}\\ \\text{m})(${fmt(wbox, 0)}\\ \\text{N})` : ''}}{${fmt(RM, 4)}\\ \\text{m}} = ${sig(FB)}\\ \\text{N} \\\\ `
      + `\\kFV = \\sqrt{\\kFVx^{2} + \\kFVy^{2}} = \\sqrt{(${sig(FVx)}\\ \\text{N})^{2} + (${sig(FVy)}\\ \\text{N})^{2}} = ${sig(FV)}\\ \\text{N}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: what the short lever arm buys. The biceps runs from the upper
   arm to a point a few centimeters along the forearm, so a contraction
   of about a centimeter swings the hand ten times as far. Attached
   farther out it would pull less and have to shorten much more. The
   elbow angle is a slider and not a clock, so the figure is still.
===================================================================== */
(function () {
  const d = sim('sim-lever-arm-trade', 760);
  const PH = ctl(d.controls, { label: '\\varphi', cls: 'angle', min: 40, max: 120, step: 1, value: 70, unit: '°', dec: 0, aria: 'angle at the elbow', specials: [{ at: 90, label: 'Example 9.4' }] });
  const R1 = ctl(d.controls, { label: '\\krone', cls: 'position', min: 2, max: 20, step: 0.5, value: 4, unit: 'cm', dec: 1, aria: 'distance from the elbow to the biceps' });
  const { formula, note } = F.readout(d);
  const HUM = 0.250, HAND = 0.380;     /* the biceps starts 25.0 cm up the humerus, and the hand sits where Example 9.4 has it */
  const EX = 250, EY = 470, S = 1100;  /* the elbow; units to the metre */
  const len = (ph, r1) => Math.sqrt(HUM * HUM + r1 * r1 - 2 * HUM * r1 * Math.cos(ph * RAD));
  const hold = (r1) => (0.160 * 2.50 * G + 0.380 * 4.00 * G) / r1;     /* Example 9.4's load, the forearm level */
  let hits = [];
  F.hover(d.stage, () => hits);

  function draw() {
    const { ctx } = begin(d.c);
    const cp = C('position'), cf = C('force'), ca = C('angle'), cbi = F.ref('biceps'), cfa = F.ref('forearm'), cel = F.ref('elbow');
    const ph = PH.v, r1 = R1.v / 100, still = Math.abs(ph - 90) < 0.5;
    const L0 = len(90, r1), L = len(ph, r1), dL = L - L0, ds = HAND * Math.abs(ph - 90) * RAD;
    const dir = (a) => [Math.sin(a * RAD), -Math.cos(a * RAD)];
    const now = dir(ph), ref = dir(90), along = (v, k) => [EX + k * S * v[0], EY + k * S * v[1]];
    const org = [EX + 18, EY - HUM * S], ins = along(now, r1), ins0 = along(ref, r1), hand = along(now, HAND), hand0 = along(ref, HAND);
    headline(ctx, still
      ? 'At 90° the forearm is level, as in Example 9.4, and neither the biceps nor the hand has moved.'
      : (ph < 90 ? 'Closing' : 'Opening') + ' the elbow to ' + fmt(ph, 0) + '° ' + (ph < 90 ? 'shortens' : 'lengthens') + ' the biceps by ' + fmt(Math.abs(dL) * 100, 2)
        + '\u00a0cm while the hand moves ' + fmt(ds * 100, 1) + '\u00a0cm, ' + fmt(ds / Math.abs(dL), 1) + ' times as far.');

    /* the level forearm of Example 9.4, faint, and its muscle */
    ctx.save(); ctx.globalAlpha = 0.3;
    limbs(ctx, [[EX, EY, hand0[0] + 30, hand0[1], 66]], PAL.muted);
    ctx.restore();
    if (!still) line(ctx, org[0], org[1], ins0[0], ins0[1], alpha(cbi, 0.45), 3, [8, 8]);
    /* the upper arm and the forearm the slider sets */
    limbs(ctx, [[EX, EY, EX, EY - 0.30 * S, 96]], PAL.muted);
    const wr = along(now, HAND + 0.03);
    limbs(ctx, [[EX, EY, wr[0], wr[1], 66]], cfa);
    /* the biceps, fatter as it shortens */
    spindle(ctx, org, ins, 24 * (L0 / L) * (L0 / L), cbi, 0.38, 0.4);
    dot(ctx, EX, EY, cel, true, 11);
    dot(ctx, ins[0], ins[1], cp, true, 8);
    dot(ctx, hand0[0], hand0[1], PAL.ink, false, 10);
    dot(ctx, hand[0], hand[1], PAL.ink, true, 10);
    if (!still) {
      const a0 = Math.atan2(ref[1], ref[0]), a1 = Math.atan2(now[1], now[0]), am = (a0 + a1) / 2;
      sweep(ctx, EX, EY, HAND * S, a0, a1, cp, 4);
      text(ctx, 'Δs = ' + fmt(ds * 100, 1) + ' cm', EX + (HAND * S + 24) * Math.cos(am), EY + (HAND * S + 24) * Math.sin(am), cp, { size: 20, weight: 600, align: 'left', bg: PAL.panel });
    }
    text(ctx, 'elbow', EX - 62, EY + 8, cel, { size: 18, weight: 600, align: 'right' });
    text(ctx, 'biceps, ' + fmt(L * 100, 1) + ' cm long', EX - 62, EY - 0.2 * S, cbi, { size: 18, weight: 600, align: 'right' });
    text(ctx, 'φ = ' + fmt(ph, 0) + '°', EX + 70 * Math.sin(ph * RAD / 2) + 10, EY - 70 * Math.cos(ph * RAD / 2), ca, { size: 19, weight: 600, align: 'left', bg: PAL.panel });
    ctx.save(); ctx.strokeStyle = alpha(ca, 0.9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(EX, EY, 52, -Math.PI / 2, -Math.PI / 2 + ph * RAD); ctx.stroke(); ctx.restore();

    /* what the attachment buys and what it costs. The two lengths share one scale, 35 cm across
       440 units (the hand at most moves 33.2 cm and the biceps 15.9 cm); the force has its own,
       1000 N across 440 units (941 N at 2.0 cm). */
    const BL = 900, FBv = hold(r1);
    const bars = [
      ['the hand moves', ds * 100 / 35 * 0.88, fmt(ds * 100, 1) + ' cm', cp],
      ['the biceps ' + (dL > 0 ? 'lengthens' : 'shortens') + ' by', Math.abs(dL) * 100 / 35 * 0.88, fmt(Math.abs(dL) * 100, 2) + ' cm', cp],
      ['holding Example 9.4’s book level, it pulls', FBv / 1000 * 0.88, sig(FBv) + ' N', cf],
    ];
    bars.forEach(([name, k, val, col], i) => {
      const y = 250 + i * 150, w = Math.max(k * 500, 3);
      text(ctx, name, BL + 2, y - 38, PAL.ink, { size: 20, align: 'left' });
      ctx.save(); ctx.fillStyle = col; ctx.fillRect(BL, y - 18, w, 36); ctx.restore();
      text(ctx, val, BL + w + 12, y, col, { size: 20, weight: 600, align: 'left' });
    });
    line(ctx, BL, 190, BL, 590, PAL.muted, 2);

    hits = [
      { x: EX, y: EY, r: 16, name: 'the elbow joint' },
      { x: (org[0] + ins[0]) / 2, y: (org[1] + ins[1]) / 2, r: 30, name: 'the biceps' },
      { x: ins[0], y: ins[1], r: 12, name: 'where the biceps is attached' },
      { x: hand[0], y: hand[1], r: 14, name: 'the hand' },
      { x: hand0[0], y: hand0[1], r: 14, name: 'the hand with the forearm level' },
      { x: EX, y: EY - 0.18 * S, r: 44, name: 'the upper arm' },
    ];
    /* at 90° nothing has moved, and the ratio unfolds into its two parts, each of them nothing */
    F.morph(formula,
      still
        ? `\\mk{s}{\\Delta s} = \\mk{l}{\\Delta L} = \\mk{n}{0}\\ \\text{cm}`
        : `\\frac{\\mk{s}{\\Delta s}}{\\mk{l}{\\Delta L}} = \\frac{\\mk{sn}{${fmt(ds * 100, 1)}}\\ \\text{cm}}{\\mk{ln}{${fmt(Math.abs(dL) * 100, 2)}}\\ \\text{cm}} = \\mk{q}{${fmt(ds / Math.abs(dL), 1)}}`);
    note.textContent = '';
  }
  register(d.fig, { update: () => {}, draw });
})();

};
