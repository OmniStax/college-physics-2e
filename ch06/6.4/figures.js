/* Figures for section 6.4 Fictitious Forces and Non-inertial Frames: The Coriolis Force.
   Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['6.4'] = function (root, F) {
const { el, fmt, tex, C, PAL, alpha, ctl, cycle, register, begin, line, arrow, dot, text, headline, labeller } = F;
const sim = (id, H) => F.sim(root, id, H);
const TAU = 2 * Math.PI, DEG = 180 / Math.PI;
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

/* ---------- small helpers shared by the figures ---------- */
const G = 9.80;
/* a curved arrow round the top of a circle, counterclockwise, for ω */
function curl(ctx, cx, cy, r, color) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI * 0.36, -Math.PI * 0.64, true); ctx.stroke(); ctx.restore();
  const a = -Math.PI * 0.64, tx = cx + r * Math.cos(a), ty = cy + r * Math.sin(a);
  arrow(ctx, tx + 14 * Math.sin(a), ty - 14 * Math.cos(a), tx - 2 * Math.sin(a), ty + 2 * Math.cos(a), color, 3);
}
/* the heading over one half of a two-panel figure, and the rule between the halves */
const panelTitle = (ctx, s, x, y) => text(ctx, s, x, y, PAL.ink, { size: 23, weight: 600, align: 'center' });
const divider = (ctx, x, y1, y2) => line(ctx, x, y1, x, y2, PAL.rule, 2);
/* a disc of boards with its eight spokes, turned through φ */
function disc(ctx, cx, cy, R, phi, rim) {
  ctx.save(); ctx.fillStyle = PAL.soft; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.restore();
  const IN = R - 3;   /* a spoke stops at the rim's inner edge, and the rim is stroked over it */
  for (let k = 0; k < 8; k++) { const a = phi + (k * TAU) / 8; line(ctx, cx, cy, cx + IN * Math.cos(a), cy - IN * Math.sin(a), PAL.panel, 3); }
  ctx.save(); ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.restore();
}
/* a car seen from above, 2.0 m by 4.4 m at u units to the meter, centred on (x, y) and turned through
   `ang` clockwise from nose-up: the body, the windshield, the bench seat with its back, the rear seat
   and the steering wheel on the left */
function carTop(ctx, x, y, ang, color, u) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(u, u); ctx.lineJoin = 'round';
  ctx.strokeStyle = color; ctx.fillStyle = PAL.panel; ctx.lineWidth = 4.5 / u;
  ctx.beginPath(); ctx.moveTo(-0.84, -2.14); ctx.quadraticCurveTo(0, -2.42, 0.84, -2.14); ctx.quadraticCurveTo(1, -2.08, 1, -1.8); ctx.lineTo(1, 1.86);
  ctx.quadraticCurveTo(1, 2.12, 0.8, 2.16); ctx.quadraticCurveTo(0, 2.3, -0.8, 2.16); ctx.quadraticCurveTo(-1, 2.12, -1, 1.86); ctx.lineTo(-1, -1.8); ctx.quadraticCurveTo(-1, -2.08, -0.84, -2.14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2.5 / u;
  ctx.beginPath(); ctx.rect(-0.88, -0.34, 1.76, 0.86); ctx.fill(); ctx.stroke();            /* the bench seat */
  ctx.beginPath(); ctx.rect(-0.88, 0.36, 1.76, 0.16); ctx.stroke();                         /* its back */
  ctx.beginPath(); ctx.rect(-0.88, 1.0, 1.76, 0.62); ctx.fill(); ctx.stroke();              /* the rear seat */
  ctx.beginPath(); ctx.moveTo(-0.9, -0.82); ctx.quadraticCurveTo(0, -1.12, 0.9, -0.82); ctx.stroke();   /* the windshield */
  ctx.beginPath(); ctx.arc(-0.35, -0.5, 0.19, 0, TAU); ctx.stroke();                        /* the steering wheel */
  for (const sx of [-0.66, 0.66]) { ctx.beginPath(); ctx.ellipse(sx, -1.98, 0.17, 0.09, sx < 0 ? -0.3 : 0.3, 0, TAU); ctx.stroke(); }   /* the headlights */
  ctx.beginPath(); ctx.moveTo(-0.9, 1.72); ctx.quadraticCurveTo(0, 1.9, 0.9, 1.72); ctx.stroke();       /* the rear window */
  ctx.restore();
}

