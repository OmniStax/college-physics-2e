/* Figures for section 8.5 Inelastic Collisions in One Dimension. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.5'] = function (root, F) {
const { tex, C, PAL, alpha, REDUCED, ctl, cycle, register, begin, line, arrow, dot, text, topline, strip, axes, spring, choice } = F;
const sim = (id, H) => F.sim(root, id, H);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/* ---------- numbers ---------- */
/* three significant figures as the book prints them (35.0, 0.150, 0.0748), a true minus, and a plain 0 */
function f3(x, d) {
  if (!isFinite(x) || Math.abs(x) < 5e-7) return '0';
  const y = x * (1 + 1e-9);   /* 0.7625 is held just under itself in binary; the book rounds it up */
  if (Math.abs(y) >= 1000) return String(Number(y.toPrecision(d || 3))).replace('-', '−');
  return y.toPrecision(d || 3).replace('-', '−');
}
/* a − b or a + b with the unit on each number, for a readout */
const terms = (a, b, u) => `${f3(a)}\\ \\text{${u}} ${b < 0 ? '-' : '+'} ${f3(Math.abs(b))}\\ \\text{${u}}`;

/* ---------- the scene's pieces ---------- */
/* a block w by h standing on the ground line gy, centred on x, with up to two lines of name inside */
function body(ctx, x, gy, w, h, color, l1, l2) {
  ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = color; ctx.lineWidth = 4;
  ctx.fillRect(x - w / 2, gy - h, w, h); ctx.strokeRect(x - w / 2, gy - h, w, h); ctx.restore();
  names(ctx, x, gy - h / 2, color, l1, l2);
}
function names(ctx, x, y, color, l1, l2) {
  if (l1 && l2) { text(ctx, l1, x, y - 12, color, { size: 20, weight: 600, align: 'center' }); text(ctx, l2, x, y + 13, color, { size: 16, align: 'center' }); }
  else if (l1) text(ctx, l1, x, y, color, { size: 20, weight: 600, align: 'center' });
}
/* a velocity drawn to scale from (x, y): an arrow K units per m/s with its value above it, or a dot
   where the arrow would be too short to see, the value still said; lx moves the value off the arrow's middle */
function velocity(ctx, x, y, v, K, name, H, lx) {
  const L = v * K, c = C('velocity'), s = name + ' = ' + (Math.abs(v) < 5e-7 ? '0' : f3(v) + ' m/s');
  if (Math.abs(L) < 12) { dot(ctx, x, y, c, true, 5); F.label(ctx, s, x, y, { side: 'above', gap: 22, leader: false, color: c, size: 20, H }); return; }
  arrow(ctx, x, y, x + L, y, c, 5);
  F.label(ctx, s, lx === undefined ? x + L / 2 : lx, y, { side: 'above', gap: 22, leader: false, color: c, size: 20, H });
}

