/* Figures for section 7.5 Nonconservative Forces. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.5'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, rich, headline, hbracket, vbracket, strip, axes, plot, legend, spring } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- helpers shared by the figures ---------- */
const G = 9.80, TAU = 2 * Math.PI, RAD = Math.PI / 180;
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const num = (x, d) => commas(fmt(x, d)).replace('-', '−');
const numT = (x, d) => commas(fmt(x, d)).replace(/,/g, '{,}');
const signed = (x, d) => (+fmt(x, d) > 0 ? '+' : '') + num(x, d);
const fillRect = (ctx, x, y, w, h, color) => { ctx.save(); ctx.fillStyle = color; ctx.fillRect(x, y, w, h); ctx.restore(); };

/* a happy face of radius R centred on (cx, cy), filled so that what the eraser takes is seen to be gone */
function happyFace(ctx, cx, cy, R) {
  ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(cx - R * 0.36, cy - R * 0.28, R * 0.11, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + R * 0.36, cy - R * 0.28, R * 0.11, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy + R * 0.06, R * 0.58, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke(); ctx.restore();
}
/* a rock of about radius r, centred on (x, y) */
function rock(ctx, x, y, r, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x - r, y + 0.1 * r); ctx.lineTo(x - 0.6 * r, y - 0.85 * r); ctx.lineTo(x + 0.35 * r, y - r);
  ctx.lineTo(x + r, y - 0.15 * r); ctx.lineTo(x + 0.65 * r, y + 0.85 * r); ctx.lineTo(x - 0.45 * r, y + r);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
/* the baseball player sliding head first, as the book draws him: face down, arms out ahead, shins lifted.
   His hip is over the point (x, y) of the ground, which rises to the right at the angle a. */
function slidingPlayer(ctx, x, y, a, color, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-a); ctx.translate(-72 * s, -15 * s); ctx.rotate(Math.PI / 2);
  F.silhouette(ctx, { x: 0, y: 0, s, color, hip: { x: 0, y: -72 }, shoulder: { x: -3, y: -118 }, head: { x: -14, y: -140 },
    feet: [{ x: -34, y: -10 }, { x: -26, y: -2 }], hands: [{ x: 6, y: -178 }, { x: 10, y: -170 }], kneeSide: 1, elbowSide: -1 });
  ctx.restore();
}

