/* Figures for section 7.9 World Energy Use. Boots against the section's text article. */
window.OMNISTAX_FIGURES = window.OMNISTAX_FIGURES || {};
window.OMNISTAX_FIGURES['7.9'] = function (root, F) {
const { fmt, tex, C, PAL, alpha, ctl, register, begin, line, text, topline, axes, vbracket } = F;
const sim = (id, H) => F.sim(root, id, H);

/* The energy sources carry no type and no element of their own, so they take the categorical
   palette, one colour per source in all three charts of the page. The renewable sources share
   one hue, hydropower at full strength and the other renewables lighter. */
const SRC = {
  oil: { name: 'oil', c: () => F.cat(2) },
  gas: { name: 'natural gas', c: () => F.cat(3) },
  coal: { name: 'coal', c: () => F.cat(4) },
  nuclear: { name: 'nuclear', c: () => F.cat(1) },
  hydro: { name: 'hydropower', c: () => F.cat(0) },
  other: { name: 'other renewables', c: () => alpha(F.cat(0), 0.5) },
  renew: { name: 'renewables', c: () => F.cat(0) },
};
function fill(ctx, color, pts) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fill(); ctx.restore();
}
/* whole numbers that add to the same total as the values they round (largest remainder) */
function whole(a) {
  const f = a.map(Math.floor), want = Math.round(a.reduce((s, v) => s + v, 0));
  const order = a.map((v, i) => [v - f[i], i]).sort((p, q) => q[0] - p[0]);
  for (let k = 0; k < want - f.reduce((s, v) => s + v, 0) && k < order.length; ) f[order[k++][1]]++;
  return f;
}
/* a stacked chart over the years: bands = [{key, at(i)}] bottom to top, drawn on the axes S */
function stack(ctx, S, years, bands) {
  const base = years.map(() => 0);
  bands.forEach((b) => {
    const top = years.map((_, i) => base[i] + b.at(i));
    fill(ctx, alpha(SRC[b.key].c(), 0.9), [...years.map((y, i) => [S.X(y), S.Y(top[i])]), ...years.map((y, i) => [S.X(y), S.Y(base[i])]).reverse()]);
    ctx.save(); ctx.strokeStyle = PAL.panel; ctx.lineWidth = 1.5; ctx.beginPath();
    years.forEach((y, i) => (i ? ctx.lineTo(S.X(y), S.Y(top[i])) : ctx.moveTo(S.X(y), S.Y(top[i])))); ctx.stroke(); ctx.restore();
    top.forEach((v, i) => { base[i] = v; });
  });
}
/* the chosen year as one bar beside the chart, on the chart's own scale, each band named with
   its value; names that would touch are stepped apart and leadered */
function yearBar(ctx, x, w, Y, parts, top, bot) {
  let lo = 0;
  const rows = parts.map((p) => { const a = lo; lo += p.v; return { ...p, y1: Y(a), y2: Y(lo) }; });
  rows.forEach((r) => { ctx.save(); ctx.fillStyle = alpha(SRC[r.key].c(), 0.9); ctx.fillRect(x, r.y2, w, Math.max(r.y1 - r.y2, 0)); ctx.restore(); });
  rows.slice(1).forEach((r) => line(ctx, x, r.y1, x + w, r.y1, PAL.panel, 1.5));
  const lab = rows.map((r) => ({ r, y: (r.y1 + r.y2) / 2 })).reverse();        /* top first */
  const GAP = 26;
  lab.forEach((l, i) => { l.y = Math.max(l.y, i ? lab[i - 1].y + GAP : top + 10); });
  for (let i = lab.length - 1; i >= 0; i--) lab[i].y = Math.min(lab[i].y, i === lab.length - 1 ? bot - 10 : lab[i + 1].y - GAP);
  lab.forEach((l) => {
    const mid = (l.r.y1 + l.r.y2) / 2;
    line(ctx, x + w + 4, mid, x + w + 22, l.y, alpha(PAL.ink, 0.4), 2);
    F.rich(ctx, [SRC[l.r.key].name + ' ', [l.r.label, PAL.ink, 600]], x + w + 30, l.y, { size: 19 });
  });
}

