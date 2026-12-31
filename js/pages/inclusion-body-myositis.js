/* Inclusion body myositis — NEW (batch N-381, 22 Dec 2026). Related: myositis-adult, juvenile-dermatomyositis, limb-girdle-muscular-dystrophy, oropharyngeal-dysphagia, falls-older-adults, mnd-adult, multifocal-motor-neuropathy, sjogren-syndrome, neuromuscular-child, statin-intolerance. Sources (search summaries): Inclusion body myositis reviews (Naddaf et al. Neurotherapeutics 2018, PMC6277289 — finger flexor/quadriceps, refractory; Springer J Neurol 2022 anti-cN1A review; Practical Neurology 2024 — ENMC revision, antibody performance; StatPearls — ENMC 2011 criteria, treatments tried, complications). Demographics, biopsy, MRI pattern, associations, rehabilitation, dysphagia procedures recalled, marked. Calculator: ibmcalc. */
registerPage({
id: "inclusion-body-myositis",
title: "Inclusion body myositis",
subtitle: "Reviews (via search summary): commonest acquired myopathy over 50; slow, often asymmetric weakness of finger flexors and quadriceps; ENMC 2011 criteria — onset after 45, duration > 12 months, CK ≤ 15× normal; 2024 ENMC revision added anti-cN1A antibodies and muscle imaging; anti-cN1A sensitivity about 50%, specificity about 90% — supportive only; disease remains refractory — no specific drug therapy shown beneficial (steroids, methotrexate, azathioprine, IVIG, alemtuzumab tried); loss of walking and dysphagia are major complications. Recalled: men > women; falls from knee buckling, difficulty gripping; forearm and quadriceps wasting; biopsy — endomysial inflammation, rimmed vacuoles, protein aggregates, mitochondrial changes; MRI shows selective involvement (FDP, quadriceps sparing rectus femoris); associated with Sjögren, HCV, HIV, T-cell large granular lymphocytic leukaemia; care — physiotherapy, exercise, falls prevention, knee-ankle orthoses, walking aids, SLT/swallow assessment, cricopharyngeal myotomy/dilatation for dysphagia; avoid long-term steroids; statin myopathy as differential;",
age: "Adults over 45–50", specs: ["neuro","rheum","rehab"],
keywords: ["inclusion body myositis","IBM","sporadic inclusion body myositis","finger flexor weakness","quadriceps weakness elderly","anti-cN1A","rimmed vacuoles","myositis not responding to steroids","falls knee buckling","dysphagia myopathy"],
related: ["myositis-adult","juvenile-dermatomyositis","limb-girdle-muscular-dystrophy","oropharyngeal-dysphagia","falls-older-adults","mnd-adult","multifocal-motor-neuropathy","sjogren-syndrome","neuromuscular-child","statin-intolerance"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older adult with slowly worsening falls because the knees give way and weak gripping (finger flexors), often on one side more, with a modestly raised CK, may have inclusion body myositis — the commonest muscle disease starting after 50; it does not respond to steroids or immunosuppressants, so after confirming by examination, MRI, muscle biopsy (and anti-cN1A antibody if available), focus on exercise, falls prevention, orthoses and walking aids, and swallowing assessment.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>&gt; 45–50.</p></div>
<div><h4>Weak</h4><p>Fingers, quadriceps.</p></div>
<div><h4>CK</h4><p>≤ 15× normal.</p></div>
<div><h4>Confirm</h4><p>Biopsy, MRI.</p></div>
<div><h4>Drugs</h4><p>Not effective.</p></div>
<div><h4>Care</h4><p>Rehab, swallow.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, muscle biopsy and MRI need referral; suspect IBM in older patients labelled as "polymyositis" who did not respond to steroids, stop ineffective long-term steroids with specialist advice, and arrange physiotherapy and swallowing review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence about 5–70 per million, higher over 50 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Combined cytotoxic T-cell inflammation and degenerative protein aggregation with mitochondrial dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic value of anti-cN1A.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Knee buckling, falls, difficulty climbing stairs.</li><li>Weak grip, finger flexion; forearm and quadriceps wasting; often asymmetric.</li><li>Dysphagia in up to half.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Polymyositis, MND, myasthenia, statin myopathy, muscular dystrophy, chronic inflammatory neuropathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK (normal to 15×); EMG.</li><li>MRI thighs/forearms.</li><li>Muscle biopsy; anti-cN1A; screen HCV, HIV, Sjögren.</li></ul>
` },

{ id: "staging", title: "IBM tool", html: `
<p>Enter features: the tool estimates likelihood and plan.</p>
<div class="calc" data-calc="ibmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain diagnosis and prognosis.${r(1,2)}</li><li>Exercise programme, physiotherapy, falls prevention.</li><li>Orthoses (knee-ankle-foot), walking aids, OT for grip.</li><li>Swallow assessment; dilatation/cricopharyngeal myotomy for dysphagia.</li><li>Avoid long-term immunosuppression (no proven benefit).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying drugs proven; ${dr("ivig")} sometimes tried for severe dysphagia (limited evidence).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly with osteoporosis: falls → fractures.</li><li>HIV/HCV: treat underlying infection.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Polymyositis' not improving on steroids", "Reconsider IBM — biopsy"],["Choking on food", "SLT, dilatation/myotomy"],["Frequent falls", "KAFO, walking aid, home review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, aspiration pneumonia, loss of mobility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly neuromuscular review; swallow and respiratory checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult, slow weakness", [F.s("Pattern: fingers + quadriceps?"), F.a, F.d("CK ≤ 15×, > 12 months?"), F.b([["Yes", F.e("IBM likely — MRI, biopsy")], ["No", F.e("Other myopathy/neuropathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term high-dose steroids", "Side effects, no benefit", "Diagnose correctly"],["Missing dysphagia", "Aspiration", "Ask, refer SLT"],["Labelling MND", "Wrong prognosis", "Check CK, pattern"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Muscles typically weak?", "Finger flexors and quadriceps.")}
${qa("Intern/MO", "Response to steroids?", "Poor.")}
${qa("Specialist", "Biopsy features?", "Endomysial inflammation, rimmed vacuoles.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Inclusion body myositis review, Neurotherapeutics 2018 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6277289/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">IBM diagnosis and emerging therapies, Practical Neurology (via search summary). <a href="https://practicalneurology.com/diseases-diagnoses/neuromuscular/inclusion-body-myositis-diagnosis-clinical-features-and-emerging-therapies/56907/" target="_blank" rel="noopener">Practical Neurology</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pattern, criteria, anti-cN1A, refractory", "<span class='warn'>Search summary</span>", "Reviews"],["Biopsy, rehab, dysphagia care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ibmcalc"]], "qc")}
` }
]
});
