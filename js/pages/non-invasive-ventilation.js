/* Non-invasive ventilation (NIV) in acute respiratory failure — NEW (batch N-207, 22 Dec 2026). Related: copd-adult, obesity-hypoventilation-syndrome, mechanical-ventilation, oxygen-therapy, hf-adult, mnd-adult, neuromuscular-child, acidbase-adult, osa-adult, resuscitation-decisions. Sources (search summaries): Rochwerg B, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure (Eur Respir J 2017;50:1602426; PubMed 28860265; Guideline Central; ATS NIV resource): bilevel NIV considered when pH ≤ 7.35, PaCO2 &gt; 45 mmHg and RR &gt; 20–24 despite standard therapy; no lower pH limit below which a trial is inappropriate. Davidson AC, et al. BTS/ICS guideline for ventilatory management of AHRF in adults (Thorax 2016;71 Suppl 2:ii1): start NIV when pH &lt; 7.35 and pCO2 &gt; 6.5 kPa persist despite optimal medical therapy; SpO2 88–92% in all causes of AHRF treated by NIV. NHS Lanarkshire NIV in AHRF protocol: IPAP − EPAP = pressure support. ERS 2019 long-term NIV in COPD guideline; PMC4800170; PMC6542238. Starting pressures, titration, HDU for pH &lt; 7.25, contraindications, cardiogenic pulmonary oedema, HFNO for hypoxaemic failure, ceiling decisions recalled, marked. Calculator: nivcalc. */
registerPage({
id: "non-invasive-ventilation",
title: "Non-invasive ventilation (NIV) in acute respiratory failure",
subtitle: "Non-invasive ventilation delivers positive pressure through a mask without intubation. Bilevel NIV (IPAP/EPAP) is the treatment of choice for acute hypercapnic respiratory failure in COPD exacerbations. Start it when pH < 7.35 and PaCO2 > 6.5 kPa (49 mmHg) persist despite optimal medical therapy, usually with RR > 20–24 (ERS/ATS 2017, BTS/ICS). It reduces intubation and mortality, and there is no lower pH limit below which a trial is inappropriate, but pH < 7.25 needs an HDU/ICU setting. Other strong indications: cardiogenic pulmonary oedema (CPAP or bilevel), obesity hypoventilation, neuromuscular disease and chest wall deformity, and immunocompromised patients and post-extubation in selected cases. Typical starting settings: EPAP 4–5 cmH2O, IPAP 10–15 cmH2O, rising over 10–30 minutes to 20–30 cmH2O as tolerated. Target SpO2 88–92%. Reassess the blood gas at 1–2 hours. Plan in advance whether NIV is the ceiling of treatment. Contraindications include respiratory arrest, inability to protect the airway, uncontrolled vomiting, an undrained pneumothorax, facial trauma and severe agitation. High-flow nasal oxygen suits hypoxaemic (type 1) failure.",
age: "Adults", specs: ["resp","emerg","medicine"],
keywords: ["non-invasive ventilation","NIV","BiPAP","bilevel positive airway pressure","CPAP","acute hypercapnic respiratory failure","COPD exacerbation NIV","IPAP EPAP settings","type 2 respiratory failure","high-flow nasal oxygen","pH 7.35","ceiling of treatment"],
related: ["copd-adult","obesity-hypoventilation-syndrome","mechanical-ventilation","oxygen-therapy","hf-adult","mnd-adult","neuromuscular-child","acidbase-adult","osa-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start NIV when pH &lt; 7.35 and pCO₂ &gt; 6.5 kPa persist despite optimal therapy;${r(2)} no lower pH limit for a trial;${r(1)} target SpO₂ 88–92%.${r(2)}</p>
<div class="glance">
<div><h4>Indication</h4><p>pH &lt; 7.35, ↑CO₂.</p></div>
<div><h4>Start</h4><p>EPAP 4–5, IPAP 10–15.</p></div>
<div><h4>Titrate</h4><p>IPAP to 20–30.</p></div>
<div><h4>SpO₂</h4><p>88–92%.</p></div>
<div><h4>Recheck</h4><p>Gas 1–2 h.</p></div>
<div><h4>Plan</h4><p>Ceiling of care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>BiPAP machines are available at JDWNRH and some regional hospitals; COPD from biomass smoke is common — start NIV early in a monitored bed and decide escalation with the family in advance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>NIV for COPD AHRF roughly halves intubation and mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IPAP supports ventilation, lowering CO₂; EPAP offsets intrinsic PEEP, recruits alveoli and splints upper airway.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>pH thresholds; setting (ward vs HDU).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, accessory muscle use, drowsiness, flap, bounding pulse (CO₂ retention).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Causes of hypercapnia: COPD, OHS, neuromuscular disease, sedative overdose, chest wall deformity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG before and 1–2 h after starting.</li><li>CXR (pneumothorax), ECG, bloods.</li></ul>
` },

{ id: "staging", title: "NIV tool", html: `
<p>Enter blood gas: the tool advises on NIV and settings.</p>
<div class="calc" data-calc="nivcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Optimal medical therapy first (bronchodilators, steroids, controlled O₂).</li><li>NIV if criteria met; full face mask; EPAP 4–5, IPAP 10–15 → titrate up.${r(3)}</li><li>Recheck ABG at 1–2 h; escalate if worse (intubation if appropriate).</li><li>Wean as pH and CO₂ normalise (reduce hours).</li><li>Document ceiling of treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("ipratropium")}; ${dr("prednisolone")}; ${dr("furosemide")} (pulmonary oedema).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neuromuscular disease: lower threshold, may need backup rate.</li><li>OHS: higher EPAP for airway obstruction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["pH 7.22, alert", "NIV in HDU, intubation plan"],["Vomiting, GCS 7", "Intubate if appropriate (NIV contraindicated)"],["Failing NIV, frail", "Palliative care per ceiling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pressure ulcers, aspiration, gastric distension, pneumothorax, delayed intubation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Consider home NIV for persistent hypercapnia after COPD exacerbation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypercapnic acidosis", [F.s("Optimal medical therapy"), F.a, F.d("pH &lt; 7.35 persists?"), F.b([["Yes", F.e("NIV, ABG 1–2 h")], ["No", F.e("Continue therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-flow oxygen in COPD", "Worse hypercapnia", "88–92%"],["Low IPAP not titrated", "NIV failure", "Increase to 20+"],["No escalation plan", "Delayed decisions", "Document ceiling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "NIV indication in COPD?", "pH &lt; 7.35 with pCO₂ &gt; 6.5 kPa.")}
${qa("Intern/MO", "Target SpO₂?", "88–92%.")}
${qa("Specialist", "When to recheck gas?", "1–2 h after starting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rochwerg B, et al. ERS/ATS NIV guideline 2017 (PubMed 28860265) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28860265/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">BTS/ICS guideline for ventilatory management of AHRF (Thorax 2016) (via search summary). <a href="https://thorax.bmj.com/content/71/Suppl_2/ii1" target="_blank" rel="noopener">Thorax</a></li>
<li id="ref-3">NHS Lanarkshire. NIV in adults with AHRF (via search summary). <a href="https://rightdecisions.scot.nhs.uk/nhsl-guidelines/respiratory/non-invasive-ventilation-in-adults-with-acute-hypercapnic-respiratory-failure" target="_blank" rel="noopener">NHS Lanarkshire</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, no lower pH limit, SpO₂ target", "<span class='warn'>Search summary</span>", "ERS/ATS, BTS"],["Settings, contraindications, HFNO", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nivcalc"]], "qc")}
` }
]
});
