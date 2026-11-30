/* Figures for section 6.3 Centripetal Force. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['6.3'] = function (root, F) {
const { fmt, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, axes, curve, car, pinned, labeller, hover } = F;
const sim = (id, H) => F.sim(root, id, H);
/* a readout the clock drives, so it is set plainly and never morphs */
function readout(host, main, small) { F.tex(host, main); if (small) { const n = F.el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- helpers shared by the figures ---------- */
const G = 9.80, TAU = 2 * Math.PI, RAD = Math.PI / 180;
const commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const sgn = (v) => (v < 0 ? '−' : '');
/* a number as the book would print it: whole with thousands separated once it passes a thousand, three figures below that */
const sig3 = (x) => { const a = Math.abs(x); return sgn(x) + (a >= 1000 ? commas(String(Math.round(a))) : a.toPrecision(3)); };
/* the same, written for TeX, where a bare comma would open a space */
const sig3t = (x) => sig3(x).replace('−', '-').replace(/,/g, '{,}');
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
/* a component of a force: a dashed shaft with a small head, thinner than the force it is part of */
function part(ctx, x1, y1, x2, y2, color) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, hl = Math.min(14, L);
  line(ctx, x1, y1, x2 - ux * hl * 0.7, y2 - uy * hl * 0.7, color, 3, [9, 7]);
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hl - uy * hl * 0.42, y2 - uy * hl + ux * hl * 0.42); ctx.lineTo(x2 - ux * hl + uy * hl * 0.42, y2 - uy * hl - ux * hl * 0.42); ctx.closePath(); ctx.fill(); ctx.restore();
}
/* a car seen from behind, 200 s wide: (x, y) is the middle of the road under it, rot turns it with a banked road, and the
   point its forces are drawn from is 75 s up from the road along the car's own upright */
