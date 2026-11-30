/* Figures for section 7.1 Work: The Scientific Definition. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.1'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, topline, vbracket } = F;
const sim = (id, H) => F.sim(root, id, H);

/* ---------- small helpers shared by the two figures ---------- */
const G = 9.80, TAU = 2 * Math.PI, RAD = Math.PI / 180;
const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const tx$ = (s) => s.replace(/,/g, '{,}').replace(/ × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/, (_, e) => ' \\times 10^{' + [...e].map((c) => Object.keys(SUPS).find((k) => SUPS[k] === c)).join('') + '}');
const sgn = (v) => (v < 0 ? '−' : '');
/* three significant figures, never in exponent form, with commas */
function sig3(x) {
  if (Math.abs(x) < 1e-9) return '0';
  const s = Math.abs(x).toPrecision(3);
  return sgn(x) + (s.includes('e') || Math.abs(x) >= 1000 ? commas(String(Math.round(Math.abs(x)))) : s);
}

/* ---------- sprites ---------- */
/* a lawn mower facing right with its wheels on (x, y): deck, engine, two wheels and a handle that
   runs up and back to the grip at MOWER_GRIP (times s) from (x, y) */
const MOWER_GRIP = { x: -118, y: -100 };
function mower(ctx, x, y, color, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s);
  ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = 7 / s; ctx.beginPath(); ctx.moveTo(34, -30); ctx.lineTo(118, -100); ctx.moveTo(110, -100); ctx.lineTo(128, -100); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-58, -14); ctx.lineTo(-58, -26); ctx.quadraticCurveTo(-54, -34, -40, -34); ctx.lineTo(30, -34); ctx.quadraticCurveTo(44, -34, 46, -14); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-14, -34, 22, 15, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(-18, -54, 8, 6);
  [-34, 24].forEach((wx) => {
    ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.arc(wx, -14, 14, 0, TAU); ctx.fill();
    ctx.lineWidth = 6 / s; ctx.beginPath(); ctx.arc(wx, -14, 14 - 3 / s, 0, TAU); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(wx, -14, 4, 0, TAU); ctx.fill();
  });
  ctx.restore();
}
/* a person seen from the side, feet on the ground line y under (x, y), k times 350 units tall:
   round-ended limbs bent at the knee and the elbow, the far arm and leg drawn paler behind.
   `feet` are the x of the near and the far foot and how far each is lifted; `hands` are where
   the two hands hold; `lean` is how far the shoulders stand ahead of the feet and `leg` the length of a shin. */
