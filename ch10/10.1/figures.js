/* Figures for section 10.1 Angular Acceleration. Boots against the section's text article.
   Every figure of this section has a clock in it: a spin-up and a stop, a
   point whose speed changes, a motorcycle pulling away. Each registers one
   cycle, gets the app's transport, and resets when a slider moves. Figure
   10.3, the recalled uniform motion, is the book's own image. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.1'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, axes, pinned, labeller, strip, scale, silhouette } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- small helpers shared by the figures ---------- */
/* a drawn stroke joins the labeller's collision set as a chain of small boxes, so labels step round arrows and arcs */
function blockSeg(lab, x1, y1, x2, y2, w = 8) {
  const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 16));
  for (let i = 0; i <= n; i++) { const x = x1 + ((x2 - x1) * i) / n, y = y1 + ((y2 - y1) * i) / n; lab.block(x - w, y - w, x + w, y + w); }
}
function blockArc(lab, cx, cy, R, a0, a1) { const n = 10; for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; blockSeg(lab, cx + R * Math.cos(a), cy + R * Math.sin(a), cx + R * Math.cos(b), cy + R * Math.sin(b)); } }
const TAU = 2 * Math.PI;
/* a value that rounds to nothing at d decimals is nothing, so no reading shows a signed zero */
const eps = (v, d) => (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v);
/* a number written with the typographic minus */
const num = (v, d) => { const x = eps(v, d); return (x < 0 ? '−' : '') + fmt(Math.abs(x), d); };
/* the same number for KaTeX, with a hyphen-minus the parser reads */
const knum = (v, d) => { const x = eps(v, d); return (x < 0 ? '-' : '') + fmt(Math.abs(x), d); };
/* a circle outline */
function ring(ctx, x, y, R, color, w = 3, dash) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke(); ctx.restore();
}
/* a filled disk */
function disk(ctx, x, y, R, fill, stroke, w = 3) {
  ctx.save(); ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
}
/* the sense of a turning, drawn as an arc about (cx, cy) centred on the canvas
   angle `mid`, with an arrowhead at the end the turn runs towards; ccw is the
   physical sense, which on the canvas is a decreasing angle */
function turnArc(ctx, cx, cy, R, ccw, color, mid, w = 4, half = 0.7) {
  const a0 = mid - half, a1 = mid + half;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke(); ctx.restore();
  const a = ccw ? a0 : a1, t = ccw ? a - Math.PI / 2 : a + Math.PI / 2;
  const hx = cx + R * Math.cos(a), hy = cy + R * Math.sin(a);
  arrow(ctx, hx - 26 * Math.cos(t), hy - 26 * Math.sin(t), hx, hy, color, w);
}
/* a small square marking a right angle at (x, y) between the unit directions (ux, uy) and (wx, wy) */
function rightAngle(ctx, x, y, ux, uy, wx, wy, color) {
  const s = 14;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x + ux * s, y + uy * s); ctx.lineTo(x + (ux + wx) * s, y + (uy + wy) * s); ctx.lineTo(x + wx * s, y + wy * s); ctx.stroke(); ctx.restore();
}
/* a spoked wheel at (x, y) of radius R, turned by the canvas angle phi, its rim and hub in col */
function wheel(ctx, x, y, R, phi, spokes = 8, col = PAL.ink) {
  ring(ctx, x, y, R, col, Math.max(6, R * 0.12));
  ring(ctx, x, y, R * 0.8, PAL.muted, 2);
  ctx.save(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < spokes; i++) { const a = phi + (i * TAU) / spokes; ctx.moveTo(x, y); ctx.lineTo(x + (R * 0.8 - 1) * Math.cos(a), y + (R * 0.8 - 1) * Math.sin(a)); }
  ctx.stroke(); ctx.restore();
  dot(ctx, x, y, col, true, Math.max(5, R * 0.08));
}
/* a motorcycle in side view facing right, stroked in col with light panels: the hubs at rear and front on the line y = hub,
   the wheels of radius rw drawn by the caller. The frame hangs from the hub line, so it rides higher on larger wheels.
   Swing arm and fork, an engine block, a tank, a seat, two fenders, a headlight, handlebars, an exhaust and a footpeg. */
