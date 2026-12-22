/* Stimulant toxicity (amphetamine, methamphetamine, cocaine, MDMA) — NEW (batch N-161, 22 Dec 2026). Related: substance-use-adult, serotonin-syndrome, heat-illness, rhabdomyolysis, acs-adult, stroke-adult, poisoning-adult, psychosis-adult. Sources (search summaries): MSD/Merck manuals amphetamines and cocaine: IV benzodiazepines first-line for agitation, hypertension, seizures; cocaine — beta-blockers contraindicated/avoid for arrhythmias; for unresponsive cardiovascular effects IV nitrates, nicardipine, alpha-blockers, phentolamine 1–5 mg IV; amphetamine — nitrates or beta-blockers if refractory; most lethal: ventricular arrhythmia, status epilepticus, hyperthermia. UCSF hospital handbook: sedation plus ice/evaporative cooling; severe hyperthermia needs paralysis and ventilation; beta-blocker avoidance controversial. WikEM: avoid succinylcholine (hyperkalaemia), fluids for rhabdomyolysis. StatPearls (NBK430757). MDMA hyponatraemia, temperature thresholds, sodium bicarbonate for cocaine QRS recalled, marked. Calculator: stimplan. */
registerPage({
id: "stimulant-toxicity",
title: "Stimulant toxicity (amphetamine, methamphetamine, cocaine, MDMA)",
subtitle: "Stimulants cause agitation, fast heart rate, high blood pressure, high temperature, chest pain and seizures. Benzodiazepines are the first treatment for agitation, hypertension and seizures. Cool aggressively if hot. Treat chest pain as possible heart attack, and avoid beta-blocker alone in cocaine toxicity.",
age: "Adults and adolescents", specs: ["emerg","medicine","psych"],
keywords: ["amphetamine toxicity","methamphetamine","cocaine toxicity","MDMA","ecstasy","sympathomimetic toxidrome","stimulant overdose","cocaine chest pain","excited delirium","hyperthermia drugs"],
related: ["substance-use-adult","heat-illness","rhabdomyolysis","acs-adult","stroke-adult","poisoning-adult","psychosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Benzodiazepines first for agitation, hypertension and seizures;${r(1,2)} cool aggressively;${r(3)} avoid beta-blockers in cocaine toxicity.${r(1)}</p>
<div class="glance">
<div><h4>Toxidrome</h4><p>Hot, wet, fast, big pupils.</p></div>
<div><h4>First</h4><p>Benzodiazepine.</p></div>
<div><h4>Temp</h4><p>&gt; 40 °C: cool now.</p></div>
<div><h4>Chest pain</h4><p>ECG, troponin.</p></div>
<div><h4>Bloods</h4><p>CK, Na, K, creatinine.</p></div>
<div><h4>MDMA</h4><p>Low sodium.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Methamphetamine and other synthetic drugs are increasingly seized in Bhutan, particularly near the southern border towns ${LB.loc()}. Patients may present with psychosis or agitation to district hospitals — keep diazepam/midazolam and cooling measures ready ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Life-threatening effects: ventricular arrhythmias, status epilepticus, hyperthermia;${r(2)} also stroke, ACS, aortic dissection, rhabdomyolysis, psychosis.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Increased release/blocked reuptake of noradrenaline, dopamine and serotonin; cocaine also blocks sodium channels (wide QRS) and causes coronary vasospasm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Strict beta-blocker avoidance in cocaine is debated;${r(3)} for amphetamines some list beta-blockers as an option after benzodiazepines.${r(2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Agitation, paranoia, tachycardia, hypertension, sweating, mydriasis, tremor, hyperthermia.</li><li>Chest pain, headache (bleed), seizures, dark urine (rhabdomyolysis).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anticholinergic (dry skin), serotonin syndrome (clonus), NMS, thyroid storm, alcohol/benzodiazepine withdrawal, sepsis, encephalitis, heat stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Core temperature, ECG, troponin, CK, U&amp;E, Na (MDMA), glucose, VBG, urine dipstick (blood without RBC).</li><li>CT head for focal signs or severe headache; CT aorta for tearing chest pain.</li></ul>
` },

{ id: "staging", title: "Management tool", html: `
<p>Tick features: the tool lists priority actions.</p>
<div class="calc" data-calc="stimplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Calm environment; IV benzodiazepines titrated (diazepam 5–10 mg, midazolam 2.5–5 mg) ${LB.exp()}.</li><li>Hyperthermia &gt; 40 °C: ice/evaporative cooling; if uncontrolled, paralysis (non-depolarising) and ventilation.${r(3)}</li><li>Hypertension not settling: nitrates, phentolamine or calcium-channel blocker.${r(1)}</li><li>Chest pain: aspirin, nitrates, benzodiazepines; PCI for STEMI.</li><li>Rhabdomyolysis: IV fluids. Avoid succinylcholine.${r(4)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("diazepam")}, ${dr("midazolam")}, ${dr("lorazepam")}; ${dr("gtn")}; ${dr("aspirin_acs")}; ${dr("sodium_bicarbonate")} for cocaine QRS widening; antipsychotic (${dr("olanzapine")}/${dr("haloperidol")}) second line for psychosis once hyperthermia excluded.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Body packers: whole bowel irrigation/surgery; never rupture packets.</li><li>Pregnancy: placental abruption with cocaine.</li><li>MDMA: hyponatraemia (water drinking, SIADH) — fluid restriction or hypertonic saline if seizures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Temp 41.5 °C, agitated", "Benzodiazepines, ice bath; intubate if not controlled"],["Cocaine chest pain, ST elevation", "Benzodiazepine, nitrates, aspirin, PCI"],["MDMA, seizure, Na 121", "Hypertonic saline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperthermia with multi-organ failure, AKI, DIC, stroke, MI, dissection, psychosis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Substance use counselling, harm reduction, treat psychosis; see substance-use-adult.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stimulant toxicity", [F.s("Temp, ECG, glucose"), F.a, F.s("IV benzodiazepine titrated"), F.a, F.d("Temp &gt; 40 °C?"), F.b([["Yes", F.e("Active cooling; paralyse if uncontrolled")], ["No", F.e("Treat chest pain, BP, CK; observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Physical restraint without sedation", "Hyperthermia, death", "Benzodiazepines"],["Beta-blocker alone in cocaine", "Unopposed alpha", "Benzodiazepine, nitrates"],["Succinylcholine for intubation", "Hyperkalaemic arrest", "Rocuronium"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line drug for stimulant agitation?", "IV benzodiazepine.")}
${qa("Intern/MO", "Why avoid beta-blockers in cocaine?", "Unopposed alpha vasoconstriction.")}
${qa("Specialist", "MDMA electrolyte emergency?", "Severe hyponatraemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Cocaine (via search summary). <a href="https://www.msdmanuals.com/professional/special-subjects/recreational-drugs-and-intoxicants/cocaine" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Merck Manual Professional. Amphetamines (via search summary). <a href="https://www.merckmanuals.com/professional/special-subjects/recreational-drugs-and-intoxicants/amphetamines" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-3">UCSF Hospital Handbook. Stimulant overdose and intoxication (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/621" target="_blank" rel="noopener">UCSF</a></li>
<li id="ref-4">WikEM. Sympathomimetic toxicities (via search summary). <a href="https://wikem.org/wiki/Sympathomimetic_toxicities" target="_blank" rel="noopener">WikEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Benzodiazepines, cooling, beta-blockers", "<span class='warn'>Search summary</span>", "MSD/UCSF"],["Doses, MDMA, body packers", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "stimplan"]], "qc")}
` }
]
});