function rearCar(ctx, x, y, s, rot, color, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  ctx.fillStyle = alpha(PAL.ink, 0.8); rr(ctx, -94, -36, 36, 36, 8); ctx.fill(); rr(ctx, 58, -36, 36, 36, 8); ctx.fill();
  ctx.fillStyle = PAL.panel; ctx.strokeStyle = color; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(-80, -86); ctx.lineTo(-60, -138); ctx.lineTo(60, -138); ctx.lineTo(80, -86); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = alpha(PAL.muted, 0.25); ctx.beginPath(); ctx.moveTo(-64, -92); ctx.lineTo(-50, -128); ctx.lineTo(50, -128); ctx.lineTo(64, -92); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.panel; rr(ctx, -100, -90, 200, 66, 14); ctx.fill();
  ctx.fillStyle = alpha(color, 0.22); rr(ctx, -100, -90, 200, 66, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; rr(ctx, -90, -78, 30, 16, 4); ctx.fill(); rr(ctx, 60, -78, 30, 16, 4); ctx.fill();
  ctx.lineWidth = 2; rr(ctx, -22, -62, 44, 18, 3); ctx.stroke();
  ctx.fillStyle = PAL.muted; rr(ctx, -106, -34, 212, 13, 5); ctx.fill();
  ctx.restore();
}
/* a car seen from above, centred on (x, y) and heading along the angle a, about 64 by 30 */
function planCar(ctx, x, y, a, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.fillStyle = color; rr(ctx, -32, -15, 64, 30, 9); ctx.fill();
  ctx.fillStyle = alpha(PAL.panel, 0.75); rr(ctx, 2, -11, 12, 22, 3); ctx.fill(); rr(ctx, -22, -11, 8, 22, 3); ctx.fill();
  ctx.restore();
}

/* =====================================================================
   FIGURE 6.9: the same speed taken with two different forces. Two objects
   of one mass leave one point with one velocity; the larger force bends
   its path into the tighter circle. Beside them, the radius against the
   force for the speed that is set, with both objects on the curve. One
   scale throughout: 185 units a meter, which holds the largest circle the
   sliders reach (2.00 kg at 20.0 m/s under 500 N, r = 1.60 m). Forces to
   one scale too, 0.09 units a newton.
===================================================================== */
(function () {
  const H = 780, d = sim('sim-radius', H), M = 2.0, SC = 185, PX = 370, PY = 690;
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 10, max: 20, step: 0.5, value: 20, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of both objects' });
  const f1 = ctl(d.controls, { label: '\\kFc', cls: 'force', min: 500, max: 1500, step: 25, value: 600, unit: 'N', dec: 0, onInput: reset, aria: 'centripetal force on the first object' });
  const f2 = ctl(d.controls, { label: "\\kFc'", cls: 'force', key: 'force-2', min: 500, max: 1500, step: 25, value: 1200, unit: 'N', dec: 0, onInput: reset, aria: 'centripetal force on the second object' });
  const ro = F.readout(d);
  const radii = () => [(M * v.v * v.v) / f1.v, (M * v.v * v.v) / f2.v];
  const period = () => (TAU * Math.max(...radii())) / v.v;
  const cy = cycle(period, 1.2);
  function reset() { cy.reset(); }
  const at = (r, tau) => { const R = r * SC, phi = (v.v * tau) / r; return { R, phi, cx: PX, cy: PY - R, x: PX + R * Math.sin(phi), y: PY - R + R * Math.cos(phi), tx: Math.cos(phi), ty: -Math.sin(phi) }; };
  function draw() {
    const { ctx } = begin(d.c);
    const [r1, r2] = radii(), tau = cy.now();
    const L = labeller(ctx, H); L.block(0, 0, 1400, 92);
    /* with no force at all the object would keep to the straight line it starts along */
    line(ctx, PX - 330, PY, PX + 350, PY, alpha(PAL.ink, 0.35), 2, [10, 10]);
    text(ctx, 'no force: straight on', PX + 350, PY + 28, PAL.muted, { size: 17, align: 'right' });
    const objs = [{ r: r1, Fc: f1.v, sym: 'F_c', rsym: 'r', who: 'object-1', side: -1 }, { r: r2, Fc: f2.v, sym: "F_c'", rsym: "r'", who: 'object-2', side: 1 }];
    const other = (o) => (o === objs[0] ? objs[1] : objs[0]);
    objs.forEach((o) => {
      const p = at(o.r, tau), col = F.ref(o.who);
      ctx.save(); ctx.strokeStyle = alpha(col, 0.45); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.arc(p.cx, p.cy, p.R, 0, TAU); ctx.stroke();
      ctx.setLineDash([]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p.cx, p.cy, p.R, Math.PI / 2, Math.PI / 2 - Math.min(p.phi, TAU), true); ctx.stroke(); ctx.restore();
    });
    objs.forEach((o) => {
      const p = at(o.r, tau), col = F.ref(o.who);
      line(ctx, p.cx, p.cy, p.x, p.y, C('position'), 2.5);
      dot(ctx, p.cx, p.cy, col, true, 6);
      /* the wider circle's radius is named above its center; the tighter one's below its own, or beside the circle once that is too small to hold it */
      const wide = o.r > other(o).r || (o.r === other(o).r && o.side < 0), s = o.rsym + ' = ' + fmt(o.r, 2) + ' m';
      if (wide) text(ctx, s, p.cx, p.cy - 26, C('position'), { size: 20, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.85) });
      else if (p.R >= 80) text(ctx, s, p.cx, p.cy + 26, C('position'), { size: 20, weight: 600, align: 'center', bg: alpha(PAL.panel, 0.85) });
      else text(ctx, s, p.cx + p.R + 16, p.cy, C('position'), { size: 20, weight: 600, align: 'left', bg: alpha(PAL.panel, 0.85) });
    });
    objs.forEach((o) => {
      const p = at(o.r, tau), col = F.ref(o.who), ix = (p.cx - p.x) / p.R, iy = (p.cy - p.y) / p.R;
      const FL = o.Fc * 0.09, VL = v.v * 6;                 /* forces to one scale, 0.09 units a newton; the two velocities are equal */
      arrow(ctx, p.x, p.y, p.x + ix * FL, p.y + iy * FL, C('force'), 5);
      L.add(o.sym, p.x + ix * FL, p.y + iy * FL, p.tx * o.side, p.ty * o.side, C('force'), 21, 20);
      arrow(ctx, p.x, p.y, p.x + p.tx * VL, p.y + p.ty * VL, C('velocity'), 5);
      if (o.who === 'object-1') L.add('v', p.x + p.tx * VL, p.y + p.ty * VL, p.tx, p.ty, C('velocity'), 21, 20);
      dot(ctx, p.x, p.y, col, true, 11);
    });
    L.flush();
    /* the graph: fixed axes, 0 to 1600 N by 0 to 2.0 m; the largest radius the sliders reach is 1.60 m */
    const box = { l: 900, r: 1340, t: 170, b: 640 };
    const ax = axes(ctx, box, [0, 1600], [0, 2], { xl: 'F_c (N)', yl: 'r (m)', xc: C('force'), yc: C('position'), nx: 4, ny: 4, fx: (q) => commas(String(Math.round(q))), fy: (q) => fmt(q, 1) });
    F.plot(ctx, ax, (q) => (M * v.v * v.v) / q, C('position'), { w: 5, x: [100, 1600] });
    objs.forEach((o) => {
      const col = F.ref(o.who), x = ax.X(o.Fc), y = ax.Y(o.r);
      line(ctx, x, box.b, x, y, alpha(col, 0.7), 2, [4, 8]); line(ctx, box.l, y, x, y, alpha(col, 0.7), 2, [4, 8]);
      dot(ctx, x, y, col, true, 10);
    });
    text(ctx, 'r = mv²/F_c at ' + fmt(v.v, 1) + ' m/s', box.r - 8, box.t + 22, PAL.muted, { size: 18, align: 'right' });
    const k = f2.v / f1.v;
    headline(ctx, Math.abs(k - 1) < 1e-9 ? 'Equal forces at the same speed give the same circle.'
      : 'At the same ' + fmt(v.v, 1) + ' m/s, ' + fmt(k >= 1 ? k : 1 / k, 2).replace(/\.?0+$/, '') + ' times the force bends the path ' + fmt(k >= 1 ? k : 1 / k, 2).replace(/\.?0+$/, '') + ' times as tightly.');
    const one = (rs, fs, Fv, rv) => `${rs} = \\frac{\\km\\kv^2}{${fs}} = \\frac{(${fmt(M, 2)}\\ \\text{kg})(${fmt(v.v, 1)}\\ \\text{m/s})^2}{${sig3t(Fv)}\\ \\text{N}} = ${fmt(rv, 2)}\\ \\text{m}`;
    ro.set(one('\\kr', '\\kFc', f1.v, r1) + ' \\\\ ' + one("\\kr'", "\\kFc'", f2.v, r2));
  }
  hover(d.stage, () => { const [r1, r2] = radii(), a = at(r1, cy.now()), b = at(r2, cy.now()); return [
    { x: a.x, y: a.y, r: 22, name: 'the object held by F_c' }, { x: b.x, y: b.y, r: 22, name: 'the object held by F_c′' },
    { x: a.cx, y: a.cy, r: 16, name: 'the center of the wider circle' }, { x: b.cx, y: b.cy, r: 16, name: 'the center of the tighter circle' }]; });
  register(d.fig, { update: (dt) => cy.step(dt, () => period() / 6), draw });
})();

