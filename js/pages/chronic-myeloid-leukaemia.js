/* Chronic myeloid leukaemia (CML) — NEW (batch N-178, 22 Dec 2026). Related: leukaemia-lymphoma, leukocytosis-approach, splenomegaly-approach, mpn-polycythaemia, fbc-interpretation, peripheral-blood-film, heart-disease-pregnancy, therapeutic-drug-monitoring. Sources (search summaries): Hochhaus A, et al. ELN 2020 recommendations for treating CML. Leukemia 2020;34:966 (PubMed 32127639; PMC7214240): BCR::ABL1 &gt; 10% at 3 months confirmed = failure; quantitative PCR on International Scale recommended; milestones same for first and second line (MDPI JCM 2020 review); change accepted if no MMR by 36–48 months; for TFR aim, MR4 (&lt; 0.01%) optimal; loss of MMR (&gt; 0.1%) after TFR = failure (PMC7697560). Milestones ≤ 1% at 6 months, ≤ 0.1% (MMR) at 12 months, TFR criteria (≥ 5 years TKI, MR4 ≥ 2 years), imatinib 400 mg, second-generation TKIs, phases (chronic, accelerated, blast), Sokal/ELTS, TKI side effects, pregnancy recalled, marked. Calculator: cmlcheck. */
registerPage({
id: "chronic-myeloid-leukaemia",
title: "Chronic myeloid leukaemia (CML)",
subtitle: "Chronic myeloid leukaemia is a myeloproliferative neoplasm driven by the Philadelphia chromosome (BCR::ABL1). It presents with leukocytosis showing a full spectrum of myeloid cells, basophilia, splenomegaly and fatigue. Daily tyrosine kinase inhibitors such as imatinib give near-normal life expectancy. Response is monitored with BCR::ABL1 quantitative PCR against ELN 2020 milestones: a level above 10% at 3 months is failure. Patients with sustained deep molecular response may try treatment-free remission. Adherence is critical.",
age: "Adults 40–60 years", specs: ["onc","medicine"],
keywords: ["chronic myeloid leukaemia","CML","Philadelphia chromosome","BCR-ABL1","imatinib","tyrosine kinase inhibitor","major molecular response","ELN 2020 milestones","treatment-free remission","blast crisis","basophilia splenomegaly"],
related: ["leukaemia-lymphoma","leukocytosis-approach","splenomegaly-approach","mpn-polycythaemia","fbc-interpretation","peripheral-blood-film","heart-disease-pregnancy","therapeutic-drug-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BCR::ABL1 &gt; 10% at 3 months = failure;${r(1)} MR4 (&lt; 0.01%) optimal for treatment-free remission aim;${r(3)} quantitative PCR on the International Scale.${r(1)}</p>
<div class="glance">
<div><h4>Driver</h4><p>BCR::ABL1.</p></div>
<div><h4>Blood</h4><p>High WBC, basophils.</p></div>
<div><h4>Spleen</h4><p>Large.</p></div>
<div><h4>Treat</h4><p>Imatinib daily.</p></div>
<div><h4>Monitor</h4><p>PCR 3-monthly.</p></div>
<div><h4>Goal</h4><p>MMR, TFR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Imatinib supply and BCR::ABL1 PCR (often sent abroad) must be planned; adherence counselling is essential — missed doses are the commonest cause of failure ${LB.loc()}. Patient-assistance programmes may provide TKIs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~15% of adult leukaemias; most diagnosed in chronic phase ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>t(9;22) produces BCR::ABL1 tyrosine kinase driving myeloid proliferation; untreated, progresses to accelerated and blast phase ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TFR eligibility thresholds and choice of first-line TKI vary.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, weight loss, sweats, left upper quadrant fullness, splenomegaly; incidental high WBC; gout; leukostasis rarely.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Leukaemoid reaction (infection, TB), other MPNs, CMML, atypical CML.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC/film (myelocytes, basophilia, eosinophilia).</li><li>BCR::ABL1 qPCR (transcript type), marrow with cytogenetics (phase).${r(1)}</li><li>Baseline: renal, liver, lipids, glucose, ECG (QTc), hepatitis B.</li></ul>
` },

{ id: "staging", title: "CML milestone tool", html: `
<p>Enter months on TKI and BCR::ABL1 %IS: the tool classifies response.</p>
<div class="calc" data-calc="cmlcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Imatinib 400 mg daily, or second-generation TKI (dasatinib, nilotinib, bosutinib) by risk/comorbidity ${LB.exp()}.</li><li>Monitor PCR every 3 months until MMR, then 3–6-monthly.${r(1)}</li><li>Failure: check adherence, interactions, ABL1 mutation testing; switch TKI.</li><li>TFR: stop TKI in selected patients with sustained deep response under close PCR monitoring.${r(3)}</li><li>Blast phase: intensive therapy, transplant.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Imatinib and other TKIs (plain text); ${dr("allopurinol")}; avoid strong CYP3A4 interactions.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: TKIs teratogenic — plan conception, interferon if needed.</li><li>Children: growth effects of TKI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BCR::ABL1 25% at 3 months", "Failure — adherence check, mutation test, switch"],["Woman in MMR wants pregnancy", "Specialist TFR/pregnancy plan"],["Running out of imatinib", "Urgent supply — interruption risks loss of response"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression, TKI effects (fluid retention, cytopenias, pleural effusion with dasatinib, vascular events with nilotinib).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong PCR monitoring; adherence review each visit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High WBC with left shift + splenomegaly", [F.s("BCR::ABL1 PCR"), F.a, F.d("Positive?"), F.b([["Yes", F.e("CML — TKI, 3-monthly PCR vs milestones")], ["No", F.e("Other MPN / reactive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring adherence", "Treatment failure", "Ask each visit"],["Antibiotic interactions (clarithromycin)", "Toxicity", "Check interactions"],["Stopping TKI without monitoring", "Relapse", "Specialist TFR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Genetic hallmark?", "Philadelphia chromosome, BCR::ABL1.")}
${qa("Intern/MO", "Failure at 3 months?", "BCR::ABL1 &gt; 10%.")}
${qa("Specialist", "MMR value?", "BCR::ABL1 ≤ 0.1% IS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hochhaus A, et al. ELN 2020 recommendations for CML (PubMed 32127639) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32127639/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">The new ELN recommendations for treating CML. J Clin Med 2020 (via search summary). <a href="https://mdpi.com/2077-0383/9/11/3671" target="_blank" rel="noopener">MDPI</a></li>
<li id="ref-3">CML treatment-free remission review (PMC7697560) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/7697560" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["3-month failure, PCR IS, TFR MR4, MMR loss", "<span class='warn'>Search summary</span>", "ELN 2020"],["6/12-month milestones, TKI choices", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cmlcheck"]], "qc")}
` }
]
});