/* =====================================================================
   FIGURE 6.12: the tight right turn, the same instants in two frames.
   In Earth's frame the car follows the bend and the driver, on a slick
   seat, keeps the straight line she was on until the door reaches her;
   from then on the door pushes her round with the car. In the car's
   frame the car stands still and she slides to the door as if a force
   pushed her. Both panels are to scale: 60 units to the meter in
   Earth's frame, 100 in the car's.
===================================================================== */
(function () {
  const d = sim('sim-turn', 760);
  const V = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 4, max: 10, step: 0.5, value: 8, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of the car' });
  const R = ctl(d.controls, { label: '\\kr', cls: 'position', min: 8, max: 40, step: 1, value: 10, unit: 'm', dec: 0, onInput: reset, aria: 'radius of the bend' });
  const D0 = 0.35, DOOR = 0.35;                /* she sits 0.35 m left of the car's centerline and has 0.35 m to slide */
  const SE = 60, X0 = 800, Y0 = 690, PL = 600, PR = 1384, PT = 146, PB = 756;   /* Earth's panel */
  const SC = 100, CX = 290, CYC = 452;         /* the car's panel */
  /* how far across the seat her straight line has carried her when the car has turned through a */
  const across = (a) => R.v * (Math.cos(a) - 1 + a * Math.sin(a)) + D0 * (Math.cos(a) - 1);
  /* the car turns until it has come a quarter of the way round or reached the edge of the picture */
  const sweep = () => Math.min(Math.PI / 2, Math.asin(Math.min(1, (Y0 - PT - 150) / (R.v * SE))));
  const T = () => (sweep() * R.v) / V.v;
  const cy = cycle(T, 1.2);
  function reset() { cy.reset(); }
  function contact() { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (across(m) < DOOR) lo = m; else hi = m; } return hi; }
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const t = cy.now(), a = (V.v * t) / R.v, ac = (V.v * V.v) / R.v, aC = contact(), held = a >= aC;
    const s = Math.max(0, Math.min(DOOR, across(a))), L = 26 + 11 * ac;
    const cc = F.ref('car'), cd = F.ref('driver'), cf = C('force');
    panelTitle(ctx, 'In the car’s frame', CX, 124);
    panelTitle(ctx, 'In Earth’s frame', (PL + PR) / 2, 124);
    divider(ctx, 580, 146, 756);
    const LB = labeller(ctx, 770); LB.block(0, 0, 1400, 142);

    /* ---- left: the car stands still and the driver slides to the door ---- */
    carTop(ctx, CX, CYC, 0, cc, SC);
    const px = CX - (D0 + s) * SC, py = CYC + 6;
    LB.block(CX - 104, CYC - 232, CX + 104, CYC + 226);
    F.personTop(ctx, px, py, 1, -Math.PI / 2, cd);
    LB.halo({ x1: px - 30, y1: py, x2: px - 30 - L, y2: py });
    arrow(ctx, px - 30, py, px - 30 - L, py, cf, 5);
    text(ctx, 'fictitious force', Math.min(CX - 112, px - 30 - L / 2 + 20), py - 34, cf, { size: 21, weight: 600, align: 'right' });
    if (held) {
      arrow(ctx, px + 30, py, px + 30 + L, py, cf, 5);
      text(ctx, 'the door’s push', Math.max(CX + 112, px + 30 + L / 2 - 20), py - 34, cf, { size: 21, weight: 600 });
    }

    /* ---- right: the bend, the car on it, and the straight line the driver keeps ---- */
    const Rp = R.v * SE, OX = X0 + Rp, OY = Y0;
    ctx.save(); ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
    const road = (w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(X0, PB + 20); ctx.lineTo(X0, OY); ctx.arc(OX, OY, Rp, Math.PI, Math.PI * 1.5); ctx.lineTo(PR + 20, OY - Rp); ctx.stroke(); };
    road(222, PAL.rule); road(216, PAL.soft);
    const sx = X0 - D0 * SE;
    line(ctx, sx, Y0, sx, PT, alpha(PAL.ink, 0.55), 2.5, [10, 9]);
    const car = [OX - Rp * Math.cos(a), OY - Rp * Math.sin(a)], out = [-Math.cos(a), -Math.sin(a)], fwd = [Math.sin(a), -Math.cos(a)];
    if (OX < PR - 30) { dot(ctx, OX, OY, C('position'), true, 6); }
    line(ctx, OX, OY, car[0], car[1], C('position'), 2.5, [5, 8]);
    dot(ctx, sx, Y0, cd, false, 7);
    carTop(ctx, car[0], car[1], a, cc, SE);
    const dr = [car[0] + out[0] * (D0 + s) * SE + fwd[0] * -3, car[1] + out[1] * (D0 + s) * SE + fwd[1] * -3];
    F.personTop(ctx, dr[0], dr[1], 0.6, a - Math.PI / 2, cd);
    /* the road's push on the car, drawn from the hood so that it clears the door's push on the driver */
    const hood = [car[0] + fwd[0] * 1.5 * SE, car[1] + fwd[1] * 1.5 * SE];
    arrow(ctx, hood[0], hood[1], hood[0] - out[0] * L, hood[1] - out[1] * L, cf, 5);
    if (held) arrow(ctx, dr[0] - out[0] * 19, dr[1] - out[1] * 19, dr[0] - out[0] * (19 + 0.62 * L), dr[1] - out[1] * (19 + 0.62 * L), cf, 5);
    ctx.restore();
    LB.block(car[0] - 138, car[1] - 138, car[0] + 138, car[1] + 138);
    LB.add('the road’s push on the car', hood[0] - out[0] * L, hood[1] - out[1] * L, -out[0], -out[1], cf, 21, 20);
    if (held) LB.add('the door’s push on her', dr[0] - out[0] * (19 + 0.62 * L), dr[1] - out[1] * (19 + 0.62 * L), -fwd[0], -fwd[1], cf, 21, 24);
    text(ctx, 'her straight line', sx - 16, PT + 36, PAL.ink, { size: 21, weight: 600, align: 'right', bg: PAL.panel });
    { const m = Math.min(0.5, (PR - 60 - car[0]) / Math.max(1, OX - car[0]) * 0.6), mx = car[0] + (OX - car[0]) * m, my = car[1] + (OY - car[1]) * m;
      if (a < 1.2) LB.add('r = ' + fmt(R.v, 0) + ' m', mx, my, fwd[0] * -1, fwd[1] * -1, C('position'), 21, 20); }
    if (OX < PR - 30) LB.add('center of the bend', OX, OY, 0, 1, PAL.ink, 20, 24);
    LB.flush();
    hits = [{ x: px, y: py, r: 30, name: 'the driver, on a slick seat' }, { x: CX - 35, y: CYC - 50, r: 20, name: 'the steering wheel' }, { x: CX + 40, y: CYC + 10, r: 40, name: 'the bench seat' },
      { x: dr[0], y: dr[1], r: 18, name: 'the driver' }, { x: car[0], y: car[1], r: 60, name: 'the car' }, { x: sx, y: Y0, r: 12, name: 'where she was when the bend began' }];

    headline(ctx, held
      ? 'The door reached her ' + fmt(aC * DEG, 0) + '° into the turn. Now it pushes her round the bend with the car.'
      : 'The car has turned ' + fmt(a * DEG, 0) + '° to the right. She has kept to her straight line, and the door has come ' + fmt(s * 100, 0) + ' cm toward her.');
    readout(d.readout, `\\kac = \\frac{\\kv^2}{\\kr} = \\frac{(${fmt(V.v, 1)}\\ \\text{m/s})^2}{${fmt(R.v, 0)}\\ \\text{m}} = ${fmt(ac, 1)}\\ \\text{m/s}^2 = ${fmt(ac / G, 2)}\\,\\kg`,
      'In the car she seems to be pushed toward the door with ' + fmt(ac / G, 2) + ' of her weight.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T() / 5), draw });
})();