/* =====================================================================
   FIGURE 6.10: the car on a level curve. Friction is the only horizontal
   force on the car, so friction is the whole centripetal force, and the
   road can give no more than μ_s N. On the left the car drives the curve
   seen from above, to one scale (0.8 units a meter, which holds the 600 m
   curve); where the curve asks for more friction than the road can give,
   the car takes the wider circle it can hold and leaves the road. On the
   right the three forces on the car, seen from behind as the book draws
   them, to one scale (190 units for the weight), with the most friction
   the road can give laid under the friction it does give.
===================================================================== */
(function () {
  const H = 740, d = sim('sim-level-curve', H), M = 900, S = 0.8, EX = 640, EY = 600, HALF = 22;
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 5, max: 40, step: 0.5, value: 25, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of the car',
    specials: [{ at: () => Math.sqrt(mu.v * G * r.v), label: 'the fastest this road holds on this curve' }] });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 100, max: 600, step: 10, value: 500, unit: 'm', dec: 0, onInput: reset, aria: 'radius of the curve' });
  const mu = ctl(d.controls, { label: '\\mu_{\\text{s}}', cls: '', key: 'mu', min: 0.05, max: 1, step: 0.01, value: 1, unit: '', dec: 2, onInput: reset, aria: 'coefficient of static friction between the tires and the road',
    specials: [{ at: 1, label: 'rubber on dry concrete' }, { at: 0.7, label: 'rubber on wet concrete' }, { at: () => (v.v * v.v) / (r.v * G), label: 'the least that holds the car' }] });
  const ro = F.readout(d);
  const need = () => (v.v * v.v) / (r.v * G);
  /* the route, in canvas units: up the approach, round the quarter turn (or the wider circle the tires can hold), out along the exit */
  function route() {
    const R = r.v * S, holds = need() <= mu.v + 1e-9, L0 = 110;
    if (holds) return { holds, R, RP: R, L0, L1: (Math.PI / 2) * R, L2: EX - R - 30 };
    const RP = ((v.v * v.v) / (mu.v * G)) * S; let a = 0;
    for (; a < Math.PI * 0.75; a += 0.004) { const x = EX - RP + RP * Math.cos(a), y = EY - RP * Math.sin(a); if (Math.hypot(x - (EX - R), y - EY) > R + HALF + 46 || y < 120 || x < 60) break; }
    return { holds, R, RP, L0, L1: RP * a, L2: 0 };
  }
  const total = () => { const q = route(); return q.L0 + q.L1 + q.L2; };
  const period = () => total() / (v.v * S);
  const cy = cycle(period, 1.2);
  function reset() { cy.reset(); }
  function where(q, s) {
    if (s <= q.L0) return { x: EX, y: EY + q.L0 - s, hx: 0, hy: -1, on: false };
    if (s <= q.L0 + q.L1) { const a = (s - q.L0) / q.RP; return { x: EX - q.RP + q.RP * Math.cos(a), y: EY - q.RP * Math.sin(a), hx: -Math.sin(a), hy: -Math.cos(a), on: true, a }; }
    return { x: EX - q.R - (s - q.L0 - q.L1), y: EY - q.R, hx: -1, hy: 0, on: false };
  }
  let P = null;
  function draw() {
    const { ctx } = begin(d.c);
    const q = route(), mn = need(), Fc = (M * v.v * v.v) / r.v, w = M * G, fmax = mu.v * w, f = Math.min(Fc, fmax);
    const p = where(q, Math.min(cy.now() * v.v * S, total())), col = F.ref('flat-car'), cx = EX - q.R;
    P = p;
    /* the road seen from above */
    ctx.save(); ctx.beginPath(); ctx.rect(20, 96, 730, H - 106); ctx.clip();
    const road = (wd, c) => { ctx.strokeStyle = c; ctx.lineWidth = wd; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(EX, H + 20); ctx.lineTo(EX, EY); ctx.arc(cx, EY, q.R, 0, -Math.PI / 2, true); ctx.lineTo(0, EY - q.R); ctx.stroke(); };
    road(2 * HALF + 5, PAL.muted); road(2 * HALF, PAL.soft);
    if (!q.holds) { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.arc(EX - q.RP, EY, q.RP, 0, -q.L1 / q.RP, true); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
    const am = Math.PI / 4, mx = cx + q.R * Math.cos(am), my = EY - q.R * Math.sin(am);
    line(ctx, cx, EY, mx - HALF * Math.cos(am), my + HALF * Math.sin(am), C('position'), 2.5, [6, 8]);
    dot(ctx, cx, EY, PAL.muted, true, 6);
    text(ctx, 'r = ' + sig3(r.v) + ' m', cx + q.R * 0.42 * Math.cos(am) + 14, EY - q.R * 0.42 * Math.sin(am) + 20, C('position'), { size: 20, weight: 600, align: 'left', bg: alpha(PAL.panel, 0.85) });
    /* a 100 m bar, so the curve's size can be read */
    line(ctx, 40, H - 34, 40 + 100 * S, H - 34, PAL.ink, 3); line(ctx, 40, H - 41, 40, H - 27, PAL.ink, 3); line(ctx, 40 + 100 * S, H - 41, 40 + 100 * S, H - 27, PAL.ink, 3);
    text(ctx, '100 m', 40 + 50 * S, H - 56, PAL.ink, { size: 17, align: 'center' });
    const L = labeller(ctx, H); L.block(0, 0, 1400, 96);
    planCar(ctx, p.x, p.y, Math.atan2(p.hy, p.hx), col);
    const VL = v.v * 3, vx = p.x + p.hx * 36, vy = p.y + p.hy * 36;   /* from the nose, so the car hides none of it */
    arrow(ctx, vx, vy, vx + p.hx * VL, vy + p.hy * VL, C('velocity'), 5);
    L.add('v', vx + p.hx * VL, vy + p.hy * VL, p.hx, p.hy, C('velocity'), 21, 18);
    if (p.on) {                                              /* friction acts only while the path bends, and points at the center of the circle the car is on */
      const ix = -Math.cos(p.a), iy = Math.sin(p.a), FL = (f / w) * 200, sx = p.x + ix * 18, sy = p.y + iy * 18;   /* from the car's inner side */
      arrow(ctx, sx, sy, sx + ix * FL, sy + iy * FL, C('force'), 5);
      L.add('f', sx + ix * FL, sy + iy * FL, ix, iy, C('force'), 21, 18);
    }
    if (!q.holds) text(ctx, 'the tires slide: the car takes a ' + sig3(q.RP / S) + ' m circle and leaves the road', 30, 122, PAL.ink, { size: 18, align: 'left', bg: alpha(PAL.panel, 0.85) });
    L.flush();
    /* the forces on the car, seen from behind: the center of the curve is to the left */
    const ox = 1150, oy = 410, FS = 200;
    text(ctx, 'the forces on the car, seen from behind', ox, 124, PAL.muted, { size: 18, align: 'center' });
    rearCar(ctx, ox, oy + 41, 0.55, 0, col, 0.5);
    const bar = Math.min(mu.v, 1.75) * FS, fl = (f / w) * FS, askL = Math.min((Fc / w) * FS, 340);
    ctx.save(); ctx.fillStyle = alpha(C('force'), 0.16); ctx.fillRect(ox - bar, oy - 11, bar, 22); ctx.restore();
    line(ctx, ox - bar, oy - 17, ox - bar, oy + 17, C('force'), 3);
    arrow(ctx, ox, oy, ox, oy - FS, C('force'), 5);
    arrow(ctx, ox, oy, ox, oy + FS, C('force'), 5);
    if (!q.holds) part(ctx, ox - fl, oy, ox - askL, oy, PAL.muted);
    arrow(ctx, ox, oy, ox - fl, oy, C('force'), 5);
    dot(ctx, ox, oy, PAL.ink, true, 6);
    F.label(ctx, 'N = ' + sig3(w) + ' N', ox, oy - FS, { side: 'above', color: C('force'), gap: 22, H });
    F.label(ctx, 'w = ' + sig3(w) + ' N', ox, oy + FS, { side: 'below', color: C('force'), gap: 22, H });
    text(ctx, 'f = ' + sig3(f) + ' N', ox - 70, oy - 34, C('force'), { size: 21, weight: 600, align: 'right' });
    F.rich(ctx, ['at most ', ['μ_s N = ' + sig3(fmax) + ' N', C('force')]], ox - 70, oy + 36, { size: 18, align: 'right' });
    if (!q.holds) F.rich(ctx, ['the curve asks for ', [sig3(Fc) + ' N', C('force')]], ox - 70, oy - 64, { size: 18, align: 'right' });
    headline(ctx, q.holds ? 'This curve at ' + fmt(v.v, 1) + ' m/s needs a coefficient of ' + fmt(mn, 2) + ', and the road has ' + fmt(mu.v, 2) + ', so the tires hold.'
      : 'This curve at ' + fmt(v.v, 1) + ' m/s needs a coefficient of ' + fmt(mn, 2) + ', but the road has only ' + fmt(mu.v, 2) + '.');
    ro.set(`\\kFc = \\kff = \\frac{\\km\\kv^2}{\\kr} = \\frac{(${M}\\ \\text{kg})(${fmt(v.v, 1)}\\ \\text{m/s})^2}{${sig3t(r.v)}\\ \\text{m}} = ${sig3t(Fc)}\\ \\text{N}`
      + ` \\\\ \\text{least }\\mu_{\\text{s}} = \\frac{\\kv^2}{\\kr\\kg} = \\frac{(${fmt(v.v, 1)}\\ \\text{m/s})^2}{(${sig3t(r.v)}\\ \\text{m})(9.80\\ \\text{m/s}^2)} = ${fmt(mn, 2)}`);
  }
  hover(d.stage, () => [{ x: P ? P.x : EX, y: P ? P.y : EY, r: 34, name: 'the 900 kg car' }, { x: EX - r.v * S, y: EY, r: 16, name: 'the center of the curve' }, { x: 1150, y: 410, r: 50, name: 'the car, seen from behind' }]);
  register(d.fig, { update: (dt) => cy.step(dt, () => period() / 6), draw });
})();

