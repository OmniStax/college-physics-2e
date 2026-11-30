/* Figures for section 9.5 Simple Machines. Boots against the section's text article.
   Every figure of this section is still: a simple machine in equilibrium has no time
   in it, so none of them registers a cycle and none carries a transport. Figure 9.23
   (the crank, the car axle and the ordinary pulley) is the book's own image. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['9.5'] = function (root, F) {
const { fmt, tex, C, PAL, ctl, choice, register, begin, line, arrow, dot, text, topline, hbracket, vbracket, fixed, block, label, alpha } = F;
const sim = (id, H) => F.sim(root, id, H);

const G = 9.80;                                  /* the acceleration due to gravity, as the chapter takes it */
const RAD = Math.PI / 180;
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/* a quantity written to three significant figures, with commas over a thousand */
const sig3 = (x) => {
  const s = Math.abs(x).toPrecision(3);
  return (x < 0 ? '−' : '') + (s.includes('e') || Math.abs(x) >= 1000 ? commas(Math.round(Number(s))) : s);
};
const texN = (x) => sig3(x).replace(/,/g, '{,}');   /* a thousands comma in TeX, not a list comma */
const guide = () => alpha(PAL.ink, 0.35);
const drop = (ctx, x, y1, y2) => line(ctx, x, y1, x, y2, guide(), 2, [4, 8]);

