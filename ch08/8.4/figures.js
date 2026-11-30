/* Figures for section 8.4 Elastic Collisions in One Dimension. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['8.4'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, strip, axes, curve, block, pinned } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- what an elastic collision of two objects along a line comes to ---------- */
const after = (m1, m2, v1, v2) => ({
  v1p: ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2),
  v2p: ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2),
});
/* a number for the drawing, with the minus sign the book sets */
const num = (x, d) => fmt(x, d).replace('-', '−');
/* a line of words with the section's symbols set as TeX in their own colours */
const sym = (ctx, s, x, y, color, o = {}) => text(ctx, s, x, y, color, { size: o.size ?? 20, weight: o.weight ?? 600, align: o.align ?? 'left', bg: o.bg, tex: true });
/* a number with its unit, for a readout */
const U = (x, d, u) => `${fmt(x, d)}\\ \\text{${u}}`;
const PU = '\\ \\text{kg}\\cdot\\text{m/s}';
/* a velocity as its label reads: nothing after the zero */
const vlab = (s, v) => '$' + s + '$ = ' + (Math.abs(v) < 0.005 ? '0' : num(v, 2) + ' m/s');

/* A velocity arrow on its own row above a block, joined to the block by a drop line.
   k is the scale in units per m/s. The label stands at the arrow's outer end (out = −1 for
   the left-hand block, 1 for the right-hand one), so it never crosses the other block's
   arrow; where that end runs to the edge [lo, hi] of the scene it moves to the inner end. */
function velocity(ctx, x, top, y, v, k, s, out, lo, hi) {
  const c = C('velocity'), lab = vlab(s, v), zero = Math.abs(v) < 0.005, room = 190;
  line(ctx, x, y + 8, x, top - 4, alpha(PAL.ink, 0.35), 2, [4, 8]);
  const hx = x + v * k, l = Math.min(x, hx) - (zero ? 8 : 0), r = Math.max(x, hx) + (zero ? 8 : 0);
  if (zero) dot(ctx, x, y, c, false, 7); else arrow(ctx, x, y, hx, y, c, 5);
  const side = (out < 0 ? l - 12 - room >= lo : r + 12 + room <= hi) ? out : -out;
  sym(ctx, lab, side < 0 ? l - 12 : r + 12, y, c, { align: side < 0 ? 'right' : 'left' });
}

