/* Rapid sequence induction and intubation (emergency RSI) — NEW (batch N-226, 22 Dec 2026). Related: difficult-airway, arrest-adult, shock-adult, icu-sedation-analgesia, headinjury-adult, burns-adult, anaphylaxis-adult, perioperative-anaphylaxis, safe-transfer, malignant-hyperthermia. Sources (search summaries): Rapid sequence induction: where did the consensus go? (PubMed 33985541); PubMed 35373238; Pre-AeRATE trial HFNC 60 L/min (lowest SpO2 not improved, may prolong safe apnoea); SCCM guideline review 2023 (apnoeic oxygenation whenever possible; HFNO or NIV preoxygenation); Guy's and St Thomas' RSI SOP (pre-RSI assessment, position, oxygenation, haemodynamic optimisation, monitoring, equipment, drugs, briefing, post-intubation care; checklists should not delay induction); NHS Lothian ED advanced airway guideline (pre-induction checklist for every RSI; oxygen delivery prioritised); PMC6449991, PMC8116824, PMC10901228, PMC4172951; PREOXED protocol. Drug doses, DAS plan A–D, suxamethonium contraindications, capnography, CICO recalled, marked. Calculator: rsicalc. */
registerPage({
id: "rapid-sequence-intubation",
title: "Rapid sequence induction and intubation (emergency RSI)",
subtitle: "RSI is drug-assisted emergency tracheal intubation designed to minimise time from loss of airway reflexes to tube placement, limiting aspiration risk. Indications: failure to protect the airway (GCS ≤ 8 with poor reflexes), failure of oxygenation or ventilation despite NIV or HFNO, anticipated deterioration (burns, anaphylaxis, epiglottitis), and the need for transfer or procedures. Preparation (use a checklist for every RSI, e.g. NHS/DAS-based): Team roles and verbalised plan A to D: A laryngoscopy; B supraglottic airway; C facemask; D front-of-neck access (scalpel–bougie–tube); Airway assessment (LEMON/MOANS), equipment (suction, video and direct laryngoscope, bougie, two tube sizes, SGA, scalpel kit), and continuous waveform capnography; Position: ramped, ear-to-sternal notch; Preoxygenation for 3 minutes with tight-fitting mask or NIV, plus nasal cannula apnoeic oxygenation at 15 L/min or HFNO; Haemodynamic optimisation: fluids and a push-dose or running vasopressor ready, because peri-intubation hypotension and arrest are common in shock; Drugs (adult, reduce in shock): Induction: ketamine 1–2 mg/kg (0.5–1 in shock; haemodynamically favourable), or propofol 1–2 mg/kg (hypotension), or etomidate 0.3 mg/kg. Fentanyl 1–3 µg/kg optional; Neuromuscular blocker: rocuronium 1.2 mg/kg (reversible with sugammadex 16 mg/kg), or suxamethonium 1.5 mg/kg (contraindicated in hyperkalaemia, burns or crush after 24–48 h, neuromuscular disease, malignant hyperthermia history); Cricoid pressure is optional and should be released if it impedes the view; Videolaryngoscopy improves first-pass success. Confirm placement with sustained ETCO₂ waveform (\"no trace = wrong place\"). After intubation: sedation and analgesia infusions, lung-protective ventilation, gastric tube, CXR. Limit attempts to 3 (+1 by an expert); if SpO₂ falls, oxygenate with SGA or mask. \"Can't intubate, can't oxygenate\" (CICO) means front-of-neck access.",
age: "Adults (children noted)", specs: ["emerg","picu","surg"],
keywords: ["rapid sequence induction","RSI","emergency intubation","preoxygenation","apnoeic oxygenation","ketamine induction","rocuronium 1.2 mg/kg","suxamethonium","videolaryngoscopy","waveform capnography","CICO front of neck access","intubation checklist"],
related: ["arrest-adult","shock-adult","icu-sedation-analgesia","headinjury-adult","burns-adult","anaphylaxis-adult","perioperative-anaphylaxis","safe-transfer","malignant-hyperthermia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Checklist, plan A–D, ramped position, preoxygenate + apnoeic oxygenation, optimise haemodynamics, ketamine + rocuronium 1.2 mg/kg, videolaryngoscopy, confirm with waveform capnography.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Plan</h4><p>A–D, checklist.</p></div>
<div><h4>Oxygen</h4><p>3 min + nasal.</p></div>
<div><h4>Shock</h4><p>Pressor ready.</p></div>
<div><h4>Induce</h4><p>Ketamine 1–2 mg/kg.</p></div>
<div><h4>Paralyse</h4><p>Rocuronium 1.2.</p></div>
<div><h4>Confirm</h4><p>ETCO₂ trace.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In district hospitals without anaesthetists, RSI should be performed only by trained staff with capnography and a front-of-neck access kit; ketamine is the safest widely available induction agent — plan early referral and safe transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Emergency intubation is high-risk; preparation saves lives ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Apnoea with low reserve causes rapid desaturation; induction worsens shock.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cricoid pressure, induction agent choice, bag-mask ventilation during apnoea.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications as above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alternatives: NIV, HFNO, awake techniques.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Airway assessment, SpO₂, BP, K⁺ (suxamethonium).</li><li>Post-intubation CXR, ABG.</li></ul>
` },

{ id: "staging", title: "RSI tool", html: `
<p>Enter weight and shock status: the tool calculates drug doses.</p>
<div class="calc" data-calc="rsicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prepare, preoxygenate, protect circulation.${r(2,3)}</li><li>Intubate, confirm, ventilate.</li><li>Failed airway algorithm.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ketamine")}; ${dr("midazolam")}; ${dr("noradrenaline")}; ${dr("adrenaline_inf")}; propofol, etomidate, fentanyl, rocuronium, suxamethonium, sugammadex (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: ketamine 2 mg/kg, rocuronium 1 mg/kg; uncuffed/cuffed tube sizing.</li><li>Pregnancy: early desaturation, aspiration, smaller tube.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Septic shock needs intubation", "Fluids, vasopressor running, ketamine 0.5–1 mg/kg"],["SpO₂ 85% after 2 attempts", "SGA/mask, oxygenate, call help"],["CICO", "Scalpel–bougie–tube"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxia, hypotension, arrest, oesophageal intubation, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief; airway registry.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Needs intubation", [F.s("Checklist, preoxygenate, optimise"), F.a, F.d("Intubated with ETCO₂ trace?"), F.b([["Yes", F.e("Sedation, ventilation")], ["No", F.e("Plan B/C; CICO → front of neck")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Full-dose induction in shock", "Arrest", "Reduce dose, pressor"],["Persisting with failed attempts", "Hypoxia", "Max 3 + 1"],["No capnography", "Unrecognised oesophageal tube", "Always ETCO₂"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Confirm tube position?", "Sustained waveform capnography.")}
${qa("Intern/MO", "Rocuronium RSI dose?", "1.2 mg/kg.")}
${qa("Specialist", "Plan D?", "Front-of-neck access (scalpel–bougie–tube).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rapid sequence induction: where did the consensus go? (PubMed 33985541) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33985541/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NHS Lothian. ED advanced airway guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/emergency-medicine-rie/clinical-guidelines/resus/airway-emergency-department-advanced-airway-guideline/" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-3">RSI checklist/SOP for critically ill (PMC6449991) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6449991" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Checklists, preoxygenation, apnoeic oxygenation", "<span class='warn'>Search summary</span>", "Reviews/NHS"],["Doses, DAS plans, contraindications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rsicalc"]], "qc")}
` }
]
});
