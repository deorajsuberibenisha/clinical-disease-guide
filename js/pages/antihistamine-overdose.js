/* First-generation antihistamine overdose — NEW (batch N-282, 22 Dec 2026). Related: anticholinergic-toxidrome, poisoning-child, poisoning-adult, tricyclic-overdose, datura-poisoning, drug-induced-qt-prolongation, delirium-adult, suicide-self-harm, urticaria, allergic-rhinitis. Sources: no search run for this topic this batch — content recalled from TOXBASE/NPIS antihistamine entries, Radovanovic D, et al. Dose-dependent toxicity of diphenhydramine overdose (Hum Exp Toxicol 2000), Boley SP, et al. Physostigmine vs benzodiazepines for antimuscarinic delirium (2019), AAPCC guideline on diphenhydramine out-of-hospital management (Scharman 2006), marked. Calculator: antihistcalc. */
registerPage({
id: "antihistamine-overdose",
title: "First-generation antihistamine overdose",
subtitle: "Overdose of sedating H1 antihistamines: diphenhydramine, chlorphenamine (chlorpheniramine), promethazine, hydroxyzine, doxylamine, cyclizine, dimenhydrinate. These are found in cough and cold, sleep, travel-sickness and allergy products. Common in children (accidental) and adolescents (intentional, or recreational \"trip\" use). Toxicity: anticholinergic toxidrome (\"hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter\"): tachycardia, hyperthermia, dry flushed skin, dilated pupils, urinary retention, absent bowel sounds, agitated delirium with hallucinations, picking movements. Also sedation and coma, seizures, rhabdomyolysis. Sodium-channel blockade (especially diphenhydramine in large doses: QRS widening, ventricular arrhythmias) and QTc prolongation. Children are particularly susceptible to seizures and paradoxical excitation. Second-generation antihistamines (cetirizine, loratadine, fexofenadine) are much safer in overdose (mainly drowsiness). Management (recalled): ABC, glucose, ECG (QRS, QTc) on arrival and repeat; core temperature; paracetamol level (combination products); Activated charcoal within 1–2 hours if airway safe (anticholinergic slowing of gut may extend the window); Agitation and delirium: benzodiazepines first; avoid antipsychotics (lower seizure threshold, QT effects); quiet environment; Physostigmine for pure anticholinergic delirium in a monitored setting with toxicology advice (contraindicated with QRS widening or tricyclic co-ingestion). It is often not available; Seizures: benzodiazepines; QRS over 100–120 ms or ventricular arrhythmias: sodium bicarbonate 1–2 mmol/kg IV; Hyperthermia: cooling; check CK for rhabdomyolysis; IV fluids; Urinary retention: catheter; Observe at least 6 hours (longer with modified-release or significant symptoms). Psychiatric assessment if intentional; counsel on safe storage and avoid sedating antihistamines in young children;",
age: "Children and adolescents mainly; adults", specs: ["emerg","paeds"],
keywords: ["antihistamine overdose","diphenhydramine overdose","chlorphenamine chlorpheniramine overdose","promethazine overdose","anticholinergic toxidrome antihistamine","QRS widening diphenhydramine sodium bicarbonate","physostigmine anticholinergic delirium","benzodiazepines agitation anticholinergic","hyperthermia urinary retention mydriasis","cough cold medicine children poisoning","doxylamine rhabdomyolysis","second generation antihistamine safer"],
related: ["anticholinergic-toxidrome","poisoning-child","poisoning-adult","tricyclic-overdose","datura-poisoning","delirium-adult","suicide-self-harm","urticaria","allergic-rhinitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sedating antihistamine overdose (diphenhydramine, chlorphenamine, promethazine, doxylamine) causes anticholinergic delirium, tachycardia, hyperthermia, mydriasis and urinary retention, plus seizures and QRS/QT prolongation in large doses — get serial ECGs, give charcoal early, treat agitation and seizures with benzodiazepines, sodium bicarbonate for wide QRS, physostigmine for pure anticholinergic delirium only with expert support, cool and catheterise, and observe ≥ 6 h.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Toxidrome</h4><p>Anticholinergic.</p></div>
<div><h4>ECG</h4><p>QRS, QTc.</p></div>
<div><h4>Agitation</h4><p>Benzodiazepine.</p></div>
<div><h4>Wide QRS</h4><p>Bicarbonate.</p></div>
<div><h4>Antidote</h4><p>Physostigmine.</p></div>
<div><h4>Observe</h4><p>≥ 6 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chlorphenamine and promethazine syrups are common in Bhutanese households — teach safe storage, avoid sedating antihistamines in children under 2, and observe children with suspected overdose at the health centre with an ECG where available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common OTC drug poisoning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Muscarinic blockade; sodium channel blockade; hERG blockade.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Physostigmine vs benzodiazepines.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Delirium, tachycardia, hot dry skin, mydriasis, retention, seizures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TCA, datura, serotonin syndrome, sepsis/encephalitis, stimulant toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, glucose, CK, U&amp;E, paracetamol level, temperature.</li></ul>
` },

{ id: "staging", title: "Antihistamine overdose tool", html: `
<p>Enter findings: the tool flags risks and treatment.</p>
<div class="calc" data-calc="antihistcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, ECG-guided, benzodiazepines.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("activated_charcoal")}; ${dr("lorazepam")}; ${dr("diazepam")}; ${dr("sodium_bicarbonate")}; physostigmine (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: seizures, avoid sedating antihistamines.</li><li>Recreational adolescent use: substance-use support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen took 1.5 g diphenhydramine, QRS 130", "Bicarbonate, monitored bed"],["Agitated, hallucinating child, dry hot skin", "Benzodiazepine, cooling, ECG"],["Pure delirium, normal QRS, ICU", "Consider physostigmine with toxicology advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, arrhythmia, rhabdomyolysis, hyperthermia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Psychiatric review; storage counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antihistamine overdose", [F.s("ECG, temp, glucose"), F.a, F.d("QRS > 120 or seizures?"), F.b([["Yes", F.e("Bicarbonate/benzodiazepines, monitored")], ["No", F.e("Supportive, observe ≥ 6 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Haloperidol for agitation", "Seizures, QT", "Benzodiazepines"],["Physostigmine with wide QRS", "Asystole", "Check ECG"],["Missing paracetamol in combo product", "Liver injury", "Level"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxidrome?", "Anticholinergic.")}
${qa("Intern/MO", "Agitation drug?", "Benzodiazepine.")}
${qa("Specialist", "Wide QRS treatment?", "Sodium bicarbonate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Scharman EJ, et al. Diphenhydramine and dimenhydrinate poisoning: AAPCC guideline (2006) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/16809136/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Boley SP, et al. Physostigmine vs benzodiazepines for antimuscarinic delirium (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30152262/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Radovanovic D, et al. Diphenhydramine overdose dose-dependent toxicity (2000) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/11002390/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Toxidrome, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "antihistcalc"]], "qc")}
` }
]
});
