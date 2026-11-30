/* Figures for section 10.7 Gyroscopic Effects: Vector Aspects of Angular Momentum.
   Boots against the section's text article. The section is about directions in
   space, so its four figures are three-dimensional scenes (plan.md argues each
   under root rule 28): the right-hand rule on a turning disk, a merry-go-round
   whose angular momentum grows along the torque, the bicycle wheel that swings
   toward the woman instead of tipping, and the precessing gyroscope. Each opens
   on a view that shows its point and names every arrow at its head. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['10.7'] = function (root, F) {
const { el, fmt, tex, C, PAL, ctl, choice, cycle, register } = F;
const sim = (id) => F.sim(root, id);
function readout(host, main, small) { tex(host, main); if (small) { const n = el('small', null, small); host.appendChild(n); F.renderMath(n); } }

const RAD = Math.PI / 180, TAU = 2 * Math.PI, G = 9.80;
const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
const rotY = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
const THREE = window.THREE, hasGL = !!(THREE && typeof WebGLRenderingContext === 'function');

/* What every scene here is built with: materials that are re-read from the palette each frame (a
   change of theme or of the reader's colours), arrows that can be re-pointed, curved arrows for a
   sense of turning, dashed lines, and labels that ride on a point of the scene in a quantity's colour. */
function kit(V) {
  const paint = [], labs = [];
  const mat = (col, extra) => { const m = F.mesh.mat(col(), { shininess: 30, ...extra }); paint.push({ m, col }); return m; };
  const keep = (mesh, col) => { paint.push({ m: mesh.material, col }); return mesh; };
  function vec(g, col, rr, name) {
    const shaft = new THREE.Mesh(F.mesh.geo().cyl, mat(col)); shaft.scale.set(rr, 1, rr); g.add(shaft);
    const cone = new THREE.Mesh(F.mesh.geo().cone, mat(col)); g.add(cone);
    V.pickable(shaft, name); V.pickable(cone, name);
    return { set(a, b) {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dd = B.clone().sub(A), L = dd.length();
      if (L < 0.04) { shaft.visible = cone.visible = false; return; }
      shaft.visible = cone.visible = true;
      const hl = Math.min(rr * 7, L * 0.5), uu = dd.clone().normalize(), base = B.clone().sub(uu.clone().multiplyScalar(hl));
      F.mesh.setStick(shaft, a, base.toArray());
      cone.position.copy(base).add(uu.clone().multiplyScalar(hl / 2)); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), uu); cone.scale.set(rr * 3, hl, rr * 3);
    }, show(v) { shaft.visible = cone.visible = v; } };
  }
  /* a curved arrow in a horizontal plane at height y, from angle a0 to a1; a growing angle is counterclockwise seen from above */
  function turn(g, R, a0, a1, y, col, name, tube = 0.035) {
    const P = (a) => new THREE.Vector3(R * Math.cos(a), y, -R * Math.sin(a)), s = Math.sign(a1 - a0), hl = tube * 7, aEnd = a1 - (s * hl) / R;
    const pts = []; for (let i = 0; i <= 40; i++) pts.push(P(a0 + ((aEnd - a0) * i) / 40));
    const grp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, tube, 8, false), mat(col)); grp.add(body);
    const tan = new THREE.Vector3(-Math.sin(aEnd) * s, 0, -Math.cos(aEnd) * s);
    const cone = new THREE.Mesh(F.mesh.geo().cone, mat(col)); cone.position.copy(P(aEnd)).add(tan.clone().multiplyScalar(hl / 2)); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan); cone.scale.set(tube * 3.2, hl, tube * 3.2); grp.add(cone);
    if (name) { V.pickable(body, name); V.pickable(cone, name); }
    g.add(grp); return grp;
  }
  function dashed(g, pts, col) {
    const seg = []; for (let i = 0; i + 1 < pts.length; i += 2) seg.push(new THREE.Vector3(...pts[i]), new THREE.Vector3(...pts[i + 1]));
    const m = new THREE.LineBasicMaterial({ color: new THREE.Color(col()) }); paint.push({ m, col });
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg), m); g.add(l); return l;
  }
  const dashLine = (g, a, b, col, n = 24) => { const pts = []; for (let i = 0; i <= 2 * n; i++) pts.push(add(a, add(b, a, -1), i / (2 * n + 1))); return dashed(g, pts, col); };
  const dashRing = (g, c, R, col, n = 40) => { const pts = []; for (let i = 0; i < 2 * n; i++) { const t = (i * TAU) / (2 * n); pts.push([c[0] + R * Math.cos(t), c[1], c[2] - R * Math.sin(t)]); } return dashed(g, pts, col); };
  /* A label at a point of group g in the colour col(): a symbol is bare text centred on its point, which the
     figure sets just past the head of the arrow it names; a phrase (boxed) sits dy pixels above its point. */
  function label(s, g, col, dy = 0, boxed = false) {
    const e = V.label(s, [0, 0, 0], g, dy, boxed ? '' : 'bare'); labs.push({ e, col });
    return { e, at(p) { V.move(e, p); return this; }, show(v) { e.hidden = !v; return this; } };
  }
  function refresh() {
    paint.forEach((p) => { try { p.m.color.set(p.col()); } catch (e) { /* a palette value the renderer cannot read is left as it was */ } });
    labs.forEach((l) => { l.e.style.color = l.col(); });
  }
  const clear = () => { V.clear(); paint.length = 0; labs.length = 0; };
  return { mat, keep, vec, turn, dashLine, dashRing, label, refresh, clear };
}
const noGL = (d) => d.stage.appendChild(el('p', 'lab3d', 'This figure needs WebGL, which this browser does not provide.'));
const INK = () => PAL.ink, MUTED = () => PAL.muted, GUIDE = () => F.mixColor(PAL.ink, PAL.panel, 0.5);
/* the point a symbol's label is centred on: d past the head b of the arrow from a */
const past = (a, b, d = 0.3) => { const v = add(b, a, -1), l = Math.hypot(v[0], v[1], v[2]) || 1; return add(b, v, d / l); };
/* a loop with no hold: the cycle starts again the frame it ends, so a steady turning never stalls */
const wrapCycle = (cy) => { if (Number.isFinite(cy.tau) && cy.tau >= cy.period()) { cy.tau = 0; cy.wait = 0; } };

