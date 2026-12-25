/* Which heartbeat belongs to which Clinical Quest case (25 Dec 2026). Each entry follows the ECG result written in that case.
   m: what the bedside monitor shows; at: from this step on it changes (after a treatment, or when the case says so);
   it: the ECG item, by step, when it differs from the monitor ({strip:"II"} = one long lead); v: the second lead shown.
   Cases not listed run a normal sinus rhythm at the case's own pulse. A case whose ECG text is not "normal" must be listed: _work/game/tools/ecg-audit.js checks this. */
(function () {
  const S = (x, o) => Object.assign({ k: "sinus", x: x ? x.split(" ") : [] }, o), K = (k, o, x) => Object.assign({ k, x: x ? x.split(" ") : [] }, o);
  const AF = K("af"), LVH = { m: S("lvh"), v: "V5" }, LQT = q => ({ m: S("", { qtc: q }), v: "V5" });
  const C = {
    "stemi-inferior": { m: S("inf rv"), v: "aVF", at: { 12: K("aivr", { hr: 70 }), 13: S("inf*.4"), 14: K("chb", { pa: 84 }, "inf*.35"), 15: S("qold") } },
    "clear-lungs-low-pressure-64m": { m: S("inf rv"), v: "aVF" },
    "hornet-then-the-chest-49m": { m: S("inf"), v: "aVF", at: { 5: S("") } },
    "always-at-five-in-the-morning-46f": { it: { 2: [{ s: S("") }, { m: "24–48", s: S("inf*1.5", { strip: "III", seq: [1, 1, 1, 2.6, 1, 1, 1] }) }] } },
    "stemi-grandmother-vomiting-half-dose": { m: S("ant"), v: "V3", at: { 7: S("ant*.4") } },
    "the-heart-is-back-52m": { m: S("ant"), v: "V3", at: { 6: S("ant*.3") } },
    "the-day-after-the-cremation-66f": { m: S("tako"), v: "V3" },
    "unstable-angina-58m-sildenafil-nitrate-verapamil": { m: S("stdep"), v: "V5", at: { 6: S("") } },
    "ed-52-diabetic-atenolol-gtn-chestpain": { it: { 2: [{ s: S("qold") }] } }, "periop-colectomy-rcri3-day1": { m: S("qold"), v: "aVF" }, "three-months-after-the-tablet-62m": { m: S("qold"), v: "aVF" },
    "myocarditis-after-flu": { m: S("diffuse"), v: "V5" }, "since-the-second-pressure-tablet-54m": { m: S("peri"), v: "V5" },
    "the-thigh-that-keeps-growing-81f": { m: AF }, "three-tablets-and-a-father-dead-at-forty-24m": { m: S("hypok"), v: "V3", at: { 6: S("") } }, "the-strip-says-no-protein-68m": { m: S("", { qtc: 335 }), v: "V3" },
    "fifteen-point-six-51m": { m: S("", { qtc: 330 }), v: "V3", at: { 5: S(""), 6: S("", { qtc: 520 }), 7: S("") } }, "too-old-for-a-telescoped-gut-8m": { m: S(""), v: "V3", at: { 6: S("k1"), 7: S("") } },
    "the-heart-is-fine-they-said-71f": { m: AF }, "the-perfect-blood-gas-23f": { m: S("hypok"), v: "V3", at: { 6: S("") } }, "stop-all-blood-thinners-58m": { m: S(""), v: "V3", at: { 4: S("ant"), 5: S("ant*.4"), 6: S("") } },
    "four-scars-and-no-knot-36f": { m: S("hypok"), v: "V3", at: { 6: S("") } },
    "the-baby-who-tasted-of-salt-3w": { m: S("k1", { d: 105 }), v: "V3", at: { 4: S("k1*.4"), 5: S("") } },
    // atrial fibrillation
    "thyroid-storm-postpartum": { m: AF, at: { 11: S("low") } }, "caa-lobar-bleed-aspirin-tingling": { m: AF }, "stroke-af": { m: AF }, "three-on-blood-thinners-one-list-69m": { m: AF }, "dental-valve-warfarin-stent": { m: AF }, "hf-third-admission-diclofenac": { m: AF },
    "rhd-ms-af-apixaban-26w-pregnant": { m: AF }, "epistaxis-warfarin-posterior-foley-asleep-hypoxia": { m: AF }, "cold-white-leg-69f": { m: AF }, "sma-embolus-af": { m: AF }, "after-the-tooth-34f": { m: AF }, "day-six-heart-races-66m": { m: AF },
    "stone-pain-without-a-stone-66m": { m: AF }, "rhd-ms-pregnant-gelephu": { m: AF }, "thinner-with-his-heart-tablet-68m": { m: AF }, "liver-values-of-seven-thousand-56f": { m: AF }, "the-tablet-for-a-number-79f": { m: AF },
    "the-lump-that-steals-the-beat-72f": { m: AF }, "a-liver-that-beats-61f": { m: AF }, "warfarin-metronidazole-inr": { m: AF }, "crao-cherry-red-morning": { m: AF }, "af-mitral": { m: AF }, "headache-valve-tablets-61f": { m: AF }, "dic-sepsis-warfarin-ooze": { m: AF },
    "hypothermia-laya-herder": { m: K("af", { qtc: 500 }, "osborn"), v: "V4" },
    "digoxin-elderly": { m: K("afchb", { qtc: 360 }), v: "V1" },
    // fast rhythms
    "wpw-irregular-wide-fast": { m: K("preaf"), v: "V1", at: { 5: S("delta", { hr: 80, d: 130, pr: 95 }) }, it: { 0: [{ s: S("delta", { hr: 76, d: 130, pr: 95 }) }] } },
    "af-wpw-irregular-broad-verapamil-ready": { m: K("preaf"), v: "V1", at: { 6: S("delta", { hr: 84, d: 130, pr: 95 }) }, it: { 2: [{ l: "Now", s: K("preaf") }, { l: "Old ECG", s: S("delta", { hr: 76, d: 130, pr: 95 }) }] } },
    "neck-pounding-teacher-29f": { m: K("svt"), v: "V1", at: { 7: S("", { hr: 82 }) } }, "panic-29-er-fourth-visit-wpw-svt-hidden": { m: K("svt"), v: "V1", at: { 5: S("", { hr: 84 }) } }, "svt-bumthang-teacher": { m: K("svt"), v: "V1" },
    "asd-haa-flutter-climbing": { m: K("flutter", {}, "rbbb"), v: "V1" },
    "always-exactly-one-hundred-fifty-58m": { m: K("flutter"), v: "III", at: { 7: S("", { hr: 72 }) }, it: { 2: [{ s: K("flutter") }, { m: "Vagal", s: K("flutter", { strip: "II", gap: [3, 4] }) }] } },
    "wide-fast-and-smiling-61m": { m: K("vt"), v: "V1", at: { 7: S("", { hr: 78 }) } },
    "aconite-herbal-soup-refractory-vt-cpr-long": { m: K("bidir"), v: "V1", at: { 5: K("vf"), 6: S("", { hr: 80 }) } }, "aconite-root-herder": { m: S("", { pvc: 4 }), v: "V1", at: { 6: K("vf") } },
    "long-qt-swimming-faint": { m: K("torsades"), v: "V2", at: { 4: S("", { hr: 62, qtc: 540 }) }, it: { 2: [{ s: S("", { hr: 62, qtc: 540 }) }] } },
    "syncope-swimming-19f-long-qt-sister-drowned": { m: S("", { qtc: 520 }), v: "V5", at: { 5: K("torsades"), 6: S("", { qtc: 520 }) } },
    "the-harmless-injection-34f": { m: S("", { qtc: 540 }), v: "V3", at: { 4: K("torsades"), 5: S("", { hr: 48, qtc: 540 }) }, it: { 2: [{ s: S("", { qtc: 540 }) }, { m: "Monitor strip", s: K("torsades", { strip: "II" }) }] } },
    "arrest-vf-opd": { m: K("vf"), at: { 8: S("", { hr: 104 }) } }, "the-ball-hit-him-in-the-chest-13m": { m: K("vf"), at: { 6: S("", { hr: 82 }) }, it: { 2: [{ s: S("", { hr: 82 }) }] } },
    "thirty-two-weeks-corridor-30f": { m: S("", { hr: 70, nopulse: 1 }), it: { 2: [{ m: "Rhythm on", s: S("", { hr: 70, strip: "II" }) }] } },
    // the 25 Dec heart round: left bundle, back wall, front artery, wires, extra beats
    "the-ecg-says-cannot-be-read-67f": { m: S("lbbbmi", { d: 150 }), v: "V5", at: { 6: S("lbbb", { d: 150 }) }, it: { 2: [{ l: "Now", s: S("lbbbmi", { d: 150 }) }, { l: "Two years ago", s: S("lbbb", { d: 150, hr: 72 }) }] } },
    "the-stairs-without-a-warning-74m": { m: S("bifas", { d: 150, pr: 215 }), v: "V1", at: { 5: K("chb", { pa: 78, hr: 30, esc: "w" }), 6: K("paced", { hr: 70 }) } },
    "only-a-little-depression-55m": { m: S("post"), v: "V2" },
    "the-pain-is-gone-now-49m": { m: S("well"), v: "V3", at: { 5: S("dewint", { hr: 96 }), 7: S("well*1", { hr: 72 }) } },
    "a-spike-and-nothing-behind-it-71f": { m: K("nocap", { hr: 32 }), v: "V1", at: { 5: K("paced", { hr: 70 }) } },
    "a-quarter-of-all-beats-38f": { m: S("", { pvc: 4 }), v: "V1", at: { 7: S("", { hr: 72 }) } },
    "eighty-four-pauses-in-one-night-72m": { m: S("", { pacb: 4 }), v: "V1", at: { 7: S("", { hr: 70 }) } },
    "forty-four-a-minute-22m": { m: S("athl", { pr: 220 }), v: "V4", it: { 2: [{ s: S("athl", { pr: 220 }) }, { m: "24-hour", s: K("wenck", { pa: 48, hr: 36, strip: "II" }) }] } },
    "one-spray-and-he-went-down-36m": { m: S("hcm"), v: "V4", at: { 5: S("hcm", { hr: 88 }) } },
    "the-big-quiet-heart-52f": { m: S("low"), v: "V3", at: { 6: S("alt", { hr: 112 }), 7: S("", { hr: 70 }) } },
    // slow rhythms and block
    "pulse-thirty-four-71m": { m: K("chb", { pa: 80, esc: "w" }), v: "V1", at: { 6: K("paced", { hr: 70 }) } },
    "too-young-for-a-pacemaker-39f": { m: K("chb", { pa: 84, esc: "w" }), v: "V1", at: { 4: K("paced", { hr: 70 }) } },
    "endocarditis-39m-tb-tablets-pr-long-root-abscess": { m: K("chb", { pa: 92 }), v: "V1", at: { 7: K("chb", { pa: 96, hr: 28, esc: "w" }) } },
    "diphtheria-membrane": { at: { 9: K("chb", { pa: 104 }) } }, "diphtheria-9y-membrane-swab-wait-heart-block-week2": { at: { 6: K("chb", { pa: 110, hr: 44 }) }, it: { 2: [{ s: S("") }] } },
    "hod-diphtheria-village-dat-vpdp-contacts": { it: { 2: [{ s: S("", { hr: 130, pr: 190, qtc: 380 }) }] } },
    "the-drug-that-freed-the-brake-64m": { m: K("avb2", {}, "rbbb"), v: "V1" },
    "madhoney-inferior-mi-lookalike-pulse-34": { m: K("junct"), v: "V1", at: { 5: K("junct", { hr: 38 }), 6: S("", { hr: 62 }) } },
    "fast-then-nothing-76f": { m: S("", { seq: [1.1, 1.15, 1.1, 3.1] }), v: "V1", at: { 6: K("paced", { hr: 70 }) }, it: { 2: [{ s: S("", { seq: [1.1, 1.15, 1.1, 3.1] }) }, { m: "24-hour", s: K("af", { hr: 148, strip: "II", gap: [3, 5.6] }) }] } },
    "when-he-does-up-his-collar-81m": { it: { 2: [{ s: S("") }, { m: "Neck pressure", s: S("", { strip: "II", gap: [3, 5.2] }) }] } },
    "a-corner-shines-through-the-skin-72m": { m: K("paced"), v: "V1" },
    "dm1-grip-cataract-anaesthetic": { m: S("", { hr: 54, pr: 230, d: 110 }) }, "rhdchild-9y-one-knee-aspirin-missed-injection-chorea": { m: S("", { pr: 220, qtc: 380 }) }, "lyme-student-europe-ring-facial-palsy": { m: S("", { pr: 180 }) },
    "arrest-toddler-channel": { m: S("", { weak: 1 }), at: { 6: S("", { hr: 124 }) } }, "the-nose-drops-on-the-shelf-2f": { at: { 6: S("", { hr: 48 }) } },
    // potassium, calcium, magnesium
    "rhabdo-found-down": { m: S("k1"), v: "V3" }, "aki-hyperkalaemia-child": { m: S("k1"), v: "V3" }, "dialysis-urgent-egfr7": { m: S("k1"), v: "V3" }, "vomiting-second-week-boy": { m: S("k1"), v: "V3" }, "both-kidneys-at-the-same-time-57m": { m: S("k1"), v: "V3" },
    "melting-jaw-lump-9m": { m: S("k1", { d: 105 }), v: "V3" }, "weedkiller-half-a-bottle-46m": { m: S("k1", { qtc: 512 }), v: "V3" },
    "ge-tshechu-60-metformin-enalapril-k-6-2": { m: S("k1", { d: 130 }), v: "V3", at: { 4: S("k1") } }, "aki-potassium": { m: S("k2", { d: 125, pr: 200 }), v: "V3", at: { 3: S("k1") } }, "hyperk-ckd-gelephu": { m: S("k1", { d: 140 }), v: "V3", at: { 5: S("k1") } },
    "hyperkalaemia-58m-spironolactone-cotrimoxazole-sine-wave": { m: K("sine", { d: 200, qtc: 470 }, "sine"), v: "V3", at: { 5: S("k1", { hr: 60 }) } },
    "rta-distal-paralysis-sjogren": { m: S("hypok"), v: "V3" }, "dka-k-3-1-insulin-ready-belly-pain": { m: S("hypok"), v: "V3" }, "tpp-woke-after-feast": { m: S("hypok"), v: "V3" }, "dont-run-after-him-14m": { m: S("hypok", { pvc: 6 }), v: "V3" },
    "the-secret-behind-the-potassium-20f": { m: S("hypok", { pvc: 7, pairs: 1, qtc: 480 }), v: "V3", at: { 7: S("", { hr: 80 }) } }, "first-good-meal-33m": { m: S("", { pvc: 6, qtc: 500 }), v: "V3" }, "hypomag-ara-pema": { m: S("", { pvc: 6, qtc: 510 }), v: "V3", at: { 5: S("", { hr: 84 }) } },
    "fingers-cramp-after-goitre-surgery-44f": { m: S("", { qtc: 508, ca: 1 }), v: "V5" }, "hypocalcaemia-day2-thyroidectomy": { m: S("", { qtc: 500, ca: 1 }), v: "V5" }, "short-fourth-finger-11f": { m: S("", { qtc: 498, ca: 1 }), v: "V5" },
    "stones-bones-and-thirst-67f": LQT(330), "hypercalcaemia-lungca": LQT(330), "good-for-the-bones-62f": LQT(330),
    // drugs
    "sleeping-tablets-for-pain-31f": { m: S("tca", { d: 128, qtc: 510 }), v: "aVR" }, "lupus-tablets-and-a-toddler-26f": { m: S("wideqrs hypok", { d: 138, qtc: 560 }), v: "V3" },
    "all-the-new-ones-are-harmless-24f": { m: S("", { d: 88, qtc: 440 }), v: "V5", at: { 5: S("wideqrs", { d: 118, qtc: 505 }) }, it: { 2: [{ l: "First", s: S("", { d: 88, qtc: 440 }) }, { l: "After 11 hours", s: S("wideqrs", { d: 118, qtc: 505 }) }] } },
    "cough-syrup-and-ghosts-4f": { m: S("", { d: 92, qtc: 455 }) }, "she-is-only-asleep-31f": { m: S("", { d: 88, qtc: 430 }) }, "three-harmless-tablets-81f": { m: S("", { d: 96, qtc: 455 }) },
    "vomiting-since-the-new-antibiotic-67m": { m: S("", { pac: 3, pvc: 7 }), v: "V1" }, "electrical-lineman": { m: S("", { pvc: 7 }) }, "he-feels-perfectly-well-52m": { m: S("", { pvc: 14 }) },
    "delirium-79m-quiet-hip-tramadol-retention-haloperidol-parkinson": LQT(490), "blue-lips-toilet-24m": LQT(505), "five-men-to-hold-him-38m": LQT(512), "anorexia-runner-16": LQT(470), "she-cannot-sit-still-28f": LQT(438), "since-the-momo-9f": LQT(440), "ponv-woman-nonsmoker-history-apfel4": LQT(420), "yeast-in-one-bottle-61m": LQT(440),
    // thick, strained or muffled hearts
    "the-soldier-and-the-second-cuff-34m": LVH, "the-third-bag-of-blood-68m": LVH,
    "dissection-tear": LVH, "aortic-stenosis-firewood-faint": LVH, "htr-driver-headache-disc-swelling": LVH, "htn-shopkeeper-200-120-nifedipine": LVH, "hipfx-occult-normal-xray-aortic-stenosis-fall": LVH, "aortic-stenosis-71m-syncope-gtn-collapse-dental": LVH, "sitting-up-all-night-63f": LVH, "blurred-letters-shop-45m": LVH,
    "fainted-on-the-temple-steps-77m": LVH, "three-tablets-still-high-42m": LVH, "four-tablets-still-one-seventy-52m": LVH, "the-goldsmith-with-the-beating-neck-38m": LVH, "the-strongest-man-in-town-27m": LVH, "hf-oedema": LVH, "dizzy-under-the-ceiling-67m": LVH,
    "hcm-football-faint": { m: S("hcm"), v: "V4" },
    "the-runner-with-the-odd-wave-24m": { m: S("arvc"), v: "V1", it: { 2: [{ s: S("arvc") }, { m: "ECG for 24", s: S("arvc", { hr: 62, strip: "II", run: [4, 9, 190] }) }] } },
    "he-only-went-to-sleep-22m": { m: S("brugada", { qtc: 405 }), v: "V2" },
    "pe-massive-36f-plaster-pill-shock-lysis": { m: S("rstrain"), v: "V1" }, "the-line-came-out-sitting-50m": { m: S("rstrain"), v: "V1" },
    "blue-herder-four-thousand-51m": { m: S("rvh"), v: "V1" }, "the-oxygen-made-her-sleep-52f": { m: S("rvh"), v: "V1" }, "copd-co2": { m: S("rax"), v: "V1" },
    "pulse-that-fades-36m": { m: S("alt", { para: 1 }), v: "V4" }, "tb-pericarditis-samtse": { m: S("low", { para: 1 }), v: "V4" }, "aa-amyloid-bronchiectasis-nephrotic": { m: S("low"), v: "V4" }, "thick-heart-small-waves-63m": { m: S("low"), v: "V4" }, "cold-slow-grandmother-78f": { m: S("low"), v: "V4" },
    "sixth-month-pink-froth-22f": { m: S("pm"), v: "V1" }, "ms-pregnant-28wk": { m: S("pm"), v: "V1" }
  };
  // ECG items that are not a tracing, or whose tracing the case does not describe
  const NONE = /not needed|not carried out|in planning|ecg soon|median \d+ min|tolerated 5 METs/i, NOFIG = { "a-new-sound-on-day-four-70f": 1, "hod-acs-pathway-door-ecg-10-v4r-atorva-8tabs": 1, "asthma-and-a-falling-foot-44f": 1 };
  const plain = h => String(h || "").replace(/<[^>]+>/g, "");
  const specAt = (id, i) => { const e = C[id]; let s = e && e.m; if (e && e.at) for (const k in e.at) if (i >= +k) s = e.at[k]; return s || S(""); };
  // the tracings under one test result: [{l: label, s: spec}]
  function figs(c, i, j) {
    const e = C[c.id], x = c.stages[i].items[j], t = plain(x.t), a = plain(x.a);
    if (NOFIG[c.id]) return [];
    if (e && e.it && e.it[i]) { const named = e.it[i].filter(f => f.m && t.startsWith(f.m)); if (named.length) return named; if (e.it[i].some(f => !f.m) && /\bECG\b/i.test(t)) return e.it[i].filter(f => !f.m); }
    if (NONE.test(a) || c.stages[i].type !== "tests") return [];
    if (/^Right-sided lead V4R/.test(t)) return [{ s: Object.assign({}, specAt(c.id, i), { strip: "V4R" }) }];
    if (!/\bECG\b|electrocardio/i.test(t) || /24|Holter|exercise test|sugar, so/i.test(t) && !/ECG, 24/.test(t)) return [];
    return [{ s: specAt(c.id, i) }];
  }
  // numbers the case text gives for a later step
  const VIT = { "the-baby-who-tasted-of-salt-3w": { 5: { BP: "72/42", Pulse: "146" }, 7: { BP: "78/46", Pulse: "138", RR: "38", Temp: "36.8 °C" } }, "paler-than-the-pillow-3m": { 6: { Pulse: "128", RR: "34", BP: "86/50" } }, "a-hundred-and-eighteen-on-the-sofa-28f": { 6: { Pulse: "106" }, 7: { Pulse: "104" }, 8: { Pulse: "84" } }, "the-boy-who-whispers-3m": { 4: { SpO2: "90%", RR: "48", Pulse: "156" }, 5: { SpO2: "98%", RR: "26", Pulse: "112" } }, "something-moves-on-the-screen-27f": { 6: { Temp: "36.8 °C", Pulse: "88", RR: "16" } }, "four-scars-and-no-knot-36f": { 6: { Pulse: "84" } }, "the-minute-before-the-tube-45m": { 4: { BP: "104/60", SpO2: "94%", Pulse: "126" }, 7: { BP: "116/68", SpO2: "95%", Pulse: "108", RR: "26" } }, "the-perfect-blood-gas-23f": { 6: { BP: "112/70", Pulse: "92" } }, "stop-all-blood-thinners-58m": { 4: { BP: "96/62", Pulse: "104", SpO2: "94%" }, 5: { BP: "118/74", Pulse: "78", SpO2: "97%" } }, "the-heart-is-fine-they-said-71f": { 7: { BP: "126/74", Pulse: "72", SpO2: "96%" } }, "the-whistle-with-every-cold-3f": { 4: { SpO2: "96%", RR: "32" } }, "fifteen-point-six-51m": { 5: { BP: "124/76", Pulse: "80" } }, "the-sore-throat-that-never-ended-13f": { 7: { BP: "104/64" } }, "three-tablets-and-a-father-dead-at-forty-24m": { 6: { BP: "132/82" } }, "the-thigh-that-keeps-growing-81f": { 4: { BP: "112/66", Pulse: "92" }, 6: { BP: "124/72", Pulse: "78" } }, "the-girl-in-the-third-chair-20f": { 4: { BP: "108/66", Pulse: "70" } }, "two-hundred-and-four-58f": { 6: { BP: "158/96" } }, "the-word-on-the-lab-slip-71f": { 6: { BP: "112/64", Pulse: "88", Temp: "37.8 °C", RR: "18" } }, "the-stairs-without-a-warning-74m": { 5: { BP: "78/40" }, 6: { BP: "112/70" } }, "a-spike-and-nothing-behind-it-71f": { 5: { BP: "108/64" } }, "the-pain-is-gone-now-49m": { 5: { BP: "142/88", SpO2: "96%" } }, "one-spray-and-he-went-down-36m": { 5: { BP: "114/70", Pulse: "88" } }, "the-big-quiet-heart-52f": { 6: { BP: "88/70", Pulse: "112" }, 7: { BP: "122/80", Pulse: "70" } },
    "arrest-vf-opd": { 8: { Pulse: "104", BP: "92/60", SpO2: "88%" } }, "madhoney-inferior-mi-lookalike-pulse-34": { 5: { BP: "78/46" }, 6: { BP: "118/70" } }, "ge-tshechu-60-metformin-enalapril-k-6-2": { 6: { BP: "116/70" } },
    "wide-fast-and-smiling-61m": { 6: { BP: "70/40" } }, "the-nose-drops-on-the-shelf-2f": { 6: { BP: "60/34" } }, "sleeping-tablets-for-pain-31f": { 6: { BP: "74/40" } }, "the-line-came-out-sitting-50m": { 4: { BP: "82/50" } } };
  const vitAt = (id, i) => { const v = VIT[id]; let o = {}; if (v) for (const k in v) if (i >= +k) o = v[k]; return o; };
  const leadOf = id => (C[id] && C[id].v) || "V5";
  /* Shown only after the case has ended: the name of each abnormal rhythm or pattern, and how to recognise it. */
  const T = {
    inf: ["Inferior ST-elevation infarct", "ST is raised in II, III and aVF. The mirror image, ST depression in aVL and I, makes an infarct far more likely than an imitation."],
    rv: ["Right ventricular infarct", "ST in V4R is raised by 1 mm or more. ST higher in III than in II points to the right coronary artery."],
    ant: ["Anterior ST-elevation infarct", "ST is raised in V1 to V4 and runs into a tall T wave, so the QRS, ST and T merge into one block."],
    tako: ["ST elevation without a blocked artery", "ST is raised across V2 to V5 and there is no mirror-image depression in the inferior leads. The ECG alone cannot separate this from an infarct."],
    stdep: ["ST depression from ischaemia", "The ST segment is flat and at least 0.5 mm low in neighbouring leads, here V4 to V6. aVR rises a little."],
    peri: ["Pericarditis", "ST is raised, saddle-shaped, in almost every lead, not in one artery's territory. The PR segment is depressed, and aVR shows the opposite."],
    diffuse: ["Widespread ST elevation", "ST is raised in leads that no single artery supplies, with no mirror-image depression apart from aVR."],
    qold: ["Q waves of an old infarct", "Wide, deep Q waves of 40 ms or more stay behind as a scar, here in the inferior leads."],
    lvh: ["Left ventricular hypertrophy", "S in V1 plus R in V5 or V6 is 35 mm or more. The strain pattern is a sagging ST with a slowly falling, inverted T in V5 and V6."],
    hcm: ["Hypertrophy with deep T inversion", "Very tall R waves with T waves inverted by 5 mm or more, deepest in V4 and V5."],
    rstrain: ["Right heart strain", "T waves are inverted in V1 to V3 or V4 in a fast sinus rhythm. S in I with Q and an inverted T in III may be there, but is often missing."],
    rvh: ["Right ventricular hypertrophy", "R is taller than S in V1, the axis points to the right (I down, aVF up), and P in II is taller than 2.5 mm."],
    rax: ["Right axis deviation", "The QRS points down in I and up in aVF."],
    low: ["Low voltage", "Every limb-lead QRS is under 5 mm and every chest-lead QRS under 10 mm. Think of fluid, infiltration, fat, air or a slow thyroid."],
    alt: ["Electrical alternans", "The QRS changes height with every second beat, because the heart swings in fluid. With low voltage and a fast rate, think of tamponade."],
    hypok: ["Low potassium", "T waves flatten, ST sags, and a U wave appears after the T, best seen in V2 and V3."],
    k1: ["High potassium", "T waves are tall, narrow and pointed. P waves then flatten and the QRS widens: the wider the QRS, the closer the arrest."],
    k2: ["Severe high potassium", "Pointed T waves, almost no P waves and a widening QRS. Give calcium without waiting for the laboratory."],
    sine: ["Sine wave of extreme potassium", "No P waves; the very wide QRS runs straight into the T wave. Cardiac arrest is close."],
    osborn: ["Osborn (J) waves", "A hump right after the QRS, best seen in V3 to V5. It grows as the body cools."],
    brugada: ["Brugada pattern, type 1", "In V1 and V2 the ST starts at least 2 mm high, slopes down, and ends in an inverted T. Fever can bring it out."],
    arvc: ["Right ventricular cardiomyopathy pattern", "T waves are inverted in V1 to V3 in an adult, and a small notch, the epsilon wave, follows the QRS in V1."],
    rbbb: ["Right bundle branch block", "The QRS is 120 ms or more, with a second R wave in V1 and a broad S in I and V6."],
    lbbb: ["Left bundle branch block", "The QRS is 120 ms or more, broad and notched in I and V6, deep and downward in V1. ST and T point away from the QRS, and that is normal here."],
    lbbbmi: ["Infarct hidden in a left bundle branch block", "ST rises by 1 mm or more in a lead where the QRS points UP. Without an infarct, ST points the other way (Sgarbossa)."],
    bifas: ["Two of three wires blocked", "Right bundle branch block in V1, and a QRS that points up in I but down in II and aVF: the left front branch is blocked too."],
    post: ["Posterior infarct", "ST is flat and low in V1 to V3, with a tall R and an upright T: the mirror image of an ST rise on the back. Leads V7 to V9 prove it."],
    well: ["Wellens pattern", "Deep, symmetrical T inversion in V2 and V3 while there is NO pain. It points to a tight narrowing high in the front artery."],
    dewint: ["De Winter pattern", "ST starts low and climbs steeply into a tall, symmetrical T in V2 to V5: a blocked front artery without ST elevation."],
    athl: ["Trained heart", "Slow pulse, tall chest voltages and a slightly raised, upward-curving ST with a tall upright T. T waves stay upright in V5 and V6."],
    wenck: ["Wenckebach block", "PR grows from beat to beat until one P wave has no QRS. Then it starts again with a short PR."],
    nocap: ["Pacemaker without capture", "Spikes come on time, but no QRS follows them. The slow, broad beats are the heart's own emergency rhythm."],
    tca: ["Sodium-channel block", "The QRS is wider than 100 ms, with a tall R at the end of the QRS in aVR (over 3 mm)."],
    delta: ["Pre-excitation (WPW)", "PR is under 120 ms and the QRS starts with a slow slur, the delta wave."],
    pvc: ["Ventricular extra beats", "An early, broad beat with no P wave before it, followed by a pause."],
    af: ["Atrial fibrillation", "The QRS intervals follow no pattern, there are no P waves, and the baseline trembles."],
    afchb: ["Atrial fibrillation with complete block", "The baseline trembles, yet the QRS is slow and perfectly regular. With digoxin, that means toxicity."],
    flutter: ["Atrial flutter", "A saw-tooth baseline at about 300 a minute, best seen in II, III and aVF. A regular rate fixed near 150 is 2:1 flutter until shown otherwise."],
    svt: ["Supraventricular tachycardia", "Fast, regular and narrow, with no clear P waves, starting and stopping suddenly."],
    vt: ["Ventricular tachycardia", "Fast, regular and broad. P waves marching at their own rate, and an occasional normal-looking beat, prove it."],
    bidir: ["Bidirectional ventricular tachycardia", "The broad QRS flips direction with every beat. Think of aconite or digoxin."],
    preaf: ["Atrial fibrillation down an extra pathway", "Very fast, irregular and broad, with the QRS width changing from beat to beat. Drugs that block the AV node can kill."],
    torsades: ["Torsades de pointes", "Broad complexes that twist around the baseline, growing and shrinking. Look for a long QT before it."],
    vf: ["Ventricular fibrillation", "A chaotic line without any QRS, and no pulse. Shock at once."],
    aivr: ["Accelerated idioventricular rhythm", "A regular, broad rhythm at 50 to 110 a minute, common in the first hours after an artery reopens."],
    chb: ["Complete heart block", "P waves and QRS each keep their own regular rate, and the PR interval is never the same twice."],
    avb2: ["2:1 heart block", "Every second P wave has no QRS after it."],
    junct: ["Junctional rhythm", "Slow, regular and narrow, with no P wave in front of the QRS."],
    paced: ["Paced rhythm", "A thin spike stands right before each broad QRS."]
  };
  function teach(id) {
    const e = C[id]; if (!e) return []; const L = [], add = k => { if (T[k] && !L.includes(T[k])) L.push(T[k]); };
    const all = [e.m].concat(Object.values(e.at || {}), ...Object.values(e.it || {}).map(v => v.map(f => f.s))).filter(Boolean);
    all.forEach(s => { if (s.k !== "sinus") add(s.k); s.x.forEach(x => add(x.split("*")[0])); if (s.pvc) add("pvc");
      if (s.seq || s.gap && s.k !== "flutter") L.some(q => q[0] === "Sinus pause") || L.push(["Sinus pause", "No P wave and no QRS for several seconds, then the rhythm starts again. A pause of 3 seconds or more with symptoms matters."]);
      if (s.pacb) L.push(["Blocked early atrial beat", "Before the pause, an early P wave sits hidden in the T wave. The pause is harmless and isn't heart block."]);
      if (s.pac) L.push(["Early atrial beat", "An early P wave of another shape, then a normal narrow QRS."]);
      if (s.pr >= 210) L.push(["First-degree block", "PR is longer than 200 ms (five small squares), and every P is still followed by a QRS."]);
      if (s.qtc && s.qtc <= 350) L.push(["Short QT", "QTc is under 350 ms and the T wave starts almost at once after the QRS. High calcium is a common cause."]);
      if (s.qtc >= 470 && !L.some(q => q[0] === "Long QT")) L.push(["Long QT", (s.ca ? "The ST segment is stretched and the T wave looks normal: the pattern of low calcium. " : "") + "The T wave ends beyond the middle of the RR interval. QTc above 500 ms carries a high risk of torsades."]); });
    return L.slice(0, 5);
  }
  window.CDG_ECG = { C, specAt, figs, vitAt, leadOf, teach, has: id => !!C[id] };
})();