/* =====================================================================
   FIGURE 9.21: the nail puller. Above, the puller on its plank; below, the
   same lever as a line with the three forces on it, all to one scale, each
   under the place it acts. A torque is a lever arm times a force, so each
   is drawn as a rectangle that wide and that tall, and the balance is two
   equal areas: a long flat one for the hand, a short tall one for the nail.
   The nail's pull is fixed at 1,000 N; the reader moves the hand and the
   nail and sees the push that balances it.
===================================================================== */
(function () {
  const d = sim('sim-nail-puller', 880);
  const li = ctl(d.controls, { label: '\\kli', cls: 'position', min: 0.20, max: 0.60, step: 0.01, value: 0.45, unit: 'm', dec: 2, aria: 'input lever arm, from the pivot to the hand' });
  const lo = ctl(d.controls, { label: '\\klo', cls: 'position', min: 0.020, max: 0.060, step: 0.001, value: 0.050, unit: 'm', dec: 3, aria: 'output lever arm, from the pivot to the nail' });
  /* 1,500 units a metre along the lever and 0.18 units a newton, both fixed from the slider ends */
  const FN = 1000, SC = 1500, KF = 0.18, PX = 1090, PY = 345, HY = 222, BY = 668;
  let hits = [];
  F.hover(d.stage, () => hits);

  function draw() {
    const { ctx } = begin(d.c);
    const Fi = FN * lo.v / li.v, N = Fi + FN, MA = li.v / lo.v, tq = lo.v * FN;
    const hx = PX - SC * li.v, nx = PX + SC * lo.v;
    const cf = C('force'), cp = C('position'), ct = C('torque'), cb = F.ref('puller'), cn = F.ref('nail'), ch = F.ref('hand');

    topline(ctx, 'A push of ' + sig3(Fi) + ' N, ' + fmt(li.v, 2) + ' m from the pivot, balances the 1,000 N pull of the nail ' + fmt(lo.v, 3) + ' m from it.');

    /* the scene: plank, nail, puller, hand */
    fixed(ctx, 110, PY, 1180, 40);
    line(ctx, nx, PY - 15, nx, PY + 30, cn, 6);                                /* the nail, its head just proud of the plank */
    line(ctx, nx - 14, PY - 18, nx + 14, PY - 18, cn, 6);
    const ax = PX - 54, ay = PY - 34, hl = Math.hypot(hx - ax, HY - ay), ux = (hx - ax) / hl, uy = (HY - ay) / hl;
    const ex = hx + ux * 105, ey = HY + uy * 105;                              /* the far end of the handle, past the hand */
    ctx.save(); ctx.strokeStyle = cb; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = 13; ctx.beginPath();
    ctx.moveTo(ex - 6, ey + 46); ctx.quadraticCurveTo(ex + ux * 34, ey + uy * 34 - 4, ex, ey);   /* the gooseneck */
    ctx.lineTo(ax, ay); ctx.quadraticCurveTo(PX - 16, PY - 10, PX + 4, PY - 7); ctx.stroke();     /* the handle, down to the heel */
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(PX, PY - 8); ctx.lineTo(nx + 14, PY - 9); ctx.stroke();   /* the claw, under the nail's head */
    ctx.restore();
    F.fist(ctx, hx, HY, -0.42, -0.91, 1.1, ch);
    label(ctx, 'pivot', PX - 2, PY - 22, { side: 'above', gap: 34, color: PAL.muted, size: 19, weight: 400 });

    /* each place a force acts, carried down to the lever below */
    drop(ctx, hx, HY + 26, BY - 2); drop(ctx, nx, PY + 42, BY - 2); drop(ctx, PX, PY + 42, BY - N * KF - 6);

    /* the lever arms, measured along the plank */
    hbracket(ctx, hx, PX, PY + 74, cp, 'lᵢ = ' + fmt(li.v, 2) + ' m', { side: 'below' });
    hbracket(ctx, PX, nx, PY + 74, cp);
    text(ctx, 'lₒ = ' + fmt(lo.v, 3) + ' m', nx + 18, PY + 74, cp, { size: 22, weight: 600, align: 'left' });

    /* the lever as a line, its torques as areas and its forces as arrows */
    const hi = Fi * KF, hn = FN * KF;
    ctx.save(); ctx.fillStyle = alpha(ct, 0.26); ctx.strokeStyle = ct; ctx.lineWidth = 2;
    ctx.fillRect(hx, BY, PX - hx, hi); ctx.strokeRect(hx, BY, PX - hx, hi);
    ctx.fillRect(PX, BY, nx - PX, hn); ctx.strokeRect(PX, BY, nx - PX, hn); ctx.restore();
    line(ctx, hx - 44, BY, nx + 44, BY, cb, 7);
    arrow(ctx, hx, BY, hx, BY + hi, cf, 5);
    arrow(ctx, nx, BY, nx, BY + hn, cf, 5);
    arrow(ctx, PX, BY, PX, BY - N * KF, cf, 5);
    dot(ctx, PX, BY, PAL.ink, false, 8);
    text(ctx, 'Fᵢ = ' + sig3(Fi) + ' N', hx - 16, BY + 24, cf, { size: 22, weight: 600, align: 'right' });
    text(ctx, 'Fₙ = ' + sig3(FN) + ' N', nx + 18, BY + hn / 2, cf, { size: 22, weight: 600, align: 'left' });
    text(ctx, 'N = ' + sig3(N) + ' N', PX - 18, BY - N * KF / 2 - 10, cf, { size: 22, weight: 600, align: 'right', bg: PAL.panel });
    const ty = BY + hi + 38;
    F.rich(ctx, ['lᵢFᵢ = ', [fmt(li.v, 2) + ' m', cp], ' × ', [sig3(Fi) + ' N', cf], ' = ', [sig3(tq) + ' N·m', ct]], PX - 26, ty, { size: 21, align: 'right' });
    F.rich(ctx, ['lₒFₙ = ', [fmt(lo.v, 3) + ' m', cp], ' × ', [sig3(FN) + ' N', cf], ' = ', [sig3(tq) + ' N·m', ct]], PX - 26, ty + 38, { size: 21, align: 'right' });

    hits = [
      { x: hx - 20, y: HY - 40, r: 60, name: 'the hand, pushing down on the handle' },
      { x: nx, y: PY - 6, r: 22, name: 'the nail, pulling down on the claw' },
      { x: (hx + PX) / 2, y: (HY + PY) / 2 - 10, r: 40, name: 'the nail puller' },
      { x: PX, y: BY, r: 16, name: 'the pivot, where the plank pushes up with N' },
      { x: (hx + PX) / 2, y: BY + hi / 2, r: Math.max(16, hi / 2), name: 'torque of the hand, lᵢFᵢ' },
      { x: (PX + nx) / 2, y: BY + hn / 2, r: 40, name: 'torque of the nail, lₒFₙ' },
    ];
    tex(d.readout, `\\text{MA} = \\frac{\\kFo}{\\kFi} = \\frac{${texN(FN)}\\ \\text{N}}{${texN(Fi)}\\ \\text{N}} = \\frac{\\kli}{\\klo} = \\frac{${fmt(li.v, 2)}\\ \\text{m}}{${fmt(lo.v, 3)}\\ \\text{m}} = ${fmt(MA, 1)}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 9.22: the wheelbarrow and the shovel, the two levers whose forces
   are both on one side of the pivot. The barrow opens on Example 9.3
   (7.50 cm, 1.02 m, 45.0 kg). The shovel carries 5.00 kg, which the book
   leaves unstated; its arms open at the ratio the book draws. Each machine
   has its own force scale, since the shovel's forces are a tenth of the
   barrow's, and within a machine every arrow is to that one scale.
===================================================================== */
(function () {
  const d = sim('sim-wheelbarrow', 790);
  const DEF = {
    barrow: { lo: { min: 0.05, max: 0.60, step: 0.005, value: 0.075, unit: 'm', dec: 3 }, li: { min: 0.80, max: 1.30, step: 0.01, value: 1.02, unit: 'm', dec: 2 } },
    shovel: { lo: { min: 0.90, max: 1.30, step: 0.01, value: 1.10, unit: 'm', dec: 2 }, li: { min: 0.40, max: 0.90, step: 0.01, value: 0.60, unit: 'm', dec: 2 } },
  };
  const K = choice(d.controls, { label: 'lever', aria: 'which lever', options: [{ value: 'barrow', label: 'wheelbarrow' }, { value: 'shovel', label: 'shovel' }], value: 'barrow',
    onInput: (v) => { lo.range(DEF[v].lo); li.range(DEF[v].li); } });
  const lo = ctl(d.controls, { label: '\\klo', cls: 'position', ...DEF.barrow.lo, aria: 'lever arm of the load' });
  const li = ctl(d.controls, { label: '\\kli', cls: 'position', ...DEF.barrow.li, aria: 'lever arm of the lifting hand' });
  const SC = 620;                                   /* units per metre, both machines */
  let hits = [];
  F.hover(d.stage, () => hits);

  function barrow(ctx) {
    const PX = 1090, GY = 620, R = 0.17 * SC, AY = GY - R, KF = 0.45;
    const w = 45.0 * G, Fi = w * lo.v / li.v, N = w - Fi, MA = li.v / lo.v;
    const hx = PX - SC * li.v, hy = GY - 0.50 * SC, xo = PX - SC * lo.v;
    const th = Math.atan2(AY - hy, PX - hx), c = Math.cos(th), s = Math.sin(th);
    /* a point of the barrow: u metres back along the frame from the axle, v metres above the frame */
    const P = (u, v) => [PX + SC * (-u * c + v * s), AY + SC * (-u * s - v * c)];
    const cb = F.ref('barrow'), cf = C('force'), cp = C('position');
    const poly = (pts, close) => { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); if (close) ctx.closePath(); };

    topline(ctx, 'The weight of ' + sig3(w) + ' N acts ' + fmt(lo.v, 3) + ' m from the axle and the hands lift ' + fmt(li.v, 2) + ' m from it, so ' + sig3(Fi) + ' N holds the handles up: MA = ' + sig3(MA) + '.');
    line(ctx, 60, GY, 1340, GY, PAL.muted, 3);                                   /* the ground */

    ctx.save(); ctx.strokeStyle = cb; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    /* a point d metres behind the axle and e metres above the ground, and the frame's height there */
    const Q = (dd, e) => [PX - SC * dd, GY - SC * e], fr = (dd) => 0.17 + dd * s / c;
    ctx.lineWidth = 6; poly([Q(0.50, fr(0.50)), Q(0.53, 0.07), Q(0.62, 0.07)]); ctx.stroke();   /* the leg it stands on when set down */
    poly([Q(0.14, fr(0.14)), Q(0.14, 0.37)]); ctx.stroke();
    ctx.lineWidth = 9; poly([P(0, 0), P(li.v / c + 0.09, 0)]); ctx.stroke();       /* the frame, out past the grips */
    ctx.lineWidth = 5; ctx.fillStyle = PAL.soft;                                   /* the tray: level rim, deep at the front, over the wheel */
    poly([Q(0.12, 0.37), Q(0.58, fr(0.58) + 0.03), Q(0.76, 0.66), Q(-0.20, 0.63)], true); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PAL.panel; ctx.lineWidth = 9;                                  /* the wheel and its hub */
    ctx.beginPath(); ctx.arc(PX, AY, R - 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    const cg = Q(lo.v, 0.50);
    drop(ctx, hx, hy + 8, GY + 52); drop(ctx, xo, cg[1] + 8, GY + 112); drop(ctx, PX, GY, GY + 112);
    arrow(ctx, PX, GY, PX, GY - N * KF, cf, 5);                                    /* the ground on the wheel, through the axle */
    dot(ctx, PX, AY, PAL.ink, false, 9);                                           /* the pivot */
    arrow(ctx, xo, cg[1], xo, cg[1] + w * KF, cf, 5);                              /* the weight, from the center of gravity */
    dot(ctx, xo, cg[1], PAL.ink, true, 7);
    arrow(ctx, hx, hy - 8, hx, hy - 8 - Fi * KF, cf, 5);                           /* the lift at the grips */

    label(ctx, 'w = ' + sig3(w) + ' N', xo, cg[1], { side: 'above', gap: 138, color: cf, size: 22 });
    text(ctx, 'CG', xo - 14, cg[1] - 4, PAL.ink, { size: 18, align: 'right', bg: PAL.soft });
    label(ctx, 'Fᵢ = ' + sig3(Fi) + ' N', hx, hy - 8 - Fi * KF / 2, { side: 'left', gap: 24, color: cf, size: 22 });
    text(ctx, 'N = ' + sig3(N) + ' N', PX + R + 16, GY - 40, cf, { size: 22, weight: 600, align: 'left' });
    text(ctx, 'pivot: the axle', PX + R + 16, AY - 30, PAL.muted, { size: 19, align: 'left' });
    hbracket(ctx, hx, PX, GY + 52, cp, 'lᵢ = ' + fmt(li.v, 2) + ' m', { side: 'below' });
    hbracket(ctx, xo, PX, GY + 112, cp, 'lₒ = ' + fmt(lo.v, 3) + ' m', { side: 'below' });

    hits = [
      { x: PX, y: AY, r: 18, name: 'the axle, the pivot' },
      { x: xo, y: cg[1], r: 14, name: 'center of gravity of the barrow and its load' },
      { x: hx, y: hy, r: 22, name: 'the grips, where you lift' },
      { x: PX + 50, y: AY + 40, r: 40, name: 'the wheel' },
    ];
    tex(d.readout, `\\kFi = \\kwgt\\frac{\\klo}{\\kli} = (${texN(w)}\\ \\text{N})\\frac{${fmt(lo.v, 3)}\\ \\text{m}}{${fmt(li.v, 2)}\\ \\text{m}} = ${texN(Fi)}\\ \\text{N}`
      + ` \\\\ \\kN = \\kwgt - \\kFi = ${texN(w)}\\ \\text{N} - ${texN(Fi)}\\ \\text{N} = ${texN(N)}\\ \\text{N}`);
  }

  function shovel(ctx) {
    const PS = 250, SY = 395, KF = 1.5;
    const w = 5.00 * G, Fi = w * lo.v / li.v, Frh = Fi - w, MA = li.v / lo.v;
    const xi = PS + SC * li.v, xo = PS + SC * lo.v;
    const cs = F.ref('shovel'), cl = F.ref('lifter'), cf = C('force'), cp = C('position');

    topline(ctx, 'The front hand lifts ' + fmt(li.v, 2) + ' m from the rear hand and the ' + sig3(w) + ' N load hangs ' + fmt(lo.v, 2) + ' m from it, so the lift is ' + sig3(Fi) + ' N: MA = ' + fmt(MA, 2) + '.');

    ctx.save(); ctx.strokeStyle = cs; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(PS, SY, 22, 0, Math.PI * 2); ctx.stroke();         /* the D-handle */
    ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(PS + 22, SY); ctx.lineTo(xo - 100, SY);          /* the shaft */
    ctx.quadraticCurveTo(xo - 70, SY + 2, xo - 56, SY + 18); ctx.quadraticCurveTo(xo + 30, SY + 30, xo + 128, SY + 6); ctx.stroke();   /* the blade */
    ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3;                        /* the heap it carries */
    ctx.beginPath(); ctx.moveTo(xo - 50, SY + 12); ctx.bezierCurveTo(xo - 40, SY - 70, xo + 50, SY - 80, xo + 118, SY + 1);
    ctx.quadraticCurveTo(xo + 30, SY + 22, xo - 50, SY + 12); ctx.fill(); ctx.stroke(); ctx.restore();
    F.fist(ctx, PS, SY, -0.82, -0.57, 1.25, cl);                                                     /* the rear hand, at the pivot */
    F.fist(ctx, xi, SY, -0.55, -0.84, 1.25, cl);                                                     /* the front hand, lifting */

    const cgy = SY - 22, y0 = SY + 36;
    drop(ctx, PS, y0 + Frh * KF + 4, SY + 310); drop(ctx, xi, SY + 34, SY + 250); drop(ctx, xo, cgy + w * KF + 4, SY + 310);
    arrow(ctx, xi, SY - 6, xi, SY - 6 - Fi * KF, cf, 5);
    arrow(ctx, PS, y0, PS, y0 + Frh * KF, cf, 5);
    arrow(ctx, xo, cgy, xo, cgy + w * KF, cf, 5);
    dot(ctx, xo, cgy, PAL.ink, true, 7);
    text(ctx, 'CG', xo + 14, cgy - 8, PAL.ink, { size: 18, align: 'left', bg: PAL.soft });
    label(ctx, 'Fᵢ = ' + sig3(Fi) + ' N', xi, SY - 6 - Fi * KF * 0.6, { side: 'right', gap: 20, color: cf, size: 22 });
    label(ctx, 'F_{rh} = ' + sig3(Frh) + ' N', PS, y0 + Frh * KF / 2, { side: 'left', gap: 22, color: cf, size: 22 });
    text(ctx, 'w = ' + sig3(w) + ' N', xo + 20, cgy + w * KF + 16, cf, { size: 22, weight: 600, align: 'left' });
    text(ctx, 'pivot: the rear hand', PS + 40, SY + 62, PAL.muted, { size: 19, align: 'left' });
    hbracket(ctx, PS, xi, SY + 250, cp, 'lᵢ = ' + fmt(li.v, 2) + ' m', { side: 'below' });
    hbracket(ctx, PS, xo, SY + 310, cp, 'lₒ = ' + fmt(lo.v, 2) + ' m', { side: 'below' });

    hits = [
      { x: PS - 30, y: SY - 20, r: 50, name: 'the rear hand, the pivot, pressing down' },
      { x: xi - 30, y: SY - 40, r: 50, name: 'the front hand, lifting' },
      { x: xo, y: cgy, r: 14, name: 'center of gravity of the load' },
      { x: xo + 40, y: SY - 30, r: 40, name: 'the load on the blade' },
    ];
    tex(d.readout, `\\kFi = \\kwgt\\frac{\\klo}{\\kli} = (${texN(w)}\\ \\text{N})\\frac{${fmt(lo.v, 2)}\\ \\text{m}}{${fmt(li.v, 2)}\\ \\text{m}} = ${texN(Fi)}\\ \\text{N}`
      + ` \\\\ F_{\\text{rh}} = \\kFi - \\kwgt = ${texN(Fi)}\\ \\text{N} - ${texN(w)}\\ \\text{N} = ${texN(Frh)}\\ \\text{N}`);
  }
  function draw() { const { ctx } = begin(d.c); if (K.value === 'shovel') shovel(ctx); else barrow(ctx); }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: the inclined plane. The same 500 N cart is taken to the same height
   two ways, pushed up the ramp and lifted straight up its end. Below, the
   two paths are laid flat at the scene's own scale and the force stands on
   each, so each work is an area: a long low rectangle for the ramp, a short
   tall one for the lift, and the two areas are equal at every angle.
===================================================================== */
(function () {
  const d = sim('sim-incline', 870);
  const TH = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 15, max: 60, step: 1, value: 20, unit: '°', dec: 0, aria: 'angle of the ramp' });
  const HT = ctl(d.controls, { label: 'h', cls: 'position', min: 0.75, max: 1.5, step: 0.05, value: 1.5, unit: 'm', dec: 2, aria: 'height to be climbed' });
  /* 180 units a metre in the scene and along the graph, 0.3 units a newton in the scene; the
     graph runs to 6 m and 600 N, past the longest ramp (5.80 m) and the cart's 500 N */
  const WT = 500, U = 180, KF = 0.3, X0 = 200, GY = 440, BOX = { l: 130, r: 130 + 6 * U, t: 560, b: 790 };

  /* a cart standing on the point (x, y) of a surface tilted th radians */
  function cart(ctx, x, y, th) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-th); ctx.strokeStyle = F.ref('cart'); ctx.fillStyle = PAL.panel; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.rect(-45, -66, 90, 46); ctx.fill(); ctx.stroke();
    for (const q of [-27, 27]) { ctx.beginPath(); ctx.arc(q, -11, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const th = TH.v * RAD, h = HT.v, s = Math.sin(th), c = Math.cos(th);
    const L = h / s, run = h / Math.tan(th), Fi = WT * s, work = WT * h;
    const tx = X0 + run * U, ty = GY - h * U;
    const cf = C('force'), cp = C('position'), ce = C('energy'), cr = F.ref('ramp');

    topline(ctx, 'At ' + fmt(TH.v, 0) + '° the push is ' + sig3(Fi) + ' N, not the ' + WT + ' N of a straight lift, and the path is ' + fmt(L, 2) + ' m, not ' + fmt(h, 2) + ' m.');

    line(ctx, 60, GY, 1385, GY, PAL.muted, 3);                                  /* the ground */
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.moveTo(X0, GY); ctx.lineTo(tx, ty); ctx.lineTo(tx, GY); ctx.closePath(); ctx.fill(); ctx.restore();
    line(ctx, X0, GY, tx, ty, cr, 5); line(ctx, tx, ty, tx, GY, cr, 5);
    /* the angle: its arc inside the ramp, its value past the arc where the ramp is long enough and before the foot where it is not */
    const ra = Math.min(120, 0.5 * run * U), fits = X0 + (ra + 48) * Math.cos(th / 2) + 30 < tx - 10 && TH.v < 40;
    ctx.save(); ctx.strokeStyle = C('angle'); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X0, GY, ra, -th, 0); ctx.stroke(); ctx.restore();
    if (fits) text(ctx, fmt(TH.v, 0) + '°', X0 + (ra + 48) * Math.cos(th / 2), GY - (ra + 48) * Math.sin(th / 2) + 2, C('angle'), { size: 22, weight: 600, align: 'center' });
    else text(ctx, fmt(TH.v, 0) + '°', X0 - 16, GY - 20, C('angle'), { size: 22, weight: 600, align: 'right' });

    /* both carts half-way up, at one height; the push from the cart's front, the lift from its top */
    const mx = X0 + 0.5 * run * U, my = GY - 0.5 * h * U;
    cart(ctx, mx, my, th);
    const bx = mx - 43 * s, by = my - 43 * c, fx = bx + 45 * c, fy = by - 45 * s;   /* the middle of the cart's body, and of its front */
    arrow(ctx, fx, fy, fx + Fi * KF * c, fy - Fi * KF * s, cf, 5);
    text(ctx, 'Fᵢ = ' + sig3(Fi) + ' N', bx - 40 * s, by - 40 * c, cf, { size: 22, weight: 600, align: 'right' });
    const xl = tx + 120;
    line(ctx, xl, GY, xl, ty, guide(), 2, [4, 8]); line(ctx, tx, ty, xl + 60, ty, guide(), 2, [4, 8]);
    cart(ctx, xl, my, 0);
    arrow(ctx, xl, my - 66, xl, my - 66 - WT * KF, cf, 5);
    const right = xl + 170 < 1390;
    text(ctx, 'w = ' + WT + ' N', xl + (right ? 18 : -18), my - 66 - WT * KF * 0.6, cf, { size: 22, weight: 600, align: right ? 'left' : 'right', bg: PAL.panel });
    F.rich(ctx, ['along the ramp ', [fmt(L, 2) + ' m', cp]], X0 - 30, GY + 32, { size: 20, align: 'left' });
    F.rich(ctx, ['straight up ', [fmt(h, 2) + ' m', cp]], Math.min(Math.max(tx + 20, X0 + 260), 1180), GY + 32, { size: 20, align: 'left' });

    /* work as area: force against distance, the distance axis at the scene's 180 units a metre */
    const ax = F.axes(ctx, BOX, [0, 6], [0, 600], { xl: 'distance moved (m)', xc: cp, yl: 'force (N)', yc: cf, nx: 6, ny: 3 });
    ctx.save(); ctx.fillStyle = alpha(ce, 0.24); ctx.strokeStyle = ce; ctx.lineWidth = 3;
    ctx.fillRect(ax.X(0), ax.Y(Fi), ax.X(L) - ax.X(0), ax.Y(0) - ax.Y(Fi)); ctx.strokeRect(ax.X(0), ax.Y(Fi), ax.X(L) - ax.X(0), ax.Y(0) - ax.Y(Fi));
    ctx.fillRect(ax.X(0), ax.Y(WT), ax.X(h) - ax.X(0), ax.Y(0) - ax.Y(WT)); ctx.setLineDash([10, 8]); ctx.strokeRect(ax.X(0), ax.Y(WT), ax.X(h) - ax.X(0), ax.Y(0) - ax.Y(WT));
    ctx.restore();
    F.legend(ctx, ax, [
      { s: 'up the ramp: ' + sig3(Fi) + ' N × ' + fmt(L, 2) + ' m = ' + sig3(work) + ' J', color: ce, w: 3 },
      { s: 'straight up: ' + WT + ' N × ' + fmt(h, 2) + ' m = ' + sig3(work) + ' J', color: ce, w: 3, dash: [10, 8] },
    ], { corner: 'tr', size: 20 });

    tex(d.readout, `\\text{MA} = \\frac{\\kFo}{\\kFi} = \\frac{\\kwgt}{\\kwgt\\sin\\ktheta} = \\frac{${WT}\\ \\text{N}}{${sig3(Fi)}\\ \\text{N}} = ${fmt(1 / s, 2)}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 9.24: combinations of pulleys. One cord runs through the tackle
   and its tension is the same everywhere, so every leg that ends on the
   movable block pulls up with the same T and n of them hold the load with
   T = w/n. The reader also pulls the rope: the hand goes down d and the
   load comes up d/n, drawn to one length scale. The load is 100 kg.
===================================================================== */
(function () {
  const d = sim('sim-pulleys', 815);
  /* The number of cables is a count of separate arrangements, so it is a choice; 2 is the book's panel (a). */
  const N = choice(d.controls, {
    label: 'n', aria: 'number of cables pulling directly on the load',
    options: [{ value: '1', label: '1 cable' }, { value: '2', label: '2 cables' }, { value: '3', label: '3 cables' }, { value: '4', label: '4 cables' }],
    value: '2',
  });
  const D = ctl(d.controls, { label: '\\text{rope pulled}', cls: 'position', key: 'pull', min: 0, max: 1.2, step: 0.05, value: 1.0, unit: 'm', dec: 2, aria: 'length of rope pulled through' });
  /* 150 units a metre and 0.12 units a newton. The block's axle starts at 560 and the hand at 330;
     at full pull on one cable the load has come up 180 units and still hangs clear of the fixed sheave. */
  const WT = 100 * G, U = 150, KF = 0.12, BEAM = 128, GAP = 120, r = GAP / 2, TOPY = BEAM + 18 + r, AX0 = 560, HAND0 = 330, CX = 640;
  let hits = [];
  F.hover(d.stage, () => hits);

  function sheave(ctx, x, y) {
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.fillStyle = PAL.panel; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, r - 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = PAL.ink; ctx.fill(); ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const n = Number(N.value), T = WT / n, pull = D.v;
    /* The cord's n + 1 straight legs stand a sheave's diameter apart, so each is vertical and
       tangent to the sheave it runs onto; neighbouring legs are joined by a sheave, in the block
       and under the ceiling in turn. Legs 0 to n − 1 end on the block; leg n is the free end and
       always comes down off a fixed sheave. The dead end is tied to the ceiling when n is even and
       to the block when n is odd. A change of count slides the legs and the block to their new
       places and fades the sheaves, which have no counterparts in the other count. */
    const nf = N.mix((v) => Number(v)), from = Number(N.from);
    const counts = from === n ? [n] : [from, n];
    const AXY = AX0 - (pull / nf) * U, HANDY = HAND0 + pull * U;
    const Xk = (k) => CX + (k - (nf - 1) / 2) * GAP;
    const bottomJoin = (c, k) => (k + c) % 2 === 0;
    const half = ((nf - 1) * GAP) / 2 + 26;
    const aOf = (c) => (counts.length === 1 ? 1 : N.a(String(c)));
    const legY = (c, k) => {
      const up = k > 0 ? bottomJoin(c, k - 1) : null, dn = k < c ? bottomJoin(c, k) : null;
      return [up === false || dn === false ? TOPY : BEAM, k === c ? HANDY : AXY];
    };
    const cf = C('force'), cp = C('position'), cb = F.ref('block'), cl = F.ref('load'), rope = PAL.muted;

    const rise = pull / n;
    topline(ctx, n === 1
      ? 'One cable holds the load, so the pulley only turns the pull around: you pull with all ' + sig3(WT) + ' N, and the load rises as far as the rope moves.'
      : n + ' cables hold the load, so each carries ' + sig3(T) + ' N and that is all you pull with. Taking in ' + fmt(pull, 2) + ' m of rope raises the load ' + fmt(rise, 2) + ' m.');

    fixed(ctx, 250, BEAM - 34, 900, 34);                                         /* the ceiling */

    /* where the load and the rope's end started, and how far each has come */
    const boxT = (a) => a + r + 16, BW = 180, BH = 80;
    if (pull > 0.02) {
      line(ctx, CX - BW / 2 - 120, boxT(AX0) + BH, CX - BW / 2 - 40, boxT(AX0) + BH, guide(), 2, [6, 8]);
      line(ctx, Xk(n) - 22, HAND0, Xk(n) + 60, HAND0, guide(), 2, [6, 8]);
      vbracket(ctx, Xk(n) + 40, HAND0, HANDY, cp, 'rope pulled ' + fmt(pull, 2) + ' m', 1);
      vbracket(ctx, CX - BW / 2 - 80, boxT(AXY) + BH, boxT(AX0) + BH, cp, 'load raised ' + fmt(rise, 2) + ' m', -1);
    }

    /* the movable block: a bar through the lower sheaves' axles, the load hung under it */
    line(ctx, CX - half, AXY, CX + half, AXY, cb, 9);
    line(ctx, CX, AXY, CX, boxT(AXY), cb, 6);
    block(ctx, CX, boxT(AXY) + BH / 2, BW, BH, cl);
    text(ctx, '100 kg', CX - 16, boxT(AXY) + 24, C('mass'), { size: 22, weight: 600, align: 'right' });

    /* the straight legs of the cord: a leg both counts have runs between its two lengths */
    const kq = counts.length === 1 ? 1 : N.k;
    for (let k = 0; k <= Math.max(...counts); k++) {
      const both = counts.every((c) => k <= c);
      const [a0, a1] = legY(from, Math.min(k, from)), [b0, b1] = legY(n, Math.min(k, n));
      const y0 = both ? a0 + (b0 - a0) * kq : k <= n ? b0 : a0, y1 = both ? a1 + (b1 - a1) * kq : k <= n ? b1 : a1;
      ctx.save(); ctx.globalAlpha = both ? 1 : aOf(k <= n ? n : from);
      line(ctx, Xk(k), y0, Xk(k), y1, rope, 5); ctx.restore();
    }
    /* the sheaves, the cord over each of them, and the strap that hangs a fixed one from the ceiling */
    for (const c of counts) {
      ctx.save(); ctx.globalAlpha = aOf(c);
      for (let k = 0; k < c; k++) {
        const bot = bottomJoin(c, k), [, dy] = counts.length === 1 ? [0, 0] : N.off(String(c), [0, bot ? 30 : -30]);
        const cx = (Xk(k) + Xk(k + 1)) / 2, cy = (bot ? AXY : TOPY) + dy;
        if (!bot) line(ctx, cx, BEAM, cx, cy, PAL.ink, 7);
        ctx.save(); ctx.strokeStyle = rope; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(cx, cy, r, bot ? 0 : Math.PI, bot ? Math.PI : 2 * Math.PI, false); ctx.stroke(); ctx.restore();
        sheave(ctx, cx, cy);
      }
      ctx.restore();
    }
    /* the dead end, tied to the ceiling or to the block */
    for (const c of counts) {
      const deadTop = c % 2 === 0;
      ctx.save(); ctx.globalAlpha = aOf(c);
      dot(ctx, Xk(0), deadTop ? BEAM : AXY, PAL.ink, true, 8);
      if (c === n) text(ctx, deadTop ? 'tied to the ceiling' : 'tied to the block', Xk(0) - 20, deadTop ? BEAM + 24 : AXY + 30, PAL.muted, { size: 18, align: 'right', bg: PAL.panel });
      ctx.restore();
    }

    /* the forces, to one scale: T up on the block from each leg that ends on it, T down at the hand, w on the load */
    const lt = T * KF;
    for (let k = 0; k < Math.max(...counts); k++) {
      const tied = k === 0 && n % 2 === 1, y0 = AXY - (tied ? 12 : r + 6);
      ctx.save(); ctx.globalAlpha = counts.every((c) => k < c) ? 1 : aOf(k < n ? n : from);
      arrow(ctx, Xk(k), y0, Xk(k), y0 - lt, cf, 6);
      if (k > 0 && k < n) text(ctx, 'T', Xk(k) + 14, y0 - lt / 2, cf, { size: 21, weight: 600, align: 'left', bg: PAL.panel });
      ctx.restore();
    }
    text(ctx, 'T = ' + sig3(T) + ' N', Xk(0) - 18, AXY - r - 6 - lt / 2, cf, { size: 22, weight: 600, align: 'right', bg: PAL.panel });
    dot(ctx, Xk(n), HANDY, rope, true, 9);                                       /* the end you hold */
    dot(ctx, Xk(n), HAND0, rope, false, 7);
    arrow(ctx, Xk(n), HANDY + 12, Xk(n), HANDY + 12 + lt, cf, 6);
    text(ctx, 'you pull with T = ' + sig3(T) + ' N', Xk(n) + 22, Math.max(HANDY + 36, HANDY + 12 + lt / 2), cf, { size: 22, weight: 600, align: 'left' });
    const wy = boxT(AXY) + BH / 2;
    arrow(ctx, CX, wy, CX, wy + WT * KF, cf, 6);
    text(ctx, 'w = ' + sig3(WT) + ' N', CX - 18, wy + WT * KF - 26, cf, { size: 22, weight: 600, align: 'right', bg: PAL.panel });

    hits = [
      { x: CX, y: AXY, r: 30, name: 'the movable block' },
      { x: CX + 60, y: wy, r: 40, name: 'the load, 100 kg' },
      { x: Xk(n), y: HANDY, r: 18, name: 'the end of the rope in your hand' },
      { x: Xk(n), y: HAND0, r: 14, name: 'where the end of the rope started' },
      { x: CX - BW / 2 - 80, y: boxT(AX0) + BH, r: 14, name: 'where the bottom of the load started' },
    ];
    tex(d.readout, `\\kFo \\approx n\\kTf = ${n}(${texN(T)}\\ \\text{N}) = ${texN(WT)}\\ \\text{N}`
      + ` \\\\ \\text{rise of the load} = \\frac{\\text{rope pulled}}{n} = \\frac{${fmt(pull, 2)}\\ \\text{m}}{${n}} = ${fmt(rise, 2)}\\ \\text{m}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

};
