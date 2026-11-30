/* Figures for section 10.6 Collisions of Extended Bodies in Two Dimensions. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.6'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, hover, cycle, register, begin, line, arrow, dot, text, topline, vbracket, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);
function readout(host, main, small) { tex(host, main); if (small) host.appendChild(el('small', null, small)); }

/* ---------- small helpers shared by the figures ---------- */
const TAU = 2 * Math.PI;
const sgn = (v) => (v < 0 ? '−' : '');
/* three significant figures, never in exponent form */
const sig3 = (x) => { const s = Math.abs(x).toPrecision(3); return sgn(x) + (s.includes('e') ? String(Math.round(Number(s))) : s); };
const ELL = 1.20;                                   /* the stick's length, the book's 1.20 m, held fixed */
/* a uniform stick of width w from (x1, y1) to (x2, y2), in color */
function stick(ctx, x1, y1, x2, y2, w, color) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}
/* a nail head at (x, y): a filled dot with a lighter centre */
function nail(ctx, x, y, color = PAL.ink) { dot(ctx, x, y, color, true, 8); dot(ctx, x, y, PAL.panel, true, 3); }
/* a flat disk of radius r centred on (x, y), seen from above */
function disk(ctx, x, y, r, color) { dot(ctx, x, y, color, true, r); dot(ctx, x, y, PAL.panel, false, r * 0.45); }
/* a clockwise arc arrow about (cx, cy) of radius R from angle a0 through da (radians, canvas sense) */
function arcArrow(ctx, cx, cy, R, a0, da, color, w = 4) {
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a0 + da, da < 0); ctx.stroke();
  const a1 = a0 + da, tx = cx + R * Math.cos(a1), ty = cy + R * Math.sin(a1), dir = Math.sign(da) || 1;
  const hx = -Math.sin(a1) * dir, hy = Math.cos(a1) * dir;   /* the tangent in the direction of travel */
  ctx.beginPath(); ctx.moveTo(tx + hx * 12, ty + hy * 12); ctx.lineTo(tx - hy * 8 - hx * 4, ty + hx * 8 - hy * 4); ctx.lineTo(tx + hy * 8 - hx * 4, ty - hx * 8 - hy * 4); ctx.closePath(); ctx.fill(); ctx.restore();
}
/* four significant figures, for the moment of inertia the book prints as 1.032 */
const sig4 = (x) => { const s = x.toPrecision(4); return s.includes('e') ? String(Number(s)) : s; };