/* =====================================================================
   Figure 10.37 · sim-right-hand-rule · moving · 3D
   A disk turning about a vertical axis, and a right hand beside it closed
   round a line parallel to the axis: the fingers curl the way the rim moves
   and the thumb points along ω and L. The disk is 2.0 kg and 0.25 m, so
   I = ½MR² = 0.0625 kg·m²; it turns at its true rate, one revolution a loop.
   Scene unit: the disk's radius is 1.5. Arrows from the slider's maximum:
   ω = 10 rad/s is 1.25 units and L = 0.625 kg·m²/s is 2.2 units. A change of
   sense runs both arrows through nothing and out of the other face and
   turns the hand over about its forearm, which leaves it a right hand.
===================================================================== */
(function () {
  const d = sim('sim-right-hand-rule');
  const sense = choice(d.controls, { label: '\\text{Seen from above}', options: [{ value: 'ccw', label: 'counterclockwise' }, { value: 'cw', label: 'clockwise' }], value: 'ccw', aria: 'the sense of the rotation seen from above', onInput: () => cy.reset() });
  const w = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 2, max: 10, step: 0.5, value: 6, unit: 'rad/s', dec: 1, aria: 'the angular velocity of the disk', onInput: () => cy.reset() });
  const M = 2.0, R = 0.25, I = 0.5 * M * R * R;
  const RD = 1.5, TH = 0.14, KW = 1.25 / 10, KL = 2.2 / (I * 10), HX = 3.5, HS = 4.2;
  const cy = cycle(() => TAU / w.v, 0);
  let V = null, K = null, S = null;
  function build() {
    K.clear();
    const turnG = V.part(0), all = new THREE.Group(); turnG.add(all);
    const diskC = () => F.mixColor(F.ref('disk'), PAL.panel, 0.35), handC = () => F.ref('hand'), WC = () => C('angular-rate'), LC = () => C('angular-momentum');
    const spin = new THREE.Group(); all.add(spin);
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(RD, RD, TH, 72), K.mat(diskC, { transparent: true, opacity: 0.7 })); spin.add(disk); V.pickable(disk, 'the disk');
    { const st = new THREE.Mesh(new THREE.BoxGeometry(RD * 0.86, TH + 0.012, 0.035), K.mat(INK)); st.position.set(RD * 0.5, 0, 0); spin.add(st); V.pickable(st, 'a stripe painted on the disk'); }
    K.dashLine(all, [0, -2.9, 0], [0, 2.9, 0], GUIDE, 26);
    const ccw = K.turn(all, RD * 0.8, -140 * RAD, -40 * RAD, TH / 2 + 0.05, INK, 'the direction of rotation');
    const cw = K.turn(all, RD * 0.8, -40 * RAD, -140 * RAD, TH / 2 + 0.05, INK, 'the direction of rotation');
    const om = K.vec(all, WC, 0.036, 'ω, the angular velocity, along the axis'), L = K.vec(all, LC, 0.045, 'L = Iω, the angular momentum, along the axis');
    /* the hand: closed round a line parallel to the axis, the forearm leaving to the right, the palm toward the reader */
    const HG = new THREE.Group(); HG.position.set(HX, 0.35, 0); all.add(HG);
    const hand = F.mesh.hand({ curl: 1, thumb: 'up', aim: [-1, 0, 0], palm: [0, 0, 1], grip: [0, 0, 0], scale: HS, ink: handC(), color: handC() });
    K.keep({ material: hand.userData.ink }, handC); K.keep({ material: hand.userData.fill }, handC);
    hand.children.forEach((m) => { if (m.material === hand.userData.fill) V.pickable(m, m.userData.part === 'thumb' ? 'the thumb, along ω and L' : m.userData.part === 'palm' || m.userData.part === 'wrist' ? 'the right hand' : 'the fingers, curling the way the rim moves'); });
    HG.add(hand);
    K.dashLine(HG, [0, -1.9, 0], [0, 2.5, 0], GUIDE, 20);
    /* the fingers' sense, drawn like the rim's: a curved arrow in front of the fist on the side away from the thumb */
    const HF = new THREE.Group(); HF.position.copy(HG.position); all.add(HF);
    const hccw = K.turn(HF, 0.7, -150 * RAD, -30 * RAD, -0.72, INK, 'the way the fingers curl'), hcw = K.turn(HF, 0.7, -30 * RAD, -150 * RAD, 0.72, INK, 'the way the fingers curl');
    const TT = [0.18, 0.7, -0.1];                       /* the tip of the thumb from the grip, in the hand's own frame */
    const thumbArrow = K.vec(HG, LC, 0.04, 'the direction of ω and L'); thumbArrow.set(add(TT, [0, 0.12, 0]), add(TT, [0, 1.25, 0]));
    S = { all, spin, ccw, cw, hccw, hcw, om, L, HG,
      lw: K.label('ω', all, WC), lL: K.label('L = Iω', all, LC), lr: K.label('direction of rotation', all, INK, -32, true),
      lt: K.label('ω, L', HG, LC).at(add(TT, [0.5, 1.2, 0])), lf: K.label('fingers curl this way', HF, INK, 12, true), lh: K.label('right hand', HG, handC, 12, true).at([1.25, 0.95, 0]) };
    S.lr.at([-1.0, 0, RD * 0.9]);
    V.invalidate();
  }
  function draw() {
    const ccw = sense.value === 'ccw', s = sense.mix((v) => (v === 'ccw' ? 1 : -1)), sg = s >= 0 ? 1 : -1, L = I * w.v;
    if (S) {
      K.refresh();
      S.spin.rotation.y = (ccw ? 1 : -1) * w.v * cy.now();
      S.all.position.set(-1.3, -0.3 - 0.5 * s, 0);
      S.ccw.visible = s > 0; S.cw.visible = s <= 0;
      const y0 = sg * (TH / 2 + 0.01), lw = KW * w.v * Math.abs(s), lL = KL * L * Math.abs(s);
      S.om.set([-0.16, y0, 0], [-0.16, y0 + sg * lw, 0]); S.L.set([0.16, y0, 0], [0.16, y0 + sg * lL, 0]);
      S.lw.at([-0.42, y0 + sg * (lw + 0.1), 0]).show(Math.abs(s) > 0.6); S.lL.at([0.75, y0 + sg * (lL + 0.1), 0]).show(Math.abs(s) > 0.6);
      S.HG.rotation.x = (Math.PI * (1 - s)) / 2;
      const settled = Math.abs(s) > 0.95; S.lt.show(settled); S.lf.show(settled); S.lh.show(settled);
      S.hccw.visible = settled && sg > 0; S.hcw.visible = settled && sg < 0;
      S.lf.at([2.1, -0.72 * sg, 0.3]);
      V.headline(`Seen from above the disk turns ${ccw ? 'counterclockwise' : 'clockwise'}, so the thumb, $\\kw$ and $\\kL$ point ${ccw ? 'up' : 'down'}.`);
      V.invalidate();
    }
    readout(d.readout, `\\kL = \\kI\\kw = (${fmt(I, 4)}\\ \\text{kg}\\cdot\\text{m}^2)(${fmt(w.v, 1)}\\ \\text{rad/s}) = ${fmt(L, 3)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}`);
  }
  if (hasGL) {
    V = F.view3d(d.stage, { h: 620, dist: 8.2, tilt: 0.36, spin: 'off', pitch: [-0.45, 1.5], yaw: 'free', zoomMin: 0.7, zoomMax: 2.4 });
    if (!V.scene) V = null; else { K = kit(V); V.setView(-0.3, 0.36); }
  } else noGL(d);
  try { if (V) build(); } catch (e) { console.error('sim-right-hand-rule: the scene could not be built', e); S = null; }
  register(d.fig, { update: (dt) => { wrapCycle(cy); cy.step(dt, () => 1); }, draw });
})();