/* =====================================================================
   FIGURE 6.13: the rider on the merry-go-round, the same instants in two
   frames. One rider holds on; a second lets go as the clock starts. In
   Earth's frame the first is pulled round his circle by his grip and the
   second leaves along the tangent with no net force on him. On the
   boards the first stands still, his grip against the centrifugal force,
   and the second seems flung outward. 130 units to the meter in both.
===================================================================== */
(function () {
  const d = sim('sim-merry', 830);
  const W = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 0.5, max: 2.5, step: 0.1, value: 2, unit: 'rad/s', dec: 1, onInput: reset, aria: 'angular velocity of the merry-go-round' });
  const RR = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.5, max: 1.5, step: 0.05, value: 1.2, unit: 'm', dec: 2, onInput: reset, aria: 'distance of the riders from the center' });
  const RD = 1.5, U = 150, LX = 350, RX = 1050, CY = 488, OUT = 2.1;   /* the boards reach 1.50 m; the clock stops when the rider who let go is 2.1 m out */
  const phiEnd = () => Math.sqrt((OUT / RR.v) ** 2 - 1);
  const T = () => phiEnd() / W.v;
  const cy = cycle(T, 1.2);
  function reset() { cy.reset(); }
  let hits = [];
  F.hover(d.stage, () => hits);
  /* a rider at (x, y) meters from the center of the disc at cx, facing the direction `face` (radians, counterclockwise) */
  function rider(ctx, cx, x, y, face, color, post) {
    const X = cx + U * x, Y = CY - U * y;
    if (post) { const qx = cx + U * post[0], qy = CY - U * post[1], nx = -Math.sin(face), ny = -Math.cos(face);
      line(ctx, qx + nx * 30, qy + ny * 30, qx - nx * 30, qy - ny * 30, PAL.muted, 6);
      F.personTop(ctx, X, Y, 0.95, -face, color, [{ x: qx - nx * 21, y: qy - ny * 21 }, { x: qx + nx * 21, y: qy + ny * 21 }]);
    } else F.personTop(ctx, X, Y, 0.95, -face, color);
    return [X, Y];
  }
  function draw() {
    const { ctx } = begin(d.c);
    const t = cy.now(), phi = W.v * t, r = RR.v, ac = r * W.v * W.v, L = 20 + 14 * ac;
    const cb = F.ref('boards'), c1 = F.ref('rider'), c2 = F.ref('free-rider'), cf = C('force');
    panelTitle(ctx, 'On the merry-go-round', LX, 124);
    panelTitle(ctx, 'In Earth’s frame', RX, 124);
    divider(ctx, 700, 146, 812);
    const LB = labeller(ctx, 830); LB.block(0, 0, 1400, 142);
    const PO = 0.4;   /* the rail he holds is this far in from him */

    /* ---- right: Earth's frame. The boards turn, the grip pulls one rider round, the other goes straight ---- */
    disc(ctx, RX, CY, RD * U, phi, cb);
    curl(ctx, RX, CY, RD * U + 26, C('angular-rate'));
    text(ctx, 'ω', RX, CY - RD * U - 52, C('angular-rate'), { size: 24, weight: 600, align: 'center' });
    const fx = r, fy = r * phi;                                  /* the rider who let go, over the ground */
    line(ctx, RX + U * r, CY, RX + U * r, CY - U * r * phiEnd(), alpha(c2, 0.45), 2.5, [9, 9]);
    line(ctx, RX + U * r, CY, RX + U * fx, CY - U * fy, c2, 3.5);
    line(ctx, RX, CY, RX + U * r * Math.cos(phi), CY - U * r * Math.sin(phi), C('position'), 2.5, [5, 8]);
    const pf = rider(ctx, RX, fx, fy, Math.PI, alpha(c2, 0.75));
    const ph = rider(ctx, RX, r * Math.cos(phi), r * Math.sin(phi), phi + Math.PI, c1, [(r - PO) * Math.cos(phi), (r - PO) * Math.sin(phi)]);
    { const ux = -Math.cos(phi), uy = Math.sin(phi);
      const ox = uy * 34, oy = -ux * 34;                      /* the arrow runs beside his arms, not over them */
      arrow(ctx, ph[0] + ox, ph[1] + oy, ph[0] + ox + ux * L, ph[1] + oy + uy * L, cf, 5);
      LB.block(ph[0] - 36, ph[1] - 36, ph[0] + 36, ph[1] + 36); LB.block(pf[0] - 36, pf[1] - 36, pf[0] + 36, pf[1] + 36);
      LB.add('the pull of his grip', ph[0] + ox + ux * L, ph[1] + oy + uy * L, ux, uy, cf, 21, 22);
      LB.add('he let go: F_{net} = 0', pf[0], pf[1], 1, 0, c2, 21, 44);
      LB.add('r = ' + fmt(r, 2) + ' m', RX + U * r * 0.45 * Math.cos(phi), CY - U * r * 0.45 * Math.sin(phi), -uy, ux, C('position'), 21, 20); }
    dot(ctx, RX, CY, PAL.muted, true, 6);

    /* ---- left: the boards' own frame. The same two riders at the same instant, turned back through φ ---- */
    disc(ctx, LX, CY, RD * U, 0, cb);
    ctx.save(); ctx.strokeStyle = c2; ctx.lineWidth = 3.5; ctx.beginPath();
    const n = 80; let bx = r, by = 0;
    for (let i = 0; i <= n; i++) { const p = (phi * i) / n; bx = r * (Math.cos(p) + p * Math.sin(p)); by = r * (p * Math.cos(p) - Math.sin(p)); if (i) ctx.lineTo(LX + U * bx, CY - U * by); else ctx.moveTo(LX + U * bx, CY - U * by); }
    ctx.stroke(); ctx.restore();
    line(ctx, LX, CY, LX + U * r, CY, C('position'), 2.5, [5, 8]);
    const qf = rider(ctx, LX, bx, by, Math.PI - phi, alpha(c2, 0.75));
    const qh = rider(ctx, LX, r, 0, Math.PI, c1, [r - PO, 0]);
    arrow(ctx, qh[0] + 3, qh[1] - 40, qh[0] + 3 + L, qh[1] - 40, cf, 5);
    arrow(ctx, qh[0] - 3, qh[1] - 40, qh[0] - 3 - L, qh[1] - 40, cf, 5);
    LB.block(qh[0] - 36, qh[1] - 36, qh[0] + 36, qh[1] + 36); LB.block(qf[0] - 36, qf[1] - 36, qf[0] + 36, qf[1] + 36);
    LB.add('centrifugal force', qh[0] + 3 + L * 0.7, qh[1] - 40, 0.35, -1, cf, 21, 24);
    LB.add('the pull of his grip', qh[0] - 3 - L * 0.7, qh[1] - 40, -0.35, -1, cf, 21, 24);
    if (phi > 0.25) LB.add('he let go', qf[0], qf[1], 0, 1, c2, 21, 44);
    dot(ctx, LX, CY, PAL.muted, true, 6);
    LB.flush();
    hits = [{ x: ph[0], y: ph[1], r: 30, name: 'the rider holding on to a rail' }, { x: pf[0], y: pf[1], r: 30, name: 'the rider who let go' },
      { x: qh[0], y: qh[1], r: 30, name: 'the rider holding on to a rail' }, { x: qf[0], y: qf[1], r: 30, name: 'the rider who let go' },
      { x: LX, y: CY, r: 60, name: 'the merry-go-round, at rest in its own frame' }, { x: RX, y: CY, r: 60, name: 'the merry-go-round, turning counterclockwise' }];

    headline(ctx, 'The boards have turned ' + fmt(phi * DEG, 0) + '°. The rider who let go has kept a straight line over the ground and is ' + fmt(r * (Math.hypot(1, phi) - 1), 2) + ' m farther from the center.');
    readout(d.readout, `\\kac = \\kr\\kw^2 = (${fmt(r, 2)}\\ \\text{m})(${fmt(W.v, 1)}\\ \\text{rad/s})^2 = ${fmt(ac, 1)}\\ \\text{m/s}^2 = ${fmt(ac / G, 2)}\\,\\kg`,
      'To stay on, he pulls toward the center with ' + fmt(ac / G, 2) + ' of his weight.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T() / 5), draw });
})();