function motorcycle(ctx, bx, hub, rw, rear, front, col = PAL.ink) {
  const ink = col;
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  line(ctx, rear, hub, bx - 46, hub - 34, ink, 7);                                   /* the swing arm */
  line(ctx, front, hub, front - 34, hub - 116, ink, 7);                              /* the fork */
  ctx.strokeStyle = ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(rear, hub, rw + 12, -2.55, -0.75); ctx.stroke();          /* the rear fender */
  ctx.beginPath(); ctx.arc(front, hub, rw + 12, -2.45, -0.55); ctx.stroke();         /* the front fender */
  line(ctx, bx - 4, hub - 12, rear + 34, hub - 2, ink, 8);                            /* the exhaust */
  ctx.fillStyle = PAL.soft; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(bx - 62, hub - 74, 104, 64, 12); ctx.fill(); ctx.stroke();   /* the engine */
  ctx.beginPath(); ctx.moveTo(bx - 32, hub - 84); ctx.lineTo(bx - 32, hub - 100); ctx.quadraticCurveTo(bx + 14, hub - 134, bx + 84, hub - 106);
  ctx.lineTo(bx + 78, hub - 84); ctx.closePath(); ctx.fill(); ctx.stroke();                  /* the tank */
  ctx.fillStyle = ink;
  ctx.beginPath(); ctx.moveTo(bx - 30, hub - 100); ctx.lineTo(bx - 138, hub - 92); ctx.quadraticCurveTo(bx - 152, hub - 108, bx - 130, hub - 112);
  ctx.lineTo(bx - 34, hub - 110); ctx.closePath(); ctx.fill();                              /* the seat */
  ctx.fillStyle = PAL.soft; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(front - 40, hub - 126, 13, 0, TAU); ctx.fill(); ctx.stroke();      /* the headlight */
  ctx.restore();
  line(ctx, front - 66, hub - 118, front - 14, hub - 128, ink, 6);                    /* the handlebars */
  line(ctx, bx - 4, hub + 4, bx + 24, hub + 4, ink, 5);                               /* the footpeg */
}
/* a label direction that never leads into the headline band: a tip near the top of the canvas whose arrow points
   upward gets its label to the side instead, the way it was already heading, and a label on an arrow pointing
   straight up goes to the left, where the scene has room and the graph does not */
const away = (ty, dx, dy) => (dy < 0 && Math.abs(dx) < 0.35 ? [-1, 0.25] : ty < 170 && dy < 0 ? [dx >= 0 ? 1 : -1, 0.25] : [dx, dy]);
/* a graph line of f(t) from t0 to t1 through the scales, solid where it has happened and dashed where it has not */
function trace(ctx, f, t0, t1, tNow, X, Y, color) {
  const seg = (a, b, col, w, dash) => {
    if (b <= a) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const t = a + ((b - a) * i) / 60; if (i) ctx.lineTo(X(t), Y(f(t))); else ctx.moveTo(X(t), Y(f(t))); }
    ctx.stroke(); ctx.restore();
  };
  seg(Math.min(tNow, t1), t1, PAL.muted, 3, [8, 8]);
  seg(t0, Math.min(tNow, t1), color, 5);
}

