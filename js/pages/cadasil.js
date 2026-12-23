/* CADASIL (hereditary small-vessel disease of the brain) — NEW (batch N-173, 22 Dec 2026). Related: stroke-adult, headache-adult, dementia-adult, depression-adult, post-stroke-depression, htn-adult, lipids-adult, stroke-rehab. Sources (search summaries): GeneReviews CADASIL (NBK1500): migraine with aura most common first symptom, mean onset ~30 y, precedes other symptoms by ≥ 10 y; lacunar syndromes; no treatment of proven efficacy. HEE Genomics Education: diagnosis from family history, characteristic MRI (anterior temporal lobes, external capsules), NOTCH3 testing. PMC5324276 / BMC Med 2017 (Di Donato): skin biopsy EM + immunohistochemistry often conclusive; risk-factor reduction; migraine may be atypical, risk around pregnancy/postpartum. CUH patient guide: triptans initially avoided but recent analysis found them safe and effective in ~half. Antiplatelet for ischaemic events, thrombolysis caution, avoid anticoagulation unless indicated, microbleeds recalled, marked. Calculator: cadasilcheck. */
registerPage({
id: "cadasil",
title: "CADASIL (hereditary small-vessel disease of the brain)",
subtitle: "CADASIL is an autosomal dominant small-vessel arteriopathy caused by NOTCH3 variants. It typically starts with migraine with aura around age 30. Recurrent lacunar strokes, mood disturbance, apathy and subcortical dementia follow. MRI shows white matter disease involving the anterior temporal poles and external capsules. Diagnosis is by NOTCH3 testing or skin biopsy. There is no disease-specific treatment: control vascular risk factors, stop smoking and offer family counselling.",
age: "Adults (30–60 years typical)", specs: ["neuro","medicine"],
keywords: ["CADASIL","NOTCH3","hereditary small vessel disease","lacunar stroke young","migraine with aura stroke","leukoencephalopathy","anterior temporal pole white matter","subcortical dementia","granular osmiophilic material"],
related: ["stroke-adult","headache-adult","dementia-adult","depression-adult","htn-adult","lipids-adult","stroke-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Migraine with aura at ~30 years is usually first;${r(1)} MRI anterior temporal and external capsule white matter changes;${r(2)} NOTCH3 testing; no disease-specific treatment — vascular risk control.${r(1,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Migraine with aura.</p></div>
<div><h4>Then</h4><p>Lacunar strokes.</p></div>
<div><h4>Later</h4><p>Dementia, apathy.</p></div>
<div><h4>MRI</h4><p>Temporal poles.</p></div>
<div><h4>Test</h4><p>NOTCH3.</p></div>
<div><h4>Treat</h4><p>Risk factors.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Consider CADASIL in young stroke with strong family history of stroke/dementia; MRI at JDWNRH, genetic testing abroad ${LB.loc()}. Counsel relatives before predictive testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The most common monogenic cause of stroke; prevalence ~2–4 per 100 000 diagnosed, likely underdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Migraine with aura (atypical, prolonged, confusional).${r(1)}</li><li>Recurrent lacunar TIAs/strokes from 40–50 years.${r(1)}</li><li>Depression, apathy, bipolar features; executive dysfunction → subcortical dementia.</li><li>Rare encephalopathy ("CADASIL coma"), seizures.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Triptan safety: older advice avoided them; recent data suggest safety.${r(4)}</p>
` },

{ id: "presentation", title: "Diagnosis", html: `
<p>Family history + MRI + NOTCH3 cysteine-altering variant; skin biopsy (granular osmiophilic material) if genetic testing inconclusive.${r(2,3)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sporadic small-vessel disease (hypertension), MS, CARASIL, Fabry, mitochondrial disease (MELAS), vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI: confluent white matter hyperintensities in anterior temporal poles and external capsules, lacunes, microbleeds.${r(2)}</li><li>NOTCH3 genetic testing after counselling.</li><li>Vascular risk screen: BP, lipids, glucose, smoking.</li></ul>
` },

{ id: "staging", title: "CADASIL checker", html: `
<p>Tick features: the tool estimates suspicion and next steps.</p>
<div class="calc" data-calc="cadasilcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Control BP, lipids, glucose; stop smoking.${r(3)}</li><li>Antiplatelet after ischaemic events ${LB.exp()}; avoid anticoagulants unless strongly indicated (microbleeds).</li><li>Migraine: standard preventives; triptans may be acceptable on recent evidence.${r(4)}</li><li>Treat depression; rehabilitation; cognitive support; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("aspirin")} or ${dr("clopidogrel")} after ischaemic stroke; ${dr("atorvastatin")} if indicated; antidepressants such as ${dr("fluoxetine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/postpartum: higher risk of migraine and events.${r(3)}</li><li>Children of affected parent: 50% risk; predictive testing only in adults with counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man 45, lacunar stroke, no risk factors, father had dementia at 55", "MRI pattern, NOTCH3"],["Known CADASIL, acute stroke within window", "Specialist decision on thrombolysis (microbleed burden)"],["Relative asks for testing", "Genetic counselling first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, dementia, depression, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology/stroke clinic; cognitive and mood screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young stroke/migraine with aura + family history", [F.s("MRI"), F.a, F.d("Temporal pole / external capsule WMH?"), F.b([["Yes", F.e("NOTCH3 testing; risk-factor control")], ["No", F.e("Other causes of young stroke")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as MS", "Wrong treatment", "MRI pattern, family history"],["Ignoring family history", "Missed diagnosis", "Ask about stroke/dementia"],["Testing children", "Ethical harm", "Adults only, counselling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "NOTCH3.")}
${qa("Intern/MO", "Typical first symptom?", "Migraine with aura.")}
${qa("Specialist", "Characteristic MRI region?", "Anterior temporal poles, external capsules.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. CADASIL (NBK1500) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1500/" target="_blank" rel="noopener">GeneReviews</a></li>
<li id="ref-2">HEE Genomics Education. CADASIL (via search summary). <a href="https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/cerebral-autosomal-dominant-arteriopathy-with-subcortical-infarcts-and-leukoencephalopathy-cadasil/" target="_blank" rel="noopener">HEE</a></li>
<li id="ref-3">Di Donato I, et al. CADASIL review. BMC Med 2017 (PMC5324276) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5324276" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Cambridge University Hospitals. CADASIL: a guide for patients and families (via search summary). <a href="https://www.cuh.nhs.uk/patient-information/cadasil-a-guide-for-patients-and-families/" target="_blank" rel="noopener">CUH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, MRI, diagnosis, no proven therapy", "<span class='warn'>Search summary</span>", "GeneReviews/BMC Med"],["Antiplatelet, thrombolysis caution", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cadasilcheck"]], "qc")}
` }
]
});