/* =====================================================================
   FIGURE 6.11: the car on a frictionless banked curve. Only the weight and
   the normal force act; the normal force's horizontal part is the whole
   centripetal force and its vertical part balances the weight. Forces to
   one scale (90 units for the weight), so the horizontal part is seen to
   grow with the bank. Beside it, the ideal speed against the bank angle
   for the radius that is set. Still: a balance of forces that answers its
   sliders. The sliders open on Example 6.5 (100 m, 65.0°).
===================================================================== */
(function () {
  const H = 720, d = sim('sim-banked', H), OX = 300, OY = 640, SL = 300, WL = 90;
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 5, max: 70, step: 0.5, value: 65, unit: '°', dec: 1, aria: 'banking angle' });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 50, max: 300, step: 5, value: 100, unit: 'm', dec: 0, aria: 'radius of the curve' });
  const ro = F.readout(d);
  const ideal = (deg) => Math.sqrt(r.v * G * Math.tan(deg * RAD));
  let O = { x: 0, y: 0 };
  function draw() {
    const { ctx } = begin(d.c);
    const t = th.v * RAD, vi = ideal(th.v), col = F.ref('banked-car');
    const L = labeller(ctx, H); L.block(0, 0, 1400, 92);
    /* the road, rising to the right, so the center of the curve lies to the left */
    const len = Math.min(520, 470 / Math.cos(t)), ex = OX + len * Math.cos(t), ey = OY - len * Math.sin(t);
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(ex, ey); ctx.lineTo(ex, OY); ctx.closePath(); ctx.fill(); ctx.restore();
    line(ctx, 60, OY, 790, OY, PAL.muted, 3);
    line(ctx, OX, OY, ex, ey, PAL.ink, 4);
    F.angleArc(ctx, { x: OX, y: OY }, 96, 0, t, 'θ = ' + fmt(th.v, 1) + '°', null, C('angle'));
    arrow(ctx, OX - 20, OY + 44, OX - 150, OY + 44, PAL.muted, 3);
    text(ctx, 'to the center of the curve', OX - 6, OY + 44, PAL.muted, { size: 17, align: 'left' });
    /* the car on the slope, and its two forces from one point */
    const px = OX + SL * Math.cos(t), py = OY - SL * Math.sin(t), nx = -Math.sin(t), ny = -Math.cos(t);
    rearCar(ctx, px, py, 1, -t, col, 0.7);
    const ox = px + nx * 75, oy = py + ny * 75, NL = WL / Math.cos(t), hx = ox + nx * NL, hy = oy + ny * NL;
    O = { x: ox, y: oy };
    part(ctx, ox, oy, ox, hy, C('force'));
    part(ctx, ox, oy, hx, oy, C('force'));
    line(ctx, hx, oy, hx, hy, alpha(C('force'), 0.4), 2, [4, 6]); line(ctx, ox, hy, hx, hy, alpha(C('force'), 0.4), 2, [4, 6]);
    L.halo({ x1: ox, y1: oy, x2: hx, y2: hy }, 12); L.halo({ x1: ox, y1: oy, x2: ox, y2: oy + WL }, 12);
    arrow(ctx, ox, oy, hx, hy, C('force'), 6);
    arrow(ctx, ox, oy, ox, oy + WL, C('force'), 6);
    dot(ctx, ox, oy, PAL.ink, true, 6);
    F.angleArc(ctx, { x: ox, y: oy }, 46, Math.PI / 2, Math.PI / 2 + t, 'θ', L, C('angle'));
    L.add('N', hx, hy, nx, ny, C('force'), 23, 18);
    L.add('w', ox, oy + WL, 0.35, 1, C('force'), 23, 18);
    L.add('N sin θ', hx, oy, -1, 0.25, C('force'), 20, 18);
    L.add('N cos θ', ox, hy, 0.5, -1, C('force'), 20, 18);
    L.flush();
    /* the graph: fixed axes, 0 to 70° by 0 to 100 m/s; the fastest ideal speed the sliders reach is (300 × 9.80 × tan 70°)^½ = 89.9 m/s */
    const box = { l: 900, r: 1340, t: 170, b: 610 };
    const ax = axes(ctx, box, [0, 70], [0, 100], { xl: 'θ (°)', yl: 'v (m/s)', xc: C('angle'), yc: C('velocity'), nx: 7, ny: 5, fx: (q) => String(Math.round(q)), fy: (q) => String(Math.round(q)) });
    F.plot(ctx, ax, (q) => ideal(q), C('velocity'), { w: 5, x: [0, 70] });
    const gx = ax.X(th.v), gy = ax.Y(vi);
    line(ctx, gx, box.b, gx, gy, C('angle'), 2, [4, 8]); line(ctx, box.l, gy, gx, gy, C('velocity'), 2, [4, 8]);
    dot(ctx, gx, gy, C('velocity'), true, 10);
    text(ctx, fmt(vi, 1) + ' m/s', th.v > 22 ? gx - 16 : gx + 16, gy - 20, C('velocity'), { size: 20, weight: 600, align: th.v > 22 ? 'right' : 'left', bg: alpha(PAL.panel, 0.85) });
    text(ctx, 'the ideal speed on a ' + sig3(r.v) + ' m curve', box.l + 14, box.t + 22, PAL.muted, { size: 18, align: 'left' });
    headline(ctx, 'Banked at ' + fmt(th.v, 1) + '°, a ' + sig3(r.v) + ' m curve needs no friction at ' + fmt(vi, 1) + ' m/s, about ' + sig3(vi * 3.6) + ' km/h.');
    ro.set(`\\kv = (\\kr\\kg\\tan\\ktheta)^{1/2} = \\left[(${sig3t(r.v)}\\ \\text{m})(9.80\\ \\text{m/s}^2)\\tan ${fmt(th.v, 1)}^\\circ\\right]^{1/2} = ${fmt(vi, 1)}\\ \\text{m/s}`,
      'The mass cancels, so one bank suits every car at this speed.');
  }
  hover(d.stage, () => [{ x: O.x, y: O.y, r: 70, name: 'the car, seen from behind' }]);
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: a car round a vertical loop at a constant speed. The track's normal
   force and the car's weight together supply the centripetal force, and
   the track has most to do at the bottom and least at the top. One scale
   for the loop (26 units a meter, which holds the 10 m loop) and one for
   the two forces (0.010 units a newton). The car travels, so the figure
   runs a cycle of one turn and carries the transport.
