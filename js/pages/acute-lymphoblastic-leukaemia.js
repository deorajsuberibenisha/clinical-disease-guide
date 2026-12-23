/* Acute lymphoblastic leukaemia (ALL) — NEW (batch N-178, 22 Dec 2026). Related: leukaemia-lymphoma, febrile-neutropenia, oncology-emergencies, pancytopenia-aplastic, anaemia-child, itp, infectious-mononucleosis, chemo-symptoms, cancer-survivorship, palliative-child. Sources (search summaries): Reviews (PMC6467350, PMC6261438, PMC7268159, PMC8393341, PMC6572728, BLCTT S170351, PMC7065280): NCI standard risk age 1 to &lt; 10 and WBC &lt; 50 × 10⁹/L (B-ALL; T-ALL treated more intensively); paediatric cure &gt; 90%, high-risk subsets still relapse; MRD highly prognostic across B/T, Ph− and Ph+; rapid responders among high-risk do well; Ph+ (t(9;22) BCR::ABL1) treated with ABL1 TKIs (pre-TKI 1-year survival ~10%); genetic subtype refines risk beyond NCI. Phases (induction, consolidation, maintenance 2–3 years), CNS prophylaxis, hyperdiploidy/ETV6::RUNX1 favourable, KMT2A infant poor, adult outcomes 40–60%, blinatumomab/inotuzumab/CAR-T, asparaginase toxicities, TPMT recalled, marked. Calculator: allcheck. */
registerPage({
id: "acute-lymphoblastic-leukaemia",
title: "Acute lymphoblastic leukaemia (ALL)",
subtitle: "Acute lymphoblastic leukaemia is the commonest childhood cancer, peaking at 2–5 years, and it also occurs in adults. It presents with pallor, bruising, fever, bone pain, lymphadenopathy and hepatosplenomegaly, and T-ALL can present with a mediastinal mass. The NCI criteria give standard risk for B-ALL at age 1–10 with WBC below 50 × 10⁹/L. Measurable residual disease after induction is the strongest predictor of outcome. Cure rates in children exceed 90%. Philadelphia-positive ALL is treated with a tyrosine kinase inhibitor.",
age: "Children 2–5 years peak; adults", specs: ["onc","paeds","medicine"],
keywords: ["acute lymphoblastic leukaemia","ALL","childhood leukaemia","B-ALL","T-ALL","Philadelphia positive ALL","NCI risk criteria","measurable residual disease","MRD","mediastinal mass leukaemia","CNS leukaemia"],
related: ["leukaemia-lymphoma","febrile-neutropenia","oncology-emergencies","pancytopenia-aplastic","anaemia-child","itp","infectious-mononucleosis","chemo-symptoms","cancer-survivorship","palliative-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NCI standard risk: age 1–10 and WBC &lt; 50;${r(1)} MRD is the key prognostic factor;${r(2)} childhood cure &gt; 90%;${r(3)} Ph+ ALL → TKI.${r(4)}</p>
<div class="glance">
<div><h4>Peak</h4><p>2–5 years.</p></div>
<div><h4>Signs</h4><p>Pallor, bruising, bone pain.</p></div>
<div><h4>Risk</h4><p>Age, WBC, genetics.</p></div>
<div><h4>MRD</h4><p>Key predictor.</p></div>
<div><h4>Ph+</h4><p>TKI.</p></div>
<div><h4>Cure</h4><p>&gt; 90% children.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A child with pallor, bruising and bone pain needs a same-day FBC and film; refer to JDWNRH paediatrics for transfer to a paediatric oncology centre ${LB.loc()}. Avoid steroids before diagnosis (can mask ALL and cause tumour lysis) ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~25% of childhood cancers; B-cell ~85%, T-cell ~15% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal lymphoid precursors; genetic subtypes (hyperdiploidy, ETV6::RUNX1, BCR::ABL1, KMT2A, Ph-like) determine response.${r(5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Risk schemes differ between cooperative groups; genetics increasingly replaces NCI criteria.${r(5)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pallor, fatigue, fever, petechiae, bone pain/limp, lymphadenopathy, hepatosplenomegaly; T-ALL: mediastinal mass with SVC/airway compression; CNS or testicular involvement.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ITP, aplastic anaemia, infectious mononucleosis, JIA (bone pain), neuroblastoma, AML.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, coagulation, urate, LDH, renal function, CXR (mediastinal mass before sedation).</li><li>Marrow: flow cytometry, cytogenetics/molecular (BCR::ABL1).</li><li>Lumbar puncture (CNS status) by oncology team.</li></ul>
` },

{ id: "staging", title: "ALL risk tool", html: `
<p>Enter age and WBC and tick features: the tool gives NCI risk and actions.</p>
<div class="calc" data-calc="allcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protocol-based: induction (steroid, vincristine, asparaginase ± anthracycline), consolidation, CNS-directed therapy, delayed intensification, maintenance (mercaptopurine + methotrexate) for 2–3 years ${LB.exp()}.</li><li>Risk-adapt by MRD.${r(2)}</li><li>Ph+: add TKI (imatinib/dasatinib).${r(4)}</li><li>Relapse/refractory: blinatumomab, inotuzumab, CAR-T, transplant.</li><li>Support: tumour lysis prophylaxis, PCP prophylaxis (co-trimoxazole), febrile neutropenia care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")}; ${dr("cotrimoxazole")}; ${dr("methotrexate")}; ${dr("prednisolone")}; ${dr("dexamethasone")}; vincristine, asparaginase, mercaptopurine (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants &lt; 1 year: KMT2A — poor prognosis.</li><li>Adolescents/young adults: paediatric protocols improve outcome.</li><li>Down syndrome: higher toxicity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with stridor and mediastinal mass", "Avoid sedation/GA; urgent oncology"],["WBC 200, child", "Hyperleukocytosis — hydration, rasburicase/allopurinol, urgent transfer"],["Missed doses of maintenance", "Relapse risk — adherence support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tumour lysis, infection, asparaginase pancreatitis/thrombosis, neuropathy, osteonecrosis, late effects (cardiac, cognitive, growth).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term late-effects clinic; vaccination after therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with pallor/bruising/bone pain", [F.s("FBC + film same day"), F.a, F.d("Blasts or unexplained cytopenias?"), F.b([["Yes", F.e("Urgent paediatric oncology; CXR; TLS prevention")], ["No", F.e("Other causes; repeat if persists")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids for 'arthritis' before FBC", "Masks ALL", "FBC first"],["Sedation with mediastinal mass", "Airway collapse", "CXR first"],["Live vaccines on therapy", "Infection", "Defer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest childhood cancer?", "Acute lymphoblastic leukaemia.")}
${qa("Intern/MO", "NCI standard risk?", "Age 1–10 years and WBC &lt; 50 × 10⁹/L.")}
${qa("Specialist", "Strongest prognostic factor?", "MRD after induction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Childhood ALL risk stratification review (PMC6467350) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6467350" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MRD in ALL (PMC6572728) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6572728" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Paediatric ALL outcomes review 2020 (PMC7268159) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7268159" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Ph+ ALL and TKIs (PMC6261438) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6261438" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-5">Genetic subtypes and risk in ALL (PMC8393341) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8393341" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NCI risk, MRD, cure rate, Ph+ TKI", "<span class='warn'>Search summary</span>", "PMC reviews"],["Protocol phases, toxicities", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "allcheck"]], "qc")}
` }
]
});