/* =====================================================================
   Figure 10.38 · sim-torque-direction · moving · 3D
   The merry-go-round of Example 10.7 (50.0 kg, 1.50 m, I = ½MR² =
   56.25 kg·m²) starts at rest and is pushed for 2.0 s with a force F at a
   distance r from its axis, tangent to the circle through that point. The
   torque τ = rF stands along the axis, perpendicular to the plane of r and
   F, and the angular momentum grows from nothing along it, L = ΔL = τΔt,
   while the platform turns through ½αt². Scene unit: 1.6 per metre. τ and L
   each to their own scale from the sliders' maxima: 375 N·m is 1.6 units
   and 750 kg·m²/s is 2.5 units; F reaches 1.8 units at 250 N.
===================================================================== */
(function () {
  const d = sim('sim-torque-direction');
  const Fv = ctl(d.controls, { label: '\\kF', cls: 'force', min: 100, max: 250, step: 10, value: 250, unit: 'N', dec: 0, aria: 'the force of the push', onInput: () => cy.reset() });
  const r = ctl(d.controls, { label: '\\kr', cls: 'position', min: 0.7, max: 1.5, step: 0.1, value: 1.5, unit: 'm', dec: 1, aria: 'the distance from the axis to where the push lands', onInput: () => cy.reset() });
  const sense = choice(d.controls, { label: '\\text{Push}', options: [{ value: 'ccw', label: 'counterclockwise' }, { value: 'cw', label: 'clockwise' }], value: 'ccw', aria: 'the sense of the push seen from above', onInput: () => cy.reset() });
  const MP = 50.0, RP = 1.50, I = 0.5 * MP * RP * RP, T = 2.0;
  const U = 1.6, TH = 0.14, AP = -52 * RAD, KF = 1.8 / 250, KT = 1.6 / 375, KLv = 2.5 / 750;
  const cy = cycle(() => T, 1.2);
  let V = null, K = null, S = null;
  function build() {
    K.clear();
    const turnG = V.part(0), all = new THREE.Group(); turnG.add(all);
    const mg = () => F.mixColor(F.ref('merry-go-round'), PAL.panel, 0.5), FC = () => C('force'), RC = () => C('position'), TC = () => C('torque'), LC = () => C('angular-momentum');
    const spin = new THREE.Group(); all.add(spin);
    const R = RP * U;
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(R, R, TH, 80), K.mat(mg, { transparent: true, opacity: 0.85 })); spin.add(plat); V.pickable(plat, 'the merry-go-round');
    for (let k = 0; k < 8; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(R * 0.82, 0.008, 0.03), K.mat(MUTED)); st.position.set(R * 0.52 * Math.cos((k * TAU) / 8), TH / 2 + 0.005, -R * 0.52 * Math.sin((k * TAU) / 8)); st.rotation.y = (k * TAU) / 8; spin.add(st); }
    for (let k = 0; k < 4; k++) { const a = (k * TAU) / 4 + 0.4, p = [R * 0.93 * Math.cos(a), TH / 2, -R * 0.93 * Math.sin(a)]; const post = K.keep(F.mesh.stick(spin, p, add(p, [0, 0.55, 0]), 0.035, mg()), mg); V.pickable(post, 'a handle on the merry-go-round'); K.keep(F.mesh.sphere(spin, add(p, [0, 0.55, 0]), 0.06, mg()), mg); }
    K.dashLine(all, [0, -3.0, 0], [0, 3.0, 0], GUIDE, 26);
    const ccw = K.turn(all, R * 0.78, 95 * RAD, 165 * RAD, TH / 2 + 0.05, INK, 'the way the merry-go-round turns');
    const cw = K.turn(all, R * 0.78, 165 * RAD, 95 * RAD, TH / 2 + 0.05, INK, 'the way the merry-go-round turns');
    S = { all, spin, ccw, cw,
      r: K.vec(all, RC, 0.028, 'r, from the axis to where the push lands'), F: K.vec(all, FC, 0.042, 'F, the push, in the plane of the platform and perpendicular to r'),
      tau: K.vec(all, TC, 0.045, 'τ, the torque, perpendicular to the plane of r and F'), L: K.vec(all, LC, 0.045, 'L = ΔL, the angular momentum the torque has produced'),
      lr: K.label('r', all, RC), lF: K.label('F', all, FC), lt: K.label('τ', all, TC), lL: K.label('L = ΔL', all, LC) };
    V.invalidate();
  }
  function draw() {
    const t = cy.now(), ccw = sense.value === 'ccw', s = sense.mix((v) => (v === 'ccw' ? 1 : -1)), sg = s >= 0 ? 1 : -1, k = Math.abs(s);
    const tau = r.v * Fv.v, L = tau * t;
    if (S) {
      K.refresh();
      S.spin.rotation.y = (ccw ? 1 : -1) * 0.5 * (tau / I) * t * t;
      S.all.position.set(0, -0.25 - 0.8 * s, 0);
      S.ccw.visible = s > 0; S.cw.visible = s <= 0;
      const P = [r.v * U * Math.cos(AP), TH / 2 + 0.06, -r.v * U * Math.sin(AP)], tan = [-Math.sin(AP) * sg, 0, -Math.cos(AP) * sg];
      S.r.set([0, TH / 2 + 0.06, 0], P);
      S.F.set(P, add(P, tan, KF * Fv.v * k));
      const y0 = sg * (TH / 2 + 0.01), lt = KT * tau * k, lL = KLv * L * k;
      S.tau.set([-0.17, y0, 0], [-0.17, y0 + sg * lt, 0]); S.L.set([0.17, y0, 0], [0.17, y0 + sg * lL, 0]);
      S.lr.at([P[0] * 0.5 + Math.sin(AP) * 0.3, P[1] + 0.05, P[2] * 0.5 + Math.cos(AP) * 0.3]);
      S.lF.at(add(past(P, add(P, tan, KF * Fv.v * k + 0.01), 0.2), [0, 0.32, 0])).show(k > 0.6);
      S.lt.at([-0.42, y0 + sg * (lt + 0.12), 0]).show(k > 0.6); S.lL.at([0.75, y0 + sg * (lL + 0.12), 0]).show(k > 0.6);
      V.headline(`After ${fmt(t, 2)} s of pushing, the angular momentum is ${fmt(L, 0)} kg·m²/s, straight ${ccw ? 'up' : 'down'} along the torque.`);
      V.invalidate();
    }
    readout(d.readout, `\\kdLang = \\ktau\\,\\kdt = \\kr\\kF\\,\\kdt = (${fmt(r.v, 1)}\\ \\text{m})(${fmt(Fv.v, 0)}\\ \\text{N})(${fmt(t, 2)}\\ \\text{s}) = ${fmt(L, 0)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}`);
  }
  if (hasGL) {
    V = F.view3d(d.stage, { h: 640, dist: 9.1, tilt: 0.42, spin: 'off', pitch: [-0.45, 1.5], yaw: 'free', zoomMin: 0.7, zoomMax: 2.4 });
    if (!V.scene) V = null; else { K = kit(V); V.setView(0.12, 0.42); }
  } else noGL(d);
  try { if (V) build(); } catch (e) { console.error('sim-torque-direction: the scene could not be built', e); S = null; }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   Figure 10.39 · sim-bike-wheel · moving · 3D
   A woman holds a spinning bicycle wheel by its handles, lifts with her
   right hand and presses down with her left for 1.5 s. The torque of the
   two hands, τ = 2rF with r = 0.25 m from the hub to each hand, points
   toward her, ΔL = τΔt grows that way from the head of L, and the axle
   lies along L + ΔL: it swings toward her through tan⁻¹(ΔL/L) and the wheel
   stays upright. This is the book's triangle, a torque that keeps its
   direction for the push; the slider ranges hold the swing under 40°.
   She faces the reader down +z, so her left is +x: L is along +x, the
   forces are along y and τ is along −z. The wheel is 0.33 m in radius with
   I = 0.15 kg·m². Scene unit: 4 per metre, the hub at the origin. One scale
   for the three angular momenta, 0.55 units per kg·m²/s (7.5 kg·m²/s at
   50 rad/s is 4.1 units); F reaches 1.3 units at 3 N and τ 1.2 units at
   1.5 N·m. The spokes turn at one fifth of the true rate.
