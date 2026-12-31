/* Drug-induced parkinsonism — NEW (batch N-376, 22 Dec 2026). Related: parkinsons-adult, antipsychotic-adverse-effects, tardive-dyskinesia, dystonia, tremor-adult, lewy-body-dementia, progressive-supranuclear-palsy, multiple-system-atrophy, nausea-vomiting-adult, vertigo-adult. Sources (search summaries): DIP reviews (PMC9789682, PMC6174443, PMC4905632 — normal DaT scan, reversibility weeks–months, persistence, unmasking); npj Parkinson's Dis 2022 (hyposmia predicts persistence); PLOS ONE 2016 (persistent DIP with normal DAT); 2013 debate on 6-month cut-off. Culprit drugs, features, switching, anticholinergic use recalled, marked. Calculator: dipcalc. */
registerPage({
id: "drug-induced-parkinsonism",
title: "Drug-induced parkinsonism",
subtitle: "A normal dopamine transporter (DaT) scan supports drug-induced parkinsonism over Parkinson disease; usually reversible within weeks to months after stopping the drug, but some persist (partial recovery defined as not resolved by 12 months) — possibly unmasking of early Parkinson disease; whether 6 months is the right cut-off is debated; hyposmia predicts persistence (reviews PMC9789682, npj Parkinson's 2022, PLOS ONE 2016; via search summary). Recalled: second commonest cause of parkinsonism in older adults; culprits — typical antipsychotics (haloperidol), risperidone, metoclopramide, prochlorperazine, flunarizine/cinnarizine, valproate, amiodarone, lithium, reserpine/tetrabenazine; symmetric bradykinesia and rigidity, tremor less prominent (may be postural), onset within weeks–months of starting; stop or switch (quetiapine/clozapine for psychosis; domperidone for nausea); anticholinergic (trihexyphenidyl) short-term only if needed, avoid in elderly; levodopa little benefit unless underlying PD;",
age: "Mainly older adults; any age on dopamine blockers", specs: ["neuro","psych","medicine"],
keywords: ["drug-induced parkinsonism","DIP","metoclopramide parkinsonism","antipsychotic parkinsonism","flunarizine parkinsonism","cinnarizine","extrapyramidal side effects","bradykinesia drug","DaT scan normal","haloperidol stiffness"],
related: ["parkinsons-adult","antipsychotic-adverse-effects","tardive-dyskinesia","dystonia","tremor-adult","lewy-body-dementia","progressive-supranuclear-palsy","multiple-system-atrophy","nausea-vomiting-adult","vertigo-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Slowness, stiffness, shuffling and a mask-like face that began weeks or months after starting a dopamine-blocking drug — antipsychotics, metoclopramide, prochlorperazine, or the vertigo drugs flunarizine and cinnarizine — is drug-induced parkinsonism; it is often symmetrical and may improve over weeks to months after the drug is stopped or switched (quetiapine or clozapine for psychosis, domperidone for nausea), while persisting symptoms may mean early Parkinson disease has been unmasked.${r(1,2)}</p>
<div class="glance">
<div><h4>Culprits</h4><p>Dopamine blockers.</p></div>
<div><h4>Pattern</h4><p>Symmetric.</p></div>
<div><h4>Onset</h4><p>Weeks–months.</p></div>
<div><h4>Action</h4><p>Stop/switch.</p></div>
<div><h4>Recovery</h4><p>Weeks–months.</p></div>
<div><h4>Persisting</h4><p>Consider PD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long-term metoclopramide, prochlorperazine and cinnarizine/flunarizine for dizziness are common causes in older people; review every medicine list in new parkinsonism before starting levodopa ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 20–40% of parkinsonism in some clinics is drug-induced (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Postsynaptic D2 receptor blockade in the striatum; presynaptic neurons intact (normal DaT scan).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How long to wait for recovery before diagnosing underlying PD.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bradykinesia, rigidity, gait change, often bilateral and symmetric.</li><li>Postural/action tremor; may coexist with akathisia, dystonia, tardive dyskinesia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parkinson disease, Lewy body dementia, vascular parkinsonism, PSP, MSA, normal-pressure hydrocephalus, hypothyroidism, depression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full medication history (including OTC and vertigo drugs).</li><li>DaT scan if uncertain and available; TSH; consider MRI.</li></ul>
` },

{ id: "staging", title: "DIP tool", html: `
<p>Enter details: the tool assesses likelihood and plan.</p>
<div class="calc" data-calc="dipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop the drug or reduce dose.${r(1,2)}</li><li>Psychosis: switch to quetiapine or clozapine.</li><li>Nausea: domperidone or ondansetron instead.</li><li>Short-term anticholinergic only if necessary (avoid in elderly/cognitive impairment).</li><li>Review at 3, 6 and 12 months; trial levodopa if persisting and PD suspected.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ondansetron")} as anti-emetic alternative; ${dr("trihexyphenidyl")} short-term with caution; avoid ${dr("metoclopramide")} and ${dr("haloperidol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly women: highest risk.</li><li>Lewy body dementia: severe antipsychotic sensitivity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stiff shuffling after 6 months of flunarizine", "Stop flunarizine; review 3 months"],["Schizophrenia stable on haloperidol, new parkinsonism", "Switch to quetiapine/clozapine with psychiatry"],["No recovery 12 months after stopping", "Unmasked PD — DaT scan, levodopa trial"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, dysphagia, aspiration, misdiagnosis as PD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3, 6, 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New parkinsonism", [F.s("Medication review"), F.a, F.d("Dopamine blocker started before onset?"), F.b([["Yes", F.e("Stop/switch; review 3–12 months")], ["No", F.e("Assess for PD and mimics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting levodopa without med review", "Unneeded drug", "Check list first"],["Forgetting vertigo drugs", "Persisting DIP", "Ask about cinnarizine/flunarizine"],["Long-term anticholinergics in elderly", "Confusion, falls", "Short course only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common culprit anti-emetic?", "Metoclopramide.")}
${qa("Intern/MO", "Antipsychotics with least parkinsonism?", "Quetiapine, clozapine.")}
${qa("Specialist", "Scan finding?", "Normal DaT scan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Drug-induced parkinsonism review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9789682/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Predictors of persistent DIP, npj Parkinson's Dis 2022 (via search summary). <a href="https://www.nature.com/articles/s41531-022-00309-8" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DaT, reversibility, persistence", "<span class='warn'>Search summary</span>", "Reviews"],["Culprits, switching", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dipcalc"]], "qc")}
` }
]
});
