/* Mechanical ventilation: basics and lung-protective settings — NEW (batch N-200, 22 Dec 2026). Related: ards-adult, oxygen-therapy, difficult-airway, hospital-acquired-pneumonia, sepsis-adult, copd-adult, asthma-adult, post-cardiac-arrest-care, tracheostomy-care, pards-child. Sources (search summaries): Grasselli G, et al. ESICM guidelines on ARDS: definition, phenotyping and respiratory support strategies (Intensive Care Med 2023;49:727–759; doi 10.1007/s00134-023-07050-7; PMC pmid 37326646; QUB, Utrecht, Johns Hopkins, Galway repositories). Qadir N, et al. ATS 2023 guideline. Comparison "Application of new ARDS guidelines at the bedside" (PMC12040422; eScholarship): low tidal volume 4–8 mL/kg PBW strongly recommended; plateau &lt; 30 cmH2O (ATS statement); ESICM no PEEP recommendation; ATS higher PEEP without recruitment manoeuvres in moderate–severe ARDS (conditional); prone positioning for moderate–severe ARDS; ATS prone &gt; 12 h/day severe ARDS (strong); against prolonged recruitment manoeuvres. PBW formulas, driving pressure &lt; 15, initial settings, SpO2 targets, VAP bundle, SBT criteria, sedation (analgesia-first, RASS 0 to −2), obstructive lung disease settings (low rate, long expiratory time) recalled, marked. Calculator: ventcalc. */
registerPage({
id: "mechanical-ventilation",
title: "Mechanical ventilation: basics and lung-protective settings",
subtitle: "Invasive mechanical ventilation supports patients with respiratory failure, airway protection needs, shock or post-arrest care. Use lung-protective ventilation for everyone, and especially in ARDS. Set tidal volume at 6 mL/kg predicted body weight (range 4–8 mL/kg, strongly recommended by ESICM and ATS 2023). Keep plateau pressure < 30 cmH2O and driving pressure ideally < 15. Choose PEEP by FiO2 and oxygenation: ATS suggests higher PEEP in moderate–severe ARDS, while ESICM made no PEEP recommendation. Target SpO2 92–96% (88–92% in hypercapnic patients) and accept permissive hypercapnia. Use prone positioning > 12 h/day in moderate–severe ARDS. Avoid prolonged recruitment manoeuvres. Apply a VAP-prevention bundle (head up 30–45°, sedation holds, oral care, subglottic suction). Assess daily for spontaneous breathing trials and extubation readiness, with light sedation (analgesia first).",
age: "Adults (paediatric principles similar)", specs: ["emerg","medicine","picu","resp"],
keywords: ["mechanical ventilation","lung protective ventilation","tidal volume 6 mL/kg","predicted body weight","plateau pressure 30","driving pressure","PEEP FiO2 table","ventilator settings","prone positioning","permissive hypercapnia","spontaneous breathing trial","ventilator-associated pneumonia bundle"],
related: ["ards-adult","oxygen-therapy","hospital-acquired-pneumonia","sepsis-adult","copd-adult","asthma-adult","post-cardiac-arrest-care","tracheostomy-care","pards-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tidal volume 4–8 mL/kg PBW (strong);${r(1,2)} plateau &lt; 30 cmH₂O; prone for moderate–severe ARDS (&gt; 12 h/day);${r(2)} ESICM no PEEP recommendation, ATS suggests higher PEEP.${r(2)}</p>
<div class="glance">
<div><h4>Vt</h4><p>6 mL/kg PBW.</p></div>
<div><h4>Pplat</h4><p>&lt; 30.</p></div>
<div><h4>ΔP</h4><p>&lt; 15.</p></div>
<div><h4>SpO₂</h4><p>92–96%.</p></div>
<div><h4>ARDS</h4><p>Prone.</p></div>
<div><h4>Daily</h4><p>SBT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ventilators are concentrated at JDWNRH and regional referral hospitals (expanded after COVID-19); use predicted body weight (from height), not actual weight, for tidal volume ${LB.loc()}. Proning is feasible with trained nursing teams ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ventilator-induced lung injury from volutrauma, barotrauma and atelectrauma worsens outcomes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Small functional "baby lung" in ARDS; large volumes overdistend; PEEP maintains recruitment; driving pressure reflects strain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PEEP strategy; recruitment manoeuvres.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications: hypoxaemic or hypercapnic failure not responding to NIV/HFNO, GCS ≤ 8, shock, exhaustion, airway threat.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Causes of high pressures: bronchospasm, secretions, tube kink, pneumothorax, auto-PEEP, abdominal hypertension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG 30 minutes after changes; CXR (tube position).</li><li>Plateau pressure (inspiratory hold), auto-PEEP (expiratory hold).</li></ul>
` },

{ id: "staging", title: "Ventilator tool", html: `
<p>Enter height, sex and pressures: the tool gives PBW, tidal volumes and checks.</p>
<div class="calc" data-calc="ventcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Initial: volume control, Vt 6 mL/kg PBW, RR 14–20, PEEP 5–10, FiO₂ to SpO₂ 92–96%.</li><li>Keep Pplat &lt; 30, ΔP &lt; 15; permissive hypercapnia (pH &gt; 7.20).${r(2)}</li><li>ARDS P/F &lt; 150: prone &gt; 12–16 h/day; consider neuromuscular blockade early in severe cases.${r(2)}</li><li>Asthma/COPD: low rate, long expiration, watch auto-PEEP.</li><li>VAP bundle; daily sedation hold and SBT.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("midazolam")}; ${dr("ketamine")}; ${dr("morphine")}; ${dr("noradrenaline")}; propofol, fentanyl, rocuronium (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obesity: PBW for Vt, higher PEEP often needed.</li><li>Pregnancy: target higher PaO₂, PaCO₂ 4–4.5 kPa.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden high pressure + hypotension", "DOPES: Displacement, Obstruction, Pneumothorax, Equipment, Stacking"],["Asthma, Pplat high, BP falling", "Disconnect, allow exhalation, reduce rate"],["P/F 90 on FiO₂ 0.8", "Prone, PEEP, paralysis; ECMO consider"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>VILI, pneumothorax, VAP, hypotension, ICU weakness, delirium, tracheal injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wean, extubate; post-ICU rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intubated patient", [F.s("Vt 6 mL/kg PBW, PEEP, FiO₂"), F.a, F.d("Pplat &lt; 30, SpO₂ on target?"), F.b([["Yes", F.e("Daily SBT, VAP bundle")], ["No (ARDS)", F.e("Adjust PEEP, prone, paralysis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Vt by actual weight", "Volutrauma", "Use PBW"],["Hyperoxia", "Harm", "Titrate FiO₂"],["Deep sedation", "Prolonged ventilation", "Light sedation, daily hold"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Protective tidal volume?", "6 mL/kg predicted body weight.")}
${qa("Intern/MO", "Plateau limit?", "&lt; 30 cmH₂O.")}
${qa("Specialist", "Proning duration in severe ARDS?", "&gt; 12 hours/day.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Grasselli G, et al. ESICM ARDS guidelines 2023 (via search summary). <a href="https://link.springer.com/doi/10.1007/s00134-023-07050-7" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Application of new ARDS guidelines at the bedside (PMC12040422) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12040422/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Vt 4–8, Pplat, PEEP difference, prone, RM", "<span class='warn'>Search summary</span>", "ESICM/ATS 2023"],["Initial settings, VAP, SBT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ventcalc"]], "qc")}
` }
]
});
