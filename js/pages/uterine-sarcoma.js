/* Uterine sarcomas (leiomyosarcoma, endometrial stromal sarcoma) — NEW (batch N-319, 22 Dec 2026). Related: fibroids-adult, postmenopausal-bleeding, endometrial-cancer, aub-adult, soft-tissue-sarcoma, ovarian-cancer, palliative-care, hereditary-breast-ovarian-cancer, endometrial-polyps, borderline-ovarian-tumours. Sources (search summaries): ESGO/EURACAN/GCIG guidelines for the management of patients with uterine sarcomas (IJGC 2024; doi 10.1136/ijgc-2024-005823; ESGO guidelines site — scope incl. LMS, LG-ESS, UUS, adenosarcoma; US + MRI first; avoid transabdominal biopsy and morcellation, IV-A); ESGO statement on fibroid morcellation (IJGC 2017 — risk factors rapid growth, tamoxifen, pelvic irradiation, African descent; morcellation acceptable in low-risk after evaluation); DGGG/OEGGG/SGGG S2k 2024 (PubMed 40195954). Presentation, surgical extent, adjuvant/chemotherapy, hormonal therapy, carcinosarcoma reclassification recalled, marked. Calculator: usarcalc. */
registerPage({
id: "uterine-sarcoma",
title: "Uterine sarcomas (leiomyosarcoma, endometrial stromal sarcoma)",
subtitle: "Rare, aggressive uterine malignancies, covered by the 2024 ESGO/EURACAN/GCIG guideline (via search summary): leiomyosarcoma, low-grade endometrial stromal sarcoma, undifferentiated sarcoma, adenosarcoma. Carcinosarcoma is now classed as a carcinoma (recalled). Diagnosis (via search summary): pelvic ultrasound and MRI first. Avoid transabdominal biopsy and morcellation because of the risk of dissemination. Pre-fibroid-surgery risk factors (via search summary; ESGO): rapid growth, tamoxifen, prior pelvic radiation, African descent. Recalled: Often presents as a \"fibroid\" growing after menopause, with abnormal bleeding or pain; Treatment: total hysterectomy en bloc; oophorectomy for LG-ESS (hormone-sensitive); Adjuvant therapy not routine for stage I leiomyosarcoma; Doxorubicin-based chemotherapy for advanced leiomyosarcoma; progestins or aromatase inhibitors for LG-ESS; Prognosis poor for leiomyosarcoma;",
age: "Women (40–60s)", specs: ["obg","onc"],
keywords: ["uterine sarcoma","leiomyosarcoma uterus","endometrial stromal sarcoma","rapidly growing fibroid postmenopausal","morcellation risk sarcoma","MRI fibroid versus sarcoma","en bloc hysterectomy","tamoxifen pelvic radiation uterine sarcoma","doxorubicin leiomyosarcoma","aromatase inhibitor stromal sarcoma","ESGO EURACAN GCIG sarcoma","adenosarcoma"],
related: ["fibroids-adult","postmenopausal-bleeding","endometrial-cancer","aub-adult","soft-tissue-sarcoma","ovarian-cancer","palliative-care","hereditary-breast-ovarian-cancer","endometrial-polyps","borderline-ovarian-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A "fibroid" that grows rapidly or appears after the menopause — especially with tamoxifen use or prior pelvic radiation — needs MRI and gynaecological oncology review for uterine sarcoma: avoid morcellation and transabdominal biopsy, perform en bloc total hysterectomy (with oophorectomy for low-grade stromal sarcoma), and use doxorubicin-based chemotherapy or hormonal therapy for advanced disease via a sarcoma MDT.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Growing fibroid.</p></div>
<div><h4>Imaging</h4><p>MRI.</p></div>
<div><h4>Avoid</h4><p>Morcellation.</p></div>
<div><h4>Surgery</h4><p>En bloc TH.</p></div>
<div><h4>LMS adv.</h4><p>Doxorubicin.</p></div>
<div><h4>LG-ESS</h4><p>Hormonal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, fibroids are commonly operated at regional hospitals — a postmenopausal growing fibroid should be referred to JDWNRH for imaging and open hysterectomy without morcellation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~3–7% of uterine cancers, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Smooth muscle or stromal malignancy; LG-ESS hormone receptor positive.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adjuvant therapy for early disease.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bleeding, pelvic mass, pain, rapid enlargement.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fibroid (degenerating), endometrial cancer, carcinosarcoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US, MRI (DWI), endometrial biopsy (may miss), CT chest/abdomen for staging.</li></ul>
` },

{ id: "staging", title: "Sarcoma tool", html: `
<p>Enter features: the tool estimates concern.</p>
<div class="calc" data-calc="usarcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; MDT systemic therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Doxorubicin-based chemotherapy; aromatase inhibitors/progestins (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Incidental sarcoma after morcellation: restage, MDT.</li><li>Young LG-ESS: fertility discussion limited.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Postmenopausal growing fibroid", "MRI; refer gynae-onc"],["Sarcoma found after morcellation", "CT, MDT, consider re-surgery"],["Metastatic LMS", "Doxorubicin; palliative care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, lung metastases.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT surveillance per MDT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspicious fibroid", [F.s("MRI"), F.a, F.d("Sarcoma features?"), F.b([["Yes", F.e("En bloc hysterectomy, no morcellation")], ["No", F.e("Fibroid pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Morcellating postmenopausal mass", "Dissemination", "Avoid"],["Relying on endometrial biopsy", "False reassurance", "MRI"],["Treating growth as fibroid", "Delay", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Warning sign?", "Postmenopausal growing fibroid.")}
${qa("Intern/MO", "Procedure to avoid?", "Morcellation.")}
${qa("Specialist", "LG-ESS systemic therapy?", "Hormonal (aromatase inhibitor).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESGO/EURACAN/GCIG uterine sarcoma guidelines (via search summary). <a href="https://guidelines.esgo.org/uterine-sarcomas" target="_blank" rel="noopener">ESGO</a></li>
<li id="ref-2">ESGO morcellation statement (via search summary). <a href="https://ijgc.bmj.com/content/27/1/189.full.pdf" target="_blank" rel="noopener">IJGC</a></li>
<li id="ref-3">DGGG uterine sarcoma guideline 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40195954/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging, morcellation", "<span class='warn'>Search summary</span>", "ESGO"],["Surgery, systemic", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "usarcalc"]], "qc")}
` }
]
});