function body(ctx, x, y, k, c, feet, hands, lean = 44, leg = 100) {
  const limb = (pts, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w * k; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); };
  const mid = (a, b, l, side) => { const dx = b[0] - a[0], dy = b[1] - a[1], Ld = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, l * l - (Ld * Ld) / 4)); return [a[0] + dx / 2 + (dy / Ld) * h * side, a[1] + dy / 2 - (dx / Ld) * h * side]; };
  const hip = [x + 6 * k, y - 172 * k], sh = [x + lean * k, y - 270 * k], far = alpha(c, 0.55);
  const foot = (f) => [f.x, y - f.lift];
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  limb([hip, mid(hip, foot(feet[1]), leg * k, 1), foot(feet[1]), [feet[1].x + 24 * k, y - feet[1].lift - 2]], 21, far);
  limb([sh, mid(sh, hands[1], 60 * k, -1), hands[1]], 14, far);
  limb([hip, sh], 50, c);
  limb([hip, mid(hip, foot(feet[0]), leg * k, 1), foot(feet[0]), [feet[0].x + 24 * k, y - feet[0].lift - 2]], 22, c);
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(sh[0] + 24 * k, sh[1] - 50 * k, 29 * k, 0, TAU); ctx.fill();
  limb([sh, mid(sh, hands[0], 60 * k, -1), hands[0]], 15, c);
  ctx.restore();
}
/* a briefcase hanging from the top of its handle at (x, y): BC_W wide, its base BC_H below the grip */
const BC_W = 130, BC_H = 116;
function briefcase(ctx, x, y, c) {
  ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, y + 24); ctx.lineTo(x - 26, y + 8); ctx.quadraticCurveTo(x - 26, y, x - 18, y); ctx.lineTo(x + 18, y); ctx.quadraticCurveTo(x + 26, y, x + 26, y + 8); ctx.lineTo(x + 26, y + 24); ctx.stroke();
  ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.roundRect(x - BC_W / 2, y + 24, BC_W, BC_H - 24, 9); ctx.fill();
  ctx.fillStyle = alpha(c, 0.22); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - BC_W / 2, y + 50); ctx.lineTo(x + BC_W / 2, y + 50); ctx.stroke();
  ctx.fillStyle = c; ctx.fillRect(x - 44, y + 43, 12, 14); ctx.fillRect(x + 32, y + 43, 12, 14);
  ctx.restore();
}
/* the hand that holds the briefcase: a fist closed on the handle at (x, y) and a forearm that fades out upward */
function holdingHand(ctx, x, y, c) {
  ctx.save(); const g = ctx.createLinearGradient(0, y - 170, 0, y - 40); g.addColorStop(0, alpha(c, 0)); g.addColorStop(1, alpha(c, 0.85));
  ctx.strokeStyle = g; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(x - 30, y - 170); ctx.lineTo(x - 3, y - 12); ctx.stroke();
  ctx.fillStyle = PAL.panel; ctx.beginPath(); ctx.roundRect(x - 25, y - 20, 50, 36, 15); ctx.fill();
  ctx.fillStyle = alpha(c, 0.85); ctx.fill(); ctx.restore();
}