/* =====================================================================
   FIGURE 10.33: the disk slides toward the nailed stick, sticks to its
   side, and the two turn together about the nail. Three pairs of bars to
   the right carry the angular momentum, the kinetic energy and the linear
   momentum before and after. Moving: the approach is the clock.
   Scene: the table seen from above, x 40 to 880, y 100 to 756; 235 units
   per metre about the nail at (470, 430), so the 1.20 m stick turns full
   circles inside the table. The disk's speed is Example 10.15's 30.0 m/s.
   v′ and v_CM are drawn at 18 units per m/s, v at a quarter of that; the
   numbers are written. Bar caps hold every slider setting: 4 kg·m²/s, 50 J,
   5 kg·m/s.
===================================================================== */
(function () {
  const d = sim('sim-disk-stick', 780);
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.1, max: 1.2, step: 0.01, value: 1.2, unit: 'm', dec: 2, onInput: reset, aria: 'where the disk strikes, from the nail', specials: [{ at: 0.8, label: 'percussion point' }], detents: [{ v: 0.1 }, { v: 1.2, label: 'end of the stick' }] });
  const m = ctl(d.controls, { label: '\\km', cls: 'mass', min: 10, max: 100, step: 1, value: 50, unit: 'g', dec: 0, onInput: reset, aria: 'mass of the disk' });
  const M = ctl(d.controls, { label: '\\kM', cls: 'mass', min: 1, max: 4, step: 0.05, value: 2, unit: 'kg', dec: 2, onInput: reset, aria: 'mass of the stick' });
  const V = 30;                                    /* m/s, the example's speed */
  const NX = 470, NY = 430, SC = 235, KV = 18, DR = 15, SW = 18;   /* the nail, units per metre, units per m/s after the strike, the disk's radius, the stick's width */
  const X0 = 62, XC = NX - SW / 2 - DR;            /* where the disk's centre starts and where it touches the stick */
  const state = () => {
    const mk = m.v / 1000, L = mk * V * r.v, Ip = mk * r.v * r.v + (M.v * ELL * ELL) / 3, w = L / Ip;
    const KE = 0.5 * mk * V * V, KEp = 0.5 * Ip * w * w, p = mk * V, pp = (mk * r.v + (M.v * ELL) / 2) * w;
    return { mk, L, Ip, w, KE, KEp, p, pp, tA: (XC - X0) / SC / V, tR: 1.0 };
  };
  const cy = cycle(() => { const s = state(); return s.tA + s.tR; }, 1.2);
  function reset() { cy.reset(); }
  let hits = [];
  hover(d.stage, () => hits);
  function draw() {
    const { ctx, H } = begin(d.c);
    const s = state(), tau = cy.now(), struck = tau >= s.tA - 1e-9, th = struck ? s.w * (tau - s.tA) : 0;
    const dp = s.pp - s.p, same = Math.abs(dp) < 0.005 * s.p;
    const lab = labeller(ctx, H); lab.block(0, 0, 1400, 92);
    /* the table */
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(40, 100, 840, 656); ctx.strokeStyle = PAL.rule; ctx.lineWidth = 1.5; ctx.strokeRect(40, 100, 840, 656); ctx.restore();
    text(ctx, 'frictionless table, seen from above', 864, 124, PAL.muted, { size: 17, align: 'right' });
    const at = (dist, ang) => ({ x: NX + dist * SC * Math.sin(ang), y: NY - dist * SC * Math.cos(ang) });
    const tx = Math.cos(th), ty = Math.sin(th);    /* the way the stick's points move, clockwise as drawn */
    const tip = at(ELL, th), tail = at(-0.05, th), hit = at(r.v, th), pc = at(0.8, th), cm = at(ELL / 2, th);
    const sc = F.ref('stick'), dc = F.ref('disk');
    /* the circle the stick's end sweeps, and where the stick lay */
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.22); ctx.lineWidth = 2; ctx.setLineDash([4, 8]); ctx.beginPath(); ctx.arc(NX, NY, ELL * SC, 0, TAU); ctx.stroke(); ctx.restore();
    if (struck) { const g = at(ELL, 0); line(ctx, NX, NY, g.x, g.y, alpha(sc, 0.3), 3, [10, 10]); }
    else line(ctx, 40, NY - r.v * SC, XC, NY - r.v * SC, alpha(PAL.ink, 0.3), 2, [4, 8]);
    stick(ctx, tail.x, tail.y, tip.x, tip.y, SW, sc);
    dot(ctx, pc.x, pc.y, PAL.panel, false, 5);
    dot(ctx, cm.x, cm.y, PAL.panel, true, 3.5);
    nail(ctx, NX, NY, F.ref('nail'));
    for (let k = 0; k <= 12; k++) { const q = at((ELL * k) / 12, th); lab.block(q.x - 14, q.y - 14, q.x + 14, q.y + 14); }   /* labels keep off the stick */
    hits = [{ x: NX, y: NY, r: 20, name: 'the nail, the pivot' }, { x: pc.x, y: pc.y, r: 16, name: 'the percussion point, 0.80 m from the nail' },
      { x: cm.x, y: cm.y, r: 16, name: 'the stick’s center of mass' }, { x: (cm.x + tip.x) / 2, y: (cm.y + tip.y) / 2, r: 40, name: 'the stick, 1.20 m long' }];
    if (!struck) {
      const dx = X0 + V * tau * SC, dy = NY - r.v * SC;
      disk(ctx, dx, dy, DR, dc); hits.push({ x: dx, y: dy, r: 24, name: 'the disk' });
      arrow(ctx, dx + DR + 4, dy, dx + DR + 4 + (KV / 4) * V, dy, C('velocity'), 5);
      text(ctx, 'v = ' + fmt(V, 1) + ' m/s', Math.max(dx + DR + 4, 56), dy + (r.v > 1.05 ? 30 : -26), C('velocity'), { size: 22, weight: 600 });
      vbracket(ctx, NX + 48, NY, NY - r.v * SC, C('position'), 'r = ' + fmt(r.v, 2) + ' m', 1);
    } else {
      const px = hit.x - (SW / 2 + DR) * tx, py = hit.y - (SW / 2 + DR) * ty;
      disk(ctx, px, py, DR, dc); hits.push({ x: px, y: py, r: 24, name: 'the disk, stuck to the stick' });
      /* the velocities of the disk and of the stick's centre, one scale */
      const vp = r.v * s.w, vcm = (ELL / 2) * s.w, o = SW / 2 + 5;
      const a1 = { x: hit.x + o * tx, y: hit.y + o * ty }, a2 = { x: cm.x + o * tx, y: cm.y + o * ty };
      arrow(ctx, a1.x, a1.y, a1.x + KV * vp * tx, a1.y + KV * vp * ty, C('velocity'), 5);
      arrow(ctx, a2.x, a2.y, a2.x + KV * vcm * tx, a2.y + KV * vcm * ty, C('velocity'), 3);
      const h1y = a1.y + KV * vp * ty;   /* a head near the table's top edge takes its label below */
      lab.add('v′', a1.x + KV * vp * tx, h1y, tx, h1y < 170 ? Math.abs(ty) + 0.6 : ty, C('velocity'), 24, 16);
      lab.add('v_CM', a2.x + KV * vcm * tx, a2.y + KV * vcm * ty, tx, ty, C('velocity'), 22, 16);
      F.rich(ctx, ['the disk moves at ', ['v′ = ' + sig3(vp) + ' m/s', C('velocity')]], 56, 702, { size: 20 });
      F.rich(ctx, ['the stick’s center at ', ['v_CM = ' + sig3(vcm) + ' m/s', C('velocity')]], 56, 732, { size: 20 });
      /* the angular velocity about the nail */
      const AR = r.v * SC < 80 ? r.v * SC + 50 : 50;   /* the arc clears a disk stuck near the nail */
      arcArrow(ctx, NX, NY, AR, -Math.PI / 2 + th - 0.9, 1.8, C('angular-rate'), 4);
      const la = -Math.PI / 2 + th - 0.9 - 14 / AR; lab.add('ω′', NX + (AR + 6) * Math.cos(la), NY + (AR + 6) * Math.sin(la), Math.cos(la), Math.sin(la), C('angular-rate'), 24, 16);
      /* the nail's push on the stick, for a moment at the strike */
      const a = th < 0.35 ? 1 : 1 - (th - 0.35) / 0.5;   /* gone before the stick swings down to it */
      if (!same && a > 0) F.faded(ctx, a, [0, 0], () => {
        const dir = Math.sign(dp), len = Math.min(190, Math.max(34, 80 * Math.abs(dp)));
        arrow(ctx, NX + dir * 14, NY + 40, NX + dir * (14 + len), NY + 40, C('force'), 5);
        text(ctx, 'the nail pushes ' + (dir > 0 ? 'forward' : 'backward'), NX, NY + 72, C('force'), { size: 20, weight: 600, align: 'center' });
      });
    }
    /* the bars: before hollow, after filled (faint until the strike), fixed caps */
    const BX = 1022, BW = 216, pct = (b, a) => { const q = 100 * (a / b - 1), n = Math.abs(q) > 99.5 ? fmt(Math.abs(q), 2) : String(Math.round(Math.abs(q))); return Math.abs(a - b) < 0.005 * b ? 'unchanged' : (q > 0 ? '+' : '−') + n + ' %'; };
    const groups = [
      { cap: 4, before: s.L, after: s.L, color: C('angular-momentum'), name: 'angular momentum', unit: 'kg·m²/s' },
      { cap: 50, before: s.KE, after: s.KEp, color: C('energy'), name: 'kinetic energy', unit: 'J' },
      { cap: 5, before: s.p, after: s.pp, color: C('momentum'), name: 'linear momentum', unit: 'kg·m/s' },
    ];
    groups.forEach((g, i) => {
      const y0 = 150 + i * 205;
      text(ctx, g.name, 930, y0, g.color, { size: 22, weight: 600 });
      if (struck) text(ctx, pct(g.before, g.after), 1362, y0, g.color, { size: 22, weight: 600, align: 'right' });
      [['before', g.before, false], ['after', g.after, true]].forEach(([word, val, filled], j) => {
        const y = y0 + 34 + j * 52, w = Math.max(2, Math.min(1, val / g.cap) * BW);
        text(ctx, word, 930, y + 17, PAL.muted, { size: 18 });
        ctx.save();
        if (filled) { ctx.globalAlpha *= struck ? 1 : 0.3; ctx.fillStyle = g.color; ctx.fillRect(BX, y, w, 34); }
        else { ctx.strokeStyle = g.color; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.strokeRect(BX + 1.5, y + 1.5, Math.max(1, w - 3), 31); }
        ctx.restore();
        text(ctx, sig3(val) + ' ' + g.unit, BX + w + 12, y + 17, filled && !struck ? alpha(g.color, 0.55) : g.color, { size: 19, weight: 600 });
      });
      line(ctx, BX, y0 + 24, BX, y0 + 130, PAL.muted, 2);
    });
    lab.flush();
    topline(ctx, !struck
      ? 'A ' + fmt(m.v, 0) + ' g disk slides at ' + fmt(V, 1) + ' m/s toward a ' + fmt(M.v, 2) + ' kg stick nailed at one end.'
      : 'Stuck together, they turn about the nail at ' + sig3(s.w) + ' rad/s.');
    readout(d.readout, `\\kIprime = \\km\\kr^2 + \\frac{\\kM\\ell^2}{3} = (${sig3(s.mk)}\\ \\text{kg})(${fmt(r.v, 2)}\\ \\text{m})^2 + \\frac{(${fmt(M.v, 2)}\\ \\text{kg})(${fmt(ELL, 2)}\\ \\text{m})^2}{3} = ${sig4(s.Ip)}\\ \\text{kg}\\cdot\\text{m}^2 \\\\ \\kwprime = \\frac{\\km\\kv\\kr}{\\kIprime} = \\frac{(${sig3(s.mk)}\\ \\text{kg})(${fmt(V, 1)}\\ \\text{m/s})(${fmt(r.v, 2)}\\ \\text{m})}{${sig4(s.Ip)}\\ \\text{kg}\\cdot\\text{m}^2} = ${sig3(s.w)}\\ \\text{rad/s}`,
      same ? 'Struck at the percussion point, the nail pushes neither way and the linear momentum stays as it was.'
        : dp > 0 ? 'At the strike the nail pushes forward on the stick, so the linear momentum rises.'
          : 'At the strike the nail pushes backward on the stick, so the linear momentum falls.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => { const s = state(); return cy.now() < s.tA ? s.tA / 1.5 : s.tR / 3.5; }), draw });
})();

