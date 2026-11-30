/* Figures for section 10.2 Kinematics of Rotational Motion. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.2'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, hbracket, axes, pinned, plot, shade, rich, measure, hover } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the figures ---------- */
const TAU = 2 * Math.PI;
const sgn = (v) => (v < 0 ? '−' : '');
/* three significant figures, never in exponent form */
const sig3 = (x) => { if (Math.abs(x) < 1e-9) return '0'; const s = Math.abs(x).toPrecision(3); return sgn(x) + (s.includes('e') || Math.abs(x) >= 1000 ? String(Math.round(Number(s))) : s); };
/* a curved arrow about (cx, cy) at radius R from angle a0 through sweep radians; positive sweep is clockwise on the canvas */
function arcArrow(ctx, cx, cy, R, a0, sweep, color, w = 4) {
  const a1 = a0 + sweep, cw = sweep > 0;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1, !cw); ctx.stroke(); ctx.restore();
  const back = a1 - (cw ? 1 : -1) * (14 / R);
  arrow(ctx, cx + R * Math.cos(back), cy + R * Math.sin(back), cx + R * Math.cos(a1), cy + R * Math.sin(a1), color, w);
}
/* a filled disc with a stroke */
function disc(ctx, cx, cy, R, fill, stroke, w = 3) {
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); } ctx.restore();
}
/* two significant figures, as Example 10.6 states its givens and its answer */
const sig2 = (x) => (Math.abs(x) < 1e-9 ? '0' : Math.abs(x) >= 100 ? String(Math.round(x)) : sgn(x) + Math.abs(x).toPrecision(2));
/* the fly: a body and two wings in color, about 30 units long */
function fly(ctx, x, y, heading, color, halo) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(heading); ctx.fillStyle = color; ctx.strokeStyle = halo; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.ellipse(0, 0, 19, 10, 0, 0, TAU); ctx.stroke(); ctx.fill();
  ctx.beginPath(); ctx.arc(21, 0, 8, 0, TAU); ctx.stroke(); ctx.fill();
  ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.ellipse(-7, -15, 20, 8, -0.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-7, 15, 20, 8, 0.5, 0, TAU); ctx.fill();
  ctx.restore();
}