/* =====================================================================
   FIGURE 6.15: the ball slid from the center toward the mark B on the
   rim, the same instants in two frames. In Earth's frame the ball runs
   straight to where B was and the boards turn under it. On the boards
   the trail curves to the right of the line to B, and whoever rides
   there invents the Coriolis force to explain it. 170 units to the meter.
===================================================================== */
(function () {
  const d = sim('sim-ball', 810);
  const W = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 0.2, max: 2, step: 0.1, value: 1, unit: 'rad/s', dec: 1, onInput: reset, aria: 'angular velocity of the merry-go-round' });
  const V = ctl(d.controls, { label: '\\kv', cls: 'velocity', min: 1, max: 6, step: 0.5, value: 3, unit: 'm/s', dec: 1, onInput: reset, aria: 'speed of the ball' });
  const RD = 1.5, U = 170, LX = 350, RX = 1050, CY = 478, RP = RD * U;
  const T = () => RD / V.v;
  const cy = cycle(T, 1.2);
  function reset() { cy.reset(); }
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const t = cy.now(), phi = W.v * t, s = V.v * t, end = W.v * T();
    const cb = F.ref('boards'), cball = F.ref('ball'), cf = C('force');
    panelTitle(ctx, 'On the merry-go-round', LX, 124);
    panelTitle(ctx, 'In Earth’s frame', RX, 124);
    divider(ctx, 700, 146, 790);
    const LB = labeller(ctx, 810); LB.block(0, 0, 1400, 142);

    /* ---- right: Earth's frame. The ball runs straight; the boards carry B on round ---- */
    disc(ctx, RX, CY, RP, phi, cb);
    ctx.save(); ctx.fillStyle = alpha(PAL.ink, 0.13); ctx.beginPath(); ctx.moveTo(RX, CY); ctx.arc(RX, CY, RP - 2, 0, -phi, true); ctx.closePath(); ctx.fill(); ctx.restore();
    curl(ctx, RX, CY, RP + 26, C('angular-rate'));
    text(ctx, 'ω', RX, CY - RP - 52, C('angular-rate'), { size: 24, weight: 600, align: 'center' });
    line(ctx, RX, CY, RX + RP, CY, alpha(PAL.ink, 0.5), 2.5, [9, 9]);
    line(ctx, RX, CY, RX + s * U, CY, cball, 5);
    dot(ctx, RX + RP, CY, PAL.panel, true, 9); dot(ctx, RX + RP, CY, PAL.ink, false, 9);
    const bx = RX + RP * Math.cos(phi), by = CY - RP * Math.sin(phi);
    dot(ctx, bx, by, PAL.ink, true, 9);
    dot(ctx, RX + s * U, CY, cball, true, 12);
    dot(ctx, RX, CY, PAL.ink, true, 6);
    text(ctx, 'A', RX - 14, CY + 26, PAL.ink, { size: 24, weight: 600, align: 'right' });
    LB.block(RX - 44, CY - 4, RX + 6, CY + 44);
    LB.add('B', bx, by, Math.cos(phi), -Math.sin(phi), PAL.ink, 24, 24);
    if (phi * DEG > 9) LB.add('where B was', RX + RP, CY, 0.4, 1, PAL.ink, 21, 30);
    if (phi * DEG > 12) text(ctx, fmt(phi * DEG, 0) + '°', RX + RP * 0.62 * Math.cos(phi / 2), CY - RP * 0.62 * Math.sin(phi / 2), PAL.ink, { size: 21, weight: 600, align: 'center' });
    text(ctx, 'The ball runs straight, and nothing pushes it sideways.', RX, CY + RP + 44, PAL.ink, { size: 21, align: 'center' });

    /* ---- left: the boards' frame. B stays put and the trail bends to the right ---- */
    disc(ctx, LX, CY, RP, 0, cb);
    line(ctx, LX, CY, LX + RP, CY, alpha(PAL.ink, 0.5), 2.5, [9, 9]);
    ctx.save(); ctx.strokeStyle = cball; ctx.lineWidth = 5; ctx.beginPath();
    const n = 100;
    for (let i = 0; i <= n; i++) { const q = (s * i) / n, an = -(W.v * q) / V.v, ex = LX + q * U * Math.cos(an), ey = CY - q * U * Math.sin(an); if (i) ctx.lineTo(ex, ey); else ctx.moveTo(ex, ey); }
    ctx.stroke(); ctx.restore();
    const hx = LX + s * U * Math.cos(-phi), hy = CY - s * U * Math.sin(-phi);
    /* the ball's velocity on the boards, v outward and ωs backward, and the Coriolis force to its right */
    const vr = V.v, vt = -W.v * s, er = [Math.cos(-phi), Math.sin(-phi)], et = [-er[1], er[0]];
    const vx = vr * er[0] + vt * et[0], vy = vr * er[1] + vt * et[1], sp = Math.hypot(vx, vy), LC = 22 + 5 * 2 * W.v * sp;
    const cxh = hx + (vy / sp) * (14 + LC), cyh = hy + (vx / sp) * (14 + LC);       /* right of (vx, vy), on a canvas whose y runs down */
    if (t < T() - 1e-6 && t > 0) { arrow(ctx, hx + (vy / sp) * 14, hy + (vx / sp) * 14, cxh, cyh, cf, 5); LB.add('Coriolis force', cxh, cyh, vy / sp, vx / sp, cf, 21, 22); }
    dot(ctx, LX + RP, CY, PAL.ink, true, 9);
    dot(ctx, hx, hy, cball, true, 12);
    dot(ctx, LX, CY, PAL.ink, true, 6);
    text(ctx, 'A', LX - 14, CY - 24, PAL.ink, { size: 24, weight: 600, align: 'right' });
    LB.block(LX - 44, CY - 44, LX + 6, CY + 4);
    LB.add('B', LX + RP, CY, 1, 0, PAL.ink, 24, 24);
    text(ctx, 'Its trail on the boards bends to the right of the line to B.', LX, CY + RP + 44, PAL.ink, { size: 21, align: 'center' });
    LB.flush();
    hits = [{ x: hx, y: hy, r: 22, name: 'the ball' }, { x: RX + s * U, y: CY, r: 22, name: 'the ball' }, { x: RX + RP, y: CY, r: 16, name: 'where the mark B was when the ball set off' },
      { x: bx, y: by, r: 16, name: 'B, a mark on the rim' }, { x: LX + RP, y: CY, r: 16, name: 'B, a mark on the rim' }, { x: LX, y: CY, r: 16, name: 'A, the center, where the ball starts' }, { x: RX, y: CY, r: 16, name: 'A, the center, where the ball starts' }];

    headline(ctx, 'The ball takes ' + fmt(T(), 2) + ' s to cross. The boards turn ' + fmt(end * DEG, 0) + '° under it, and its trail meets the rim that far to the right of B.');
    readout(d.readout, `\\kt = \\frac{\\kr}{\\kv} = \\frac{${fmt(RD, 2)}\\ \\text{m}}{${fmt(V.v, 1)}\\ \\text{m/s}} = ${fmt(T(), 2)}\\ \\text{s} \\\\ \\kdtheta = \\kw\\kt = (${fmt(W.v, 1)}\\ \\text{rad/s})(${fmt(T(), 2)}\\ \\text{s}) = ${fmt(end, 2)}\\ \\text{rad} = ${fmt(end * DEG, 0)}^\\circ`);
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => T() / 5), draw });
})();

