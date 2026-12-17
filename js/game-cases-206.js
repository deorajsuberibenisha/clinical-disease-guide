/* Clinical Quest cases, set 206 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   severe aortic stenosis, high-altitude pulmonary hypertension, WPW with pre-excited AF, late-found ASD, long QT torsades.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Severe aortic stenosis ===================== */
  add({
    id: "aortic-stenosis-firewood-faint", chapter: "valvular-heart-disease", chapterTitle: "Valvular Heart Disease (incl. aortic stenosis)",
    title: "Fainted carrying firewood", teaser: "A 72-year-old man from Trongsa fainted carrying firewood uphill and gets chest tightness on exertion. Slow-rising pulse, murmur to the neck. Keep the nitrate spray away.", specialty: "Cardiology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "No Nitrates in Severe AS", diagnosis: "Severe symptomatic aortic stenosis",
    patient: "Man, 72", setting: "District hospital medical ward, Trongsa",
    vitals: { HR: "76", BP: "118/88", RR: "18", SpO2: "96%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise severe AS", stages: [3] },
      { t: "Avoid harmful drugs", stages: [4] },
      { t: "Refer for valve replacement", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "nitrate", t: "Nitrates in severe AS." },
      { id: "no-refer", t: "Not referring symptomatic severe AS." }
    ],
    intro: "<p>A 72-year-old man <b>fainted while carrying firewood uphill</b>. He has had <b>chest tightness on exertion</b> for months.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Exertional symptoms", a: "<b>Syncope, angina and breathlessness on exertion.</b>", k: "key", why: "Syncope, angina, dyspnoea on exertion are classic AS symptoms.", sec: "presentation" },
        { t: "Palpitations before faint", a: "None.", k: "ok", why: "Palpitations suggest arrhythmic syncope.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse", a: "<b>Slow-rising, low-volume pulse.</b>", k: "key", why: "Pulsus parvus et tardus in severe AS.", sec: "presentation" },
        { t: "Murmur", a: "<b>Harsh ejection systolic murmur radiating to the neck; soft S2.</b>", k: "key", why: "Typical AS murmur.", sec: "overview" },
        { t: "Murmur with standing", a: "Does not increase.", k: "ok", why: "HCM murmur increases on standing/Valsalva.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Echocardiogram", tier: 3, tat: 1440, a: "<b>Vmax 4.6 m/s; mean gradient 52 mmHg; AVA 0.7 cm².</b>", k: "key", why: "Severe AS: Vmax > 4, gradient > 40, AVA < 1.0.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 10, a: "LVH.", k: "ok", why: "LVH from pressure overload.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grade", q: "Severity?", sec: "glance",
        teach: "Severe AS: Vmax > 4 m/s, mean gradient > 40 mmHg, or AVA < 1.0 cm². He meets all three.",
        options: [
          { t: "Severe symptomatic aortic stenosis", ok: true, why: "Vmax 4.6, gradient 52, AVA 0.7 — all severe, with symptoms.", ref: "Valvular chapter [1]" },
          { t: "Aortic sclerosis", ok: false, harm: 25, why: "Sclerosis has no gradient on echo." },
          { t: "Mild AS — review in 5 years", ok: false, harm: 30, why: "All three echo values are severe." },
          { t: "Hypertrophic cardiomyopathy", ok: false, harm: 15, why: "Murmur doesn't increase on standing; valve is narrowed." }
        ] },
      { type: "choose", tag: "Drugs", q: "Chest tightness on the ward. Give?", sec: "manage", heal: 15,
        teach: "Avoid aggressive vasodilators (nitrates) and hypotension in severe AS; diuretics cautiously if congested.",
        options: [
          { t: "Rest, oxygen if low; avoid nitrates; cautious furosemide only if congested", ok: true, why: "Vasodilators can drop BP dangerously with a fixed valve.", ref: "Valvular chapter [1]" },
          { t: "Sublingual GTN spray", ok: false, harm: 35, pit: "nitrate", why: "Nitrates can cause collapse in severe AS." },
          { t: "Large IV furosemide bolus", ok: false, harm: 25, why: "Diuretics only cautiously; hypotension is dangerous." },
          { t: "IV nitrate infusion", ok: false, harm: 40, pit: "nitrate", why: "Aggressive vasodilators are avoided in severe AS." }
        ] },
      { type: "choose", tag: "Refer", q: "Definitive plan?", sec: "manage",
        teach: "Valve replacement (surgical AVR or TAVI) for severe AS with symptoms, abnormal exercise test or EF < 50%. Valve surgery and TAVI require referral to India.",
        options: [
          { t: "Urgent cardiology referral for AVR or TAVI (via JDWNRH to India)", ok: true, why: "Symptomatic severe AS needs valve replacement.", ref: "Valvular chapter [1]; Bhutan note" },
          { t: "Medical treatment only", ok: false, harm: 30, pit: "no-refer", why: "Medicines don't fix the valve; sudden death risk." },
          { t: "Exercise stress test first", ok: false, harm: 25, why: "Exercise tests are only for asymptomatic patients." },
          { t: "Review in a year", ok: false, harm: 30, pit: "no-refer", why: "Symptomatic severe AS needs intervention." }
        ] },
      { type: "choose", tag: "Young", scene: "<p>A <b>19-year-old</b> has rheumatic mitral stenosis on echo.</p>", q: "What must she have?", sec: "glance",
        teach: "Young patients with mitral disease need benzathine penicillin secondary prophylaxis; rate control/anticoagulation for AF; balloon mitral valvotomy for suitable MS.",
        options: [
          { t: "Benzathine penicillin secondary prophylaxis and cardiology follow-up", ok: true, why: "Prevents further rheumatic damage.", ref: "Valvular chapter; RHD" },
          { t: "Nothing until symptoms", ok: false, harm: 25, why: "Secondary prophylaxis prevents progression." },
          { t: "Aspirin only", ok: false, harm: 20, why: "Penicillin prophylaxis is the key." },
          { t: "Nitrates for breathlessness", ok: false, harm: 20, why: "Not the plan for rheumatic MS." }
        ] }
    ],
    debrief: `<ul><li><b>Exertional syncope, angina, dyspnoea + slow-rising pulse + murmur to neck</b> = AS.</li>
      <li><b>Severe:</b> Vmax > 4, gradient > 40, AVA < 1.0.</li>
      <li><b>Avoid nitrates;</b> cautious diuretic.</li>
      <li><b>Symptomatic severe → AVR/TAVI</b> referral.</li></ul>`
  });

  /* ===================== 2. High-altitude pulmonary hypertension ===================== */
  add({
    id: "ph-lunana-yak-herder", chapter: "pulmonary-hypertension", chapterTitle: "Pulmonary Hypertension — Adults",
    title: "Breathless above 4000 m", teaser: "A 54-year-old yak herder from Lunana has increasing breathlessness and swollen ankles. SpO₂ 84%, raised JVP, loud P2. Find the group before treating.", specialty: "Cardiology", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Find the Group", diagnosis: "Pulmonary hypertension, group 3 (high altitude/hypoxia)",
    patient: "Man, 54, yak herder", setting: "District hospital medical ward, Gasa",
    vitals: { HR: "98", BP: "122/80", RR: "24", SpO2: "84%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise PH and right heart failure", stages: [3] },
      { t: "Treat the cause and support", stages: [4] },
      { t: "Avoid wrong drugs; spot CTEPH", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "pah-drugs", t: "PAH drugs for group 3." },
      { id: "no-o2", t: "No oxygen when hypoxic." }
    ],
    intro: "<p>A 54-year-old <b>yak herder living above 4000 m</b> has <b>increasing breathlessness and swollen ankles</b> over a year.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Altitude, smoke, snoring", a: "<b>Lives above 4000 m; cooks over a wood fire indoors.</b>", k: "key", why: "Altitude and biomass smoke COPD are local group-3 causes.", sec: "glance" },
        { t: "Orthopnoea", a: "No.", k: "ok", why: "Orthopnoea suggests left heart disease (group 2).", sec: "presentation" },
        { t: "Previous clot", a: "None.", k: "ok", why: "Prior DVT/PE suggests CTEPH (group 4).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right heart signs", a: "<b>Raised JVP, loud P2, RV heave, ankle oedema.</b>", k: "key", why: "Signs of PH with right heart failure.", sec: "presentation" },
        { t: "Clubbing, crackles", a: "None.", k: "ok", why: "These suggest ILD.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Echo", tier: 3, tat: 1440, a: "<b>TRV 3.6 m/s; dilated RV; normal LV.</b>", k: "key", why: "TRV > 2.8 m/s suggests PH; normal LV argues against group 2.", sec: "glance" },
        { t: "Spirometry", tier: 2, tat: 60, a: "Mild obstruction.", k: "ok", why: "Check for COPD.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Which group?", sec: "overview",
        teach: "PH = mPAP > 20 mmHg (catheter). Most cases are secondary: group 2 (left heart) or group 3 (lung/hypoxia, including high altitude). True PAH is rare.",
        options: [
          { t: "PH probably group 3 — high altitude/hypoxia ± COPD", ok: true, why: "Altitude, hypoxia, normal LV, mild COPD.", ref: "PH chapter [1]" },
          { t: "Group 1 idiopathic PAH", ok: false, harm: 20, why: "PAH is rare; there are clear hypoxic causes." },
          { t: "Left heart failure", ok: false, harm: 15, why: "LV is normal; no orthopnoea." },
          { t: "Liver cirrhosis", ok: false, harm: 20, why: "Signs are right heart failure from PH." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Treat the cause: descend from altitude where possible; treat COPD/OSA. Long-term oxygen if PaO₂ < 8 kPa. Diuretics (furosemide, spironolactone) for overload; correct iron deficiency; vaccinations.",
        options: [
          { t: "Oxygen, furosemide for oedema, treat COPD, counsel about moving lower; refer for confirmation", ok: true, why: "Treats hypoxia and the cause.", ref: "PH chapter [1]" },
          { t: "Send straight back up to 4000 m", ok: false, harm: 30, why: "Altitude drives his hypoxic PH." },
          { t: "No oxygen — he's used to it", ok: false, harm: 30, pit: "no-o2", why: "Hypoxia worsens pulmonary pressures." },
          { t: "Start sildenafil + bosentan", ok: false, harm: 25, pit: "pah-drugs", why: "PAH drugs are for group 1 at a specialist centre." }
        ] },
      { type: "choose", tag: "Anticoag?", q: "Should he be anticoagulated?", sec: "manage",
        teach: "Anticoagulation is for group 4 CTEPH (lifelong); it is not generally recommended in PAH and not indicated for group 3 without another reason.",
        options: [
          { t: "No — anticoagulation is for CTEPH, not hypoxic PH", ok: true, why: "No clot history; group 3.", ref: "PH chapter [1]" },
          { t: "Warfarin for everyone with PH", ok: false, harm: 20, why: "Not generally recommended." },
          { t: "Aspirin plus warfarin", ok: false, harm: 25, why: "Bleeding risk without indication." },
          { t: "Heparin infusion", ok: false, harm: 25, why: "There is no clot to treat in group 3 PH." }
        ] },
      { type: "choose", tag: "CTEPH", scene: "<p>Another patient remains <b>breathless 6 months after a pulmonary embolism</b>.</p>", q: "Think?", sec: "manage",
        teach: "Evaluate persistent breathlessness after PE for CTEPH: V/Q scan; lifelong anticoagulation; refer for pulmonary endarterectomy/balloon angioplasty/riociguat.",
        options: [
          { t: "CTEPH — echo and V/Q, lifelong anticoagulation, PH centre referral", ok: true, why: "CTEPH is treatable by surgery or angioplasty.", ref: "PH chapter [1]" },
          { t: "Deconditioning — exercise", ok: false, harm: 20, why: "CTEPH must be excluded after a PE." },
          { t: "Stop anticoagulation", ok: false, harm: 25, why: "CTEPH needs lifelong anticoagulation." },
          { t: "Anxiety", ok: false, harm: 20, why: "Persistent breathlessness after PE needs work-up." }
        ] }
    ],
    debrief: `<ul><li><b>Most PH is secondary</b> — find the group.</li>
      <li><b>Group 3 (altitude/COPD):</b> oxygen, diuretics, treat cause, consider moving lower.</li>
      <li><b>No PAH drugs</b> outside group 1; no routine anticoagulation.</li>
      <li><b>Breathless after PE</b> → CTEPH.</li></ul>`
  });

  /* ===================== 3. WPW pre-excited AF ===================== */
  add({
    id: "wpw-irregular-wide-fast", chapter: "wpw-syndrome", chapterTitle: "Wolff-Parkinson-White (WPW) Syndrome",
    title: "Irregular, wide and very fast", teaser: "A 22-year-old student felt faint with racing palpitations. The ECG is irregular, wide and over 220. His old ECG shows a short PR and delta wave. Cardioversion is the safe choice here.", specialty: "Cardiology", hue: 330, level: 3, diff: 3, band: 3,
    badge: "Shock, Don't Block", diagnosis: "Pre-excited atrial fibrillation (WPW)",
    patient: "Man, 22", setting: "District hospital emergency, Phuentsholing",
    vitals: { HR: "230 irregular", BP: "88/54", RR: "22", SpO2: "97%" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise pre-excited AF", stages: [3] },
      { t: "Treat safely", stages: [4] },
      { t: "Long-term cure and the usual attack", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "av-block", t: "Using drugs outside the chapter plan." },
      { id: "digoxin", t: "Digoxin in WPW." }
    ],
    intro: "<p>A 22-year-old student felt <b>faint with racing palpitations</b>. The monitor shows an <b>irregular, very fast, wide-QRS rhythm at 230</b>. BP 88/54.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous ECG", a: "<b>Old ECG: short PR, delta wave.</b>", k: "key", why: "Short PR + delta wave = WPW pattern.", sec: "glance" },
        { t: "Previous attacks", a: "Regular palpitations before.", k: "ok", why: "Usual attacks are orthodromic AVRT.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perfusion", a: "<b>Pale, dizzy, BP 88/54.</b>", k: "key", why: "Instability means synchronised cardioversion.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "12-lead ECG", tier: 1, tat: 5, a: "<b>Irregular, wide, varying QRS, rate 230.</b>", k: "key", why: "Irregular wide very fast in a young person = pre-excited AF.", sec: "glance" },
        { t: "Electrolytes", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Baseline.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Rhythm?", sec: "glance",
        teach: "An irregular, very fast, wide-QRS tachycardia in a young person with WPW = pre-excited AF. Danger: pre-excited AF → VF.",
        options: [
          { t: "Pre-excited atrial fibrillation (WPW)", ok: true, why: "Irregular, wide, very fast with known delta wave.", ref: "Merck" },
          { t: "Ventricular tachycardia", ok: false, harm: 15, why: "VT is regular; this is irregular with WPW." },
          { t: "Sinus tachycardia", ok: false, harm: 30, why: "230 irregular wide is not sinus." },
          { t: "AVNRT", ok: false, harm: 20, why: "AVNRT is regular and narrow." }
        ] },
      { type: "choose", tag: "Treat", q: "He is hypotensive. Treatment?", sec: "manage", heal: 15,
        teach: "Unstable: synchronised cardioversion. Pre-excited AF: IV procainamide or synchronised cardioversion. Procainamide and adenosine are not on NEML — cardioversion is the safe choice in Bhutan.",
        options: [
          { t: "Sedation and synchronised cardioversion", ok: true, why: "Unstable pre-excited AF needs electricity.", ref: "Merck; Bhutan note" },
          { t: "IV verapamil", ok: false, harm: 40, pit: "av-block", why: "The chapter plan is procainamide or cardioversion, not verapamil." },
          { t: "IV digoxin", ok: false, harm: 40, pit: "digoxin", why: "Digoxin is avoided in WPW." },
          { t: "Observe", ok: false, harm: 35, why: "Pre-excited AF can degenerate to VF." }
        ] },
      { type: "choose", tag: "Cure", q: "Long-term plan?", sec: "manage",
        teach: "Catheter ablation (~94% success); if not possible, oral antiarrhythmics but not digoxin.",
        options: [
          { t: "Refer for catheter ablation (~94% success)", ok: true, why: "Catheter ablation cures WPW in about 94%.", ref: "Merck" },
          { t: "Long-term digoxin", ok: false, harm: 30, pit: "digoxin", why: "The chapter says avoid digoxin in WPW." },
          { t: "Nothing — it was one episode", ok: false, harm: 25, why: "Pre-excited AF risks sudden death." },
          { t: "Aspirin", ok: false, harm: 15, why: "Doesn't treat the pathway." }
        ] },
      { type: "choose", tag: "Usual SVT", scene: "<p>His friend with WPW has a <b>regular narrow tachycardia at 180</b> and is stable.</p>", q: "First steps?", sec: "manage",
        teach: "Stable regular narrow: vagal manoeuvres → IV adenosine → IV beta-blocker, diltiazem or verapamil. Adenosine is not on NEML.",
        options: [
          { t: "Vagal manoeuvres first, then IV drugs per protocol", ok: true, why: "Orthodromic AVRT often stops with vagal manoeuvres.", ref: "Merck" },
          { t: "Immediate cardioversion while stable", ok: false, harm: 15, why: "Vagal manoeuvres first when stable." },
          { t: "Digoxin", ok: false, harm: 30, pit: "digoxin", why: "Digoxin is avoided in WPW at every stage." },
          { t: "Do nothing", ok: false, harm: 20, why: "The SVT needs treatment, starting with vagal manoeuvres." }
        ] }
    ],
    debrief: `<ul><li><b>Short PR + delta wave</b> = WPW.</li>
      <li><b>Irregular, wide, very fast</b> = pre-excited AF → VF risk.</li>
      <li><b>Unstable/pre-excited AF:</b> synchronised cardioversion (procainamide not on NEML).</li>
      <li><b>No digoxin;</b> ablation cures.</li></ul>`
  });

  /* ===================== 4. Late-found ASD ===================== */
  add({
    id: "asd-haa-flutter-climbing", chapter: "achd-adult", chapterTitle: "Congenital Heart Disease in Adults",
    title: "Breathless on the climb", teaser: "A 26-year-old woman from Haa has had breathlessness on climbing for two years and new palpitations. ECG: atrial flutter and right bundle branch block. Big pulmonary arteries on X-ray. A hole found late.", specialty: "Cardiology", hue: 180, level: 3, diff: 3, band: 3,
    badge: "Close While Reversible", diagnosis: "Secundum atrial septal defect with atrial flutter",
    patient: "Woman, 26", setting: "District hospital medical OPD, Haa",
    vitals: { HR: "136", BP: "112/72", RR: "20", SpO2: "95%" }, start: 55, target: 145,
    objectives: [
      { t: "Suspect a late-found ASD", stages: [3] },
      { t: "Treat flutter and refer", stages: [4] },
      { t: "Coarctation and Eisenmenger", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-closure", t: "Missing the window for closure." },
      { id: "eisen-preg", t: "Ignoring pregnancy risk in Eisenmenger." }
    ],
    intro: "<p>A 26-year-old woman from Haa has <b>2 years of breathlessness on climbing</b> and <b>new palpitations</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Breathlessness and palpitations", a: "<b>Slowly worse; palpitations for 2 weeks.</b>", k: "key", why: "ASD presents with dyspnoea, fatigue and atrial arrhythmias after 20.", sec: "glance" },
        { t: "Stroke symptoms", a: "None.", k: "ok", why: "Paradoxical embolism via ASD causes young stroke.", sec: "ddx" },
        { t: "Pregnancy plans", a: "Wants children.", k: "ok", why: "Pregnancy counselling is part of ACHD care.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Heart sounds", a: "<b>Fixed split S2; pulmonary flow murmur.</b>", k: "key", why: "Classic ASD signs.", sec: "presentation" },
        { t: "Cyanosis, clubbing", a: "None.", k: "ok", why: "Cyanosis and clubbing suggest Eisenmenger.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG, CXR", tier: 2, tat: 60, a: "<b>Atrial flutter; RBBB; large pulmonary arteries.</b>", k: "key", why: "RV volume overload pattern.", sec: "scenarios" },
        { t: "Echo", tier: 3, tat: 1440, a: "Secundum ASD; RV dilated; PA pressure moderately raised.", k: "ok", why: "Echo for any suspected defect.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Likely?", sec: "presentation",
        teach: "Late-found ASD: breathlessness, AF/flutter, paradoxical stroke after age 20; fixed split S2; RBBB; large pulmonary arteries.",
        options: [
          { t: "Secundum ASD with atrial flutter", ok: true, why: "Dyspnoea, flutter, RBBB, fixed split S2, large PAs.", ref: "ACHD chapter [2]" },
          { t: "Asthma", ok: false, harm: 20, why: "Fixed split S2 and RBBB point to ASD." },
          { t: "Anxiety", ok: false, harm: 25, why: "Objective cardiac signs are present." },
          { t: "Mitral stenosis", ok: false, harm: 10, why: "The echo shows an ASD, not mitral stenosis." }
        ] },
      { type: "choose", tag: "Act", q: "Plan?", sec: "manage", heal: 15,
        teach: "Rate control/anticoagulation for flutter; echocardiography; cardiology referral for closure (device or surgery) while pulmonary pressures are reversible. Surgery or device closure usually needs referral abroad.",
        options: [
          { t: "Rate control and anticoagulation for flutter; cardiology referral for closure while reversible", ok: true, why: "Closure before Eisenmenger prevents irreversible PH.", ref: "ACHD chapter [2]; Bhutan note" },
          { t: "Rate control only; no referral", ok: false, harm: 30, pit: "miss-closure", why: "The window for closure may close." },
          { t: "Wait until cyanosis develops", ok: false, harm: 35, pit: "miss-closure", why: "By then it is irreversible Eisenmenger." },
          { t: "Inhaler for breathlessness", ok: false, harm: 20, why: "The problem is the shunt." }
        ] },
      { type: "choose", tag: "Coarctation", scene: "<p>A <b>20-year-old man has BP 170/100</b> in the arms; <b>femoral pulses are weak and delayed</b>.</p>", q: "Think?", sec: "invest",
        teach: "Four-limb BP and femoral pulses in every young hypertensive — coarctation: arm hypertension, weak/delayed femorals; refer for repair/stenting.",
        options: [
          { t: "Coarctation — four-limb BP, echo, refer for repair or stenting", ok: true, why: "Arm hypertension with weak femorals.", ref: "ACHD chapter [3]" },
          { t: "Essential hypertension — amlodipine and review", ok: false, harm: 25, why: "Weak femorals mean coarctation." },
          { t: "White-coat hypertension", ok: false, harm: 20, why: "Radio-femoral delay is a real sign." },
          { t: "Ignore — he's young", ok: false, harm: 30, why: "Coarctation causes dissection and heart failure." }
        ] },
      { type: "choose", tag: "Eisenmenger", scene: "<p>A <b>30-year-old woman with Eisenmenger syndrome</b> (cyanosis, clubbing) asks about pregnancy and a trek to a high pass.</p>", q: "Advice?", sec: "manage",
        teach: "Eisenmenger: avoid pregnancy, dehydration, isometric exercise, high altitude, smoking; oxygen may help; specialist PAH therapy.",
        options: [
          { t: "Avoid pregnancy (contraception), high altitude, dehydration and smoking; specialist follow-up", ok: true, why: "The chapter says avoid all of these in Eisenmenger syndrome.", ref: "ACHD chapter [4]" },
          { t: "Pregnancy is fine with rest", ok: false, harm: 35, pit: "eisen-preg", why: "Pregnancy is to be avoided in Eisenmenger." },
          { t: "Trek is fine with water", ok: false, harm: 30, why: "High altitude is to be avoided in Eisenmenger." },
          { t: "Venesect to normal Hct", ok: false, harm: 25, why: "Only cautious phlebotomy for symptomatic hyperviscosity." }
        ] }
    ],
    debrief: `<ul><li><b>Late ASD:</b> dyspnoea, flutter, fixed split S2, RBBB.</li>
      <li><b>Close while pulmonary pressures are reversible.</b></li>
      <li><b>Young hypertensive:</b> feel femorals — coarctation.</li>
      <li><b>Eisenmenger:</b> avoid pregnancy, altitude, dehydration.</li></ul>`
  });

  /* ===================== 5. Long QT torsades ===================== */
  add({
    id: "long-qt-swimming-faint", chapter: "inherited-arrhythmia-syndromes", chapterTitle: "Inherited Arrhythmia Syndromes (Long QT, Brugada)",
    title: "Fainted in the river", teaser: "A 14-year-old fainted while swimming and was pulled out by friends. Her cousin died suddenly at 16. Now she has torsades on the monitor. The fit-like episodes were never epilepsy.", specialty: "Cardiology", hue: 290, level: 3, diff: 3, band: 3,
    badge: "Twisting on the Monitor", diagnosis: "Congenital long QT syndrome (likely LQT1) with torsades",
    patient: "Girl, 14", setting: "District hospital emergency, Punakha",
    vitals: { HR: "Torsades", BP: "70/40", RR: "22", SpO2: "94%" }, start: 35, target: 145,
    objectives: [
      { t: "Treat torsades", stages: [3] },
      { t: "Recognise long QT", stages: [4] },
      { t: "Prevent and recognise Brugada", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Magnesium dose errors." },
      { id: "epilepsy", t: "Labelling arrhythmic syncope as epilepsy." }
    ],
    intro: "<p>A 14-year-old girl <b>fainted while swimming</b> in the river. In the emergency room she has another episode: the monitor shows <b>polymorphic VT twisting around the baseline</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous episodes", a: "<b>'Fits' during exercise — treated as epilepsy.</b>", k: "key", why: "Arrhythmic syncope mimics epilepsy.", sec: "presentation" },
        { t: "Family", a: "<b>Cousin died suddenly at 16.</b>", k: "key", why: "Unexplained young sudden death in family → ECG for long QT/Brugada.", sec: "glance" },
        { t: "Drugs", a: "None.", k: "ok", why: "QT-prolonging drugs cause acquired long QT.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse and BP", a: "<b>Weak pulse; BP 70/40 during torsades.</b>", k: "key", why: "Haemodynamic compromise during torsades.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Potassium, magnesium", tier: 2, tat: 60, a: "Low-normal K.", k: "ok", why: "Correct potassium.", sec: "manage" },
        { t: "12-lead ECG between episodes", tier: 1, tat: 5, a: "<b>QTc 0.54 s.</b>", k: "key", why: "QTc > 0.50 s = high torsades risk.", sec: "glance" }
      ] },
      { type: "choose", tag: "Torsades", q: "Torsades with a pulse. First drug?", sec: "manage", heal: 15,
        teach: "Torsades: magnesium sulfate 2 g IV over 1–2 min (= 4 mL of 50%); repeat in 5–10 min if needed; correct potassium; unsynchronised shock for VF.",
        options: [
          { t: "Magnesium sulfate 2 g (4 mL of 50%) IV over 1–2 min; correct K; defibrillate if VF", ok: true, why: "2 g = 4 mL of 50% solution.", ref: "Merck; Bhutan note" },
          { t: "Magnesium sulfate 40 mL of 50%", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 2 g is 4 mL of 50%." },
          { t: "IV diazepam for the 'fit'", ok: false, harm: 30, pit: "epilepsy", why: "This is an arrhythmia, not epilepsy." },
          { t: "Wait for it to stop", ok: false, harm: 35, why: "Torsades can degenerate into VF." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Fainting with exercise or swimming + sudden young death in family + QTc > 0.50 s = congenital long QT (LQT1 triggered by exercise/swimming).",
        options: [
          { t: "Congenital long QT (likely LQT1 — swimming trigger)", ok: true, why: "Swim syncope, family sudden death, QTc 0.54.", ref: "Merck" },
          { t: "Epilepsy", ok: false, harm: 30, pit: "epilepsy", why: "Torsades and long QT explain the 'fits'." },
          { t: "Vasovagal syncope", ok: false, harm: 25, why: "No prodrome; QTc long; torsades seen." },
          { t: "Brugada", ok: false, harm: 10, why: "Brugada has coved ST in V1–V2, events in sleep/fever." }
        ] },
      { type: "choose", tag: "Prevent", q: "Long-term?", sec: "manage",
        teach: "Long QT: beta-blocker (nadolol preferred, not on NEML — alternative by cardiologist), avoid QT-prolonging drugs, ICD for high risk (referral abroad). Screen family ECGs.",
        options: [
          { t: "Beta-blocker chosen by cardiologist; avoid QT-prolonging drugs; ICD assessment; family ECGs", ok: true, why: "This plan reduces the risk of sudden death.", ref: "Merck; Bhutan note" },
          { t: "Continue antiepileptics only", ok: false, harm: 30, pit: "epilepsy", why: "She has an arrhythmia, not epilepsy." },
          { t: "Encourage competitive swimming", ok: false, harm: 25, why: "Swimming is the classic LQT1 trigger." },
          { t: "Prescribe QT-prolonging drugs freely", ok: false, harm: 20, why: "Avoid QT-prolonging drugs." }
        ] },
      { type: "choose", tag: "Brugada", scene: "<p>A <b>35-year-old man</b> with a <b>coved ST elevation in V1–V2</b> has <b>fever 39 °C</b> and had a faint at night.</p>", q: "Plan?", sec: "manage",
        teach: "Brugada: treat fever promptly with antipyretics (paracetamol); ICD after arrest or arrhythmic syncope; quinidine (specialist).",
        options: [
          { t: "Paracetamol for fever now; monitor; cardiology for ICD assessment", ok: true, why: "Fever triggers Brugada arrhythmias.", ref: "Merck" },
          { t: "Let the fever run", ok: false, harm: 30, why: "Fever is a Brugada trigger." },
          { t: "Discharge — just a faint", ok: false, harm: 35, why: "Arrhythmic syncope in Brugada needs ICD assessment." },
          { t: "Magnesium 2 g", ok: false, harm: 15, why: "Not the Brugada treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Torsades:</b> MgSO₄ 2 g IV (4 mL of 50%) over 1–2 min.</li>
      <li><b>Exercise/swim syncope + family sudden death</b> → ECG for long QT.</li>
      <li><b>Beta-blocker,</b> avoid QT-prolonging drugs, ICD for high risk.</li>
      <li><b>Brugada:</b> treat fever promptly.</li></ul>`
  });
})();
