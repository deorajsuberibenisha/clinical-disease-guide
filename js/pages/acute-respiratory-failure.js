/* Acute respiratory failure: type 1 and type 2 — NEW (batch N-238, 22 Dec 2026). Related: oxygen-therapy, non-invasive-ventilation, ards-adult, copd-adult, asthma-adult, pneumonia-adult, obesity-hypoventilation-syndrome, gbs-adult, myasthenia-adult, acidbase-adult. Sources (search summaries): GPnotebook, Patient.info and AMBOSS respiratory failure (citing BTS oxygen guideline): respiratory failure PaO₂ &lt; 8 kPa (60 mmHg); type 1 PaCO₂ &lt; 6.5 kPa; type 2 PaCO₂ &gt; 6.5 kPa (some sources &gt; 6 kPa / 45 mmHg; &gt; 50 mmHg); StatPearls NBK526127: HFNC for hypoxaemic failure; hypercapnia with low pH = acute or acute-on-chronic CO₂ retention needing immediate intervention. BTS 2017 oxygen targets (94–98%, 88–92%), BTS/ICS 2016 NIV criteria (pH &lt; 7.35, PaCO₂ &gt; 6.5), NIV settings, ARDS ventilation, FVC threshold recalled (not returned by search), marked. Calculator: arfcalc. */
registerPage({
id: "acute-respiratory-failure",
title: "Acute respiratory failure: type 1 and type 2",
subtitle: "Respiratory failure is PaO₂ under 8 kPa (60 mmHg) on air. Type 1 (hypoxaemic): PaCO₂ normal or low (under 6.5 kPa). Causes include pneumonia, pulmonary oedema, ARDS, PE, asthma, pneumothorax and ILD flares (V/Q mismatch, shunt); Type 2 (hypercapnic): PaCO₂ over 6.5 kPa (some use over 6.0). Causes include COPD exacerbation, obesity hypoventilation, neuromuscular weakness (Guillain–Barré, myasthenia, MND), chest wall deformity, opioid or sedative overdose, and severe exhausted asthma. Acute versus chronic is judged by pH and bicarbonate (acute: pH under 7.35 with normal HCO₃); Assessment: ABCDE, respiratory rate, work of breathing, SpO₂, ABG (or VBG for pH/CO₂ with SpO₂), chest X-ray, ECG, FBC, CRP, lactate. Also bedside lung ultrasound, peak flow or FVC (neuromuscular: FVC under 20 mL/kg is a danger sign), and drug history (opioids, naloxone). Oxygen targets (BTS): SpO₂ 94–98% for most patients; 88–92% if at risk of hypercapnia (COPD, OHS, neuromuscular disease, chest wall disease, morbid obesity). Use a controlled Venturi mask, 24–28%, and recheck the ABG; Avoid hyperoxia; Escalation: Type 1: high-flow nasal oxygen (HFNO), or CPAP for cardiogenic pulmonary oedema. Intubate for refractory hypoxaemia, exhaustion or reduced consciousness. ARDS: lung-protective ventilation (6 mL/kg PBW), and prone position if PaO₂/FiO₂ is under 150; Type 2: NIV (BiPAP) when pH is under 7.35 and PaCO₂ over 6.5 kPa despite optimal medical treatment (COPD, OHS, neuromuscular disease). Start with IPAP 15 rising to 20–25 and EPAP 4–5. Check the ABG at 1–2 hours. Agree a ceiling-of-care plan. Intubate if NIV fails (pH worsening, GCS falling, not tolerated) and appropriate; Treat the cause: bronchodilators and steroids, antibiotics, diuretics or nitrates, anticoagulation for PE, drain a pneumothorax, naloxone, IVIG or plasma exchange for neuromuscular disease.",
age: "Adults", specs: ["medicine","emerg","resp"],
keywords: ["acute respiratory failure","type 1 respiratory failure","type 2 respiratory failure","hypercapnic respiratory failure","PaO2 below 8 kPa","PaCO2 above 6.5 kPa","target SpO2 88-92","BTS oxygen targets","NIV indications pH 7.35","high-flow nasal oxygen","CO2 retention","ABG interpretation respiratory failure"],
related: ["oxygen-therapy","non-invasive-ventilation","ards-adult","copd-adult","asthma-adult","pneumonia-adult","obesity-hypoventilation-syndrome","gbs-adult","myasthenia-adult","acidbase-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PaO₂ &lt; 8 kPa = respiratory failure; PaCO₂ &gt; 6.5 = type 2; target SpO₂ 94–98% (88–92% if at risk of hypercapnia); type 1 → HFNO/CPAP/intubation; acute type 2 with pH &lt; 7.35 despite treatment → NIV; always treat the cause and set a ceiling of care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Failure</h4><p>PaO₂ &lt; 8 kPa.</p></div>
<div><h4>Type 2</h4><p>PaCO₂ &gt; 6.5.</p></div>
<div><h4>Target</h4><p>94–98% / 88–92%.</p></div>
<div><h4>Type 1</h4><p>HFNO/CPAP.</p></div>
<div><h4>NIV</h4><p>pH &lt; 7.35.</p></div>
<div><h4>Cause</h4><p>Treat it.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NIV is available at JDWNRH and regional referral hospitals; at district level use controlled (Venturi) oxygen with SpO₂ 88–92% in COPD and refer early; high altitude lowers baseline SpO₂ — interpret against local norms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common final pathway of many acute illnesses ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>V/Q mismatch and shunt (type 1); alveolar hypoventilation (type 2).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PaCO₂ cut-off 6.0 vs 6.5 kPa.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tachypnoea, accessory muscles, cyanosis, confusion, flapping tremor, drowsiness (CO₂).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumonia, oedema, PE, COPD/asthma, neuromuscular, overdose.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG, CXR, ECG, FBC, CRP, lactate.</li><li>FVC in neuromuscular disease; CTPA if PE suspected.</li></ul>
` },

{ id: "staging", title: "Blood gas tool", html: `
<p>Enter blood gas values: the tool classifies and suggests support.</p>
<div class="calc" data-calc="arfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Targeted oxygen.${r(1)}</li><li>HFNO/CPAP/NIV/intubation by type.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("ipratropium")}; ${dr("prednisolone")}; ${dr("furosemide")}; ${dr("naloxone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neuromuscular: FVC monitoring, early ICU.</li><li>Altitude residents: lower baseline SpO₂.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD, pH 7.28, PaCO₂ 9 after nebs", "NIV, ceiling of care"],["Pneumonia, SpO₂ 86% on 15 L", "HFNO, ICU review, consider intubation"],["GBS, FVC 15 mL/kg", "ICU, elective intubation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrest, hypoxic brain injury, NIV failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-discharge review; home NIV assessment for persistent hypercapnia.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypoxaemia", [F.s("ABG"), F.a, F.d("PaCO₂ > 6.5?"), F.b([["Yes", F.e("Type 2: controlled O₂, NIV if pH < 7.35")], ["No", F.e("Type 1: O₂ 94–98%, HFNO/CPAP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-flow O₂ in COPD", "CO₂ narcosis", "88–92%"],["Withholding O₂ in hypoxia", "Hypoxic injury", "Never"],["Delaying NIV", "Intubation, death", "Early ABG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Type 2 definition?", "PaO₂ &lt; 8 kPa with PaCO₂ &gt; 6.5 kPa.")}
${qa("Intern/MO", "COPD SpO₂ target?", "88–92%.")}
${qa("Specialist", "NIV threshold?", "pH &lt; 7.35 with PaCO₂ &gt; 6.5 despite treatment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GPnotebook. Respiratory failure (via search summary). <a href="https://gpnotebook.com/pages/respiratory-and-chest-medicine/respiratory-failure" target="_blank" rel="noopener">GPnotebook</a></li>
<li id="ref-2">Patient.info. Respiratory failure (via search summary). <a href="https://patient.info/doctor/emergency-medicine/respiratory-failure" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-3">StatPearls. Respiratory failure (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK526127/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, HFNC, hypercapnic acidosis", "<span class='warn'>Search summary</span>", "GPnotebook/StatPearls"],["BTS targets, NIV criteria/settings, ARDS", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "arfcalc"]], "qc")}
` }
]
});
