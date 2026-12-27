/* Clinical Quest bedside monitor (25 Dec 2026). A live ECG, pleth and breathing trace drawn from timed heartbeats.
   Voltages are in mV and times in ms. Leads I, II, V1 to V6 and V4R are described for each pattern; III, aVR, aVL and aVF are
   calculated from I and II (Einthoven and Goldberger), so the limb leads always agree with one another.
   js/game-ecg.js says which pattern belongs to which case. Nothing on the screen names the rhythm. */
(function () {
  "use strict";
  const BASE = ["I", "II", "V1", "V2", "V3", "V4", "V5", "V6", "V4R"], LEADS = ["I", "II", "III", "aVR", "aVL", "aVF", "V1", "V2", "V3", "V4", "V5", "V6"];
  const DERIVE = { III: [-1, 1], aVR: [-.5, -.5], aVL: [1, -.5], aVF: [-.5, 1] };
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const bump = (x, w) => { x = Math.abs(x) / w; if (x >= 1) return 0; const c = Math.cos(x * Math.PI / 2); return c * c; };
  const smooth = (x, a, b) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* ---------- the normal heartbeat, by age ---------- */
  //            P     Q    R     S     T     ST   (mV)
  const ADULT = { I: [.07, -.04, .65, -.10, .20, 0], II: [.13, -.05, 1.0, -.14, .30, .02], V1: [.05, 0, .22, -.95, -.06, .02], V2: [.06, 0, .45, -1.3, .40, .06], V3: [.06, 0, .8, -.9, .45, .06],
    V4: [.06, -.04, 1.4, -.5, .42, .03], V5: [.06, -.07, 1.35, -.22, .33, .01], V6: [.06, -.08, 1.05, -.08, .24, 0], V4R: [.04, 0, .15, -.45, .05, 0] };
  const CHILD = { I: [.08, -.05, .6, -.2, .22, 0], II: [.14, -.06, 1.1, -.2, .32, .01], V1: [.06, 0, .7, -1.0, -.2, 0], V2: [.07, 0, 1.0, -1.5, -.22, 0], V3: [.07, 0, 1.1, -1.2, -.12, 0],
    V4: [.07, -.08, 1.6, -.6, .3, 0], V5: [.07, -.12, 1.6, -.3, .36, 0], V6: [.07, -.12, 1.2, -.1, .28, 0], V4R: [.05, 0, .6, -.4, -.1, 0] };
  const BABY = { I: [.08, -.04, .35, -.5, .18, 0], II: [.15, -.08, .9, -.3, .25, 0], V1: [.07, 0, 1.1, -.6, -.2, 0], V2: [.08, 0, 1.3, -1.2, -.22, 0], V3: [.08, 0, 1.3, -1.1, -.15, 0],
    V4: [.08, -.1, 1.4, -.8, .2, 0], V5: [.08, -.12, 1.2, -.6, .28, 0], V6: [.08, -.12, .9, -.4, .24, 0], V4R: [.06, 0, .8, -.3, -.12, 0] };
  function leadsFor(age) {
    const src = age < 1 ? BABY : age < 9 ? CHILD : ADULT, L = {};
    for (const n of BASE) { const a = src[n]; L[n] = { p: a[0], q: a[1], r: a[2], s: a[3], t: a[4], st: a[5], u: 0, x: null }; }
    if (age >= 9 && age < 14) { L.V1.t = -.12; L.V2.t = -.06; }
    return L;
  }
  const RIGHT = { V1: 1, V2: 1, V3: 1, V4R: 1 };
  // QRS as bumps [centre, half-width, mV]; centre and half-width are fractions of the QRS duration, so the measured width is exact
  function qrsOf(l, n) {
    if (l.x) return l.x;
    const o = [];
    if (RIGHT[n] && l.q >= 0) o.push([.24, .24, l.r], [.62, .38, l.s]);
    else { if (l.q) o.push([l.qw ? .22 : .13, l.qw ? .22 : .13, l.q]); if (l.er) o.push([.13, .13, l.er]); o.push([.44, l.qw ? .25 : .27, l.r]); if (l.s) o.push([.8, .2, l.s]); }
    return o;
  }
  const each = (L, list, f) => list.forEach(n => f(L[n], n));
  /* ---------- what disease does to the heartbeat ---------- */
  const MOD = {
    lvh(L) { L.I.r = 1.3; L.II.r = 1.1; L.V1.s = -2.3; L.V2.s = -2.7; L.V3.s = -1.6; L.V4.r = 2.0; L.V5.r = 2.7; L.V6.r = 2.2; each(L, ["I", "V5", "V6"], (l, n) => { l.st = n === "I" ? -.05 : -.1; l.t = n === "I" ? -.12 : -.25; l.ta = 1; }); L.II.t = .12; },
    hcm(L) { MOD.lvh(L); each(L, ["V3", "V4", "V5", "V6"], (l, n) => { l.t = { V3: -.6, V4: -1.0, V5: -.9, V6: -.6 }[n]; l.st = -.1; }); L.I.t = -.35; L.II.t = -.25; },
    inf(L, k) { L.II.st = .2 * k; L.I.st = -.13 * k; L.II.t = .3 + .12 * k; L.I.t = .2 - .28 * k; L.II.q = -.05 - .08 * k; L.I.q = 0; L.V2.st = .06 - .1 * k; L.V3.st = .06 - .08 * k; },
    rv(L) { L.V1.st = .12; L.V1.t = .12; L.V4R.st = .15; L.V4R.t = .15; },
    ant(L, k) { const a = { V1: [.15, .2], V2: [.32, .65], V3: [.38, .75], V4: [.28, .65], V5: [.08, .4] }; for (const n in a) { L[n].st = L[n].st * (1 - k) + a[n][0] * k; L[n].t += (a[n][1] - L[n].t) * k; } L.V1.r *= 1 - .5 * k; L.V2.r *= 1 - .5 * k; L.V3.r *= 1 - .4 * k; L.I.st = .04 * k; L.II.st = -.05 * k; L.II.t = .22; },
    tako(L) { const a = { V2: [.2, .5], V3: [.26, .6], V4: [.24, .6], V5: [.18, .5] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } L.V1.st = 0; L.II.st = .03; },
    peri(L) { const a = { I: .1, II: .19, V2: .12, V3: .16, V4: .18, V5: .18, V6: .15, V1: -.02 }; for (const n in a) { L[n].st = a[n]; L[n].prd = n === "V1" ? .02 : -.05; } },
    diffuse(L) { const a = { I: .08, II: .16, V2: .13, V3: .17, V4: .17, V5: .15, V6: .12 }; for (const n in a) L[n].st = a[n]; },
    stdep(L) { const a = { V3: -.09, V4: -.22, V5: -.24, V6: -.22, I: -.09, II: -.09 }; for (const n in a) { L[n].st = a[n]; L[n].t = .12; L[n].flat = 1; } },
    qold(L) { L.II.q = -.22; L.II.qw = 1; L.II.r = .6; L.I.q = .02; L.I.qw = 1; L.II.t = .08; },
    rstrain(L) { L.I.s = -.4; L.I.q = 0; L.I.er = .1; L.II.q = -.1; L.II.t = .05; L.I.t = .2; L.V1.r = .4; L.V1.t = -.25; L.V2.t = -.3; L.V3.t = -.28; L.V4.t = -.12; L.V6.s = -.35; each(L, ["V1", "V2", "V3"], l => { l.st = 0; }); },
    rvh(L) { L.II.p = .3; L.I.p = .05; L.I.r = .2; L.I.s = -.65; L.II.r = .8; L.II.s = -.2; L.V1.r = 1.1; L.V1.s = -.3; L.V4R.r = .9; L.V2.r = 1.0; L.V2.s = -.9; L.V5.s = -.8; L.V6.r = .6; L.V6.s = -.75; each(L, ["V1", "V2", "V3"], l => { l.t = -.22; l.st = -.03; }); },
    rax(L) { L.I.r = .25; L.I.s = -.55; L.II.p = .18; L.V5.s = -.55; L.V6.s = -.4; },
    // patterns added for the learning section (26 Dec 2026)
    hypoca(L) { for (const n of BASE) { L[n].lst = 1; L[n].st *= .3; } },
    lmain(L) { const a = { I: -.15, II: -.18, V1: .09, V2: -.02, V3: -.15, V4: -.28, V5: -.3, V6: -.24 }; for (const n in a) { L[n].st = a[n]; L[n].t = n === "V1" ? .1 : .14; L[n].flat = 1; } },
    lat(L) { L.I.st = .16; L.I.t = .34; L.II.st = -.05; L.II.t = .1; L.V5.st = .13; L.V5.t = .45; L.V6.st = .14; L.V6.t = .38; L.V1.st = -.05; },
    aneur(L) { const a = { V1: [-1.0, .14, .12], V2: [-1.5, .26, .16], V3: [-1.3, .24, .14], V4: [-.8, .14, .08] }; for (const n in a) { const l = L[n]; l.x = [[.42, .42, a[n][0]]]; l.st = a[n][1]; l.t = a[n][2]; } L.V5.r = .6; L.V5.t = .1; },
    saht(L) { const a = { I: -.25, II: -.4, V2: -.7, V3: -1.0, V4: -1.05, V5: -.9, V6: -.6 }; for (const n in a) { L[n].t = a[n]; L[n].st = -.02; L[n].wt = 1; } },
    dext(L) { L.I.p = -.08; L.I.q = 0; L.I.r = .08; L.I.s = -.68; L.I.t = -.2; L.II.p = .06; L.II.r = .35; L.II.t = .1; const a = { V1: [.5, -.5], V2: [.35, -.5], V3: [.25, -.45], V4: [.18, -.4], V5: [.12, -.32], V6: [.08, -.25] }; for (const n in a) { L[n].q = 0; L[n].r = a[n][0]; L[n].s = a[n][1]; L[n].t = n === "V1" ? .12 : .08; L[n].st = 0; L[n].p = .03; } },
    digef(L) { const a = { I: -.1, II: -.12, V4: -.14, V5: -.2, V6: -.18, V3: -.05 }; for (const n in a) { L[n].st = -.03; L[n].t = a[n]; L[n].ta = 1; } },
    // turns the main direction of the Q to any axis, in degrees (theory page and axis practice)
    ax(L, deg) { const v = (n, a) => { const m = 1.05 * Math.cos((deg - a) * Math.PI / 180), l = L[n]; l.q = 0; if (m >= 0) { l.r = m + .08; l.s = -.08; } else { l.r = .08; l.s = m - .08; } }; v("I", 0); v("II", 60); },
    low(L) { for (const n of BASE) { const l = L[n], k = n[0] === "V" ? .42 : .34; ["q", "r", "s", "t", "st"].forEach(a => { l[a] *= k; }); l.p *= .6; } },
    alt(L) { MOD.low(L); L.II.r = .46; L.V4.r = .75; L.V5.r = .75; },
    hypok(L) { for (const n of BASE) { L[n].t *= .22; L[n].st = n[0] === "V" && n !== "V1" ? -.06 : -.04; } L.I.u = .05; L.II.u = .13; L.V1.u = .05; L.V2.u = .2; L.V3.u = .22; L.V4.u = .18; L.V5.u = .12; L.V6.u = .08; },
    k1(L) { const t = { I: .4, II: .85, V1: .3, V2: 1.25, V3: 1.4, V4: 1.25, V5: .95, V6: .65, V4R: .3 }; for (const n of BASE) { L[n].t = t[n]; L[n].tent = 1; L[n].p *= .7; L[n].st = 0; } },
    k2(L) { MOD.k1(L); for (const n of BASE) L[n].p *= .25; },
    sine(L) { const a = { I: [.7, .55], II: [1.0, .9], V1: [-1.0, -.5], V2: [-1.2, 1.1], V3: [-.9, 1.3], V4: [.9, 1.2], V5: [1.1, 1.0], V6: [.9, .8], V4R: [-.7, -.4] };
      for (const n of BASE) { const l = L[n]; l.p = 0; l.st = 0; l.x = [[.35, .35, a[n][0]], [.8, .3, -.35 * a[n][0]]]; l.t = Math.abs(a[n][1]) * Math.sign(a[n][1]); l.sw = 1; } },
    osborn(L) { const a = { I: .12, II: .3, V1: -.05, V2: .15, V3: .35, V4: .42, V5: .38, V6: .28 }; for (const n in a) L[n].j = a[n]; },
    brugada(L) { L.V1.x = [[.2, .2, .2], [.5, .3, -.7]]; L.V2.x = [[.2, .2, .35], [.5, .3, -.8]]; L.V1.cv = .3; L.V2.cv = .33; L.V1.st = L.V2.st = 0; L.V1.t = -.25; L.V2.t = -.3; L.V3.st = .1; },
    arvc(L) { L.V1.t = -.25; L.V2.t = -.32; L.V3.t = -.25; L.V1.eps = .09; L.V2.eps = .05; },
    rbbb(L) { L.V1.x = [[.12, .12, .25], [.34, .16, -.35], [.7, .3, .9]]; L.V2.x = [[.12, .12, .35], [.34, .18, -.8], [.72, .28, .6]]; L.V4R.x = L.V1.x; L.I.x = [[.24, .22, .65], [.72, .28, -.3]]; L.II.x = [[.24, .22, .95], [.72, .28, -.25]]; L.V5.x = [[.24, .22, 1.2], [.72, .28, -.4]]; L.V6.x = [[.08, .08, -.05], [.26, .2, .95], [.72, .28, -.4]];
      L.V1.t = -.25; L.V2.t = -.2; L.V3.t = .15; L.V1.st = L.V2.st = -.03; },
    lbbb(L) { L.I.x = [[.3, .28, .7], [.68, .32, .7]]; L.II.x = [[.32, .3, .45], [.7, .3, .4]]; L.V1.x = [[.07, .07, .08], [.55, .43, -1.9]]; L.V2.x = [[.07, .07, .12], [.55, .43, -2.5]]; L.V3.x = [[.08, .08, .15], [.55, .43, -2.1]]; L.V4.x = [[.12, .12, .25], [.58, .4, -.9]]; L.V5.x = [[.3, .28, 1.0], [.68, .32, .95]]; L.V6.x = [[.3, .28, 1.05], [.68, .32, 1.05]]; L.V4R.x = [[.55, .43, -.8]];
      const a = { I: [-.06, -.2], II: [-.03, -.08], V1: [.13, .35], V2: [.22, .65], V3: [.2, .6], V4: [.09, .3], V5: [-.08, -.22], V6: [-.1, -.28], V4R: [.05, .15] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } },
    lbbbmi(L) { MOD.lbbb(L); const a = { I: [.13, .3], V4: [.18, .4], V5: [.24, .45], V6: [.2, .4] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } L.II.st = .03; L.II.t = .1; },
    bifas(L) { MOD.rbbb(L); L.I.x = [[.07, .07, -.08], [.28, .2, .85], [.74, .26, -.22]]; L.II.x = [[.13, .13, .28], [.4, .24, -.85], [.76, .24, -.2]]; L.V6.x = [[.24, .22, .7], [.68, .32, -.5]]; },
    post(L) { L.V1.r = .55; L.V1.s = -.5; L.V2.r = 1.25; L.V2.s = -.7; L.V3.r = 1.35; L.V3.s = -.5; const a = { V1: [-.1, .2], V2: [-.24, .5], V3: [-.22, .5], V4: [-.1, .4] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; L[n].flat = 1; } },
    well(L) { const a = { V1: -.1, V2: -.65, V3: -.85, V4: -.6, V5: -.25 }; for (const n in a) { L[n].t = a[n]; L[n].st = 0; } },
    dewint(L) { const a = { V1: [-.03, .35], V2: [-.16, 1.0], V3: [-.24, 1.25], V4: [-.22, 1.1], V5: [-.16, .8], V6: [-.1, .5], I: [-.06, .25], II: [-.06, .3] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } },
    athl(L) { L.V1.s = -1.5; L.V2.s = -1.9; L.V4.r = 2.1; L.V5.r = 2.4; L.V6.r = 1.7; const a = { V2: [.12, .6], V3: [.16, .75], V4: [.17, .75], V5: [.12, .55], V6: [.07, .38], II: [.05, .4] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } },
    tca(L) { for (const n of BASE) { const l = L[n], r = l.r; l.x = RIGHT[n] ? [[.2, .2, r], [.45, .28, l.s], [.82, .18, .35]] : [[.32, .3, r], [.78, .22, -.45]]; } L.V1.t = .1; },
    wideqrs(L) { L.I.x = [[.4, .38, .6], [.82, .18, -.18]]; L.II.x = [[.4, .38, .85], [.82, .18, -.2]]; },
    pm(L) { L.II.pn = 1; L.I.pn = 1; L.II.p = .14; L.V1.pneg = -.09; },
    delta(L) { const a = { I: [.18, .6], II: [.32, .9], V1: [.22, .6], V2: [.36, 1.1], V3: [.38, 1.3], V4: [.42, 1.4], V5: [.34, 1.2], V6: [.26, .9], V4R: [.15, .4] };
      for (const n of BASE) { L[n].x = [[.32, .32, a[n][0]], [.64, .27, a[n][1]], [.88, .12, -.1]]; L[n].st = -.04; L[n].t = n === "V1" ? -.15 : .12; } },
    // second set for the learning section (26 Dec 2026, evening)
    lafb(L) { L.I.x = [[.1, .1, -.08], [.44, .28, .95]]; L.II.x = [[.15, .15, .22], [.56, .3, -.72]]; L.II.t = .2; L.V5.s = -.45; L.V6.s = -.4; L.V6.q = 0; },
    pulm(L) { L.II.p = .3; L.I.p = .03; L.I.q = 0; L.I.r = .22; L.I.s = -.24; L.I.t = .08; L.II.r = .62; L.II.s = -.16; L.II.t = .18; const a = { V1: [.1, -.5], V2: [.14, -.75], V3: [.2, -.8], V4: [.4, -.75], V5: [.5, -.6], V6: [.5, -.5] }; for (const n in a) { L[n].q = 0; L[n].r = a[n][0]; L[n].s = a[n][1]; L[n].t *= .6; } },
    asd(L) { L.V1.x = [[.14, .14, .22], [.42, .2, -.55], [.76, .22, .42]]; L.V2.x = [[.18, .18, .5], [.5, .24, -.95], [.82, .18, .18]]; L.V1.t = -.15; L.V4R.x = L.V1.x; L.II.x = [[.1, .1, -.05], [.34, .2, .9], [.62, .2, .78], [.88, .12, -.2]]; L.I.r = .5; L.I.s = -.35; L.V6.s = -.35; },
    // the wires of both arms exchanged: lead I turns over, II shows III, aVR and aVL change places
    swap(L) { const i = qrsOf(L.I, "I"), ii = qrsOf(L.II, "II"), neg = i.map(b => [b[0], b[1], -b[2]]); L.II.x = ii.concat(neg); L.I.x = neg; ["p", "t", "st"].forEach(k => { const a = L.I[k]; L.II[k] -= a; L.I[k] = -a; }); },
    sqt(L) { const a = { I: .3, II: .5, V2: .85, V3: .9, V4: .8, V5: .6, V6: .4 }; for (const n in a) { L[n].t = a[n]; L[n].st = 0; } },
    hyper(L) { const a = { V1: [.04, .35], V2: [.1, 1.15], V3: [.12, 1.35], V4: [.09, 1.15], V5: [.03, .65] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; L[n].wt = 1; } L.V2.r = .3; L.V3.r = .5; L.V4.r = .9; L.II.st = -.04; L.II.t = .16; },
    hlat(L) { L.I.st = .11; L.I.t = .3; L.II.st = -.1; L.II.t = .08; L.V2.st = .17; L.V2.t = .55; L.V1.st = .02; L.V3.st = .04; L.V5.st = 0; L.V6.st = .02; },
    // third set for the learning section (26 Dec 2026, night)
    fasc(L) { const a = { I: [[.24, .24, .5], [.72, .28, -.4]], II: [[.14, .14, .18], [.52, .38, -1.0]], V1: [[.14, .14, .2], [.32, .14, -.22], [.66, .34, .95]], V2: [[.16, .16, .35], [.38, .16, -.3], [.7, .3, .7]], V3: [[.22, .22, .6], [.64, .34, -.6]], V4: [[.22, .22, .6], [.62, .36, -.8]], V5: [[.2, .2, .5], [.6, .38, -.9]], V6: [[.18, .18, .35], [.58, .4, -.85]] }, t = { I: .1, II: .3, V1: -.3, V2: -.25, V3: .15, V4: .25, V5: .28, V6: .25 }; for (const n in a) { const l = L[n]; l.x = a[n]; l.t = t[n]; l.st = 0; l.p = 0; } L.V4R.x = a.V1; L.V4R.t = -.2; },
    rvot(L) { const a = { I: .15, II: 1.5, V1: -1.0, V2: -1.5, V3: -.7, V4: 1.2, V5: 1.4, V6: 1.2, V4R: -.8 }; wide(L, a, .3); L.V1.x = [[.1, .1, .12], [.56, .42, -1.05]]; L.V2.x = [[.1, .1, .2], [.56, .42, -1.6]]; L.V3.x = [[.16, .16, .45], [.6, .38, -.8]]; },
    antid(L) { const a = { I: .55, II: .9, V1: .6, V2: 1.15, V3: 1.35, V4: 1.4, V5: 1.2, V6: .9, V4R: .4 }; for (const n of BASE) { const l = L[n], v = a[n]; l.x = [[.36, .36, v * .55], [.62, .34, v * .8]]; l.p = 0; l.q = 0; l.st = -v * .08; l.t = -v * .28; l.u = 0; } },
    lpfb(L) { L.I.x = [[.14, .14, .2], [.54, .32, -.7]]; L.II.x = [[.48, .32, .8]]; L.I.t = .18; L.II.t = .28; L.V5.s = -.4; L.V6.s = -.25; L.V6.r = .8; },
    rbant(L) { MOD.rbbb(L); const a = { V1: [.2, .35], V2: [.38, .6], V3: [.4, .65], V4: [.28, .55], V5: [.1, .3], I: [.08, .2], II: [-.1, .05] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } L.V1.x = [[.16, .16, -.3], [.66, .34, .9]]; L.V2.x = [[.18, .18, -.45], [.68, .32, .75]]; L.V3.x = [[.18, .18, -.4], [.66, .34, .5]]; },
    shark(L) { const a = { I: [.5, .55], II: [.35, -.45], V1: [.25, .2], V2: [1.0, 1.3], V3: [1.5, 1.9], V4: [1.6, 2.0], V5: [1.3, 1.6], V6: [.8, 1.0] }; for (const n in a) { const l = L[n]; l.q = 0; l.x = [[.48, .48, a[n][0]]]; l.cv = a[n][1]; l.cvs = 1; l.st = 0; l.t = 0; } L.V1.x = [[.2, .2, .15], [.55, .35, -.4]]; },
    avl1(L) { L.I.st = -.06; L.I.t = -.04; L.II.st = .05; L.II.t = .42; L.V2.st = 0; },
    dmd(L) { L.V1.r = 1.35; L.V1.s = -.45; L.V2.r = 1.6; L.V2.s = -.9; L.V1.t = .1; L.V2.t = .25; L.V4R.r = 1.0; L.I.q = -.28; L.V4.q = -.2; L.V5.q = -.5; L.V6.q = -.5; L.II.q = -.12; },
    amyl(L) { MOD.low(L); L.II.q = -.12; L.II.qw = 1; L.V1.x = [[.45, .42, -.5]]; L.V2.x = [[.45, .42, -.7]]; L.V3.x = [[.12, .12, .05], [.52, .42, -.65]]; L.V4.r = .3; L.V4.s = -.4; L.V5.r = .45; L.V6.r = .4; for (const n of ["V4", "V5", "V6", "I", "II"]) L[n].t = .05; },
    crvh(L) { L.I.r = .2; L.I.s = -.75; L.I.q = 0; L.II.r = .9; L.II.s = -.35; L.II.p = .26; L.V1.r = 1.7; L.V1.s = -.2; L.V1.t = .28; L.V4R.r = 1.4; L.V4R.t = .2; L.V2.r = 1.6; L.V2.s = -.8; L.V2.t = .15; L.V3.r = 1.2; L.V3.s = -1.1; L.V5.r = .8; L.V5.s = -.9; L.V6.r = .5; L.V6.s = -.85; L.V6.q = 0; },
    notch(L) { const a = { I: .12, II: .24, V2: .32, V3: .36, V4: .34, V5: .28, V6: .2 }; for (const n in a) { L[n].t = a[n]; L[n].nt = a[n] * .95; } },
    // fourth set for the learning section (27 Dec 2026)
    preg(L) { L.I.r = .75; L.I.q = 0; L.I.t = .3; L.II.r = 1.0; L.II.q = -.12; L.II.t = .19; L.II.st = 0; },
    nb(L) { L.V1.r = 1.35; L.V1.s = -.5; L.V1.t = .14; L.V2.t = .1; L.V4R.r = 1.1; L.V4R.t = .1; L.V6.r = .6; },
    v1hi(L) { L.V1.x = [[.2, .2, .2], [.52, .26, -.75], [.86, .14, .2]]; L.V2.x = [[.2, .2, .3], [.54, .28, -1.0], [.88, .12, .16]]; L.V1.p = -.05; L.V2.p = -.06; L.V1.st = L.V2.st = 0; L.V1.t = -.1; L.V2.t = .2; },
    aslang(L) { L.I.st = -.09; L.I.t = .1; L.II.st = .02; L.II.t = .3; L.II.q = -.1; L.V1.st = .1; L.V1.t = .1; L.V2.st = .01; L.V2.t = .3; L.V3.st = -.03; const a = { V4: -.11, V5: -.15, V6: -.13 }; for (const n in a) { L[n].st = a[n]; L[n].t = .2; L[n].flat = 1; } },
    pacmi(L) { const a = { V1: [.2, .4], V2: [.62, .95], V3: [.72, 1.1], V4: [.5, .85], V5: [.2, .4] }; for (const n in a) { L[n].st = a[n][0]; L[n].t = a[n][1]; } },
    wella(L) { const a = { V2: [.4, -.3], V3: [.45, -.4], V4: [.32, -.32], V5: [.2, -.12] }; for (const n in a) { L[n].t = a[n][0]; L[n].bi = a[n][1]; L[n].st = .03; } L.V1.t = -.05; },
    aphcm(L) { L.V2.s = -1.7; L.V3.r = 1.4; L.V4.r = 2.7; L.V5.r = 2.6; L.V6.r = 1.8; const a = { V2: .1, V3: -.7, V4: -1.3, V5: -1.1, V6: -.65, I: -.3, II: -.3 }; for (const n in a) { L[n].t = a[n]; L[n].st = -.06; } },
    ppc(L) { L.I.r = 1.0; L.V1.s = -1.6; L.V2.s = -2.1; L.V4.r = 1.8; L.V5.r = 2.4; L.V6.r = 1.9; const a = { I: -.1, II: .05, V4: .12, V5: -.18, V6: -.22 }; for (const n in a) { L[n].t = a[n]; L[n].st = -.04; } },
    ebst(L) { L.V1.x = [[.1, .1, .08], [.3, .12, -.2], [.54, .14, .26], [.82, .18, .36]]; L.V2.x = [[.12, .12, .15], [.34, .16, -.45], [.62, .14, .15], [.85, .15, .25]]; L.V3.x = [[.2, .2, .3], [.6, .3, -.5]]; L.V4R.x = L.V1.x; L.I.x = [[.24, .22, .45], [.74, .26, -.28]]; L.II.x = [[.24, .2, .5], [.52, .12, .22], [.8, .2, -.22]]; L.V5.x = [[.24, .22, .8], [.74, .26, -.35]]; L.V6.x = [[.24, .22, .7], [.74, .26, -.3]]; L.II.p = .42; L.I.p = .13; L.V1.p = .24; L.V2.p = .18; L.V1.t = -.15; L.V2.t = -.12; },
    tricat(L) { L.I.q = -.08; L.I.r = .95; L.I.s = -.08; L.I.t = .12; L.II.q = 0; L.II.r = .22; L.II.s = -.65; L.II.p = .34; L.II.t = .15; L.V1.r = .3; L.V1.s = -1.3; L.V1.t = .1; L.V2.r = .6; L.V2.s = -1.7; L.V4R.r = .2; L.V5.r = 1.9; L.V5.s = -.3; L.V6.r = 1.8; L.V6.s = -.1; L.V6.t = .1; },
    avcan(L) { L.I.q = -.08; L.I.r = .7; L.I.s = -.2; L.II.q = 0; L.II.r = .28; L.II.s = -.95; L.II.p = .18; L.V1.x = [[.16, .16, .3], [.42, .18, -.5], [.76, .24, 1.0]]; L.V4R.x = L.V1.x; L.V2.r = 1.7; L.V2.s = -1.7; L.V5.r = 1.6; L.V5.s = -.8; L.V6.r = 1.4; L.V6.s = -.6; },
    alcap(L) { L.I.x = [[.22, .22, -.42], [.62, .32, .42]]; L.II.x = [[.42, .3, .55], [.84, .16, -.15]]; L.I.t = -.2; L.II.t = .08; L.V4.x = [[.2, .2, -.25], [.6, .3, .9]]; L.V5.x = [[.2, .2, -.5], [.6, .32, .8]]; L.V6.x = [[.2, .2, -.55], [.6, .32, .7]]; const a = { V4: -.15, V5: -.22, V6: -.22 }; for (const n in a) L[n].t = a[n]; L.I.st = L.V5.st = L.V6.st = .04; },
    tflat(L) { for (const n of BASE) { L[n].t *= .2; L[n].st = 0; } L.V4.t = -.04; L.V5.t = -.08; L.V6.t = -.07; L.I.t = -.04; },
    pinv(L) { L.I.p = .03; L.II.p = -.16; L.V4.p = L.V5.p = -.07; L.V6.p = -.09; L.V1.p = .08; },
    pseudor(L) { L.V1.x = [[.2, .2, .2], [.5, .3, -.9], [.9, .12, .24]]; L.II.x = [[.12, .1, -.04], [.4, .24, 1.0], [.88, .13, -.3]]; L.V4R.x = [[.2, .2, .15], [.5, .3, -.45], [.9, .12, .2]]; },
    ckdk(L) { const t = { I: .25, II: .5, V1: .12, V2: .85, V3: 1.05, V4: .95, V5: .7, V6: .45, V4R: .15 }; for (const n of BASE) { L[n].t = t[n]; L[n].tent = 1; L[n].lst = 1; L[n].st = 0; } L.V1.s = -1.6; L.V2.s = -2.1; L.V5.r = 2.3; L.V6.r = 1.8; },
    constr(L) { MOD.low(L); L.II.pn = L.I.pn = 1; L.II.p = .11; L.I.p = .06; const a = { I: -.07, II: -.09, V2: .06, V3: -.06, V4: -.11, V5: -.12, V6: -.1 }; for (const n in a) { L[n].t = a[n]; L[n].st = 0; } },
    retrop(L) { L.II.rp = -.2; L.I.rp = .03; L.V1.rp = .12; },
    // complexes that start in a ventricle: one broad deflection, with ST and T pointing the other way
    vent(L) { const a = { I: -.6, II: -.75, V1: 1.2, V2: 1.1, V3: .8, V4: -.6, V5: -.9, V6: -1.0, V4R: .9 }; wide(L, a, .32); },
    ventB(L) { const a = { I: .5, II: 1.1, V1: -1.0, V2: -1.4, V3: -1.0, V4: .9, V5: 1.2, V6: 1.0, V4R: -.8 }; wide(L, a, .32); },
    ventC(L) { const a = { I: -.6, II: 1.1, V1: .9, V2: .9, V3: .7, V4: .7, V5: .5, V6: -.5, V4R: .7 }; wide(L, a, .32); },
    paced(L) { const a = { I: .55, II: -.95, V1: -1.0, V2: -1.4, V3: -1.3, V4: -1.0, V5: -.8, V6: -.6, V4R: -.7 }; wide(L, a, .3); for (const n of BASE) L[n].spike = n === "I" ? .3 : .6; }
  };
  function wide(L, a, tk) { for (const n of BASE) { const l = L[n], v = a[n]; l.p = 0; l.q = 0; l.x = [[.4, .4, v * .85], [.62, .38, v * .35]]; l.st = -v * .1; l.t = -v * tk; l.u = 0; l.j = 0; } }

  /* ---------- one heartbeat as a table, 2 ms a step, for all 12 leads ---------- */
  const DT = 2, PRE = 20;
  function table(L, D, QT, o) {
    const wrMax = o.catq ? 80 : 110, avail = QT - D, len = Math.ceil((QT + 420 + PRE) / DT), out = {};
    for (const n of BASE) {
      const l = L[n], a = new Float32Array(len), q = qrsOf(l, n);
      let wr = Math.min(wrMax - 6, avail * .42), wl = Math.min(wr * 1.35, Math.max(avail * .45, avail - wr - 55)); if (l.tent) { wr = Math.min(62, avail * .3); wl = wr * 1.05; } if (l.ta) { wl = Math.min(avail - wr * .7, wr * 2); wr *= .7; } if (l.sw) { wr = avail * .5; wl = avail * .5; } if (l.lst) { wr = l.tent ? 50 : 82; wl = l.tent ? 58 : 105; } if (l.wt) { wr = avail * .4; wl = avail * .45; }
      if (l.nt) { wl = 62; wr = 78; }
      const tp = QT - wr;
      for (let i = 0; i < len; i++) {
        const t = i * DT - PRE; let v = 0;
        if (t >= 0 && t <= D) for (const b of q) v += b[2] * bump(t / D - b[0], b[1]);
        if (l.st && t > D - 14) v += l.st * smooth(t, D - 14, D + 8) * (1 - smooth(t, l.flat ? tp - 25 : tp, QT));
        if (l.t) v += l.t * bump(t - tp, t < tp ? wl : wr);
        if (l.u) v += l.u * bump(t - QT - 75, 85);
        if (l.j) v += l.j * bump(t - D - 8, 26);
        if (l.eps) v += l.eps * bump(t - D - 26, 13);
        if (l.cvs) { if (t > D * .3) v += l.cv * smooth(t, D * .3, D * .6) * Math.max(0, 1 - Math.max(0, t - D * .6) / (QT - 40 - D * .6)); }
        else if (l.cv && t > D * .62) v += l.cv * smooth(t, D * .62, D) * (1 - smooth(t, D, tp));
        if (l.nt) v += l.nt * bump(t - tp + 118, t < tp - 118 ? 105 : 62);
        if (l.bi) v += l.bi * bump(t - QT + 14, 60);
        if (l.rp) v += l.rp * bump(t - D - 60, 38);
        if (l.spike && t >= -8 && t <= -4) v += l.spike;
        a[i] = v;
      }
      out[n] = a;
    }
    return derive(out, { D, QT, len });
  }
  function derive(out, extra) { for (const n in DERIVE) { const k = DERIVE[n], A = out.I, B = out.II, a = new Float32Array(A.length); for (let i = 0; i < a.length; i++) a[i] = k[0] * A[i] + k[1] * B[i]; out[n] = a; } return Object.assign(out, extra); }
  // P wave table, time 0 = start of P. The segment up to the QRS carries the PR depression of pericarditis.
  function pTable(L, pr, w) {
    const len = Math.ceil((pr + 40) / DT), out = {};
    for (const n of BASE) {
      const l = L[n], a = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i * DT; let v = 0;
        if (n === "V1") v = l.p * bump(t - w * .3, w * .3) + (l.pneg || -.04 * Math.sign(l.p || 0) * Math.min(1, l.p / .05)) * bump(t - w * .72, w * (l.pneg ? .38 : .28));
        else if (l.pn) v = l.p * .85 * bump(t - w * .3, w * .3) + l.p * bump(t - w * .7, w * .3);
        else v = l.p * bump(t - w / 2, w / 2);
        if (l.prd) v += l.prd * smooth(t, w * .7, w) * (1 - smooth(t, pr - 4, pr + 10));
        a[i] = v;
      }
      out[n] = a;
    }
    return derive(out, { len });
  }
  const look = (T, lead, ms) => { const x = ms / DT, i = Math.floor(x); if (i < 0 || i >= T.len - 1) return 0; const a = T[lead]; return a[i] + (a[i + 1] - a[i]) * (x - i); };

  /* ---------- rhythms: when the beats fall ---------- */
  const cont = (I, II, V1, V2, V3, V4, V5, V6) => { const o = { I, II, V1, V2, V3, V4, V5, V6, V4R: V1 }; for (const n in DERIVE) o[n] = DERIVE[n][0] * I + DERIVE[n][1] * II; return o; };
  const FIB = cont(.045, .085, .14, .08, .05, .04, .04, .04), FLUT = cont(.02, -.24, .16, .1, .06, .03, .03, .04), CHAOS = cont(.35, .5, .55, .6, .5, .45, .4, .35), TWIST = cont(.8, 1.3, 1.0, 1.4, 1.5, 1.4, 1.2, 1.0);
  const SPK = cont(.3, .6, .4, .5, .5, .5, .5, .5);
  const PHASE = { I: .6, II: 0, V1: 1.4, V2: 1.1, V3: .8, V4: .5, V5: .3, V6: .2, V4R: 1.6 };
  function model(sp, hr, age, seed) {
    const s = Object.assign({ k: "sinus", x: [], qtc: 400 }, sp), R = rng(seed || 7), kid = age < 1 ? .66 : age < 9 ? .78 : age < 14 ? .88 : 1;
    hr = s.hr || hr || 75; const rr = 60000 / hr, L = leadsFor(age);
    s.x.forEach(m => { const [n, g] = m.split("*"); MOD[n](L, g ? +g : 1); });
    const has = m => s.x.some(q => q.split("*")[0] === m);
    const qtAt = r => clamp(s.qtc * Math.sqrt(r / 1000), 190, 760);
    const D = s.d || Math.round((has("rbbb") || has("bifas") ? 140 : 90) * kid), QT = Math.max(qtAt(rr), D + (s.k === "sinus" ? 110 : 90)), pr = s.pr || Math.round(clamp((160 - (hr - 70) * .25) * (kid < 1 ? kid + .08 : 1), 92, 200)), pw = Math.min(has("pm") ? 122 : 96 * (kid < 1 ? kid + .05 : 1), pr - 14);
    const o = { catq: !!s.ca }, N = table(L, D, QT, o), P = pTable(L, pr, pw);
    const extra = (mods, d, qt) => { const M = leadsFor(age); mods.forEach(m => MOD[m](M, 1)); return table(M, d, qt, {}); };
    const B = [], A = [], Z = [], X = []; let t = 0, n = 0, end = 0, lastRR = rr;
    // b: {t ms of QRS onset, T table, g gain, f pulse strength}
    const beat = (at, T, g, f) => { B.push({ t: at, T, g: g || 1, f: f == null ? 1 : f }); n++; };
    const wideT = (m, d) => extra([m], d, Math.min(clamp(qtAt(rr) + 40, d + 130, 560), Math.max(d + 120, rr - 20)));
    const gap = s.gap ? s.gap.map(x => x * 1000) : null;   // [start s, length s]: nothing conducts
    let W, W2, step, fib = null, atrial = null;
    let sn = 0; const sinusStep = () => {
      let r = rr * (1 + (s.steady ? 0 : .022 * Math.sin(t / 1000 * 1.35)) + (R() - .5) * .01);
      if (s.seq) r = s.seq[n % s.seq.length] * 1000;
      if (gap && t < gap[0] && t + r > gap[0]) { t = gap[0] + gap[1]; } else t += r;
      sn++; if (s.run && (s.rep ? sn % s.rep === 0 : n === s.run[0])) { W = W || wideT("ventB", 150); const rw = 60000 / s.run[2]; let x = t - r * .35; for (let i = 0; i < s.run[1]; i++) { beat(x, W, 1, .4); x += rw * (1 + (R() - .5) * .04); } t = x + r * .6; }
      A.push(t - pr); beat(t, N, has("alt") ? (n % 2 ? .52 : 1) : 1);
      if (s.pvc && n % s.pvc === s.pvc - 1) { W = W || wideT("ventB", 145); const c = t + r * .56; beat(c, W, 1, .35); if (s.pairs) { beat(c + r * .5, W, 1, .3); t = c + r * .5 + r * .45; } else t += r; }   // full compensatory pause
      if (s.pacb && n % s.pacb === s.pacb - 1) { const c = t + 300; A.push(c); t = c + pr; }   // an early P in the T wave that finds the AV node asleep: no QRS, then a pause
      if (s.pac && n % s.pac === s.pac - 1) { const c = t + r * .66; A.push(c - pr * .9); beat(c, N, 1, .6); t = c + r * .15; }
    };
    const K = {
      sinus() { step = sinusStep; },
      af() { fib = FIB; const lo = Math.max(265, rr * .58), hi = 2 * rr - lo; step = () => { const u = (R() + R()) / 2; let r = lo + (hi - lo) * u; if (gap && t < gap[0] && t + r > gap[0]) { t = gap[0] + gap[1]; } else t += r; if (gap && t >= gap[0] + gap[1]) { A.push(t - pr); } beat(t, N); }; },
      afchb() { fib = FIB; step = () => { t += rr; beat(t, N); }; },
      flutter() { const ar = 60000 / (s.ar || hr * 2), c = Math.round(rr / ar); atrial = { ar }; step = () => { let k = c; if (gap && t < gap[0] && t + c * ar > gap[0]) k = Math.round(gap[1] / ar); t += k * ar; beat(t, N); }; },
      svt() { step = () => { t += rr; beat(t, N); }; },
      // flutter whose block changes from beat to beat: s.pat = flutter waves per beat
      flutv() { const ar = 60000 / (s.ar || 300), pat = s.pat || [2, 4, 3, 2, 4, 4]; atrial = { ar }; step = () => { t += pat[n % pat.length] * ar; beat(t, N); }; },
      // several spots in the atria: the P wave changes its shape, the PR and the RR interval change with it
      mat() { const sh = [[1, 1, 1], [-.9, .5, 1.5], [1.9, 1.6, .4], [.35, -1, -1.2]].map(q => { const M = leadsFor(age); for (const b of BASE) M[b].p *= b === "I" ? q[0] : b === "II" ? q[1] : q[2]; return M; }), PRs = [150, 122, 175, 110], T = sh.map((m, i) => pTable(m, PRs[i], Math.min(pw, 92))); step = () => { t += rr * (.72 + .56 * R()); const i = Math.floor(R() * 4); X.push({ t: t - PRs[i], T: T[i] }); beat(t, N, 1, .8); }; },
      // high-grade block: only every s.of-th P wave gets through, always with the same PR
      hgb() { const of = s.of || 3; step = () => { t += rr; for (let i = 0; i < of; i++) A.push(t - pr + i * rr / of); beat(t, N); }; },
      // P waves alone: the atria beat, the ventricles do not
      pstand() { step = () => { t += rr; A.push(t); }; },
      // two-chamber pacemaker: spike, P wave, spike, broad complex
      ddd() { W = extra(["paced"], 160, clamp(qtAt(rr) + 40, 300, 560)); step = () => { t += rr; Z.push(t - pr - 14); A.push(t - pr); beat(t, W); }; },
      // a pacemaker that does not see the heart's own beats: spikes march through and catch the ventricle now and then
      blind() { W = extra(["paced"], 160, clamp(qtAt(rr) + 40, 300, 560)); const zr = 60000 / (s.pr0 || 60); let z = 700, last = -1e4, lastW = 0, c = 200; step = () => { c += rr; while (z < c) { if (z - last > (lastW ? 430 : 370)) { beat(z + 8, W, 1, .7); last = z + 8; lastW = 1; } else Z.push(z); z += zr; } A.push(c - pr); t = c; if (c - last > (lastW ? 440 : 260)) { beat(c, N); last = c; lastW = 0; } }; },
      junct() { step = () => { t += rr * (1 + (R() - .5) * .01); beat(t, N); }; },
      vt() { W = wideT(s.vm || "vent", s.d || 170); const F = table(leadsFor(age), 90, 260, {}); let a = 200; step = () => { t += rr; const cap = n % 11 === 7; beat(cap ? t - rr * .12 : t, cap ? F : W, 1, .5); while (a < t) { A.push(a); a += 60000 / 82; } }; },
      aivr() { W = wideT("ventB", 140); step = () => { t += rr; beat(t, W, 1, .8); }; },
      bidir() { W = wideT("ventC", 140); W2 = wideT("vent", 140); step = () => { t += rr; beat(t, n % 2 ? W : W2, 1, .4); }; },
      preaf() { const V = [115, 140, 165].map((d, i) => { const M = leadsFor(age); MOD.delta(M); for (const q of BASE) { const l = M[q]; l.x = [[.42, .42, l.x[0][2] * (1.6 + i)], [.6 - i * .03, .3 + i * .05, l.x[1][2] * (.9 + i * .08)]]; l.t = -.25 * Math.sign(l.x[1][2]); } return table(M, d, d + 130, {}); });
        fib = FIB; step = () => { const u = (R() + R()) / 2; t += clamp(rr * (.66 + .74 * u), 205, 480); beat(t, V[Math.floor(R() * 3)], 1, .35); }; },
      chb() { let a = 120; const ar = 60000 / (s.pa || 80); W = s.esc === "w" ? wideT("ventB", s.d || 150) : N; step = () => { t += rr; beat(t, W); while (a < t + rr) { A.push(a); a += ar; } }; },
      avb2() { step = () => { t += rr; A.push(t - pr, t - pr + rr / 2); beat(t, N); }; },
      wenck() { const pp = 60000 / (s.pa || 80), PRs = s.prs || [190, 280, 330]; let c = 120, i = 0; step = () => { A.push(c); if (i < PRs.length) { t = c + PRs[i]; beat(t, N); i++; c += pp; } else { c += pp; i = 0; } }; },
      nocap() { fib = FIB; W = wideT("ventB", 150); let z = 300; const zr = 60000 / (s.pr0 || 70); step = () => { t += rr; beat(t, W); while (z < t + rr) { Z.push(z); z += zr; } }; },
      paced() { W = extra(["paced"].concat(s.add || []), 160, clamp(qtAt(rr) + 40, 300, 560)); step = () => { t += rr; beat(t, W); }; },
      // right and left bundle branch block in turn, both after a P wave
      altbbb() { const q = clamp(qtAt(rr) + 40, 300, 560); W = extra(["rbbb"], 140, q); W2 = extra(["lbbb"], 146, q); step = () => { t += rr; A.push(t - pr); beat(t, n % 4 < 2 ? W : W2); }; },
      sine() { step = () => { t += rr; beat(t, N); }; },
      torsades() { step = () => { t += 1e9; }; }, vf() { step = () => { t += 1e9; }; }, asystole() { step = () => { t += 1e9; }; }
    };
    K[s.k](); t = s.k === "sinus" && s.seq ? 0 : -rr * .35;
    const upTo = ms => { while (t < ms + 1500) step(); if (s.keep) return; const cut = ms - 14000; while (B.length > 3 && B[2].t < cut) B.shift(); while (A.length > 3 && A[2] < cut) A.shift(); while (Z.length > 3 && Z[2] < cut) Z.shift(); };
    const f0 = 5.6 + R(), ph = [R() * 6, R() * 6, R() * 6];
    function volt(lead, ms) {
      upTo(ms); let v = 0;
      for (let i = B.length - 1; i >= 0; i--) { const d = ms - B[i].t; if (d < -PRE) continue; if (d > 1300) break; v += B[i].g * look(B[i].T, lead, d + PRE); }
      for (let i = A.length - 1; i >= 0; i--) { const d = ms - A[i]; if (d < 0) continue; if (d > 400) break; v += look(P, lead, d); }
      for (let i = Z.length - 1; i >= 0; i--) { const d = ms - Z[i]; if (d < 0) continue; if (d < 9) v += SPK[lead]; break; }
      const x = ms / 1000;
      for (let i = X.length - 1; i >= 0; i--) { const d = ms - X[i].t; if (d < 0) continue; if (d > 400) break; v += look(X[i].T, lead, d); }
      if (s.tremor) { const w = 2 * Math.PI * 5.1 * x + .9 * Math.sin(x * 1.3), q = { I: 1, II: 1, III: 0, aVR: -1, aVL: .5, aVF: .5 }[lead]; v += s.tremor * (q == null ? .12 : q) * (Math.sin(w) + .35 * Math.sin(2 * w + .8)) * (.65 + .35 * Math.sin(x * 2.1) + .2 * Math.sin(x * .7 + 1)); }
      if (fib && !(gap && ms > gap[0])) { const p = lead.charCodeAt(lead.length - 1); v += fib[lead] * (Math.sin(x * 2 * Math.PI * f0 + ph[0] + p + 1.2 * Math.sin(x * 1.7)) * .6 + Math.sin(x * 2 * Math.PI * (f0 + 1.9) + ph[1] + p * .7) * .4 + Math.sin(x * 2 * Math.PI * 3.3 + ph[2]) * .3) * (.8 + .3 * Math.sin(x * .9)); }
      if (atrial) { const u = ((ms % atrial.ar) + atrial.ar) % atrial.ar / atrial.ar; const saw = u < .68 ? u / .68 : 1 - (u - .68) / .32; v += FLUT[lead] * (lead === "V1" || lead === "V4R" ? bump(u - .5, .3) * 1.1 : saw - .5); }
      if (s.k === "torsades") { const e = LEADS.includes(lead) && DERIVE[lead] ? null : 1; const g = q => TWIST[q] * twist(x, PHASE[q]); v = e ? g(lead) : DERIVE[lead][0] * g("I") + DERIVE[lead][1] * g("II"); }
      if (s.k === "vf") { const g = q => CHAOS[q] * vf(x, PHASE[q]); v = (DERIVE[lead] ? DERIVE[lead][0] * g("I") + DERIVE[lead][1] * g("II") : g(lead)) * (s.amp || 1); }
      return v;
    }
    // torsades: broad complexes at 220 a minute whose size and direction wind around the baseline every few seconds
    const twist = (x, p) => { const w = 2 * Math.PI * 3.7 * x + .8 * Math.sin(x * 1.1), c = Math.sin(w) + .22 * Math.sin(2 * w + .6); return c * Math.tanh(2 * Math.sin(x * 1.05 + p)) / .964 * (.72 + .28 * Math.abs(Math.sin(x * 1.05 + p))) * .8; };
    const vf = (x, p) => (.75 + .35 * Math.sin(x * 1.3 + p) + .2 * Math.sin(x * 3.1)) * (Math.sin(2 * Math.PI * 4.7 * x + 1.9 * Math.sin(x * 2.3) + p) * .6 + Math.sin(2 * Math.PI * 6.3 * x + 1.4 * Math.sin(x * 3.7 + p) + 2 * p) * .4 + Math.sin(2 * Math.PI * 3.1 * x + p * 3) * .3);
    // the pulse seen by the finger probe: arrives about 200 ms after the QRS, weaker after a short filling time
    function pleth(ms, rp) {
      if (s.nopulse || s.k === "vf" || s.k === "asystole" || s.k === "pstand") return 0;
      if (s.k === "torsades") return .16 * (1 + Math.sin(ms / 1000 * 2 * Math.PI * 1.9)) * .5;
      const m = ms - 200; upTo(ms); let i = B.length - 1; while (i > 0 && B[i].t > m) i--;
      const b = B[i]; if (!b || b.t > m) return 0; const pv = i ? b.t - B[i - 1].t : lastRR, nx = B[i + 1] ? B[i + 1].t - b.t : rr, w = Math.min(nx, 950), u = (m - b.t) / w; if (u >= 1) return 0;
      const amp = b.f * clamp(.35 + pv / 1100, .4, 1) * (b.g < .7 ? .8 : 1) * (s.para ? 1 - .5 * rp : 1) * (s.weak ? .4 : 1);
      const up = u < .16 ? smooth(u, 0, .16) : 1 - smooth(u, .16, .95), notch = .13 * bump(u - .5, .13);
      return amp * clamp(up * .95 + notch, 0, 1);
    }
    const chaos = /^(vf|asystole|torsades)$/.test(s.k);
    const rate = ms => { if (chaos || s.k === "pstand") return 0; upTo(ms); const w = B.filter(b => b.t <= ms && b.t > ms - 8000); return w.length > 2 ? Math.round(60000 * (w.length - 1) / (w[w.length - 1].t - w[0].t)) : Math.round(hr); };
    const beatsIn = (a, b) => { upTo(b); return B.filter(q => q.t >= a && q.t < b).map(q => ({ t: q.t, D: q.T.D, QT: q.T.QT })); };
    let mx = .6, mn = -.4; const range = lead => { mx = .5; mn = -.35; for (let m = 0; m < 5000; m += 8) { const v = volt(lead, m); if (v > mx) mx = v; if (v < mn) mn = v; } return [mn, mx]; };
    return { volt, pleth, rate, range, beatsIn, spec: s, D, QT, pr, hr, chaos, atria: () => X.length ? X.map(q => q.t) : A.slice(), spikes: () => Z.slice() };
  }

  /* ---------- the 12-lead sheet: 25 mm/s, 10 mm/mV ---------- */
  function sheet(sp, hr, age, narrow) {
    const M = model(sp, hr, age, 21), mm = 4, cv = document.createElement("canvas"), strip = sp.strip, secs = 10, colS = 2.5;
    const cols = strip ? 1 : narrow ? 2 : 4, rows = strip ? 1 : narrow ? 6 : 3, mmW = (strip ? (narrow ? 5 : secs) * 25 : cols * colS * 25) + 12;
    const spans = LEADS.map(l => { const r = M.range(l); return [r[0], r[1]]; }), big = Math.max(...spans.map(r => r[1] - r[0])), gain = big > 3.3 ? 5 : 10;
    const linesOf = strip ? (narrow ? Math.ceil(secs / 5) : 1) : 0, rowH = clamp(big * gain + 9, 25, 36), mmH = strip ? linesOf * rowH + 6 : rows * rowH + (narrow ? 2 : 1) * 24 + 4;
    cv.width = mmW * mm * 1.5; cv.height = mmH * mm * 1.5; const g = cv.getContext("2d"); g.scale(1.5, 1.5);
    g.fillStyle = "#fffaf7"; g.fillRect(0, 0, mmW * mm, mmH * mm);
    for (let i = 0; i <= mmW; i++) { g.strokeStyle = i % 5 ? "#f8dcd6" : "#eeb1a6"; g.lineWidth = i % 5 ? .5 : .9; g.beginPath(); g.moveTo(i * mm, 0); g.lineTo(i * mm, mmH * mm); g.stroke(); }
    for (let i = 0; i <= mmH; i++) { g.strokeStyle = i % 5 ? "#f8dcd6" : "#eeb1a6"; g.lineWidth = i % 5 ? .5 : .9; g.beginPath(); g.moveTo(0, i * mm); g.lineTo(mmW * mm, i * mm); g.stroke(); }
    g.strokeStyle = "#1b1b20"; g.fillStyle = "#1b1b20"; g.lineJoin = "round"; g.font = "600 13px system-ui,sans-serif";
    const cal = y => { g.lineWidth = 1.2; g.beginPath(); g.moveTo(1 * mm, y); g.lineTo(2 * mm, y); g.lineTo(2 * mm, y - gain * mm); g.lineTo(7 * mm, y - gain * mm); g.lineTo(7 * mm, y); g.lineTo(9 * mm, y); g.stroke(); };
    const trace = (lead, x0, y, t0, dur) => { g.lineWidth = 1.35; g.beginPath(); for (let px = 0; px <= dur * 25 * mm; px += .5) { const yy = y - M.volt(lead, t0 + px / (25 * mm) * 1000) * gain * mm; px ? g.lineTo(x0 + px, yy) : g.moveTo(x0, yy); } g.stroke(); };
    const T0 = strip ? 0 : 2200;
    if (strip) for (let r = 0; r < linesOf; r++) { const y = (4 + rowH * (r + .62)) * mm; cal(y); trace(strip, 10 * mm, y, T0 + r * 5000, narrow ? 5 : secs); g.fillText(strip, 11 * mm, (5 + rowH * r + 1) * mm); }
    else {
      const G = narrow ? LEADS.map((l, i) => [l, i < 6 ? 0 : 1, i % 6]) : LEADS.map((l, i) => [l, Math.floor(i / 3), i % 3]);
      for (let r = 0; r < rows; r++) cal((3 + rowH * (r + .58)) * mm);
      G.forEach(([l, c, r]) => { const x = (10 + c * colS * 25) * mm, y = (3 + rowH * (r + .58)) * mm; trace(l, x, y, T0 + c * colS * 1000, colS); g.fillText(l, x + 5, (3 + rowH * r + 2.5) * mm); if (c) { g.lineWidth = .9; g.beginPath(); g.moveTo(x, y - 9 * mm); g.lineTo(x, y - 6 * mm); g.stroke(); } });
      for (let r = 0; r < (narrow ? 2 : 1); r++) { const y = (rows * rowH + 24 * r + 17) * mm; cal(y); trace("II", 10 * mm, y, T0 + r * 5000, narrow ? 5 : 10); g.fillText("II", 10 * mm + 5, (rows * rowH + 24 * r + 5) * mm); }
    }
    return { url: cv.toDataURL("image/png"), gain, w: cv.width, h: cv.height };
  }

  /* ---------- the monitor on the wall ---------- */
  const COL = { ecg: "#5fe08f", v: "#5fe08f", pl: "#58d2ea", rr: "#efd268" };
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  function monitor(el, o) {
    const cv = el.querySelector("canvas"), g = cv.getContext("2d"), hrEl = el.querySelector("[data-hr]"), lb = el.querySelector("[data-lead]"), fz = el.querySelector("[data-freeze]");
    let M, st = o, raf = 0, W = 0, H = 0, rows = [], clock = 12000, last = 0, frozen = false, vis = true, vl = o.v2 || "V5", dead = false, lastHr = 0;
    const ratio = () => Math.min(2, window.devicePixelRatio || 1), PXS = 100, PXMV = 40;
    const respAt = ms => { if (!st.rr) return 0; const u = (ms / (60000 / st.rr)) % 1; const q = u < .4 ? Math.sin(u / .4 * Math.PI / 2) : Math.cos((u - .4) / .6 * Math.PI / 2); return q * q; };
    function layout() {
      const full = el.classList.contains("full"), wide = el.clientWidth > 640; W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return false;
      cv.width = W * ratio(); cv.height = H * ratio(); g.setTransform(ratio(), 0, 0, ratio(), 0, 0);
      const list = [["II", 1.25, "ecg"]]; if ((wide || full) && !st.one) list.push([vl, 1.25, "v"]); if (st.sp) list.push(["pl", .85, "pl"]); if (st.rr && (wide || full)) list.push(["rr", .65, "rr"]);
      const sum = list.reduce((a, r) => a + r[1], 0); let y = 0; rows = list.map(r => { const h = H * r[1] / sum, q = { k: r[0], c: COL[r[2]], y, h }; y += h; if (r[2] === "ecg" || r[2] === "v") { const [a, b] = M.range(q.k); q.g = Math.min(PXMV, (h - 14) / (b - a)); q.z = y - 7 + a * q.g; } else q.z = y - 6; return q; });
      if (lb) { const r = rows[1]; lb.hidden = !(wide || full); lb.style.top = r ? r.y + "px" : "0"; lb.textContent = vl; }
      return true;
    }
    const yOf = (r, ms) => r.k === "pl" ? r.z - M.pleth(ms, respAt(ms)) * (r.h - 14) : r.k === "rr" ? r.z - respAt(ms) * (r.h - 14) : clamp(r.z - M.volt(r.k, ms) * r.g, r.y + 1, r.y + r.h - 1);
    // sweep like a real monitor: the new trace writes over the old one behind a moving gap
    function seg(a, b) {
      const span = W / PXS * 1000; let from = a;
      while (from < b) {
        const off = from % span, to = Math.min(b, from + span - off), x0 = off / 1000 * PXS, x1 = x0 + (to - from) / 1000 * PXS;
        g.clearRect(x0 - .5, 0, x1 - x0 + 16, H); if (x1 + 16 > W) g.clearRect(0, 0, x1 + 16 - W, H);
        g.lineWidth = 1.7; g.lineJoin = "round"; g.lineCap = "round";
        for (const r of rows) { g.strokeStyle = r.c; g.beginPath(); const s0 = Math.max(from - 12, from - off); let first = 1; for (let m = s0; m <= to + .01; m += 5) { const x = (m - (from - off)) / 1000 * PXS, y = yOf(r, m); first ? g.moveTo(x, y) : g.lineTo(x, y); first = 0; } g.lineTo(x1, yOf(r, to)); g.stroke(); }
        from = to + .001;
      }
    }
    function num() { const h = M.rate(clock), t = dead || M.spec.k === "asystole" ? "0" : M.spec.k === "vf" || M.spec.k === "torsades" ? "– –" : String(h); if (hrEl && t !== lastHr) { hrEl.textContent = t; lastHr = t; } }
    function paint() { if (!layout()) return; g.clearRect(0, 0, W, H); const span = W / PXS * 1000; const a = Math.max(0, clock - span + 180); seg(a, clock); num(); }
    let nextNum = 0;
    function frame(now) {
      raf = 0; if (!cv.isConnected) { off(); return; } if (frozen || !vis || document.hidden) return;
      const d = Math.min(80, now - last); last = now; const a = clock; clock += d; if (W) seg(a, clock); if (clock > nextNum) { num(); nextNum = clock + 1000; }
      raf = requestAnimationFrame(frame);
    }
    const go = () => { if (!raf && !frozen && vis && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; go(); }), ro = new ResizeObserver(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) paint(); }), onVis = () => go();
    function off() { io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); if (raf) cancelAnimationFrame(raf); raf = 0; }
    function set(n) { st = n; dead = !!n.dead; M = model(dead ? { k: "asystole" } : n.spec, n.hr, n.age, n.seed); if (n.v2 && !el.dataset.pick) vl = n.v2; lastHr = ""; clock = 12000; nextNum = 0; paint(); }
    if (fz) fz.onclick = () => { frozen = !frozen; fz.setAttribute("aria-pressed", frozen); fz.textContent = frozen ? "Run" : "Freeze"; go(); };
    if (lb) lb.onclick = () => { const q = LEADS.filter(l => l !== "II"); vl = q[(q.indexOf(vl) + 1) % q.length]; el.dataset.pick = 1; paint(); };
    const mx = el.querySelector("[data-more]"); if (mx) mx.onclick = () => { const f = el.classList.toggle("full"); mx.setAttribute("aria-expanded", f); mx.textContent = f ? "Fewer traces" : "All traces"; paint(); };
    if (RM()) { frozen = true; if (fz) { fz.setAttribute("aria-pressed", true); fz.textContent = "Run"; } }
    set(o); io.observe(cv); ro.observe(cv); document.addEventListener("visibilitychange", onVis); go();
    return { set, off, get clock() { return clock; }, get model() { return M; } };
  }
  window.CDG_MON = { model, sheet, monitor, LEADS };
})();