/* =====================================================================
   FIGURE 10.34: the nailed stick and a racquet held at the end of its
   handle, struck the same fraction of the way along, beside the graph of
   the force each delivers to its pivot against where it is struck. Still:
   one blow at one point is a picture, not a motion. Both bodies stand 400
   units tall, pivot on y = 530, whatever their lengths; the graph's
   vertical axis is the strike point at the same heights. The blow is 130
   units long and the pivot forces are to its scale, drawn beneath the
   pivots so they never lie along the blow.
===================================================================== */
(function () {
  const d = sim('sim-percussion', 680);
  const f = ctl(d.controls, { label: '\\kr/\\ell', cls: '', min: 0.1, max: 1, step: 0.01, value: 1, unit: 'of the length', dec: 2, aria: 'where the ball strikes, as a fraction of the length from the pivot', specials: [{ at: 2 / 3, label: 'percussion point' }], detents: [{ v: 0.3, label: 'on the shaft' }, { v: 1, label: 'the end' }] });
  const PY = 530, LEN = 400, TY = PY - LEN, SX = 250, RX = 610, FL = 130, FY = PY + 66;
  const G = { l: 940, r: 1330, t: TY, b: PY };
  function racquet(ctx, x, top, base, col) {
    const L = base - top, head = { cy: top + 0.23 * L, rx: 0.17 * L, ry: 0.23 * L }, throat = top + 0.56 * L, grip = base - 0.2 * L, butt = base + 30;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineJoin = 'round';
    ctx.save(); ctx.strokeStyle = alpha(col, 0.4); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, head.cy, head.rx, head.ry, 0, 0, TAU); ctx.clip(); ctx.beginPath();
    for (let k = -6; k <= 6; k++) { ctx.moveTo(x + k * 11, head.cy - head.ry); ctx.lineTo(x + k * 11, head.cy + head.ry); }
    for (let k = -8; k <= 8; k++) { ctx.moveTo(x - head.rx, head.cy + k * 11); ctx.lineTo(x + head.rx, head.cy + k * 11); }
    ctx.stroke(); ctx.restore();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(x, head.cy, head.rx, head.ry, 0, 0, TAU); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - head.rx * 0.62, head.cy + head.ry * 0.8); ctx.quadraticCurveTo(x - 10, throat - 40, x - 5, throat); ctx.moveTo(x + head.rx * 0.62, head.cy + head.ry * 0.8); ctx.quadraticCurveTo(x + 10, throat - 40, x + 5, throat); ctx.stroke();
    ctx.fillRect(x - 8, throat - 4, 16, grip - throat + 4);
    ctx.fillRect(x - 11, grip, 22, butt - grip);
    ctx.fillRect(x - 14, butt - 8, 28, 8);
    ctx.restore();
  }
  let hits = [];
  hover(d.stage, () => hits);
  function draw() {
    const { ctx, H } = begin(d.c);
    const k = 1 - 1.5 * f.v, zero = Math.abs(k) < 0.008, ys = PY - f.v * LEN, yp = PY - (2 / 3) * LEN;
    const lab = labeller(ctx, H); lab.block(0, 0, 1400, 92);
    const sc = F.ref('stick'), nc = F.ref('nail'), bc = F.ref('ball'), rc = F.ref('racquet'), hc = F.ref('hand'), fc = C('force');
    /* the graph: strike point up, level with the bodies; force on the pivot across, positive along the blow */
    const ax = F.axes(ctx, G, [-0.5, 1], [0, 1], { nx: 3, ny: 3, fy: (v) => ['0', '1/3', '2/3', '1'][Math.round(v * 3)], yl: 'strike point, r/ℓ' });
    F.plot(ctx, ax, (q) => ((1 - q) * 2) / 3, fc, { w: 5 });
    /* the percussion level through both bodies and the graph */
    line(ctx, SX - 34, yp, G.l - 56, yp, alpha(PAL.ink, 0.4), 2, [10, 10]); line(ctx, G.l, yp, G.r, yp, alpha(PAL.ink, 0.4), 2, [10, 10]);
    text(ctx, 'percussion point', G.r - 6, yp - 18, PAL.ink, { size: 20, weight: 600, align: 'right' });
    line(ctx, G.l, ys, ax.X(k), ys, alpha(PAL.ink, 0.35), 2, [4, 8]);
    dot(ctx, ax.X(k), ys, fc, true, 10);
    text(ctx, 'backward', ax.X(-0.25), G.b + 58, fc, { size: 19, weight: 600, align: 'center' });
    text(ctx, 'forward', ax.X(0.5), G.b + 58, fc, { size: 19, weight: 600, align: 'center' });
    text(ctx, 'force on the pivot ÷ the blow', (G.l + G.r) / 2, G.b + 88, PAL.ink, { size: 20, weight: 600, align: 'center' });
    hits = [];
    const bodies = [
      { x: SX, pivot: 'nail', force: 'F_nail', blow: 'F', pc: nc },
      { x: RX, pivot: 'hand', force: 'F_hand', blow: 'F_ball', pc: hc },
    ];
    for (const b of bodies) {
      const nailed = b.pivot === 'nail';
      if (nailed) {
        stick(ctx, b.x, PY + 14, b.x, TY, 22, sc); nail(ctx, b.x, PY, nc);
        dot(ctx, b.x - 11 - 18, ys, bc, true, 18); dot(ctx, b.x - 11 - 18, ys, PAL.panel, false, 9);
        hits.push({ x: b.x, y: (PY + TY) / 2, r: 60, name: 'the stick, nailed at its lower end' }, { x: b.x - 29, y: ys, r: 24, name: 'the disk' }, { x: b.x, y: PY, r: 18, name: 'the nail' });
      } else {
        racquet(ctx, b.x, TY, PY, rc); F.fist(ctx, b.x - 2, PY, 1, 0.18, 1, hc);
        dot(ctx, b.x, ys, bc, true, 16); ctx.save(); ctx.strokeStyle = PAL.panel; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x - 22, ys, 20, -0.7, 0.7); ctx.stroke(); ctx.beginPath(); ctx.arc(b.x + 22, ys, 20, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); ctx.restore();
        hits.push({ x: b.x, y: TY + 0.23 * LEN, r: 70, name: 'the racquet' }, { x: b.x, y: ys, r: 22, name: 'the ball' }, { x: b.x + 40, y: PY + 8, r: 44, name: 'the hand' });
      }
      dot(ctx, b.x, yp, PAL.panel, false, 6);
      hits.push({ x: b.x, y: yp, r: 14, name: 'the percussion point' });
      /* the blow */
      const bx = b.x + (nailed ? 16 : 22);
      arrow(ctx, bx, ys, bx + FL, ys, fc, 5);
      lab.add(b.blow, bx + FL, ys, 1, 0, fc, 24, 16);
      /* the force the body delivers to its pivot, beneath it */
      line(ctx, b.x, PY + (nailed ? 16 : 32), b.x, FY, alpha(PAL.ink, 0.35), 2, [4, 8]);
      if (zero) text(ctx, b.force + ' = 0', b.x, FY, fc, { size: 24, weight: 600, align: 'center', bg: PAL.panel });
      else {
        arrow(ctx, b.x, FY, b.x + FL * k, FY, fc, 5);
        lab.add(b.force, b.x + FL * k, FY, Math.sign(k), 0, fc, 24, 16);
      }
    }
    vbracket(ctx, SX - 84, PY, ys, C('position'), 'r = ' + fmt(f.v * ELL, 2) + ' m', -1);
    text(ctx, 'stick nailed at one end', SX, 652, sc, { size: 19, weight: 600, align: 'center' });
    text(ctx, 'racquet held by its handle', RX, 652, rc, { size: 19, weight: 600, align: 'center' });
    lab.flush();
    const part = fmt(Math.abs(k), 2) + ' of the blow';
    topline(ctx, zero
      ? 'Struck at the percussion point, the stick puts no force on its nail, nor the racquet on the hand.'
      : k < 0 ? 'Struck ' + (f.v > 0.995 ? 'at the end' : 'beyond the percussion point') + ', the stick pulls back on its nail, and the racquet on the hand, with ' + part + '.'
        : 'Struck ' + (f.v < 0.4 ? 'near the pivot' : 'short of the percussion point') + ', the stick pushes forward on its nail, and the racquet into the palm, with ' + part + '.');
    readout(d.readout, `\\frac{\\kF_{\\text{nail}}}{\\kF} = \\frac{\\kF_{\\text{hand}}}{\\kF_{\\text{ball}}} = 1 - \\frac{3}{2}\\,\\frac{\\kr}{\\ell} = 1 - \\frac{3}{2}\\times${zero ? '\\tfrac{2}{3}' : fmt(f.v, 2)} = ${zero ? '0' : sgn(k) + fmt(Math.abs(k), 2)}`,
      'Forward is the way of the blow. The stick and the racquet are both taken as uniform rods turning about one end.');
  }
  register(d.fig, { update: () => {}, draw });
})();
};