===================================================================== */
(function () {
  const d = sim('sim-bike-wheel');
  const w = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 20, max: 50, step: 1, value: 30, unit: 'rad/s', dec: 0, aria: 'the spin of the wheel', onInput: () => cy.reset() });
  const Fv = ctl(d.controls, { label: '\\kF', cls: 'force', min: 0.5, max: 3, step: 0.1, value: 2.5, unit: 'N', dec: 1, aria: 'the force of each hand', onInput: () => cy.reset() });
  const I = 0.15, DH = 0.25, T = 1.5;
  const RW = 1.32, GRIPX = 0.8, HS = 2.0, KL = 0.55, KF = 1.3 / 3, KT = 1.2 / 1.5;
  const SHO = [0.78, 0.95, -2.0], UP_ARM = 1.3, FORE = 1.25;   /* her left shoulder (the right is its mirror in x) and the lengths of her arms */
  const cy = cycle(() => T, 1.2);
  const state = (t) => { const L0 = I * w.v, tau = 2 * DH * Fv.v, dL = tau * t, phi = Math.atan2(dL, L0); return { t, L0, tau, dL, phi, L: Math.hypot(L0, dL) }; };
  let V = null, K = null, S = null;
  function build() {
    K.clear();
    const turnG = V.part(0), all = new THREE.Group(); turnG.add(all); all.position.set(-0.4, -0.8, 0.3);
    const whC = () => F.ref('wheel'), woC = () => F.mixColor(F.ref('woman'), PAL.panel, 0.55), FC = () => C('force'), TC = () => C('torque'), LC = () => C('angular-momentum');
    /* the axle, its two handles and the wheel, in a frame that turns about the vertical with the swing */
    const ax = new THREE.Group(); all.add(ax);
    V.pickable(K.keep(F.mesh.stick(ax, [-1.08, 0, 0], [1.08, 0, 0], 0.045, PAL.muted), MUTED), 'the axle');
    [-1, 1].forEach((sd) => V.pickable(K.keep(F.mesh.stick(ax, [sd * 0.5, 0, 0], [sd * 1.1, 0, 0], 0.085, PAL.muted), MUTED), sd > 0 ? 'the handle in her left hand' : 'the handle in her right hand'));
    const frame = new THREE.Group(); frame.rotation.y = Math.PI / 2; ax.add(frame);
    const wheel = new THREE.Group(); frame.add(wheel);
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(RW, 0.075, 12, 80), K.mat(whC)); wheel.add(tyre); V.pickable(tyre, 'the spinning bicycle wheel');
    for (let k = 0; k < 14; k++) { const a = (k * TAU) / 14; K.keep(F.mesh.stick(wheel, [0, 0, 0], [RW * Math.cos(a), RW * Math.sin(a), 0], 0.012, PAL.muted), MUTED); }
    K.keep(F.mesh.sphere(wheel, [0, 0, 0], 0.13, whC()), whC);
    V.pickable(K.keep(F.mesh.sphere(wheel, [RW, 0, 0], 0.13, PAL.ink), INK), 'a mark on the tyre, to follow the spin');
    /* her hands, closed over the handles from above, thumbs toward the hub */
    const wrist = [-1, 1].map((sd) => {
      const h = F.mesh.hand({ curl: 1, thumb: 'up', right: sd < 0, aim: [0, 0, 1], palm: [0, -1, 0], grip: [sd * GRIPX, 0, 0], scale: HS, ink: PAL.ink, color: woC() });
      K.keep({ material: h.userData.ink }, INK); K.keep({ material: h.userData.fill }, woC);
      h.children.forEach((m) => { if (m.material === h.userData.fill) V.pickable(m, sd > 0 ? 'her left hand, pressing down' : 'her right hand, lifting'); });
      ax.add(h); return [h.position.x, h.position.y, h.position.z];
    });
    /* the woman, facing the reader behind the wheel: head, trunk, legs and two arms to the wrists */
    const body = (m, name) => V.pickable(K.keep(m, woC), name);
    const SY = SHO[1], ZB = SHO[2];
    body(F.mesh.sphere(all, [0, SY + 1.05, ZB], 0.43, woC()), 'the woman');
    body(F.mesh.stick(all, [0, SY + 0.2, ZB], [0, SY + 0.75, ZB], 0.16, woC()), 'the woman');
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.56, 2.3, 28), K.mat(woC)); trunk.scale.z = 0.52; trunk.position.set(0, SY - 1.0, ZB); all.add(trunk); V.pickable(trunk, 'the woman');
    const top = new THREE.Mesh(F.mesh.geo().sphere, K.mat(woC)); top.scale.set(0.74, 0.3, 0.385); top.position.set(0, SY + 0.15, ZB); all.add(top);
    [-1, 1].forEach((sd) => { body(F.mesh.stick(all, [sd * 0.3, SY - 2.1, ZB], [sd * 0.34, SY - 5.6, ZB], 0.24, woC()), 'the woman'); body(F.mesh.sphere(all, [sd * SHO[0], SY, ZB], 0.2, woC()), 'the woman'); });
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 0.04, 48), K.mat(() => F.mixColor(PAL.ink, PAL.panel, 0.85))); floor.position.set(0, SY - 5.62, ZB + 0.8); all.add(floor);
    const arms = [-1, 1].map((sd) => ({ sd, up: body(F.mesh.stick(all, [0, 0, 0], [0, 1, 0], 0.15, woC()), sd > 0 ? 'her left arm' : 'her right arm'), fore: body(F.mesh.stick(all, [0, 0, 0], [0, 1, 0], 0.12, woC()), sd > 0 ? 'her left arm' : 'her right arm'), elbow: K.keep(F.mesh.sphere(all, [0, 0, 0], 0.15, woC()), woC) }));
    S = { all, ax, wheel, wrist, arms,
      Fr: K.vec(all, FC, 0.04, 'F, the lift of her right hand, up'), Fl: K.vec(all, FC, 0.04, 'F, the push of her left hand, down'),
      tau: K.vec(all, TC, 0.042, 'τ, the torque of her two hands, toward her'),
      L0: K.vec(all, LC, 0.022, 'L, the angular momentum before the push, to her left'), dL: K.vec(all, LC, 0.034, 'ΔL = τΔt, toward her, parallel to the torque'), L: K.vec(all, LC, 0.045, 'L + ΔL, the angular momentum now, along the axle'),
      lFr: K.label('F', all, FC), lFl: K.label('F', all, FC), lt: K.label('τ', all, TC), lL0: K.label('L', all, LC), ldL: K.label('ΔL', all, LC), lL: K.label('L + ΔL', all, LC) };
    V.invalidate();
  }
  function draw() {
    const st = state(cy.now());
    if (S) {
      K.refresh();
      S.ax.rotation.y = st.phi; S.wheel.rotation.z = (w.v * st.t) / 5;
      const a = [Math.cos(st.phi), 0, -Math.sin(st.phi)];
      /* each arm: the elbow where the two lengths meet, bent down and out */
      S.arms.forEach((A, i) => {
        const sh = [A.sd * SHO[0], SHO[1], SHO[2]], wr = rotY(S.wrist[i], st.phi), dv = add(wr, sh, -1), D = Math.min(Math.hypot(...dv), UP_ARM + FORE - 0.01), u = dv.map((x) => x / Math.hypot(...dv));
        const along = (D * D + UP_ARM * UP_ARM - FORE * FORE) / (2 * D), h = Math.sqrt(Math.max(0, UP_ARM * UP_ARM - along * along));
        const bend = [A.sd * 0.55, -1, 0], dot = bend[0] * u[0] + bend[1] * u[1] + bend[2] * u[2], n = add(bend, u, -dot), nl = Math.hypot(...n) || 1;
        const elbow = add(add(sh, u, along), n, h / nl);
        F.mesh.setStick(A.up, sh, elbow); F.mesh.setStick(A.fore, elbow, wr); A.elbow.position.set(...elbow);
      });
      const gr = add([0, 0.2, 0], a, -GRIPX), gl = add([0, -0.2, 0], a, GRIPX), lf = KF * Fv.v;
      S.Fr.set(gr, add(gr, [0, 1, 0], lf)); S.Fl.set(gl, add(gl, [0, -1, 0], lf));
      S.tau.set([0, 0, 0], [0, 0, -KT * st.tau]);
      const tip0 = [KL * st.L0, 0, 0], tip = add(tip0, [0, 0, -1], KL * st.dL), grown = KL * st.dL > 0.3;
      S.L0.set([0, 0, 0], tip0); S.dL.set(tip0, tip); S.L.set([0, 0, 0], tip);
      S.lFr.at(add(gr, [0, 1, 0], lf + 0.28)); S.lFl.at(add(gl, [0, -1, 0], lf + 0.28)); S.lt.at([0, 0.28, -KT * st.tau]);
      S.lL0.at(add(tip0, [0.25, 0, 0.3])); S.ldL.at(add(tip0, [0.4, 0, -KL * st.dL / 2])).show(grown); S.lL.at(past([0, 0, 0], tip, 0.55)).show(grown);
      V.headline(`After ${fmt(st.t, 2)} s the axle has swung ${fmt(st.phi / RAD, 0)}° toward her. The wheel has not tipped.`);
      V.invalidate();
    }
    readout(d.readout, `\\ktau = 2\\kr\\kF = 2(${fmt(DH, 2)}\\ \\text{m})(${fmt(Fv.v, 1)}\\ \\text{N}) = ${fmt(st.tau, 2)}\\ \\text{N}\\cdot\\text{m} \\\\ \\kdLang = \\ktau\\,\\kdt = (${fmt(st.tau, 2)}\\ \\text{N}\\cdot\\text{m})(${fmt(st.t, 2)}\\ \\text{s}) = ${fmt(st.dL, 2)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}`,
      `Before the push $\\kL = \\kI\\kw = ${fmt(st.L0, 2)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}$. The spokes turn at one fifth of their true rate.`);
  }
  if (hasGL) {
    V = F.view3d(d.stage, { h: 700, dist: 11.2, tilt: 0.6, spin: 'off', pitch: [0, 1.5], yaw: 'free', zoomMin: 0.6, zoomMax: 2.4 });
    if (!V.scene) V = null; else { K = kit(V); V.setView(-0.6, 0.6); }
  } else noGL(d);
  try { if (V) build(); } catch (e) { console.error('sim-bike-wheel: the scene could not be built', e); S = null; }
  register(d.fig, { update: (dt) => cy.step(dt, () => 1), draw });
})();

