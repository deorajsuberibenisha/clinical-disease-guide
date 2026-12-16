/* Clinical Quest cases, set 4 (16 Dec 2026): acute asthma in a child, postpartum haemorrhage, variceal upper GI bleed, drug anaphylaxis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    spacer: { src: "images/asthma-spacer.jpg", cap: "Spacer with mask (for children under about 3–4 years)", by: "Tradimus", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Asthma_spacer.JPG" },
    peak: { src: "images/asthma-peak-flow.jpg", cap: "Peak flow meter", by: "melvil", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Peak_flow_meter.jpg" },
    balloon: { src: "images/uterine-balloon.png", cap: "Uterine balloon tamponade device", by: "AnwarSunrise", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Balloon_medical_device_for_Tamponade_Treatment_of_uterine_postpartum_hemorrhage.png" },
    varix: { src: "images/ugib-varices-bleed.jpg", cap: "His endoscopy", by: "Jeremias", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Bleeding_esophageal_varices.png" },
    duvessel: { src: "images/ugib-du-vessel.jpg", cap: "Her endoscopy", by: "Jmarchn", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Duodenal_ulcer.jpg" },
    hives: { src: "images/urticaria-hives.jpg", cap: "The skin of his chest", by: "Enochlau", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Rash.jpg" },
    lips: { src: "images/angioedema-lips.jpg", cap: "His lips", by: "James Heilman, MD", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:AngioedemaFra.JPG" }
  };

  /* ===================== 13. Acute asthma in a child ===================== */
  add({
    id: "asthma-child-attack", chapter: "asthma-child", chapterTitle: "Asthma — Children",
    title: "Wheezing every winter", teaser: "A 6-year-old who wheezes with every cold can only say a few words tonight.", specialty: "Paediatrics", hue: 175, level: 1, diff: 2, band: 2,
    badge: "Spacer Champion", diagnosis: "Severe acute asthma attack in a child with asthma (not just viral wheeze)",
    patient: "Boy, 6 years", setting: "District hospital, Thimphu, winter night",
    vitals: { RR: "40", SpO2: "89%", Weight: "20 kg" }, start: 60, target: 25,
    decay: { grace: 20, every: 10, drop: 5, why: "Oxygen and bronchodilators were delayed in a severe attack." },
    intro: "<p>A 6-year-old boy is carried in by his parents at night. He has had a cold for two days, and tonight he is <b>wheezing hard and struggling to breathe</b>.</p>",
    stages: [
      { type: "exam", q: "Look at him first.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speech and work of breathing", a: "<b>Talks in single words.</b> Indrawing under the ribs; neck muscles working.", k: "key", min: 1, why: "Talking in words and accessory muscle use are red flags for a severe attack.", sec: "presentation" },
        { t: "Listen to the chest", a: "<b>Wheeze on both sides</b> with a long expiratory phase.", k: "key", min: 1, why: "Bilateral wheeze; a silent chest would be a pre-arrest sign. One-sided wheeze would suggest a foreign body.", sec: "presentation" },
        { t: "Conscious level", a: "Alert but frightened.", k: "key", min: 1, why: "Drowsiness or confusion would mean a life-threatening attack.", sec: "presentation" },
        { t: "Stridor or barking cough?", a: "None.", k: "ok", min: 1, why: "Croup gives stridor and a barking cough.", sec: "ddx" },
        { t: "Growth chart", a: "Weight 20 kg, following his line.", k: "ok", min: 1, why: "Check growth at every review.", sec: "manage" },
        { t: "Ears and throat", a: "Mildly red throat.", k: "low", why: "Not a priority in a breathless child." }
      ] },
      { type: "tests", q: "Any tests now?", items: [
        { t: "Pulse oximetry", tier: 1, tat: 1, a: "<b>SpO₂ 89%</b> on air.", k: "key", why: "SpO₂ under 90% is a red flag. Give oxygen to keep it 94% or more.", sec: "presentation" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Hyperinflated lungs, no consolidation.", k: "low", why: "Not routine; only for an atypical story, focal signs or failure to improve.", sec: "invest" },
        { t: "Peak flow", tier: 1, tat: 2, a: "He is too breathless to blow.", img: IMG.peak, k: "low", why: "For home monitoring in school-age children, not in a severe attack." },
        { t: "Spirometry", tier: 2, tat: 30, a: "Not possible now.", k: "low", why: "Confirms asthma later in children 6 and over; not during an attack." },
        { t: "Full blood count", tier: 1, tat: 30, a: "Eosinophils mildly raised.", k: "low", why: "Only when the picture is unclear." },
        { t: "Allergy testing", tier: 3, tat: 2880, a: "Booked.", k: "low", why: "Useful later for triggers." }
      ] },
      { type: "choose", tag: "Severity", q: "How severe is this attack?", sec: "presentation", options: [
        { t: "Moderate-to-severe, with red flags: words only, RR over 30, SpO₂ under 90%, accessory muscles", ok: true, why: "Needs oxygen, repeated salbutamol, steroids and referral." },
        { t: "Mild: send home with an inhaler", ok: false, harm: 20, why: "He has several red flags." },
        { t: "Life-threatening: silent chest", ok: false, why: "He is alert and wheeze is audible; a silent chest and drowsiness would make it life-threatening." },
        { t: "Not asthma: he is just upset", ok: false, harm: 15, why: "SpO₂ 89% is real hypoxia." }
      ] },
      { type: "choose", tag: "Treatment", multi: true, q: "What do you start now? Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Sit him up", ok: true, why: "The STG sitting position." },
        { t: "Oxygen to keep SpO₂ 94% or more", ok: true, why: "For moderate-to-severe attacks." },
        { t: "Salbutamol 2.5 mg nebulised every 15–20 minutes, up to 3 doses", ok: true, why: "Bhutan STG for moderate-to-severe attacks (or 2–10 puffs via spacer every 20 minutes)." },
        { t: "A first dose of oral steroid", ok: true, why: "Prednisolone 1–2 mg/kg (max 40 mg), or dexamethasone 0.6 mg/kg IM." },
        { t: "Chest X-ray before treatment", ok: false, harm: 10, why: "Not routine; it delays treatment." },
        { t: "Antibiotics", ok: false, why: "Nothing suggests pneumonia: no fever, focal crackles or consolidation." }
      ] },
      { type: "choose", tag: "Dose", q: "He weighs 20 kg. What prednisolone dose?", sec: "drugs", options: [
        { t: "20–40 mg once daily for 3–5 days", ok: true, why: "1–2 mg/kg/day, maximum 40 mg." },
        { t: "60 mg", ok: false, harm: 10, why: "Over the 40 mg maximum." },
        { t: "5 mg", ok: false, why: "Too low: 0.25 mg/kg." },
        { t: "Prednisolone for 4 weeks", ok: false, why: "Attacks need 3–5 days. Repeated courses cause side effects." }
      ] },
      { type: "choose", tag: "Vomiting", q: "He vomits the tablet. What now?", sec: "drugs", options: [
        { t: "Dexamethasone 0.6 mg/kg IM, which is 12 mg", ok: true, why: "The STG alternative when he cannot keep oral steroid down." },
        { t: "Skip the steroid", ok: false, harm: 10, why: "Moderate-to-severe attacks need the first steroid dose." },
        { t: "Dexamethasone 60 mg IM", ok: false, harm: 15, why: "That is 3 mg/kg: five times the dose." },
        { t: "Inhaled steroid instead", ok: false, why: "The preventer is not the treatment for this attack." }
      ] },
      { type: "choose", tag: "Danger", scene: "<p><b>After the first nebulisation</b> he becomes quieter. You hear less wheeze. He is drowsy and SpO₂ is 86%.</p>", vitals: { SpO2: "86%" }, q: "What does this mean, and what do you do?", sec: "presentation", heal: 15, options: [
        { t: "A silent chest and drowsiness: life-threatening. Oxygen, repeated salbutamol with ipratropium 0.25 mg, steroids, and urgent critical-care transfer", ok: true, why: "Less wheeze here means less air moving: a pre-arrest sign." },
        { t: "He is improving: the wheeze has gone", ok: false, harm: 30, why: "A quiet chest with drowsiness and falling SpO₂ is exhaustion, not recovery." },
        { t: "Let him sleep", ok: false, harm: 30, why: "Drowsiness is a sign of hypoxia and exhaustion." },
        { t: "Cough syrup", ok: false, harm: 15, why: "Not a treatment for a life-threatening attack." }
      ] },
      { type: "history", q: "He settles on repeated nebulisers. Now take the history from his parents.", items: [
        { t: "Has he wheezed before?", a: "<b>With every cold this winter</b>, and he coughs at night between colds.", k: "key", why: "Interval symptoms point to asthma rather than viral wheeze alone.", sec: "ddx" },
        { t: "Family history and allergies", a: "<b>His father has asthma</b>; he had eczema as a baby.", k: "key", why: "Personal atopy and family history predict persisting asthma.", sec: "overview" },
        { t: "Any sudden choking while eating or playing?", a: "Never.", k: "key", why: "Sudden choking with one-sided wheeze suggests a foreign body.", sec: "ddx" },
        { t: "Smoke at home?", a: "<b>A wood stove indoors</b>, and his uncle smokes in the house.", k: "key", why: "Tobacco and biomass smoke worsen control.", sec: "overview" },
        { t: "What has he used for breathing?", a: "He puffed his father's inhaler straight into his mouth, without a spacer.", k: "ok", why: "Spacer technique is the treatment.", sec: "manage" },
        { t: "Does he wheeze with running?", a: "Yes, at school.", k: "ok", why: "Exercise is a trigger.", sec: "overview" },
        { t: "Is he doing well at school?", a: "Yes, good marks.", k: "low", why: "Missed school matters at review, but not now." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the underlying diagnosis?", sec: "ddx", options: [
        { t: "Asthma, not just viral wheeze", ok: true, why: "Wheeze with every cold plus night cough between colds, eczema, and a father with asthma." },
        { t: "Episodic viral wheeze only", ok: false, why: "Viral wheeze has no symptoms between colds." },
        { t: "Inhaled foreign body", ok: false, why: "Bilateral recurrent wheeze, no choking episode." },
        { t: "Croup", ok: false, why: "No stridor or barking cough." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does a little airway swelling make a child so breathless?", sec: "patho", options: [
        { t: "A child's airways are already small, so a little oedema causes a large rise in resistance", ok: true, why: "Bronchospasm and mucus add further narrowing." },
        { t: "Children have weaker hearts", ok: false, why: "Not the mechanism." },
        { t: "Children have no cough reflex", ok: false, why: "Not true." },
        { t: "Wheeze in children is always infection", ok: false, why: "Inflammation and bronchospasm cause the narrowing." }
      ] },
      { type: "choose", tag: "Preventer", q: "Before discharge, what long-term treatment does he need?", sec: "staging", heal: 5, options: [
        { t: "Low-dose inhaled corticosteroid daily (or with each reliever use), through a spacer, plus salbutamol as needed and a written action plan", ok: true, why: "GINA steps 1–2 for children 6–11." },
        { t: "Salbutamol only, when needed", ok: false, why: "He has recurrent and interval symptoms: he needs a preventer." },
        { t: "Daily oral prednisolone", ok: false, harm: 15, why: "Repeated oral steroids cause side effects; use an inhaled preventer." },
        { t: "A home nebuliser for every dose", ok: false, why: "Nebulisers are for severe attacks or when no spacer is available." }
      ] },
      { type: "choose", tag: "Technique", img: IMG.spacer, q: "How should he use his inhaler?", sec: "manage", options: [
        { t: "Mouthpiece spacer: shake, one puff at a time, 5 breaths in and out through the spacer for each puff", ok: true, why: "A mask is for children under about 3–4 years." },
        { t: "Two puffs at once into the spacer, one breath", ok: false, why: "One puff at a time." },
        { t: "Puff straight into the mouth without a spacer", ok: false, why: "Every child uses a spacer." },
        { t: "Mask spacer for life", ok: false, why: "He is 6: a mouthpiece spacer suits him." }
      ] },
      { type: "choose", tag: "Follow-up", multi: true, q: "What belongs at his follow-up visits? Select all that apply.", sec: "manage", options: [
        { t: "Check spacer technique and adherence before any step-up", ok: true, why: "Recheck technique and adherence before stepping up." },
        { t: "Check his growth", ok: true, why: "At every visit, on inhaled steroids." },
        { t: "Advise a smoke-free home", ok: true, why: "A smoke-free home predicts doing well." },
        { t: "Spirometry to confirm the diagnosis", ok: true, why: "He is 6, usually old enough to perform it." },
        { t: "A chest X-ray at every visit", ok: false, why: "Not routine." }
      ] }
    ],
    debrief: `<ul><li><b>Red flags:</b> talks in words, RR over 30, SpO₂ under 90%, accessory muscles; drowsy or silent chest = life-threatening.</li>
      <li><b>Attack:</b> sit up, oxygen to SpO₂ 94% or more, salbutamol 2.5 mg nebulised every 15–20 min up to 3 doses (or 2–10 puffs via spacer), prednisolone 1–2 mg/kg (max 40 mg) or dexamethasone 0.6 mg/kg IM; add ipratropium if life-threatening.</li>
      <li><b>Asthma vs viral wheeze:</b> interval symptoms, atopy and family history point to asthma.</li>
      <li><b>Preventer:</b> low-dose ICS through a spacer; written plan.</li>
      <li><b>Spacer:</b> shake, one puff, 5 breaths; mask under about 3–4 years. Check technique and growth every visit.</li></ul>`
  });

  /* ===================== 14. Postpartum haemorrhage ===================== */
  add({
    id: "pph-atony", chapter: "pph-preg", chapterTitle: "Postpartum Haemorrhage — Pregnancy",
    title: "Twenty minutes after the baby", teaser: "A big baby after a long labour. Now the drape is filling with blood.", specialty: "Obstetrics", hue: 345, level: 2, diff: 3, band: 3,
    badge: "Bleed Stopper", diagnosis: "Primary postpartum haemorrhage from uterine atony, with shock",
    patient: "Woman, 31 years, fourth baby", setting: "District hospital, Samdrup Jongkhar",
    vitals: { Pulse: "122", BP: "98/64", Loss: "~900 mL" }, start: 55, target: 70,
    decay: { grace: 65, every: 10, drop: 6, why: "She kept bleeding while the first-response bundle was delayed." },
    intro: "<p>A 31-year-old in her fourth pregnancy has delivered a <b>3.9 kg baby after a 20-hour labour</b>. Twenty minutes later the midwife calls you: she is pale, and blood is filling the drape.</p>",
    stages: [
      { type: "exam", q: "Examine her now.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feel the uterus", a: "<b>Soft, boggy, well above the umbilicus.</b> Clots come out with pressure.", k: "key", min: 1, why: "A soft, large uterus points to atony (tone), the cause in about 70%.", sec: "ddx" },
        { t: "Pulse, BP, perfusion and mental state", a: "Pulse 122, BP 98/64, cold hands, anxious.", k: "key", min: 1, why: "Young women compensate well: falling BP is a late sign.", sec: "presentation" },
        { t: "Inspect the perineum, vagina and cervix in good light", a: "A small first-degree tear, not actively bleeding.", k: "key", min: 2, why: "Trauma bleeds regardless of tone; a firm uterus with continued bright bleeding suggests a tear.", sec: "ddx" },
        { t: "Check the placenta and membranes", a: "Complete.", k: "key", min: 1, why: "Retained tissue (tissue) stops full contraction.", sec: "ddx" },
        { t: "Cannula sites and the blood on the drape", a: "No oozing from sites; the blood is clotting.", k: "ok", min: 1, why: "Oozing from sites suggests clotting failure (thrombin).", sec: "ddx" },
        { t: "Bladder", a: "Distended.", k: "ok", min: 1, why: "A catheter is part of the first response.", sec: "manage" },
        { t: "Knee reflexes", a: "Normal.", k: "low", why: "Not the priority while she bleeds." }
      ] },
      { type: "history", q: "Quick questions to the midwife and her notes.", hint: "Each question takes about 1 minute.", items: [
        { t: "Was oxytocin given at the birth?", a: "Yes, 10 IU IM within a minute, with controlled cord traction.", k: "key", min: 1, why: "Active management of the third stage, for every birth.", sec: "manage" },
        { t: "Any problems in this pregnancy?", a: "<b>Pre-eclampsia</b> diagnosed at 36 weeks.", k: "key", min: 1, why: "This changes which uterotonic you can give.", sec: "drugs" },
        { t: "Does she have asthma?", a: "No.", k: "key", min: 1, why: "Carboprost must be avoided in asthma.", sec: "drugs" },
        { t: "Previous births and bleeding", a: "Three normal births; no previous PPH.", k: "ok", min: 1, why: "Grand multiparity and previous PPH are risk factors.", sec: "overview" },
        { t: "Her haemoglobin in pregnancy", a: "9.8 g/dL at 36 weeks.", k: "ok", min: 1, why: "Anaemia is a risk factor and lowers her reserve.", sec: "overview" },
        { t: "Blood group from her card", a: "B positive.", k: "ok", min: 1, why: "Speeds cross-matching.", sec: "invest" },
        { t: "Her baby's name", a: "Not chosen yet.", k: "low", why: "Not now." }
      ] },
      { type: "choose", tag: "Recognition", q: "What is happening?", sec: "glance", options: [
        { t: "Primary postpartum haemorrhage, with shock", ok: true, why: "500 mL or more after vaginal birth within 24 hours, or any bleeding causing shock. Shock makes it major." },
        { t: "Normal blood loss after a big baby", ok: false, harm: 20, why: "About 900 mL with a pulse of 122 is not normal." },
        { t: "Secondary PPH", ok: false, why: "Secondary is from 24 hours to 12 weeks." },
        { t: "Wait and measure for another hour", ok: false, harm: 25, why: "A woman can bleed to death within two hours of birth." }
      ] },
      { type: "choose", tag: "Calculation", q: "Pulse 122, systolic BP 98. What is the shock index, and what does it mean?", sec: "presentation", options: [
        { t: "About 1.2: significant blood loss, even though the BP still looks acceptable", ok: true, why: "Shock index = heart rate ÷ systolic BP. 1 or more suggests significant loss." },
        { t: "0.8: normal", ok: false, why: "122 ÷ 98 is about 1.2." },
        { t: "2.2: she is pre-arrest", ok: false, why: "Check the arithmetic: 122 ÷ 98." },
        { t: "Shock index is not useful in pregnancy", ok: false, why: "It helps exactly because young women compensate." }
      ] },
      { type: "choose", tag: "The 4 Ts", q: "Which cause is most likely?", sec: "ddx", options: [
        { t: "Tone: uterine atony", ok: true, why: "Soft boggy uterus, long labour, big baby, fourth baby." },
        { t: "Trauma", ok: false, why: "The tear is small and not bleeding; the uterus is soft." },
        { t: "Tissue", ok: false, why: "The placenta and membranes are complete." },
        { t: "Thrombin", ok: false, why: "The blood is clotting and there is no oozing." }
      ] },
      { type: "choose", tag: "First response", multi: true, q: "Start the first-response bundle. Select everything that belongs in it.", sec: "manage", heal: 20, options: [
        { t: "Call for help (red alert); lie her flat and keep her warm", ok: true, why: "The team acts as one." },
        { t: "Two 14–16 G cannulae; blood for cross-match; catheter", ok: true, why: "Access and monitoring." },
        { t: "Uterine massage and expel clots", ok: true, why: "Restores tone." },
        { t: "Oxytocin 10 IU IM or slow IV, then an infusion (20 IU in 500 mL saline)", ok: true, why: "First-line uterotonic." },
        { t: "Tranexamic acid 1 g IV over 10 minutes", ok: true, why: "Within 3 hours of birth." },
        { t: "Warmed crystalloid", ok: true, why: "Up to about 3.5 L until blood arrives; transfuse early." },
        { t: "Wait for the haemoglobin before giving fluids", ok: false, harm: 15, why: "Early Hb underestimates loss." },
        { t: "Sit her up to see better", ok: false, harm: 10, why: "Lie her flat." }
      ] },
      { type: "tests", q: "Send your investigations.", items: [
        { t: "Group and cross-match", tier: 2, tat: 45, a: "4 units cross-matched.", k: "key", why: "4 units in major PPH (Bhutan guideline).", sec: "invest" },
        { t: "Haemoglobin and platelets", tier: 1, tat: 30, a: "Hb 8.6 g/dL, platelets 180,000.", k: "key", why: "Baseline and trend. Early Hb underestimates loss: transfuse on clinical grounds.", sec: "invest" },
        { t: "Bedside 20-minute whole blood clotting test", tier: 1, tat: 20, a: "A clot forms.", k: "key", why: "Shows clotting failure where labs are unavailable.", sec: "invest" },
        { t: "PT/INR and fibrinogen", tier: 3, tat: 90, a: "Fibrinogen 2.6 g/L; INR 1.1.", k: "ok", why: "Fibrinogen under 2 g/L predicts severe PPH.", sec: "invest" },
        { t: "Creatinine, calcium, lactate", tier: 2, tat: 60, a: "Lactate 3.1; calcium normal.", k: "ok", why: "For major PPH and massive transfusion.", sec: "invest" },
        { t: "Ultrasound", tier: 2, tat: 30, a: "Empty uterine cavity.", k: "low", why: "For retained tissue in secondary PPH; she has a complete placenta." },
        { t: "Liver function tests", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Not needed now." }
      ] },
      { type: "choose", tag: "Tranexamic acid", q: "How is tranexamic acid given in PPH?", sec: "manage", options: [
        { t: "1 g IV over 10 minutes within 3 hours of birth; a second 1 g after 30 minutes if bleeding continues", ok: true, why: "WHO 2023 and the Bhutan STG." },
        { t: "1 g as a fast IV push", ok: false, why: "Given over 10 minutes." },
        { t: "Only if she is still bleeding at 6 hours", ok: false, harm: 15, why: "It is given within 3 hours of birth, as part of the first response." },
        { t: "Instead of oxytocin", ok: false, harm: 15, why: "Given with uterotonics, not instead." }
      ] },
      { type: "choose", tag: "Next uterotonic", scene: "<p><b>Fifteen minutes later</b> she is still bleeding and the uterus keeps relaxing. BP 90/56, pulse 128.</p>", vitals: { Pulse: "128", BP: "90/56" }, q: "You reach for a second uterotonic. Which one must you NOT give her?", sec: "drugs", options: [
        { t: "Methylergometrine", ok: true, why: "Avoided in hypertension and pre-eclampsia. Misoprostol 800 microgram sublingual or rectal, or carboprost (she has no asthma), can be used." },
        { t: "Misoprostol 800 microgram sublingual", ok: false, harm: 10, why: "Misoprostol is safe for her." },
        { t: "Carboprost 0.25 mg IM", ok: false, harm: 10, why: "Carboprost is avoided in asthma, which she does not have." },
        { t: "More oxytocin by infusion", ok: false, harm: 10, why: "The oxytocin infusion continues." }
      ] },
      { type: "choose", tag: "Still bleeding", img: IMG.balloon, scene: "<p>Misoprostol is given. The bleeding slows but does not stop.</p>", q: "What next?", sec: "manage", heal: 15, options: [
        { t: "Bimanual uterine compression while preparing balloon tamponade (a condom over a Foley catheter, filled with 300–500 mL saline), left 12–24 hours with oxytocin running and antibiotics", ok: true, why: "Mechanical control while blood arrives and surgery is arranged." },
        { t: "Wait another hour to see if it settles", ok: false, harm: 30, why: "Delay kills in PPH." },
        { t: "Methylergometrine after all", ok: false, harm: 25, why: "She has pre-eclampsia." },
        { t: "Send her home with iron tablets", ok: false, harm: 40, why: "She is still bleeding." }
      ] },
      { type: "choose", tag: "Blood", multi: true, q: "She has lost about 2 litres. How do you manage blood and clotting? Select all that apply.", sec: "manage", heal: 10, options: [
        { t: "Transfuse red cells on clinical grounds, without waiting for Hb", ok: true, why: "Early Hb underestimates loss." },
        { t: "In massive PPH, give plasma and platelets with red cells (about 1:1:1)", ok: true, why: "The massive PPH ratio." },
        { t: "Keep fibrinogen over 2 g/L with cryoprecipitate", ok: true, why: "Low fibrinogen predicts severe PPH." },
        { t: "Keep her warm and correct calcium", ok: true, why: "Part of blood and clotting care in massive PPH." },
        { t: "Crystalloid only, no blood until the Hb is under 5", ok: false, harm: 20, why: "Transfuse early, on clinical grounds." }
      ] },
      { type: "choose", tag: "After the bleeding", multi: true, scene: "<p>The bleeding stops with tamponade and transfusion.</p>", vitals: { Pulse: "98", BP: "108/70" }, q: "What does she need now? Select all that apply.", sec: "manage", options: [
        { t: "Close monitoring in HDU for 24 hours", ok: true, why: "Rebleeding and complications." },
        { t: "VTE prophylaxis once bleeding stops", ok: true, why: "Started once the bleeding stops." },
        { t: "IV iron if Hb is under about 8–9 g/dL and she was not transfused", ok: true, why: "Restores stores." },
        { t: "Debrief her and her family", ok: true, why: "Part of good care." },
        { t: "Discharge in 2 hours", ok: false, harm: 15, why: "She needs 24 hours of close monitoring." }
      ] },
      { type: "choose", tag: "Late complication", scene: "<p><b>Six weeks later</b> she says her milk never came in and she feels exhausted.</p>", q: "What must you consider?", sec: "complications", options: [
        { t: "Sheehan syndrome (pituitary damage after massive bleeding): endocrine assessment", ok: true, why: "Failure to lactate, later hypopituitarism." },
        { t: "Normal tiredness with a new baby", ok: false, why: "Failure to lactate after massive PPH needs assessment." },
        { t: "Retained placenta", ok: false, why: "The placenta was complete; secondary PPH presents with bleeding." },
        { t: "Breastfeeding technique only", ok: false, why: "Think of the pituitary." }
      ] },
      { type: "choose", tag: "Next pregnancy", q: "She asks about her next pregnancy. What do you advise?", sec: "manage", options: [
        { t: "Plan the birth in a hospital with blood (she has had a PPH), treat anaemia in pregnancy, and active management of the third stage", ok: true, why: "Previous PPH is a risk factor; long distances make planning the main safety tool." },
        { t: "Home birth is fine", ok: false, harm: 10, why: "Previous PPH means a hospital birth with blood." },
        { t: "Avoid oxytocin next time", ok: false, harm: 10, why: "Oxytocin 10 IU IM is given at every birth." },
        { t: "Nothing special", ok: false, why: "She is now higher risk." }
      ] }
    ],
    debrief: `<ul><li><b>PPH:</b> 500 mL or more after birth (1000 mL after caesarean), or any bleeding with shock. Shock index 1 or more = significant loss.</li>
      <li><b>4 Ts:</b> tone (about 70%), trauma, tissue, thrombin.</li>
      <li><b>First response together:</b> help, massage, oxytocin 10 IU, tranexamic acid 1 g IV over 10 min within 3 h, warmed fluids, examine, catheter, cross-match.</li>
      <li><b>Next uterotonics:</b> methylergometrine (not in hypertension or pre-eclampsia), misoprostol 800 microgram, carboprost (not in asthma).</li>
      <li><b>Still bleeding:</b> bimanual compression, balloon tamponade, blood 1:1:1, fibrinogen over 2 g/L, surgery early rather than late.</li></ul>`
  });

  /* ===================== 15. Variceal upper GI bleed ===================== */
  add({
    id: "ugib-varices", chapter: "ugib-adult", chapterTitle: "Upper GI Bleeding — Adults",
    title: "A cup of fresh blood", teaser: "A man who drinks ara every day vomits blood. He is yellow, and his belly is swollen.", specialty: "Gastroenterology", hue: 10, level: 2, diff: 3, band: 3,
    badge: "Variceal Vanquisher", diagnosis: "Acute variceal upper GI bleeding in alcohol-related cirrhosis",
    patient: "Man, 46 years", setting: "District hospital, Bumthang (no endoscopy)",
    vitals: { Pulse: "118", BP: "94/60" }, start: 55, target: 95,
    decay: { grace: 90, every: 15, drop: 5, why: "Variceal bleeding continued while vasoactive drugs and transfer waited." },
    intro: "<p>A 46-year-old man from Bumthang <b>vomited about a cup of fresh blood</b> an hour ago. He is sweaty and frightened.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "What came up, and any black stools?", a: "Fresh red blood with clots; <b>black, sticky stools</b> for two days.", k: "key", why: "Melaena means about 50–100 mL of blood or more from the upper gut.", sec: "presentation" },
        { t: "How much alcohol does he drink?", a: "<b>Ara every day</b> for 20 years.", k: "key", why: "Alcohol-related cirrhosis is common in Bhutan.", sec: "overview" },
        { t: "Known liver disease or hepatitis?", a: "A doctor told him last year that his liver was damaged.", k: "key", why: "Known cirrhosis: assume varices.", sec: "presentation" },
        { t: "Painkillers, aspirin, blood thinners, steroids?", a: "None.", k: "key", why: "NSAIDs, aspirin and anticoagulants point to ulcers and change management.", sec: "presentation" },
        { t: "Did he retch hard before the blood?", a: "No, it came up suddenly.", k: "ok", why: "Retching first suggests a Mallory-Weiss tear.", sec: "overview" },
        { t: "Weight loss, difficulty swallowing, early fullness?", a: "No.", k: "ok", why: "Suggests cancer, important in Bhutan.", sec: "overview" },
        { t: "Nosebleed or coughing blood?", a: "No.", k: "ok", why: "Swallowed or coughed blood can mimic haematemesis.", sec: "ddx" },
        { t: "Favourite food", a: "Ema datshi.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Pulse, BP, capillary refill", a: "Pulse 118, BP 94/60, capillary refill 4 seconds.", k: "key", why: "Pulse over 100 with low BP: roughly 15–40% blood loss.", sec: "presentation" },
        { t: "Signs of chronic liver disease", a: "<b>Jaundice, spider naevi, palmar erythema, ascites and a palpable spleen.</b>", k: "key", why: "Signs of liver disease: assume varices.", sec: "presentation" },
        { t: "Conscious level and flapping tremor", a: "Alert; no flap.", k: "key", why: "Drowsiness means airway risk and encephalopathy.", sec: "presentation" },
        { t: "Rectal examination", a: "Black, tarry melaena.", k: "key", why: "Confirms an upper GI bleed.", sec: "presentation" },
        { t: "Nose and mouth", a: "No bleeding source.", k: "ok", why: "Excludes swallowed blood.", sec: "ddx" },
        { t: "Epigastric mass or lymph nodes", a: "None.", k: "ok", why: "Looks for cancer.", sec: "presentation" },
        { t: "Visual acuity", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "CBC", tier: 1, tat: 30, a: "<b>Hb 8.1 g/dL</b>, platelets 70,000.", k: "key", why: "Repeat 4–6-hourly at first.", sec: "invest" },
        { t: "Group and cross-match", tier: 2, tat: 45, a: "4 units cross-matched.", k: "key", why: "2–4 units if unstable.", sec: "invest" },
        { t: "Urea and creatinine", tier: 2, tat: 60, a: "<b>Urea 60 mg/dL</b>; creatinine 1.0 mg/dL.", k: "key", why: "Urea rises disproportionately with upper bleeding; it feeds the Glasgow-Blatchford score.", sec: "invest" },
        { t: "LFT, INR, albumin", tier: 2, tat: 60, a: "Bilirubin 3.4 mg/dL, INR 1.6, albumin 2.6 g/dL.", k: "key", why: "Liver disease severity (Child-Pugh).", sec: "invest" },
        { t: "Electrolytes and glucose", tier: 1, tat: 30, a: "Normal.", k: "ok", why: "Baseline.", sec: "invest" },
        { t: "Ultrasound abdomen", tier: 2, tat: 60, a: "Shrunken, coarse liver; splenomegaly; ascites.", k: "ok", why: "Cirrhosis, splenomegaly, ascites, mass.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "ok", why: "Demand ischaemia in older or cardiac patients.", sec: "invest" },
        { t: "Upper GI endoscopy", tier: 3, tat: 720, a: "Not available here: needs transfer.", k: "low", why: "Essential, but this hospital has none. Resuscitate and refer early." },
        { t: "Erect chest X-ray", tier: 1, tat: 30, a: "No free air.", k: "low", why: "Only if pain or peritonism." },
        { t: "H. pylori stool antigen", tier: 2, tat: 1440, a: "Pending.", k: "low", why: "False negatives during bleeding and on a PPI; not relevant now." }
      ] },
      { type: "choose", tag: "Source", q: "What is the most likely source of the bleeding?", sec: "overview", options: [
        { t: "Oesophageal or gastric varices from cirrhosis", ok: true, why: "Daily alcohol, jaundice, ascites, splenomegaly, low platelets." },
        { t: "Mallory-Weiss tear", ok: false, why: "No retching before the blood." },
        { t: "Lower GI bleeding", ok: false, why: "Haematemesis, melaena and a high urea mean an upper source." },
        { t: "Swallowed blood from the nose", ok: false, why: "No nose or mouth source." }
      ] },
      { type: "choose", tag: "Risk score", q: "His Glasgow-Blatchford score is 14. What does that mean?", sec: "glance", options: [
        { t: "Admit: high risk. Only a score of 0–1 allows outpatient endoscopy", ok: true, why: "GBS 0–1 = outpatient endoscopy possible; higher = admit." },
        { t: "Low risk: send home", ok: false, harm: 25, why: "He is shocked with likely varices." },
        { t: "It decides the antibiotic", ok: false, why: "GBS guides admission, not antibiotics." },
        { t: "It replaces endoscopy", ok: false, why: "He still needs endoscopy within 12 hours." }
      ] },
      { type: "choose", tag: "Drugs before endoscopy", multi: true, q: "Which drugs do you give now? Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Octreotide 50 µg IV bolus, then 50 µg/h", ok: true, why: "Cuts portal inflow (or terlipressin 2 mg IV 4-hourly)." },
        { t: "Ceftriaxone 1 g IV daily", ok: true, why: "For any GI bleed in cirrhosis: prevents infection and rebleeding." },
        { t: "Omeprazole 80 mg IV", ok: true, why: "Until the source is known." },
        { t: "Lactulose", ok: true, why: "Blood in the gut is a protein load that can cause encephalopathy." },
        { t: "Tranexamic acid", ok: false, harm: 15, why: "Not for GI bleeding (HALT-IT)." },
        { t: "IV ranitidine instead of omeprazole", ok: false, why: "A PPI is preferred where available." },
        { t: "Propranolol now", ok: false, harm: 15, why: "A beta-blocker comes after the acute bleed, not while he is shocked." }
      ] },
      { type: "choose", tag: "Transfusion", q: "His Hb is 8.1 g/dL. Do you transfuse now?", sec: "manage", options: [
        { t: "Not yet: crystalloid cautiously, and transfuse if Hb falls under 7 (target 7–9); transfuse at once if bleeding becomes massive", ok: true, why: "Restrictive transfusion is essential in varices." },
        { t: "Transfuse 3 units to get his Hb over 10", ok: false, harm: 15, why: "Over-transfusion raises portal pressure and rebleeding." },
        { t: "Never transfuse cirrhotic patients", ok: false, harm: 15, why: "Transfuse under 7, or at once in massive bleeding." },
        { t: "Fluid boluses until his BP is normal, whatever the volume", ok: false, harm: 10, why: "Avoid aggressive over-filling in varices." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does over-transfusion harm patients with varices?", sec: "patho", options: [
        { t: "Extra volume raises portal pressure, so varices rebleed", ok: true, why: "In the Villanueva trial, transfusing at Hb under 7 rather than under 9 reduced rebleeding and death." },
        { t: "Blood contains alcohol", ok: false, why: "No." },
        { t: "Transfused blood clots the liver", ok: false, why: "Not the mechanism." },
        { t: "It causes ulcers", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Clotting", q: "Platelets 70,000 and INR 1.6, with no further vomiting. What about platelets and FFP?", sec: "manage", options: [
        { t: "Neither for now: platelets only if under 50,000 with active bleeding; FFP only for coagulopathy with active bleeding (INR overestimates risk in cirrhosis)", ok: true, why: "Avoid unnecessary products and volume." },
        { t: "Platelets and 4 units of FFP to normalise the numbers", ok: false, harm: 10, why: "Volume raises portal pressure; INR alone overestimates risk in cirrhosis." },
        { t: "Vitamin K and stop there", ok: false, why: "Vitamin K is for warfarin or deficiency." },
        { t: "Heparin to prevent portal vein clots", ok: false, harm: 30, why: "He is actively bleeding." }
      ] },
      { type: "choose", tag: "Airway and transfer", scene: "<p><b>Thirty minutes later</b> he vomits a large amount of blood again and becomes drowsy (GCS 11). Pulse 130, BP 86/54.</p>", vitals: { Pulse: "130", BP: "86/54" }, q: "What now?", sec: "manage", heal: 10, options: [
        { t: "Protect the airway (intubate before endoscopy), transfuse now for massive bleeding, and transfer urgently with an escort, two cannulas and blood", ok: true, why: "A district hospital without endoscopy refers early; do not delay transfer waiting for a fall in Hb." },
        { t: "Wait for the next Hb before deciding", ok: false, harm: 25, why: "Transfuse immediately in massive bleeding, regardless of Hb." },
        { t: "Nasogastric lavage", ok: false, why: "No routine NG lavage." },
        { t: "Sedate him so he stops vomiting", ok: false, harm: 25, why: "Sedation without airway protection risks aspiration." }
      ] },
      { type: "choose", tag: "Endoscopy", img: IMG.varix, scene: "<p>At the referral hospital he is scoped within 12 hours.</p>", q: "This is what the endoscopist sees. What is the treatment?", sec: "manage", heal: 10, options: [
        { t: "Band ligation of the bleeding varix", ok: true, why: "Banding for oesophageal varices (cyanoacrylate for gastric varices)." },
        { t: "Adrenaline injection alone", ok: false, why: "That is for ulcers, and even there adrenaline alone is not enough." },
        { t: "Biopsy only", ok: false, why: "The varix needs treatment." },
        { t: "No treatment: it will stop", ok: false, harm: 25, why: "Variceal bleeding carries 15–20% six-week mortality." }
      ] },
      { type: "choose", tag: "After banding", multi: true, q: "What follows? Select all that apply.", sec: "manage", options: [
        { t: "Continue the vasoactive drug for 2–5 days", ok: true, why: "For varices: 2–5 days." },
        { t: "Ceftriaxone for up to 7 days", ok: true, why: "Infection prevention in cirrhosis." },
        { t: "Then a non-selective beta-blocker (carvedilol or propranolol) and repeat banding", ok: true, why: "Secondary prevention." },
        { t: "Repeat endoscopy at 6–8 weeks with biopsies, as for a gastric ulcer", ok: false, why: "That is for gastric ulcers." }
      ] },
      { type: "choose", tag: "Complication", scene: "<p><b>Day 2.</b> He is confused and has a flapping tremor.</p>", q: "What is it, and what do you do?", sec: "complications", options: [
        { t: "Hepatic encephalopathy: lactulose and look for infection", ok: true, why: "Blood in the gut is a protein load; infection also triggers it." },
        { t: "Alcohol withdrawal only: give more sedation", ok: false, harm: 15, why: "Confusion with a flap in cirrhosis after a bleed points to hepatic encephalopathy." },
        { t: "Stroke: CT and aspirin", ok: false, harm: 20, why: "The flap points to hepatic encephalopathy, and aspirin in a fresh bleed is wrong." },
        { t: "Normal after endoscopy", ok: false, why: "Confusion with a flap is not normal." }
      ] },
      { type: "choose", tag: "A different patient", img: IMG.duvessel, scene: "<p><b>A different patient.</b> A woman on daily diclofenac for knee pain has melaena. Endoscopy shows a duodenal ulcer with a non-bleeding visible vessel (Forrest IIa).</p>", q: "What is the treatment?", sec: "staging", options: [
        { t: "Dual endoscopic therapy (adrenaline plus clips or thermal), then high-dose PPI for 72 hours; stop NSAIDs; test and treat H. pylori", ok: true, why: "A visible vessel rebleeds in about 40–50% without therapy." },
        { t: "Adrenaline injection alone", ok: false, why: "Adrenaline alone is not enough." },
        { t: "Oral PPI and discharge today", ok: false, harm: 15, why: "That is for clean-based or flat-spot ulcers." },
        { t: "Octreotide and ceftriaxone", ok: false, why: "Those are for varices in cirrhosis." }
      ] }
    ],
    debrief: `<ul><li><b>Resuscitate:</b> two large cannulas, cautious crystalloid, cross-match; transfuse at Hb under 7 (8 with heart disease), at once if massive.</li>
      <li><b>Cirrhosis = assume varices:</b> octreotide 50 µg then 50 µg/h, ceftriaxone 1 g daily, omeprazole 80 mg IV, lactulose.</li>
      <li><b>No tranexamic acid</b> (HALT-IT); no over-transfusion; no routine NG lavage.</li>
      <li><b>Endoscopy within 12 h for varices</b> (24 h for others). Banding for varices; dual therapy for high-risk ulcers.</li>
      <li><b>No endoscopy on site?</b> Resuscitate, start drugs and refer early with an escort.</li></ul>`
  });

  /* ===================== 16. Drug anaphylaxis ===================== */
  add({
    id: "anaphylaxis-ceftriaxone", chapter: "anaphylaxis-adult", chapterTitle: "Anaphylaxis — Adults",
    title: "Five minutes into the drip", teaser: "His throat is closing and his BP is falling. You have minutes.", specialty: "Emergency", hue: 0, level: 2, diff: 3, band: 3,
    badge: "Adrenaline First", diagnosis: "Anaphylaxis to IV ceftriaxone, refractory because of beta-blockade",
    patient: "Man, 38 years, on atenolol", setting: "Medical ward, regional referral hospital, Mongar",
    vitals: { Pulse: "128", BP: "70/40", SpO2: "91%", Weight: "70 kg" }, start: 45, target: 15,
    decay: { grace: 12, every: 5, drop: 6, why: "Most deaths happen within the first hour, from delayed adrenaline." },
    intro: "<p>A 38-year-old man was started on <b>IV ceftriaxone</b> five minutes ago. He says his throat feels tight, he is wheezing, and he looks pale.</p>",
    stages: [
      { type: "exam", q: "Assess him: airway, breathing, circulation, skin. Fast.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway: voice, tongue, throat", a: "<b>Hoarse voice</b>, says his throat is closing; no stridor yet.", k: "key", min: 1, why: "Airway involvement: one of the ways anaphylaxis kills.", sec: "presentation" },
        { t: "Breathing: wheeze and SpO₂", a: "<b>Wheeze</b> on both sides; SpO₂ 91%.", k: "key", min: 1, why: "Bronchospasm; SpO₂ under 94%.", sec: "presentation" },
        { t: "Circulation: pulse, BP, skin", a: "<b>BP 70/40</b>, pulse 128, pale and clammy.", k: "key", min: 1, why: "Hypotension: systolic under 90 in adults.", sec: "overview" },
        { t: "Skin", a: "<b>Hives</b> spreading across his chest.", img: IMG.hives, k: "key", min: 1, why: "Skin signs are present in most, but absent in 10–20%: never wait for a rash.", sec: "overview" },
        { t: "Lips and tongue", a: "Lips swelling.", img: IMG.lips, k: "ok", min: 1, why: "Angioedema.", sec: "presentation" },
        { t: "Full abdominal examination", a: "Soft.", k: "low", why: "Not now." }
      ] },
      { type: "choose", tag: "First action", q: "What do you do first?", sec: "manage", heal: 25, options: [
        { t: "Stop the infusion, call for help, and give adrenaline 0.5 mg IM (0.5 mL of 1 mg/mL) into the anterolateral thigh", ok: true, why: "Early IM adrenaline almost always works. Repeat after 5 minutes if not improving." },
        { t: "IV promethazine first, then see", ok: false, harm: 30, why: "Antihistamines never replace adrenaline." },
        { t: "IV hydrocortisone first", ok: false, harm: 30, why: "Steroids never replace adrenaline." },
        { t: "Adrenaline 1 mg/mL, 0.5 mL IV", ok: false, harm: 40, why: "Never give 1 mg/mL adrenaline IV." }
      ] },
      { type: "choose", tag: "Position", q: "How should he lie?", sec: "manage", options: [
        { t: "Flat with legs raised; sit up only if breathing becomes the main problem; never stand", ok: true, why: "Standing up during the reaction raises the risk of death." },
        { t: "Sit him in a chair", ok: false, harm: 20, why: "With BP 70/40, upright posture can cause collapse." },
        { t: "Walk him to the treatment room", ok: false, harm: 30, why: "Never stand or walk." },
        { t: "Prone", ok: false, harm: 10, why: "Flat on his back with legs raised." }
      ] },
      { type: "choose", tag: "Support", multi: true, q: "What supportive treatment now? Select all that apply.", sec: "manage", heal: 10, options: [
        { t: "High-flow oxygen 15 L/min", ok: true, why: "SpO₂ 91%." },
        { t: "IV access and crystalloid 500–1000 mL rapidly", ok: true, why: "Up to a third of plasma can be lost in minutes; repeat as needed." },
        { t: "ECG, SpO₂ and BP monitoring", ok: true, why: "Ischaemia and arrhythmia." },
        { t: "Restart the ceftriaxone slowly", ok: false, harm: 30, why: "Ceftriaxone is the trigger." },
        { t: "Wait for a tryptase result before more treatment", ok: false, harm: 20, why: "Do not delay treatment for tests." }
      ] },
      { type: "history", q: "While the fluids run, ask the key questions.", hint: "Each question takes about 1 minute.", items: [
        { t: "Regular medicines?", a: "<b>Atenolol 50 mg daily</b> for blood pressure.", k: "key", min: 1, why: "Beta-blockers raise the risk of death and blunt the response to adrenaline.", sec: "presentation" },
        { t: "Asthma?", a: "No.", k: "key", min: 1, why: "Asthma, especially poorly controlled, raises the risk of death.", sec: "presentation" },
        { t: "Previous reactions to medicines?", a: "A rash after an antibiotic years ago; he does not know which.", k: "ok", min: 1, why: "Record and refer to allergy.", sec: "manage" },
        { t: "Heart disease?", a: "None known.", k: "ok", min: 1, why: "Heart disease raises risk.", sec: "presentation" },
        { t: "What did he eat for breakfast?", a: "Rice and tea.", k: "low", why: "The timing points to the drug." }
      ] },
      { type: "choose", tag: "Five minutes", scene: "<p><b>Five minutes after the first dose</b> he is no better. BP 74/44, still wheezing.</p>", vitals: { BP: "74/44" }, q: "What now?", sec: "manage", heal: 10, options: [
        { t: "Repeat adrenaline 0.5 mg IM", ok: true, why: "Repeat every 5 minutes if not improving." },
        { t: "Wait 30 minutes for the first dose to work", ok: false, harm: 25, why: "Repeat after 5 minutes." },
        { t: "Switch to oral cetirizine", ok: false, harm: 25, why: "Antihistamines never replace adrenaline." },
        { t: "Give 1 mg/mL adrenaline IV instead", ok: false, harm: 40, why: "Never give 1 mg/mL IV." }
      ] },
      { type: "choose", tag: "Refractory", scene: "<p>After <b>two IM doses and 1 litre of fluid</b>, his BP is still 72/40.</p>", vitals: { BP: "72/40" }, q: "This is refractory anaphylaxis in a man on atenolol. What do you do?", sec: "manage", heal: 15, options: [
        { t: "Low-dose adrenaline infusion with monitoring (keep giving IM doses every 5 minutes until it runs), glucagon 1–2 mg IV every 5 minutes because of the beta-blocker, and expert help", ok: true, why: "RCUK 2021 refractory anaphylaxis, with glucagon for beta-blocked patients." },
        { t: "Hydrocortisone and wait", ok: false, harm: 30, why: "Steroids do not treat refractory shock." },
        { t: "Stop all fluids", ok: false, harm: 20, why: "Several litres may be required." },
        { t: "Atropine", ok: false, harm: 10, why: "Not the treatment for beta-blocked anaphylaxis." }
      ] },
      { type: "choose", tag: "Calculation", q: "The infusion is 1 mg adrenaline in 100 mL saline at 0.5–1 mL/kg/hour. He weighs 70 kg. What is the starting rate range?", sec: "manage", options: [
        { t: "35–70 mL/hour", ok: true, why: "0.5 × 70 = 35; 1 × 70 = 70 mL/hour." },
        { t: "3.5–7 mL/hour", ok: false, harm: 10, why: "A tenth of the dose." },
        { t: "350–700 mL/hour", ok: false, harm: 25, why: "Ten times the dose." },
        { t: "0.5–1 mL/hour", ok: false, harm: 10, why: "The rate is per kilogram." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is adrenaline the drug that saves him?", sec: "patho", options: [
        { t: "α1 restores vessel tone, β1 supports the heart, β2 opens the airways and stops further mast cell release", ok: true, why: "It reverses every mechanism of anaphylaxis." },
        { t: "It blocks histamine receptors", ok: false, why: "That is what antihistamines do, and they do not treat shock or airway swelling." },
        { t: "It is a steroid", ok: false, why: "It is not." },
        { t: "It kills the allergen", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Not something else", q: "Why is this not a simple vasovagal faint?", sec: "ddx", options: [
        { t: "A faint has a slow pulse, no rash or wheeze, and recovers quickly lying flat", ok: true, why: "He has tachycardia, hives, wheeze and persistent hypotension." },
        { t: "A faint never causes low BP", ok: false, why: "Faints do lower BP, briefly, with a slow pulse." },
        { t: "Faints happen only in women", ok: false, why: "Not true." },
        { t: "It could be a faint: give fluids only", ok: false, harm: 20, why: "Missing anaphylaxis delays adrenaline." }
      ] },
      { type: "choose", tag: "After stabilisation", multi: true, scene: "<p>On the infusion and glucagon his BP rises to 108/70; the wheeze settles.</p>", vitals: { BP: "108/70", SpO2: "97%" }, q: "Which of these are right now? Select all that apply.", sec: "manage", options: [
        { t: "Cetirizine 10 mg for itch and hives", ok: true, why: "After stabilisation only." },
        { t: "Mast cell tryptase as soon as possible after resuscitation, and again at 1–2 hours", ok: true, why: "Supports the diagnosis, if a laboratory offers it." },
        { t: "Observe for 6–12 hours", ok: true, why: "Biphasic reactions occur in about 5%, usually within 12 hours." },
        { t: "Steroids to prevent a biphasic reaction", ok: false, why: "No good evidence. Steroids only if refractory or with asthma." },
        { t: "Discharge as soon as the BP is normal", ok: false, harm: 15, why: "He needs observation." }
      ] },
      { type: "choose", tag: "Discharge", multi: true, q: "Before he goes home, what must happen? Select all that apply.", sec: "manage", options: [
        { t: "A clear record of ceftriaxone as the trigger", ok: true, why: "In his notes and on his card." },
        { t: "Referral to an allergy service", ok: true, why: "Standard after anaphylaxis." },
        { t: "A written plan", ok: true, why: "So he and his family know what to do." },
        { t: "Re-challenge with ceftriaxone next week to be sure", ok: false, harm: 25, why: "The trigger is recorded; testing is for the allergy service." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b> stung by bees has noisy breathing in (stridor) despite a first IM adrenaline dose.</p>", q: "What do you add while you call for help?", sec: "manage", options: [
        { t: "Nebulised adrenaline 5 mL of 1 mg/mL as a temporising measure, and call the most experienced airway operator early; keep giving IM doses every 5 minutes", ok: true, why: "Stridor means a threatened airway." },
        { t: "Nebulised salbutamol only", ok: false, why: "Salbutamol is for wheeze, not stridor." },
        { t: "Oral antihistamine and observe", ok: false, harm: 30, why: "The airway is closing." },
        { t: "Lie the patient flat if they are struggling to breathe", ok: false, harm: 10, why: "Sit up if breathing is the main problem." }
      ] }
    ],
    debrief: `<ul><li><b>Adrenaline first:</b> 0.5 mg IM (0.5 mL of 1 mg/mL) into the thigh; repeat every 5 minutes. Never 1 mg/mL IV.</li>
      <li><b>Lie flat, legs raised;</b> sit only if breathless; never stand. Oxygen 15 L/min; 500–1000 mL crystalloid.</li>
      <li><b>Refractory</b> (2 IM doses + fluid): adrenaline infusion 1 mg/100 mL at 0.5–1 mL/kg/h; <b>glucagon 1–2 mg IV</b> if on beta-blockers.</li>
      <li><b>Antihistamines and steroids never replace adrenaline.</b> Steroids only if refractory or asthma.</li>
      <li><b>Observe 6–12 h</b> (biphasic about 5%); record the trigger, written plan, allergy referral.</li></ul>`
  });
})();