/* =====================================================================
   FIGURE 7.13: the happy face erased along two paths between the same
   two points. The work done against friction is the friction force
   times the length of the path, so the path that wanders rubs out more
   of the face and costs more work. Nothing here has a time in it, so
   the figure is still (rule 14).
===================================================================== */
(function () {
  const d = sim('sim-erasure', 650);
  const ff = ctl(d.controls, { label: '\\kff', cls: 'force', min: 2, max: 12, step: 0.5, value: 8, unit: 'N', dec: 1, aria: 'force of friction on the eraser' });
  const bow = ctl(d.controls, { label: '\\text{detour}', cls: 'position', key: 'detour', min: 0, max: 12, step: 0.5, value: 8, unit: 'cm', dec: 1, specials: [{ at: 0, label: 'same path' }], aria: 'how far the eraser wanders from the straight line' });
  const CY = 270, R = 118, DX = 190, DY = 110, DIRECT = 0.40;         /* the straight path is 0.40 m of board */
  const CHORD = Math.hypot(2 * DX, 2 * DY), PPM = CHORD / DIRECT;     /* logical units to the meter */
  /* the eraser's path across one face: the straight line, or one that swings to each side of it in turn */
  function route(cx, amp) {
    const A = { x: cx - DX, y: CY + DY }, B = { x: cx + DX, y: CY - DY };
    const ux = (B.x - A.x) / CHORD, uy = (B.y - A.y) / CHORD, pts = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120, w = amp * Math.sin(1.5 * TAU * t);
      pts.push({ x: A.x + (B.x - A.x) * t - uy * w, y: A.y + (B.y - A.y) * t + ux * w });
    }
    let L = 0;
    for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    return { A, B, pts, m: L / PPM };
  }
  const WMAX = 10;                                                    /* 12 N along the longest path the slider allows, 0.80 m, is 9.6 J, so the bars run 0 to 10 J */
  const trace = (ctx, r) => { ctx.beginPath(); r.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); };
  function panel(ctx, cx, r, name) {
    happyFace(ctx, cx, CY, R);
    /* the rubbed strip: its edge, then everything inside it taken off the board */
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = PAL.muted; ctx.lineWidth = 50; trace(ctx, r); ctx.stroke();
    ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = 'rgba(0,0,0,1)'; ctx.lineWidth = 45; trace(ctx, r); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = C('position'); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); trace(ctx, r); ctx.stroke(); ctx.restore();
    dot(ctx, r.A.x, r.A.y, C('position'), false, 10);
    dot(ctx, r.B.x, r.B.y, C('position'), true, 10);
    text(ctx, 'A', r.A.x - 40, r.A.y + 8, C('position'), { size: 24, weight: 600, align: 'right' });
    text(ctx, 'B', r.B.x + 40, r.B.y - 8, C('position'), { size: 24, weight: 600 });
    text(ctx, name, cx - DX - 60, 112, PAL.ink, { size: 22, weight: 600 });
  }
  function draw() {
    const { ctx } = begin(d.c);
    const ra = route(370, 0), rb = route(1010, (bow.v / 100) * PPM);
    const Wa = ff.v * ra.m, Wb = ff.v * rb.m, ratio = rb.m / ra.m;
    panel(ctx, 370, ra, '(a) straight');
    panel(ctx, 1010, rb, '(b) wandering');
    /* the two amounts of work on one fixed scale */
    const Z = 330, X = (j) => Z + (j / WMAX) * 900;
    [[ra, Wa, '(a) ', 488], [rb, Wb, '(b) ', 546]].forEach(([r, W, n, y]) => {
      rich(ctx, [n, [fmt(r.m * 100, 0) + ' cm', C('position')], ' of path'], Z - 18, y + 15, { size: 20, align: 'right' });
      fillRect(ctx, Z, y, X(W) - Z, 30, alpha(C('energy'), 0.7));
      text(ctx, fmt(W, 2) + ' J', X(W) + 12, y + 15, C('energy'), { size: 20, weight: 600 });
    });
    line(ctx, Z, 478, Z, 590, PAL.muted, 2); line(ctx, Z, 590, X(WMAX), 590, PAL.muted, 2);
    for (let j = 0; j <= WMAX; j += 2) { line(ctx, X(j), 590, X(j), 598, PAL.muted, 2); text(ctx, String(j), X(j), 614, PAL.muted, { size: 17, align: 'center' }); }
    text(ctx, 'work done against friction (J)', X(WMAX), 636, C('energy'), { size: 17, weight: 600, align: 'right' });
    headline(ctx, bow.v === 0
      ? 'Along the same path the two erasers do the same work.'
      : 'Both erasers go from A to B, but the wandering one rubs ' + fmt(ratio, 1) + ' times as far and does ' + fmt(ratio, 1) + ' times the work.');
    const one = (n, r, W) => `\\text{(${n})}\\ \\ \\kWfr = \\kff\\kd = (${fmt(ff.v, 1)}\\ \\text{N})(${fmt(r.m, 3)}\\ \\text{m}) = ${fmt(W, 2)}\\ \\text{J}`;
    tex(d.readout, one('a', ra, Wa) + ' \\\\ ' + one('b', rb, Wb));
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 7.14: the same rock dropped from the same height onto a spring
   and onto the ground. The force in the spring is conservative and hands
   the energy back, so the rock returns to the height it fell from; the
   ground exerts nonconservative forces, and the mechanical energy is gone
   once the rock has landed. Heights are measured from the ground in both
   systems, so each account is exact at every instant.
===================================================================== */
(function () {
  const d = sim('sim-spring-ground', 700);
  const h = ctl(d.controls, { label: '\\kh', cls: 'position', min: 1.5, max: 3, step: 0.1, value: 2, unit: 'm', dec: 2, onInput: reset, aria: 'height of the rock above the ground' });
  const k = ctl(d.controls, { label: '\\kk', cls: 'stiffness', min: 400, max: 3000, step: 50, value: 900, unit: 'N/m', dec: 0, onInput: reset, aria: 'force constant of the spring' });
  const M = 2.0, L0 = 0.8, SC = 120, GROUND = 600, RR = 30;          /* a 2.00-kg rock, a spring 0.80 m long, 120 units to the meter */
  const AX = 270, BX = 950, BARS = [500, 1180], BW = 70, EMAX = 60, CAP = 400;   /* the bars run 0 to 60 J: 2.00 kg at 3.00 m is 58.8 J */
  const tA = () => Math.sqrt((2 * (h.v - L0)) / G), v0 = () => Math.sqrt(2 * G * (h.v - L0));
  const om = () => Math.sqrt(k.v / M), x0 = () => (M * G) / k.v;
  /* on the spring the rock moves about the point where the spring's force balances its weight */
  const tC = () => (2 / om()) * (Math.PI - Math.atan(v0() / (om() * x0())));
  const tB = () => Math.sqrt((2 * h.v) / G);
  const period = () => 2 * tA() + tC();
  const cy = cycle(period, 1.4);
  function reset() { cy.reset(); }
  function bar(ctx, x, segs) {
    const sc = CAP / EMAX; let y = GROUND;
    segs.forEach(([J, shade, name, col]) => {
      const hh = J * sc; if (hh <= 0.5) return;
      fillRect(ctx, x, y - hh, BW, hh, shade);
      if (hh > 26) name.split('\n').forEach((s, i, a) => text(ctx, s, x + BW + 12, y - hh / 2 + (i - (a.length - 1) / 2) * 22, col, { size: 18, weight: 600 }));
      y -= hh;
    });
    ctx.save(); ctx.strokeStyle = C('energy'); ctx.lineWidth = 2; ctx.strokeRect(x, GROUND - CAP, BW, CAP); ctx.restore();
    for (let j = 0; j <= EMAX; j += 20) { line(ctx, x - 8, GROUND - j * sc, x, GROUND - j * sc, C('energy'), 2); text(ctx, j + (j === EMAX ? ' J' : ''), x - 14, GROUND - j * sc, C('energy'), { size: 16, align: 'right' }); }
  }
  function draw() {
    const { ctx } = begin(d.c);
    const ta = tA(), tc = tC(), tb = tB(), t = cy.now(), E = M * G * h.v, w = om(), xe = x0(), vv = v0();
    /* (a): the height of the rock above the ground and the compression of the spring */
    let ya, comp = 0;
    if (t <= ta) ya = h.v - 0.5 * G * t * t;
    else if (t <= ta + tc) { const u = t - ta; comp = Math.max(0, xe * (1 - Math.cos(w * u)) + (vv / w) * Math.sin(w * u)); ya = L0 - comp; }
    else { const u = Math.min(t - ta - tc, ta); ya = L0 + vv * u - 0.5 * G * u * u; }
    const PEa = M * G * ya, PEs = 0.5 * k.v * comp * comp, KEa = Math.max(0, E - PEa - PEs);
    /* (b): the same fall, all the way to the ground */
    const landed = t >= tb, yb = landed ? 0 : h.v - 0.5 * G * t * t, PEb = M * G * yb, KEb = landed ? 0 : E - PEb, lost = landed ? E : 0;
    const yTop = GROUND - h.v * SC;
    strip(ctx, 90, 430, GROUND + 16, 30); strip(ctx, 770, 1110, GROUND + 16, 30);
    line(ctx, 710, 110, 710, 660, PAL.rule, 2);
    text(ctx, '(a) onto a spring', 90, 112, PAL.ink, { size: 22, weight: 600 });
    text(ctx, '(b) onto the ground', 770, 112, PAL.ink, { size: 22, weight: 600 });
    /* the height both rocks start from */
    line(ctx, 150, yTop, 420, yTop, C('position'), 2, [8, 8]); line(ctx, 830, yTop, 1100, yTop, C('position'), 2, [8, 8]);
    vbracket(ctx, 170, GROUND, yTop, C('position'), 'h = ' + fmt(h.v, 2) + ' m', -1, { size: 20 });
    vbracket(ctx, 850, GROUND, yTop, C('position'), 'h = ' + fmt(h.v, 2) + ' m', -1, { size: 20 });
    /* (a) the spring, its plate and the rock */
    const plate = GROUND - (L0 - comp) * SC;
    spring(ctx, AX, GROUND, AX, plate, 8, 36, F.ref('spring'), 5);
    line(ctx, AX - 56, plate, AX + 56, plate, F.ref('spring'), 6);
    rock(ctx, AX, GROUND - ya * SC - RR, RR, F.ref('rock'));
    /* (b) the rock, the dent it leaves and the thud */
    if (landed) {
      ctx.save(); ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.moveTo(BX - 44, GROUND); ctx.quadraticCurveTo(BX, GROUND + 22, BX + 44, GROUND); ctx.closePath(); ctx.fill(); ctx.restore();
      const fade = Math.max(0, 1 - (t - tb) / 0.12);
      if (fade > 0) for (let i = 0; i < 7; i++) { const an = Math.PI * (0.12 + (0.76 * i) / 6), r1 = 52, r2 = 52 + 34 * (1.3 - fade); line(ctx, BX + r1 * Math.cos(an), GROUND - 20 - r1 * Math.sin(an), BX + r2 * Math.cos(an), GROUND - 20 - r2 * Math.sin(an), alpha(PAL.muted, fade), 3); }
    }
    rock(ctx, BX, GROUND - yb * SC - RR + (landed ? 9 : 0), RR, F.ref('rock'));
    /* the two accounts */
    bar(ctx, BARS[0], [[PEa, alpha(C('energy'), 0.3), 'PE_g', C('energy')], [PEs, alpha(C('energy'), 0.6), 'PE_s', C('energy')], [KEa, C('energy'), 'KE', C('energy')]]);
    bar(ctx, BARS[1], [[PEb, alpha(C('energy'), 0.3), 'PE_g', C('energy')], [KEb, C('energy'), 'KE', C('energy')], [lost, alpha(PAL.muted, 0.35), 'heat, sound,\ndented ground', PAL.muted]]);
    rich(ctx, [[fmt(E, 1) + ' J', C('energy')], ' mechanical'], BARS[0] + BW / 2, GROUND + 34, { size: 18, align: 'center' });
    rich(ctx, [[fmt(E - lost, 1) + ' J', C('energy')], ' mechanical'], BARS[1] + BW / 2, GROUND + 34, { size: 18, align: 'center' });
    const b = landed ? 'the ground has turned all ' + fmt(E, 1) + ' J into heat, sound and a dent.' : 'the other rock is still falling.';
    headline(ctx, t <= ta ? 'Each rock starts with ' + fmt(E, 1) + ' J of gravitational potential energy.'
      : t <= ta + tc ? 'The spring is storing ' + fmt(PEs, 1) + ' J and will give it back; ' + b
        : 'The spring has given back every joule and the rock climbs to ' + fmt(h.v, 2) + ' m again; ' + b);
    tex(d.readout, `\\kPEg = \\km\\kg\\kh = (${fmt(M, 2)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(h.v, 2)}\\ \\text{m}) = ${fmt(E, 1)}\\ \\text{J}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => period() / 4.5), draw });
})();

/* =====================================================================
   FIGURE 7.15: the crate pushed up the ramp against friction. Beside the
   scene the work the person does and the work friction takes back end on
   one line, W_nc, and the potential and kinetic energy the crate gains
   end on the same line.
===================================================================== */
(function () {
  const d = sim('sim-ramp', 600);
  const fa = ctl(d.controls, { label: '\\kFa', cls: 'force', min: 0, max: 600, step: 10, value: 400, unit: 'N', dec: 0, onInput: reset, aria: 'force the person applies' });
  const ff = ctl(d.controls, { label: '\\kff', cls: 'force', min: 0, max: 300, step: 10, value: 120, unit: 'N', dec: 0, onInput: reset, aria: 'force of friction on the crate' });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 30, step: 1, value: 25, unit: '\u00b0', dec: 0, onInput: reset, aria: 'angle of the ramp' });
  /* the text's third case: on level ground a push equal to the friction keeps the mechanical energy where it is */
  fa.mark([{ at: () => (th.v === 0 ? ff.v : null), label: 'W_nc = 0' }]);
  th.mark([{ at: 0, label: 'level' }]);
  const M = 50, D = 4.0, SC = 84, FX = 100, YB = 540, U0 = 240, CW = 96, CH = 80, PS = 0.9, NPU = 0.3;   /* a 50.0-kg crate; 0.3 units to the newton */
  /* The crate is already moving at 1.00 m/s when the push begins, and the net force along the ramp
     decides the rest: it speeds up over the 4.00 m, or slows and stops where its kinetic energy runs out. */
  const V0 = 1.0;
  const accel = () => (fa.v - ff.v - M * G * Math.sin(th.v * RAD)) / M;
  function travel() {
    const acc = accel();
    if (Math.abs(acc) < 1e-6) return { end: D, T: D / V0 };
    if (acc > 0) return { end: D, T: (Math.sqrt(V0 * V0 + 2 * acc * D) - V0) / acc };
    const halt = (V0 * V0) / (-2 * acc);
    if (halt >= D) return { end: D, T: (V0 - Math.sqrt(Math.max(0, V0 * V0 + 2 * acc * D))) / -acc };
    return { end: halt, T: V0 / -acc };
  }
  const cy = cycle(() => travel().T, 1.4);
  function reset() { cy.reset(); }
  const hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const tr = travel(), acc = accel(), t = Math.min(cy.now(), tr.T);
    const s = Math.max(0, Math.min(tr.end, V0 * t + 0.5 * acc * t * t));
    const vNow = Math.max(0, V0 + acc * t), stalled = tr.end < D - 1e-6;
    const a = th.v * RAD, ca = Math.cos(a), sa = Math.sin(a);
    const P = (u, n) => ({ x: FX + u * ca - (n || 0) * sa, y: YB - u * sa - (n || 0) * ca });   /* u along the ramp, n off its surface */
    /* the account, in whole joules that add up as shown */
    const Wa = Math.round(fa.v * s), Wf = -Math.round(ff.v * s), Wnc = Wa + Wf, dPE = Math.round(M * G * s * sa), dKE = Wnc - dPE;
    /* the ramp */
    const UE = U0 + D * SC + CW / 2 + 40, top = P(UE);
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.moveTo(FX, YB); ctx.lineTo(top.x, top.y); ctx.lineTo(top.x, YB); ctx.closePath(); ctx.fill(); ctx.restore();
    line(ctx, FX, YB, top.x, top.y, PAL.muted, 5);
    line(ctx, FX - 20, YB, top.x + 20, YB, PAL.muted, 2);
    if (th.v > 0) F.angleArc(ctx, { x: FX, y: YB }, 80, 0, a, fmt(th.v, 0) + '°', undefined, C('angle'));
    /* the crate and the person behind it, both hands on its back face */
    const c = P(U0 + s * SC);
    const walking = s > 0.02 && s < tr.end - 0.02, sw = walking ? Math.sin(s * 5) : 0;
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(-a);
    F.crate(ctx, 0, -CH / 2, CW, CH, F.ref('crate'));
    F.silhouette(ctx, { x: -CW / 2 - 54 * PS, y: 0, s: PS, pose: 'push', color: F.ref('pusher'), hands: [{ x: 54, y: -58 / PS }, { x: 56, y: -48 / PS }],
      feet: [{ x: 8 + 14 * sw, y: 0 }, { x: -34 - 14 * sw, y: 0 }] });
    ctx.restore();
    hits.length = 0;
    const cc = P(U0 + s * SC, CH / 2), pp = P(U0 + s * SC - CW / 2 - 54 * PS, 60);
    hits.push({ x: cc.x, y: cc.y, r: 50, name: 'crate, 50.0 kg' }, { x: pp.x, y: pp.y, r: 55, name: 'person pushing' });
    if (vNow > 0.02) {
      const v1 = P(U0 + s * SC - 20, CH + 22), v2 = P(U0 + s * SC - 20 + 16 * vNow, CH + 22);
      arrow(ctx, v1.x, v1.y, v2.x, v2.y, C('velocity'), 5);
      hits.push({ x: (v1.x + v2.x) / 2, y: (v1.y + v2.y) / 2, r: 30, name: 'velocity of the crate' });
    }
    if (fa.v > 0) {
      /* the push, drawn beside the person as the book draws it, its head on the back face of the crate */
      const p2 = P(U0 + s * SC - CW / 2 - 4, 22), p1 = P(U0 + s * SC - CW / 2 - 4 - fa.v * NPU, 22);
      line(ctx, p1.x, p1.y, p2.x, p2.y, PAL.panel, 12);
      arrow(ctx, p1.x, p1.y, p2.x, p2.y, C('force'), 5);
      const pl = P(Math.min(U0 + s * SC - CW / 2 - 16 - fa.v * NPU, U0 + s * SC - 172), 22);
      text(ctx, 'F_{app}', pl.x, pl.y, C('force'), { size: 22, weight: 600, align: 'right', bg: alpha(PAL.panel, 0.85) });
    }
    if (ff.v > 0) {
      /* friction, ahead of the crate and pointing back down the ramp at it */
      const p2 = P(U0 + s * SC + CW / 2 + 6, 26), p1 = P(U0 + s * SC + CW / 2 + 6 + ff.v * NPU, 26);
      arrow(ctx, p1.x, p1.y, p2.x, p2.y, C('force'), 5);
      const pf = P(U0 + s * SC + CW / 2 + 20 + ff.v * NPU, 26);
      text(ctx, 'f', pf.x, pf.y, C('force'), { size: 22, weight: 600, bg: alpha(PAL.panel, 0.85) });
    }
    /* the distance pushed, laid along the ramp just under its surface */
    if (s > 0.01) {
      const b1 = P(U0, -24), b2 = P(U0 + s * SC, -24), mid = P(U0 + (s * SC) / 2, -56);
      line(ctx, b1.x, b1.y, b2.x, b2.y, C('position'), 3);
      [U0, U0 + s * SC].forEach((u) => { const q1 = P(u, -14), q2 = P(u, -34); line(ctx, q1.x, q1.y, q2.x, q2.y, C('position'), 3); });
      text(ctx, 'd = ' + fmt(s, 2) + ' m', mid.x + 40 * sa, mid.y, C('position'), { size: 20, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.85) });
    }
    /* the account: one fixed scale, 450 units to the 2,400 J the hardest push does over 4.00 m */
    const Z = 810, X = (j) => Z + (j * 450) / 2400;
    const row = (y, from, to, shade, name, val) => {
      text(ctx, name, Z + 8, y, PAL.ink, { size: 18, bg: PAL.panel });
      fillRect(ctx, Math.min(X(from), X(to)), y + 14, Math.abs(X(to) - X(from)), 26, shade);
      text(ctx, val, Math.max(X(from), X(to)) + 12, y + 27, C('energy'), { size: 19, weight: 600, bg: PAL.panel });
    };
    line(ctx, Z, 150, Z, 458, PAL.muted, 2);
    line(ctx, X(Wnc), 150, X(Wnc), 476, C('energy'), 2.5, [8, 6]);
    text(ctx, 'work by the nonconservative forces', Z + 8, 132, PAL.muted, { size: 17, weight: 600 });
    row(160, 0, Wa, C('energy'), 'the person', signed(Wa, 0) + ' J');
    row(222, Wa, Wnc, alpha(C('energy'), 0.4), 'friction', num(Wf, 0) + ' J');
    text(ctx, 'change in the crate\u2019s mechanical energy', Z + 8, 318, PAL.muted, { size: 17, weight: 600, bg: PAL.panel });
    row(346, 0, dPE, alpha(C('energy'), 0.4), '\u0394PE, from the height gained', signed(dPE, 0) + ' J');
    row(408, dPE, Wnc, C('energy'), dKE < 0 ? '\u0394KE, from the speed lost' : '\u0394KE, from the speed gained', signed(dKE, 0) + ' J');
    const wl = Math.min(Math.max(X(Wnc), Z + 130), 1230);
    rich(ctx, ['both end at W_{nc} = ', [signed(Wnc, 0) + ' J', C('energy')]], wl, 496, { size: 19, align: 'center' });
    const gain = Wnc >= 0 ? 'gained ' : 'lost ';
    headline(ctx, th.v === 0 && fa.v === ff.v ? 'On level ground a push equal to the friction leaves the mechanical energy unchanged.'
      : stalled && s >= tr.end - 1e-6
        ? 'The push is too weak, so the crate stops after ' + fmt(s, 2) + ' m, having ' + gain + num(Math.abs(Wnc), 0) + ' J of mechanical energy.'
        : 'After ' + fmt(s, 2) + ' m the crate has ' + gain + num(Math.abs(Wnc), 0) + ' J of mechanical energy: ' + num(Wa, 0) + ' J from the person less ' + num(-Wf, 0) + ' J to friction.');
    const par = (x) => (x < 0 ? `(-${numT(-x, 0)}\\ \\text{J})` : `${numT(x, 0)}\\ \\text{J}`), res = `${numT(Wnc, 0)}\\ \\text{J}`;
    tex(d.readout, `\\kWnc = \\kWapp + \\kWfr = ${numT(Wa, 0)}\\ \\text{J} - ${numT(-Wf, 0)}\\ \\text{J} = ${res} \\\\ \\kdKE + \\kdPE = ${par(dKE)} + ${numT(dPE, 0)}\\ \\text{J} = ${res}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => travel().T / 4.5), draw });
})();

