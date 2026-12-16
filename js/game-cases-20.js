/* Clinical Quest cases, set 20 (17 Dec 2026): Student-year (band 1) OPD cases, sixth set —
   postpartum contraception, functional constipation in a child, acute urticaria.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Postpartum contraception ===================== */
  add({
    id: "contraception-postpartum", chapter: "contraception-adult", chapterTitle: "Contraception & Emergency Contraception",
    title: "Six weeks after the baby", teaser: "A breastfeeding mother who smokes wants a reliable method today. Which ones are safe now?", specialty: "Obstetrics", hue: 300, level: 1, diff: 1, band: 1,
    badge: "Right Method, Right Time", diagnosis: "Postpartum contraception counselling (breastfeeding, smoker)",
    patient: "Woman, 24 years, 6 weeks postpartum", setting: "MCH clinic, Gelephu",
    vitals: { BP: "116/74", BMI: "23" }, start: 60, target: 20,
    objectives: [
      { t: "Be reasonably sure she is not pregnant and choose methods that are safe while breastfeeding", stages: [2, 3] },
      { t: "Explain how effective each method is", stages: [4] },
      { t: "Start today with the right backup and the right injection interval", stages: [5, 6] },
      { t: "Handle emergency contraception, drug interactions and COC eligibility", stages: [7, 8, 9] }
    ],
    pitfalls: [
      { id: "coc-breastfeeding", t: "Combined pill before 6 months in a breastfeeding mother." },
      { id: "no-backup", t: "Starting a method mid-cycle without backup condoms." },
      { id: "ec-late", t: "Refusing emergency contraception at 3 days or missing the copper IUD option." },
      { id: "interaction", t: "Pill or implant with rifampicin or carbamazepine." }
    ],
    intro: "<p>A 24-year-old delivered <b>6 weeks ago</b>, is <b>fully breastfeeding</b>, has had no period and no sex since the birth. She <b>smokes</b> and wants a reliable method today.</p>",
    stages: [
      { type: "history", q: "Ask what matters for the choice.", items: [
        { t: "Breastfeeding fully? Periods back? Sex since the birth?", a: "<b>Fully breastfeeding, no period, no sex since delivery.</b>", k: "key", why: "These criteria let you be reasonably sure she is not pregnant.", sec: "presentation" },
        { t: "Medicines: rifampicin, carbamazepine, phenytoin, efavirenz?", a: "None.", k: "key", why: "Enzyme inducers reduce the pill, POP and implant.", sec: "ddx" },
        { t: "Migraine with aura, clots, high BP?", a: "None.", k: "key", why: "These make the combined pill unsafe.", sec: "presentation" },
        { t: "How many more children, and when?", a: "Maybe one more in 3–4 years.", k: "ok", why: "Return of fertility matters: DMPA delays it.", sec: "overview" },
        { t: "Does she mind irregular bleeding?", a: "Would prefer not, but can cope.", k: "ok", why: "Progestogen methods often change bleeding.", sec: "complications" },
        { t: "The baby's birth weight", a: "3.1 kg.", k: "low", why: "Not relevant to her contraception." }
      ] },
      { type: "tests", q: "What is needed?", items: [
        { t: "Blood pressure", tier: 1, tat: 2, a: "<b>116/74.</b>", k: "key", why: "BP is checked before combined methods.", sec: "invest" },
        { t: "Pregnancy test", tier: 1, tat: 5, a: "Negative.", k: "ok", why: "Only needed if not reasonably sure, but harmless to confirm.", sec: "invest" },
        { t: "Pelvic ultrasound", tier: 2, tat: 60, a: "—", k: "low", why: "Not needed before contraception." },
        { t: "Lipid profile", tier: 2, tat: 60, a: "—", k: "low", why: "Not required before any method." }
      ] },
      { type: "choose", tag: "Not pregnant?", q: "Can you be reasonably sure she is not pregnant?", sec: "presentation",
        teach: "Reasonably sure not pregnant: no sex since last period or birth, correct contraception use, within 7 days of a period, within 4 weeks postpartum (not breastfeeding), within 7 days of abortion, or fully breastfeeding and amenorrhoeic under 6 months.",
        options: [
          { t: "Yes: fully breastfeeding, no periods, under 6 months, and no sex since the birth", ok: true, why: "She meets more than one 'reasonably sure' criterion.", ref: "WHO FP Handbook" },
          { t: "No: wait for her first period before any method", ok: false, harm: 10, why: "Waiting risks an unplanned pregnancy; she can start today." },
          { t: "Only an ultrasound can tell", ok: false, why: "The clinical checklist is enough." },
          { t: "Pregnancy cannot happen while breastfeeding", ok: false, harm: 10, why: "Protection fades after 6 months, with periods or with less breastfeeding." }
        ] },
      { type: "choose", tag: "Which methods?", multi: true, q: "Which methods are safe for her now (breastfeeding, 6 weeks)? Select all.", sec: "glance",
        teach: "At 6 weeks while breastfeeding: implant, IUD, DMPA or POP are MEC 1–2. Avoid the combined pill until 6 months if breastfeeding (MEC 3 at 6 weeks–6 months).",
        options: [
          { t: "Implant", ok: true, why: "Safe while breastfeeding and the most effective reversible method.", ref: "WHO MEC 5th ed" },
          { t: "Copper IUD (after 4 weeks postpartum)", ok: true, why: "Non-hormonal and long-acting; after 4 weeks postpartum it can be inserted." },
          { t: "DMPA injection or progestogen-only pill", ok: true, why: "Progestogen-only methods are safe while breastfeeding." },
          { t: "Combined oral contraceptive pill", ok: false, harm: 15, pit: "coc-breastfeeding", why: "MEC 3 between 6 weeks and 6 months when breastfeeding: avoid." }
        ] },
      { type: "choose", tag: "Effectiveness", q: "How do the methods compare in typical use?", sec: "overview",
        teach: "Implant 0.1%, IUD 0.2–0.8%, sterilisation 0.15–0.5% failure a year; DMPA 4%; pill 7%; condoms 13%; LAM 2% if all criteria are met.",
        options: [
          { t: "Implant and IUD fail in under 1% a year; injection about 4%; pills about 7%; condoms about 13%", ok: true, why: "Long-acting methods do not depend on daily action.", ref: "WHO FP Handbook" },
          { t: "All methods are equally effective", ok: false, why: "Typical-use failure ranges from 0.1% to 13%." },
          { t: "Condoms are the most reliable", ok: false, why: "Condoms fail in about 13% a year in typical use, though they also prevent STIs." },
          { t: "The pill never fails", ok: false, why: "About 7% a year in typical use because doses are missed." }
        ] },
      { type: "choose", tag: "Start", scene: "<p>She chooses the <b>DMPA injection</b>.</p>", q: "How do you give it?", sec: "manage", heal: 15,
        teach: "DMPA 150 mg IM every 12 weeks (grace 4 weeks). Quick start today; backup condoms for 7 days if not within the first 5 days of a cycle (she is reasonably sure not pregnant and amenorrhoeic). Fertility returns later after stopping.",
        options: [
          { t: "DMPA 150 mg IM today, repeat every 12 weeks (up to 4 weeks late allowed), condoms for 7 days", ok: true, why: "Quick start with backup; she knows the return date.", ref: "WHO FP Handbook" },
          { t: "DMPA 1,500 mg IM", ok: false, harm: 25, why: "Tenfold the 150 mg dose: never given." },
          { t: "DMPA every 6 months", ok: false, harm: 10, why: "The interval is 12 weeks with a 4-week grace period." },
          { t: "Inject and tell her she is protected at once", ok: false, harm: 5, pit: "no-backup", why: "Outside the first 5 days of a cycle, backup is needed for 7 days." }
        ] },
      { type: "choose", tag: "How it works", q: "How do hormonal methods prevent pregnancy?", sec: "patho",
        teach: "Hormonal methods suppress ovulation and thicken cervical mucus; the copper IUD is toxic to sperm and ovum; barriers block sperm.",
        options: [
          { t: "They suppress ovulation and thicken cervical mucus so sperm cannot pass", ok: true, why: "The chapter's mechanism for hormonal methods.", ref: "WHO FP Handbook" },
          { t: "They cause an abortion each month", ok: false, why: "They prevent ovulation and fertilisation." },
          { t: "They kill sperm like copper does", ok: false, why: "That is the copper IUD's mechanism." },
          { t: "They make her permanently infertile", ok: false, why: "Fertility returns after stopping (later with DMPA)." }
        ] },
      { type: "choose", tag: "Emergency", scene: "<p><b>A 19-year-old</b> had unprotected sex 3 days ago and does not want to be pregnant. BMI 24, no medicines.</p>", q: "What do you offer?", sec: "manage",
        teach: "Emergency contraception: copper IUD within 5 days (most effective, and continues as contraception) or levonorgestrel 1.5 mg (3 mg if BMI over 30 or on enzyme inducers); then start an ongoing method.",
        options: [
          { t: "Copper IUD within 5 days, or levonorgestrel 1.5 mg now; then start an ongoing method", ok: true, why: "Both work at 3 days; the IUD is most effective and gives ongoing protection.", ref: "WHO MEC; WHO FP Handbook" },
          { t: "Too late after 72 hours: nothing can be done", ok: false, harm: 15, pit: "ec-late", why: "The copper IUD works up to 5 days." },
          { t: "Levonorgestrel 15 mg", ok: false, harm: 20, why: "Tenfold the single 1.5 mg dose." },
          { t: "Wait for a pregnancy test in 3 weeks", ok: false, harm: 15, pit: "ec-late", why: "Emergency contraception must be given now." }
        ] },
      { type: "choose", tag: "TB treatment", scene: "<p><b>A 28-year-old on the pill</b> starts rifampicin-based TB treatment.</p>", q: "What should she use?", sec: "ddx",
        teach: "Rifampicin, carbamazepine, phenytoin and efavirenz reduce the COC, POP and implant: choose DMPA or an IUD. Dolutegravir has no interaction.",
        options: [
          { t: "Switch to DMPA or an IUD", ok: true, why: "Their effect is not reduced by rifampicin.", ref: "WHO MEC 5th ed" },
          { t: "Continue the same pill", ok: false, harm: 15, pit: "interaction", why: "Rifampicin makes the pill unreliable." },
          { t: "Switch to the progestogen-only pill", ok: false, harm: 15, pit: "interaction", why: "The POP is also weakened by rifampicin." },
          { t: "An implant", ok: false, harm: 10, pit: "interaction", why: "Implant efficacy is also reduced by enzyme inducers." }
        ] },
      { type: "choose", tag: "Eligibility", scene: "<p><b>A 37-year-old</b> who smokes 15 cigarettes a day asks for the combined pill.</p>", q: "What is right?", sec: "glance",
        teach: "Check MEC before the COC: smoking at 35 or older, migraine with aura, raised BP and the early postpartum period make it unsafe (VTE and stroke risk).",
        options: [
          { t: "Not the combined pill: offer an implant, IUD, DMPA or POP, and support stopping smoking", ok: true, why: "Smoking at 35 or over raises cardiovascular risk with oestrogen.", ref: "WHO MEC 5th ed" },
          { t: "Combined pill is fine at any age", ok: false, harm: 20, why: "Oestrogen plus smoking over 35 raises the risk of stroke and clots." },
          { t: "Combined pill if she promises to cut down", ok: false, harm: 15, why: "Eligibility depends on smoking, not intentions." },
          { t: "No contraception: she is near menopause", ok: false, harm: 10, why: "Pregnancy is still possible at 37." }
        ] }
    ],
    debrief: `<ul><li><b>Reasonably sure not pregnant:</b> e.g. fully breastfeeding, no periods, under 6 months; or no sex since last period.</li>
      <li><b>Breastfeeding 6 weeks–6 months:</b> implant, IUD, DMPA, POP; no combined pill until 6 months.</li>
      <li><b>DMPA 150 mg IM every 12 weeks</b> (+4 weeks grace). Quick start + condoms 7 days (POP 2 days).</li>
      <li><b>EC:</b> copper IUD within 5 days or levonorgestrel 1.5 mg (3 mg if BMI over 30 or enzyme inducers).</li>
      <li><b>Enzyme inducers</b> → DMPA or IUD. <b>No COC</b> if smoker 35+, migraine with aura, high BP.</li></ul>`
  });

  /* ===================== 2. Functional constipation in a child ===================== */
  add({
    id: "constipation-hiding", chapter: "constipation-child", chapterTitle: "Constipation in Children",
    title: "She hides behind the curtain", teaser: "A 4-year-old passes hard, painful stools twice a week and soils her pants. Her parents are cross with her.", specialty: "Paediatrics", hue: 35, level: 1, diff: 1, band: 1,
    badge: "Months Not Days", diagnosis: "Functional constipation with faecal impaction and overflow soiling",
    patient: "Girl, 4 years, 16 kg", setting: "Thimphu paediatric OPD",
    vitals: { Temp: "36.8 °C", Weight: "16 kg" }, start: 60, target: 20,
    objectives: [
      { t: "Diagnose functional constipation and screen red flags", stages: [2, 8] },
      { t: "Disimpact, then give maintenance lactulose at the right dose", stages: [3, 4] },
      { t: "Continue treatment for months and support toileting without punishment", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "short-course", t: "Stopping laxatives after a few days: relapse is the rule." },
      { id: "punish", t: "Punishing a child for soiling." },
      { id: "dose-error", t: "A tenfold lactulose dose error." },
      { id: "miss-hirschsprung", t: "Missing Hirschsprung disease in constipation from birth." }
    ],
    intro: "<p>A 4-year-old girl (16 kg) passes <b>hard, painful stools twice a week</b>, hides behind the curtain when she needs to go, and <b>soils her pants</b>. Her parents are cross with her.</p>",
    stages: [
      { type: "history", q: "Ask her parents.", items: [
        { t: "When did it start? Meconium after birth?", a: "<b>Started at toilet training; meconium on day 1.</b>", k: "key", why: "Constipation from birth or delayed meconium suggests Hirschsprung disease.", sec: "glance" },
        { t: "Withholding, painful large stools, soiling?", a: "<b>Yes: hides, cries, then soils.</b>", k: "key", why: "Rome IV features: withholding, painful large stools, soiling.", sec: "glance" },
        { t: "Vomiting, distension, poor growth, leg weakness?", a: "None.", k: "key", why: "Red flags for an organic cause.", sec: "glance" },
        { t: "Diet, fluids, cow's milk?", a: "Lots of milk, little fruit or vegetables.", k: "ok", why: "Excess cow's milk and low fibre contribute.", sec: "manage" },
        { t: "Blood on the stool?", a: "A streak sometimes.", k: "ok", why: "A fissure from hard stools keeps the pain cycle going.", sec: "patho" },
        { t: "Her favourite toy", a: "A doll.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Firm faecal mass in the left lower abdomen.</b>", k: "key", why: "A palpable mass means impaction: disimpact first.", sec: "presentation" },
        { t: "Perianal inspection", a: "<b>Small anal fissure.</b>", k: "key", why: "A fissure causes painful stools and withholding.", sec: "presentation" },
        { t: "Lower spine and legs", a: "No sacral dimple or hair tuft; normal legs.", k: "key", why: "Spinal dysraphism is a red flag cause.", sec: "ddx" },
        { t: "Weight and height on the chart", a: "On the 50th centile.", k: "ok", why: "Faltering growth is a red flag.", sec: "glance" },
        { t: "Routine rectal examination", a: "—", k: "low", why: "Only if red flags; it distresses the child." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Hard painful stools twice a week, withholding, soiling, faecal mass, normal growth, no red flags. What is it?", sec: "glance",
        teach: "Rome IV functional constipation: two or more of infrequent, painful, large stools, withholding, impaction, soiling for 1 month. Painful stools → withholding → harder stools (vicious cycle).",
        options: [
          { t: "Functional constipation with impaction and overflow soiling", ok: true, why: "Meets Rome IV, with a mass and no red flags.", ref: "ESPGHAN/NASPGHAN 2014" },
          { t: "Hirschsprung disease", ok: false, why: "Meconium on day 1 and onset at toilet training argue against it." },
          { t: "Behaviour problem: she soils on purpose", ok: false, harm: 10, pit: "punish", why: "Soiling is overflow around impacted stool; she cannot control it." },
          { t: "Diarrhoea: give ORS", ok: false, harm: 10, why: "Overflow soiling can look like diarrhoea but needs disimpaction." }
        ] },
      { type: "choose", tag: "Disimpact", q: "How do you clear the impaction (Bhutan STG)?", sec: "manage", heal: 10,
        teach: "STG: glycerin suppository at night for 2–3 nights plus lactulose; then maintenance laxatives to a soft daily stool.",
        options: [
          { t: "Glycerin suppository at night for 2–3 nights, with lactulose", ok: true, why: "The STG disimpaction step.", ref: "Bhutan STG 2024 §12.4.2" },
          { t: "Surgery", ok: false, harm: 15, why: "Functional impaction is cleared medically." },
          { t: "No treatment: more fruit is enough", ok: false, harm: 10, why: "Diet alone cannot clear an impaction." },
          { t: "Loperamide", ok: false, harm: 20, why: "An antidiarrhoeal worsens constipation." }
        ] },
      { type: "choose", tag: "Dose", q: "She weighs 16 kg. What lactulose dose?", sec: "drugs", heal: 10,
        teach: "Lactulose 1–3 mL/kg/day (STG): 16 × 1 to 16 × 3 = 16–48 mL a day, adjusted to a soft daily stool.",
        options: [
          { t: "16–48 mL a day (1–3 mL/kg/day), adjusted to a soft daily stool", ok: true, why: "1–3 mL/kg × 16 kg gives 16–48 mL a day.", ref: "Bhutan STG 2024 §12.4.2" },
          { t: "160–480 mL a day", ok: false, harm: 25, pit: "dose-error", why: "Tenfold: 1–3 mL/kg × 16 kg is 16–48 mL." },
          { t: "1.6 mL a day", ok: false, harm: 5, why: "A tenth of the minimum dose; it will not work." },
          { t: "The adult dose", ok: false, harm: 10, why: "Children are dosed by weight." }
        ] },
      { type: "choose", tag: "How long?", q: "The STG lists lactulose for 3–5 days. How long should maintenance continue?", sec: "glance",
        teach: "International guidance continues maintenance for weeks to months, then weans slowly; short courses lead to relapse. (The STG's 3–5 days is a disimpaction-length course.)",
        options: [
          { t: "Months, not days: continue until a soft daily stool is routine, then wean slowly", ok: true, why: "The stretched rectum needs months to recover; short courses relapse.", ref: "ESPGHAN/NASPGHAN 2014" },
          { t: "Stop after 3 days once she passes stool", ok: false, harm: 15, pit: "short-course", why: "Relapse is almost certain with short courses." },
          { t: "Stop as soon as the soiling stops", ok: false, harm: 10, pit: "short-course", why: "Stopping early lets withholding return." },
          { t: "Laxatives cause addiction: avoid long use", ok: false, harm: 10, pit: "short-course", why: "Maintenance laxatives are safe for months." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does she withhold, and why does she soil?", sec: "patho",
        teach: "Painful hard stool (fissure) → withholding → rectum stretches → impaction, overflow soiling, even UTI. Breaking the cycle needs soft painless stools for long enough.",
        options: [
          { t: "Pain makes her withhold; the rectum stretches and fills, and soft stool leaks around the hard mass", ok: true, why: "The withholding cycle explains both behaviours.", ref: "Chapter pathophysiology" },
          { t: "She is lazy", ok: false, harm: 10, pit: "punish", why: "Withholding is a fear response to pain." },
          { t: "She has a weak anus from birth", ok: false, why: "Overflow from impaction causes the soiling." },
          { t: "It is caused by worms", ok: false, why: "Worms do not explain withholding and impaction." }
        ] },
      { type: "choose", tag: "Behaviour", multi: true, q: "Which behaviour measures help? Select all.", sec: "manage",
        teach: "Toilet sits after meals, a footstool, a star chart and rewards, no punishment; fluids, fruit and vegetables; avoid excess cow's milk; treat the fissure; review in 2–4 weeks.",
        options: [
          { t: "Toilet sits for a few minutes after meals with a footstool", ok: true, why: "Uses the natural gut reflex after meals.", ref: "Chapter management" },
          { t: "A star chart and praise for sitting", ok: true, why: "Rewards build the routine." },
          { t: "More fruit, vegetables and water; less cow's milk", ok: true, why: "Diet supports softer stools." },
          { t: "Scold her when she soils", ok: false, harm: 15, pit: "punish", why: "Punishment increases fear and withholding." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>A 3-month-old</b> has been constipated since birth, passed meconium only on day 3, and has a distended abdomen with vomiting.</p>", q: "What must you think of?", sec: "ddx",
        teach: "Red flags: constipation from birth, delayed meconium, distension with vomiting, neurological signs, faltering growth. Hirschsprung disease needs a rectal biopsy — refer.",
        options: [
          { t: "Hirschsprung disease: refer for surgical assessment and rectal biopsy", ok: true, why: "Delayed meconium, onset from birth and distension with vomiting.", ref: "ESPGHAN/NASPGHAN 2014" },
          { t: "Functional constipation: lactulose", ok: false, harm: 20, pit: "miss-hirschsprung", why: "Red flags exclude functional constipation." },
          { t: "Change the formula and review in a month", ok: false, harm: 20, pit: "miss-hirschsprung", why: "Delay risks enterocolitis." },
          { t: "Glycerin suppository at home", ok: false, harm: 15, pit: "miss-hirschsprung", why: "This needs referral, not home treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Rome IV:</b> 2+ of infrequent, painful, large stools, withholding, impaction, soiling for 1 month.</li>
      <li><b>Red flags:</b> from birth, delayed meconium, distension + vomiting, neuro signs, faltering growth.</li>
      <li><b>Disimpact:</b> glycerin suppository nightly 2–3 nights; <b>lactulose 1–3 mL/kg/day</b> (16–48 mL for 16 kg).</li>
      <li><b>Continue for months</b> and wean slowly (STG lists 3–5 days; short courses relapse).</li>
      <li><b>Toilet sits, footstool, rewards — never punishment.</b></li></ul>`
  });

  /* ===================== 3. Acute urticaria ===================== */
  add({
    id: "urticaria-ibuprofen", chapter: "urticaria", chapterTitle: "Urticaria (hives) and angioedema — all ages",
    title: "Hives after the painkiller", teaser: "Itchy wheals moving around a young woman's body since she started ibuprofen. Is this dangerous?", specialty: "Dermatology", hue: 355, level: 1, diff: 1, band: 1,
    badge: "Airway First", diagnosis: "Acute urticaria triggered by an NSAID",
    patient: "Woman, 26 years, shopkeeper", setting: "District hospital OPD, Bumthang",
    vitals: { BP: "118/76", Pulse: "84", SpO2: "99%" }, start: 60, target: 20,
    objectives: [
      { t: "Exclude anaphylaxis first, then diagnose acute urticaria", stages: [2, 3] },
      { t: "Remove the trigger and give a daily non-sedating antihistamine", stages: [4, 5] },
      { t: "Treat anaphylaxis and ACE-inhibitor angioedema correctly", stages: [6, 7] },
      { t: "Manage chronic urticaria step by step", stages: [8] }
    ],
    pitfalls: [
      { id: "miss-anaphylaxis", t: "Treating airway swelling or low BP with an antihistamine instead of IM adrenaline." },
      { id: "topical", t: "Topical steroids or antihistamine creams for urticaria." },
      { id: "long-steroid", t: "Long or repeated systemic steroid courses." },
      { id: "ace-antihistamine", t: "Relying on antihistamines for ACE-inhibitor angioedema." }
    ],
    intro: "<p>A 26-year-old has had <b>itchy raised wheals</b> that come and go over her trunk and arms for 2 days. She started <b>ibuprofen</b> for a toothache 3 days ago.</p>",
    stages: [
      { type: "history", q: "Ask the safety questions first.", items: [
        { t: "Breathing difficulty, wheeze, throat or tongue swelling, faintness, vomiting?", a: "<b>None.</b>", k: "key", why: "Any of these means anaphylaxis: IM adrenaline.", sec: "glance" },
        { t: "New medicines, foods, stings?", a: "<b>Ibuprofen 3 days ago.</b>", k: "key", why: "NSAIDs are a common trigger.", sec: "glance" },
        { t: "How long does each wheal last? Bruising?", a: "<b>Each fades within hours, no bruising.</b>", k: "key", why: "Wheals over 24 hours with bruising suggest urticarial vasculitis.", sec: "presentation" },
        { t: "Infections: cold, dental, stomach?", a: "A decayed tooth.", k: "ok", why: "Infections, including dental caries, can trigger urticaria.", sec: "glance" },
        { t: "ACE inhibitor or family history of swelling?", a: "No.", k: "ok", why: "Angioedema without wheals may be bradykinin-mediated.", sec: "overview" },
        { t: "Her shop's opening hours", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Lips, tongue, throat; listen to the chest", a: "<b>No swelling; chest clear.</b>", k: "key", why: "Airway and breathing first.", sec: "glance" },
        { t: "Skin", a: "<b>Raised red itchy wheals on trunk and arms, changing position.</b>", k: "key", why: "Transient migrating wheals are urticaria.", sec: "presentation" },
        { t: "Blood pressure and pulse", a: "118/76, 84.", k: "key", why: "Low BP would mean anaphylaxis.", sec: "glance" },
        { t: "Teeth", a: "A decayed molar.", k: "ok", why: "A possible infection trigger; needs dental care.", sec: "glance" },
        { t: "Skin biopsy", a: "—", k: "low", why: "Not needed for acute urticaria." }
      ] },
      { type: "choose", tag: "Danger first", q: "Is this anaphylaxis?", sec: "glance",
        teach: "Breathing difficulty, wheeze, stridor, low blood pressure, vomiting, or tongue or throat swelling with hives = anaphylaxis: IM adrenaline. Skin-only hives are not anaphylaxis.",
        options: [
          { t: "No: skin only, with normal airway, breathing and blood pressure", ok: true, why: "No airway, breathing, circulation or gut involvement.", ref: "Merck (EAACI guideline)" },
          { t: "Yes: give adrenaline to everyone with hives", ok: false, harm: 5, why: "Adrenaline is for anaphylaxis signs, not skin-only hives." },
          { t: "Cannot tell without blood tests", ok: false, why: "Anaphylaxis is a clinical diagnosis." },
          { t: "Hives never become dangerous", ok: false, harm: 10, why: "Hives can be the first sign of anaphylaxis: always check." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Two days of migrating itchy wheals after ibuprofen. What is it?", sec: "overview",
        teach: "Acute urticaria (under 6 weeks): itchy wheals lasting 30 minutes to 24 hours that move around, usually type I hypersensitivity to drugs, foods, stings or infections. Acute urticaria usually needs no blood test.",
        options: [
          { t: "Acute urticaria, probably triggered by ibuprofen", ok: true, why: "Typical wheals under 6 weeks with a likely trigger.", ref: "Bhutan STG 2024 §16.2.6; Merck" },
          { t: "Chronic spontaneous urticaria", ok: false, why: "Chronic means over 6 weeks." },
          { t: "Scabies", ok: false, why: "No burrows; wheals come and go within hours." },
          { t: "Urticarial vasculitis", ok: false, why: "Wheals fade within hours without bruising." }
        ] },
      { type: "choose", tag: "Treat", q: "What is the treatment?", sec: "manage", heal: 15,
        teach: "Stop the trigger; cetirizine 10 mg once daily, taken every day until settled (twice daily if not controlled); cool baths, loose clothing, calamine for comfort. Topical steroids and topical antihistamines do not help; oral steroid only as a short course for severe flares.",
        options: [
          { t: "Stop ibuprofen (paracetamol for the toothache), cetirizine 10 mg every day until settled, calamine and cool baths", ok: true, why: "Removes the trigger and blocks histamine daily.", ref: "Bhutan STG 2024 §16.2.6" },
          { t: "Steroid cream on the wheals", ok: false, harm: 5, pit: "topical", why: "Topical steroids do not help urticaria." },
          { t: "Prednisolone for a month", ok: false, harm: 15, pit: "long-steroid", why: "Only short courses for severe flares." },
          { t: "Keep taking ibuprofen and add cetirizine", ok: false, harm: 10, why: "The trigger must be stopped." }
        ] },
      { type: "choose", tag: "Why itch?", q: "What causes the wheals?", sec: "patho",
        teach: "A trigger activates mast cells, which release histamine and other mediators. Superficial dermal oedema makes a wheal; deeper swelling in the dermis or subcutis is angioedema (lips, tongue, larynx, gut).",
        options: [
          { t: "Mast cells release histamine, causing fluid to leak into the skin (wheal) or deeper tissue (angioedema)", ok: true, why: "That is why antihistamines work for histamine-mediated hives.", ref: "Chapter pathophysiology" },
          { t: "Bacteria in the skin", ok: false, why: "Urticaria is mast-cell mediated, not infection of the skin." },
          { t: "Dirty clothes", ok: false, why: "Hygiene is not the cause." },
          { t: "A fungal infection", ok: false, why: "Fungal infection gives scaly rings, not migrating wheals." }
        ] },
      { type: "choose", tag: "Anaphylaxis", scene: "<p><b>A 30-year-old</b> stung by a bee has hives, a swollen tongue, wheeze and BP 82/50.</p>", q: "What first?", sec: "glance",
        teach: "Hives with airway, breathing or circulation involvement is anaphylaxis: IM adrenaline first; antihistamines are only add-ons. Admit; supply an auto-injector on discharge.",
        options: [
          { t: "IM adrenaline into the thigh now, oxygen, call for help, then admit", ok: true, why: "Adrenaline reverses airway swelling, bronchospasm and shock.", ref: "Merck (EAACI); chapter emergency" },
          { t: "Cetirizine and observe", ok: false, harm: 30, pit: "miss-anaphylaxis", why: "Antihistamines cannot treat airway swelling or shock." },
          { t: "IV hydrocortisone alone", ok: false, harm: 25, pit: "miss-anaphylaxis", why: "Steroids act too slowly; adrenaline comes first." },
          { t: "Calamine and reassurance", ok: false, harm: 30, pit: "miss-anaphylaxis", why: "This is a life-threatening emergency." }
        ] },
      { type: "choose", tag: "No wheals", scene: "<p><b>A 60-year-old on enalapril</b> has a swollen lip and tongue, no hives, no itch.</p>", q: "What is different here?", sec: "overview",
        teach: "Angioedema without wheals is often bradykinin-mediated (ACE inhibitors, hereditary): antihistamines do not work and the airway is at risk. Stop the ACE inhibitor, watch the airway, refer urgently.",
        options: [
          { t: "Likely ACE-inhibitor angioedema: stop enalapril for good, protect the airway, urgent referral", ok: true, why: "Bradykinin swelling does not respond to antihistamines and can block the airway.", ref: "Merck (EAACI)" },
          { t: "Cetirizine and continue enalapril", ok: false, harm: 25, pit: "ace-antihistamine", why: "Antihistamines do not work here, and the drug must stop." },
          { t: "Steroid cream on the lip", ok: false, harm: 15, pit: "topical", why: "Useless and delays airway care." },
          { t: "Switch to another ACE inhibitor", ok: false, harm: 20, pit: "ace-antihistamine", why: "All ACE inhibitors can cause it." }
        ] },
      { type: "choose", tag: "Chronic", scene: "<p><b>A 35-year-old</b> has had hives most days for 10 weeks with no clear trigger; cetirizine 10 mg daily helps only partly.</p>", q: "What next?", sec: "manage",
        teach: "Chronic spontaneous urticaria (over 6 weeks): CBC, ESR, CRP; daily second-generation antihistamine, increased up to 4 times the standard dose; specialist for omalizumab or ciclosporin. Avoid long-term steroids and daytime sedating antihistamines.",
        options: [
          { t: "Check CBC, ESR, CRP; increase cetirizine (up to 4 times the standard dose) taken daily; explain it lasts months", ok: true, why: "The stepwise approach for chronic spontaneous urticaria.", ref: "Merck (EAACI); Bhutan STG 2024 §16.2.6" },
          { t: "Monthly prednisolone courses", ok: false, harm: 15, pit: "long-steroid", why: "Repeated steroids cause serious side effects." },
          { t: "Chlorpheniramine during the day", ok: false, harm: 5, why: "Sedating antihistamines in the daytime are avoided." },
          { t: "Extensive allergy tests for everyone", ok: false, why: "Tests are guided by the history." }
        ] }
    ],
    debrief: `<ul><li><b>Airway first:</b> breathing, tongue/throat swelling, low BP or vomiting = anaphylaxis → IM adrenaline.</li>
      <li><b>Acute urticaria</b> (under 6 weeks): stop the trigger, cetirizine 10 mg daily (BD if needed); no tests usually.</li>
      <li><b>Not useful:</b> topical steroids/antihistamines. Oral steroid only short courses for severe flares.</li>
      <li><b>Angioedema without wheals</b> (ACE inhibitor): antihistamines fail; stop the drug, guard the airway.</li>
      <li><b>Chronic</b> (over 6 weeks): CBC/ESR/CRP; daily antihistamine up to 4× dose; specialist after.</li></ul>`
  });
})();
