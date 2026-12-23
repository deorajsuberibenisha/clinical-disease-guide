/* Hypoxaemia (low oxygen saturation): approach — NEW (batch N-246, 22 Dec 2026). Related: oxygen-therapy, acidbase-adult, acute-respiratory-failure, pneumonia-adult, copd-adult, vte-adult, pneumothorax-adult, ards-adult, altitude-adult, methaemoglobinaemia. Sources (search summaries): BTS guideline for oxygen use in healthcare and emergency settings (O'Driscoll et al., Thorax 2017;72 Suppl 1:i1–i89): target 94–98% for most acutely ill patients; some people over 70 may be 92–94% when stable; 88–92% for those at risk of hypercapnic respiratory failure pending blood gas, adjust to 94–98% if PCO₂ normal unless history of hypercapnic failure. Mechanisms, A–a gradient, oximetry bias, NIV criteria, altitude recalled, marked. Calculator: hypoxcalc. */
registerPage({
id: "hypoxaemia-approach",
title: "Hypoxaemia (low oxygen saturation): approach",
subtitle: "Hypoxaemia: SpO₂ under 94% or PaO₂ under 8 kPa (60 mmHg) is respiratory failure (type 1 if PaCO₂ is normal or low; type 2 if PaCO₂ is over 6.0 kPa). Targets (BTS 2017): SpO₂ 94–98% for most acutely ill adults. 88–92% for those at risk of hypercapnic respiratory failure (COPD, obesity hypoventilation, neuromuscular disease, chest wall deformity) pending blood gas, adjusted to 94–98% if PaCO₂ is normal and there is no history of hypercapnic failure. Healthy older people may run 92–94%. Check the reading: a good waveform, warm fingers, no nail polish. Pulse oximetry can overestimate SpO₂ in people with darker skin (occult hypoxaemia), so take an ABG if in doubt. Carbon monoxide gives a falsely normal SpO₂. Methaemoglobinaemia plateaus around 85%. Mechanisms: V/Q mismatch: commonest (pneumonia, COPD, asthma, PE). Corrects with oxygen; Shunt: ARDS, atelectasis, intracardiac or AVM. Poor response to oxygen; Hypoventilation: normal A–a gradient with high CO₂ (opioids, sedatives, neuromuscular disease, obesity); Diffusion limitation (ILD; desaturates on exertion); Low inspired oxygen (altitude: relevant in Bhutan, where normal SpO₂ above 2500 m is lower); A–a gradient: PAO₂ = FiO₂ × (Patm − 6.3) − PaCO₂/0.8 (kPa). Normal is under about 2 kPa when young, rising with age. Common acute causes: pneumonia, COPD or asthma exacerbation, pulmonary oedema, PE, pneumothorax, ARDS, sepsis, opioid toxicity, high-altitude pulmonary oedema. Escalation: Nasal cannula, then Venturi or face mask, then reservoir mask; High-flow nasal oxygen, CPAP (pulmonary oedema, COVID), NIV for hypercapnic acidosis (pH under 7.35 with PaCO₂ over 6.5 kPa in COPD); Intubation if exhausted, GCS falling, or failing; Senior and critical care review if FiO₂ needs to be 40% or more or saturation is falling;",
age: "Adults", specs: ["resp","emerg","medicine"],
keywords: ["hypoxaemia","low oxygen saturation","type 1 respiratory failure","type 2 respiratory failure","target saturation 94-98","88-92 COPD","A-a gradient","V/Q mismatch shunt hypoventilation","pulse oximetry skin pigmentation","high altitude SpO2","high-flow nasal oxygen","NIV hypercapnic acidosis"],
related: ["oxygen-therapy","acidbase-adult","acute-respiratory-failure","pneumonia-adult","copd-adult","vte-adult","pneumothorax-adult","ards-adult","altitude-adult","methaemoglobinaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Target SpO₂ 94–98% (88–92% if at risk of hypercapnia, until gas known); check the probe and get an ABG; type 1 (low O₂, normal/low CO₂) vs type 2 (high CO₂); A–a gradient separates hypoventilation (normal) from lung disease; escalate early if FiO₂ ≥ 40% needed.${r(1,2)}</p>
<div class="glance">
<div><h4>Target</h4><p>94–98%.</p></div>
<div><h4>COPD risk</h4><p>88–92%.</p></div>
<div><h4>Type 2</h4><p>CO₂ &gt; 6.</p></div>
<div><h4>A–a normal</h4><p>Hypoventilation.</p></div>
<div><h4>No O₂ response</h4><p>Shunt.</p></div>
<div><h4>Dark skin</h4><p>ABG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>At altitude (Thimphu ~2300 m, higher in the north) healthy SpO₂ is lower than at sea level — interpret with the patient's baseline and altitude; high-altitude pulmonary oedema occurs in travellers and herders ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treat the number, then find the cause ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>V/Q mismatch, shunt, hypoventilation, diffusion limitation, low FiO₂.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Conservative vs liberal oxygen targets in critical care.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, tachypnoea, confusion, cyanosis (late).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumonia, COPD, asthma, oedema, PE, pneumothorax, ARDS, hypoventilation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG, CXR, ECG.</li><li>CTPA, echo, CK, drug levels as indicated.</li></ul>
` },

{ id: "staging", title: "Hypoxaemia tool", html: `
<p>Enter blood gas values: the tool classifies failure and calculates the A–a gradient.</p>
<div class="calc" data-calc="hypoxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Targeted oxygen; treat cause.${r(1,2)}</li><li>NIV/HFNO/intubation as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("furosemide")}; ${dr("naloxone")} (opioid hypoventilation); antibiotics per cause.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>COPD: controlled oxygen.</li><li>Pregnancy: target ≥ 95%.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD, SpO₂ 98% on 6 L, drowsy", "Over-oxygenation — gas, reduce O₂, NIV"],["SpO₂ 82% not improving on 15 L", "Shunt — ARDS/oedema, CPAP, ICU"],["Post-op, RR 8, pinpoint pupils", "Opioid — naloxone"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrest, hypoxic brain injury, CO₂ narcosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ambulatory oximetry and LTOT assessment if chronic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("SpO₂ below target", [F.s("Oxygen to target; ABG"), F.a, F.d("PaCO₂ > 6 kPa?"), F.b([["Yes", F.e("Type 2: controlled O₂, consider NIV")], ["No", F.e("Type 1: find cause (CXR, CTPA)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-flow O₂ in COPD", "CO₂ narcosis", "88–92%"],["Trusting SpO₂ in CO poisoning", "Missed hypoxia", "CO-oximetry"],["Delaying escalation", "Arrest", "Early ICU"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal target?", "94–98%.")}
${qa("Intern/MO", "Type 2 failure?", "PaO₂ &lt; 8, PaCO₂ &gt; 6 kPa.")}
${qa("Specialist", "Normal A–a with hypoxia?", "Hypoventilation or low FiO₂.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">O'Driscoll BR, et al. BTS guideline for oxygen use (Thorax 2017) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">BTS emergency oxygen guideline — hospital summary (via search summary). <a href="https://www.brit-thoracic.org.uk/quality-improvement/guidelines/emergency-oxygen" target="_blank" rel="noopener">BTS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Saturation targets", "<span class='warn'>Search summary</span>", "BTS 2017"],["Mechanisms, A–a, NIV, oximetry bias", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypoxcalc"]], "qc")}
` }
]
});