/* =====================================================================
   FIGURE 7.16 + 7.17: the baseball player of Examples 7.9 and 7.10,
   sliding to a stop on level ground and up a slope at once. The two
   lanes and the graph share one distance scale, so each line of kinetic
   energy reaches zero under the place where that slide ends.
===================================================================== */
(function () {
  const d = sim('sim-slide', 800);
  const vi = ctl(d.controls, { label: '\\kvi', cls: 'velocity', min: 3, max: 7, step: 0.25, value: 6, unit: 'm/s', dec: 2, onInput: reset, aria: 'speed at which the slide begins' });
  const ff = ctl(d.controls, { label: '\\kff', cls: 'force', min: 400, max: 800, step: 10, value: 450, unit: 'N', dec: 0, onInput: reset, aria: 'force of friction against the player' });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 0, max: 8, step: 0.25, value: 5, unit: '\u00b0', dec: 2, onInput: reset, aria: 'angle of the slope', specials: [{ at: 5, label: 'Example 7.10' }] });
  /* one scale for both lanes and the graph, a fixed 0 to 4 m: the longest slide the sliders allow,
     ½ × 65.0 kg × (7 m/s)² against 400 N, is 3.98 m, and that same 1,593 J sets the energy axis at 0 to 2,000 J */
  const M = 65, L = 330, R = 1230, XM = 4, X = (m) => L + ((R - L) * m) / XM, PSC = 1.3;
  const opp = (a) => ff.v + M * G * Math.sin(a), KEi = () => 0.5 * M * vi.v * vi.v, stop = (a) => KEi() / opp(a);
  const at = (a, t) => { const acc = opp(a) / M, tt = Math.min(t, vi.v / acc); return { s: vi.v * tt - 0.5 * acc * tt * tt, v: vi.v - acc * tt }; };
  const cy = cycle(() => (M * vi.v) / ff.v, 1.4);
  function reset() { cy.reset(); }
  const hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const a = th.v * RAD, t = cy.now(), K0 = KEi(), col = F.ref('player');
    const lanes = [{ name: 'level ground', a: 0, y: 210 }, { name: fmt(th.v, 2) + '° slope', a, y: 440 }];
    const d1 = stop(0), d2 = stop(a), PE = M * G * d2 * Math.sin(a);
    hits.length = 0;
    lanes.forEach(({ name, a: an, y }, i) => {
      const ta = Math.tan(an), gy = (x) => y - (x - X(0)) * ta, x0 = 170, x1 = X(XM) + 30, yf = gy(x0), ds = stop(an);
      /* the ground, and under the slope the triangle the book draws: the baseline, the angle and the height gained */
      ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.moveTo(x0, yf); ctx.lineTo(x1, gy(x1)); ctx.lineTo(x1, yf + 26); ctx.lineTo(x0, yf + 26); ctx.closePath(); ctx.fill(); ctx.restore();
      line(ctx, x0, yf, x1, gy(x1), PAL.muted, 4);
      text(ctx, name, 24, y - 84, PAL.ink, { size: 22, weight: 600 });
      if (an > 0) {
        line(ctx, x0, yf, x1, yf, PAL.muted, 2, [8, 8]);
        ctx.save(); ctx.strokeStyle = C('angle'); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x0, yf, 90, -an, 0); ctx.stroke(); ctx.restore();
        text(ctx, fmt(th.v, 2) + '°', x0 + 8, yf + 17, C('angle'), { size: 18, weight: 600 });
        vbracket(ctx, X(ds), yf, gy(X(ds)), C('position'));
        const far = X(ds) + 250 > 1380;
        text(ctx, 'h = d sin \u03b8 = ' + fmt(ds * Math.sin(an), 2) + ' m', X(ds) + (far ? -16 : 16), yf + 17, C('position'), { size: 18, weight: 600, align: far ? 'right' : 'left' });
      }
      dot(ctx, X(0), y, C('position'), false, 9);
      line(ctx, X(ds), gy(X(ds)) - 12, X(ds), gy(X(ds)) + 12, C('position'), 4);
      hbracket(ctx, X(0), X(ds), yf + 46, C('position'), 'd = ' + fmt(ds, 2) + ' m', { side: 'below', size: 20 });
      /* the player, the friction on him along the ground and his velocity */
      const m = at(an, t), px = X(m.s), py = gy(px), ca = Math.cos(an), sa = Math.sin(an);
      slidingPlayer(ctx, px, py, an, col, PSC);
      const fl = ff.v * 0.16, f1 = { x: px - 50 * ca - 7 * sa, y: py + 50 * sa - 7 * ca };
      arrow(ctx, f1.x, f1.y, f1.x - fl * ca, f1.y + fl * sa, C('force'), 5);
      if (i === 0) text(ctx, 'f = ' + num(ff.v, 0) + ' N', f1.x - fl - 12, f1.y - 22, C('force'), { size: 19, weight: 600, align: 'right' });
      hits.push({ x: f1.x - (fl / 2) * ca, y: f1.y + (fl / 2) * sa, r: 26, name: 'friction, ' + num(ff.v, 0) + ' N' }, { x: px, y: py - 20, r: 40, name: 'the player, 65.0 kg' });
      if (m.v > 0.05) {
        const v1 = { x: px + 20 * ca - 62 * sa, y: py - 20 * sa - 62 * ca }, vl = 22 * m.v;
        arrow(ctx, v1.x, v1.y, v1.x + vl * ca, v1.y - vl * sa, C('velocity'), 5);
        hits.push({ x: v1.x + (vl / 2) * ca, y: v1.y - (vl / 2) * sa, r: 26, name: 'velocity, ' + fmt(m.v, 2) + ' m/s' });
      }
    });
    /* kinetic energy against the distance slid, under the lanes and on their scale */
    const box = { l: L, r: R, t: 560, b: 730 };
    const ax = axes(ctx, box, [0, XM], [0, 2000], { xl: 'distance slid (m)', xc: C('position'), yl: 'KE (J)', yc: C('energy'), nx: 4, ny: 4, fy: (u) => num(u, 0) });
    const kl = (dd) => K0 - opp(0) * dd, ks = (dd) => K0 - opp(a) * dd;
    plot(ctx, ax, [{ f: kl, x: [0, d1] }], C('energy'));
    plot(ctx, ax, [{ f: ks, x: [0, d2] }], C('energy'), { dash: [10, 10] });
    dot(ctx, ax.X(0), ax.Y(K0), C('energy'), false, 9);
    rich(ctx, [[num(K0, 0) + ' J', C('energy')]], ax.X(0) + 16, ax.Y(K0) - 16, { size: 18, bg: alpha(PAL.panel, 0.85) });
    dot(ctx, ax.X(d1), ax.Y(0), C('energy'), true, 8); dot(ctx, ax.X(d2), ax.Y(0), C('energy'), true, 8);
    const m1 = at(0, t), m2 = at(a, t);
    dot(ctx, ax.X(m1.s), ax.Y(kl(m1.s)), PAL.ink, true, 7); dot(ctx, ax.X(m2.s), ax.Y(ks(m2.s)), PAL.ink, true, 7);
    legend(ctx, ax, [{ s: 'level: loses ' + num(opp(0), 0) + ' J each meter', color: C('energy'), f: kl },
      { s: 'slope: loses ' + num(opp(a), 0) + ' J each meter', color: C('energy'), dash: [10, 10], f: ks }], { corner: 'tr' });
    headline(ctx, th.v === 0 ? 'With no slope the two slides are the same: friction takes all ' + num(K0, 0) + ' J in ' + fmt(d1, 2) + ' m.'
      : 'Up the ' + fmt(th.v, 2) + '° slope he stops ' + fmt(d1 - d2, 2) + ' m sooner: ' + num(PE, 0) + ' J of his ' + num(K0, 0) + ' J becomes potential energy, so friction has less to take.');
    const nTop = `(0.5)(${fmt(M, 1)}\\ \\text{kg})(${fmt(vi.v, 2)}\\ \\text{m/s})^2`;
    tex(d.readout, `\\text{level}\\ \\ \\kd = \\frac{\\tfrac{1}{2}\\km{\\kvi}^2}{\\kff} = \\frac{${nTop}}{${numT(ff.v, 0)}\\ \\text{N}} = ${fmt(d1, 2)}\\ \\text{m}`
      + ` \\\\ \\text{slope}\\ \\ \\kd = \\frac{\\tfrac{1}{2}\\km{\\kvi}^2}{\\kff + \\km\\kg\\sin\\ktheta} = \\frac{${nTop}}{${numT(ff.v, 0)}\\ \\text{N} + (${fmt(M, 1)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)\\sin ${fmt(th.v, 2)}^\\circ} = ${fmt(d2, 2)}\\ \\text{m}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => (M * vi.v) / ff.v / 4.5), draw });
})();

/* =====================================================================
   FIGURE 7.18: the take-home investigation. The marble rolls down the
   ruler and in through the hole in the upturned foam cup, and the cup
   slides until friction has taken the energy the marble brought. The
   graph is the plot the investigation asks for, with the steel marble's
   line beside the glass one's.
===================================================================== */
(function () {
  const d = sim('sim-cup', 740);
  const rel = ctl(d.controls, { label: '\\text{release}', cls: 'position', key: 'release', min: 5, max: 30, step: 1, value: 10, unit: 'cm', dec: 0, detents: [10, 20, 30], onInput: reset, aria: 'release position of the marble on the ruler' });
  const mar = F.choice(d.controls, { label: '\\text{marble}', key: 'marble', options: [{ value: 'glass', label: 'glass, 5 g' }, { value: 'steel', label: 'steel, 16 g' }], value: 'glass', aria: 'which marble is rolled', onInput: reset });
  const mu = ctl(d.controls, { label: '\\mu_{\\text{k}}', cls: '', key: 'mu', min: 0.25, max: 0.6, step: 0.01, value: 0.3, unit: '', dec: 2, onInput: reset, aria: 'coefficient of kinetic friction of the cup on the table' });
  /* 18 units to the centimeter throughout. The ruler rises 6.0 cm at its 30-cm mark, where it rests on the
     book, so the release height is a fifth of the release position. The foam cup is taken as 3 g. */
  const U = 18, SIN = 0.2, COS = Math.sqrt(1 - SIN * SIN), MC = 0.003, TABLE = 300, LIP = 690, CUP0 = LIP - 12, CWD = 144, CHT = 162, MR = 14;
  const MASS = { glass: 0.005, steel: 0.016 };
  const hgt = (cm) => (cm / 100) * SIN;
  const run = (cm, m) => (m * hgt(cm)) / (mu.v * (MC + m));             /* m g h = μ (M + m) g d */
  const AR = (5 / 7) * G * SIN;                                         /* a marble rolling without slipping */
  const times = () => { const m = MASS[mar.value], t1 = Math.sqrt((2 * rel.v) / 100 / AR), v1 = AR * t1, D = run(rel.v, m), vc = Math.sqrt(2 * mu.v * G * D); return { t1, t2: 0.059 / v1, t3: vc / (mu.v * G), vc, D, m }; };
  const cy = cycle(() => { const q = times(); return q.t1 + q.t2 + q.t3; }, 1.4);
  function reset() { cy.reset(); }
  const P = (c, n) => ({ x: LIP - c * U * COS + (n || 0) * SIN, y: TABLE - c * U * SIN - (n || 0) * COS });   /* c cm up the ruler, n off its lower face */
  function cup(ctx, x, color) {
    ctx.save(); ctx.lineJoin = 'round'; ctx.beginPath();
    ctx.moveTo(x + 40, TABLE); ctx.quadraticCurveTo(x + 40, TABLE - 52, x + 7, TABLE - 52);
    ctx.lineTo(x + 22, TABLE - CHT); ctx.lineTo(x + CWD - 22, TABLE - CHT); ctx.lineTo(x + CWD, TABLE); ctx.closePath();
    ctx.fillStyle = alpha(color, 0.14); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 40, TABLE - 24); ctx.lineTo(x + CWD - 3, TABLE - 24); ctx.stroke(); ctx.restore();
  }
  const hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const q = times(), t = cy.now(), m = q.m, kind = mar.value, other = kind === 'glass' ? 'steel' : 'glass';
    const pc = C('position');
    /* where the marble and the cup are */
    let mx, my, moved = 0;
    if (t < q.t1) { const c = Math.max(0, rel.v - 0.5 * AR * t * t * 100), p = P(c, 8 + MR); mx = p.x; my = p.y; }
    else if (t < q.t1 + q.t2) { const u = (t - q.t1) / q.t2, p = P(0, 8 + MR); mx = p.x + (CUP0 + CWD - 22 - p.x) * u; my = p.y + (TABLE - MR - p.y) * Math.min(1, u * 4); }
    else { const u = Math.min(t - q.t1 - q.t2, q.t3); moved = Math.max(0, Math.min(q.D, q.vc * u - 0.5 * mu.v * G * u * u)); mx = CUP0 + CWD - 22 + moved * 100 * U; my = TABLE - MR; }
    const cx = CUP0 + moved * 100 * U, sliding = t >= q.t1 + q.t2 && moved < q.D - 1e-6;
    /* the table, the book and the ruler resting on its edge */
    strip(ctx, 20, 1380, TABLE + 16, 30);
    const bt = P(30.5).y, bx = P(30.5).x;
    F.book(ctx, bx - 60, (bt + TABLE) / 2, 120, TABLE - bt, PAL.ink);
    const r0 = P(0, 4), r1 = P(31, 4);
    ctx.save(); ctx.strokeStyle = F.ref('ruler'); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(r0.x, r0.y); ctx.lineTo(r1.x, r1.y); ctx.stroke(); ctx.restore();
    for (let c = 5; c <= 30; c += 5) { const p1 = P(c, 8), p2 = P(c, c % 10 ? 16 : 22), p3 = P(c, 66); line(ctx, p1.x, p1.y, p2.x, p2.y, PAL.muted, 2); if (c % 10 === 0 && Math.abs(c - rel.v) > 2) text(ctx, c + ' cm', p3.x, p3.y, PAL.muted, { size: 17, align: 'center' }); }
    /* the release point and its height above the table */
    const pr = P(rel.v, 8 + MR), pb = P(rel.v, 0);
    dot(ctx, pr.x, pr.y, pc, false, MR + 2);
    rich(ctx, ['released at ', [fmt(rel.v, 0) + ' cm', pc]], pr.x + 4, pr.y - 44, { size: 19, align: 'center' });
    vbracket(ctx, pb.x, TABLE, pb.y, pc);
    text(ctx, 'h = ' + fmt(hgt(rel.v) * 100, 1) + ' cm', pb.x, TABLE + 54, pc, { size: 19, weight: 600, align: 'center' });
    /* the cup, the marble, and the distance the cup is pushed */
    const endX = CUP0 + CWD + q.D * 100 * U;
    hbracket(ctx, CUP0 + CWD, endX, TABLE + 50, pc, 'd = ' + fmt(q.D * 100, 1) + ' cm', { side: 'below', size: 20 });
    dot(ctx, mx, my, F.ref('marble'), true, MR);
    cup(ctx, cx, F.ref('cup'));
    hits.length = 0;
    hits.push({ x: cx + CWD / 2, y: TABLE - CHT / 2, r: 70, name: 'foam cup, 3 g, upside down with a hole cut in its side' }, { x: mx, y: my, r: 18, name: kind + ' marble, ' + fmt(m * 1000, 0) + ' g' },
      { x: P(16, 4).x, y: P(16, 4).y, r: 40, name: 'ruler' }, { x: bx - 60, y: (bt + TABLE) / 2, r: 60, name: 'book' });
    if (sliding) {
      const N = (MC + m) * G, fl = mu.v * N * 1000 * 1.5, fy = TABLE - 12;
      arrow(ctx, cx + CWD + 14 + fl, fy, cx + CWD + 14, fy, C('force'), 5);
      F.label(ctx, 'f = \u03bc\u2096N = ' + fmt(mu.v * N * 1000, 1) + ' mN', cx + CWD + 14 + fl / 2, fy, { side: 'above', color: C('force'), size: 18, gap: 26, H: 740 });
    }
    /* the plot the investigation asks for: fixed axes, the ruler's 0 to 30 cm by 0 to 25 cm of table;
       the steel marble on the most slippery table goes 20.2 cm */
    const box = { l: 260, r: 1320, t: 450, b: 660 };
    const ax = axes(ctx, box, [0, 30], [0, 25], { xl: 'release position on the ruler (cm)', xc: pc, yl: 'distance the cup moves (cm)', yc: pc, nx: 6, ny: 5 });
    const fo = (c) => run(c, MASS[other]) * 100, fn = (c) => run(c, m) * 100;
    plot(ctx, ax, fo, alpha(pc, 0.55), { w: 3, dash: [10, 10] });
    plot(ctx, ax, fn, pc);
    for (const c of [10, 20, 30]) dot(ctx, ax.X(c), ax.Y(fn(c)), pc, false, 9);
    dot(ctx, ax.X(rel.v), ax.Y(fn(rel.v)), pc, true, 9);
    rich(ctx, [[fmt(q.D * 100, 1) + ' cm', pc]], ax.X(rel.v), ax.Y(fn(rel.v)) - 26, { size: 18, align: 'center', bg: alpha(PAL.panel, 0.85) });
    legend(ctx, ax, [{ s: kind + ' marble, ' + fmt(m * 1000, 0) + ' g', color: pc, f: fn }, { s: other + ' marble, ' + fmt(MASS[other] * 1000, 0) + ' g', color: alpha(pc, 0.55), dash: [10, 10], w: 3, f: fo }], { corner: 'tl' });
    const far = (MASS.steel / (MC + MASS.steel)) / (MASS.glass / (MC + MASS.glass));
    headline(ctx, kind === 'glass'
      ? 'From the ' + fmt(rel.v, 0) + ' cm mark the glass marble pushes the cup ' + fmt(q.D * 100, 1) + ' cm. The steel one has 3.2 times the mass but pushes it only ' + fmt(far, 1) + ' times as far.'
      : 'From the ' + fmt(rel.v, 0) + ' cm mark the steel marble pushes the cup ' + fmt(q.D * 100, 1) + ' cm, only ' + fmt(far, 1) + ' times as far as the glass one with 3.2 times the mass.');
    tex(d.readout, `\\kd = \\frac{\\km\\kg\\kh}{\\mu_{\\text{k}}\\kN} = \\frac{(${fmt(m, 4)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(hgt(rel.v), 3)}\\ \\text{m})}{(${fmt(mu.v, 2)})(${fmt((MC + m) * G, 4)}\\ \\text{N})} = ${fmt(q.D, 3)}\\ \\text{m}`);
    d.readout.appendChild(el('small', null, 'The normal force is the weight of the 3-g cup and the marble together, so a heavier marble also meets more friction.'));
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => { const q = times(); return (q.t1 + q.t2 + q.t3) / 4.5; }), draw });
})();
};
