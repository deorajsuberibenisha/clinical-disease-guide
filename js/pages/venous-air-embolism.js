/* Venous air embolism — NEW (batch N-410, 22 Dec 2026). Related: central-line-infection, decompression-illness, post-cardiac-arrest-care, patent-foramen-ovale, stroke-adult, fat-embolism-syndrome, dialysis-adult, blast-injury, shock-adult, central-venous-catheter. Sources (search summaries): Intensive Care Society guideline (100% oxygen, mill-wheel murmur definition); PMC12349176, PMC11326069, PMC10546929 (Durant manoeuvre, SVC pressure, case reports with CT/TOE); Neurology review (Air Embolism, Florence — hyperbaric availability, cerebral efficacy uncertain); CCJM 2020 87(12):718 (supine/Trendelenburg for insertion/removal); PMC8048767, PMC5126790, PMC3794207; EyeWiki paradoxical air embolism. Other causes, clinical features, lethal volume, step-by-step actions, aspiration, prevention steps recalled, marked. Calculator: vaecalc. */
registerPage({
id: "venous-air-embolism",
title: "Venous air embolism",
subtitle: "ICS guideline and reviews (via search summary): air entering veins (classically at central line insertion/removal, when SVC pressure is low); Durant manoeuvre — left lateral decubitus ± Trendelenburg to keep air out of the right ventricular outflow tract; sources conflict on removal position — supine or Trendelenburg recommended for insertion and removal; give 100% oxygen during resuscitation until gas embolism excluded; hyperbaric oxygen is definitive for severe cases, best early, not available in most hospitals; mill-wheel murmur — splashing sound from gas in heart chambers; diagnosis often by CT (air in right ventricle) or TOE (bubbles). Recalled: other causes — neurosurgery in sitting position, laparoscopy, caesarean section, endoscopy (ERCP), haemodialysis, pressurised infusions, trauma, diving (arterial gas embolism from lung barotrauma); clinical — sudden breathlessness, gasping, chest pain, hypotension, hypoxia, drop in end-tidal CO₂, arrhythmia, cardiac arrest; paradoxical arterial embolism through PFO causes stroke/MI; lethal volume ~200–300 mL (3–5 mL/kg); immediate actions — stop entry (clamp line, occlusive dressing, flood surgical field), place patient head-down left lateral, 100% oxygen, fluids/vasopressors, aspirate air via central catheter in right atrium, CPR (chest compressions may break up airlock); prevention — Valsalva/head-down during line removal, occlusive dressing, lie flat 30 minutes after.",
age: "Any age (hospitalised patients with central lines/procedures)", specs: ["emerg","medicine","picu"],
keywords: ["air embolism","venous air embolism","gas embolism","central line removal collapse","durant manoeuvre","mill wheel murmur","hyperbaric oxygen embolism","sudden collapse after line removal","paradoxical air embolism"],
related: ["central-line-infection","decompression-illness","post-cardiac-arrest-care","patent-foramen-ovale","stroke-adult","fat-embolism-syndrome","dialysis-adult","blast-injury","shock-adult","central-venous-catheter"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden breathlessness, chest pain, low blood pressure, falling oxygen or end-tidal CO₂, or new neurological signs during or just after central line insertion or removal, surgery, endoscopy or dialysis suggests air embolism; stop more air entering (clamp line, occlusive dressing), put the patient head-down on the left side (Durant), give 100% oxygen, support circulation, try to aspirate air through a central catheter, and arrange hyperbaric oxygen for neurological or severe cases.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>CVC in/out.</p></div>
<div><h4>Signs</h4><p>Dyspnoea, shock.</p></div>
<div><h4>Position</h4><p>Left lateral, head down.</p></div>
<div><h4>O₂</h4><p>100%.</p></div>
<div><h4>Severe</h4><p>Hyperbaric.</p></div>
<div><h4>Prevent</h4><p>Flat, occlusive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hyperbaric oxygen is not available locally — prevention during central line removal (patient flat or head-down, Valsalva, occlusive dressing, lie flat 30 min) is essential; treat with 100% oxygen, positioning and supportive care at JDWNRH ICU ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon but probably under-recognised; mortality high when large (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Air entering a vein travels to the right heart, forming an airlock in the RV outflow tract or obstructing pulmonary vessels, causing acute right heart failure and V/Q mismatch; through a PFO it embolises to brain or coronaries.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Recommended position for line removal (supine/Trendelenburg) and treatment (left lateral) differ.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Gasp, cough, dyspnoea, chest pain, hypoxia.</li><li>Hypotension, tachycardia, arrhythmia, cardiac arrest.</li><li>Mill-wheel murmur; raised JVP.</li><li>Confusion, seizures, focal deficits (arterial/paradoxical).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pulmonary thromboembolism", "Risk factors, CTPA clot"],["Tension pneumothorax", "Absent breath sounds, tracheal shift"],["Anaphylaxis", "Rash, bronchospasm"],["Myocardial infarction", "ECG, troponin"],["Vasovagal", "Bradycardia, quick recovery"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; end-tidal CO₂ fall, ECG.</li><li>Echo/TOE (bubbles); CT chest/head (air).</li><li>ABG.</li></ul>
` },

{ id: "staging", title: "Air embolism tool", html: `
<p>Enter context and signs: the tool suggests likelihood and immediate steps.</p>
<div class="calc" data-calc="vaecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop entry: clamp catheter, occlusive dressing, flood surgical field.${r(1,2)}</li><li>Left lateral decubitus with head down; 100% oxygen.</li><li>Aspirate air via central catheter; fluids, vasopressors (${dr("noradrenaline")}); CPR if arrest.</li><li>Hyperbaric oxygen for neurological or severe cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid nitrous oxide anaesthesia (expands bubbles).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: smaller volumes lethal.</li><li>PFO: higher stroke risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Collapse after CVC removal sitting up", "Lie flat/left lateral, occlude site, O₂"],["Confusion after line removal", "CT head, hyperbaric referral"],["Arrest during procedure", "CPR, aspirate via CVC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, stroke, myocardial infarction, pulmonary oedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological assessment; incident review and teaching.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden collapse during line/procedure", [F.s("Stop air entry"), F.a, F.s("Left lateral head-down, 100% O₂"), F.a, F.d("Neurological signs or severe?"), F.b([["Yes", F.e("Hyperbaric oxygen")], ["No", F.e("Supportive care, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Removing CVC with patient upright", "Air entry", "Flat/head-down, Valsalva"],["Non-occlusive dressing", "Delayed air entry", "Occlusive dressing"],["Not considering air embolism", "Delay", "Think in procedural collapse"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Position for treatment?", "Left lateral decubitus, head down (Durant).")}
${qa("Intern/MO", "Auscultatory sign?", "Mill-wheel murmur.")}
${qa("Specialist", "Definitive therapy for severe cases?", "Hyperbaric oxygen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Intensive Care Society. Gas embolism guidance (via search summary). <a href="https://ics.ac.uk/asset/64C45210-50BD-464A-AD28EE4B19D90023" target="_blank" rel="noopener">ICS</a></li>
<li id="ref-2">Venous air embolism review (via search summary). <a href="https://www.ccjm.org/content/87/12/718.full.pdf" target="_blank" rel="noopener">CCJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Positioning, oxygen, hyperbaric, mill-wheel, imaging", "<span class='warn'>Search summary</span>", "ICS/reviews"],["Causes, signs, lethal volume, steps, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vaecalc"]], "qc")}
` }
]
});
