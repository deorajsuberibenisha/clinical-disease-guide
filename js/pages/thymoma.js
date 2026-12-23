/* Thymoma and thymic epithelial tumours — NEW (batch N-181, 22 Dec 2026). Related: myasthenia-adult, lung-cancer-adult, testicular-cancer, hodgkin-lymphoma, non-hodgkin-lymphoma, primary-immunodeficiency, pancytopenia-aplastic, oncology-emergencies, lymphnode-adult. Sources (search summaries): ESMO thymic epithelial tumours Clinical Practice Guideline (2015; core.ac.uk PDFs; ESMO Open table PMC5070299); reviews (PMC6660626, PMC8085511, PMC9488894, PMC8487513, PMC4032964; SEOM s12094-022-02788-w; BMJ Best Practice): commonest anterior mediastinal tumour in adults; 30–50% of thymoma have MG, 10–15% of MG have thymoma; MG thymomas peak 30–40 vs 60–70; Masaoka–Koga staging correlates with survival, only after resection; TNM also used; ESMO standard median sternotomy with complete thymectomy; minimally invasive for stage I–II; age ≥ 42 and stage &gt; I predict worse MG response. 4 Ts differential, WHO histology (A, AB, B1–3, carcinoma), avoid biopsy if resectable (seeding), PORT for stage III, cisplatin-based chemo, AChR antibodies before surgery, myasthenic crisis peri-op, Good syndrome IVIG recalled, marked. Calculator: thymcheck. */
registerPage({
id: "thymoma",
title: "Thymoma and thymic epithelial tumours",
subtitle: "Thymoma is the commonest anterior mediastinal tumour in adults. It is often found incidentally or through paraneoplastic disease. Myasthenia gravis occurs in 30–50% of thymoma patients, and 10–15% of people with myasthenia have a thymoma. Other associations are pure red cell aplasia and hypogammaglobulinaemia (Good syndrome). Diagnose with contrast CT, and staging is Masaoka–Koga or TNM after resection. Complete thymectomy is the cornerstone, with radiotherapy and chemotherapy for advanced or incompletely resected disease. Thymic carcinoma behaves more aggressively.",
age: "Adults 40–70 (earlier, ~30–40, when MG present)", specs: ["onc","resp","neuro"],
keywords: ["thymoma","thymic carcinoma","thymic epithelial tumour","anterior mediastinal mass","myasthenia gravis thymoma","Masaoka-Koga","thymectomy","pure red cell aplasia","Good syndrome","hypogammaglobulinaemia","mediastinal mass adult"],
related: ["myasthenia-adult","lung-cancer-adult","testicular-cancer","hodgkin-lymphoma","non-hodgkin-lymphoma","primary-immunodeficiency","pancytopenia-aplastic","oncology-emergencies","lymphnode-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest anterior mediastinal tumour in adults;${r(2)} MG in 30–50%;${r(2)} complete thymectomy via sternotomy is standard.${r(1)}</p>
<div class="glance">
<div><h4>Where</h4><p>Anterior mediastinum.</p></div>
<div><h4>Link</h4><p>Myasthenia.</p></div>
<div><h4>Also</h4><p>PRCA, Good syndrome.</p></div>
<div><h4>Image</h4><p>Contrast CT.</p></div>
<div><h4>Treat</h4><p>Thymectomy.</p></div>
<div><h4>Stage</h4><p>Masaoka–Koga.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Every new myasthenia patient needs a CT chest for thymoma ${LB.loc()}. Anterior mediastinal masses need cardiothoracic referral — check AChR antibodies before any anaesthesia to avoid postoperative myasthenic crisis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1–3 per million); most thymomas are slow-growing; thymic carcinoma is more aggressive ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neoplastic thymic epithelium with defective T-cell selection → autoimmunity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Masaoka–Koga vs TNM; role of minimally invasive surgery beyond stage II.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Incidental; chest pain, cough, dyspnoea, SVC obstruction; MG (ptosis, diplopia, fatigable weakness); anaemia (PRCA); recurrent infections (Good syndrome).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anterior mediastinal "4 Ts": thymoma, teratoma/germ cell tumour, (terrible) lymphoma, thyroid (retrosternal goitre); thymic hyperplasia/cyst.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT chest (MRI to distinguish cyst/hyperplasia).</li><li>AChR antibodies, FBC/reticulocytes, immunoglobulins; AFP/hCG and LDH to exclude germ cell/lymphoma.</li><li>Biopsy only if unresectable or diagnosis uncertain.</li></ul>
` },

{ id: "staging", title: "Mediastinal mass tool", html: `
<p>Tick findings: the tool suggests diagnosis and approach.</p>
<div class="calc" data-calc="thymcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resectable: complete thymectomy (sternotomy; minimally invasive for stage I–II).${r(1,2)}</li><li>Optimise MG before surgery (pyridostigmine, IVIG/plasma exchange if needed).</li><li>Postoperative RT for incomplete resection/stage III; chemotherapy (cisplatin-based) for unresectable/advanced ${LB.exp()}.</li><li>PRCA: immunosuppression (ciclosporin); Good syndrome: IVIG.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")}; ${dr("prednisolone")}; ${dr("ciclosporin")}; pyridostigmine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MG without thymoma: thymectomy also benefits generalised AChR+ MG (age &lt; 65).</li><li>Young men with anterior mass: check AFP/hCG.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New MG with anterior mass", "Thymoma — optimise MG, thymectomy"],["Anaemia with very low reticulocytes and mediastinal mass", "PRCA"],["Mass with raised AFP in a 25-year-old man", "Germ cell tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Myasthenic crisis (peri-operative), local recurrence (late — decades), pleural spread.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT yearly for years (late recurrence).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anterior mediastinal mass", [F.s("Contrast CT, AChR Ab, AFP/hCG, LDH"), F.a, F.d("Resectable thymoma features?"), F.b([["Yes", F.e("Optimise MG → complete thymectomy")], ["No/unclear", F.e("Biopsy → multimodal therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No CT in new MG", "Missed thymoma", "CT chest"],["Anaesthesia without knowing MG status", "Crisis", "AChR Ab"],["Stopping follow-up early", "Late recurrence missed", "Long follow-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest paraneoplastic association?", "Myasthenia gravis.")}
${qa("Intern/MO", "4 Ts of anterior mediastinum?", "Thymoma, teratoma, lymphoma, thyroid.")}
${qa("Specialist", "Standard surgery?", "Complete thymectomy via median sternotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESMO. Thymic epithelial tumours guideline (core.ac.uk) (via search summary). <a href="https://core.ac.uk/download/77161197.pdf" target="_blank" rel="noopener">CORE</a></li>
<li id="ref-2">Thymoma and myasthenia gravis review (PMC6660626) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6660626" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">SEOM thymic tumours guideline (Clin Transl Oncol) (via search summary). <a href="https://link.springer.com/10.1007/s12094-022-02788-w" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MG association, staging, thymectomy", "<span class='warn'>Search summary</span>", "ESMO/reviews"],["Histology, RT/chemo, PRCA", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "thymcheck"]], "qc")}
` }
]
});