/* =====================================================================
   FIGURE 10.7: the fishing reel of Examples 10.3 and 10.4, seen along its
   axle. It turns counterclockwise, as the book draws it, so the line leaves
   the bottom of the spool toward the right, along a scale of metres. Beside
   the reel the book's two families of quantities stand as two columns, and
   below, the reel's ω against t stands beside the line's v against t: the
   second is the first scaled by r, and their areas are θ and x.
   Axes fixed: 0 to 3 s (the time slider's maximum), 0 to 500 rad/s (the
   book's 220 rad/s near the middle) and 0 to 30 m/s (500 rad/s at the
   largest radius, 6 cm, so the two graphs match there); the scale of line
   runs 0 to 20 m. Values beyond are pinned.
===================================================================== */
(function () {
  const d = sim('sim-reel', 860);
  const al = ctl(d.controls, { label: '\\kalpha', cls: 'angular-acceleration', min: -300, max: 150, step: 5, value: 110, unit: 'rad/s²', dec: 0, onInput: reset, aria: 'angular acceleration', detents: [-300, 0, 110] });
  const w0 = ctl(d.controls, { label: '\\kwo', cls: 'angular-rate', min: 0, max: 220, step: 5, value: 0, unit: 'rad/s', dec: 0, onInput: reset, aria: 'initial angular velocity', detents: [0, 220] });
  const tt = ctl(d.controls, { label: '\\kt', cls: 'time', min: 0.5, max: 3, step: 0.05, value: 2, unit: 's', dec: 2, onInput: reset, aria: 'time the acceleration lasts' });
  const rr = ctl(d.controls, { label: '\\kr', cls: 'position', min: 2.5, max: 6, step: 0.05, value: 4.5, unit: 'cm', dec: 2, onInput: reset, aria: 'radius of the reel' });
  /* the motion: ω = ω0 + αt until a brake stops the reel, after which it stays at rest */
  const model = () => {
    const a = al.v, o0 = w0.v, T = tt.v, idle = o0 === 0 && a <= 0, ts = a < 0 && o0 > 0 ? -o0 / a : Infinity, stop = idle ? 0 : Math.min(T, ts);
    const om = (s) => (idle ? 0 : s < stop ? o0 + a * s : ts <= T ? 0 : o0 + a * s);
    const th = (s) => { const u = Math.min(s, stop); return o0 * u + 0.5 * a * u * u; };
    return { a, o0, T, ts, stop, om, th, braked: ts <= T, idle };
  };
  const cy = cycle(() => tt.v, 2);
  function reset() { cy.reset(); }
  const CX = 230, LY = 380, K = 54.5, XE = CX + 20 * K;   /* the reel's axle, the level the line runs at, units per metre of line */
  const geom = () => { const Rd = rr.v * 22; return { Rd, Rf: Rd + 18, cyy: LY - Rd }; };
  hover(d.stage, () => {
    const { Rd, Rf, cyy } = geom(), m = model(), x = (rr.v / 100) * m.th(cy.now());
    return [{ x: CX, y: cyy, r: Rf, name: 'the reel' }, { x: CX + Math.min(x, 20) * K, y: LY, r: 22, name: 'the end of the line' }, { x: CX, y: cyy, r: Rd * 0.3, name: 'the axle' }];
  });
  function draw() {
    const { ctx } = begin(d.c);
    const m = model(), tau = cy.now(), r = rr.v / 100, running = !m.idle && tau < m.stop;
    const om = m.om(tau), th = m.th(tau), rev = th / TAU, x = r * th, v = r * om, aNow = running || (m.a >= 0 && !m.idle) ? m.a : 0, a = r * aNow;
    const rc = F.ref('reel'), lc = F.ref('line'), anc = C('angle'), cw = C('angular-rate'), cv = C('velocity'), cp = C('position'), ca = C('acceleration'), cal = C('angular-acceleration');
    const { Rd, Rf, cyy } = geom();
    /* the scale the line runs along */
    F.strip(ctx, CX, XE, LY + 36, 40);
    F.scale(ctx, (mm) => CX + mm * K, 0, 20, 5, LY + 36, 'm');
    /* the reel: a side plate, the spool of wound line at radius r, the axle and a crank knob */
    disc(ctx, CX, cyy, Rf, PAL.soft, rc, 4);
    disc(ctx, CX, cyy, Rd, alpha(lc, 0.16), lc, 4);
    disc(ctx, CX, cyy, Rd * 0.8, null, alpha(lc, 0.3), 2);
    disc(ctx, CX, cyy, Rd * 0.6, null, alpha(lc, 0.3), 2);
    /* the knob turns counterclockwise; at speed it leaves a streak behind it, so its sense never reads backwards */
    const ka = -th, kr = Rd * 0.62, streak = Math.min(2.6, (om * m.T) / 300);
    if (streak > 0.12) for (let i = 0; i < 8; i++) { ctx.save(); ctx.strokeStyle = alpha(rc, 0.42 * (1 - i / 8)); ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(CX, cyy, kr, ka + (streak * i) / 8, ka + (streak * (i + 1)) / 8 + 0.01); ctx.stroke(); ctx.restore(); }
    line(ctx, CX, cyy, CX + kr * Math.cos(ka), cyy + kr * Math.sin(ka), rc, 6);
    disc(ctx, CX + kr * Math.cos(ka), cyy + kr * Math.sin(ka), 11, rc, PAL.panel, 2);
    disc(ctx, CX, cyy, 12, PAL.panel, rc, 4);
    /* the radius, from the axle to where the line leaves */
    line(ctx, CX, cyy, CX, LY, cp, 3);
    F.label(ctx, 'r = ' + fmt(rr.v, 2) + ' cm', CX + Rf, cyy + Rd * 0.45, { side: 'right', gap: 14, color: cp, size: 20, leader: false });
    /* the line leaves the bottom of the spool at a tangent; marks a metre apart ride along with it */
    const xe = CX + Math.min(x, 20) * K, off = x > 20;
    line(ctx, CX, LY, off ? XE + 12 : xe, LY, lc, 4);
    for (let k = 1; k <= Math.floor(x + 1e-9); k++) { const dm = x - k; if (dm <= 20 && dm > 0.02) line(ctx, CX + dm * K, LY - 8, CX + dm * K, LY + 8, lc, 2.5); }
    if (off) arrow(ctx, XE - 14, LY, XE + 16, LY, lc, 4); else dot(ctx, xe, LY, lc, true, 9);
    if (x > 0.02) hbracket(ctx, CX, xe, LY + 92, cp, off ? 'x = ' + sig3(x) + ' m, past the end of the scale' : 'x', { side: 'below' });
    /* the sense of rotation round the reel and the line's velocity along it */
    if (om > 0) { const sw = 0.5 + Math.min(om, 500) / 500 * 1.3, a0 = -Math.PI * 0.56, R = Rf + 20; arcArrow(ctx, CX, cyy, R, a0, -sw, cw, 4); text(ctx, 'ω', CX + (R + 20) * Math.cos(a0 - sw - 0.16), cyy + (R + 20) * Math.sin(a0 - sw - 0.16), cw, { size: 24, weight: 600, align: 'center' }); }
    if (v > 0) { const L = 30 + Math.min(v, 30) * 9; arrow(ctx, 620, LY - 26, 620 + L, LY - 26, cv, 4); text(ctx, 'v', 620 + L + 16, LY - 27, cv, { size: 24, weight: 600 }); }
    /* the book's two families of quantities, row against row */
    const ax = 540, bx = 1030, ry = [176, 226, 276];
    rich(ctx, ['the ', ['reel', rc], ' turns'], ax, 122, { size: 22 });
    rich(ctx, ['the ', ['line', lc], ' moves'], bx, 122, { size: 22 });
    line(ctx, ax, 144, ax + 300, 144, PAL.rule, 2); line(ctx, bx, 144, bx + 300, 144, PAL.rule, 2);
    rich(ctx, [['θ', anc], ' = ', [sig3(th) + ' rad', anc], ' = ', [sig3(rev) + ' rev', anc]], ax, ry[0], { size: 24 });
    rich(ctx, [['ω', cw], ' = ', [sig3(om) + ' rad/s', cw]], ax, ry[1], { size: 24 });
    rich(ctx, [['α', cal], ' = ', [sgn(aNow) + fmt(Math.abs(aNow), 0) + ' rad/s²', cal]], ax, ry[2], { size: 24 });
    rich(ctx, [['x', cp], ' = ', ['r', cp], ['θ', anc], ' = ', [sig3(x) + ' m', cp]], bx, ry[0], { size: 24 });
    rich(ctx, [['v', cv], ' = ', ['r', cp], ['ω', cw], ' = ', [sig3(v) + ' m/s', cv]], bx, ry[1], { size: 24 });
    rich(ctx, [['a', ca], ' = ', ['r', cp], ['α', cal], ' = ', [sgn(a) + sig3(Math.abs(a)) + ' m/s²', ca]], bx, ry[2], { size: 24 });
    ry.forEach((y) => arrow(ctx, ax + 330, y, bx - 24, y, alpha(PAL.ink, 0.4), 2.5));
    rich(ctx, ['× ', ['r', cp]], (ax + 330 + bx - 24) / 2, ry[0] - 24, { size: 20, align: 'center' });
    /* ω against t and v against t, side by side; the shaded areas are θ and x */
    const tEnd = m.idle ? 0 : Math.min(tau, m.stop);
    function graph(box, yr, ny, f, yl, cLine, cArea, areaText, valText) {
      const g = axes(ctx, box, [0, 3], yr, { xl: 't (s)', xc: C('time'), yl, yc: cLine, nx: 6, ny, fx: (s) => fmt(s, 1), fy: (s) => fmt(s, 0) });
      if (tEnd > 0) shade(ctx, g, f, 0, 0, tEnd, cArea, { alpha: 0.22 });
      plot(ctx, g, f, cLine, { x: [0, m.T] });
      const now = f(tau), stoppedNow = m.braked && !m.idle && tau >= m.ts;
      line(ctx, g.X(tau), box.b, g.X(tau), Math.max(g.Y(now), box.t), C('time'), 2, [4, 8]);
      dot(ctx, g.X(0), g.Y(Math.min(f(0), yr[1])), cLine, false, 8);
      if (m.braked && !m.idle) { dot(ctx, g.X(m.ts), g.Y(0), cLine, tau >= m.ts, 7); if (stoppedNow) text(ctx, 'stopped at ' + sig3(m.ts) + ' s', g.X(m.ts) + 14, box.b - 28, PAL.muted, { size: 17, bg: PAL.panel }); }
      const p = pinned(ctx, box, g.X, g.Y, tau, now, cLine, valText);
      if (!p.out && !stoppedNow) { const left = p.x - box.l > 150 && m.a >= 0; text(ctx, valText, p.x + (left ? -14 : 14), p.y - 24, cLine, { size: 18, weight: 600, align: left ? 'right' : 'left', bg: PAL.panel }); }
      F.legend(ctx, g, [{ s: areaText, color: cArea, kind: 'swatch' }], { corner: 'tl' });
      return g;
    }
    graph({ l: 100, r: 640, t: 580, b: 770 }, [0, 500], 5, m.om, 'ω (rad/s), the reel', cw, anc, 'θ = ' + sig3(th) + ' rad', sig3(om) + ' rad/s');
    graph({ l: 780, r: 1320, t: 580, b: 770 }, [0, 30], 3, (s) => r * m.om(s), 'v = rω (m/s), the line', cv, cp, 'x = ' + sig3(x) + ' m', sig3(v) + ' m/s');
    /* the headline */
    const stopped = m.braked && !m.idle && tau >= m.ts;
    topline(ctx, m.idle ? 'A reel at rest stays at rest unless α is positive.'
      : stopped ? 'The brake stops the reel in ' + sig3(m.ts) + ' s, after ' + sig3(rev) + ' rev and ' + sig3(x) + ' m of line.'
      : 'After ' + fmt(tau, 2) + ' s the reel has turned ' + sig3(rev) + ' rev and let out ' + sig3(x) + ' m of line, which leaves at ' + sig3(v) + ' m/s.');
    /* the readout: each of the book's lines whole, with the terms a zero ω0 cancels left out */
    const U = (n, u) => `${n}\\ \\text{${u}}`, aS = `(${sgn(m.a)}${fmt(Math.abs(m.a), 0)}\\ \\text{rad/s}^2)`, tS = `(${sig3(tEnd)}\\ \\text{s})`, z = m.o0 === 0;
    const l1 = m.idle ? `\\kw = \\kwo = 0\\ \\text{rad/s}`
      : stopped ? `\\kt = \\frac{\\kw - \\kwo}{\\kalpha} = \\frac{0 - ${U(fmt(m.o0, 0), 'rad/s')}}{${sgn(m.a)}${fmt(Math.abs(m.a), 0)}\\ \\text{rad/s}^2} = ${U(sig3(m.ts), 's')}`
      : z ? `\\kw = \\kalpha\\kt = ${aS}${tS} = ${U(sig3(om), 'rad/s')}`
      : `\\kw = \\kwo + \\kalpha\\kt = ${U(fmt(m.o0, 0), 'rad/s')} + ${aS}${tS} = ${U(sig3(om), 'rad/s')}`;
    const l2 = m.idle ? `\\ktheta = 0\\ \\text{rad}`
      : z ? `\\ktheta = \\tfrac{1}{2}\\kalpha\\kt^2 = \\tfrac{1}{2}${aS}${tS}^2 = ${U(sig3(th), 'rad')}`
      : m.a === 0 ? `\\ktheta = \\kwo\\kt = (${U(fmt(m.o0, 0), 'rad/s')})${tS} = ${U(sig3(th), 'rad')}`
      : `\\ktheta = \\kwo\\kt + \\tfrac{1}{2}\\kalpha\\kt^2 = (${U(fmt(m.o0, 0), 'rad/s')})${tS} + \\tfrac{1}{2}${aS}${tS}^2 = ${U(sig3(th), 'rad')}`;
    tex(d.readout, `${l1} \\\\ ${l2} \\\\ \\kx = \\kr\\ktheta = (${U(fmt(r, 4), 'm')})(${U(sig3(th), 'rad')}) = ${U(sig3(x), 'm')}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => tt.v / 5), draw });
})();

/* =====================================================================
   FIGURE 10.8: the fly on the microwave plate of Example 10.6, seen from
   above. Plate, pie and fly turn counterclockwise together at a steady
   angular velocity for the cooking time. Beside the plate, on one time
   axis, the distance the fly has travelled climbs by 2πr a turn while its
   displacement, the chord from where it started, comes back to zero at the
   end of every turn. Axes fixed: 0 to 2.5 min (the time slider's maximum),
   0 to 16 m (the book's 11 m, and each slider alone at its top) and 0 to
   0.4 m (twice the largest radius); values beyond are pinned.
===================================================================== */
(function () {
  const d = sim('sim-fly', 640);
  const rr = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.08, max: 0.2, step: 0.01, value: 0.15, unit: 'm', dec: 2, onInput: reset, aria: 'radius of the plate' });
  const wb = ctl(d.controls, { label: '\\kwb', cls: 'angular-rate', min: 1, max: 8, step: 0.5, value: 6, unit: 'rpm', dec: 1, onInput: reset, aria: 'angular velocity of the plate' });
  const tt = ctl(d.controls, { label: '\\kt', cls: 'time', min: 0.5, max: 2.5, step: 0.1, value: 2, unit: 'min', dec: 1, onInput: reset, aria: 'cooking time' });
  const cy = cycle(() => tt.v, 2);
  function reset() { cy.reset(); }
  const cx = 280, cyy = 356;
  const Rp = () => rr.v * 1050;
  const dispAt = (s) => 2 * rr.v * Math.abs(Math.sin(Math.PI * wb.v * s));
  const state = () => { const tau = cy.now(), rev = wb.v * tau, th = rev * TAU; return { tau, th, rev, x: rr.v * th, disp: dispAt(tau) }; };
  const flyAt = () => { const R = Rp() - 6, th = state().th; return { x: cx + R * Math.cos(-th), y: cyy + R * Math.sin(-th) }; };
  const PIE = 2.3;   /* where the pie sits on the plate, as an angle from the fly */
  hover(d.stage, () => { const p = flyAt(), R = Rp(), a = -state().th + PIE; return [{ x: p.x, y: p.y, r: 30, name: 'the fly' }, { x: cx + R * 0.36 * Math.cos(a), y: cyy + R * 0.36 * Math.sin(a), r: R * 0.3, name: 'the lunch' }, { x: cx, y: cyy, r: R, name: 'the plate' }]; });
  function draw() {
    const { ctx } = begin(d.c);
    const R = Rp(), s = state(), T = tt.v, ended = s.tau >= T - 1e-9, ang = -s.th;   /* counterclockwise, as the book draws it */
    const plc = F.ref('plate'), fc = F.ref('fly'), lu = F.ref('lunch'), cp = C('position'), cw = C('angular-rate');
    /* the plate and the wedge of pie on it */
    disc(ctx, cx, cyy, R, PAL.soft, plc, 4);
    disc(ctx, cx, cyy, R * 0.74, null, alpha(plc, 0.3), 2);
    { const a = ang + PIE, tip = [cx - R * 0.08 * Math.cos(a), cyy - R * 0.08 * Math.sin(a)], Rw = R * 0.62, h = 0.42;
      ctx.save(); ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.arc(tip[0], tip[1], Rw, a - h, a + h); ctx.closePath(); ctx.fillStyle = alpha(lu, 0.22); ctx.fill(); ctx.strokeStyle = lu; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.beginPath(); ctx.arc(tip[0], tip[1], Rw * 0.86, a - h, a + h); ctx.lineWidth = 2; ctx.strokeStyle = alpha(lu, 0.6); ctx.stroke(); ctx.restore(); }
    disc(ctx, cx, cyy, 7, plc, null);
    /* the radius to where the fly started, the rim it has covered, and the chord back to the start */
    const sx = cx + R, p = flyAt();
    line(ctx, cx, cyy, sx, cyy, cp, 3);
    if (s.th > 0) { ctx.save(); ctx.strokeStyle = alpha(cp, 0.6); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(cx, cyy, R + 9, 0, -Math.min(s.th, TAU - 0.0001), true); ctx.stroke(); ctx.restore(); }
    if (s.disp > 0.004) line(ctx, sx, cyy, p.x, p.y, cp, 3, [9, 8]);
    dot(ctx, sx, cyy, fc, false, 9);
    text(ctx, 'r = ' + fmt(rr.v, 2) + ' m', sx + 24, cyy - 16, cp, { size: 20, weight: 600 });
    text(ctx, 'start', sx + 24, cyy + 14, PAL.muted, { size: 17 });
    fly(ctx, p.x, p.y, ang - Math.PI / 2, fc, PAL.panel);
    /* the sense of rotation, outside the rim at the lower left */
    { const a0 = Math.PI * 0.92, sw = 0.45 + (wb.v / 8) * 0.55, Ra = R + 34; arcArrow(ctx, cx, cyy, Ra, a0, -sw, cw, 4); text(ctx, 'ω̄', cx + (Ra + 4) * Math.cos(a0 - sw - 0.2 - 12 / Ra), cyy + (Ra + 4) * Math.sin(a0 - sw - 0.2 - 12 / Ra), cw, { size: 24, weight: 600, align: 'center' }); }
    /* distance travelled and displacement on one time axis */
    const slope = rr.v * wb.v * TAU, xOf = (t) => slope * t, turns = Math.floor(wb.v * T + 1e-9);
    const top = { l: 690, r: 1330, t: 150, b: 340 }, bot = { l: 690, r: 1330, t: 420, b: 540 };
    const g1 = axes(ctx, top, [0, 2.5], [0, 16], { yl: 'distance travelled x (m)', yc: cp, nx: 5, ny: 4, fx: () => '', fy: (v) => fmt(v, 0) });
    const g2 = axes(ctx, bot, [0, 2.5], [0, 0.4], { xl: 't (min)', xc: C('time'), yl: 'displacement (m)', yc: cp, nx: 5, ny: 2, fx: (v) => fmt(v, 1), fy: (v) => fmt(v, 1) });
    /* the end of each turn: a dot on the distance line above a zero of the displacement */
    for (let k = 1; k <= turns; k++) { const tk = k / wb.v; if (xOf(tk) <= 16) line(ctx, g1.X(tk), g1.Y(xOf(tk)), g1.X(tk), top.b, alpha(PAL.ink, 0.22), 1.5, [4, 7]); line(ctx, g1.X(tk), bot.t, g1.X(tk), bot.b, alpha(PAL.ink, 0.22), 1.5, [4, 7]); }
    plot(ctx, g1, xOf, cp, { x: [0, T] });
    for (let k = 1; k <= turns; k++) { const tk = k / wb.v; if (xOf(tk) <= 16) dot(ctx, g1.X(tk), g1.Y(xOf(tk)), cp, tk <= s.tau + 1e-9, 6); }
    const pieces = []; for (let k = 0; k < wb.v * T; k++) pieces.push({ f: dispAt, x: [k / wb.v, Math.min((k + 1) / wb.v, T)] });
    plot(ctx, g2, pieces, cp, { w: 4 });
    line(ctx, g1.X(s.tau), top.b, g1.X(s.tau), Math.max(g1.Y(s.x), top.t), C('time'), 2, [4, 8]); line(ctx, g1.X(s.tau), bot.b, g1.X(s.tau), g2.Y(s.disp), C('time'), 2, [4, 8]);
    const p1 = pinned(ctx, top, g1.X, g1.Y, s.tau, s.x, cp, sig2(s.x) + ' m');
    if (!p1.out) { const left = p1.x - top.l > 110; text(ctx, sig2(s.x) + ' m', p1.x + (left ? -14 : 14), p1.y - 24, cp, { size: 18, weight: 600, align: left ? 'right' : 'left', bg: PAL.panel }); }
    dot(ctx, g2.X(s.tau), g2.Y(s.disp), cp, true, 9);
    { const right = bot.r - g2.X(s.tau) > 110; text(ctx, fmt(s.disp, 2) + ' m', g2.X(s.tau) + (right ? 16 : -16), Math.max(g2.Y(s.disp) - 20, bot.t - 6), cp, { size: 18, weight: 600, align: right ? 'left' : 'right', bg: PAL.panel }); }
    rich(ctx, ['each turn adds 2π', ['r', cp], ' = ', [sig2(TAU * rr.v) + ' m', cp]], top.l + 16, top.t + 20, { size: 18, bg: PAL.panel });
    /* the headline */
    const whole = Math.abs(s.rev - Math.round(s.rev)) < 0.005 && s.rev > 0.5;
    topline(ctx, 'After ' + fmt(s.tau, ended ? 1 : 2) + ' min the fly has gone round ' + fmt(s.rev, 1) + ' times and travelled ' + sig2(s.x) + ' m'
      + (!ended ? '.' : whole ? ', and is back where it started.' : ', and is ' + fmt(s.disp, 2) + ' m from where it started.'));
    tex(d.readout, `\\ktheta = \\kwb\\kt = (${fmt(wb.v, 1)}\\ \\text{rpm})(${fmt(s.tau, ended ? 1 : 2)}\\ \\text{min}) = ${fmt(s.rev, 1)}\\ \\text{rev} = ${sig3(s.th)}\\ \\text{rad} \\\\ \\kx = \\kr\\ktheta = (${fmt(rr.v, 2)}\\ \\text{m})(${sig3(s.th)}\\ \\text{rad}) = ${sig2(s.x)}\\ \\text{m}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => tt.v / 6), draw });
})();
};