/* =====================================================================
   SIM: the winds round a low or a high, at a latitude the reader sets.
   The pressure difference pushes the air straight in (or out), friction
   holds it back, and the Coriolis force turns it to the right of its
   motion north of the equator and to the left south of it. With the
   three in balance the air crosses each circle about the center at one
   angle, tan α = f/k, so its track is an equiangular spiral:
   f = 2ω sin(latitude), ω = 7.27 × 10⁻⁵ rad/s, and k = 5 × 10⁻⁵ per
   second for the friction, a value that gives the 20° to 30° between
   surface winds and isobars seen at middle latitudes.
===================================================================== */
(function () {
  const d = sim('sim-cyclone', 800);
  const LAT = ctl(d.controls, { label: '\\text{latitude}', cls: '', key: 'latitude', min: -70, max: 70, step: 5, value: 30, unit: '°', dec: 0, onInput: reset, aria: 'latitude, north positive',
    fmt: (v) => (v === 0 ? 'equator' : Math.abs(v) + '° ' + (v > 0 ? 'N' : 'S')), detents: [-30, 0, 30] });
  const K = F.choice(d.controls, { label: '\\text{pressure at the center}', options: [{ value: 'low', label: 'low' }, { value: 'high', label: 'high' }], value: 'low', aria: 'pressure at the center', onInput: reset });
  const OM = 7.27e-5, KF = 5e-5, EYE = 0.1;
  const cy = cycle(() => 1, 1.4);
  function reset() { cy.reset(); }
  const GX = 225, GY = 440, GR = 165;             /* the globe */
  const SX = 915, SY = 452, RP = 300;             /* the weather system, north up */
  let hits = [];
  F.hover(d.stage, () => hits);
  function draw() {
    const { ctx } = begin(d.c);
    const lat = LAT.v, low = K.value === 'low', f = 2 * OM * Math.sin(lat / DEG), q = f / KF, tau = cy.now();
    const cw = C('velocity'), cf = C('force'), ca = C('angular-rate');
    const LB = labeller(ctx, 800); LB.block(0, 0, 1400, 100);

    /* ---- the globe, seen from the side, with the latitude marked ---- */
    ctx.save(); ctx.fillStyle = PAL.soft; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(GX, GY, GR, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    line(ctx, GX, GY - GR - 46, GX, GY + GR + 30, PAL.muted, 2, [6, 7]);
    const lane = (deg, col, w, dash) => { const y = GY - GR * Math.sin(deg / DEG), hw = GR * Math.cos(deg / DEG); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.ellipse(GX, y, hw, hw * 0.16, 0, 0, Math.PI); ctx.stroke(); ctx.restore(); return y + hw * 0.16; };
    lane(0, PAL.muted, 2, [8, 7]);
    const ly = lane(lat, PAL.ink, 3);
    dot(ctx, GX, ly, PAL.ink, true, 8);
    text(ctx, 'N', GX + 14, GY - GR - 30, PAL.ink, { size: 21, weight: 600 }); text(ctx, 'S', GX + 14, GY + GR + 24, PAL.ink, { size: 21, weight: 600 });
    text(ctx, 'equator', GX + GR + 12, GY + 4, PAL.muted, { size: 20 });
    /* Earth turns toward the east: an arrow across the near side, under the pole */
    { const y = GY - GR * 0.86, hw = GR * 0.5; ctx.save(); ctx.strokeStyle = ca; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(GX, y, hw, hw * 0.3, 0, Math.PI * 0.85, Math.PI * 0.25, true); ctx.stroke(); ctx.restore();
      const an = Math.PI * 0.25, ex = GX + hw * Math.cos(an), ey = y + hw * 0.3 * Math.sin(an); arrow(ctx, ex - 16, ey + 7, ex + 1, ey - 2, ca, 3);
      text(ctx, 'ω', GX - hw - 22, y, ca, { size: 24, weight: 600, align: 'center' }); }
    text(ctx, lat === 0 ? 'on the equator' : 'at ' + Math.abs(lat) + '° ' + (lat > 0 ? 'north' : 'south'), GX, GY + GR + 74, PAL.ink, { size: 22, weight: 600, align: 'center' });
    line(ctx, GX + 10, ly, SX - RP - 40, SY, alpha(PAL.ink, 0.3), 2, [4, 8]);

    /* ---- the weather system from above, north at the top ---- */
    ctx.save(); ctx.strokeStyle = PAL.rule; ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.arc(SX, SY, RP, 0, TAU); ctx.stroke(); ctx.restore();
    /* a parcel's place when it has covered the fraction u of its way: in from the rim to the eye, or out from the eye to the rim */
    const at = (a0, u) => { const rho = low ? 1 - (1 - EYE) * u : EYE + (1 - EYE) * u, th = a0 + q * Math.log(low ? 1 / rho : rho / EYE) * (low ? 1 : -1); return [SX + RP * rho * Math.cos(th), SY - RP * rho * Math.sin(th), rho, th]; };
    const N = 8, heads = [];
    for (let i = 0; i < N; i++) {
      const a0 = (i * TAU) / N + TAU / 16;
      line(ctx, SX + RP * Math.cos(a0), SY - RP * Math.sin(a0), SX + RP * EYE * Math.cos(a0), SY - RP * EYE * Math.sin(a0), alpha(PAL.ink, 0.28), 2, [5, 9]);
      ctx.save(); ctx.strokeStyle = cw; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.beginPath();
      const n = 140;
      for (let j = 0; j <= n; j++) { const [x, y] = at(a0, (tau * j) / n); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
      const [hx, hy, rho, th] = at(a0, tau);
      /* the way the parcel is heading: along the spiral, in (or out) and round */
      const rad = low ? -1 : 1, er = [Math.cos(th), -Math.sin(th)], et = [-Math.sin(th), -Math.cos(th)];
      let ux = rad * (er[0] - q * et[0]), uy = rad * (er[1] - q * et[1]); const un = Math.hypot(ux, uy); ux /= un; uy /= un;
      if (tau > 0.02) arrow(ctx, hx - ux * 22, hy - uy * 22, hx, hy, cw, 4.5);
      heads.push([hx, hy, ux, uy, rho]);
    }
    /* the Coriolis force on each parcel: square to its motion, to the right in the north and to the left in the south */
    const LC = 64 * Math.abs(q) / Math.hypot(1, q);
    if (LC > 6 && tau > 0.04 && tau < 0.999) heads.forEach(([hx, hy, ux, uy]) => {
      const sg = Math.sign(q), rx = -uy * sg, ry = ux * sg;
      arrow(ctx, hx + rx * 4, hy + ry * 4, hx + rx * (4 + LC), hy + ry * (4 + LC), cf, 4);
    });
    ctx.save(); ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.muted; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(SX, SY, RP * EYE + 10, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    text(ctx, low ? 'Low' : 'High', SX, SY, PAL.ink, { size: 21, weight: 600, align: 'center' });
    text(ctx, 'N', SX + RP + 44, SY - RP + 8, PAL.muted, { size: 21, weight: 600, align: 'center' });
    arrow(ctx, SX + RP + 44, SY - RP + 76, SX + RP + 44, SY - RP + 28, PAL.muted, 3);
    F.legend(ctx, { l: SX - RP - 60, r: SX + RP + 60, t: SY + RP + 14, b: 792 }, [{ s: 'the wind', color: cw, w: 4.5 }, { s: 'Coriolis force', color: cf, w: 4 }, { s: 'the path if Earth did not turn', color: alpha(PAL.ink, 0.4), w: 2, dash: [5, 9] }], { corner: 'bottom', row: true, panel: false, size: 20 });
    LB.flush();
    hits = [{ x: GX, y: ly, r: 16, name: 'where the weather system is' }, { x: SX, y: SY, r: 40, name: low ? 'the center of low pressure' : 'the center of high pressure' },
      ...heads.map(([hx, hy]) => ({ x: hx, y: hy, r: 18, name: 'a parcel of air' }))];

    const where = lat === 0 ? 'At the equator' : 'At ' + Math.abs(lat) + '° ' + (lat > 0 ? 'N' : 'S');
    const side = lat > 0 ? 'right' : 'left', sense = (lat > 0) === low ? 'counterclockwise' : 'clockwise';
    headline(ctx, lat === 0
      ? 'At the equator nothing turns the air aside, and it flows straight ' + (low ? 'into the low.' : 'out of the high.')
      : where + ' the air ' + (low ? 'heading for the low' : 'leaving the high') + ' is turned to the ' + side + ', so it winds ' + (low ? 'in ' : 'out ') + sense + '.');
    const wv = OM * Math.sin(Math.abs(lat) / DEG);
    readout(d.readout, lat === 0 ? `\\kw\\sin 0^\\circ = 0` : `\\kw\\sin ${Math.abs(lat)}^\\circ = (7.27 \\times 10^{-5}\\ \\text{rad/s})(${fmt(Math.sin(Math.abs(lat) / DEG), 3)}) = ${fmt(Math.round(wv * 1e7 + 1e-6) / 100, 2)} \\times 10^{-5}\\ \\text{rad/s}`,
      lat === 0 ? 'On the equator the ground does not turn about the vertical.'
        : 'This is how fast the ground there turns about the vertical: once in ' + fmt(TAU / wv / 3600, 0) + ' h, ' + (lat > 0 ? 'counterclockwise' : 'clockwise') + ' seen from above.');
  }
  register(d.fig, { update: (dt) => cy.step(dt, () => 0.2), draw });
})();
};