/* =====================================================================
   FIGURE 8.6: two objects collide elastically along a line. The blocks slide
   together, touch and separate at the velocities the two conservation
   equations give. Under the surface each object's momentum and kinetic energy
   is drawn before and after: the shares change at the impact, the sums do not.
===================================================================== */
(function () {
  const d = sim('sim-elastic-collision', 720);
  const m1 = ctl(d.controls, { label: '\\kmone', cls: 'mass', min: 0.1, max: 5, step: 0.05, value: 0.5, unit: 'kg', dec: 2, onInput: reset, aria: 'mass of the first object',
    specials: [{ at: () => m2.v, label: 'equal masses' }] });
  const m2 = ctl(d.controls, { label: '\\kmtwo', cls: 'mass', min: 0.1, max: 5, step: 0.05, value: 3.5, unit: 'kg', dec: 2, onInput: reset, aria: 'mass of the second object',
    specials: [{ at: () => m1.v, label: 'equal masses' }] });
  const v1 = ctl(d.controls, { label: '\\kvone', cls: 'velocity', min: 1, max: 6, step: 0.25, value: 4, unit: 'm/s', dec: 2, onInput: reset, aria: 'velocity of the first object before the collision' });
  const v2 = ctl(d.controls, { label: '\\kvtwo', cls: 'velocity', min: -4, max: 0.5, step: 0.25, value: 0, unit: 'm/s', dec: 2, onInput: reset, aria: 'velocity of the second object before the collision' });
  m1.refresh();

  /* SC: stage units a block covers per second for each m/s; the blocks touch at t = TC.
     KV: 22 units of arrow per m/s, which holds the fastest outcome the sliders reach
     (15.6 m/s) inside the stage with the 280 units a block travels after the impact. */
  const SC = 60, TC = 1.0, GY = 272, KV = 22, RUN = 280;
  const side = (m) => 64 + 38 * Math.sqrt(m);
  const state = () => {
    const a = after(m1.v, m2.v, v1.v, v2.v);
    const fast = Math.max(Math.abs(a.v1p), Math.abs(a.v2p), 0.5);
    return { v1p: a.v1p, v2p: a.v2p, T: TC + Math.min(1.4, RUN / (SC * fast)) };
  };
  const cy = cycle(() => state().T, 1.2);
  function reset() { cy.reset(); }

  const ROWS = [492, 618], TOP = 438, BOT = 668;
  const PB = { l: 170, r: 640 }, EB = { l: 850, r: 1320 };

  /* one row of the momentum panel: object 1's arrow from zero, object 2's from its head */
  function momenta(ctx, X, y, a, b, la, lb) {
    const c = C('momentum');
    const seg = (va, vb, yy, lab, up) => {
      const xa = X(va), xb = X(vb), zero = Math.abs(vb - va) < 0.005;
      if (zero) dot(ctx, xa, yy, c, false, 6); else arrow(ctx, xa, yy, xb, yy, c, 5);
      const mid = Math.min(Math.max((xa + xb) / 2, PB.l + 70), PB.r - 70);
      sym(ctx, '$' + lab + '$ = ' + (zero ? '0' : num(vb - va, 2)), mid, yy + (up ? -24 : 24), c, { align: 'center', size: 19, bg: PAL.panel });
    };
    seg(0, a, y - 13, la, true);
    seg(a, a + b, y + 13, lb, false);
  }
  /* one row of the energy panel: the two kinetic energies end to end, the whole always one width */
  function energies(ctx, y, a, b, la, lb) {
    const c = C('energy'), W = EB.r - EB.l, w1 = W * a / (a + b);
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 3;
    ctx.fillStyle = alpha(c, 0.5); ctx.fillRect(EB.l, y - 20, w1, 40);
    ctx.fillStyle = alpha(c, 0.14); ctx.fillRect(EB.l + w1, y - 20, W - w1, 40);
    ctx.strokeRect(EB.l, y - 20, W, 40); ctx.restore();
    if (w1 > 1.5 && W - w1 > 1.5) line(ctx, EB.l + w1, y - 20, EB.l + w1, y + 20, c, 3);
    const J = (x) => (x < 0.005 ? '0 J' : num(x, 2) + ' J');
    text(ctx, la + ' = ' + J(a), EB.l, y - 38, c, { size: 19, weight: 600 });
    text(ctx, lb + ' = ' + J(b), EB.r - 12, y + 38, c, { size: 19, weight: 600, align: 'right' });
  }

  function draw() {
    const { ctx } = begin(d.c);
    const s = state(), t = cy.now(), hit = t >= TC;
    const M1 = m1.v, M2 = m2.v, V1 = v1.v, V2 = v2.v;
    const s1 = side(M1), s2 = side(M2);
    const u1 = hit ? s.v1p : V1, u2 = hit ? s.v2p : V2;
    const x1 = 700 - s1 / 2 + SC * u1 * (t - TC), x2 = 700 + s2 / 2 + SC * u2 * (t - TC);
    const p1 = M1 * V1, p2 = M2 * V2, p1p = M1 * s.v1p, p2p = M2 * s.v2p, ptot = p1 + p2;
    const k1 = 0.5 * M1 * V1 * V1, k2 = 0.5 * M2 * V2 * V2, k1p = 0.5 * M1 * s.v1p * s.v1p, k2p = 0.5 * M2 * s.v2p * s.v2p;

    /* the frictionless surface, and the two blocks on it */
    strip(ctx, 60, 1340, GY + 20, 40);
    line(ctx, 60, GY, 1340, GY, PAL.muted, 3);
    sym(ctx, 'frictionless surface, so $\\kFnet$ = 0', 1336, GY + 60, PAL.muted, { size: 18, weight: 400, align: 'right' });
    const c1 = F.ref('object-1'), c2 = F.ref('object-2');
    block(ctx, x1, GY - s1 / 2 - 2, s1, s1, c1);
    block(ctx, x2, GY - s2 / 2 - 2, s2, s2, c2);
    sym(ctx, '$\\kmone$', x1, GY - s1 / 2 - 2, C('mass'), { align: 'center', size: 22 });
    sym(ctx, '$\\kmtwo$', x2, GY - s2 / 2 - 2, C('mass'), { align: 'center', size: 22 });
    /* one row per arrow, both clear of the taller block, so two arrows never lie on one line */
    const row2 = GY - Math.max(s1, s2) - 28, row1 = row2 - 34;
    velocity(ctx, x1, GY - s1 - 2, row1, u1, KV, hit ? '\\kvoneprime' : '\\kvone', -1, 30, 1370);
    velocity(ctx, x2, GY - s2 - 2, row2, u2, KV, hit ? '\\kvtwoprime' : '\\kvtwo', 1, 30, 1370);

    /* the after rows stand faint until the blocks touch */
    const aft = hit ? Math.min(1, 0.3 + 0.7 * (t - TC) / 0.25) : 0.3;
    ['before', 'after'].forEach((w, i) => F.faded(ctx, i ? aft : 1, [0, 0], () => {
      text(ctx, w, PB.l - 18, ROWS[i], PAL.muted, { size: 19, align: 'right' });
      text(ctx, w, EB.l - 18, ROWS[i], PAL.muted, { size: 19, align: 'right' });
    }));

    /* momentum: fitted to this collision, no ticks; zero and the total are the two marks */
    const cp = C('momentum');
    const lo = Math.min(0, p1, ptot, p1p), hi = Math.max(0, p1, ptot, p1p);
    const X = (v) => PB.l + 30 + ((v - lo) / (hi - lo)) * (PB.r - PB.l - 60);
    sym(ctx, 'total momentum $\\kptot$ = ' + num(ptot, 2) + ' kg·m/s', PB.l - 90, 392, cp);
    line(ctx, X(0), TOP, X(0), BOT, PAL.muted, 2);
    text(ctx, '0', X(0), BOT + 22, PAL.muted, { size: 17, align: 'center' });
    line(ctx, X(ptot), TOP, X(ptot), BOT, cp, 3, [10, 10]);
    sym(ctx, '$\\kptot$', X(ptot), TOP - 16, cp, { align: 'center', size: 19 });
    momenta(ctx, X, ROWS[0], p1, p2, '\\kpone', '\\kptwo');
    F.faded(ctx, aft, [0, 0], () => momenta(ctx, X, ROWS[1], p1p, p2p, '\\kponeprime', '\\kptwoprime'));

    /* internal kinetic energy: the same whole, split between the two objects */
    const ce = C('energy');
    sym(ctx, 'internal kinetic energy $\\kKEint$ = ' + num(k1 + k2, 2) + ' J', EB.l - 90, 392, ce);
    energies(ctx, ROWS[0], k1, k2, 'KE₁', 'KE₂');
    F.faded(ctx, aft, [0, 0], () => energies(ctx, ROWS[1], k1p, k2p, 'KE′₁', 'KE′₂'));
    line(ctx, EB.r, TOP, EB.r, BOT, ce, 3, [10, 10]);
    sym(ctx, '$\\kKEint$', EB.r, TOP - 16, ce, { align: 'center', size: 19 });

    const P = hit ? ['\\kvoneprime', '\\kvtwoprime'] : ['\\kvone', '\\kvtwo'];
    tex(d.readout,
      `\\kmone${P[0]} + \\kmtwo${P[1]} = (${U(M1, 2, 'kg')})(${U(u1, 2, 'm/s')}) + (${U(M2, 2, 'kg')})(${U(u2, 2, 'm/s')}) = ${fmt(ptot, 2)}${PU} \\\\ `
      + `\\tfrac{1}{2}\\kmone{${P[0]}}^2 + \\tfrac{1}{2}\\kmtwo{${P[1]}}^2 = ${U(hit ? k1p : k1, 2, 'J')} + ${U(hit ? k2p : k2, 2, 'J')} = ${U(k1 + k2, 2, 'J')}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => state().T / 5), draw });
})();

/* =====================================================================
   SIM: the two conservation equations drawn in the plane of the final
   velocities. Momentum is a straight line and internal kinetic energy an
   ellipse, and they cross exactly twice: at the state before the collision,
   which the worked example discards, and at the collision itself. Beside the
   plane the two blocks are drawn as each crossing has them. No time in the
   idea, so a still picture with no transport.
===================================================================== */
(function () {
  const d = sim('sim-two-solutions', 700);
  const m1 = ctl(d.controls, { label: '\\kmone', cls: 'mass', min: 0.5, max: 5, step: 0.05, value: 0.5, unit: 'kg', dec: 2, aria: 'mass of the first object',
    specials: [{ at: () => m2.v, label: 'equal masses' }] });
  const m2 = ctl(d.controls, { label: '\\kmtwo', cls: 'mass', min: 0.5, max: 5, step: 0.05, value: 3.5, unit: 'kg', dec: 2, aria: 'mass of the second object',
    specials: [{ at: () => m1.v, label: 'equal masses' }] });
  const v1 = ctl(d.controls, { label: '\\kvone', cls: 'velocity', min: 1, max: 5, step: 0.25, value: 4, unit: 'm/s', dec: 2, aria: 'velocity of the first object before the collision' });
  m1.refresh();

  const side = (m) => 50 + 30 * Math.sqrt(m), KV = 14;   /* 14 units of arrow per m/s in both scenes */
  /* the two blocks as one crossing has them: apart and closing, or just after they touched */
  function scene(ctx, top, gy, hollow, title, sub, M1, M2, u1, u2) {
    dot(ctx, 792, top, C('velocity'), !hollow, hollow ? 11 : 9);
    text(ctx, title, 816, top, PAL.ink, { size: 21, weight: 600 });
    sym(ctx, sub, 780, top + 34, PAL.muted, { size: 18, weight: 400 });
    line(ctx, 780, gy, 1340, gy, PAL.muted, 3);
    const s1 = side(M1), s2 = side(M2);
    const x1 = hollow ? 900 : 986 - s1 / 2, x2 = hollow ? 1170 : 994 + s2 / 2;
    block(ctx, x1, gy - s1 / 2 - 2, s1, s1, F.ref('object-1'));
    block(ctx, x2, gy - s2 / 2 - 2, s2, s2, F.ref('object-2'));
    sym(ctx, '$\\kmone$', x1, gy - s1 / 2 - 2, C('mass'), { align: 'center' });
    sym(ctx, '$\\kmtwo$', x2, gy - s2 / 2 - 2, C('mass'), { align: 'center' });
    const row2 = gy - Math.max(s1, s2) - 26, row1 = row2 - 32;
    velocity(ctx, x1, gy - s1 - 2, row1, u1, KV, '\\kvoneprime', -1, 680, 1390);
    velocity(ctx, x2, gy - s2 - 2, row2, u2, KV, '\\kvtwoprime', 1, 680, 1390);
  }

  function draw() {
    const { ctx } = begin(d.c);
    const M1 = m1.v, M2 = m2.v, V = v1.v, k = M1 / M2;
    const v1p = ((M1 - M2) / (M1 + M2)) * V, v2p = ((2 * M1) / (M1 + M2)) * V;
    /* a square frame at one scale, 45 units per m/s both ways. v′₁ lies within ±5 m/s and
       v′₂ reaches 9.09 m/s at most (m₁ = 5 kg, m₂ = 0.5 kg, v₁ = 5 m/s), so −6 to 6 and −2 to 10
       hold every outcome; the ellipse is clipped where it leaves the frame. Neither range moves. */
    const box = { l: 100, r: 640, t: 92, b: 632 };
    const ax = axes(ctx, box, [-6, 6], [-2, 10], {
      nx: 6, ny: 6, fx: (v) => num(v, 0), fy: (v) => num(v, 0),
    });
    const { X, Y } = ax;
    sym(ctx, '$\\kvoneprime$ (m/s)', box.r, box.b + 58, C('velocity'), { align: 'right' });
    sym(ctx, '$\\kvtwoprime$ (m/s)', box.l, box.t - 24, C('velocity'));
    F.legend(ctx, { l: 60, r: 700, t: 6, b: 50 }, [
      { s: 'momentum conserved', color: C('momentum'), w: 5 },
      { s: 'internal kinetic energy conserved', color: C('energy'), w: 5 },
    ], { corner: 'top', row: true, panel: false, size: 18 });

    /* internal kinetic energy: an ellipse through both states; momentum: a straight line */
    const up = (x) => Math.sqrt(Math.max(0, k * (V * V - x * x)));
    ctx.save(); ctx.beginPath(); ctx.rect(box.l, box.t, box.r - box.l, box.b - box.t); ctx.clip();
    curve(ctx, up, -V, V, X, Y, C('energy'), 5, 240);
    curve(ctx, (x) => -up(x), -V, V, X, Y, C('energy'), 5, 240);
    curve(ctx, (x) => k * (V - x), -6, 6, X, Y, C('momentum'), 5, 2);
    ctx.restore();

    /* the collision read off both axes, then the two crossings */
    const guide = alpha(PAL.ink, 0.4);
    line(ctx, X(v1p), Y(v2p), X(v1p), Y(0), guide, 2, [4, 8]);
    line(ctx, X(v1p), Y(v2p), X(0), Y(v2p), guide, 2, [4, 8]);
    dot(ctx, X(V), Y(0), PAL.panel, true, 11);
    dot(ctx, X(V), Y(0), C('velocity'), false, 11);
    pinned(ctx, box, X, Y, v1p, v2p, C('velocity'));

    const same = Math.abs(M1 - M2) < 1e-9;
    scene(ctx, 70, 330, true, 'The initial condition, discarded', 'Both equations hold, but nothing has collided yet.', M1, M2, V, 0);
    scene(ctx, 410, 664, false, 'After the collision',
      same ? 'Object 1 stops and object 2 leaves at $\\kvone$.' : v1p < 0 ? 'Object 1 bounces back.' : 'Both objects move forward.', M1, M2, v1p, v2p);

    const k1 = 0.5 * M1 * v1p * v1p, k2 = 0.5 * M2 * v2p * v2p;
    tex(d.readout,
      `\\kvtwoprime = \\frac{\\kmone}{\\kmtwo}(\\kvone - \\kvoneprime) = \\frac{${U(M1, 2, 'kg')}}{${U(M2, 2, 'kg')}}(${fmt(V, 2)} - ${v1p < 0 ? '(' + fmt(v1p, 2) + ')' : fmt(v1p, 2)})\\ \\text{m/s} = ${U(v2p, 2, 'm/s')} \\\\ `
      + `\\tfrac{1}{2}\\kmone{\\kvoneprime}^2 + \\tfrac{1}{2}\\kmtwo{\\kvtwoprime}^2 = ${U(k1, 2, 'J')} + ${U(k2, 2, 'J')} = ${U(k1 + k2, 2, 'J')} = \\tfrac{1}{2}\\kmone{\\kvone}^2`);
  }
  register(d.fig, { update: () => {}, draw });
})();

};