===================================================================== */
(function () {
  const H = 720, d = sim('sim-loop', H), M = 500, SC = 26, FS = 0.010;
  const v = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 6, max: 13, step: 0.1, value: 12, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of the car' });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 5, max: 10, step: 0.5, value: 8, unit: 'm', dec: 1, onInput: reset, aria: 'radius of the loop' });
  /* the speed at which the top of the loop needs nothing from the track, and the radius at which the set speed is that speed */
  v.mark([{ at: () => Math.sqrt(G * r.v), label: 'v = √(gr): the top needs nothing from the track' }]);
  r.mark([{ at: () => (v.v * v.v) / G, label: 'r = v²/g: the top needs nothing from the track' }]);
  const period = () => (TAU * r.v) / v.v;
  const cy = cycle(period, 0.8);
  function reset() { cy.reset(); }
  /* phi is measured from the bottom of the loop. A track can push a car but never pull it, so what
     the relation gives is the force the circle asks of the track, and where that falls below zero
     the car has already left the track: the figure clamps the force at zero, draws no arrow there
     and says in words that contact is lost. */
  const asked = (phi) => (M * v.v * v.v) / r.v + M * G * Math.cos(phi);
  const normal = (phi) => Math.max(0, asked(phi));
  /* the angle from the bottom at which contact is lost, or 180° where it is never lost */
  const loseAt = () => { const c = -(v.v * v.v) / (G * r.v); return c <= -1 ? Math.PI : Math.acos(c); };
  const cx = 370, gy = 640;
  let CAR = { x: 0, y: 0 };
  function draw() {
    const { ctx } = begin(d.c);
    const phi = (v.v * cy.now()) / r.v, Nt = asked(Math.PI), Nnow = normal(phi), vmin = Math.sqrt(G * r.v);
    const phiLose = loseAt(), inContact = Nnow > 0, R = r.v * SC, cyy = gy - 14 - R, col = F.ref('loop-car');
    const L = labeller(ctx, H); L.block(0, 0, 1400, 92);
    /* the track: a rail round the loop, with the approach and the run-out crossing at the bottom */
    ctx.save(); ctx.strokeStyle = F.ref('track'); ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(40, gy); ctx.lineTo(cx - 200, gy); ctx.quadraticCurveTo(cx - 40, gy, cx + 50, cyy + R - 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(700, gy); ctx.lineTo(cx + 200, gy); ctx.quadraticCurveTo(cx + 40, gy, cx - 50, cyy + R - 5); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cyy, R, 0, TAU); ctx.stroke();
    ctx.strokeStyle = PAL.panel; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cyy, R, 0, TAU); ctx.stroke(); ctx.restore();
    const px = cx + R * Math.sin(phi), py = cyy + R * Math.cos(phi);
    const tx = Math.cos(phi), ty = -Math.sin(phi);                              /* along the track */
    line(ctx, cx, cyy, px, py, C('position'), 2, [6, 8]);
    L.add('r = ' + fmt(r.v, 1) + ' m', cx + (px - cx) * 0.45, cyy + (py - cyy) * 0.45, -tx, -ty, C('position'), 20, 22);
    /* the stretch of the loop the car cannot keep contact along, drawn broken */
    if (phiLose < Math.PI) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cyy, R, Math.PI / 2 - phiLose, Math.PI / 2 - (TAU - phiLose), true);
      ctx.strokeStyle = PAL.panel; ctx.lineWidth = 12; ctx.stroke();
      ctx.strokeStyle = F.ref('track'); ctx.lineWidth = 4; ctx.setLineDash([12, 12]); ctx.stroke(); ctx.restore();
      text(ctx, 'The car cannot keep contact along the broken stretch.', cx, gy + 46, PAL.muted, { size: 17, align: 'center' });
    }
    /* the car rides the inside of the rail. The weight is drawn from the front of the car and the normal force from the
       back, a little apart, so that at the top and the bottom, where both lie along one line, each can still be read */
    const ix = (cx - px) / R, iy = (cyy - py) / R, ccx = px + ix * 16, ccy = py + iy * 16;
    CAR = { x: ccx, y: ccy };
    ctx.save(); ctx.translate(px, py); ctx.rotate(-phi); ctx.translate(0, -10); car(ctx, 0, 0, col, 1.05); ctx.restore();
    const nx0 = ccx - tx * 22, ny0 = ccy - ty * 22, wx0 = ccx + tx * 22, wy0 = ccy + ty * 22, WL = M * G * FS;
    if (inContact) { const NL = Nnow * FS; arrow(ctx, nx0, ny0, nx0 + ix * NL, ny0 + iy * NL, C('force'), 5); L.add('N', nx0 + ix * NL, ny0 + iy * NL, ix - tx * 0.6, iy - ty * 0.6, C('force'), 22, 18); }
    arrow(ctx, wx0, wy0, wx0, wy0 + WL, C('force'), 5); L.add('w', wx0, wy0 + WL, tx * 0.6, 1, C('force'), 22, 18);
    const VL = v.v * 6;
    arrow(ctx, ccx + ix * 4, ccy + iy * 4, ccx + ix * 4 + tx * VL, ccy + iy * 4 + ty * VL, C('velocity'), 5); L.add('v', ccx + tx * VL, ccy + ty * VL, tx, ty, C('velocity'), 22, 18);
    dot(ctx, cx, cyy, PAL.muted, true, 6);
    L.flush();
    /* the graph: the normal force all the way round the loop */
    /* fixed axes. The angle axis is the whole loop, 0 to 360°. The force at the bottom can reach
       500 × 13²/5 + 4900 = 21,800 N, so the force axis is fixed at 0 to 24,000 N, ticked every 6000. */
    const box = { l: 880, r: 1340, t: 170, b: 590 }, NHI = 24000;
    const { X, Y } = axes(ctx, box, [0, 360], [0, NHI], { xl: 'angle from the bottom of the loop (°)', yl: 'N (N)', xc: PAL.ink, yc: C('force'), nx: 4, ny: 4, fy: (q) => commas(String(Math.round(q))) });
    line(ctx, X(180), box.t, X(180), box.b, alpha(PAL.ink, 0.35), 2, [4, 8]);
    text(ctx, 'the top', X(180), box.t - 14, PAL.muted, { size: 17, align: 'center' });
    curve(ctx, (q) => Math.min(normal(q * RAD), NHI), 0, 360, X, Y, C('force'), 5, 140);
    pinned(ctx, box, X, Y, (phi / TAU) * 360, Nnow, C('force'), sig3(Nnow) + ' N');
    headline(ctx, phiLose < Math.PI ? 'At ' + fmt(v.v, 1) + ' m/s the track stops pushing ' + fmt((phiLose / TAU) * 360, 0) + '° round, and the car leaves it there.'
      : 'The track pushes with ' + sig3(normal(0)) + ' N at the bottom and only ' + sig3(Nt) + ' N at the top.');
    /* where the sum falls below zero the track would have to pull, so the readout shows the sum and then the zero the track gives */
    const Nask = asked(phi);
    readout(d.readout, `\\kN = \\km\\frac{\\kv^2}{\\kr} + \\km\\kg\\cos\\phi = ${sig3t((M * v.v * v.v) / r.v)}\\ \\text{N} + (${sig3t(M * G)}\\ \\text{N})\\cos ${fmt((phi / TAU) * 360, 0)}^\\circ = ${sig3t(Nask)}\\ \\text{N}` + (Nask < 0 ? `\;\\Rightarrow\; \\kN = 0` : ''),
      'The car keeps contact over the top only at $\\kv = \\sqrt{\\kg\\kr}$ = ' + fmt(vmin, 1) + ' m/s or faster.');
  }
  hover(d.stage, () => [{ x: CAR.x, y: CAR.y, r: 40, name: 'the 500 kg car' }, { x: cx, y: 640 - 14 - r.v * SC, r: 16, name: 'the center of the loop' }]);
  register(d.fig, { update: (dt) => cy.step(dt, () => period() / 5), draw });
})();
};
