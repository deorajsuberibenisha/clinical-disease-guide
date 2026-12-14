/* Smoke inhalation injury (airway burn, carbon monoxide, cyanide) after house fires — NEW (batch N-103, 14 Dec 2026).
   Related: burns-adult, burns-child, carbon-monoxide, ards-adult, trauma-adult, arrest-adult, shock-adult, copd-adult.
   Sources read: Bhutan STG 2024 burns section (inhalation injury, circumferential, perineal/joint burns, diabetes/renal failure,
   infected burns → referral; swollen lips in inhalational burns). Merck Manual Professional, Smoke inhalation (local irritant and
   hypoxic features; COHb measurement; cyanide when more obtunded than COHb explains; endoscopy at or after intubation; intubate for
   impaired consciousness, direct airway injury, oedema with fluid resuscitation, respiratory distress, soot/oedema in posterior pharynx;
   lower airway injury delayed ≥ 24 h; oxygen for CO, hyperbaric oxygen controversial — COHb > 25%, pregnancy, coma; hydroxocobalamin
   for cyanide) and Burns. Marked: thresholds for hyperbaric oxygen in Bhutan (unavailable), lactate cut-offs, observation period,
   Bhutan context (expert/local). No image used. */
registerPage({
id: "smoke-inhalation",
title: "Smoke inhalation injury",
subtitle: "Breathing hot smoke and fire gases injures the upper airway (swelling that can close it within hours), the lungs, and the whole body through carbon monoxide and cyanide. In Bhutan it follows house fires in traditional wooden homes, bukhari and kitchen fires, and forest fires. Early oxygen and timely intubation save lives.",
age: "All ages", specs: ["emerg", "surg", "resp", "picu"],
keywords: ["smoke inhalation", "inhalation injury", "airway burn", "house fire", "fire victim", "carbon monoxide", "carboxyhaemoglobin", "COHb", "cyanide poisoning", "hydroxocobalamin", "soot in airway", "singed nasal hair", "stridor after fire", "bukhari", "forest fire"],
related: ["burns-adult", "burns-child", "carbon-monoxide", "ards-adult", "trauma-adult", "arrest-adult", "shock-adult", "copd-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Give <b>100% oxygen</b> to everyone rescued from a fire — it treats carbon monoxide, and pulse oximetry reads falsely normal (Merck).${r(1)} <b>Intubate early</b> if there is stridor, hoarseness, airway soot with burns, or reduced consciousness — swelling worsens over hours (Merck; Bhutan STG).${r(1)}${r(2)} Suspect <b>cyanide</b> in a patient who is more drowsy or shocked than the COHb explains (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Oxygen</h4><p>100% NRB mask, all.</p></div>
<div><h4>SpO₂</h4><p>Normal in CO — unreliable.</p></div>
<div><h4>Airway</h4><p>Swelling builds over hours.</p></div>
<div><h4>Clues</h4><p>Soot, singed hair, hoarse voice.</p></div>
<div><h4>Cyanide</h4><p>Coma, shock, high lactate.</p></div>
<div><h4>Lungs</h4><p>Worsen after 24 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 lists inhalation injury among burns that must be referred ${r(2)}. Fires in traditional wooden houses (often at night, with bukhari stoves and butter lamps), kitchen fires and forest fires are common in winter and the dry season ${LB.loc()}. Carboxyhaemoglobin testing and hyperbaric oxygen are not generally available in Bhutan; give 100% oxygen for at least 6 hours and refer to JDWNRH ${LB.loc()}. Hydroxocobalamin is not on the NEML ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Three injuries", html: `
${tbl(["Injury", "Mechanism", "Features (Merck)"], [
["Upper airway (thermal)", "Heat above the vocal cords", "Oedema, stridor, hoarseness, drooling — may obstruct within hours"],
["Lower airway / lung (chemical)", "Toxic smoke particles and gases", "Bronchospasm, bronchorrhoea, ARDS — often delayed ≥ 24 h"],
["Systemic poisoning", "Carbon monoxide, hydrogen cyanide", "Headache, confusion, coma, seizures, shock, arrhythmia, lactic acidosis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Smoke injury (Merck)", [F.e("Enclosed-space fire"), F.a, F.b([["Heat", F.e("Supraglottic oedema → airway obstruction")], ["Particles/irritants", F.e("Mucosal damage, casts, pneumonia, ARDS")], ["CO + cyanide", F.e("Tissue hypoxia despite normal SpO₂")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Low-resource practice", "This guide"], [
["Hyperbaric oxygen", "Controversial; consider COHb > 25%, pregnancy, coma", "Not available", "100% O₂ ≥ 6 h; refer " + LB.loc()],
["Diagnosis of airway injury", "Bronchoscopy", "Clinical", "Look at posterior pharynx; intubate if doubt and transfer"],
["Cyanide antidote", "Hydroxocobalamin", "Not stocked", "Oxygen, supportive; antidote if available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>History: enclosed space, duration, burning materials (plastics, foam → cyanide), loss of consciousness ${r(1)}.</li>
<li>Upper airway: facial/perioral burns, singed nasal hair, soot in mouth/nose, carbonaceous sputum, hoarseness, stridor, swollen lips (Bhutan STG) ${r(2)}.</li>
<li>Lower airway: cough, wheeze, breathlessness, crackles.</li>
<li>CO: headache, nausea, confusion, collapse; cherry-red colour is a late, unreliable sign.</li>
<li>Cyanide: coma, seizures, hypotension, arrhythmia, apnoea.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Head injury from fall/escape", "Focal signs, scalp injury"],
["Alcohol intoxication", "Common in night fires — but do not assume"],
["Isolated CO poisoning (bukhari)", "No fire, no soot (see carbon-monoxide)"],
["Asthma/COPD exacerbation", "Background disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["COHb (co-oximetry)", "CO poisoning; standard SpO₂ cannot detect it (Merck)"],
["Blood gas and lactate", "Acidosis; lactate ≥ 8 suggests cyanide " + LB.exp()],
["Chest X-ray", "Often normal at first; baseline"],
["Laryngoscopy/bronchoscopy", "Airway oedema, soot (Merck)"],
["ECG, troponin", "CO cardiotoxicity"],
["Pregnancy test", "Fetal CO risk"]])}
` },

{ id: "staging", title: "Smoke inhalation tool", html: `
<p>Enter COHb, lactate and SpO₂ if available and tick the findings: the tool advises oxygen, intubation, CO and cyanide treatment, and observation (Merck; Bhutan STG).</p>
<div class="calc" data-calc="smokeinh"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Remove from the scene; stop the burning; ABC; cervical spine if fall or blast.</li>
<li><b>100% oxygen</b> by non-rebreather mask (or ventilator) until COHb &lt; 3–5% and symptoms resolved — at least 6 h where COHb cannot be measured ${LB.exp()} ${r(1)}.</li>
<li><b>Airway</b>: intubate early with a large tube if stridor, hoarseness, oedema or soot in the posterior pharynx, reduced consciousness, large facial/neck burns, or before long transfer (Merck).</li>
<li>Bronchospasm: nebulised ${dr("salbutamol")}; airway toilet; lung-protective ventilation for ARDS (see ards-adult).</li>
<li>Cyanide: hydroxocobalamin 5 g IV if available (Merck); supportive care, correct acidosis cautiously.</li>
<li>Skin burns: fluid resuscitation and burn care (see burns-adult, burns-child); fluid overload worsens airway oedema.</li>
<li>No routine steroids or prophylactic antibiotics ${LB.exp()}.</li>
<li>Refer to JDWNRH/regional hospital after airway is secured ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Oxygen 100%", "CO, hypoxia", "Non-rebreather 15 L/min"],
[dr("salbutamol"), "Bronchospasm", "Nebulised"],
["Hydroxocobalamin", "Cyanide", "5 g IV over 15 min (Merck); not on NEML"],
[dr("morphine"), "Pain from burns", "Titrate; watch respiration"],
["Ringer's lactate", "Burn resuscitation", "See burns-adult"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Smaller airway — obstruct sooner; intubate early"],
["Pregnancy", "Fetal haemoglobin binds CO more; longer oxygen (Merck: consider hyperbaric)"],
["Older adults, COPD", "Higher mortality; careful oxygen and fluids"],
["Firefighters, rescuers", "Also exposed — assess"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man pulled from burning house, hoarse, soot in mouth", "Intubate now before transfer"],
["Child confused, SpO₂ 99% after fire", "CO — 100% oxygen; SpO₂ is misleading"],
["Woman comatose, shocked, little skin burn", "CO + cyanide; oxygen; hydroxocobalamin if available"],
["Well after fire, normal exam", "Oxygen, observe several hours; advise return if cough/breathlessness"],
["Day 2: increasing oxygen need", "Lower airway injury/ARDS — ventilatory support"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Airway obstruction", "Merck"],
["ARDS, pneumonia", "Merck"],
["Delayed neurological sequelae of CO", "Merck"],
["Cyanide death", "Merck"],
["Tracheal stenosis after prolonged intubation", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review cognition 2–6 weeks after CO poisoning (delayed neurological syndrome) ${LB.exp()}.</li><li>Breathing problems, hoarseness persisting → ENT/chest review.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rescued from a fire", [F.s("100% oxygen now"), F.a, F.d("Stridor, hoarseness, soot + burns, low GCS?"), F.a, F.b([["Yes", F.e("Intubate early; transfer")], ["No", F.e("Observe ≥ 24 h if exposed in enclosed space")]]), F.a, F.d("Coma/shock out of proportion?"), F.a, F.b([["Yes", F.e("Treat cyanide")], ["No", F.e("Continue O₂; burns care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Trusting SpO₂", "CO missed", "Give 100% O₂ regardless"],
["Waiting for stridor to worsen", "Impossible intubation later", "Intubate early"],
["Over-resuscitating fluids", "Airway oedema worse", "Calculated fluids, monitor urine"],
["Discharging early", "Delayed lung injury", "Observe enclosed-space exposures"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is pulse oximetry misleading after a fire?", "It reads carboxyhaemoglobin as oxyhaemoglobin (Merck).")}
${qa("Student", "Signs of upper airway burn?", "Facial burns, singed nasal hair, soot, hoarseness, stridor (Merck).")}
${qa("Intern/MO", "When to suspect cyanide?", "More obtunded than COHb explains, shock, high lactate (Merck).")}
${qa("Specialist", "Antidote for cyanide in smoke inhalation?", "Hydroxocobalamin 5 g IV (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Smoke inhalation; Burns. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/burns/smoke-inhalation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, Burns (inhalation injury, referral criteria).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG burns, NEML", "<span class='pass'>Read</span>", "Inhalation injury referral"],
["Merck smoke inhalation + burns", "<span class='pass'>Read directly</span>", "Airway, CO, cyanide"],
["Oxygen duration, lactate cut-offs, observation, Bhutan availability", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "smokeinh"]], "qc")}` }
]
});
