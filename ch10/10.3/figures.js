/* Figures for section 10.3 Dynamics of Rotational Motion: Rotational Inertia. Boots against the section's text article.
   Three of the four figures have a clock in them: a force changes an angular velocity, and the change
   takes time, so the bike wheel, the point mass and the merry-go-round start from rest and turn while
   the push lasts, register a cycle and get the app's transport. The table of moments of inertia is a
   relation between quantities, so it answers its sliders, registers no cycle and carries no transport. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.3'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, select, hover, cycle, register, begin, line, arrow, dot, text, headline, topline, hbracket, axes, curve, pinned, view, face, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- small helpers shared by the figures ---------- */
const TAU = 2 * Math.PI;
/* the turning a torque produces, drawn as an arc about (cx, cy) with an arrowhead at the end the
   turn runs towards; `mid` is the canvas angle the arc is centred on, and the turn is counterclockwise
   on the screen */
function turnArc(ctx, cx, cy, R, color, mid, w = 5) {
  const a0 = mid - 0.7, a1 = mid + 0.7;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke(); ctx.restore();
  const hx = cx + R * Math.cos(a0), hy = cy + R * Math.sin(a0), t = a0 - Math.PI / 2;
  arrow(ctx, hx - 30 * Math.cos(t), hy - 30 * Math.sin(t), hx, hy, color, w);
}
/* a reading at (x, y): what it is in muted ink, and under it the value in its type colour */
function reading(ctx, x, y, label, value, color) {
  text(ctx, label, x, y, PAL.muted, { size: 19 });
  text(ctx, value, x, y + 32, color, { size: 24, weight: 600 });
}
/* a bar at (x, y), w wide: filled to frac, with an ink tick at the value it is set against */
function gauge(ctx, x, y, w, frac, tick, color) {
  ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.08); ctx.fillRect(x, y, w, 22); ctx.fillStyle = alpha(color, 0.75); ctx.fillRect(x, y, w * Math.min(1, Math.max(0, frac)), 22); ctx.restore();
  line(ctx, x + w * tick, y - 7, x + w * tick, y + 29, PAL.ink, 3);
}

/* =====================================================================
   FIGURE 10.10: the bike wheel pulled by a hand. A hoop on an axle, a
   hand on the tire or on a spoke, and a pull that lasts 2.00 s. The
   caption's three claims are the three sliders, and the bars beside the
   wheel say which of the two, the torque or the moment of inertia, a
   slider moved, each against a tick at the opening pull. Moving: a change
   of angular velocity happens in time, so the wheel spins up from rest.
===================================================================== */
(function () {
  const d = sim('sim-bike-wheel', 760);
  const Fs = ctl(d.controls, { label: '\\kF', cls: 'force', min: 0, max: 20, step: 0.5, value: 10, unit: 'N', dec: 1, onInput: reset, aria: 'the size of the pull' });
  const rs = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.1, max: 0.33, step: 0.01, value: 0.33, unit: 'm', dec: 2, onInput: reset, aria: 'the distance from the axle to the hand' });
  const Ms = ctl(d.controls, { label: '\\kM', cls: 'mass', min: 1, max: 5, step: 0.1, value: 2, unit: 'kg', dec: 1, onInput: reset, aria: 'the mass of the wheel' });
  /* the wheel is 245 units in radius, so 1 m is 742 units; the bars run to 7 N·m, 0.6 kg·m² and 65 rad/s², just past the most the sliders reach */
  const R = 0.33, T = 2, CX = 370, CY = 468, RP = 245, S = RP / R, KF = 11, PX = 900, BW = 440;
  const OPEN = { tau: 3.3, I: 2 * R * R, al: 3.3 / (2 * R * R) }, TOP = { tau: 7, I: 0.6, al: 65 };
  const cy = cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  function draw() {
    const { ctx } = begin(d.c);
    const fc = C('force'), pc = C('position'), ic = C('rotational-inertia'), ac = C('angular-acceleration'), wc = C('angular-rate'), tc = C('time'), qc = C('torque');
    const tau = rs.v * Fs.v, I = Ms.v * R * R, al = tau / I, t = cy.now(), th = 0.5 * al * t * t, w = al * t, done = t >= T - 1e-9;
    const px = CX, py = CY - rs.v * S, wr = F.ref('wheel'), hr = F.ref('hand');
    /* the fork that holds the axle, running down out of the picture behind the wheel */
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.28); ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(CX + 96, 790); ctx.stroke(); ctx.restore();
    /* the tire, the rim inside it, the spokes turning counterclockwise and the hub */
    ctx.save(); ctx.strokeStyle = wr; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(CX, CY, RP, 0, TAU); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = PAL.muted; ctx.beginPath(); ctx.arc(CX, CY, RP - 15, 0, TAU); ctx.stroke();
    for (let k = 0; k < 16; k++) { const a = -th + (k / 16) * TAU; ctx.beginPath(); ctx.moveTo(CX + 22 * Math.cos(a), CY + 22 * Math.sin(a)); ctx.lineTo(CX + (RP - 16) * Math.cos(a), CY + (RP - 16) * Math.sin(a)); ctx.stroke(); }
    ctx.restore();
    const a0 = -th + 0.9; line(ctx, CX + 22 * Math.cos(a0), CY + 22 * Math.sin(a0), CX + (RP - 16) * Math.cos(a0), CY + (RP - 16) * Math.sin(a0), wr, 6);   /* one spoke marked so the turn can be followed */
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = wr; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(CX, CY, 22, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    dot(ctx, CX, CY, PAL.ink, true, 6);
    text(ctx, 'axle', CX + 36, CY + 8, PAL.ink, { size: 22, bg: alpha(PAL.panel, 0.9) });
    text(ctx, 'fork', CX + 124, 738, PAL.muted, { size: 20 });
    /* the distance from the axle up to the hand, the hand with its forearm reaching up, and its pull to the left */
    line(ctx, CX, CY - 22, px, py, pc, 3, [6, 8]);
    text(ctx, 'r = ' + fmt(rs.v, 2) + ' m', CX + 16, rs.v * S > 170 ? CY - rs.v * S * 0.5 : CY + 48, pc, { size: 22, weight: 600, bg: alpha(PAL.panel, 0.9) });   /* beside the dashed line, or under the axle's name when the hand is close in */
    F.fist(ctx, px, py, 0.3, -0.95, 0.92, hr);
    text(ctx, 'hand', px + 62, py - 84, hr, { size: 22, bg: alpha(PAL.panel, 0.9) });
    if (Fs.v > 0) {
      const L = Fs.v * KF;
      arrow(ctx, px, py, px - L, py, fc, 6);
      text(ctx, 'F = ' + fmt(Fs.v, 1) + ' N', px - Math.max(L / 2, 100), py - 26, fc, { size: 23, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.9) });
      turnArc(ctx, CX, CY, RP + 38, ac, 0);                                /* the turn, up the right-hand side: counterclockwise */
      text(ctx, 'α = ' + fmt(al, 1) + ' rad/s²', CX + RP + 60, CY + 8, ac, { size: 23, weight: 600 });
    }
    /* the two things a slider can move, their quotient, and what the pull has done so far */
    const block = (y, label, value, color, frac, tick) => { reading(ctx, PX, y, label, value, color); gauge(ctx, PX, y + 50, BW, frac, tick, color); };
    block(138, 'torque of the pull', 'τ = rF = ' + fmt(tau, 2) + ' N·m', qc, tau / TOP.tau, OPEN.tau / TOP.tau);
    block(268, 'moment of inertia of the wheel, a hoop', 'I = MR² = ' + fmt(I, 3) + ' kg·m²', ic, I / TOP.I, OPEN.I / TOP.I);
    block(398, 'angular acceleration', 'α = τ/I = ' + fmt(al, 1) + ' rad/s²', ac, al / TOP.al, OPEN.al / TOP.al);
    line(ctx, PX + 6, 516, PX + 6, 544, PAL.ink, 3);
    text(ctx, 'a 10.0 N pull at the tire of a 2.0 kg wheel', PX + 22, 537, PAL.muted, { size: 19 });
    F.rich(ctx, ['after ', ['t = ' + fmt(t, 2) + ' s', tc], ' of pulling'], PX, 624, { size: 21 });
    text(ctx, 'ω = αt = ' + fmt(w, 1) + ' rad/s', PX, 662, wc, { size: 26, weight: 600 });
    topline(ctx, Fs.v === 0 ? 'With no pull there is no torque, and the wheel stays at rest.'
      : t < 1e-9 ? 'The wheel is at rest, and the pull is about to start it turning.'
      : done ? 'After 2.00 s of pulling the wheel turns at ' + fmt(w, 1) + ' rad/s.'
      : 'After ' + fmt(t, 2) + ' s of pulling the wheel turns at ' + fmt(w, 1) + ' rad/s.');
    tex(d.readout, `\\kalpha = \\frac{\\text{net}\\;\\ktau}{\\kI} = \\frac{\\kr\\kF}{\\kM\\kR^2} = \\frac{(${fmt(rs.v, 2)}\\ \\text{m})(${fmt(Fs.v, 1)}\\ \\text{N})}{(${fmt(Ms.v, 1)}\\ \\text{kg})(0.330\\ \\text{m})^2} = ${fmt(al, 1)}\\ \\text{rad/s}^2`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T / 5), draw });
})();

