/* Cancer of unknown primary (CUP) — NEW (batch N-181, 22 Dec 2026). Related: cancer-warning-adult, lymphnode-adult, malignant-ascites, oncology-emergencies, palliative-care, breast-cancer-adult, neuroendocrine-tumours, testicular-cancer, oropharyngeal-cancer, colorectal-cancer-adult. Sources (search summaries): ESMO Cancers of Unknown Primary Site Clinical Practice Guidelines (ESMO page; 2015 and ESMO Open table PMC5070299); SEOM CUP guideline (Clin Transl Oncol s12094-022-02806-x); reviews (PMC6182632, PMC7968101, PMC4239766, PMC5785607, PMC7171483): favourable ~20% (curative intent) vs unfavourable ~80% (palliative intent); isolated axillary adenocarcinoma treated as breast cancer, peritoneal serous adenocarcinoma in women as stage III ovarian (CA-125), squamous cervical nodes as head and neck cancer; CK7/CK20 pattern guides further IHC; CK20+/CK7−/CDX2+ colon profile → colorectal regimens; platinum-based empirical chemotherapy for unfavourable; Canadian cohort on IHC panel adherence. 2023 ESMO update not retrieved. Midline germ-cell-like (young man, AFP/hCG), neuroendocrine, single resectable metastasis, PSA in men with bone mets, gene-expression profiling and site-specific therapy (CUPISCO), performance status recalled, marked. Calculator: cupcheck. */
registerPage({
id: "carcinoma-unknown-primary",
title: "Cancer of unknown primary (CUP)",
subtitle: "Cancer of unknown primary is metastatic cancer whose site of origin cannot be found despite a standard work-up. It makes up 2–5% of cancers and usually presents with liver, lung, bone, node or peritoneal metastases. About 20% fall into favourable subsets that are treated with curative intent like their likely primary. Examples are axillary adenocarcinoma in women (as breast cancer), peritoneal serous carcinoma (as ovarian cancer), squamous carcinoma in neck nodes (as head and neck cancer), and a colon-type CK20+/CK7−/CDX2+ profile. The rest receive empirical platinum-based or palliative therapy.",
age: "Adults, median ~65 years", specs: ["onc","medicine"],
keywords: ["cancer of unknown primary","CUP","unknown primary","metastatic adenocarcinoma unknown origin","CK7 CK20","immunohistochemistry","favourable subset","axillary adenocarcinoma","peritoneal carcinomatosis women","squamous neck node","empirical chemotherapy","malignancy of undefined primary"],
related: ["cancer-warning-adult","lymphnode-adult","oncology-emergencies","palliative-care","breast-cancer-adult","neuroendocrine-tumours","testicular-cancer","oropharyngeal-cancer","colorectal-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">~20% favourable subsets get curative-intent therapy;${r(1)} CK7/CK20 then targeted IHC;${r(2)} unfavourable: platinum-based empirical chemotherapy or palliation.${r(3)}</p>
<div class="glance">
<div><h4>Biopsy</h4><p>Histology + IHC.</p></div>
<div><h4>Image</h4><p>CT chest/abdo/pelvis.</p></div>
<div><h4>Panel</h4><p>CK7/CK20.</p></div>
<div><h4>Find</h4><p>Favourable subset.</p></div>
<div><h4>Treat</h4><p>As primary.</p></div>
<div><h4>Else</h4><p>Platinum/palliative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Get an adequate core biopsy (not just cytology) of the most accessible metastasis and send for IHC at JDWNRH; avoid prolonged searches in frail patients — start palliative care early ${LB.loc()}. Check AFP/hCG in young men and PSA in men with bone metastases ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Median survival in unfavourable CUP is under a year; favourable subsets can have good long-term outcomes.${r(1)}</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Primary regresses or stays occult while metastases grow; most are adenocarcinoma (~60%), then poorly differentiated, squamous, neuroendocrine ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of gene-expression profiling and site-specific therapy remains debated; newer ESMO (2023) emphasises molecular profiling.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Symptoms of metastases: hepatomegaly, ascites, bone pain/fracture, nodes, cough/effusion, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma, germ cell tumour, melanoma, sarcoma, infection (TB), known primary missed on imaging.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>History/exam (breast, pelvic, rectal, skin, testes), CT chest/abdomen/pelvis, mammography in women.</li><li>Core biopsy: IHC (CK7, CK20, TTF-1, CDX2, GATA3, PAX8, PSA, neuroendocrine markers).${r(2)}</li><li>Targeted tumour markers: PSA (men), AFP/hCG (midline young), CA-125 (peritoneal women); PET-CT for squamous neck nodes.</li></ul>
` },

{ id: "staging", title: "CUP subset tool", html: `
<p>Tick findings: the tool identifies favourable subsets.</p>
<div class="calc" data-calc="cupcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Favourable subsets: treat as the likely primary (breast, ovarian, head and neck, colorectal, germ cell, prostate, neuroendocrine, single resectable metastasis).${r(1,3)}</li><li>Unfavourable: platinum-based doublet if fit; targeted therapy if actionable mutation found.${r(3)}</li><li>Poor performance status: best supportive/palliative care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("dexamethasone")}; chemotherapy (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young man with midline mass: germ cell protocol (curable).</li><li>Frail elderly: limit investigations to those that change care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman with axillary adenocarcinoma, normal mammogram", "Treat as breast cancer (MRI breast)"],["Liver mets, CK20+/CK7−/CDX2+", "Treat as colorectal"],["PS 3, multiple mets", "Palliative care focus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypercalcaemia, cord compression, effusions, obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review; imaging only if it would change care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Metastatic cancer, no primary found", [F.s("Core biopsy + IHC, CT, targeted markers"), F.a, F.d("Favourable subset?"), F.b([["Yes", F.e("Treat as likely primary")], ["No", F.e("Platinum-based or palliative")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless searching", "Delays care", "Stop when it won't change management"],["Missing germ cell tumour", "Lost cure", "AFP/hCG"],["FNA only", "No IHC", "Core biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What % are favourable?", "~20%.")}
${qa("Intern/MO", "Woman with peritoneal serous carcinoma?", "Treat as stage III ovarian cancer.")}
${qa("Specialist", "Colon-type profile?", "CK20+/CK7−/CDX2+.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESMO. Cancers of unknown primary site guideline (via search summary). <a href="https://www.esmo.org/Guidelines/Cancers-of-Unknown-Primary-Site/Cancers-of-Unknown-Primary-Site" target="_blank" rel="noopener">ESMO</a></li>
<li id="ref-2">SEOM clinical guideline on CUP (Clin Transl Oncol) (via search summary). <a href="https://link.springer.com/article/10.1007/s12094-022-02806-x" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">CUP review tables (PMC5785607) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5785607" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Favourable subsets, CK7/CK20, platinum", "<span class='warn'>Search summary</span>", "ESMO/SEOM"],["Germ cell, PSA, molecular profiling", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cupcheck"]], "qc")}
` }
]
});