/* =====================================================================
   FIGURE 7.2: the five examples of work. Two scenes share one relation.
   In (a) a person pushes a lawn mower with a force F at θ below the
   direction of motion; in (b) to (e) a hand holds a briefcase up with a
   vertical force while the briefcase stays put, goes level, climbs
   stairs or is lowered. The object travels d once per loop and a signed
   bar fills with the work done so far.
===================================================================== */
(function () {
  const d = sim('sim-work', 720);
  const DEF = {
    m: { th: { min: 0, max: 75, step: 5, value: 35, unit: '°', dec: 0 }, d: { min: 0, max: 40, step: 0.5, value: 25, unit: 'm', dec: 1 }, thS: [], dS: [{ at: 0, label: 'no motion' }], WR: 4000, tick: 2000, name: 'mower' },
    b: { th: { min: 0, max: 180, step: 5, value: 50, unit: '°', dec: 0 }, d: { min: 0, max: 4, step: 0.1, value: 3, unit: 'm', dec: 1 }, thS: [{ at: 90, label: '(c) level ground' }, { at: 180, label: '(e) lowered' }], dS: [{ at: 0, label: '(b) held still' }], WR: 400, tick: 200, name: 'briefcase' },
  };
  const sc = F.choice(d.controls, { label: '\\text{scene}', options: [{ value: 'm', label: 'lawn mower (a)' }, { value: 'b', label: 'briefcase (b) to (e)' }], value: 'm', aria: 'scene', onInput: swap });
  const Fc = ctl(d.controls, { label: '\\kF', cls: 'force', min: 20, max: 100, step: 2.5, value: 75, unit: 'N', dec: 1, onInput: reset, aria: 'force' });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', ...DEF.m.th, onInput: reset, aria: 'angle between the force and the displacement' });
  const dd = ctl(d.controls, { label: '\\kd', cls: 'position', ...DEF.m.d, onInput: reset, aria: 'displacement', specials: DEF.m.dS });
  const ro = F.readout(d);
  const cy = cycle(() => 1, 1.2);            /* one trip per loop, counted as the fraction of it that is done */
  function reset() { cy.reset(); }
  function swap() { const o = DEF[sc.value]; th.range(o.th); th.mark(o.thS); dd.range(o.d); dd.mark(o.dS); cy.reset(); }
  /* fixed scales. Mower: 12 units a metre along the ground (40 m is 480), forces 1.8 units a newton
     (100 N is 180). Briefcase: 70 units a metre (4 m is 280), forces 2 units a newton, the path centred on the stage and
     moved only as far as keeps the force's tip and the briefcase's base on it. The bar of
     work runs to ±4000 J for the mower (100 N × 40 m) and ±400 J for the briefcase (100 N × 4 m). */
  const GY = 590, X0 = 270, SCM = 12, KM = 1.8, MS = 2.3, PK = 1.1;
  const CX = 600, CY = 415, SCB = 70, KB = 2;
  const BAR = { l: 1262, r: 1304, t: 152, b: 660 };
  function vectors(ctx, lab, p, u, Fdir, Fv, K, cs, sn, ang, a0, a1, off = 0) {
    /* the force from p, its component along the motion u, the dashed drop between their tips and the angle */
    const cf = C('force'), L = Fv * K, tip = { x: p.x + Fdir.x * L, y: p.y + Fdir.y * L };
    const q = { x: p.x + cs * off, y: p.y + sn * off }, ct = { x: q.x + u.x * L * cs, y: q.y + u.y * L * cs };   /* off sets the component beside a displacement drawn through p */
    if (ang > 2 && ang < 178) F.angleArc(ctx, p, 64, a0, a1, 'θ = ' + fmt(ang, 0) + '°', lab, C('angle'));
    if (Math.abs(cs) > 0.02 && sn > 0.08) {
      line(ctx, tip.x, tip.y, ct.x, ct.y, alpha(cf, 0.7), 2, [4, 8]);
      line(ctx, q.x, q.y, ct.x, ct.y, PAL.panel, 9); arrow(ctx, q.x, q.y, ct.x, ct.y, cf, 3);
    }
    line(ctx, p.x, p.y, tip.x, tip.y, PAL.panel, 11); arrow(ctx, p.x, p.y, tip.x, tip.y, cf, 6);
    return { tip, ct };
  }
  function bar(ctx, o, W, Wtot) {
    const ce = C('energy'), mid = (BAR.t + BAR.b) / 2, Y = (w) => mid - Math.max(-1, Math.min(1, w / o.WR)) * (BAR.b - BAR.t) / 2, xm = (BAR.l + BAR.r) / 2;
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(BAR.l, BAR.t, BAR.r - BAR.l, BAR.b - BAR.t); ctx.restore();
    for (let w = -o.WR; w <= o.WR + 1; w += o.tick) {
      line(ctx, BAR.r, Y(w), BAR.r + 8, Y(w), PAL.muted, 2);
      text(ctx, sig3(w), BAR.r + 14, Y(w), PAL.muted, { size: 17, base: 'middle' });
    }
    ctx.save(); ctx.fillStyle = ce; ctx.fillRect(BAR.l, Math.min(mid, Y(W)), BAR.r - BAR.l, Math.abs(Y(W) - mid)); ctx.restore();
    ctx.save(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.strokeRect(BAR.l, BAR.t, BAR.r - BAR.l, BAR.b - BAR.t); ctx.restore();
    line(ctx, BAR.l - 10, mid, BAR.r + 8, mid, PAL.ink, 2.5);
    if (Math.abs(Wtot) > 1e-9) line(ctx, BAR.l - 10, Y(Wtot), BAR.r, Y(Wtot), ce, 3, [6, 6]);
    text(ctx, 'W = ' + sig3(W) + ' J', BAR.l - 18, Math.max(BAR.t + 14, Math.min(BAR.b - 14, Y(W))), ce, { size: 22, weight: 600, align: 'right', base: 'middle', bg: alpha(PAL.panel, 0.9) });
    text(ctx, 'work done on the ' + o.name + ' (J)', 1384, 106, ce, { size: 18, weight: 600, align: 'right' });
    text(ctx, 'energy goes in', BAR.r, BAR.t - 14, PAL.muted, { size: 17, align: 'right' });
    text(ctx, 'energy comes out', BAR.r, BAR.b + 36, PAL.muted, { size: 17, align: 'right' });
  }
  function draw() {
    const { ctx } = begin(d.c);
    const o = DEF[sc.value], Fv = Fc.v, ang = th.v, D = dd.v, cs = Math.cos(ang * RAD), sn = Math.sin(ang * RAD);
    const s = D * cy.now(), W = Fv * s * cs, Wtot = Fv * D * cs, cp = C('position'), cf = C('force');
    const lab = F.labeller(ctx, 720, { headline: true });
    if (sc.value === 'm') {
      /* (a) the mower on level ground, the person behind it with both hands on the grip */
      line(ctx, 40, GY, 1180, GY, PAL.muted, 3);
      const gx = X0 + s * SCM, gy = GY + MOWER_GRIP.y * MS, mx = gx - MOWER_GRIP.x * MS, px = gx - 112;
      const moving = s > 0.02 && s < D - 0.02, ph = (s * SCM) / 34, c1 = moving ? Math.cos(ph) : 1, s1 = moving ? Math.sin(ph) : 0;
      mower(ctx, mx, GY, F.ref('mower'), MS);
      body(ctx, px, GY, PK, F.ref('pusher'),
        [{ x: px + (-12 + 50 * c1) * PK, lift: Math.max(0, s1) * 16 * PK }, { x: px + (-12 - 50 * c1) * PK, lift: Math.max(0, -s1) * 16 * PK }],
        [[gx - 4, gy], [gx + 8, gy + 4]]);
      /* the displacement along the ground, a hollow dot where the grip started and a filled one under where it is */
      if (D > 0.02) {
        line(ctx, X0, GY + 46, X0 + D * SCM, GY + 46, PAL.panel, 9); arrow(ctx, X0, GY + 46, X0 + D * SCM, GY + 46, cp, 5);
      }
      dot(ctx, X0, GY + 46, cp, false, 9);
      text(ctx, 'd = ' + fmt(D, 1) + ' m', Math.max(X0 + (D * SCM) / 2, X0 + 60), GY + 86, cp, { size: 22, weight: 600, align: 'center' });
      const v = vectors(ctx, lab, { x: gx, y: gy }, { x: 1, y: 0 }, { x: cs, y: sn }, Fv, KM, cs, sn, ang, -ang * RAD, 0);
      lab.add('F = ' + fmt(Fv, 1) + ' N', v.tip.x, v.tip.y, ang < 20 ? 1 : ang < 55 ? -0.5 : -1, ang < 20 ? 0.3 : ang < 55 ? 1 : 0, cf, 22, 18);
      if (Math.abs(cs) > 0.02 && sn > 0.08) lab.add('F cos θ = ' + fmt(Fv * cs, 1) + ' N', gx + Math.max(60, (Fv * KM * cs) / 2), gy, 0, -1, cf, 20, 16);
    } else {
      /* (b) to (e) the briefcase, held up by a vertical force, travels d along u; the path is centred on the stage */
      const u = { x: sn, y: -cs }, Lp = D * SCB, hv = Math.abs((Lp / 2) * cs), cyc = Math.min(589 - hv, Math.max(CY, 112 + Fv * KB + hv));
      const S = { x: CX - (u.x * Lp) / 2, y: cyc - (u.y * Lp) / 2 }, h = { x: S.x + u.x * s * SCB, y: S.y + u.y * s * SCB };
      /* where the path runs along the force, the arrow of d is drawn beside the briefcase so the two can be told apart */
      const A = { x: S.x + (BC_W / 2 + 26) * Math.max(0, Math.min(1, (Math.abs(cs) - 0.85) / 0.1)), y: S.y };
      const lowered = ang >= 179.5, cb = F.ref('briefcase');
      /* stairs under the path where it is no steeper than stairs are: six steps, each tread below the line of the path */
      const still = D < 0.02;
      if (still) { ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(40, cyc + BC_H + 14, 1040, 720); ctx.restore(); line(ctx, 40, cyc + BC_H + 14, 1080, cyc + BC_H + 14, PAL.muted, 2.5); }
      else if (ang >= 45 && ang <= 135) {
        const off = BC_H + 14 + (BC_W / 4) * Math.abs(cs / sn), n = 6, run = (320 * sn) / n, rise = (320 * cs) / n;
        let x = CX - 160 * u.x, y = cyc - 160 * u.y + off;
        ctx.save(); ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(x, y);
        for (let i = 0; i < n; i++) { if (rise >= 0) { x += run; ctx.lineTo(x, y); y -= rise; ctx.lineTo(x, y); } else { y -= rise; ctx.lineTo(x, y); x += run; ctx.lineTo(x, y); } }
        ctx.lineTo(1080, y); ctx.lineTo(1080, 720); ctx.lineTo(40, 720); ctx.closePath();
        ctx.fillStyle = PAL.soft; ctx.fill(); ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      }
      briefcase(ctx, h.x, h.y, cb);
      lab.place({ l: h.x - BC_W / 2, t: h.y, r: h.x + BC_W / 2, b: h.y + BC_H }); if (!lowered) lab.place({ l: h.x - 48, t: h.y - 120, r: h.x + 26, b: h.y });
      if (lowered) {
        /* (e) the rope runs up over the wheel of the generator */
        const wy = 124, wr = 30;
        line(ctx, h.x, h.y, h.x, wy, PAL.ink, 3);
        ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(h.x - wr, wy, wr, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
        dot(ctx, h.x - wr, wy, PAL.ink, true, 6);
        lab.place({ l: h.x - 2 * wr, t: wy - wr, r: h.x, b: wy + wr });
        text(ctx, 'electric generator', h.x - 2 * wr - 16, wy, PAL.ink, { size: 20, align: 'right', base: 'middle' });
      } else holdingHand(ctx, h.x, h.y, PAL.ink);
      if (!still) { line(ctx, A.x, A.y, A.x + u.x * Lp, A.y + u.y * Lp, PAL.panel, 9); arrow(ctx, A.x, A.y, A.x + u.x * Lp, A.y + u.y * Lp, cp, 5); dot(ctx, A.x, A.y, cp, false, 9); }
      const v = vectors(ctx, lab, h, u, { x: 0, y: -1 }, Fv, KB, still ? 0 : cs, still ? 0 : sn, still ? 0 : ang, (90 - ang) * RAD, 90 * RAD, 14);
      lab.add('F = ' + fmt(Fv, 1) + ' N', v.tip.x, v.tip.y + 14, -1, 0, cf, 22, 16);
      if (!still && Math.abs(cs) > 0.02 && sn > 0.08) lab.add('F cos θ = ' + fmt(Fv * cs, 1) + ' N', v.ct.x, v.ct.y, cs, sn, cf, 20, 18);
      if (D > 0.02 && (ang < 20 || ang > 160)) lab.add('d = ' + fmt(D, 1) + ' m', A.x + (u.x * Lp) / 2, A.y + (u.y * Lp) / 2, 1, 0, cp, 22, 16);
      else if (D > 0.02) lab.add('d = ' + fmt(D, 1) + ' m', A.x + u.x * Lp, A.y + u.y * Lp, u.x, u.y, cp, 22, 18);
      else lab.add('d = 0', h.x + BC_W / 2, h.y + 70, 1, 0, cp, 22, 16);
    }
    lab.flush();
    bar(ctx, o, W, Wtot);
    const it = 'The ' + o.name;
    topline(ctx, D < 0.02 ? it + ' does not move, so the force does no work on it.'
      : Math.abs(cs) < 0.005 ? 'The force is perpendicular to the motion, so it does no work however far the ' + o.name + ' goes.'
      : it + ' has gone ' + fmt(s, 1) + ' m of ' + fmt(D, 1) + ' m and the force has done ' + sig3(W) + ' J of work on it.');
    /* the relation takes the form of the case: at 90° the cosine is the zero that empties the product,
       and at 180° it bends into the minus sign of work done against the motion */
    const nums = `(\\mk{Fv}{${fmt(Fv, 1)}}\\ \\text{N})(\\mk{dv}{${fmt(D, 1)}}\\ \\text{m})`;
    ro.set(ang === 90
      ? `\\mk{W}{\\kW} = \\mk{F}{\\kF}\\mk{d}{\\kd}\\mk{c}{\\cos\\ktheta} = ${nums}\\mk{cv}{\\cos 90^\\circ} = \\mk{Wv}{0}\\ \\text{J}`
      : ang === 180
        ? `\\mk{W}{\\kW} = \\mk{c}{-}\\mk{F}{\\kF}\\mk{d}{\\kd} = \\mk{cv}{-}${nums} = \\mk{Wv}{${tx$(sig3(Wtot))}}\\ \\text{J}`
        : `\\mk{W}{\\kW} = \\mk{F}{\\kF}\\mk{d}{\\kd}\\mk{c}{\\cos\\ktheta} = ${nums}\\mk{cv}{\\cos ${fmt(ang, 0)}^\\circ} = \\mk{Wv}{${tx$(sig3(Wtot))}}\\ \\text{J}`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 0.2), draw });
})();

/* =====================================================================
   SIM: the size of a joule. A mass is lifted steadily through a height,
   to scale beside a person, so the force on it is its weight and the
   angle between that force and the displacement is zero. The work is
   marked on an upright ladder of powers of ten beside the section's
   other energies: the apple, the lawn mower of Example 7.1, a food
   calorie and a day's food. Still: the figure answers its sliders.
===================================================================== */
(function () {
  const d = sim('sim-joule', 720);
  const kg = (lg) => Math.pow(10, lg);
  const mm = ctl(d.controls, { label: '\\km', cls: 'mass', min: -1.3, max: 2, step: 0.01, value: -1, unit: 'kg', fmt: (lg) => sig3(kg(lg)) + ' kg', aria: 'mass lifted' });
  const hh = ctl(d.controls, { label: '\\kd', cls: 'position', min: 0.1, max: 2, step: 0.05, value: 1, unit: 'm', dec: 2, aria: 'height it is lifted through' });
  /* the lift: 200 units a metre, so 2 m is 400 and the person, 1.7 m, stands 340. The ladder: 60 units
     a power of ten from 0.01 J at the foot to 10 MJ at the top. Neither scale moves. */
  const GY = 650, SC = 200, OX = 390, PX = 150, PK = (1.7 * 200) / 350, LO = -2, HI = 7, XL = 930, XR = 970, YB = 656, STEP = 60;
  const Ye = (E) => YB - (Math.log10(E) - LO) * STEP;
  const DEC = ['0.01 J', '0.1 J', '1 J', '10 J', '100 J', '1 kJ', '10 kJ', '100 kJ', '1 MJ', '10 MJ'];
  const MARKS = [
    { E: 0.98, label: 'an apple lifted about a meter, 1 J', ref: 'apple' },
    { E: 1536, label: 'the lawn mower of Example 7.1, 1,536 J' },
    { E: 4186, label: 'one food calorie, 4,186 J' },
    { E: 1.0e7, label: 'a day’s food, 10,000 kJ' },
  ];
  function apple(ctx, x, y, r, c) {
    ctx.save(); ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x - r * 0.36, y - r, r * 0.9, 0, TAU); ctx.arc(x + r * 0.36, y - r, r * 0.9, 0, TAU); ctx.fill();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - r * 1.7); ctx.quadraticCurveTo(x + 2, y - r * 2.2, x + r * 0.4, y - r * 2.4); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + r * 0.75, y - r * 2.15, r * 0.42, r * 0.2, -0.5, 0, TAU); ctx.fill(); ctx.restore();
  }
  function draw() {
    const { ctx } = begin(d.c);
    const m = kg(mm.v), h = hh.v, Fw = m * G, W = Fw * h, ce = C('energy'), cf = C('force'), cp = C('position');
    /* the lift, to scale: the person for size, the load's outline where it started and the load where it is now */
    const isApple = m <= 0.3, side = isApple ? 40 : Math.max(40, SC * Math.cbrt(m / 800)), base = GY - h * SC, top = base - side;
    line(ctx, 60, GY, 640, GY, PAL.muted, 3);
    body(ctx, PX, GY, PK, alpha(PAL.ink, 0.4), [{ x: PX + 14 * PK, lift: 0 }, { x: PX - 8 * PK, lift: 0 }], [[PX + 22 * PK, GY - 152 * PK], [PX + 8 * PK, GY - 152 * PK]], 12, 87);
    text(ctx, 'a person, 1.7 m', PX + 20, GY + 32, PAL.muted, { size: 17, align: 'center' });
    ctx.save(); ctx.strokeStyle = alpha(PAL.ink, 0.4); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeRect(OX - side / 2, GY - side, side, side); ctx.restore();
    if (isApple) apple(ctx, OX, base, side / 2, F.ref('apple')); else F.crate(ctx, OX, base - side / 2, side, side, PAL.ink);
    line(ctx, OX + side / 2 + 8, base, OX + side / 2 + 86, base, PAL.rule, 2, [4, 8]);
    vbracket(ctx, OX + side / 2 + 60, base, GY, cp, 'd = ' + fmt(h, 2) + ' m', 1);
    const La = 40 + 5.5 * Math.log10(Fw / 0.49);
    arrow(ctx, OX, top - 8, OX, top - 8 - La, cf, 5);
    text(ctx, 'F = mg = ' + sig3(Fw) + ' N', OX + 18, top - 8 - La / 2, cf, { size: 22, weight: 600, base: 'middle' });
    text(ctx, 'm = ' + sig3(m) + ' kg', OX - side / 2 - 16, base - side / 2, C('mass'), { size: 22, weight: 600, align: 'right', base: 'middle' });
    /* the ladder of energies, a power of ten to the rung, filled up to the work of the lift */
    for (let e = LO; e < HI; e += 2) { ctx.save(); ctx.fillStyle = PAL.soft; ctx.fillRect(XL, Ye(Math.pow(10, e + 1)), XR - XL, STEP); ctx.restore(); }
    const yw = Math.max(Ye(1e7), Math.min(YB, Ye(W)));
    ctx.save(); ctx.fillStyle = alpha(ce, 0.85); ctx.fillRect(XL, yw, XR - XL, YB - yw); ctx.restore();
    for (let e = LO; e <= HI; e++) {
      const y = Ye(Math.pow(10, e));
      line(ctx, XL - 8, y, XR, y, PAL.muted, 1.5);
      text(ctx, DEC[e - LO], XL - 16, y, PAL.muted, { size: 17, align: 'right', base: 'middle' });
    }
    line(ctx, XL, YB, XL, Ye(1e7), PAL.muted, 2); line(ctx, XR, YB, XR, Ye(1e7), PAL.muted, 2);
    MARKS.forEach((k) => {
      const y = Ye(k.E), kc = k.ref ? F.ref(k.ref) : PAL.ink;
      line(ctx, XR, y, XR + 30, y, kc, 2); dot(ctx, XR, y, kc, true, 7);
      text(ctx, k.label, XR + 40, y, kc, { size: 18, base: 'middle', weight: k.ref ? 600 : 400 });
    });
    line(ctx, XL - 8, yw, XR + 8, yw, ce, 5);
    text(ctx, 'W = ' + sig3(W) + ' J', XL - 104, yw, ce, { size: 24, weight: 600, align: 'right', base: 'middle' });
    text(ctx, 'each rung is ten times the one below', (XL + XR) / 2, YB + 40, PAL.muted, { size: 17, align: 'center' });
    topline(ctx, 'Lifting ' + sig3(m) + ' kg through ' + fmt(h, 2) + ' m takes ' + sig3(W) + ' J of work'
      + (W > 0.7 && W < 1.4 ? ', about one joule.' : W >= 41.86 ? ', which is ' + sig3(W / 4186) + ' kcal.' : '.'));
    tex(d.readout, `\\kW = \\kF\\kd\\cos\\ktheta = (\\km g)\\,\\kd\\cos 0^\\circ = (${sig3(m)}\\ \\text{kg})(9.80\\ \\text{m/s}^2)(${fmt(h, 2)}\\ \\text{m})(1) = ${tx$(sig3(W))}\\ \\text{J}`);
  }
  register(d.fig, { update: () => {}, draw });
})();
};
