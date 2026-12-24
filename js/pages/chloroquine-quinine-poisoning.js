/* Chloroquine, hydroxychloroquine and quinine poisoning — NEW (batch N-359, 22 Dec 2026). Related: poisoning-adult, poisoning-child, malaria-adult, malaria-child, sle-adult, drug-induced-qt-prolongation, potassium-adult, tricyclic-overdose, dmard-monitoring, rapid-sequence-intubation. Sources (search summaries): Management of chloroquine and hydroxychloroquine poisoning: do not miss the time of tracheal intubation (PMC7972374 — triggers dose ≥ 4 g, SBP ≤ 100 mmHg, QRS ≥ 100 ms; GCS not a guide) and reply (PMC7972379); review PMC7211615 (early intubation, high-dose diazepam ~2 mg/kg then 1–2 mg/kg/day; bicarbonate controversial; ECTR ineffective); case reports PMC7598546 (wide QRS, long QTc, hypokalaemia; QRS narrowed with NaCl and diazepam) and J Med Toxicol s13181-020-00790-8 (diazepam boluses to QRS < 100 ms); PubMed 33353811 (hypertonic saline over bicarbonate); PMC7390560 (supportive care, toxicologist). Rebound K, quinine cinchonism/blindness/hypoglycaemia, paediatric lethality recalled, marked. Calculator: cqcalc. */
registerPage({
id: "chloroquine-quinine-poisoning",
title: "Chloroquine, hydroxychloroquine and quinine poisoning",
subtitle: "Highly lethal in overdose: rapid sodium- and potassium-channel blockade causes a wide QRS, long QT, hypotension, VT/VF, seizures and severe hypokalaemia (intracellular shift) (via search summary). Treatment (via search summary): Early intubation and ventilation, with suggested triggers of dose 4 g or more, SBP 100 mmHg or below, or QRS 100 ms or more; High-dose diazepam (about 2 mg/kg IV then infusion); Adrenaline infusion for hypotension; Hypertonic saline preferred to bicarbonate for QRS widening (bicarbonate worsens hypokalaemia); Dialysis is ineffective; Recalled: Do not over-correct potassium (rebound hyperkalaemia); Quinine adds cinchonism (tinnitus, deafness) and sudden blindness (retinal toxicity, usually partly reversible); Hypoglycaemia (quinine stimulates insulin); Children: 1–2 tablets can be fatal;",
age: "Adults and children", specs: ["emerg","medicine","picu"],
keywords: ["chloroquine overdose","hydroxychloroquine overdose","quinine poisoning","antimalarial overdose","QRS widening","hypokalaemia overdose","high-dose diazepam","adrenaline infusion","early intubation","cinchonism","quinine blindness","one pill can kill"],
related: ["poisoning-adult","poisoning-child","malaria-adult","malaria-child","sle-adult","drug-induced-qt-prolongation","potassium-adult","tricyclic-overdose","dmard-monitoring","rapid-sequence-intubation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chloroquine, hydroxychloroquine and quinine overdoses can kill within hours from wide-complex arrhythmias and shock: monitor the ECG, check potassium (often profoundly low — replace cautiously because it rebounds) and glucose, intubate early when the dose is large (4 g or more), blood pressure low or QRS 100 ms or more, give high-dose diazepam and an adrenaline infusion, use hypertonic saline rather than bicarbonate for QRS widening, and remember that quinine also causes tinnitus, deafness, hypoglycaemia and sudden blindness.${r(1,2,3)}</p>
<div class="glance">
<div><h4>ECG</h4><p>Wide QRS, long QT.</p></div>
<div><h4>K</h4><p>Very low.</p></div>
<div><h4>Airway</h4><p>Intubate early.</p></div>
<div><h4>Diazepam</h4><p>High dose.</p></div>
<div><h4>BP</h4><p>Adrenaline.</p></div>
<div><h4>Quinine</h4><p>Blindness, ↓glucose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, antimalarial use has fallen with malaria elimination, but hydroxychloroquine is common for lupus and arthritis — counsel patients on safe storage away from children ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Narrow margin between therapeutic and toxic doses (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sodium and potassium channel blockade, myocardial depression, vasodilation, intracellular potassium shift.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of intubation; bicarbonate use.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Drowsiness, seizures, hypotension, arrhythmia; visual disturbance (quinine).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TCA, flecainide, other sodium-channel blockers.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG serially, K, glucose, lactate, levels if available.</li></ul>
` },

{ id: "staging", title: "Antimalarial overdose tool", html: `
<p>Enter values: the tool flags severity.</p>
<div class="calc" data-calc="cqcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ICU, intubation, diazepam, adrenaline.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diazepam")}; ${dr("adrenaline_inf")}; ${dr("hypertonic_saline")}; ${dr("activated_charcoal")} if early and airway protected.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: any ingestion warrants assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["VT with wide QRS", "Hypertonic saline, defibrillation as needed"],["K 1.8 mmol/L", "Cautious replacement; monitor rebound"],["Quinine, sudden blindness", "Supportive; ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, hypoxic brain injury, visual loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Psychiatric review if intentional.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antimalarial overdose", [F.s("ECG, K, BP, dose"), F.a, F.d("≥ 4 g, SBP ≤ 100 or QRS ≥ 100?"), F.b([["Yes", F.e("Intubate, diazepam, adrenaline")], ["No", F.e("Monitor closely, repeat ECG/K")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for low GCS to intubate", "Sudden arrest", "Early intubation"],["Aggressive K replacement", "Rebound hyperkalaemia", "Cautious"],["Bicarbonate routinely", "Worsens hypokalaemia", "Hypertonic saline"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key electrolyte?", "Hypokalaemia.")}
${qa("Intern/MO", "Benzodiazepine regimen?", "High-dose diazepam.")}
${qa("Specialist", "Dialysis?", "Ineffective.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Timing of intubation in chloroquine poisoning (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7972374/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Chloroquine/HCQ toxicity review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7211615/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">HCQ overdose case report (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7598546/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Intubation, diazepam, saline", "<span class='warn'>Search summary</span>", "Reviews"],["Quinine features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cqcalc"]], "qc")}
` }
]
});
