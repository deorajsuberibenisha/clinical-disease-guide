/* Hodgkin lymphoma — NEW (batch N-178, 22 Dec 2026). Related: leukaemia-lymphoma, lymphnode-adult, infectious-mononucleosis, tb-adult, sarcoidosis, cancer-survivorship, oncology-emergencies, generalised-pruritus, febrile-neutropenia. Sources (search summaries): ESMO Hodgkin lymphoma Clinical Practice Guidelines 2018 (Eichenauer et al., Ann Oncol; slideset; Estonian copy): Ann Arbor staging; risk groups limited/intermediate/advanced (EORTC/LYSA vs GHSG definitions differ); limited stage — 2–3 cycles ABVD + RT standard; chemotherapy and abdominal RT can cause infertility — reproductive counselling. HemaSphere 2026 guideline: PET/CT staging + clinical risk factors for allocation; no marrow biopsy if baseline PET/CT; PET-guided adapted therapy (HD18, RATHL). LYSA: highly curable. Cure rates, BEACOPP/A-AVD (brentuximab), bleomycin lung toxicity, late effects (breast cancer after mantle RT, cardiac), NLPHL rituximab, relapse ASCT/checkpoint inhibitors recalled, marked. Calculator: hlcheck. */
registerPage({
id: "hodgkin-lymphoma",
title: "Hodgkin lymphoma",
subtitle: "Hodgkin lymphoma is a highly curable B-cell lymphoma that peaks in young adults and again in older age. It presents with painless lymphadenopathy, usually cervical or mediastinal, sometimes with B symptoms (fever, night sweats, weight loss), itch or alcohol-induced node pain. Diagnosis needs an excision or core biopsy showing Reed–Sternberg cells. Stage with PET-CT (Ann Arbor/Lugano) and assign to limited, intermediate or advanced risk groups. Treat with ABVD-based chemotherapy, using PET to decide whether radiotherapy is needed. Cure rates exceed 80–90%. Long-term follow-up covers fertility, cardiac and second-cancer late effects.",
age: "Young adults 15–35 and over 55", specs: ["onc","medicine"],
keywords: ["Hodgkin lymphoma","Hodgkin disease","Reed-Sternberg cell","ABVD","PET-adapted therapy","Ann Arbor staging","Lugano classification","B symptoms","mediastinal mass young adult","alcohol-induced node pain","nodular lymphocyte predominant"],
related: ["leukaemia-lymphoma","lymphnode-adult","infectious-mononucleosis","tb-adult","sarcoidosis","cancer-survivorship","oncology-emergencies","generalised-pruritus","febrile-neutropenia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Highly curable;${r(3)} PET/CT staging with clinical risk factors; no marrow biopsy if PET done;${r(2)} limited stage: 2–3 ABVD + RT.${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young adults.</p></div>
<div><h4>Node</h4><p>Painless neck/chest.</p></div>
<div><h4>Biopsy</h4><p>Excision/core.</p></div>
<div><h4>Stage</h4><p>PET-CT.</p></div>
<div><h4>Treat</h4><p>ABVD ± RT.</p></div>
<div><h4>Cure</h4><p>&gt; 80–90%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Neck nodes in Bhutan are often TB — but a persistent painless node &gt; 2 cm for &gt; 4–6 weeks needs biopsy (excision preferred over FNA) at JDWNRH to distinguish TB from lymphoma ${LB.loc()}. Do not start empirical anti-TB therapy without tissue when lymphoma is possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10% of lymphomas; classic HL (~95%) vs nodular lymphocyte-predominant (NLPHL) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rare malignant Reed–Sternberg/Hodgkin cells (CD15+, CD30+) in a reactive inflammatory background; EBV involved in some ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>EORTC/LYSA vs GHSG risk-group definitions; PET-adapted RT omission.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless rubbery nodes (cervical, supraclavicular, mediastinal), B symptoms, pruritus, alcohol-induced node pain; cough/SVC obstruction from mediastinal mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TB lymphadenitis, infectious mononucleosis, non-Hodgkin lymphoma, sarcoidosis, metastatic carcinoma, toxoplasmosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excision or core biopsy (not FNA alone).</li><li>PET-CT staging; FBC, ESR, LDH, albumin, LFTs, HIV/hepatitis serology; echo, lung function before ABVD.${r(2)}</li><li>Fertility counselling and sperm/oocyte preservation.${r(1)}</li></ul>
` },

{ id: "staging", title: "Hodgkin staging tool", html: `
<p>Tick sites and features: the tool gives Ann Arbor stage and risk group.</p>
<div class="calc" data-calc="hlcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Limited: ABVD × 2–3 + involved-site RT (or PET-adapted omission).${r(1)}</li><li>Intermediate: ABVD × 4 + RT (or BEACOPP-based) ${LB.exp()}.</li><li>Advanced: ABVD with PET-adapted escalation/de-escalation (drop bleomycin if PET-negative), escalated BEACOPP or brentuximab-AVD.${r(2)}</li><li>Relapse: salvage chemotherapy + autologous transplant; brentuximab, checkpoint inhibitors.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>ABVD and other chemotherapy (specialist, plain text); ${dr("allopurinol")}; ${dr("ondansetron")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: ABVD possible after first trimester; MDT.</li><li>Older adults: bleomycin toxicity — modify.</li><li>Children: paediatric protocols minimise RT.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young man, neck node, night sweats, CXR mediastinal mass", "Excision biopsy, PET-CT"],["Cough on ABVD cycle 4", "Bleomycin lung toxicity — stop bleomycin, CT"],["Woman treated with mantle RT at 18, now 35", "Early breast screening"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infertility, bleomycin pneumonitis, anthracycline cardiomyopathy, hypothyroidism after neck RT, second cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Survivorship: thyroid, cardiac, breast/lung cancer screening, vaccinations.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent painless node &gt; 4–6 weeks", [F.s("Excision/core biopsy"), F.a, F.d("Reed–Sternberg (CD15/CD30)?"), F.b([["Yes", F.e("PET-CT stage → ABVD-based ± RT")], ["No", F.e("TB, NHL, other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA only", "Under-diagnosis", "Excision/core"],["Empirical TB treatment without tissue", "Delayed cure", "Biopsy first"],["No fertility counselling", "Lost fertility", "Before chemo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Characteristic cell?", "Reed–Sternberg cell.")}
${qa("Intern/MO", "Standard chemotherapy?", "ABVD.")}
${qa("Specialist", "Bone marrow biopsy needed if PET-CT done?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Eichenauer DA, et al. Hodgkin lymphoma: ESMO Clinical Practice Guidelines 2018 (via search summary). <a href="https://www.tervisekassa.ee/sites/default/files/TTL/2023/HL_ESMO_2018.pdf" target="_blank" rel="noopener">ESMO</a></li>
<li id="ref-2">ESMO Hodgkin lymphoma guideline slideset (via search summary). <a href="https://www.esmo.org/content/download/281767/5568640/1/Clinical-Practice-Guidelines-Slideset-Hodgkin-Lymphoma.pdf" target="_blank" rel="noopener">ESMO slides</a></li>
<li id="ref-3">LYSA Hodgkin lymphoma guidelines (via search summary). <a href="https://hal.univ-lille.fr/hal-04851826v1/document" target="_blank" rel="noopener">HAL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, risk groups, limited-stage ABVD+RT, PET, infertility", "<span class='warn'>Search summary</span>", "ESMO/LYSA"],["Advanced regimens, late effects", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hlcheck"]], "qc")}
` }
]
});