/* =====================================================================
   FIGURE 10.11: the point mass on a frictionless table, tethered to a
   pivot and pushed perpendicular to the cord. The force gives the mass
   a = F/m along its path whatever the cord, so in a given time it covers
   the same distance; the cord's length decides what angle that distance
   is. The thick trail is the distance, drawn to the scale of the cord,
   and the wedge at the pivot is the angle. Moving: from rest the mass
   goes round for 0.60 s, the force turning with it, then holds. The cord,
   the mass and the arrows move, so the key beside the table names them
   and hover names carry the rest (rule 26.7).
===================================================================== */
(function () {
  const d = sim('sim-point-mass', 720);
  const Fs = ctl(d.controls, { label: '\\kF', cls: 'force', min: 0, max: 8, step: 0.1, value: 4, unit: 'N', dec: 1, onInput: reset, aria: 'the force on the mass' });
  const ms = ctl(d.controls, { label: '\\km', cls: 'mass', min: 0.25, max: 1.5, step: 0.05, value: 0.5, unit: 'kg', dec: 2, onInput: reset, aria: 'the mass' });
  const rs = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.3, max: 0.9, step: 0.05, value: 0.6, unit: 'm', dec: 2, onInput: reset, aria: 'the length of the cord, the distance from the pivot to the mass' });
  /* 1 m is 280 units, so the longest cord is 252; the mass starts up and to the right of the pivot, as the book draws it, and
     the force starts up and to the left; force arrows run 16 units to the newton and acceleration arrows 10 to the m/s², held at 130 */
  const PVX = 430, PY = 402, S = 280, KF = 16, KA = 10, AMAX = 130, A0 = -0.35, T = 0.6, PX = 936, TB = { l: 50, t: 86, w: 760, h: 626 };
  const cy = cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  let hits = [];
  hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const fc = C('force'), ac = C('acceleration'), gc = C('angular-acceleration'), pc = C('position');
    const Fv = Fs.v, m = ms.v, r = rs.v, a = Fv / m, al = a / r, tau = r * Fv, t = cy.now(), dist = 0.5 * a * t * t, ang = dist / r;
    const th = A0 - ang;                                                   /* counterclockwise on the screen is the canvas angle falling */
    const rp = r * S, mx = PVX + rp * Math.cos(th), my = PY + rp * Math.sin(th), sx = PVX + rp * Math.cos(A0), sy = PY + rp * Math.sin(A0);
    const ux = Math.sin(th), uy = -Math.cos(th), rx = Math.cos(th), ry = Math.sin(th);   /* the tangent, counterclockwise, and outward along the cord */
    const pmr = F.ref('point-mass'), pvr = F.ref('pivot'), cdr = F.ref('cord');
    hits = [{ x: mx, y: my, r: 24, name: 'the point mass, m = ' + fmt(m, 2) + ' kg' }, { x: PVX, y: PY, r: 18, name: 'the pivot' },
      { x: (PVX + mx) / 2, y: (PY + my) / 2, r: 20, name: 'the cord, r = ' + fmt(r, 2) + ' m' }];
    /* the tabletop seen from above and the circular path */
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(TB.l, TB.t, TB.w, TB.h, 26); ctx.fill(); ctx.stroke(); ctx.restore();
    text(ctx, 'frictionless tabletop', TB.l + 26, TB.t + 40, PAL.muted, { size: 21 });
    text(ctx, 'circular path of radius r', TB.l + TB.w - 26, TB.t + TB.h - 22, PAL.muted, { size: 21, align: 'right' });
    ctx.save(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.setLineDash([8, 10]); ctx.beginPath(); ctx.arc(PVX, PY, rp, 0, TAU); ctx.stroke(); ctx.restore();
    /* the angle turned, a wedge at the pivot from where the cord started, and the distance gone, a trail along the path */
    if (ang > 1e-6) {
      const wr = Math.min(84, rp * 0.5), full = ang >= TAU;
      ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.16); ctx.strokeStyle = alpha(PAL.ink, 0.7); ctx.lineWidth = 2;
      ctx.beginPath(); if (full) ctx.arc(PVX, PY, wr, 0, TAU); else { ctx.moveTo(PVX, PY); ctx.arc(PVX, PY, wr, A0, th, true); ctx.closePath(); } ctx.fill(); ctx.stroke();
      ctx.strokeStyle = pc; ctx.lineWidth = 9; ctx.lineCap = 'butt'; ctx.beginPath(); if (full) ctx.arc(PVX, PY, rp, 0, TAU); else ctx.arc(PVX, PY, rp, A0, th, true); ctx.stroke(); ctx.restore();
      line(ctx, PVX, PY, sx, sy, PAL.muted, 2, [6, 8]);
    }
    text(ctx, 'start', sx + 22 * Math.cos(A0) + 4, sy + 22 * Math.sin(A0) + 6, PAL.muted, { size: 20 });
    line(ctx, PVX, PY, mx, my, cdr, 4);
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = pvr; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(PVX, PY, 10, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    /* the force along the tangent with the book's right-angle mark against the cord, and the acceleration it gives, parallel and just outside the path */
    if (Fv > 0) {
      const q = 18;
      ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx - rx * (16 + q), my - ry * (16 + q)); ctx.lineTo(mx - rx * (16 + q) + ux * q, my - ry * (16 + q) + uy * q); ctx.lineTo(mx - rx * 16 + ux * q, my - ry * 16 + uy * q); ctx.stroke(); ctx.restore();
      const LF = Fv * KF, La = Math.min(a * KA, AMAX), ox = rx * 32, oy = ry * 32;
      arrow(ctx, mx + 16 * ux, my + 16 * uy, mx + (16 + LF) * ux, my + (16 + LF) * uy, fc, 6);                 /* from the rim of the puck, so a small force still shows */
      arrow(ctx, mx + ox, my + oy, mx + ox + La * ux, my + oy + La * uy, ac, 4);
      hits.unshift({ x: mx + (16 + LF / 2) * ux, y: my + (16 + LF / 2) * uy, r: 22, name: 'the force, F = ' + fmt(Fv, 1) + ' N, square to the cord' },
        { x: mx + ox + La * ux / 2, y: my + oy + La * uy / 2, r: 22, name: 'the acceleration along the path, a = ' + fmt(a, 1) + ' m/s²' + (a * KA > AMAX ? ' (arrow held short)' : '') });
    }
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = pmr; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(mx, my, 16, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    /* the key and the steps of the derivation, one row each: a sample of what is drawn, what it is, and its value */
    const row = (y, sample, label, value, color) => { sample(PX - 60, y + 16); reading(ctx, PX, y, label, value, color); };
    row(128, (x, y) => arrow(ctx, x, y, x + 44, y, fc, 6), 'the force, kept square to the cord', 'F = ' + fmt(Fv, 1) + ' N', fc);
    row(236, (x, y) => arrow(ctx, x, y, x + 44, y, ac, 4), 'the acceleration along the path', 'a = F/m = ' + fmt(a, 1) + ' m/s²', ac);
    row(344, (x, y) => line(ctx, x, y, x + 44, y, pc, 9), 'distance gone in ' + fmt(t, 2) + ' s, the same on any cord', 's = ½at² = ' + fmt(dist, 2) + ' m', pc);
    row(452, (x, y) => { ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.16); ctx.strokeStyle = alpha(PAL.ink, 0.7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 2, y + 14); ctx.arc(x + 2, y + 14, 40, -0.9, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); },
      'the angle that distance is on this cord', 'θ = s/r = ' + fmt(ang, 2) + ' rad', PAL.ink);
    row(560, () => {}, 'so the angular acceleration is', 'α = a/r = ' + fmt(al, al < 10 ? 2 : 1) + ' rad/s²', gc);
    topline(ctx, Fv === 0 ? 'With no force on it the mass stays where it is.'
      : t < 1e-9 ? 'From rest, the force starts the mass along its path at ' + fmt(a, 1) + ' m/s².'
      : 'In ' + fmt(t, 2) + ' s the mass has gone ' + fmt(dist, 2) + ' m along its path, which is ' + fmt(ang, 2) + ' rad on a ' + fmt(r, 2) + ' m cord.');
    tex(d.readout, `\\ktau = \\kr\\kF = (${fmt(r, 2)}\\ \\text{m})(${fmt(Fv, 1)}\\ \\text{N}) = ${fmt(tau, 2)}\\ \\text{N}\\cdot\\text{m} \\\\ \\ktau = \\km\\kr^2\\kalpha = (${fmt(m, 2)}\\ \\text{kg})(${fmt(r, 2)}\\ \\text{m})^2(${fmt(al, al < 10 ? 2 : 1)}\\ \\text{rad/s}^2) = ${fmt(tau, 2)}\\ \\text{N}\\cdot\\text{m}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T / 5), draw });
})();

/* =====================================================================
   FIGURE 10.12: the ten rotational inertias. All ten are listed in the
   book's order with a bar each: the body's moment of inertia as a share
   of what the same mass would have with all of it at the point farthest
   from the axis. The body chosen from the dropdown is drawn from a locked
   view with its axis, and its formula is worked in the readout. The mass
   is the example's 50.0 kg throughout: it scales every body alike and
   moves no bar. Still: a body and its axis have no time in them.
===================================================================== */
(function () {
  const d = sim('sim-inertias', 700);
  const SHAPES = [
    { value: 'hoop-axis', short: 'Hoop, cylinder axis', sent: 'A hoop about its axis', mk: '\\mk{I}{\\kI} = \\mk{M}{\\kM}\\mk{R}{\\kR^2}', label: 'Hoop about cylinder axis', ktex: '\\kI = \\kM\\kR^2', uses: { R: true } , I: (M, R) => M * R * R, far: (R) => R },
    { value: 'annular', short: 'Annular cylinder, cylinder axis', sent: 'A ring about its axis', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{2}}\\mk{M}{\\kM}\\mk{R}{(R_1^2 + R_2^2)}', label: 'Annular cylinder (or ring) about cylinder axis', ktex: '\\kI = \\frac{\\kM}{2}(R_1^2 + R_2^2)', uses: { R: true, R1: true }, I: (M, R, l, R1) => 0.5 * M * (R1 * R1 + R * R), far: (R) => R },
    { value: 'disk-axis', short: 'Solid cylinder, cylinder axis', sent: 'A solid cylinder about its axis', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{2}}\\mk{M}{\\kM}\\mk{R}{\\kR^2}', label: 'Solid cylinder (or disk) about cylinder axis', ktex: '\\kI = \\frac{1}{2}\\kM\\kR^2', uses: { R: true }, I: (M, R) => 0.5 * M * R * R, far: (R) => R },
    { value: 'disk-diameter', short: 'Solid cylinder, central diameter', sent: 'A solid cylinder about a central diameter', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{4}}\\mk{M}{\\kM}\\mk{R}{\\kR^2} + \\mk{c2}{\\frac{1}{12}}\\mk{M2}{\\kM}\\mk{L}{\\ell^2}', label: 'Solid cylinder (or disk) about central diameter', ktex: '\\kI = \\frac{1}{4}\\kM\\kR^2 + \\frac{1}{12}\\kM\\ell^2', uses: { R: true, l: true }, I: (M, R, l) => M * R * R / 4 + M * l * l / 12, far: (R, l) => Math.hypot(R, l / 2) },
    { value: 'rod-center', short: 'Thin rod, axis through center', sent: 'A thin rod about its center', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{12}}\\mk{M}{\\kM}\\mk{L}{\\ell^2}', label: 'Thin rod about axis through center, perpendicular to length', ktex: '\\kI = \\frac{1}{12}\\kM\\ell^2', uses: { l: true }, I: (M, R, l) => M * l * l / 12, far: (R, l) => l / 2 },
    { value: 'rod-end', short: 'Thin rod, axis through one end', sent: 'A thin rod about one end', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{3}}\\mk{M}{\\kM}\\mk{L}{\\ell^2}', label: 'Thin rod about axis through one end, perpendicular to length', ktex: '\\kI = \\frac{1}{3}\\kM\\ell^2', uses: { l: true }, I: (M, R, l) => M * l * l / 3, far: (R, l) => l },
    { value: 'sphere', short: 'Solid sphere, any diameter', sent: 'A solid sphere about a diameter', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{2}{5}}\\mk{M}{\\kM}\\mk{R}{\\kR^2}', label: 'Solid sphere about any diameter', ktex: '\\kI = \\frac{2}{5}\\kM\\kR^2', uses: { R: true }, I: (M, R) => 0.4 * M * R * R, far: (R) => R },
    { value: 'shell', short: 'Thin spherical shell, any diameter', sent: 'A thin spherical shell about a diameter', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{2}{3}}\\mk{M}{\\kM}\\mk{R}{\\kR^2}', label: 'Thin spherical shell about any diameter', ktex: '\\kI = \\frac{2}{3}\\kM\\kR^2', uses: { R: true }, I: (M, R) => (2 / 3) * M * R * R, far: (R) => R },
    { value: 'hoop-diameter', short: 'Hoop, any diameter', sent: 'A hoop about a diameter', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{2}}\\mk{M}{\\kM}\\mk{R}{\\kR^2}', label: 'Hoop about any diameter', ktex: '\\kI = \\frac{1}{2}\\kM\\kR^2', uses: { R: true }, I: (M, R) => 0.5 * M * R * R, far: (R) => R },
    { value: 'slab', short: 'Slab, axis through center', sent: 'A slab about the axis through its center', mk: '\\mk{I}{\\kI} = \\mk{c}{\\frac{1}{12}}\\mk{M}{\\kM}\\mk{R}{(a^2 + b^2)}', label: 'Slab about perpendicular axis through center', ktex: '\\kI = \\frac{1}{12}\\kM(a^2 + b^2)', uses: { R: true, l: true }, I: (M, R, l) => M * (l * l + R * R) / 12, far: (R, l) => Math.hypot(R / 2, l / 2) },
  ];
  const shape = select(d.controls, { label: '\\text{the body}', options: SHAPES.map((s) => ({ value: s.value, label: s.label })), value: 'disk-axis', aria: 'the shape and the axis it turns about', onInput: hold });
  const Rs = ctl(d.controls, { label: '\\kR,\\ b', cls: 'position', min: 0.25, max: 2, step: 0.05, value: 1.5, unit: 'm', dec: 2, aria: 'the radius of the body, the slab’s width b or the outer radius of the ring' });
  const ls = ctl(d.controls, { label: '\\ell,\\ a', cls: '', min: 0.25, max: 3, step: 0.05, value: 1, unit: 'm', dec: 2, aria: 'the length of the body or the slab’s length a' });
  const R1s = ctl(d.controls, { label: 'R_1', cls: 'position', min: 0.05, max: 1.9, step: 0.05, value: 1, unit: 'm', dec: 2, aria: 'the inner radius of the ring' });
  const cur = () => SHAPES.find((s) => s.value === shape.value);
  const formula = el('div');
  d.readout.append(formula);
  /* the sliders a formula has no use for are held (root rule 24.6) */
  function hold() { const u = cur().uses; Rs.disable(!u.R); ls.disable(!u.l); R1s.disable(!u.R1); }
  hold();
  /* the locked view: one viewpoint above and to the right of the body, as the book draws each shape */
  const M = 50, YAW = 0.62, PITCH = 0.42, DIST = 3400, CX = 350, CY = 410, S = 115;      /* 1 m of body is 115 canvas units; the mass is the merry-go-round's 50.0 kg */
  const fI = (v) => fmt(v, v < 100 ? 2 : 1);
  const V = view({ yaw: YAW, pitch: PITCH, dist: DIST, cx: CX, cy: CY });
  const EYE = [DIST * Math.sin(YAW) * Math.cos(PITCH), DIST * Math.sin(PITCH), DIST * Math.cos(YAW) * Math.cos(PITCH)];
  const dist2 = (p) => Math.hypot(p[0] - EYE[0], p[1] - EYE[1], p[2] - EYE[2]);
  /* n points round a circle of radius r about the centre c in the plane spanned by the unit vectors u and v */
  const ring = (c, u, v, r, n = 56) => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU; return [c[0] + r * (u[0] * Math.cos(a) + v[0] * Math.sin(a)), c[1] + r * (u[1] * Math.cos(a) + v[1] * Math.sin(a)), c[2] + r * (u[2] * Math.cos(a) + v[2] * Math.sin(a))]; });
  /* the convex hull of projected points, so a cylinder's side is one silhouette */
  function hull(pts) {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
  const neg = (v) => [-v[0], -v[1], -v[2]];
  /* a solid cylinder from centre a to centre b (world), radius r, with u and v spanning its end planes */
  function cylinder(ctx, a, b, r, u, v, axisN, open) {
    const ra = ring(a, u, v, r), rb = ring(b, u, v, r);
    face(ctx, hull(ra.concat(rb).map(V.P)), 0.16 + 0.1 * (1 - Math.abs(axisN[1])), 2.5);
    const nearA = dist2(a) < dist2(b), n = nearA ? neg(axisN) : axisN;      /* the cap the camera sees, and its outward normal */
    face(ctx, (nearA ? ra : rb).map(V.P), open ? null : V.shade(n), 3);
  }
  /* a sphere: a filled disc of the projected radius, shaded from the lamp's side */
  function sphere(ctx, c, r, hollow) {
    const q = V.P(c), rp = (r * DIST) / dist2(c);
    ctx.save(); ctx.beginPath(); ctx.arc(q[0], q[1], rp, 0, TAU);
    const g = ctx.createRadialGradient(q[0] - rp * 0.35, q[1] - rp * 0.4, rp * 0.1, q[0], q[1], rp);
    g.addColorStop(0, hollow ? alpha(PAL.ink, 0.06) : PAL.soft); g.addColorStop(1, alpha(PAL.ink, hollow ? 0.22 : 0.42));
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    if (hollow) { ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = alpha(PAL.ink, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(q[0], q[1], rp, rp * 0.36, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    return rp;
  }
  /* a hoop: a thick stroked ring of radius r about c in the plane of u and v */
  function hoop(ctx, c, u, v, r) {
    const pts = ring(c, u, v, r, 72).map(V.P);
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = alpha(PAL.panel, 0.35); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  }
  /* a box centred on the origin with half sizes hx, hy, hz: the three faces the camera sees */
  function box(ctx, hx, hy, hz) {
    const P = (x, y, z) => V.P([x * hx, y * hy, z * hz]);
    const faces = [
      { n: [0, 1, 0], pts: [P(-1, 1, -1), P(1, 1, -1), P(1, 1, 1), P(-1, 1, 1)] },
      { n: [1, 0, 0], pts: [P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), P(1, -1, 1)] },
      { n: [0, 0, 1], pts: [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)] },
    ];
    faces.forEach((f) => face(ctx, f.pts, V.shade(f.n), 3));
  }
  /* the axis of rotation: a dashed line through the body, drawn under it and then again above its top */
  function axis(ctx, top, bottom) {
    const a = V.P([0, top, 0]), b = V.P([0, bottom, 0]);
    a[1] = Math.max(a[1], 124);                                             /* the axis stops under the headline */
    line(ctx, a[0], a[1], b[0], b[1], PAL.muted, 3, [10, 10]);
    text(ctx, 'axis', a[0] + 14, a[1] + 14, PAL.ink, { size: 22, weight: 600, bg: alpha(PAL.panel, 0.9) });
    return a;
  }
  function axisOver(ctx, top, y) { const a = V.P([0, top, 0]), b = V.P([0, y, 0]); a[1] = Math.max(a[1], 124); line(ctx, a[0], a[1], b[0], b[1], PAL.muted, 3, [10, 10]); }
  function draw() {
    const { ctx } = begin(d.c);
    const pc = C('position'), ic = C('rotational-inertia');
    const s = cur(), R = Rs.v, l = ls.v;
    if (s.uses.R1 && R1s.v >= R) R1s.set(Math.max(0.05, R - 0.05));        /* the hole stays inside the ring */
    const R1 = R1s.v;
    const I = s.I(M, R, l, R1), far = s.far(R, l), ref = M * far * far, share = I / ref;
    const r = R * S, L = l * S, r1 = R1 * S, labs = [];
    const dim = (p, str) => labs.push([V.P(p), str]);
    /* the body and its axis, one shape at a time; the axis is always vertical */
    function body(v, dim) {
    let top = 0;
    switch (v) {
      case 'hoop-axis': top = 0; axis(ctx, 1.9 * r + 80, -1.2 * r - 40); hoop(ctx, [0, 0, 0], X, Z, r); dim([r, 0, 0], 'R = ' + fmt(R, 2) + ' m'); axisOver(ctx, 1.9 * r + 80, 0); break;
      case 'hoop-diameter': top = r; axis(ctx, 1.3 * r + 80, -1.2 * r - 40); hoop(ctx, [0, 0, 0], X, Y, r); dim([r, 0, 0], 'R = ' + fmt(R, 2) + ' m'); axisOver(ctx, 1.3 * r + 80, r); break;
      case 'annular': { const h = Math.max(40, 0.45 * r); top = h / 2; axis(ctx, h / 2 + 1.1 * r + 80, -h / 2 - 1.1 * r - 40);
        cylinder(ctx, [0, -h / 2, 0], [0, h / 2, 0], r, X, Z, Y, true);
        /* the top face is an annulus, and the hole shows its inner wall */
        const outer = ring([0, h / 2, 0], X, Z, r).map(V.P), inner = ring([0, h / 2, 0], X, Z, r1).map(V.P), innerLow = ring([0, -h / 2, 0], X, Z, r1).map(V.P);
        ctx.save(); ctx.beginPath(); inner.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
        face(ctx, hull(inner.concat(innerLow)), 0.34, 0); ctx.restore();
        ctx.save(); ctx.beginPath(); outer.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
        inner.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
        ctx.fillStyle = PAL.soft; ctx.fill('evenodd'); ctx.fillStyle = alpha(PAL.ink, V.shade(Y)); ctx.fill('evenodd');
        ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        dim([r, h / 2, 0], 'R_2 = ' + fmt(R, 2) + ' m'); dim([-r1 * 0.7, h / 2, r1 * 0.7], 'R_1 = ' + fmt(R1, 2) + ' m'); axisOver(ctx, h / 2 + 1.1 * r + 80, h / 2); break; }
      case 'disk-axis': { const h = Math.max(36, 0.3 * r); top = h / 2; axis(ctx, h / 2 + 1.1 * r + 80, -h / 2 - 1.1 * r - 40); cylinder(ctx, [0, -h / 2, 0], [0, h / 2, 0], r, X, Z, Y, false); dim([r, h / 2, 0], 'R = ' + fmt(R, 2) + ' m'); axisOver(ctx, h / 2 + 1.1 * r + 80, h / 2); break; }
      case 'disk-diameter': top = r; axis(ctx, r + 120, -r - 40); cylinder(ctx, [-L / 2, 0, 0], [L / 2, 0, 0], r, Y, Z, X, false); dim([L / 2 + 10, -r, 0], 'R = ' + fmt(R, 2) + ' m'); dim([0, -r - 24, r], 'ℓ = ' + fmt(l, 2) + ' m'); axisOver(ctx, r + 120, r); break;
      case 'rod-center': top = 12; axis(ctx, 160, -80); cylinder(ctx, [-L / 2, 0, 0], [L / 2, 0, 0], 12, Y, Z, X, false); dim([0, -40, 14], 'ℓ = ' + fmt(l, 2) + ' m'); axisOver(ctx, 160, 12); break;
      case 'rod-end': top = 12; axis(ctx, 160, -80); cylinder(ctx, [0, 0, 0], [L, 0, 0], 12, Y, Z, X, false); dim([L / 2, -40, 14], 'ℓ = ' + fmt(l, 2) + ' m'); axisOver(ctx, 160, 12); break;
      case 'sphere': case 'shell': { top = r; axis(ctx, r + 120, -r - 40); const rp = sphere(ctx, [0, 0, 0], r, v === 'shell'); dim.raw([CX + rp + 4, CY + 10], 'R = ' + fmt(R, 2) + ' m'); axisOver(ctx, r + 120, r); break; }
      case 'slab': top = 8; axis(ctx, 170, -90); box(ctx, L / 2, 8, r / 2); dim([0, -30, r / 2 + 10], 'a = ' + fmt(l, 2) + ' m'); dim([L / 2 + 10, -30, 0], 'b = ' + fmt(R, 2) + ' m'); axisOver(ctx, 170, 8); break;
    }
    }
    /* a change of body fades the old one out and the new one in, each with a slight drop: the shapes do
       not stand for one another, so none bends into the next */
    const shown = shape.from === s.value ? [s.value] : [shape.from, s.value];
    for (const v of shown) {
      const [ox, oy] = shape.off(v, [0, 28]), live = v === s.value;
      const put = (pp, str) => { if (live) dim(pp, str); };
      put.raw = (q, str) => { if (live) labs.push([q, str]); };
      ctx.save(); ctx.globalAlpha = shown.length === 1 ? 1 : shape.a(v); ctx.translate(ox, oy); body(v, put); ctx.restore();
    }
    labs.forEach(([p, str]) => text(ctx, str, Math.min(600, Math.max(40, p[0] + 16)), Math.min(680, Math.max(130, p[1] + 22)), pc, { size: 22, weight: 600, bg: alpha(PAL.panel, 0.9) }));
    /* the ten bodies in the book's order, each with its share of the same mass put all at the farthest point; the chosen one is marked */
    const NX = 742, BL = 1124, BR = 1318, Y0 = 196, DY = 50;
    text(ctx, 'moment of inertia, as a share of the same', NX, 122, PAL.muted, { size: 19 });
    text(ctx, 'mass with all of it farthest from the axis', NX, 146, PAL.muted, { size: 19 });
    line(ctx, BR, Y0 - 30, BR, Y0 + 9 * DY + 22, alpha(PAL.ink, 0.35), 2);
    text(ctx, '100%', BR, Y0 - 38, PAL.muted, { size: 17, align: 'center' });
    SHAPES.forEach((b, i) => {
      const y = Y0 + i * DY, on = b === s, f = b.far(R, l), sh = b.I(M, R, l, R1) / (M * f * f);
      if (on) { ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.07); ctx.beginPath(); ctx.roundRect(NX - 14, y - 23, 1400 - NX + 6, 46, 6); ctx.fill(); ctx.restore(); }
      text(ctx, b.short, NX, y, on ? PAL.ink : PAL.muted, { size: 19, weight: on ? 600 : 400, base: 'middle' });
      ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.08); ctx.fillRect(BL, y - 10, BR - BL, 20); ctx.fillStyle = alpha(ic, on ? 0.95 : 0.4); ctx.fillRect(BL, y - 10, (BR - BL) * Math.min(1, sh), 20); ctx.restore();
      text(ctx, fmt(100 * sh, 0) + '%', BR + 10, y, on ? ic : PAL.muted, { size: 19, weight: on ? 600 : 400, base: 'middle' });
    });
    topline(ctx, s.sent + ' has a moment of inertia of ' + fI(I) + ' kg·m², ' + fmt(100 * share, 0) + '% of what its 50.0 kg would have all ' + fmt(far, 2) + ' m from the axis.');
    const nums = s.value === 'annular' ? `\\frac{${fmt(M, 1)}\\ \\text{kg}}{2}\\left[(${fmt(R1, 2)}\\ \\text{m})^2 + (${fmt(R, 2)}\\ \\text{m})^2\\right]`
      : s.value === 'disk-diameter' ? `\\frac{(${fmt(M, 1)}\\ \\text{kg})(${fmt(R, 2)}\\ \\text{m})^2}{4} + \\frac{(${fmt(M, 1)}\\ \\text{kg})(${fmt(l, 2)}\\ \\text{m})^2}{12}`
      : s.value === 'slab' ? `\\frac{(${fmt(M, 1)}\\ \\text{kg})\\left[(${fmt(l, 2)}\\ \\text{m})^2 + (${fmt(R, 2)}\\ \\text{m})^2\\right]}{12}`
      : s.uses.l ? `${s.value === 'rod-center' ? '\\frac{1}{12}' : '\\frac{1}{3}'}(${fmt(M, 1)}\\ \\text{kg})(${fmt(l, 2)}\\ \\text{m})^2`
      : `${s.ktex.split('= ')[1].split('\\kM')[0]}(${fmt(M, 1)}\\ \\text{kg})(${fmt(R, 2)}\\ \\text{m})^2`;
    F.morph(formula, `${s.mk} = \\mk{n}{${nums}} = \\mk{v}{${fI(I)}}\\ \\text{kg}\\cdot\\text{m}^2`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 10.13: the father pushing the merry-go-round of Example 10.7,
   seen from above. The push is the example's 250 N at the rim of the
   50.0 kg, 1.50 m platform; the two sliders are the child's mass and how
   far out she sits. A stacked bar adds her mr² to the platform's ½MR²,
   and the graph runs the same push on the empty platform (dashed) and
   the loaded one. Moving: the discussion times the push at 2.00 s, so
   the platform spins up from rest for 2.00 s and holds.
===================================================================== */
(function () {
  const d = sim('sim-merry-go-round', 700);
  const mc = ctl(d.controls, { label: '\\km_{\\text{child}}', cls: 'mass', min: 0, max: 40, step: 0.5, value: 18, unit: 'kg', dec: 1, onInput: reset, aria: 'the mass of the child, zero when no one is on the platform',
    specials: [{ at: 0, label: 'no child' }] });
  const rc = ctl(d.controls, { label: '\\kr_{\\text{c}}', cls: 'position', min: 0, max: 1.5, step: 0.05, value: 1.25, unit: 'm', dec: 2, onInput: reset, aria: 'the distance from the center to the child' });
  /* 1 m is 150 units; the graph is fixed at 0 to 2.00 s and 0 to 15 rad/s, just past the empty platform's 13.3 rad/s; the bar runs to
     150 kg·m², just past the 146.25 a 40 kg child at the rim gives */
  const FP = 250, MP = 50, R = 1.5, T = 2, CX = 330, CY = 392, S = 150, RP = R * S, FL = 190, BOX = { l: 850, r: 1340, t: 150, b: 430 }, WMAX = 15, BAR = { l: 850, r: 1340, y: 548, top: 150 };
  const TAUP = R * FP, ID = 0.5 * MP * R * R, AL0 = TAUP / ID;
  const { formula } = F.readout(d);
  const cy = cycle(() => T, 1.2);
  function reset() { cy.reset(); }
  let childAt = { x: 0, y: 0 };
  hover(d.stage, () => (mc.v > 0 ? [{ x: childAt.x, y: childAt.y, r: 26, name: 'the child, ' + fmt(mc.v, 1) + ' kg at ' + fmt(rc.v, 2) + ' m from the center' }] : []));
  function draw() {
    const { ctx, H } = begin(d.c);
    const fc = C('force'), pc = C('position'), ic = C('rotational-inertia'), ac = C('angular-acceleration'), wc = C('angular-rate'), tc = C('time');
    const loaded = mc.v > 0, Ic = mc.v * rc.v * rc.v, I = ID + Ic, al = TAUP / I, t = cy.now(), th = 0.5 * al * t * t, w = al * t;
    const L = labeller(ctx, H); L.block(0, 0, 1400, 80); L.block(BOX.l - 90, 0, 1400, H); L.block(CX - 190, CY + RP - 18, CX + FL + 160, H);   /* the headline, the graph, and the father with his push */
    /* the platform from above, its four handrails turning counterclockwise, and the child on it */
    const gr = F.ref('merry-go-round'), chr = F.ref('child'), far = F.ref('father');
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = gr; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(CX, CY, RP, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = PAL.muted; ctx.lineWidth = 4;
    for (let k = 0; k < 4; k++) { const a = -th + 0.5 + (k / 4) * TAU; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(CX + (RP - 10) * Math.cos(a), CY + (RP - 10) * Math.sin(a)); ctx.stroke(); }
    ctx.restore();
    const a0 = -th + 0.5 + Math.PI; line(ctx, CX, CY, CX + (RP - 10) * Math.cos(a0), CY + (RP - 10) * Math.sin(a0), gr, 6);   /* one rail marked so the turn can be followed */
    /* the radius, from the center to where the father pushes */
    const ex = CX, ey = CY + RP;
    line(ctx, CX, CY, ex, ey, pc, 3, [6, 8]);
    text(ctx, 'R = 1.50 m', CX + 16, CY + RP * 0.62, pc, { size: 22, weight: 600, bg: alpha(PAL.soft, 0.9) }); L.block(CX + 8, CY + RP * 0.62 - 24, CX + 150, CY + RP * 0.62 + 8);
    dot(ctx, CX, CY, gr, true, 9);
    if (loaded) {
      const ca = -th + 0.31, cx = CX + rc.v * S * Math.cos(ca), cyy = CY + rc.v * S * Math.sin(ca);
      childAt = { x: cx, y: cyy };
      if (rc.v > 0.1) line(ctx, CX, CY, cx, cyy, pc, 3, [4, 8]);
      F.personTop(ctx, cx, cyy, 0.9, ca + Math.PI / 2, chr);                /* the child faces the way the platform carries her; she starts at the right, so the example's 8.89 rad leaves her on the far side from the father */
      const rx = cx - CX, ry = cyy - CY, rl = Math.hypot(rx, ry), out = rl > 1;
      L.add(rc.v > 0 ? 'child, ' + fmt(rc.v, 2) + ' m out' : 'child, at the center', cx, cyy, out ? rx / rl : 0, out ? ry / rl : -1, chr, 21, 34);
    } else text(ctx, 'no one is on the platform', CX, CY - 70, PAL.muted, { size: 21, align: 'center', bg: alpha(PAL.soft, 0.9) });
    /* the father's push at the rim, along it: to the right at the near edge, which turns the platform counterclockwise */
    arrow(ctx, ex, ey, ex + FL, ey, fc, 6);
    text(ctx, 'F = 250 N', ex + FL + 14, ey + 8, fc, { size: 23, weight: 600 });
    const fx = ex - 62, fy = ey + 36, fh = Math.atan2(ey - fy, ex - fx);
    F.personTop(ctx, fx, fy, 1.05, fh, far, [{ x: ex - 16, y: ey + 11 }, { x: ex - 3, y: ey + 3 }]);
    text(ctx, 'father', fx - 44, fy + 10, far, { size: 22, align: 'right' });
    turnArc(ctx, CX, CY, RP + 34, ac, -Math.PI / 2);
    L.add('α = ' + fmt(al, 2) + ' rad/s²', CX + (RP + 34) * Math.cos(-0.82), CY + (RP + 34) * Math.sin(-0.82), 0.8, -0.3, ac, 23, 22);
    L.flush();
    /* the angular velocity against time: the empty platform dashed, this one solid up to now */
    const g = axes(ctx, BOX, [0, T], [0, WMAX], { xl: 't (s)', xc: tc, yl: 'ω (rad/s)', yc: wc, nx: 4, ny: 3, fx: (v) => fmt(v, 1) });
    if (loaded) F.plot(ctx, g, (s) => AL0 * s, alpha(wc, 0.6), { w: 3, dash: [10, 10] });
    if (t > 1e-3) F.plot(ctx, g, (s) => al * s, wc, { w: 5, x: [0, t] });
    F.legend(ctx, g, loaded ? [{ s: 'with the child', color: wc, w: 5 }, { s: 'empty platform', color: alpha(wc, 0.6), w: 3, dash: [10, 10] }] : [{ s: 'empty platform', color: wc, w: 5 }], { corner: 'tl', size: 19 });
    if (loaded && (AL0 - al) * T > 2.4) text(ctx, '13.3 rad/s', BOX.r, g.Y(AL0 * T) - 14, alpha(wc, 0.75), { size: 20, align: 'right' });
    const p = pinned(ctx, BOX, g.X, g.Y, t, w, wc);
    if (t > 0.05) line(ctx, p.x, p.y, p.x, BOX.b, tc, 2, [4, 8]);
    const wl = 'ω = ' + fmt(w, w < 9.995 ? 2 : 1) + ' rad/s';
    if (p.x > BOX.r - 190) text(ctx, wl, p.x - 14, p.y - 16, wc, { size: 21, weight: 600, align: 'right', bg: alpha(PAL.panel, 0.85) });
    else text(ctx, wl, p.x + 16, p.y + 30, wc, { size: 21, weight: 600, bg: alpha(PAL.panel, 0.85) });
    /* the moment of inertia as a sum: the platform's part, then the child's */
    const bx = (v) => BAR.l + ((BAR.r - BAR.l) * v) / BAR.top;
    F.rich(ctx, ['moment of inertia about the center, ', ['I = ' + fmt(I, 2) + ' kg·m²', ic]], BAR.l, BAR.y - 16, { size: 21 });
    ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.08); ctx.fillRect(BAR.l, BAR.y, BAR.r - BAR.l, 28);
    ctx.fillStyle = alpha(ic, 0.4); ctx.fillRect(BAR.l, BAR.y, bx(ID) - BAR.l, 28); ctx.fillStyle = alpha(ic, 0.95); ctx.fillRect(bx(ID), BAR.y, bx(I) - bx(ID), 28); ctx.restore();
    F.legend(ctx, { l: BAR.l - 12, r: BAR.r, t: BAR.y + 30, b: BAR.y + 130 }, [{ s: 'platform, ½MR² = ' + fmt(ID, 2) + ' kg·m²', color: alpha(ic, 0.4), kind: 'swatch' }].concat(loaded ? [{ s: 'child, mr_c² = ' + fmt(Ic, 2) + ' kg·m²', color: alpha(ic, 0.95), kind: 'swatch' }] : []), { corner: 'tl', panel: false, size: 20 });
    const who = loaded ? 'With the ' + fmt(mc.v, 1) + ' kg child ' + fmt(rc.v, 2) + ' m from the center, the platform' : 'With no one on it, the platform';
    topline(ctx, t < 1e-9 ? who + ' is at rest and the push is about to start it turning.' : who + ' turns at ' + fmt(w, w < 9.995 ? 2 : 1) + ' rad/s after ' + fmt(t, 2) + ' s.');
    /* with no child the child's term leaves the sum, and the example's part (a) is what remains */
    const child = loaded ? ' + \\mk{c}{\\km\\kr_{\\text{c}}^2}' : '', childN = loaded ? `(\\mk{dn}{${fmt(ID, 2)}} + \\mk{cn}{${fmt(Ic, 2)}})` : `\\mk{dn}{${fmt(ID, 2)}}`;
    F.morph(formula, `\\mk{a}{\\kalpha} = \\frac{\\mk{t}{\\ktau}}{\\mk{i}{\\kI}} = \\frac{\\mk{rf}{\\kR\\kF}}{\\mk{d}{\\frac{1}{2}\\kM\\kR^2}${child}} = \\frac{\\mk{tn}{375}\\ \\text{N}\\cdot\\text{m}}{${childN}\\ \\text{kg}\\cdot\\text{m}^2} = \\mk{an}{${fmt(al, 2)}}\\ \\text{rad/s}^2 \\\\ \\kw = \\kalpha\\kt = (\\mk{an2}{${fmt(al, 2)}}\\ \\text{rad/s}^2)(2.00\\ \\text{s}) = \\mk{wn}{${fmt(al * T, al * T < 9.995 ? 2 : 1)}}\\ \\text{rad/s}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T / 5), draw });
})();
};