/* =====================================================================
   FIGURE 8.7 + 8.8 + 8.9: one law, three outcomes. The book draws a
   before and an after for two equal blocks that stop dead, for a puck
   caught by a goalie, and for two air-track carts a spring throws apart.
   The choice brings each back with the book's numbers and runs it; c
   sets how fast the two part. Under the scene the momenta are laid tip
   to tail, before over after, and both chains end on the same line,
   while the two energy bars do not match.
===================================================================== */
(function () {
  const H = 770;
  const d = sim('sim-collision', H);
  /* Each case has its numbers (8.7 has none in the book: 1.00 kg at 2.00 m/s; 8.8 is Example 8.5;
     8.9 is Example 8.6, whose velocities give c = 7.70/2.50 = 3.08) and its fixed scales: SC units
     of ground per metre, KV units of arrow per m/s, the momentum axis pr and the energy axis khi.
     The scales hold every c the slider reaches: the puck thrown back at c = 1 carries −5.23 kg·m/s,
     and the carts at c = 3.5 leave with 8.0 J. */
  const CASE = {
    blocks: { m1: 1, m2: 1, v1: 2, v2: -2, c: 0, cmax: 1, cx: 700, SC: 110, KV: 70, pr: [-3, 3], npx: 6, khi: 4, floor: 'frictionless surface' },
    goalie: { m1: 0.15, m2: 70, v1: 35, v2: 0, c: 0, cmax: 1, cx: 800, SC: 7.2, KV: 7.2, pr: [-6, 6], npx: 4, khi: 100, floor: 'frictionless ice' },
    carts: { m1: 0.35, m2: 0.5, v1: 2, v2: -0.5, c: 3.08, cmax: 3.5, cx: 700, SC: 36, KV: 32, pr: [-2, 1], npx: 6, khi: 8, floor: 'air track' },
  };
  const which = choice(d.controls, {
    label: '\\text{collision}', value: 'blocks', aria: 'which of the book’s three collisions to run',
    options: [{ value: 'blocks', label: 'two blocks' }, { value: 'goalie', label: 'puck and goalie' }, { value: 'carts', label: 'carts and spring' }],
    onInput: (v) => { const q = CASE[v]; cc.range({ min: 0, max: q.cmax, step: 0.01, value: q.c, unit: '', dec: 2 }); reset(); },
  });
  const cc = ctl(d.controls, { label: 'c', cls: '', min: 0, max: 1, step: 0.01, value: 0, unit: '', dec: 2, specials: [{ at: 0, label: 'they stick' }, { at: 1, label: 'elastic' }], detents: [{ v: 3.08, label: '3.08' }], snap: true, onInput: reset, aria: 'the speed the objects part at divided by the speed they met at' });
  const ro = F.readout(d);
  const TC = 2, T = 4, GY = 380;
  const cy = cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  /* the velocities after the collision follow from conservation of momentum and from c */
  function state(q, c) {
    const M = q.m1 + q.m2, vcm = (q.m1 * q.v1 + q.m2 * q.v2) / M, up = -c * (q.v1 - q.v2);
    const a = vcm + (q.m2 / M) * up, b = vcm - (q.m1 / M) * up;
    return { v1p: a, v2p: b, ptot: q.m1 * q.v1 + q.m2 * q.v2, ke: 0.5 * q.m1 * q.v1 * q.v1 + 0.5 * q.m2 * q.v2 * q.v2, kep: 0.5 * q.m1 * a * a + 0.5 * q.m2 * b * b };
  }
  /* The goalie of Figure 8.8 kneels on the ice bent over his glove, the catching hand down at the
     ice where the puck arrives; joints in the silhouette's own frame, facing +x before the turn. */
  const GS = 2.2, GLOVE = { x: 54, y: -8 };
  const GOALIE = { pose: 'crouch', hip: { x: -8, y: -42 }, shoulder: { x: 24, y: -62 }, head: { x: 37, y: -78 }, feet: [{ x: -46, y: -2 }, { x: -56, y: -2 }], hands: [GLOVE, { x: 12, y: -30 }], kneeSide: -1 };
  const PW = 46, PH = 16;
  /* a hockey puck in side view, a flat disc, its right edge at x on the ice */
  function puck(ctx, x, color) {
    ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x - PW, GY - PH, PW, PH, 5); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  const CART_H = 70, LS = 50, LU = 130;
  let hitsNow = [];
  function draw() {
    const { ctx } = begin(d.c);
    const fig = which.value, q = CASE[fig], c = clamp(cc.v, 0, q.cmax), s = state(q, c);
    const tau = REDUCED ? T : cy.now(), after = tau >= TC, stuck = c < 0.005;
    const c1 = F.ref('object-1'), c2 = F.ref('object-2'), cv = C('velocity'), cp = C('momentum'), ce = C('energy');
    const u1 = after ? s.v1p : q.v1, u2 = after ? s.v2p : q.v2, dt = tau - TC;
    const coil = fig === 'carts', g0 = coil ? LS : 0;
    /* body 1's leading face (or the end of the spring it carries) meets body 2's face at cx at TC */
    const f1 = q.cx - g0 + q.SC * u1 * dt, f2 = q.cx + q.SC * u2 * dt;
    const hits = [];
    strip(ctx, 40, 1360, GY + 13, 26);
    text(ctx, q.floor, 56, GY + 48, PAL.muted, { size: 17 });
    let a1, a2, top1, top2;
    if (fig === 'goalie') {
      const gx = f2 + GLOVE.x * GS, hipx = gx - GOALIE.hip.x * GS;
      a1 = f1 - PW / 2; a2 = hipx; top1 = GY - PH; top2 = GY - 92 * GS;
      /* the incoming puck's arrow passes behind the goalie as it arrives, its value kept back over the puck */
      if (!(after && stuck)) velocity(ctx, a1, top1 - 30, u1, q.KV, after ? 'v₁′' : 'v₁', H, u1 > 0 ? a1 - 60 : undefined);
      F.silhouette(ctx, { x: gx, y: GY, s: GS, face: -1, color: c2, ...GOALIE });
      puck(ctx, f1, c1);
      F.label(ctx, 'm₁ = 0.150 kg', f1 - PW, GY - PH / 2, { side: 'left', gap: 14, leader: false, color: c1, size: 18, H });
      F.label(ctx, 'm₂ = 70.0 kg', gx + 62 * GS, GY - 40 * GS, { side: 'right', gap: 10, leader: false, color: c2, size: 18, H });
      hits.push({ x: a1, y: GY - 8, r: 34, name: 'the puck, m₁' }, { x: hipx, y: GY - 50 * GS, r: 90, name: 'the goalie, m₂' });
    } else if (fig === 'carts') {
      const w1 = 136, w2 = 164, r = CART_H / 6, yb = GY - 2 * r - CART_H / 2;
      a1 = f1 - g0 - w1 / 2; a2 = f2 + w2 / 2; top1 = top2 = GY - 2 * r - CART_H;
      /* the spring rides on cart 1's leading face: compressed until the carts meet, and uncoiling as
         they part wherever it has given them energy (c above 1) */
      const x0 = f1 - g0, len = c > 1.001 && after ? clamp(f2 - x0, LS, LU) : LS;
      spring(ctx, x0, yb, x0 + len, yb, 6, 15, F.ref('spring'), 3);
      F.cart(ctx, a1, yb, w1, CART_H, c1); F.cart(ctx, a2, yb, w2, CART_H, c2);
      names(ctx, a1, yb, c1, 'm₁', '0.350 kg'); names(ctx, a2, yb, c2, 'm₂', '0.500 kg');
      hits.push({ x: a1, y: yb, r: w1 / 2, name: 'cart 1, m₁' }, { x: a2, y: yb, r: w2 / 2, name: 'cart 2, m₂' },
        { x: x0 + len / 2, y: yb, r: Math.max(24, len / 2), name: len > LS + 1 ? 'the spring, uncoiled' : 'the spring, compressed' });
    } else {
      const w = 116;
      a1 = f1 - w / 2; a2 = f2 + w / 2; top1 = top2 = GY - w;
      body(ctx, a1, GY, w, w, c1, 'm', '1.00 kg'); body(ctx, a2, GY, w, w, c2, 'm', '1.00 kg');
      hits.push({ x: a1, y: GY - w / 2, r: w / 2, name: 'block 1' }, { x: a2, y: GY - w / 2, r: w / 2, name: 'block 2' });
    }
    /* the velocities, to the case's one scale. Each arrow starts over its own body; where the two
       bodies are the same height the second arrow rides a row higher, so the two never share a line.
       A pair that has stuck together carries one arrow, v′. */
    if (after && stuck) velocity(ctx, fig === 'goalie' ? a2 : (a1 + a2) / 2, top2 - 30, s.v1p, q.KV, 'v′', H);
    else {
      const y1 = top1 - 30, y2 = top2 - 30 - (fig === 'goalie' ? 0 : 66);
      if (fig !== 'goalie') line(ctx, a2, top2 - 8, a2, y2 + 12, alpha(PAL.ink, 0.35), 2, [4, 8]);
      if (fig !== 'goalie') velocity(ctx, a1, y1, u1, q.KV, after ? 'v₁′' : 'v₁', H);
      velocity(ctx, a2, y2, u2, q.KV, after ? 'v₂′' : 'v₂', H);
    }
    hitsNow = hits;
    /* the momenta, tip to tail on a momentum axis: p₁ from zero, p₂ from where p₁ ends. Before and
       after both end on the dashed line of the total. The row the scene has not reached is faint. */
    const bP = { l: 170, r: 560, t: 480, b: 690 };
    const AP = axes(ctx, bP, q.pr, [0, 1], { xl: 'momentum (kg·m/s)', xc: cp, nx: q.npx, ny: 0 });
    line(ctx, AP.X(0), bP.t, AP.X(0), bP.b, alpha(PAL.ink, 0.5), 2);
    const seg = (xa, xb, y, w) => { if (Math.abs(xb - xa) < 7) dot(ctx, xb, y, cp, true, w + 1); else arrow(ctx, xa, y, xb, y, cp, w); };
    const chain = (y, pa, pb, na, nb) => {
      const x0 = AP.X(0), xa = AP.X(pa), xb = AP.X(pa + pb);
      line(ctx, xa, y + 8, xa, y + 22, alpha(PAL.ink, 0.35), 2, [4, 8]);
      seg(x0, xa, y, 6); seg(xa, xb, y + 30, 3.5);
      text(ctx, na + ' = ' + f3(pa) + ' kg·m/s', bP.r + 16, y, cp, { size: 18, weight: 600 });
      text(ctx, nb + ' = ' + f3(pb) + ' kg·m/s', bP.r + 16, y + 30, cp, { size: 18, weight: 600 });
    };
    const xt = AP.X(s.ptot);
    line(ctx, xt, bP.t - 6, xt, bP.b, cp, 2.5, [10, 10]);
    F.label(ctx, 'p_{tot} = ' + f3(s.ptot) + ' kg·m/s', xt, bP.t - 6, { side: 'above', gap: 16, leader: false, color: cp, size: 18, H });
    const dim = after ? [0.5, 1] : [1, 0.5];
    const rowName = (x, y, s0, on) => text(ctx, s0, x, y, on ? PAL.ink : PAL.muted, { size: 18, weight: on ? 600 : 400, align: 'right' });
    rowName(bP.l - 14, 525, 'before', !after); rowName(bP.l - 14, 635, 'after', after);
    F.faded(ctx, dim[0], [0, 0], () => chain(510, q.m1 * q.v1, q.m2 * q.v2, 'p₁', 'p₂'));
    F.faded(ctx, dim[1], [0, 0], () => chain(620, q.m1 * s.v1p, q.m2 * s.v2p, 'p₁′', 'p₂′'));
    /* the internal kinetic energy as two bars on one axis */
    const bK = { l: 875, r: 1195, t: 480, b: 690 };
    const AK = axes(ctx, bK, [0, q.khi], [0, 1], { xl: 'internal kinetic energy (J)', xc: ce, nx: 4, ny: 0 });
    const bar = (y, v, name) => {
      const x = AK.X(Math.min(v, q.khi));
      ctx.save(); ctx.fillStyle = ce; ctx.fillRect(bK.l, y - 20, Math.max(3, x - bK.l), 40); ctx.restore();
      F.label(ctx, name + ' = ' + f3(v) + ' J', Math.max(x, bK.l + 3), y, { side: 'right', gap: 16, leader: false, color: ce, size: 18, H });
    };
    rowName(bK.l - 14, 525, 'before', !after); rowName(bK.l - 14, 635, 'after', after);
    F.faded(ctx, dim[0], [0, 0], () => bar(525, s.ke, 'KE_{int}'));
    F.faded(ctx, dim[1], [0, 0], () => bar(635, s.kep, 'KE′_{int}'));
    /* the headline says what became of the energy in the state set */
    const two = fig === 'goalie' ? 'The puck and the goalie' : fig === 'carts' ? 'The carts' : 'The blocks';
    const ke = f3(s.ke) + ' J', kep = f3(s.kep) + ' J';
    topline(ctx, c > 1.001 ? 'The spring throws the carts apart faster than they met: the momentum is the same, and the internal kinetic energy rises from ' + ke + ' to ' + kep + '.'
      : c > 0.995 ? two + ' part as fast as they met, an elastic collision: the momentum and the internal kinetic energy are both unchanged.'
        : stuck ? two + ' stick together: the momentum is the same, and the internal kinetic energy falls from ' + ke + ' to ' + kep + '.'
          : two + ' part more slowly than they met: the momentum is the same, and the internal kinetic energy falls from ' + ke + ' to ' + kep + '.');
    ro.set(`\\kponeprime + \\kptwoprime = ${terms(q.m1 * s.v1p, q.m2 * s.v2p, 'kg·m/s')} = ${f3(s.ptot)}\\ \\text{kg·m/s} = \\kptot \\\\ \\kKEintprime - \\kKEint = ${f3(s.kep)}\\ \\text{J} - ${f3(s.ke)}\\ \\text{J} = ${f3(s.kep - s.ke)}\\ \\text{J}`);
  }
  F.hover(d.stage, () => hitsNow);
  register(d.fig, { update: (dt) => cy.step(dt, () => T / 4.6), draw });
})();