/* =====================================================================
   SIM: the bicycle wheel of Example 10.1 spun up from rest and then braked.
   The upturned bicycle stands on the left with its rear wheel turning; the
   graph of ω against t on the right shows the gentle rise and the steep
   fall. Moving: the example is a story in time, one spin-up and one stop.
===================================================================== */
(function () {
  const d = sim('sim-spin-up', 640);
  const RPM = TAU / 60, SLOW = 10;
  const wf = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 100, max: 350, step: 10, value: 250, unit: 'rpm', fmt: (v) => fmt(v, 0) + ' rpm = ' + fmt(v * RPM, 1) + ' rad/s', onInput: reset, aria: 'the final angular velocity of the spin-up' });
  const dts = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 2, max: 6, step: 0.1, value: 5, unit: 's', dec: 2, onInput: reset, aria: 'the time the spin-up takes' });
  const ab = ctl(d.controls, { label: '\\kalpha', cls: 'angular-acceleration', min: -150, max: -30, step: 0.1, value: -87.3, unit: 'rad/s²', dec: 1, onInput: reset, aria: 'the angular acceleration of the brakes' });
  const model = () => { const w = wf.v * RPM, T1 = dts.v, a1 = w / T1, ts = w / Math.abs(ab.v); return { w, T1, a1, ts, T: T1 + ts }; };
  const cy = cycle(() => model().T, 1.4);
  function reset() { cy.reset(); }
  /* the bicycle on its back: both hubs 220 above the ground, the wheels 120 in radius */
  const G = 560, HY = 340, R = 120, H1 = 220, H2 = 520;
  /* the graph's axes are fixed from the slider extremes: 6 s of spin-up and 1.22 s of braking, 36.7 rad/s */
  const box = { l: 740, r: 1340, t: 170, b: 520 };
  function bicycle(ctx, phi, wr) {
    const ink = PAL.ink, bb = { x: 345, y: 328 }, sc = { x: 310, y: 485 }, ht = { x: 476, y: 500 }, hb = { x: 490, y: 445 };
    line(ctx, 60, G, 660, G, PAL.muted, 3);                                             /* the ground */
    wheel(ctx, H2, HY, R, 0.3, 10, ink);                                                /* the front wheel, at rest */
    wheel(ctx, H1, HY, R, -phi, 10, wr);                                                /* the rear wheel, turning */
    dot(ctx, H1 + (R - 1) * Math.cos(-phi), HY + (R - 1) * Math.sin(-phi), PAL.panel, true, 7);   /* its valve */
    line(ctx, bb.x - 4, bb.y - 23, H1 + 3, HY - 9, PAL.muted, 2); line(ctx, bb.x - 4, bb.y + 23, H1 + 3, HY + 9, PAL.muted, 2);   /* the chain */
    for (const [p, q] of [[bb, sc], [sc, ht], [bb, hb], [ht, hb], [bb, { x: H1, y: HY }], [sc, { x: H1, y: HY }], [hb, { x: H2, y: HY }]]) line(ctx, p.x, p.y, q.x, q.y, ink, 6);
    ring(ctx, bb.x, bb.y, 23, ink, 4); line(ctx, bb.x, bb.y, bb.x + 30, bb.y - 34, ink, 5); line(ctx, bb.x + 18, bb.y - 36, bb.x + 44, bb.y - 32, ink, 6);   /* the chainring, a crank and its pedal */
    dot(ctx, H1, HY, wr, true, 9);
    line(ctx, sc.x, sc.y, 305, 540, ink, 5);                                            /* the seat post */
    ctx.save(); ctx.fillStyle = ink; ctx.beginPath(); ctx.roundRect(258, 540, 96, 18, 9); ctx.fill(); ctx.restore();   /* the saddle, on the ground */
    line(ctx, ht.x, ht.y, 470, 546, ink, 5); dot(ctx, 470, 549, ink, true, 10);         /* the stem and the handlebar grip, on the ground */
  }
  function draw() {
    const { ctx } = begin(d.c);
    const wc = C('angular-rate'), ac = C('angular-acceleration'), tc = C('time'), wr = F.ref('wheel');
    const m = model(), t = cy.now(), braking = t > m.T1, done = t >= m.T - 1e-9;
    const wOf = (s) => (s <= m.T1 ? m.a1 * s : Math.max(0, m.w + ab.v * (s - m.T1)));
    const phiOf = (s) => (s <= m.T1 ? 0.5 * m.a1 * s * s : 0.5 * m.a1 * m.T1 * m.T1 + m.w * (s - m.T1) + 0.5 * ab.v * (s - m.T1) * (s - m.T1));
    const w = wOf(t), a = braking ? ab.v : m.a1;
    bicycle(ctx, phiOf(t) / SLOW, wr);
    /* the sense of the angular acceleration round the rear wheel: with the turning while it spins up, against it under the brakes */
    if (!done) turnArc(ctx, H1, HY, R + 26, a > 0, ac, -Math.PI / 2, 5, 0.75);
    text(ctx, 'ω = ' + fmt(w, 1) + ' rad/s', H1, 134, wc, { size: 22, weight: 600, align: 'center' });
    text(ctx, 'α = ' + (done ? '0' : num(a, braking ? 1 : 2)) + ' rad/s²', H1, 166, ac, { size: 22, weight: 600, align: 'center' });
    text(ctx, 'wheel shown ' + SLOW + ' times slower', 60, 606, PAL.muted, { size: 17, align: 'left' });
    /* the graph of angular velocity against time */
    const { X, Y } = axes(ctx, box, [0, 9], [0, 40], { xl: 't (s)', xc: tc, yl: 'ω (rad/s)', yc: wc, nx: 9, ny: 4 });
    line(ctx, box.l, Y(m.w), X(m.T1), Y(m.w), PAL.rule, 2, [10, 10]);
    line(ctx, X(m.T1), box.b, X(m.T1), Y(m.w), PAL.rule, 2, [4, 8]);
    trace(ctx, wOf, 0, m.T1, t, X, Y, wc);
    trace(ctx, wOf, m.T1, m.T, Math.max(t, m.T1), X, Y, wc);
    text(ctx, 'Δω = ' + fmt(m.w, 1) + ' rad/s', box.l + 12, Y(m.w) - 16, wc, { size: 18, weight: 600, align: 'left' });
    text(ctx, 'Δt = ' + fmt(m.T1, 2) + ' s', X(m.T1 / 2), box.b + 58, tc, { size: 18, weight: 600, align: 'center' });
    F.rich(ctx, ['spinning up: slope = ', ['α = ' + fmt(m.a1, 2) + ' rad/s²', ac]], box.r, 112, { size: 19, align: 'right' });
    F.rich(ctx, ['braking: slope = ', ['α = ' + num(ab.v, 1) + ' rad/s²', ac]], box.r, 140, { size: 19, align: 'right' });
    line(ctx, X(t), Y(w), X(t), box.b, tc, 2, [4, 8]);
    pinned(ctx, box, X, Y, t, w, wc);
    topline(ctx, t < 1e-9 ? 'The wheel is at rest, about to be spun up to ' + fmt(wf.v, 0) + ' rpm in ' + fmt(m.T1, 2) + ' s.'
      : done ? 'It took ' + fmt(m.T1, 2) + ' s to reach ' + fmt(m.w, 1) + ' rad/s and ' + fmt(m.ts, 3) + ' s to stop.'
      : braking ? 'The brakes are on: at ' + fmt(t, 2) + ' s the wheel turns at ' + fmt(w, 1) + ' rad/s, losing ' + fmt(Math.abs(ab.v), 1) + ' rad/s every second.'
      : 'At ' + fmt(t, 2) + ' s the wheel turns at ' + fmt(w, 1) + ' rad/s, gaining ' + fmt(m.a1, 2) + ' rad/s every second.');
    tex(d.readout, `\\text{spinning up: }\\kalpha = \\frac{\\kdw}{\\kdt} = \\frac{${fmt(m.w, 1)}\\ \\text{rad/s}}{${fmt(m.T1, 2)}\\ \\text{s}} = ${fmt(m.a1, 2)}\\ \\text{rad/s}^2 \\\\ `
      + `\\text{braking: }\\kdt = \\frac{\\kdw}{\\kalpha} = \\frac{${knum(-m.w, 1)}\\ \\text{rad/s}}{${knum(ab.v, 1)}\\ \\text{rad/s}^2} = ${fmt(m.ts, 3)}\\ \\text{s}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => model().T / 5), draw });
})();

/* =====================================================================
   FIGURE 10.4 + 10.5: the tangential and the centripetal acceleration of a
   point whose angular velocity is changing. The velocity is stamped every
   half second as the point goes round: each arrow is longer than the one
   before because of a_t and turned because of a_c. Moving: 2.0 s of model
   time, run once and held.
===================================================================== */
(function () {
  const d = sim('sim-accelerations', 820);
  const rs = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.3, max: 0.7, step: 0.05, value: 0.6, unit: 'm', dec: 2, onInput: reset, aria: 'the radius' });
  const w0 = ctl(d.controls, { label: '\\kwo', cls: 'angular-rate', min: 0, max: 1, step: 0.1, value: 0.5, unit: 'rad/s', dec: 1, onInput: reset, aria: 'the starting angular velocity' });
  const as = ctl(d.controls, { label: '\\kalpha', cls: 'angular-acceleration', min: -1, max: 1, step: 0.05, value: 0.8, unit: 'rad/s²', dec: 2, onInput: reset, aria: 'the angular acceleration',
    specials: [{ at: 0, label: 'uniform motion' }] });
  const T = 2, STAMP = 0.5;
  const cy = cycle(() => T, 1.4);
  function reset() { cy.reset(); }
  /* the scales are fixed from the slider maxima: 1 m is 400 units (the largest circle, 0.70 m, clears the headline and
     the graph), 1 m/s of velocity 100 units (the fastest point, 2.10 m/s, stays on the canvas wherever it points) and
     1 m/s² of either acceleration 80 units, so a_t and a_c compare by eye. On the default run a_c grows from 0.15 to
     2.65 m/s² and its arrow stays short of the centre; a longer one is drawn to the centre and labelled shortened
     (root rule 28.4) */
  const CX = 430, CY = 450, S = 400, KV = 100, KA = 80;
  /* the graph's axes: 2 s, and 0 to 3 m/s for the fastest point */
  const box = { l: 960, r: 1340, t: 190, b: 640 };
  function draw() {
    const { ctx, H } = begin(d.c);
    const pc = C('position'), acc = C('acceleration'), vc = C('velocity'), tc = C('time');
    const r = rs.v, al = as.v, t = cy.now(), R = r * S;
    const ts = al < 0 ? w0.v / -al : Infinity;                 /* a slowing point stops here and stays at rest */
    const wOf = (s) => (s < ts ? w0.v + al * s : 0), thOf = (s) => { const u = Math.min(s, ts); return w0.v * u + 0.5 * al * u * u; }, vOf = (s) => r * wOf(s);
    const moving = t < ts && (w0.v > 0 || al > 0), a = moving ? al : 0;
    const w = wOf(t), th = thOf(t), v = vOf(t), at = r * a, ac = r * w * w;
    const at0 = (s) => ({ x: CX + R * Math.cos(thOf(s)), y: CY - R * Math.sin(thOf(s)), ux: -Math.sin(thOf(s)), uy: -Math.cos(thOf(s)) });
    const P = at0(t), px = P.x, py = P.y, ux = P.ux, uy = P.uy, cx = -Math.cos(th), cyy = Math.sin(th);
    /* the circle, its center, the radius to the point and the sense of the motion */
    ring(ctx, CX, CY, R, PAL.muted, 3);
    line(ctx, CX, CY, px, py, pc, 3, [6, 8]);
    dot(ctx, CX, CY, PAL.ink, true, 6);
    turnArc(ctx, CX, CY, R, true, PAL.muted, Math.PI * 0.75, 3, 0.05);
    /* the velocity as it was every half second */
    const stamps = [];
    for (let k = 0; k * STAMP < t - 1e-6 && k * STAMP <= Math.min(T, ts); k++) stamps.push(k * STAMP);
    for (const s of stamps) { const q = at0(s), L = vOf(s) * KV; arrow(ctx, q.x, q.y, q.x + L * q.ux, q.y + L * q.uy, alpha(vc, 0.38), 3); dot(ctx, q.x, q.y, alpha(vc, 0.6), false, 5); }
    const lab = labeller(ctx, H);
    lab.block(0, 0, 1400, 96); lab.block(box.l - 80, box.t - 50, 1400, H);
    const ox = px - 16 * cx, oy = py - 16 * cyy, Lv = v * KV, La = at * KA, fullC = ac * KA, Lc = Math.min(fullC, R - 14), cut = Lc < fullC - 1;
    if (Lv > 2) blockSeg(lab, px, py, px + Lv * ux, py + Lv * uy);
    if (Math.abs(La) > 2) blockSeg(lab, ox, oy, ox + La * ux, oy + La * uy);
    if (Lc > 2) blockSeg(lab, px, py, px + Lc * cx, py + Lc * cyy);
    blockSeg(lab, CX, CY, px, py, 4); lab.block(px - 12, py - 12, px + 12, py + 12);
    if (Lc > 2) {
      arrow(ctx, px, py, px + Lc * cx, py + Lc * cyy, acc, 5);
      lab.add('a_c' + (cut ? ' (shortened)' : ''), px + Lc * 0.55 * cx, py + Lc * 0.55 * cyy, -ux, -uy, acc, 24, 20);
      if (Math.abs(La) > 2) rightAngle(ctx, px, py, Math.sign(at) * ux, Math.sign(at) * uy, cx, cyy, acc);
    }
    if (Lv > 2) {
      arrow(ctx, px, py, px + Lv * ux, py + Lv * uy, vc, 5);
      lab.add('v', px + Lv * ux, py + Lv * uy, ...away(py + Lv * uy, ux, uy), vc, 24, 20);
    }
    if (Math.abs(La) > 2) {
      /* the tangential acceleration lies along the velocity, so it is drawn just outside the circle beside it, as the book draws it */
      arrow(ctx, ox, oy, ox + La * ux, oy + La * uy, acc, 5);
      lab.add('a_t', ox + La * ux / 2, oy + La * uy / 2, -cx, -cyy, acc, 24, 20);
    }
    lab.add('r', (CX + px) / 2, (CY + py) / 2, ux, uy, pc, 24, 18);
    dot(ctx, px, py, F.ref('point'), true, 10);
    lab.flush();
    text(ctx, 'faint arrows: the velocity every ' + fmt(STAMP, 2) + ' s', box.l, H - 28, PAL.muted, { size: 17, align: 'left' });
    /* the graph of speed against time: a straight line whose slope is the tangential acceleration */
    const { X, Y } = axes(ctx, box, [0, T], [0, 3], { xl: 't (s)', xc: tc, yl: 'v (m/s)', yc: vc, nx: 4, ny: 6 });
    trace(ctx, vOf, 0, Math.min(T, ts), t, X, Y, vc);
    if (ts < T) trace(ctx, vOf, ts, T, Math.max(t, ts), X, Y, vc);
    for (const s of stamps) dot(ctx, X(s), Y(vOf(s)), alpha(vc, 0.6), false, 5);
    line(ctx, X(t), Y(v), X(t), box.b, tc, 2, [4, 8]);
    pinned(ctx, box, X, Y, t, v, vc);
    F.rich(ctx, ['slope = ', ['a_t = ' + num(r * al, 2) + ' m/s²', acc]], box.r, box.t - 26, { size: 19, align: 'right' });
    topline(ctx, !moving && t >= ts ? (w0.v > 0 ? 'The point stopped after ' + fmt(ts, 2) + ' s. At rest it has no centripetal acceleration.' : 'The point is at rest.')
      : Math.abs(al) < 1e-9 ? 'With $\\kalpha = 0$ the speed stays at ' + fmt(v, 2) + ' m/s, and $\\kac$ only turns the velocity: uniform circular motion.'
      : 'At ' + fmt(t, 2) + ' s the speed is ' + fmt(v, 2) + ' m/s: $\\kat$ ' + (al > 0 ? 'adds ' + fmt(r * al, 2) + ' m/s to' : 'takes ' + fmt(-r * al, 2) + ' m/s from') + ' it every second, and $\\kac$ only turns it.');
    tex(d.readout, `\\kat = \\kr\\kalpha = (${fmt(r, 2)}\\ \\text{m})(${knum(a, 2)}\\ \\text{rad/s}^2) = ${knum(at, 2)}\\ \\text{m/s}^2 \\\\ `
      + `\\kac = \\kr\\kw^2 = (${fmt(r, 2)}\\ \\text{m})(${fmt(w, 2)}\\ \\text{rad/s})^2 = ${fmt(ac, 2)}\\ \\text{m/s}^2`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T / 5), draw });
})();

/* =====================================================================
   FIGURE 10.6: the motorcycle of Example 10.2. The view follows the machine
   as it pulls away from rest; its linear acceleration is the tangential
   acceleration of each wheel's rim, and the wheels turn with α = a_t / r.
   Moving: one run, held at the end.
===================================================================== */
(function () {
  const d = sim('sim-motorcycle', 640);
  const R0 = 0.32;                                                      /* the book's wheel */
  const vs = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 15, max: 40, step: 0.5, value: 30, unit: 'm/s', dec: 1, onInput: reset, aria: 'the final speed' });
  const dts = ctl(d.controls, { label: '\\kdt', cls: 'time', min: 3, max: 6, step: 0.1, value: 4.2, unit: 's', dec: 2, onInput: reset, aria: 'the time the run takes' });
  const rs = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.25, max: 0.4, step: 0.005, value: R0, unit: 'm', dec: 3, onInput: reset, aria: 'the radius of the wheels', detents: [{ v: R0, label: 'Example 10.2' }] });
  const cy = cycle(() => dts.v, 1.4);
  function reset() { cy.reset(); }
  /* the machine is fixed in the view and the road passes under it. A wheel of 1 m radius is 220 units, so the widest
     wheel (0.40 m) clears the engine; the frame is 1.25 times the size it is drawn at; 1 m/s of velocity is 4 units
     and 1 m/s² of acceleration 12, from the slider maxima. The wheels and the road move 20 times slower than the clock */
  const BX = 390, RY = 540, WS = 220, K = 1.25, KV = 4, KA = 12, SLOW = 20;
  /* the graph's axes are fixed from the slider extremes: 6 s, and 40 m/s on a 0.25 m wheel is 160 rad/s */
  const box = { l: 940, r: 1340, t: 170, b: 520 };
  function draw() {
    const { ctx } = begin(d.c);
    const vc = C('velocity'), acc = C('acceleration'), ac = C('angular-acceleration'), wc = C('angular-rate'), tc = C('time'), pc = C('position');
    const vf = vs.v, T = dts.v, r = rs.v, t = cy.now(), done = t >= T - 1e-9;
    const a = vf / T, al = a / r, v = a * t, x = 0.5 * a * t * t, w = v / r, rw = r * WS, xs = x / SLOW, phi = xs / r;
    /* the road, and marks a metre apart that pass backward under the machine */
    strip(ctx, 40, 880, RY + 10, 20);
    for (let mx = 40 + WS - ((xs * WS) % WS); mx < 880; mx += WS) line(ctx, mx, RY + 24, mx, RY + 38, PAL.muted, 3);
    /* the motorcycle and its rider, seated with feet on the peg and both hands on the bars */
    const hub = RY - rw, rear = BX - 140 * K, front = BX + 140 * K, mc = F.ref('motorcycle'), wh = F.ref('wheels');
    ctx.save(); ctx.translate(BX, hub); ctx.scale(K, K);
    motorcycle(ctx, 0, 0, rw / K, -140, 140, mc);
    { const bars = { x: 100, y: -120 }, peg = { x: 10, y: 4 }, RS = 1.6, hand = { x: (bars.x - peg.x) / RS, y: (bars.y - peg.y) / RS };
      silhouette(ctx, { x: peg.x, y: peg.y, s: RS, pose: 'sit', hip: { x: -30, y: -65 }, shoulder: { x: 12, y: -112 }, head: { x: 24, y: -134 }, feet: [{ x: 0, y: 0 }, { x: -6, y: 2 }], hands: [hand, { x: hand.x - 4, y: hand.y + 4 }], kneeSide: 1, elbowSide: -1 }); }
    ctx.restore();
    for (const hx of [rear, front]) { wheel(ctx, hx, hub, rw, phi, 6, wh); dot(ctx, hx + (rw - 1) * Math.cos(phi + 0.5), hub + (rw - 1) * Math.sin(phi + 0.5), PAL.panel, true, 6); }
    /* the angular acceleration of the wheels: clockwise for a machine heading right, at the front of the front wheel
       as the book draws it and at the back of the rear one, where the frame leaves room */
    turnArc(ctx, front, hub, rw + 24, false, ac, 0, 4, 0.6);
    turnArc(ctx, rear, hub, rw + 24, false, ac, Math.PI, 4, 0.6);
    text(ctx, 'α = ' + fmt(al, 1) + ' rad/s²', front + rw + 40, hub + 4, ac, { size: 21, weight: 600, align: 'left' });
    text(ctx, 'α', rear - rw - 46, hub, ac, { size: 24, weight: 600, align: 'center' });
    line(ctx, front, hub, front + rw * Math.cos(0.9), hub + rw * Math.sin(0.9), pc, 4);
    text(ctx, 'r = ' + fmt(r, 3) + ' m', front, RY + 62, pc, { size: 20, weight: 600, align: 'center' });
    /* the velocity and the acceleration, ahead of the machine and clear of it */
    const nx = front + rw + 12, yv = hub - 165, ya = hub - 105;
    arrow(ctx, nx, ya, nx + a * KA, ya, acc, 5);
    text(ctx, 'a_t = ' + fmt(a, 2) + ' m/s²', nx, ya - 24, acc, { size: 21, weight: 600, align: 'left' });
    if (v * KV > 2) arrow(ctx, nx, yv, nx + v * KV, yv, vc, 5); else dot(ctx, nx, yv, vc, true, 4);
    text(ctx, 'v = ' + fmt(v, 1) + ' m/s', nx, yv - 24, vc, { size: 21, weight: 600, align: 'left' });
    text(ctx, 'wheels and road shown ' + SLOW + ' times slower', 50, 612, PAL.muted, { size: 17, align: 'left' });
    /* the graph of a wheel's angular velocity against time: a line whose slope is α */
    const ax = axes(ctx, box, [0, 6], [0, 160], { xl: 't (s)', xc: tc, yl: 'ω (rad/s)', yc: wc, nx: 6, ny: 4 }), { X, Y } = ax;
    const other = Math.abs(r - R0) > 0.002;
    if (other) F.plot(ctx, ax, (s) => (a * s) / R0, PAL.muted, { w: 3, x: [0, T], dash: [10, 10] });
    trace(ctx, (s) => (a * s) / r, 0, T, t, X, Y, wc);
    line(ctx, X(t), Y(w), X(t), box.b, tc, 2, [4, 8]);
    pinned(ctx, box, X, Y, t, w, wc);
    if (other) F.legend(ctx, ax, [{ s: 'r = ' + fmt(r, 3) + ' m', color: wc, w: 5 }, { s: 'the example’s 0.320 m wheel', color: PAL.muted, w: 3, dash: [10, 10] }], { corner: al * 6 > 150 ? 'br' : 'tl' });
    F.rich(ctx, ['slope = ', ['α = ' + fmt(al, 1) + ' rad/s²', ac]], box.r, box.t - 26, { size: 19, align: 'right' });
    topline(ctx, t < 1e-9 ? 'The motorcycle is at rest, about to reach ' + fmt(vf, 1) + ' m/s in ' + fmt(T, 2) + ' s.'
      : 'At ' + fmt(t, 2) + ' s the motorcycle moves at ' + fmt(v, 1) + ' m/s and its wheels turn at ' + fmt(w, 1) + ' rad/s.');
    tex(d.readout, `\\kat = \\frac{\\kdv}{\\kdt} = \\frac{${fmt(vf, 1)}\\ \\text{m/s}}{${fmt(T, 2)}\\ \\text{s}} = ${fmt(a, 2)}\\ \\text{m/s}^2 \\\\ `
      + `\\kalpha = \\frac{\\kat}{\\kr} = \\frac{${fmt(a, 2)}\\ \\text{m/s}^2}{${fmt(r, 3)}\\ \\text{m}} = ${fmt(al, 1)}\\ \\text{rad/s}^2`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => dts.v / 5), draw });
})();
};
