/* Neuroleptic malignant syndrome (NMS) — NEW (batch N-143, 22 Dec 2026). Related: antipsychotic-overdose, serotonin-syndrome, malignant-hyperthermia, catatonia, heat-illness, rhabdomyolysis, parkinsons-adult, psychosis-adult. Sources (search summaries): Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists (Annals of Pharmacotherapy 2016 review, PubMed 27423483): stopping antipsychotic first-line, supportive care, pharmacotherapy, rechallenge; StatPearls NBK482282 (dantrolene/bromocriptine empirical for refractory; re-institute dopaminergic drug if withdrawal); AMBOSS (clinical diagnosis of exclusion; CK, myoglobinuria, leukocytosis, acidosis; dantrolene severe, bromocriptine moderate/severe off-label; dantrolene + calcium channel blocker cardiovascular collapse); Merck/MSD (ICU; no confirmatory test). Marked: doses, rechallenge wait (expert). Calculator: nmscheck. */
registerPage({
id: "neuroleptic-malignant-syndrome",
title: "Neuroleptic malignant syndrome (NMS)",
subtitle: "A rare, life-threatening reaction to dopamine-blocking drugs (or stopping Parkinson's drugs): fever, \"lead-pipe\" rigidity, confusion and unstable blood pressure with a high CK. Stop the drug, cool, hydrate, ICU care; bromocriptine and dantrolene are options in severe cases.",
age: "Adults and children", specs: ["psych","emerg","medicine","neuro"],
keywords: ["neuroleptic malignant syndrome","NMS","antipsychotic fever rigidity","lead-pipe rigidity","high CK antipsychotic","dantrolene","bromocriptine"],
related:["antipsychotic-overdose","malignant-hyperthermia","catatonia","heat-illness","rhabdomyolysis","parkinsons-adult","psychosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Stopping the antipsychotic is first-line, then supportive care and drug therapy.${r(1)} Diagnosis is clinical — fever, rigidity, altered mental state, autonomic instability — supported by raised CK.${r(2)}</p>
<div class="glance">
<div><h4>Stop</h4><p>The drug.</p></div>
<div><h4>Rigidity</h4><p>Lead-pipe.</p></div>
<div><h4>Fever</h4><p>Cool.</p></div>
<div><h4>CK</h4><p>High.</p></div>
<div><h4>Fluids</h4><p>Protect kidneys.</p></div>
<div><h4>ICU</h4><p>Usually.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Haloperidol and other antipsychotics are widely used in Bhutan, including for agitation and delirium; NMS should be considered in any febrile, rigid patient on them ${LB.loc()}. Dantrolene may not be stocked — bromocriptine and supportive care are the practical options ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Trigger", "Examples"], [["Typical antipsychotics", "Haloperidol, chlorpromazine, fluphenazine depot"],["Atypical antipsychotics", "Risperidone, olanzapine (less often)"],["Antiemetics", "Metoclopramide, prochlorperazine, promethazine"],["Dopaminergic withdrawal", "Stopping levodopa in Parkinson's"]])}
<p>Risk: new or rapid dose increases, IM/depot, dehydration, agitation, lithium co-use ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Central dopamine D2 blockade affects thermoregulation (hypothalamus) and muscle tone (basal ganglia).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for dantrolene and bromocriptine comes from small retrospective studies, and one older review questions their benefit;${r(2,3)} ECT is a second-line option ${r(3)}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Develops over 1–3 days, often in the first 2 weeks of a drug.</li><li>Fever, generalised "lead-pipe" rigidity, tremor.</li><li>Confusion, mutism, stupor; sweating, tachycardia, labile BP.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Clonus, hyperreflexia, rapid onset, SSRI", "Serotonin syndrome"],["During anaesthesia", "Malignant hyperthermia"],["Hot environment, no rigidity", "Heat stroke"],["Neck stiffness, CSF changes", "Meningitis/encephalitis"],["No fever, catatonic signs", "Catatonia (overlap)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK (often very high), U&amp;E, creatinine, LFT, FBC (leukocytosis), urine myoglobin, gases (acidosis), iron (low) ${LB.exp()}.</li><li>Cultures; LP and CT if infection/structural cause possible.${r(2)}</li></ul>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Tick features: the tool gives likelihood and management steps (reviews; scoring expert).</p>
<div class="calc" data-calc="nmscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop all dopamine antagonists; restart dopaminergic drugs if withdrawal caused it.${r(2)}</li><li>ICU/HDU: cooling, IV fluids, correct electrolytes, VTE prophylaxis.</li><li>Benzodiazepine (lorazepam) for agitation/rigidity ${LB.exp()}.</li><li>Moderate/severe: bromocriptine 2.5 mg 8-hourly (via NG) and/or dantrolene 1–2.5 mg/kg IV ${LB.exp()}.</li><li>Refractory: ECT ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Stop ${dr("haloperidol")}, ${dr("olanzapine")}, ${dr("risperidone")}, ${dr("metoclopramide")}. Give ${dr("lorazepam")}. Do not combine dantrolene with calcium channel blockers (cardiovascular collapse).${r(2)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Parkinson's: never stop levodopa abruptly (parkinsonism-hyperpyrexia).</li><li>Rechallenge: wait ≥ 2 weeks after recovery, use a low-potency atypical at low dose, titrate slowly ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 4 of IM haloperidol: fever 40 °C, rigid, CK 12,000", "NMS — stop, ICU, fluids, cooling, bromocriptine"],["Parkinson's patient admitted NPO, levodopa omitted, now febrile and rigid", "Restart dopaminergic therapy (NG/dispersible)"],["On sertraline + new linezolid: clonus, agitation", "Serotonin syndrome, not NMS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rhabdomyolysis, AKI, aspiration pneumonia, DIC, VTE, death (~5–10%) ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Document reaction; plan for future antipsychotic use with psychiatry.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + rigidity on antipsychotic", [F.s("Stop drug; CK, U&E, cultures"), F.a, F.e("Cool, fluids, benzodiazepine; ICU"), F.a, F.d("Severe or not improving?"), F.b([["Yes", F.e("Bromocriptine ± dantrolene; consider ECT")], ["No", F.e("Supportive until recovery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["More haloperidol for agitation", "Worsens NMS", "Benzodiazepine"],["Missing withdrawal NMS in Parkinson's", "Death", "Never omit levodopa"],["Confusing with serotonin syndrome", "Wrong treatment", "Clonus vs rigidity, time course"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First step?", "Stop the antipsychotic.")}
${qa("Intern/MO", "Key lab?", "Creatine kinase.")}
${qa("Specialist", "Dangerous combination with dantrolene?", "Calcium channel blockers.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neuroleptic malignant syndrome — review. Ann Pharmacother 2016 (PubMed 27423483) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27423483/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls. Neuroleptic malignant syndrome (NBK482282); AMBOSS NMS (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482282/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Psychiatric Quarterly 2001 NMS review (via search summary); Merck Manual NMS.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Reviews/StatPearls/AMBOSS", "<span class='warn'>Search summary</span>", "Management"],["Doses, rechallenge", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nmscheck"]], "qc")}
` }
]
});