/* =====================================================================
   SIM: the recoil velocity and the kinetic energy kept. An object of
   mass m₁ is caught by an object of mass m₂ at rest. The pair moves off
   at v′ = m₁v₁/(m₁ + m₂) and keeps the same fraction, m₁/(m₁ + m₂), of
   the kinetic energy. The velocity arrow and the energy bar shrink
   together, and the curve below follows that fraction across four
   decades of the catcher's mass. Nothing here runs in time, so the
   figure is still.
===================================================================== */
(function () {
  const H = 780;
  const d = sim('sim-recoil', H);
  const m1 = ctl(d.controls, { label: '\\kmone', cls: 'mass', min: 0.05, max: 5, step: 0.05, value: 0.15, unit: '', fmt: (v) => f3(v) + ' kg', aria: 'mass of the object that is caught' });
  const v1 = ctl(d.controls, { label: '\\kvone', cls: 'velocity', min: 1, max: 60, step: 0.5, value: 35, unit: 'm/s', dec: 1 });
  /* the catcher's mass on a logarithmic slider, 0.01 kg to 100 kg, read to three figures */
  const mass2 = (lg) => Number(Math.pow(10, lg).toPrecision(3));
  const m2 = ctl(d.controls, { label: '\\kmtwo', cls: 'mass', min: -2, max: 2, step: 0.001, value: Math.round(Math.log10(70) * 1000) / 1000, unit: '', fmt: (lg) => f3(mass2(lg)) + ' kg',
    specials: [{ at: () => Math.log10(m1.v), label: 'equal masses' }], detents: [{ v: Math.round(Math.log10(70) * 1000) / 1000, label: '70 kg' }], snap: true, aria: 'mass of the catcher' });
  const GY = 310, KV = 5, BW = 300;
  const side = (m) => 34 + 20 * Math.cbrt(m);
  function draw() {
    const { ctx } = begin(d.c);
    const M2 = mass2(m2.v), fr = m1.v / (m1.v + M2), v = fr * v1.v, ke = 0.5 * m1.v * v1.v * v1.v, kep = 0.5 * (m1.v + M2) * v * v;
    const c1 = F.ref('object-1'), c2 = F.ref('object-2'), ce = C('energy'), cm = C('mass');
    const w1 = side(m1.v), w2 = side(M2);
    strip(ctx, 40, 1360, GY + 13, 26);
    line(ctx, 700, 96, 700, GY + 120, PAL.rule, 2, [8, 8]);
    text(ctx, 'before the catch', 60, 98, PAL.muted, { size: 19 });
    text(ctx, 'after the catch', 740, 98, PAL.muted, { size: 19 });
    /* before: the object comes in and the catcher is at rest */
    body(ctx, 130, GY, w1, w1, c1, 'm₁'); body(ctx, 580, GY, w2, w2, c2, 'm₂');
    velocity(ctx, 130, GY - w1 - 30, v1.v, KV, 'v₁', H);
    velocity(ctx, 580, GY - w2 - 30, 0, KV, 'v₂', H);
    /* after: the two move off together, the arrow on the same scale */
    const xa = 800, xb = xa + w1 / 2 + w2 / 2;
    body(ctx, xa, GY, w1, w1, c1, 'm₁'); body(ctx, xb, GY, w2, w2, c2, 'm₂');
    velocity(ctx, xa + w1 / 2, GY - Math.max(w1, w2) - 30, v, KV, 'v′', H);
    /* the kinetic energy under each: the whole bar is what came in, the filled part what is left */
    const bar = (x, f, s) => {
      ctx.save(); ctx.fillStyle = ce; ctx.fillRect(x, GY + 52, Math.max(2, BW * f), 32);
      ctx.strokeStyle = ce; ctx.lineWidth = 2; ctx.strokeRect(x, GY + 52, BW, 32); ctx.restore();
      text(ctx, s, x + BW + 16, GY + 68, ce, { size: 19, weight: 600 });
    };
    bar(60, 1, 'KE_{int} = ' + f3(ke) + ' J');
    bar(740, fr, 'KE′_{int} = ' + f3(kep) + ' J');
    F.rich(ctx, [[f3(ke - kep) + ' J', ce], ' has gone to thermal energy and sound'], 740, GY + 110, { size: 17 });
    /* the fraction kept against the catcher's mass. Fixed axes: the mass over the slider's own four
       decades, 0.01 kg to 100 kg, and the fraction from 0 to 1 on a plain scale, where equal masses
       sit at one half. */
    const g0 = { l: 190, r: 1290, t: 500, b: 690 };
    const g = axes(ctx, g0, [0, 4], [0, 1], { xl: 'mass of the catcher m₂ (kg)', xc: cm, yl: 'fraction kept, m₁/(m₁ + m₂)', nx: 4, ny: 4, fx: (L) => String(Number(Math.pow(10, L - 2).toPrecision(1))) });
    const f = (L) => m1.v / (m1.v + Math.pow(10, L - 2));
    F.plot(ctx, g, f, PAL.ink, { w: 5 });
    /* equal masses: one half */
    const Le = Math.log10(m1.v) + 2, xe = g.X(Le), ye = g.Y(0.5), equal = Math.abs(M2 - m1.v) < 1e-9;
    if (!equal) { dot(ctx, xe, ye, PAL.ink, false, 8); F.label(ctx, 'equal masses, one half', xe - 6, ye + 24, { side: 'left', gap: 8, leader: false, color: PAL.muted, size: 17, H }); }
    const L2 = Math.log10(M2) + 2, px = g.X(L2), py = g.Y(fr);
    line(ctx, px, g0.b, px, py, cm, 2, [4, 8]);
    dot(ctx, px, py, PAL.ink, true, 9);
    /* the value sits where the falling curve is not: up and to the right of the point, under it where
       the curve runs flat along the top, and over the curve's own height at the right-hand edge */
    const said = 'v′/v₁ = KE′_{int}/KE_{int} = ' + f3(fr);
    if (px > g0.r - 330) {
      const yl = Math.min(py - 34, g.Y(f(L2 - 1.25)) - 24);
      if (py - yl > 50) line(ctx, px, yl + 16, px, py - 14, alpha(PAL.ink, 0.5), 1.5, [5, 6]);
      F.label(ctx, said, g0.r, yl, { side: 'left', gap: 0, leader: false, size: 19, H });
    } else if (fr > 0.85) F.label(ctx, said, px, py + 36, { side: 'right', gap: 12, leader: false, size: 19, H });
    else F.label(ctx, said, px, py, { side: 'right', gap: 24, leader: false, size: 19, H });
    const pct = f3(100 * fr) + '%';
    topline(ctx, 'The pair moves off with ' + pct + ' of the incoming velocity and keeps ' + pct + ' of the kinetic energy.');
    tex(d.readout, `\\kvprime = \\frac{\\kmone}{\\kmone + \\kmtwo}\\kvone = \\frac{${f3(m1.v)}\\ \\text{kg}}{${f3(m1.v)}\\ \\text{kg} + ${f3(M2)}\\ \\text{kg}}(${f3(v1.v)}\\ \\text{m/s}) = ${f3(v)}\\ \\text{m/s} \\\\ \\kKEintprime = \\tfrac{1}{2}(\\kmone + \\kmtwo){\\kvprime}^{2} = \\tfrac{1}{2}(${String(Number((m1.v + M2).toPrecision(4)))}\\ \\text{kg})(${f3(v)}\\ \\text{m/s})^{2} = ${f3(kep)}\\ \\text{J}`);
  }
  register(d.fig, { update: () => {}, draw });
})();
};