/* =====================================================================
   Figure 10.40 · sim-gyroscope · moving · 3D
   A gyroscope on a stand, its axle tilted θ from the vertical. Its weight w
   at the flywheel's center and the supporting force N at the pivot make a
   torque τ = wr sin θ that is horizontal and perpendicular to L, so each
   ΔL = τΔt turns L without changing its size and the axle sweeps a cone
   once every 2πIω/(wr). With the spin stopped the same gyroscope gains
   angular momentum along the torque and falls, drawn 20 times slower than
   life. The flywheel is a 0.10 kg ring of radius 0.030 m (I = mR² =
   9.0 × 10⁻⁵ kg·m²) with its center r = 0.030 m from the pivot; about a
   horizontal line through the pivot it has ½mR² + mr². Scene unit: 0.030 m.
   One scale for L and ΔL from the slider's maximum (0.0315 kg·m²/s at
   350 rad/s is 3.3 units); τ reaches 1.6 units at 60°; w and N are 0.8
   units each. The faint arrow is L a time Δt = 0.30 s later, and ΔL joins
   the two heads. The flywheel is drawn turning at one fiftieth of its rate.
===================================================================== */
(function () {
  const d = sim('sim-gyroscope');
  const mode = choice(d.controls, { label: '\\text{Gyroscope}', options: [{ value: 'spin', label: 'spinning' }, { value: 'still', label: 'not spinning' }], value: 'spin', aria: 'whether the gyroscope spins', onInput: reset });
  const w = ctl(d.controls, { label: '\\kw', cls: 'angular-rate', min: 150, max: 350, step: 10, value: 250, unit: 'rad/s', dec: 0, aria: 'the spin of the flywheel', onInput: reset });
  const th = ctl(d.controls, { label: '\\ktheta', cls: 'angle', min: 15, max: 60, step: 1, value: 30, unit: '°', dec: 0, aria: 'the tilt of the axle from the vertical', onInput: reset });
  const m = 0.10, R = 0.030, r = 0.030, I = m * R * R, IP = 0.5 * m * R * R + m * r * r, W = m * G;
  const U = 1 / R, RU = r * U, KL = 3.3 / (I * 350), KT = 1.6 / (W * r * Math.sin(60 * RAD)), LF = 0.8, DT = 0.30, SLOW = 20, PY = -1.0;
  /* the fall of the unspun gyroscope from its tilt to the horizontal, integrated once per reset */
  let fall = { t: [], th: [], om: [], T: 1 };
  function integrateFall() {
    const ts = [], ths = [], oms = []; let t = 0, q = th.v * RAD, om = 0; const h = 0.0002;
    while (q < Math.PI / 2 && t < 5) { ts.push(t); ths.push(q); oms.push(om); om += ((W * r) / IP) * Math.sin(q) * h; q += om * h; t += h; }
    ts.push(t); ths.push(Math.PI / 2); oms.push(om);
    fall = { t: ts, th: ths, om: oms, T: t };
  }
  const OMEGA = () => (W * r) / (I * w.v);
  const cy = cycle(() => (mode.value === 'spin' ? TAU / OMEGA() : fall.T * SLOW), 1.2);
  function reset() { integrateFall(); cy.reset(); try { build(); } catch (e) { console.error(e); } }
  const at = (t) => {
    if (mode.value === 'spin') return { theta: th.v * RAD, phi: OMEGA() * t, Lfall: 0 };
    const s = Math.min(t / SLOW, fall.T), n = fall.t.length; let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (fall.t[mid] <= s) lo = mid; else hi = mid; }
    return { theta: fall.th[lo], phi: 0, Lfall: IP * fall.om[lo] };
  };
  let V = null, K = null, S = null;
  function build() {
    if (!V) return;
    K.clear();
    const turnG = V.part(0), all = new THREE.Group(); turnG.add(all); all.position.set(0, PY, 0);
    const gyC = () => F.ref('gyroscope'), stC = () => F.mixColor(F.ref('stand'), PAL.panel, 0.5), LC = () => C('angular-momentum'), TC = () => C('torque'), FC = () => C('force');
    const LG = () => F.mixColor(C('angular-momentum'), PAL.panel, 0.55);
    /* the stand: a cone on a foot, the pivot at its tip */
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.5, 1.0, 36), K.mat(stC)); cone.position.set(0, -0.56, 0); all.add(cone); V.pickable(cone, 'the stand');
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.1, 40), K.mat(stC)); foot.position.set(0, -1.11, 0); all.add(foot); V.pickable(foot, 'the stand');
    V.pickable(K.keep(F.mesh.sphere(all, [0, 0, 0], 0.11, PAL.muted), MUTED), 'the pivot, where the stand supports the gyroscope');
    /* the precessing frame, the tilted axle in it, the flywheel on the axle */
    const prec = new THREE.Group(), tilt = new THREE.Group(), wheel = new THREE.Group(); all.add(prec); prec.add(tilt); tilt.add(wheel);
    V.pickable(K.keep(F.mesh.stick(tilt, [0, 0, 0], [0, RU + 0.3, 0], 0.045, PAL.muted), MUTED), 'the axle');
    wheel.position.set(0, RU, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.1, 14, 64), K.mat(gyC)); rim.rotation.x = Math.PI / 2; wheel.add(rim); V.pickable(rim, 'the flywheel');
    for (let k = 0; k < 6; k++) { const a = (k * TAU) / 6; K.keep(F.mesh.stick(wheel, [0, 0, 0], [0.95 * Math.cos(a), 0, 0.95 * Math.sin(a)], 0.03, PAL.muted), MUTED); }
    K.keep(F.mesh.sphere(wheel, [0, 0, 0], 0.13, gyC()), gyC);
    V.pickable(K.keep(F.mesh.sphere(wheel, [1, 0, 0], 0.14, PAL.ink), INK), 'a mark on the flywheel, to follow the spin');
    const theta = th.v * RAD, Llen = KL * I * w.v;
    /* the ghost of L a moment later, on its own precessing frame */
    const prec2 = new THREE.Group(), tilt2 = new THREE.Group(); all.add(prec2); prec2.add(tilt2);
    S = { all, prec, tilt, wheel, prec2, tilt2, Llen,
      L: K.vec(tilt, LC, 0.05, 'L, the angular momentum, along the axle'),
      L2: K.vec(tilt2, LG, 0.03, `L + ΔL, the angular momentum ${fmt(DT, 2)} s later: the same size, turned`),
      dL: K.vec(all, LC, 0.036, `ΔL, the change in angular momentum in ${fmt(DT, 2)} s, parallel to the torque`),
      Lf: K.vec(prec, LC, 0.03, 'L = ΔL, the angular momentum the falling gyroscope gains, along the torque'),
      w: K.vec(prec, FC, 0.04, 'w, the weight, at the center of the flywheel'), N: K.vec(all, FC, 0.04, 'N, the supporting force of the stand, at the pivot'),
      tau: K.vec(prec, TC, 0.042, 'τ, the torque of the weight about the pivot, horizontal'),
      ring: K.dashRing(all, [0, Llen * Math.cos(theta), 0], Llen * Math.sin(theta), GUIDE, 44),
      axis: K.dashLine(all, [0, 0, 0], [0, 4.6, 0], GUIDE, 22),
      lL: K.label('L', tilt, LC).at([0, Llen * 0.72, 0.42]),  ldL: K.label('ΔL', all, LC), lLf: K.label('L = ΔL', prec, LC),
      lw: K.label('w', prec, FC), lN: K.label('N', all, FC).at([-0.3, LF * 0.55, 0]), lt: K.label('τ', prec, TC), lth: null };
    S.N.set([0, 0, 0], [0, LF, 0]);
    S.L.set([0, 0, 0], [0, Llen, 0]); S.L2.set([0, 0, 0], [0, Llen, 0]);
    S.arc = new THREE.Group(); prec.add(S.arc);
    const mid = F.mesh.arc(S.arc, [0, 1, 0], [Math.sin(theta), Math.cos(theta), 0], 0.5, [0, 0, 0], PAL.muted);
    S.lth = K.label('θ', prec, () => C('angle')).at(mid);
    V.invalidate();
  }
  function draw() {
    const t = cy.now(), st = at(t), spin = mode.value === 'spin', theta = st.theta, tauv = W * r * Math.sin(theta), L = I * w.v, P = TAU / OMEGA();
    if (S) {
      K.refresh();
      const dphi = OMEGA() * DT, Llen = S.Llen;
      S.prec.rotation.y = st.phi; S.tilt.rotation.z = -theta; S.wheel.rotation.y = spin ? (w.v * t) / 50 : 0;
      S.prec2.rotation.y = st.phi + dphi; S.tilt2.rotation.z = -theta;
      const cm = [RU * Math.sin(theta), RU * Math.cos(theta), 0];
      S.w.set(cm, add(cm, [0, -1, 0], LF)); S.lw.at(add(cm, [0, -1, 0], LF + 0.28));
      S.tau.set([0, 0, 0], [0, 0, -KT * tauv]); S.lt.at([0, 0.05, -KT * tauv - 0.3]);
      [S.L, S.L2, S.dL].forEach((a) => a.show(spin)); S.ring.visible = S.axis.visible = S.arc.visible = spin;
      S.lL.show(spin); S.ldL.show(spin); S.lth.show(spin); S.lLf.show(!spin && KL * st.Lfall > 0.12); S.Lf.show(!spin);
      if (spin) {
        const tipAt = (a) => rotY([Llen * Math.sin(theta), Llen * Math.cos(theta), 0], a), a = tipAt(st.phi), b = tipAt(st.phi + dphi);
        S.L.set([0, 0, 0], [0, Llen, 0]); S.L2.set([0, 0, 0], [0, Llen, 0]);
        S.dL.set(a, b); const mid = add(a, add(b, a, -1), 0.5), out = Math.hypot(mid[0], mid[2]) || 1; S.ldL.at([mid[0] * (1 + 0.5 / out), mid[1] + 0.3, mid[2] * (1 + 0.5 / out)]);
      } else {
        S.Lf.set([0, 0.3, -0.12], [0, 0.3, -0.12 - KL * st.Lfall]); S.lLf.at([0, 0.72, -0.3]);
      }
      V.headline(spin
        ? `$\\kL$ keeps its size and its tilt, and its tip goes round once every ${fmt(P, 1)} s.`
        : 'Not spinning, it has no angular momentum for the torque to turn, so it falls over.');
      V.invalidate();
    }
    const tauLine = `\\ktau = \\kwgt\\,\\kr\\sin\\ktheta = (${fmt(W, 2)}\\ \\text{N})(${fmt(r, 3)}\\ \\text{m})\\sin ${fmt(theta / RAD, 0)}^\\circ = ${fmt(tauv, 4)}\\ \\text{N}\\cdot\\text{m}`;
    readout(d.readout, spin
      ? `${tauLine} \\\\ \\kdLang = \\ktau\\,\\kdt = (${fmt(tauv, 4)}\\ \\text{N}\\cdot\\text{m})(${fmt(DT, 2)}\\ \\text{s}) = ${fmt(tauv * DT, 4)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}`
      : tauLine,
      spin
        ? `$\\kL = \\kI\\kw = ${fmt(L, 4)}\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}$. The flywheel is drawn turning at one fiftieth of its rate.`
        : `The angular momentum it gains lies along $\\ktau$, $\\kL = \\kdLang$. The fall takes ${fmt(fall.T, 2)} s and is drawn ${SLOW} times slower.`);
  }
  if (hasGL) {
    V = F.view3d(d.stage, { h: 700, dist: 9.7, tilt: 0.32, spin: 'off', pitch: [0.05, 1.5], yaw: 'free', zoomMin: 0.6, zoomMax: 2.4 });
    if (!V.scene) V = null; else { K = kit(V); V.setView(0.7, 0.32); }
  } else noGL(d);
  integrateFall();
  try { if (V) build(); } catch (e) { console.error('sim-gyroscope: the scene could not be built', e); S = null; }
  register(d.fig, { update: (dt) => { if (mode.value === 'spin') wrapCycle(cy); cy.step(dt, () => 1); }, draw });
})();

};
