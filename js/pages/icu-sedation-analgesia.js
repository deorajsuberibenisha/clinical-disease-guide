/* Sedation, analgesia and delirium in the ICU (PADIS) — NEW (batch N-215, 22 Dec 2026). Related: mechanical-ventilation, delirium-adult, icu-acquired-weakness, acute-postoperative-pain, sepsis-adult, alcohol-withdrawal, non-invasive-ventilation, epilepsy-adult, rhabdomyolysis, stress-ulcer-prophylaxis. Sources (search summaries): SCCM PADIS 2018 guideline and 2025 focused update (SCCM guideline pages; SCCM blog "A look behind the PADIS focused update"; AACN key takeaways 2025 and NTI25226; Guideline Central timeline; McMaster records; PADIS visual abstract; Dutch PADIS guideline 2026 PubMed 42090788): 2025 update in Crit Care Med March 2025 — five statements on anxiety (new), agitation/sedation, delirium, immobility, sleep; suggest dexmedetomidine over propofol where light sedation and/or reduced delirium are priorities (moderate certainty); no recommendation on benzodiazepines for anxiety or antipsychotics for delirium; melatonin suggested for sleep; 29 RCTs of propofol vs dexmedetomidine vs 3 in 2018; emphasis on awake patients and CAM-ICU screening (secondary). 2018 RASS target, analgesia-first, CPOT/BPS, benzodiazepine avoidance, propofol infusion syndrome recalled, marked. Calculator: padiscalc. */
registerPage({
id: "icu-sedation-analgesia",
title: "Sedation, analgesia and delirium in the ICU (PADIS)",
subtitle: "The SCCM PADIS guidelines (2018, with a 2025 focused update) cover pain, agitation/sedation, delirium, immobility and sleep in critically ill adults, with anxiety added in 2025. Principles: Analgesia first (\"analgosedation\"): assess pain routinely with self-report (NRS) or, if non-communicative, the CPOT or BPS. Treat with opioids (fentanyl, morphine) plus multimodal adjuncts (paracetamol, ketamine low dose, regional techniques); Light sedation: target RASS −2 to 0 for most ventilated patients unless there is a specific indication for deep sedation (severe ARDS with paralysis, raised ICP, status epilepticus). Use daily sedation interruption or nurse-protocolised sedation; Sedative choice: propofol or dexmedetomidine over benzodiazepines. The 2025 update suggests dexmedetomidine over propofol when light sedation or less delirium is the priority; Delirium: screen with CAM-ICU or ICDSC. Use non-drug measures (reorientation, glasses and hearing aids, family, sleep hygiene, early mobilisation, avoid benzodiazepines). Routine antipsychotics for prevention or treatment are not recommended (no benefit); short-term haloperidol or quetiapine only for distressing agitation. Melatonin is suggested for sleep (2025); Combine with SAT and SBT pairing within the ABCDEF bundle. Withdrawal syndromes can follow prolonged opioid or sedative use, so wean gradually. Watch for propofol infusion syndrome (high dose, long duration: acidosis, rhabdomyolysis, arrhythmia) and dexmedetomidine bradycardia and hypotension.",
age: "Adults (ICU)", specs: ["medicine","emerg"],
keywords: ["ICU sedation","PADIS guideline","analgosedation","RASS","light sedation","CPOT","behavioural pain scale","CAM-ICU","dexmedetomidine","propofol","delirium ICU","daily sedation interruption"],
related: ["mechanical-ventilation","delirium-adult","icu-acquired-weakness","acute-postoperative-pain","sepsis-adult","alcohol-withdrawal","non-invasive-ventilation","epilepsy-adult","rhabdomyolysis","stress-ulcer-prophylaxis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2025 PADIS update: dexmedetomidine over propofol when light sedation/less delirium is the priority; no recommendation for antipsychotics in delirium or benzodiazepines for anxiety; melatonin for sleep.${r(1,2)} Analgesia first, light sedation (RASS −2 to 0).</p>
<div class="glance">
<div><h4>Pain</h4><p>CPOT/BPS.</p></div>
<div><h4>First</h4><p>Analgesia.</p></div>
<div><h4>Target</h4><p>RASS −2 to 0.</p></div>
<div><h4>Sedative</h4><p>Propofol/dex.</p></div>
<div><h4>Avoid</h4><p>Benzodiazepines.</p></div>
<div><h4>Delirium</h4><p>CAM-ICU.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Where dexmedetomidine is unavailable, use morphine or fentanyl-based analgosedation with propofol, daily interruption and RASS charting; reserve midazolam for seizures or when nothing else is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Deep sedation increases ventilation days and mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benzodiazepines and deep sedation promote delirium and immobility.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dexmedetomidine vs propofol priority.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Agitation, ventilator dyssynchrony, hypoactive delirium (often missed).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain, hypoxia, hypoglycaemia, withdrawal, sepsis, urinary retention.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>RASS, CPOT/BPS, CAM-ICU each shift.</li><li>Look for causes of agitation.</li></ul>
` },

{ id: "staging", title: "PADIS tool", html: `
<p>Enter scores: the tool suggests sedation/analgesia action.</p>
<div class="calc" data-calc="padiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Analgesia first.</li><li>Light sedation with propofol or dexmedetomidine.${r(1)}</li><li>Daily SAT + SBT.</li><li>Non-drug delirium bundle; melatonin.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("ketamine")}; ${dr("paracetamol")}; ${dr("midazolam")}; ${dr("haloperidol")}; propofol, dexmedetomidine, fentanyl (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Alcohol withdrawal: benzodiazepines appropriate.</li><li>Raised ICP: deeper sedation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["RASS +3 pulling tube", "Exclude pain/hypoxia; bolus; consider dex"],["RASS −4 on day 4", "Stop sedation, SAT"],["Hypotension on dexmedetomidine", "Reduce dose, alternative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delirium, ICUAW, withdrawal, propofol infusion syndrome, bradycardia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wean infusions gradually; PICS follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ventilated adult", [F.s("Assess pain (CPOT) → treat"), F.a, F.d("RASS on target −2 to 0?"), F.b([["Yes", F.e("Continue, daily SAT")], ["No", F.e("Adjust; CAM-ICU")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sedating pain", "Under-treated pain", "Analgesia first"],["Midazolam infusions", "Delirium, prolonged ventilation", "Propofol/dex"],["Routine haloperidol", "No benefit", "Non-drug bundle"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pain tool if intubated?", "CPOT or BPS.")}
${qa("Intern/MO", "Usual RASS target?", "−2 to 0.")}
${qa("Specialist", "2025 sedative suggestion?", "Dexmedetomidine over propofol when light sedation/less delirium prioritised.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SCCM. Focused update to the PADIS guideline (2025) (via search summary). <a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/focused-update-padis-guideline" target="_blank" rel="noopener">SCCM</a></li>
<li id="ref-2">AACN. Key takeaways from the 2025 PADIS focused update (via search summary). <a href="https://www.aacn.org/blog/key-takeaways-2025-update-padis-guidelines" target="_blank" rel="noopener">AACN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2025 statements (dex vs propofol, antipsychotics, melatonin)", "<span class='warn'>Search summary</span>", "SCCM 2025"],["RASS target, CPOT/BPS, analgesia-first", "<span class='warn'>Recalled</span>", "Marked (2018)"],["Calculator", "<span class='pass'>Tested</span>", "padiscalc"]], "qc")}
` }
]
});