/* =====================================================================
   FIGURE 7.26: the world's energy by source, 1965 to 2020. The book's
   stacked chart, read off its image year by year, with the year on a
   slider: the chosen year stands beside the chart as one bar, and the
   fossil fuels and the renewable sources are added up on it. A still
   picture: the year is set, not run.
===================================================================== */
(function () {
  const d = sim('sim-mix', 600);
  const YR = ctl(d.controls, { label: '\\text{year}', cls: '', min: 1965, max: 2020, step: 1, value: 2020, unit: '', dec: 0, detents: [{ v: 1973, label: 'oil at its peak' }], aria: 'year' });
  /* percent of the world's energy in each year 1965 … 2020, read off the book's chart to about
     a third of a percent: oil, coal, natural gas, nuclear, hydropower, and the wind, solar,
     biofuels and other renewables the chart stacks above them */
  const MIX = [[42.2,37.1,14.7,0.2,5.8,0.0],
    [42.9,36.1,15.2,0.0,5.8,0.0],
    [44.3,34.0,15.7,0.2,5.8,0.0],
    [45.3,32.7,16.2,0.0,5.8,0.0],
    [46.0,31.7,16.7,0.0,5.7,0],
    [47.1,29.9,17.0,0.2,5.7,0.1],
    [47.7,28.8,17.3,0.3,5.7,0.2],
    [48.7,27.7,17.5,0.5,5.7,0],
    [49.5,27.0,17.3,0.6,5.5,0.1],
    [48.7,26.9,17.5,1.0,6.0,0],
    [48.1,27.0,17.5,1.3,6.0,0.1],
    [48.5,26.7,17.6,1.5,5.7,0.0],
    [48.5,26.5,17.5,1.8,5.7,0.0],
    [48.5,25.9,17.5,2.1,5.8,0.2],
    [47.9,26.1,18.1,1.9,6.0,0.0],
    [46.3,27.0,18.3,2.3,6.1,0.0],
    [45.0,27.3,18.6,2.8,6.3,0.0],
    [43.5,28.0,18.8,3.2,6.5,0.0],
    [42.7,28.2,18.9,3.6,6.6,0.0],
    [41.6,28.2,19.6,4.0,6.6,0.0],
    [40.6,28.6,19.4,4.9,6.5,0.0],
    [40.8,28.3,19.3,5.2,6.5,0],
    [40.3,28.5,19.6,5.3,6.3,0.0],
    [40.1,28.3,19.7,5.5,6.3,0.1],
    [40.0,28.0,20.1,5.8,6.1,0.0],
    [40.3,27.0,20.6,5.7,6.5,0],
    [39.6,27.0,20.9,5.8,6.5,0.2],
    [40.1,26.5,20.9,6.1,6.3,0.1],
    [39.6,26.5,20.9,6.1,6.8,0.1],
    [39.8,26.2,20.9,6.3,6.6,0.2],
    [39.6,26.2,21.0,6.3,6.8,0.1],
    [39.5,25.7,21.4,6.3,7.1,0.0],
    [40.3,25.2,21.2,6.3,7.0,0.0],
    [40.0,25.4,21.4,6.3,6.6,0.3],
    [40.3,24.6,21.7,6.5,7.0,0],
    [39.5,25.1,21.8,6.5,6.8,0.3],
    [39.5,25.2,22.0,6.6,6.5,0.2],
    [39.0,25.7,22.2,6.3,6.5,0.3],
    [38.5,26.9,22.2,6.0,6.0,0.4],
    [38.0,27.5,21.8,6.1,6.1,0.5],
    [37.4,28.8,21.7,5.7,6.1,0.3],
    [36.7,29.3,21.7,5.8,6.1,0.4],
    [36.1,30.1,21.8,5.3,6.1,0.6],
    [35.4,30.1,22.2,5.0,6.3,1.0],
    [35.3,30.3,22.0,5.2,6.3,0.9],
    [34.8,29.9,22.5,5.2,6.6,1.0],
    [34.3,30.6,22.5,4.5,6.5,1.6],
    [34.1,30.4,23.0,4.4,6.5,1.6],
    [34.0,30.4,22.8,4.4,6.6,1.8],
    [33.7,30.4,22.8,4.2,6.6,2.3],
    [34.3,29.6,23.0,4.4,6.5,2.2],
    [34.6,28.8,23.3,4.4,6.6,2.3],
    [34.5,28.3,23.5,4.4,6.5,2.8],
    [33.7,28.0,24.1,4.4,6.5,3.3],
    [33.5,27.3,24.3,4.5,6.5,3.9],
    [32.2,27.3,24.8,4.4,7.0,4.3]];
  const KEYS = ['oil', 'coal', 'gas', 'nuclear', 'hydro', 'other'];
  const YEARS = MIX.map((_, i) => 1965 + i);
  function draw() {
    const { ctx } = begin(d.c);
    const yr = Math.round(YR.v), row = MIX[yr - 1965], w = whole(row.map((v) => (v * 100) / row.reduce((s, x) => s + x, 0)));
    const box = { l: 120, r: 850, t: 132, b: 500 };
    const S = axes(ctx, box, [1965, 2020], [0, 100], { xl: 'year', yl: 'share of the world’s energy', yc: C('energy'), nx: 11, ny: 5, fx: (v) => fmt(v, 0), fy: (v) => fmt(v, 0) + '%' });
    stack(ctx, S, YEARS, KEYS.map((k, j) => ({ key: k, at: (i) => MIX[i][j] })));
    line(ctx, S.X(yr), box.t - 8, S.X(yr), box.b, PAL.ink, 3);
    const BX = 920, BW = 64;
    text(ctx, fmt(yr, 0), BX, box.t - 24, PAL.ink, { size: 22, weight: 600 });
    yearBar(ctx, BX, BW, S.Y, KEYS.map((k, j) => ({ key: k, v: row[j], label: w[j] + '%' })), box.t, box.b);
    const fos = w[0] + w[1] + w[2], ren = w[4] + w[5];
    const yF = S.Y(row[0] + row[1] + row[2]), yN = S.Y(row[0] + row[1] + row[2] + row[3]);
    vbracket(ctx, 1228, box.b - 2, yF + 3, PAL.ink);
    text(ctx, 'fossil fuels', 1246, (box.b + yF) / 2 - 13, PAL.ink, { size: 20 });
    text(ctx, fos + '%', 1246, (box.b + yF) / 2 + 13, PAL.ink, { size: 24, weight: 600 });
    vbracket(ctx, 1228, yN - 3, box.t + 2, PAL.ink);
    text(ctx, 'renewable', 1246, (box.t + yN) / 2 - 13, PAL.ink, { size: 20 });
    text(ctx, ren + '%', 1246, (box.t + yN) / 2 + 13, PAL.ink, { size: 24, weight: 600 });
    topline(ctx, 'In ' + fmt(yr, 0) + ' oil, coal and natural gas supplied ' + fos + '% of the world’s energy, and renewable sources supplied ' + ren + '%.');
    tex(d.readout, `\\text{fossil fuels} = ${w[0]}\\% + ${w[1]}\\% + ${w[2]}\\% = ${fos}\\% \\\\ \\text{renewable} = ${w[4]}\\% + ${w[5]}\\% = ${ren}\\%`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   FIGURE 7.27: past and projected world energy use, 2010 to 2050. The
   book's stacked chart, read off its image, with the year on a slider
   and a choice between the amounts and the shares they make of each
   year's total. A still picture: the year is set, not run.
===================================================================== */
(function () {
  const d = sim('sim-growth', 600);
  const YR = ctl(d.controls, { label: '\\text{year}', cls: '', min: 2010, max: 2050, step: 1, value: 2050, unit: '', dec: 0, detents: [2020], aria: 'year' });
  const M = F.choice(d.controls, { label: '\\text{bands show}', options: [{ value: 'amount', label: 'amounts' }, { value: 'share', label: 'shares' }], value: 'amount', aria: 'what each band measures' });
  /* quadrillion Btu in each year 2010 … 2050, read off the book's chart to about 2 quadrillion
     Btu: nuclear, coal, natural gas, petroleum and other liquids, renewables */
  const USE = [[25,159,120,179,58],[25,165,124,177,62],[23,171,124,181,64],[23,173,126,184,66],[23,171,128,186,70],[23,167,130,190,72],[23,159,132,192,76],[25,161,136,196,80],[25,165,144,196,85],[25,165,148,198,91],[27,157,146,184,91],[27,163,146,192,89],[28,162,151,198,96],[28,160,154,202,101],[29,158,156,204,106],[29,158,158,207,111],[29,157,160,208,117],[29,157,162,210,122],[29,157,162,212,125],[29,157,164,212,130],[30,156,165,212,136],[30,156,166,214,140],[31,157,168,216,144],[31,159,168,219,148],[31,161,169,222,153],[31,162,170,222,158],[31,164,171,223,164],[31,164,173,225,169],[31,166,174,226,174],[31,167,176,228,180],[31,168,177,230,185],[31,170,178,232,188],[31,170,180,234,192],[31,172,180,236,198],[31,172,182,237,204],[31,173,185,239,208],[31,174,187,241,213],[31,174,187,242,219],[31,175,188,244,224],[31,175,191,244,230],[31,175,192,245,235]];
  const KEYS = ['nuclear', 'coal', 'gas', 'oil', 'renew'];
  const NAMES = { oil: 'petroleum and other liquids' };
  const YEARS = USE.map((_, i) => 2010 + i);
  const TOT = USE.map((r) => r.reduce((s, v) => s + v, 0));
  function draw() {
    const { ctx } = begin(d.c);
    const yr = Math.round(YR.v), i0 = yr - 2010, row = USE[i0], tot = TOT[i0];
    const k = M.mix((v) => (v === 'share' ? 1 : 0)), share = M.value === 'share';
    /* one frame for both readings: full height is 1,000 quadrillion Btu or 100% */
    const u = (v, t) => (1 - k) * (v / 1000) + k * (v / t);
    const box = { l: 130, r: 830, t: 132, b: 500 };
    const S = axes(ctx, box, [2010, 2050], [0, 1], { xl: 'year', yl: share ? 'share of the year’s energy' : 'E (quadrillion Btu, or quad)', yc: C('energy'), nx: 8, ny: 5, fx: (v) => fmt(v, 0), fy: (v) => (share ? fmt(v * 100, 0) + '%' : fmt(v * 1000, 0)) });
    stack(ctx, S, YEARS, KEYS.map((key, j) => ({ key, at: (i) => u(USE[i][j], TOT[i]) })));
    line(ctx, S.X(2020), box.t, S.X(2020), box.b, PAL.ink, 2, [10, 10]);
    if (k < 0.5) {
      text(ctx, 'history', S.X(2020) - 12, box.t + 22, PAL.ink, { size: 18, align: 'right' });
      text(ctx, 'projection', S.X(2020) + 12, box.t + 22, PAL.ink, { size: 18 });
    }
    line(ctx, S.X(yr), box.t - 8, S.X(yr), box.b, PAL.ink, 3);
    const pc = whole(row.map((v) => (v * 100) / tot));
    const BX = 900, BW = 64;
    const NM = KEYS.map((key, j) => ({ key, v: u(row[j], tot), label: share ? pc[j] + '%' : fmt(row[j], 0) }));
    const keep = SRC.oil.name; SRC.oil.name = NAMES.oil;
    yearBar(ctx, BX, BW, S.Y, NM, box.t, box.b);
    SRC.oil.name = keep;
    const head = Math.min(S.Y(u(tot, tot)), box.b - 4 * 26 - 20) - 22;
    if (k < 0.5) F.rich(ctx, [[fmt(tot, 0) + ' quad', C('energy'), 600], [' in ' + fmt(yr, 0), PAL.ink, 600]], BX, head, { size: 22 });
    else text(ctx, fmt(yr, 0), BX, head, PAL.ink, { size: 22, weight: 600 });
    const then = yr <= 2020 ? 'the world used ' : 'the world is projected to use ';
    topline(ctx, share
      ? 'Renewables are ' + pc[4] + '% of the energy ' + (yr <= 2020 ? 'used' : 'projected') + ' for ' + fmt(yr, 0) + ', and coal, natural gas and petroleum are ' + (pc[1] + pc[2] + pc[3]) + '%.'
      : 'In ' + fmt(yr, 0) + ' ' + then + fmt(tot, 0) + ' quadrillion Btu of energy' + (yr === 2010 ? '.' : ', ' + fmt(tot / TOT[0], 2) + ' times the ' + fmt(TOT[0], 0) + ' of 2010.'));
    tex(d.readout, share
      ? `\\frac{\\kE_{\\text{renewables}}}{\\kE_{${yr}}} = \\frac{${fmt(row[4], 0)}\\ \\text{quad}}{${fmt(tot, 0)}\\ \\text{quad}} = ${fmt((row[4] * 100) / tot, 1)}\\%`
      : `\\frac{\\kE_{${yr}}}{\\kE_{2010}} = \\frac{${fmt(tot, 0)}\\ \\text{quad}}{${fmt(TOT[0], 0)}\\ \\text{quad}} = ${fmt(tot / TOT[0], 2)}`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: what each country draws its energy from. Every row of Table 7.6
   is one bar a hundred percent long, the source the reader picks drawn
   first, and the rows stand in the order of that source's share. A
   still picture: a table of one year has no time in it.
===================================================================== */
(function () {
  const d = sim('sim-country', 640);
  const GROUPS = {
    renew: { label: 'renewable sources', keys: ['hydro', 'other'] },
    fossil: { label: 'fossil fuels', keys: ['oil', 'gas', 'coal'] },
    oil: { label: 'oil', keys: ['oil'] },
    gas: { label: 'natural gas', keys: ['gas'] },
    coal: { label: 'coal', keys: ['coal'] },
    nuclear: { label: 'nuclear', keys: ['nuclear'] },
  };
  const G = F.select(d.controls, { label: '\\text{order the countries by their share of}', options: Object.keys(GROUPS).map((value) => ({ value, label: GROUPS[value].label })), value: 'renew', aria: 'the source the countries are ordered by' });
  /* Table 7.6 as the book prints it: the total, then oil, natural gas, coal, nuclear, hydro, other renewables (EJ) */
  const COLS = ['oil', 'gas', 'coal', 'nuclear', 'hydro', 'other'];
  const ROWS = [
    ['Australia', 5.6, 1.8, 1.5, 1.7, 0, 0.1, 0.5],
    ['Brazil', 12, 4.6, 1.2, 0.6, 0.1, 3.5, 2],
    ['China', 145.5, 28.5, 11.9, 82.3, 3.3, 11.7, 7.8],
    ['Egypt', 3.7, 1.3, 2.1, 0, 0, 0.1, 0.1],
    ['Germany', 12.1, 4.2, 3.1, 1.9, 0.6, 0.2, 2.2],
    ['India', 31.99, 9, 2.2, 17.5, 0.4, 1.5, 1.4],
    ['Indonesia', 8.1, 2.8, 1.5, 3.3, 0, 0.2, 0.4],
    ['Japan', 17, 6.5, 3.8, 4.6, 0.4, 0.7, 1.1],
    ['United Kingdom', 6.9, 2.4, 2.6, 0.2, 0.5, 0.1, 1.2],
    ['Russia', 28.3, 6.4, 14.8, 3.2, 1.9, 1.9, 0.5],
    ['U.S.', 87.8, 32.5, 30, 9.2, 7.4, 2.6, 6.2],
    ['World', 557.1, 174.2, 137.6, 151.4, 24, 38.2, 31.7],
  ];
  /* the columns of a row do not always add to the total the book prints (Russia is 0.4 EJ out),
     so a share is taken of the six columns' own sum, which makes every bar a hundred percent */
  const DATA = ROWS.map(([name, total, ...v]) => {
    const e = {}; COLS.forEach((k, j) => { e[k] = v[j]; });
    return { name, total, e, sum: v.reduce((a, b) => a + b, 0) };
  });
  const part = (r, g) => GROUPS[g].keys.reduce((s, k) => s + r.e[k], 0);
  const RANK = {};
  Object.keys(GROUPS).forEach((g) => {
    const order = DATA.slice().sort((a, b) => part(b, g) / b.sum - part(a, g) / a.sum);
    RANK[g] = new Map(order.map((r, i) => [r.name, i]));
  });
  const L = 250, RX = 1090, X = (p) => L + ((RX - L) * p) / 100, Y0 = 150, DY = 36;
  const num = (v) => fmt(v, 1);
  function draw() {
    const { ctx } = begin(d.c);
    const g = G.value, grp = GROUPS[g];
    const order = [...grp.keys, ...COLS.filter((k) => !grp.keys.includes(k))];
    text(ctx, grp.label, RX + 20, Y0 - 38, PAL.ink, { size: 17 });
    text(ctx, 'in all', 1380, Y0 - 38, PAL.ink, { size: 17, align: 'right' });
    DATA.forEach((row) => {
      const y = Y0 + DY * G.mix((v) => RANK[v].get(row.name)), world = row.name === 'World';
      text(ctx, row.name, L - 16, y, PAL.ink, { size: 19, weight: world ? 600 : 400, align: 'right' });
      let p = 0;
      order.forEach((k) => {
        const w = (row.e[k] / row.sum) * 100;
        if (w > 0) { ctx.save(); ctx.fillStyle = alpha(SRC[k].c(), 0.9); ctx.fillRect(X(p), y - 12, X(p + w) - X(p), 24); ctx.restore(); }
        p += w;
      });
      const sh = (part(row, g) / row.sum) * 100;
      line(ctx, X(sh), y - 16, X(sh), y + 16, PAL.ink, 3);
      text(ctx, num(sh) + '%', RX + 20, y, PAL.ink, { size: 19, weight: 600 });
      text(ctx, num(row.total) + ' EJ', 1380, y, C('energy'), { size: 18, align: 'right', weight: world ? 600 : 400 });
    });
    F.legend(ctx, { l: L, r: RX, t: Y0 - 30, b: Y0 + DY * 11 + 26 }, COLS.map((k) => ({ s: SRC[k].name === 'hydropower' ? 'hydro' : SRC[k].name, color: alpha(SRC[k].c(), 0.9), kind: 'swatch' })), { corner: 'below', row: true });
    const lead = DATA.filter((r) => r.name !== 'World').sort((a, b) => RANK[g].get(a.name) - RANK[g].get(b.name))[0];
    const wd = DATA.find((r) => r.name === 'World');
    const of = g === 'renew' ? 'from renewable sources' : g === 'fossil' ? 'from fossil fuels' : g === 'nuclear' ? 'from nuclear power' : 'from ' + grp.label;
    topline(ctx, (/^U/.test(lead.name) ? 'The ' : '') + lead.name + ' draws ' + num((part(lead, g) / lead.sum) * 100) + '% of its energy ' + of + ', the largest share of the countries listed. The world draws ' + num((part(wd, g) / wd.sum) * 100) + '%.');
    const top = grp.keys.map((k) => `${num(lead.e[k])}\\ \\text{EJ}`).join(' + ');
    tex(d.readout, `\\text{${lead.name}: }\\frac{\\kE_{\\text{${grp.label}}}}{\\kE_{\\text{all six sources}}} = \\frac{${top}}{${num(lead.sum)}\\ \\text{EJ}} = ${num((part(lead, g) / lead.sum) * 100)}\\%`);
  }
  register(d.fig, { update: () => {}, draw });
})();

/* =====================================================================
   SIM: energy conserved and energy degraded. A hundred joules arrive,
   and each row below is what is left of them after one more
   transformation: the part that can still do work shrinks while the
   right-hand edge of every row stays where it is. A still picture: the
   transformations are counted, not clocked.
===================================================================== */
(function () {
  const d = sim('sim-degrade', 470);
  const EF = ctl(d.controls, { label: '\\text{Eff}', cls: '', min: 10, max: 90, step: 1, value: 35, unit: '%', dec: 0, detents: [{ v: 35, label: 'coal-fired power plant' }], aria: 'efficiency of each transformation' });
  const N = F.choice(d.controls, { label: '\\text{transformations}', options: [1, 2, 3, 4, 5].map((k) => ({ value: String(k), label: String(k) })), value: '3', aria: 'number of transformations' });
  const L = 400, RX = 1280, X = (j) => L + ((RX - L) * j) / 100, TOP = 150, BOT = 400;
  function draw() {
    const { ctx } = begin(d.c);
    const f = EF.v / 100, n = Number(N.value), nb = N.mix(Number);   /* nb runs between the old count and the new while rows arrive or leave */
    /* the rows share the stage, however many there are; one transformation alone is centred in it */
    const dy = Math.min((BOT - TOP) / nb, 120), h = Math.min(dy * 0.62, 50), y0 = TOP + (BOT - TOP - dy * nb) / 2;
    const dec = (v) => (v >= 0.1 || v === 0 ? 1 : v >= 0.01 ? 2 : 3);
    text(ctx, 'able to do work', L, 108, C('energy'), { size: 19, weight: 600 });
    text(ctx, 'degraded to waste heat', RX - 8, 108, PAL.ink, { size: 19, weight: 600, align: 'right' });
    for (let k = 0; k <= Math.ceil(nb); k++) {
      const a = Math.max(0, Math.min(1, nb - k + 1));
      if (a <= 0) continue;
      const y = y0 + k * dy, use = 100 * Math.pow(f, k), lost = 100 - use;
      ctx.save(); ctx.globalAlpha = a;
      text(ctx, k === 0 ? 'as it arrives' : k === 1 ? 'after 1 transformation' : 'after ' + k + ' transformations', L - 20, y, PAL.ink, { size: 19, align: 'right' });
      ctx.fillStyle = alpha(C('energy'), 0.9); ctx.fillRect(X(0), y - h / 2, Math.max(X(use) - X(0), 2), h);
      ctx.fillStyle = alpha(C('energy'), 0.18); ctx.fillRect(X(use), y - h / 2, X(100) - X(use), h);
      const lab = fmt(use, dec(use)) + ' J', wl = F.measure(ctx, lab, { size: 19, weight: 600 });
      const inside = X(use) - X(0) > wl + 24;
      text(ctx, lab, inside ? X(use) - 12 : X(use) + 10, y, inside ? PAL.bg : C('energy'), { size: 19, weight: 600, align: inside ? 'right' : 'left' });
      if (k > 0 && X(100) - X(use) > (inside ? 0 : wl + 20) + 110) text(ctx, fmt(lost, dec(use)) + ' J', RX - 12, y, PAL.ink, { size: 19, align: 'right' });
      ctx.restore();
    }
    line(ctx, X(100), y0 - h / 2 - 8, X(100), y0 + dy * nb + h / 2 + 8, PAL.ink, 3);
    text(ctx, 'every row is still 100 J', X(100), y0 + dy * nb + h / 2 + 30, PAL.ink, { size: 19, align: 'right' });
    const use = 100 * Math.pow(f, n);
    topline(ctx, 'At ' + fmt(EF.v, 0) + '% each, ' + n + (n === 1 ? ' transformation leaves ' : ' transformations leave ') + fmt(use, dec(use)) + ' J of the original 100 J able to do work.');
    tex(d.readout, `\\kE_{\\text{useful}} = (100\\ \\text{J})\\,\\text{Eff}^{\\,${n}} = (100\\ \\text{J})(${fmt(f, 2)})^{${n}} = ${fmt(use, dec(use))}\\ \\text{J}`);
  }
  register(d.fig, { update: () => {}, draw });
})();
};
