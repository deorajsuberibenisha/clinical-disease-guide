/* Clinical Quest cases, set 291 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — maternal and newborn
   quality. A PPH death review (oxytocin 10 IU IM for every birth, WHO first-response bundle with tranexamic acid
   1 g within 3 h, measured blood loss, condom tamponade, early escalation), an eclampsia audit (MgSO4 Pritchard at
   every level, monitoring and calcium gluconate, severe BP treated within the hour, 24 h postpartum), newborn
   resuscitation readiness (check the bag before every birth, ventilate by 60 s with air, no routine suction, no
   cooling after HELIX), NICU antibiotic practice (ampicillin + once-daily gentamicin by weight, stop at 36–48 h,
   cefotaxime not ceftriaxone) and maternal sepsis (prophylaxis only for WHO indications, ampicillin + gentamicin +
   metronidazole, antibiotics before evacuation). Every finding, threshold and dose is taken from the named chapter. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. PPH death review ===================== */
  add({
    id: "hod-pph-death-review-bundle-txa-measure", chapter: "pph-preg", chapterTitle: "Postpartum Haemorrhage — Pregnancy",
    title: "A maternal death review", teaser: "A 28-year-old died of postpartum haemorrhage at a district hospital 3 hours after a normal birth. You chair the maternal death review. The notes say 'bleeding moderate' twice, oxytocin was given 40 minutes after birth, no tranexamic acid was given, and the transfer started 2 hours after the bleeding began.", specialty: "Obstetrics / Leadership", hue: 350, level: 3, diff: 5, band: 7,
    badge: "Measure, Don't Guess", diagnosis: "Preventable PPH death: late uterotonic, no bundle, visual estimation, delayed escalation",
    patient: "Maternal death review (woman, 28)", setting: "Dzongkhag maternal death review",
    vitals: { "Oxytocin": "40 min after birth", TXA: "not given", "Blood loss": "'moderate' (estimated)", Transfer: "2 h after bleeding" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Until the system is fixed, the next woman faces the same delays." },
    objectives: [
      { t: "Find the failures", stages: [3, 4] },
      { t: "Fix the clinical system", stages: [5, 6] },
      { t: "Run the review well", stages: [7] }
    ],
    pitfalls: [
      { id: "blame", t: "Blaming individuals instead of fixing the system." },
      { id: "bundle", t: "Wrong drugs or timing in the PPH bundle." }
    ],
    intro: "<p><b>A PPH death after a normal birth</b>: late oxytocin, no tranexamic acid, guessed blood loss, slow transfer.</p>",
    stages: [
      { type: "history", q: "Review the case.", hint: "Each step takes about 1 minute.", items: [
        { t: "Read the partograph and third-stage notes", a: "<b>Normal labour; placenta complete; oxytocin given at 40 minutes; no uterine tone checks recorded.</b>", k: "key", min: 1, why: "Active management needs oxytocin within a minute and tone checks every 15 minutes for 2 hours.", sec: "manage" },
        { t: "Talk to the staff on duty", a: "<b>One midwife for three women; oxytocin in a warm drawer; no TXA on the ward; nobody knew who to call.</b>", k: "key", min: 1, why: "Staffing, cold chain, stock and escalation routes are system causes.", sec: "manage" }
      ] },
      { type: "exam", q: "Inspect the labour room.", hint: "Each step takes about 1 minute.", items: [
        { t: "PPH trolley and fridge", a: "<b>No condom catheter kit; oxytocin stored out of the fridge; no calibrated drapes to measure loss.</b>", k: "key", min: 1, why: "Missing tamponade kits, broken cold chain and no measurement tools are fixable.", sec: "drugs" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Last 6 months: PPH cases and bundle use", tier: 1, tat: 60, a: "<b>11 PPHs; TXA given in 2; measured loss in none; time to first uterotonic over 10 minutes in 8.</b>", k: "key", why: "Audit data show whether this was a one-off or a system pattern.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Recognition", q: "Why was the PPH recognised late?", sec: "pearls",
        teach: "Measure blood loss: eyes underestimate by a third to a half. Waiting for BP to fall means late recognition — use shock index and measured loss. PPH is 500 mL or more after birth, or any bleeding causing shock.",
        options: [
          { t: "Blood loss was estimated by eye, which underestimates by a third to a half, and nobody used shock index", ok: true, why: "Visual estimation and waiting for hypotension are classic causes of late action.", ref: "WHO 2023; pph-preg chapter" },
          { t: "Recognition was fine; she just bled unexpectedly", ok: false, harm: 10, why: "The record shows repeated 'moderate' estimates without measurement." },
          { t: "The midwife was careless and should be punished", ok: false, harm: 15, pit: "blame", why: "Blame hides system causes such as staffing and missing tools." },
          { t: "BP was normal, so the bleeding was not serious", ok: false, harm: 15, why: "BP falls late; normal BP does not mean safe." }
        ] },
      { type: "choose", tag: "Bundle", q: "What should the first response have been?", sec: "manage",
        teach: "WHO bundle, started together: call for help; uterine massage; oxytocin 10 IU IM or slow IV then infusion (STG 20 IU in 500 mL); tranexamic acid 1 g IV over 10 minutes within 3 hours of birth, repeated after 30 minutes if needed; warmed crystalloid; examine the genital tract; escalate.",
        options: [
          { t: "Massage, oxytocin 10 IU then infusion, tranexamic acid 1 g IV within 3 hours, fluids, genital tract check and escalation — together", ok: true, why: "The bundle works when all steps start at once.", ref: "WHO 2023; WOMAN trial; STG §11.11" },
          { t: "Oxytocin alone, then wait and see", ok: false, harm: 20, pit: "bundle", why: "Waiting after one drug delays TXA, fluids and escalation." },
          { t: "Tranexamic acid 10 g IV", ok: false, harm: 20, pit: "bundle", why: "That is a tenfold overdose." },
          { t: "Tranexamic acid only after 6 hours if still bleeding", ok: false, harm: 20, pit: "bundle", why: "TXA works only if given within 3 hours of birth." }
        ] },
      { type: "choose", tag: "Prevention", multi: true, q: "System fixes — select all.", sec: "manage",
        teach: "Active management of the third stage for every birth: oxytocin 10 IU IM within a minute, controlled cord traction, tone checks every 15 minutes for 2 hours. Oxytocin needs the cold chain. Uterine balloon tamponade (condom over a Foley, 300–500 mL saline) buys time.",
        options: [
          { t: "Oxytocin 10 IU IM within a minute of every birth, with tone checks every 15 minutes for 2 hours", ok: true, why: "Active management prevents most PPH.", ref: "WHO; STG §11.11" },
          { t: "Keep oxytocin in the fridge (cold chain) and tranexamic acid on every PPH trolley", ok: true, why: "Heat-damaged oxytocin fails; TXA must be at hand.", ref: "pph-preg chapter (drugs)" },
          { t: "Stock condom-catheter tamponade kits and measure blood loss with calibrated drapes", ok: true, why: "Mechanical control and measurement save time and lives.", ref: "pph-preg chapter" },
          { t: "Give oxytocin only if bleeding starts", ok: false, harm: 20, pit: "bundle", why: "Prevention means oxytocin for every birth." }
        ] },
      { type: "choose", tag: "Escalation", q: "What escalation rule should the hospital adopt?", sec: "pearls",
        teach: "Delaying surgery or transfer causes death from exsanguination — escalate early. Bleeding with a firm uterus: look for tears. Shock out of proportion to visible blood: concealed bleeding. Bleeding during transfer: bimanual or aortic compression, balloon tamponade.",
        options: [
          { t: "A red-alert call with named roles, early transfer decision, and compression or tamponade during transfer", ok: true, why: "Clear escalation and mechanical control prevent delays that kill.", ref: "pph-preg chapter (pearls, scenarios)" },
          { t: "Transfer only after all drugs have failed for 2 hours", ok: false, harm: 20, why: "This is the delay that cost this woman's life." },
          { t: "Keep repeating uterotonics even when the uterus is firm", ok: false, harm: 15, pit: "bundle", why: "A firm uterus with bleeding means trauma; uterotonics won't help." },
          { t: "Give ergometrine to every woman with PPH including pre-eclampsia", ok: false, harm: 20, pit: "bundle", why: "Ergometrine in pre-eclampsia risks stroke." }
        ] },
      { type: "choose", tag: "Review", q: "How do you run the review itself?", sec: "glance",
        teach: "Almost every death is preventable when the team recognises bleeding early and acts as one. A review aims at system learning: drills, stock, staffing and audit.",
        options: [
          { t: "No-blame system review, action plan with owners and dates, PPH drills, and re-audit of bundle use in 3 months", ok: true, why: "System learning and re-audit change outcomes; blame does not.", ref: "WHO 2023; pph-preg chapter" },
          { t: "Suspend the midwife and close the review", ok: false, harm: 20, pit: "blame", why: "Blame stops learning and staff stop reporting." },
          { t: "File the report without an action plan", ok: false, harm: 15, why: "A review without actions changes nothing." },
          { t: "Keep the findings secret from staff", ok: false, harm: 15, why: "Staff need the lessons to change practice." }
        ] }
    ],
    debrief: `<ul><li>PPH: <b>≥500 mL</b> (≥1000 mL caesarean) or any bleeding with shock; <b>measure loss</b> — eyes underestimate by ⅓–½; shock index.</li>
      <li>Every birth: <b>oxytocin 10 IU IM within a minute</b>, tone checks every 15 min for 2 h; cold chain.</li>
      <li>WHO bundle together: massage, oxytocin, <b>TXA 1 g IV within 3 h</b>, fluids, genital tract check, escalate.</li>
      <li>Tamponade kits, drills, early transfer; no-blame review with re-audit.</li></ul>`
  });

  /* ===================== 2. Eclampsia audit ===================== */
  add({
    id: "hod-eclampsia-audit-mgso4-pritchard-bhu", chapter: "preeclampsia-preg", chapterTitle: "Pre-eclampsia & Eclampsia — Pregnancy",
    title: "Diazepam for an eclamptic fit", teaser: "An audit of 8 eclampsia cases in your region shows diazepam given instead of magnesium in 5, severe BP of 170/115 left for 3 hours in 3, magnesium stopped at delivery in 2, and two BHUs with no magnesium sulphate at all. One woman had a postpartum fit on day 2.", specialty: "Obstetrics / Leadership", hue: 300, level: 3, diff: 5, band: 7,
    badge: "Magnesium Within Reach", diagnosis: "Regional eclampsia care gaps: magnesium, severe BP, postpartum care",
    patient: "Regional obstetric services", setting: "Regional referral hospital and BHUs",
    vitals: { "Eclampsia cases": "8", Diazepam: "5", "BP untreated >1 h": "3", "BHUs without MgSO4": "2" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each eclamptic woman treated with the wrong drug risks stroke, more fits and death." },
    objectives: [
      { t: "The right anticonvulsant", stages: [3, 4] },
      { t: "Severe BP and postpartum care", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "diaz", t: "Diazepam or phenytoin instead of magnesium." },
      { id: "bp", t: "Delayed or excessive BP lowering." }
    ],
    intro: "<p><b>Eclampsia audit</b>: diazepam instead of magnesium, untreated severe BP, magnesium stopped at delivery.</p>",
    stages: [
      { type: "history", q: "Review the audit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why was diazepam used?", a: "<b>No magnesium at two BHUs; staff afraid of magnesium without an infusion pump.</b>", k: "key", min: 1, why: "The IM part of the Pritchard regimen needs no pump.", sec: "scenarios" },
        { t: "Why was BP left at 170/115?", a: "<b>Staff waited for proteinuria results before treating.</b>", k: "key", min: 1, why: "Severe BP is treated within the hour regardless of proteinuria.", sec: "pearls" }
      ] },
      { type: "exam", q: "Visit a BHU.", hint: "Each step takes about 1 minute.", items: [
        { t: "Check the eclampsia box", a: "<b>No MgSO4 50%; no calcium gluconate; reflex hammer missing.</b>", k: "key", min: 1, why: "Magnesium, its antidote and monitoring tools must be together.", sec: "drugs" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Outcomes of the 8 cases", tier: 1, tat: 60, a: "<b>2 recurrent fits on diazepam; 1 stroke with BP 180/120; 1 postpartum fit after magnesium stopped at delivery.</b>", k: "key", why: "Outcomes link each gap to harm.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Anticonvulsant", q: "What is the standard for eclampsia?", sec: "manage",
        teach: "Magnesium, not diazepam or phenytoin, for eclampsia. STG Pritchard loading: 4 g IV over 5 minutes + 5 g IM into each buttock (10 g IM), then 5 g IM 4-hourly; recurrent fit 2 g IV over 5 minutes. Diazepam only if magnesium is not available.",
        options: [
          { t: "Magnesium sulphate Pritchard: 4 g IV over 5 minutes plus 5 g IM in each buttock, then 5 g IM 4-hourly", ok: true, why: "Magnesium prevents recurrent fits better than diazepam or phenytoin.", ref: "WHO 2011; STG §11.5" },
          { t: "Diazepam 10 mg IV for every fit", ok: false, harm: 20, pit: "diaz", why: "Diazepam is only a fallback when magnesium is unavailable." },
          { t: "Phenytoin loading", ok: false, harm: 20, pit: "diaz", why: "Phenytoin is inferior to magnesium for eclampsia." },
          { t: "Magnesium 40 g IV loading", ok: false, harm: 25, why: "That is a tenfold overdose and would stop her breathing." }
        ] },
      { type: "choose", tag: "Safety", q: "How do staff give magnesium safely without a pump?", sec: "drugs",
        teach: "Seizure in labour at a BHU: MgSO4 loading dose — the IM component can be given without a pump. Monitor reflexes, RR ≥12, urine ≥100 mL/4 h. Breathing 10/min: stop magnesium, ventilate, calcium gluconate 10% 10 mL (1 g) IV over 10 minutes.",
        options: [
          { t: "Use the IM regimen, check reflexes, RR ≥12 and urine ≥100 mL/4 h before each dose, with calcium gluconate 1 g IV ready", ok: true, why: "The IM regimen needs no pump; checks and the antidote make it safe.", ref: "STG §11.5; WHO" },
          { t: "Avoid magnesium at BHUs altogether", ok: false, harm: 20, pit: "diaz", why: "The IM loading dose is the life-saver at a BHU before transfer." },
          { t: "Give magnesium without any monitoring", ok: false, harm: 20, why: "Toxicity is caught by reflexes, breathing and urine checks." },
          { t: "Keep calcium gluconate only at the referral hospital", ok: false, harm: 15, why: "The antidote must be wherever magnesium is given." }
        ] },
      { type: "choose", tag: "Severe BP", q: "What is the severe BP standard?", sec: "manage",
        teach: "Severe BP (160/110 or more): lower within 30–60 minutes to 140–150/90–100 with labetalol 20 mg IV then 40, 80, 80 mg every 10–30 minutes (max 220–300 mg), or nifedipine 10–20 mg orally repeated after 30 minutes (not sublingual), or hydralazine 5–10 mg IV. Don't wait for proteinuria; don't lower too far.",
        options: [
          { t: "Treat 160/110 or more within the hour (labetalol IV, oral nifedipine or hydralazine IV) to 140–150/90–100", ok: true, why: "Fast but not excessive lowering prevents stroke without fetal distress.", ref: "ISSHP 2021; NICE NG133; STG" },
          { t: "Wait for urine protein before treating", ok: false, harm: 20, pit: "bp", why: "Waiting caused the stroke in this audit." },
          { t: "Lower BP to 100/60 as fast as possible", ok: false, harm: 20, pit: "bp", why: "Lowering too far causes fetal distress." },
          { t: "Nifedipine capsule sublingually", ok: false, harm: 15, pit: "bp", why: "Nifedipine is given orally, not sublingually." }
        ] },
      { type: "choose", tag: "Postpartum", q: "When should magnesium stop?", sec: "manage",
        teach: "Continue magnesium 24 hours after delivery or the last fit. Eclampsia, stroke and pulmonary oedema risk continues for days and up to 6 weeks. Fit 5 days after birth: treat as eclampsia. Restrict IV fluid to about 80 mL/hour.",
        options: [
          { t: "Continue 24 hours after delivery or the last fit, with BP 4-hourly and restricted fluids", ok: true, why: "Postpartum eclampsia occurs; stopping at delivery caused a fit in this audit.", ref: "STG §11.5; WHO" },
          { t: "Stop at delivery because the placenta is out", ok: false, harm: 20, why: "Fits can occur after birth." },
          { t: "Continue magnesium for 2 weeks", ok: false, harm: 10, why: "24 hours is the standard duration." },
          { t: "Run IV fluids freely to protect the kidneys", ok: false, harm: 15, why: "Free fluids cause pulmonary oedema; restrict to about 80 mL/hour." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention and system actions — select all.", sec: "manage",
        teach: "Aspirin 150 mg at night from 12–16 weeks to 36 weeks if one high-risk or two moderate-risk factors (STG); calcium 1.5–2 g daily from 20 weeks where dietary calcium is low (WHO). MgSO4 50% is on the NEML at NRH/RRH/DH.",
        options: [
          { t: "Aspirin 150 mg at night from 12–16 weeks to 36 weeks for women at risk", ok: true, why: "Aspirin reduces pre-eclampsia in high-risk women.", ref: "STG §11.5" },
          { t: "An eclampsia box (MgSO4, calcium gluconate, reflex hammer, chart) at every birthing facility, with drills", ok: true, why: "Drugs and skills at hand turn guidelines into practice.", ref: "preeclampsia-preg chapter" },
          { t: "Calcium 1.5–2 g daily from 20 weeks where dietary calcium is low", ok: true, why: "WHO recommends calcium supplementation in low-intake settings.", ref: "WHO" },
          { t: "Aspirin 1.5 g daily", ok: false, harm: 20, why: "That is a tenfold overdose." }
        ] }
    ],
    debrief: `<ul><li><b>Magnesium, not diazepam or phenytoin</b>: Pritchard 4 g IV + 5 g IM each buttock, then 5 g IM 4-hourly; IM needs no pump.</li>
      <li>Check reflexes, <b>RR ≥12, urine ≥100 mL/4 h</b>; antidote calcium gluconate 1 g IV.</li>
      <li>Severe BP ≥160/110 <b>within the hour</b> to 140–150/90–100; don't wait for proteinuria; nifedipine oral not sublingual.</li>
      <li>Magnesium 24 h after delivery; fluids ~80 mL/h; aspirin 150 mg 12–16 → 36 weeks; eclampsia boxes and drills.</li></ul>`
  });

  /* ===================== 3. Newborn resuscitation ===================== */
  add({
    id: "hod-nrp-readiness-bag-check-air-no-suction", chapter: "asphyxia-child", chapterTitle: "Newborn Resuscitation & Birth Asphyxia",
    title: "The bag that didn't inflate", teaser: "A term baby was born not breathing at a district hospital. The bag had a cracked valve, the only mask was too big, the nurse suctioned for 2 minutes before ventilating, and oxygen at 100% was used. The baby now has seizures. A doctor wants to start cooling with ice packs.", specialty: "Neonatology / Leadership", hue: 190, level: 3, diff: 5, band: 7,
    badge: "Check the Bag Every Birth", diagnosis: "Newborn resuscitation system failure (equipment, sequence, oxygen)",
    patient: "Newborn resuscitation service", setting: "District hospital labour room and SCBU",
    vitals: { Bag: "cracked valve", Mask: "only size 2", "Time to first breath": "4 min", Oxygen: "100%" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every birth until the equipment and drills are fixed risks another asphyxiated baby." },
    objectives: [
      { t: "Fix readiness", stages: [3] },
      { t: "Fix the sequence", stages: [4, 5, 6] },
      { t: "Post-resuscitation care", stages: [7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying ventilation (suction, rubbing, compressions first)." },
      { id: "cool", t: "Cooling or overheating an asphyxiated baby." }
    ],
    intro: "<p><b>A failed newborn resuscitation</b>: broken bag, wrong mask, long suction, 100% oxygen.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Reconstruct the first minutes", a: "<b>Suction and rubbing for 2 minutes; first breath given at 4 minutes; chest did not move for the first minute of bagging.</b>", k: "key", min: 1, why: "Ventilation by 60 seconds is the most important step; delays cause brain injury.", sec: "pearls" },
        { t: "When were the bag and masks last checked?", a: "<b>No checking routine; masks 0 and 1 lost months ago.</b>", k: "key", min: 1, why: "Check the bag before every birth; masks 0 and 1 are needed.", sec: "glance" }
      ] },
      { type: "exam", q: "Inspect the resuscitation corner.", hint: "Each step takes about 1 minute.", items: [
        { t: "Warmer, towels, suction, timer, UVC set", a: "<b>Warmer off; no timer; suction set at maximum; no UVC set; adrenaline 1 mg/mL but no syringes for dilution.</b>", k: "key", min: 1, why: "Preparation includes a warm surface, timer, safe suction and ready drugs.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Births needing bag-mask in the last year", tier: 1, tat: 60, a: "<b>About 3% of births; 4 needed compressions.</b>", k: "key", why: "About 3% of babies need bag-mask ventilation — every birth needs readiness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Readiness", multi: true, q: "Readiness standards — select all.", sec: "manage",
        teach: "Before every birth: warm room (25–28 °C), warmer on, warm towels, self-inflating bag with pop-off valve, masks size 0 and 1, suction at about 100 mmHg, timer, stethoscope; check the bag before every birth; team briefing.",
        options: [
          { t: "Check the bag and masks (sizes 0 and 1) before every birth", ok: true, why: "An untested bag or wrong mask means no inflation.", ref: "Bhutan IMNCI 2024; AHA 2025" },
          { t: "Warmer on, warm towels and a timer ready before every birth", ok: true, why: "Warmth and timing are part of the first minute.", ref: "Bhutan IMNCI 2024" },
          { t: "Suction set to about 100 mmHg", ok: true, why: "Higher suction injures the airway.", ref: "asphyxia-child chapter" },
          { t: "Prepare equipment only once a baby is born flat", ok: false, harm: 15, pit: "delay", why: "Preparing after birth loses the golden minute." }
        ] },
      { type: "choose", tag: "Sequence", q: "What is the correct sequence for a baby not breathing?", sec: "glance",
        teach: "First 30 s: warm, dry, stimulate, position, clear secretions only if blocking. Golden minute: apnoea, gasping or HR under 100 → bag-mask with air (term) at 40–60/min, starting at 20–25 cmH₂O. No routine suction, even with meconium.",
        options: [
          { t: "Dry, warm, stimulate, position; if not breathing, bag-mask ventilation by 60 seconds at 40–60 breaths/min", ok: true, why: "Ventilation that moves the chest is the single most important step.", ref: "Bhutan IMNCI 2024; AHA 2025" },
          { t: "Suction for 2 minutes until the airway is completely clear, then ventilate", ok: false, harm: 20, pit: "delay", why: "Long suction delays ventilation and causes vagal bradycardia." },
          { t: "Start chest compressions first", ok: false, harm: 20, pit: "delay", why: "The newborn heart is starved of oxygen; ventilation comes first." },
          { t: "Hold the baby upside down and slap the back", ok: false, harm: 20, pit: "delay", why: "This wastes the golden minute and can injure the baby." }
        ] },
      { type: "choose", tag: "Oxygen", q: "What gas for a term baby?", sec: "pearls",
        teach: "Air for 35 weeks and over; 21–30% oxygen at 32–34 weeks; 30% or more under 32 weeks; 100% oxygen during compressions. 100% oxygen for a term baby carries higher mortality than air.",
        options: [
          { t: "Air for term babies, titrating oxygen to the SpO₂ table; 100% only during compressions", ok: true, why: "Starting with air for term babies saves lives.", ref: "Bhutan IMNCI 2024; AHA 2025" },
          { t: "100% oxygen for every baby from the start", ok: false, harm: 15, why: "100% oxygen for term babies increases mortality." },
          { t: "No ventilation if there is no oxygen", ok: false, harm: 25, pit: "delay", why: "Air is correct for term babies; ventilation matters more than oxygen." },
          { t: "Blow oxygen near the face without bagging", ok: false, harm: 20, pit: "delay", why: "An apnoeic baby needs ventilation, not free-flow oxygen." }
        ] },
      { type: "choose", tag: "Compressions", q: "When do compressions and adrenaline start?", sec: "manage",
        teach: "HR under 60 after 30 s of ventilation that moves the chest: compressions 3:1, 2-thumb technique, oxygen 100%. HR still under 60 after 30 s effective ventilation plus 60 s compressions: adrenaline 1:10,000 0.1–0.3 mL/kg IV/UVC (make: 1 mL of 1 mg/mL + 9 mL saline); ETT 0.5–1 mL/kg meanwhile.",
        options: [
          { t: "Compressions 3:1 if HR is under 60 after 30 s of effective ventilation; then adrenaline 1:10,000 0.1–0.3 mL/kg IV if still under 60", ok: true, why: "Fix ventilation first, then compressions, then adrenaline.", ref: "Bhutan IMNCI 2024; AHA 2025" },
          { t: "Adrenaline 1 mg/mL undiluted 1 mL/kg IV", ok: false, harm: 25, why: "That is 33 to 100 times the dose; dilute to 1:10,000 and give 0.1–0.3 mL/kg." },
          { t: "Sodium bicarbonate in the delivery room", ok: false, harm: 15, why: "No sodium bicarbonate in the delivery room (IMNCI)." },
          { t: "Compressions at 15:2 like adults", ok: false, harm: 15, why: "Newborn ratio is 3 compressions to 1 breath." }
        ] },
      { type: "choose", tag: "After", q: "The doctor wants to cool the seizing baby with ice packs. What do you say?", sec: "scenarios",
        teach: "Therapeutic cooling is not routine in Bhutan: HELIX found cooling increased deaths in South Asian units. Keep 36.5–37.5 °C, avoid fever; check glucose (treat under 45 mg/dL with 10% dextrose 2 mL/kg); phenobarbital 20 mg/kg for seizures; refer moderate–severe asphyxia to NICU.",
        options: [
          { t: "No cooling: keep 36.5–37.5 °C, check glucose, phenobarbital 20 mg/kg for seizures and refer to NICU", ok: true, why: "HELIX showed cooling increased deaths in units like ours; normothermia is the standard.", ref: "HELIX trial; Bhutan IMNCI 2024" },
          { t: "Cool with ice packs to 33 °C", ok: false, harm: 25, pit: "cool", why: "Cooling increased deaths in South Asian units (HELIX)." },
          { t: "Wrap tightly under a heater to 39 °C", ok: false, harm: 20, pit: "cool", why: "Fever worsens brain injury." },
          { t: "Prophylactic phenobarbital to every resuscitated baby", ok: false, harm: 15, why: "Phenobarbital is for seizures only, not prophylaxis (WHO)." }
        ] }
    ],
    debrief: `<ul><li><b>Check bag and masks 0 and 1 before every birth</b>; warmer, towels, timer, suction ~100 mmHg.</li>
      <li>Warm, dry, stimulate; <b>bag-mask by 60 s</b> at 40–60/min; <b>air for term</b>; no routine suction (even meconium).</li>
      <li>HR <60 after 30 s effective ventilation → compressions 3:1; then adrenaline <b>1:10,000 0.1–0.3 mL/kg</b> IV.</li>
      <li>After: 36.5–37.5 °C, <b>no cooling (HELIX)</b>, glucose ≥45 mg/dL, phenobarbital for seizures, refer.</li></ul>`
  });

  /* ===================== 4. NICU antibiotics ===================== */
  add({
    id: "hod-nicu-antibiotics-stop-48h-cefotaxime", chapter: "neosepsis-child", chapterTitle: "Neonatal Sepsis & Serious Infection in Young Infants",
    title: "Antibiotics for every baby, for weeks", teaser: "In the NICU, 18 of 22 babies are on antibiotics, many for 10–14 days despite negative blood cultures. Gentamicin is given 8-hourly 'like for children', ceftriaxone runs alongside calcium infusions, and there were two fungal sepsis cases last month.", specialty: "Neonatology / Leadership", hue: 220, level: 3, diff: 5, band: 7,
    badge: "Stop at Forty-Eight Hours", diagnosis: "NICU antibiotic overuse and dosing errors",
    patient: "A 22-cot NICU", setting: "Regional referral hospital",
    vitals: { "On antibiotics": "18 of 22", "Culture-positive": "3", Gentamicin: "8-hourly", "Fungal sepsis": "2 last month" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unneeded antibiotics cause NEC, fungal sepsis and resistance; wrong dosing causes toxicity." },
    objectives: [
      { t: "Right first-line drugs and doses", stages: [3, 4] },
      { t: "Stop when safe", stages: [5] },
      { t: "Safety and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "long", t: "Continuing antibiotics despite negative cultures." },
      { id: "dose", t: "Wrong neonatal dosing or ceftriaxone with calcium." }
    ],
    intro: "<p><b>A NICU where most babies get long antibiotic courses</b>, with dosing errors and fungal sepsis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Charts of babies on day 5+ of antibiotics", a: "<b>11 well, feeding, cultures negative at 48 h, still on antibiotics 'to complete 10 days'.</b>", k: "key", min: 1, why: "Negative cultures and a well baby at 36–48 hours mean antibiotics can stop.", sec: "manage" },
        { t: "Gentamicin and ceftriaxone prescriptions", a: "<b>Gentamicin 8-hourly; ceftriaxone in two jaundiced preterm babies on calcium gluconate infusions.</b>", k: "key", min: 1, why: "Neonates need once-daily gentamicin; ceftriaxone with calcium can form fatal precipitates.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hand hygiene and feeding practice", a: "<b>Alcohol rub empty at two cots; few babies on expressed breast milk; no kangaroo care.</b>", k: "key", min: 1, why: "Hand hygiene, breast milk and kangaroo care prevent infection.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Blood culture results this quarter", tier: 2, tat: 60, a: "<b>Positive in 3 of 40 babies treated; two Candida after long courses.</b>", k: "key", why: "Most treated babies were culture-negative; long courses preceded fungal infection.", sec: "pearls" }
      ] },
      { type: "choose", tag: "First line", q: "First-line regimen for a 2.5 kg baby on day 3?", sec: "drugs",
        teach: "Ampicillin 50 mg/kg 12-hourly in week 1 (8-hourly after) + gentamicin 5 mg/kg once daily in week 1 (3 mg/kg if under 2 kg; 7.5 mg/kg from day 8), within 1 hour. 2.5 kg: ampicillin 125 mg 12-hourly; gentamicin 12.5 mg once daily.",
        options: [
          { t: "Ampicillin 125 mg 12-hourly plus gentamicin 12.5 mg once daily", ok: true, why: "50 mg/kg and 5 mg/kg for 2.5 kg, at week-1 intervals.", ref: "WHO pocket book 2013; Bhutan EM booklet 2018" },
          { t: "Gentamicin 12.5 mg 8-hourly", ok: false, harm: 20, pit: "dose", why: "Child intervals in a neonate cause toxicity; neonates get once-daily dosing." },
          { t: "Gentamicin 125 mg once daily", ok: false, harm: 25, pit: "dose", why: "That is a tenfold overdose." },
          { t: "Meropenem for every baby", ok: false, harm: 15, pit: "long", why: "Meropenem is for resistant gram-negatives on culture, not first line." }
        ] },
      { type: "choose", tag: "Small baby", q: "A 1.8 kg baby on day 2 — gentamicin dose?", sec: "drugs",
        teach: "Gentamicin week 1: 5 mg/kg once daily, 3 mg/kg if under 2 kg. 1.8 kg × 3 = 5.4 mg once daily.",
        options: [
          { t: "5.4 mg once daily (3 mg/kg because under 2 kg)", ok: true, why: "Under 2 kg in week 1 the dose is 3 mg/kg.", ref: "neosepsis-child chapter" },
          { t: "9 mg once daily (5 mg/kg)", ok: false, harm: 15, pit: "dose", why: "Babies under 2 kg in week 1 get 3 mg/kg." },
          { t: "54 mg once daily", ok: false, harm: 25, pit: "dose", why: "That is a tenfold overdose." },
          { t: "5.4 mg 8-hourly", ok: false, harm: 20, pit: "dose", why: "Neonatal gentamicin is once daily." }
        ] },
      { type: "choose", tag: "Stop", q: "New rule for culture-negative babies?", sec: "manage",
        teach: "Cultures negative and baby well at 36–48 hours: stop antibiotics. Culture-positive or clinical sepsis: 7–10 days. Meningitis: at least 14 days (21 for gram-negative). Continuing despite negative cultures causes resistance, NEC and fungal infection.",
        options: [
          { t: "Review every baby at 36–48 hours; stop if cultures are negative and the baby is well", ok: true, why: "Stopping early when safe prevents NEC, fungal sepsis and resistance.", ref: "WHO; neosepsis-child chapter" },
          { t: "Always complete 10 days", ok: false, harm: 15, pit: "long", why: "Long courses for well, culture-negative babies preceded the fungal infections." },
          { t: "Stop antibiotics at 12 hours if feeding", ok: false, harm: 15, why: "Cultures need 36–48 hours." },
          { t: "Stop all antibiotics in the NICU", ok: false, harm: 20, why: "Septic babies need treatment." }
        ] },
      { type: "choose", tag: "Cephalosporin", q: "Which third-generation cephalosporin in neonates?", sec: "pearls",
        teach: "Meningitis or failure to improve: cefotaxime 50 mg/kg with ampicillin. Avoid ceftriaxone in jaundiced or premature neonates and never with IV calcium — fatal precipitates.",
        options: [
          { t: "Cefotaxime, not ceftriaxone, in neonates", ok: true, why: "Ceftriaxone with calcium forms fatal precipitates and worsens jaundice.", ref: "neosepsis-child chapter" },
          { t: "Ceftriaxone with calcium through the same line", ok: false, harm: 25, pit: "dose", why: "This can cause fatal precipitates." },
          { t: "Ceftriaxone in jaundiced preterm babies", ok: false, harm: 20, pit: "dose", why: "Ceftriaxone is avoided in jaundiced or premature neonates." },
          { t: "Any cephalosporin is the same", ok: false, harm: 15, why: "Ceftriaxone has specific neonatal dangers." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention bundle — select all.", sec: "manage",
        teach: "Prevention: clean birth and cord care, early and exclusive breastfeeding, kangaroo care, hand hygiene in neonatal units, intrapartum antibiotics for maternal fever or GBS risk.",
        options: [
          { t: "Hand rub at every cot and hand hygiene audits", ok: true, why: "Hand hygiene is the core of infection prevention.", ref: "neosepsis-child chapter" },
          { t: "Expressed breast milk early and kangaroo care", ok: true, why: "Breast milk and skin-to-skin care reduce infection.", ref: "neosepsis-child chapter" },
          { t: "Weekly culture results and antibiotic days reviewed by the team", ok: true, why: "Feedback sustains stewardship.", ref: "neosepsis-child chapter; WHO AWaRe" },
          { t: "Routine antibiotics for every admission as prophylaxis", ok: false, harm: 15, pit: "long", why: "Routine prophylaxis drives resistance and fungal infection." }
        ] }
    ],
    debrief: `<ul><li>Ampicillin <b>50 mg/kg 12-hourly</b> week 1 + gentamicin <b>5 mg/kg once daily</b> (<b>3 mg/kg if under 2 kg</b>; 7.5 mg/kg from day 8).</li>
      <li><b>Stop at 36–48 h</b> if cultures negative and baby well; 7–10 days culture-positive; meningitis ≥14 days.</li>
      <li><b>Cefotaxime, not ceftriaxone</b>, in neonates; never ceftriaxone with calcium.</li>
      <li>Hand hygiene, breast milk, kangaroo care; feedback of culture and antibiotic data.</li></ul>`
  });

  /* ===================== 5. Maternal sepsis ===================== */
  add({
    id: "hod-puerperal-sepsis-prophylaxis-who-gent-urine", chapter: "puerperal-preg", chapterTitle: "Puerperal (Maternal) Sepsis",
    title: "Antibiotics after every birth, yet sepsis keeps coming", teaser: "Your maternity unit gives oral antibiotics for 5 days after every vaginal birth. Yet there were six cases of puerperal sepsis this quarter. In one, retained products were evacuated before antibiotics and she became bacteraemic; in another, gentamicin was given while she was passing almost no urine.", specialty: "Obstetrics / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Prophylaxis Only When Indicated", diagnosis: "Puerperal sepsis with inappropriate prophylaxis and unsafe treatment",
    patient: "A maternity unit", setting: "District hospital",
    vitals: { "Routine antibiotics": "every vaginal birth", Sepsis: "6 this quarter", "Evacuation first": "1", "Gentamicin with oliguria": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unsafe treatment harms septic women, and routine antibiotics breed resistance." },
    objectives: [
      { t: "Prophylaxis policy", stages: [3] },
      { t: "Treat sepsis safely", stages: [4, 5, 6] },
      { t: "Prevent and escalate", stages: [7] }
    ],
    pitfalls: [
      { id: "routine", t: "Routine antibiotics after every birth." },
      { id: "unsafe", t: "Unsafe sequence or dosing in sepsis treatment." }
    ],
    intro: "<p><b>Routine antibiotics after every birth, yet puerperal sepsis</b> — and unsafe treatment.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prophylaxis practice", a: "<b>Oral amoxicillin 5 days after every vaginal birth; caesarean prophylaxis given after the baby is out.</b>", k: "key", min: 1, why: "Routine prophylaxis after uncomplicated vaginal birth has no benefit; CS prophylaxis goes before incision.", sec: "manage" },
        { t: "The six sepsis cases", a: "<b>Fever, foul lochia, tender uterus within 6 days; two not screened with NEWS; one evacuation before antibiotics; one gentamicin with urine 10 mL/h.</b>", k: "key", min: 1, why: "NEWS screening, antibiotic timing and urine output checks were missed.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Labour ward practice", a: "<b>Frequent vaginal examinations; hand rub not at the bedside.</b>", k: "key", min: 1, why: "Fewer vaginal examinations and hand hygiene matter as much as antibiotics.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Cultures from the septic women", tier: 2, tat: 60, a: "<b>Two ESBL E. coli resistant to amoxicillin.</b>", k: "key", why: "Resistant organisms follow routine antibiotic use.", sec: "manage" }
      ] },
      { type: "choose", tag: "Prophylaxis", q: "New prophylaxis policy?", sec: "manage",
        teach: "WHO 2015: give prophylaxis for caesarean (single dose of a first-generation cephalosporin or penicillin before skin incision; vaginal povidone-iodine), manual removal of the placenta, third- or fourth-degree tear, PPROM, intrapartum GBS. WHO 2021 adds forceps and vacuum birth: one IV dose of amoxicillin-clavulanate within 6 hours. Not routinely for uncomplicated vaginal birth, episiotomy, meconium, term PROM.",
        options: [
          { t: "Stop routine antibiotics after uncomplicated vaginal birth; give prophylaxis only for WHO indications such as caesarean before incision, manual removal and 3rd/4th-degree tears", ok: true, why: "Targeted prophylaxis prevents infection without driving resistance.", ref: "WHO 2015 peripartum infections" },
          { t: "Continue antibiotics after every birth but switch to ceftriaxone", ok: false, harm: 15, pit: "routine", why: "Routine antibiotics are not recommended and Watch drugs worsen resistance." },
          { t: "Stop all prophylaxis including caesarean", ok: false, harm: 20, why: "Caesarean prophylaxis reduces infection." },
          { t: "Give caesarean prophylaxis after the baby is delivered", ok: false, harm: 15, pit: "routine", why: "It should be given before skin incision." }
        ] },
      { type: "choose", tag: "Regimen", q: "Treatment for a 60 kg woman with puerperal sepsis at the district hospital?", sec: "manage",
        teach: "Ampicillin 1–2 g IV 6-hourly + gentamicin 5 mg/kg/day (only if urine output is normal) + metronidazole 500 mg IV 8-hourly. 60 kg × 5 = 300 mg gentamicin per day. WHO first line: clindamycin + gentamicin.",
        options: [
          { t: "Ampicillin 2 g IV 6-hourly, gentamicin 300 mg/day if urine output is normal, metronidazole 500 mg IV 8-hourly", ok: true, why: "This covers the polymicrobial causes; gentamicin is dosed by weight and kidney function.", ref: "STG §11.7; Midwifery Standards 2018" },
          { t: "Oral amoxicillin at home", ok: false, harm: 20, pit: "unsafe", why: "Puerperal sepsis needs IV treatment." },
          { t: "Gentamicin 3,000 mg/day", ok: false, harm: 25, pit: "unsafe", why: "That is a tenfold overdose." },
          { t: "Metronidazole alone", ok: false, harm: 15, pit: "unsafe", why: "Metronidazole only covers anaerobes." }
        ] },
      { type: "choose", tag: "Sequence", q: "Retained products are seen on ultrasound. When do you evacuate?", sec: "pearls",
        teach: "Evacuating before antibiotics causes bacteraemia — antibiotics first, then gentle evacuation. Drain any pelvic abscess.",
        options: [
          { t: "Start IV antibiotics first, then gentle evacuation", ok: true, why: "Antibiotics before instrumentation prevent bacteraemia.", ref: "Midwifery Standards 2018" },
          { t: "Evacuate immediately, before antibiotics", ok: false, harm: 20, pit: "unsafe", why: "This caused bacteraemia in the audit." },
          { t: "Never evacuate; antibiotics alone", ok: false, harm: 15, why: "Retained tissue must be removed for source control." },
          { t: "Wait 2 weeks to evacuate", ok: false, harm: 15, why: "The source must be controlled soon after antibiotics start." }
        ] },
      { type: "choose", tag: "Kidneys", q: "She is passing 10 mL of urine an hour. What about gentamicin?", sec: "scenarios",
        teach: "Low urine output: no gentamicin; fluids; catheter. Ceftriaxone 2 g IV daily is an alternative if gentamicin is unsafe.",
        options: [
          { t: "Withhold gentamicin, give fluids, catheterise, and use an alternative such as ceftriaxone 2 g daily", ok: true, why: "Gentamicin with low urine output damages the kidneys.", ref: "Midwifery Standards 2018; puerperal-preg chapter" },
          { t: "Give gentamicin anyway; sepsis is more important", ok: false, harm: 20, pit: "unsafe", why: "Nephrotoxicity worsens outcomes; safer alternatives exist." },
          { t: "Double the gentamicin to overcome sepsis", ok: false, harm: 25, pit: "unsafe", why: "That increases kidney damage." },
          { t: "Stop all antibiotics", ok: false, harm: 25, why: "She still needs treatment." }
        ] },
      { type: "choose", tag: "Escalate", multi: true, q: "Screening, duration and escalation — select all.", sec: "manage",
        teach: "Screen with NEWS (national sepsis quick guide). Stop IV antibiotics once afebrile for 48 hours — no benefit from continuing oral. No improvement after 48 hours: refer; look for abscess, retained tissue, thrombophlebitis; broaden by culture.",
        options: [
          { t: "Screen every postnatal woman with fever using NEWS", ok: true, why: "NEWS catches sepsis early.", ref: "Bhutan Quick Guide to Sepsis 2025" },
          { t: "Stop IV antibiotics after 48 hours afebrile, without an oral tail", ok: true, why: "Continuing oral antibiotics gives no benefit.", ref: "Midwifery Standards 2018" },
          { t: "Refer if not better in 48 hours and look for abscess, retained tissue or thrombophlebitis", ok: true, why: "Failure to improve means another source or resistance.", ref: "puerperal-preg chapter" },
          { t: "Treat postnatal fever as normal", ok: false, harm: 15, pit: "unsafe", why: "Fever after birth needs full assessment." }
        ] }
    ],
    debrief: `<ul><li>Prophylaxis <b>only for WHO indications</b>: caesarean (before incision), manual removal, 3rd/4th-degree tear, PPROM, GBS; <b>not</b> after uncomplicated vaginal birth.</li>
      <li>Treatment: <b>ampicillin 1–2 g IV 6-hourly + gentamicin 5 mg/kg/day (normal urine only) + metronidazole 500 mg IV 8-hourly</b>.</li>
      <li><b>Antibiotics before evacuation</b>; low urine → no gentamicin (ceftriaxone 2 g).</li>
      <li>NEWS screening; stop IV after 48 h afebrile, no oral tail; refer if not better at 48 h.</li></ul>`
  });
})();
