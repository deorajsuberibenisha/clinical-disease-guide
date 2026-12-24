/* Phyllodes tumour of the breast — NEW (batch N-321, 22 Dec 2026). Related: benign-breast, breast-cancer-adult, breast-pain-approach, soft-tissue-sarcoma, breast-abscess, idiopathic-granulomatous-mastitis, lumps-lipoma-cyst, hereditary-breast-ovarian-cancer, palliative-care, adolescent-health. Sources (search summaries): Phyllodes outcomes and recurrence (PubMed 32145921 — BCS for benign; wide margin reduces recurrence in borderline/malignant); comprehensive review (PMC11952851); reviews (PMC5324474, PMC7501369, PMC7027423 — NCCN/MD Anderson ≥ 1 cm; margin controversy; RT for borderline/malignant close margins; benign no RT; LR 8% vs 21–36%; CNB 63%, FNAC 40%); 172-case series (PubMed 16118768). Age, growth pattern, axilla, haematogenous spread, fibroadenoma excision thresholds recalled, marked. Calculator: phylcalc. */
registerPage({
id: "phyllodes-tumour",
title: "Phyllodes tumour of the breast",
subtitle: "A rare fibroepithelial breast tumour graded benign, borderline or malignant (via search summary). It mimics fibroadenoma but is typically larger and grows fast, often in women aged 40–50 (recalled). Diagnosis (via search summary): core biopsy is more sensitive than FNAC (63% vs 40%). Management (via search summary): Wide local excision; NCCN aims for margins of 1 cm or more, though margin width is debated and recurrence relates to size, margin status, necrosis and mitoses; Breast conservation for benign tumours; Radiotherapy for borderline or malignant tumours with close margins; unnecessary for benign; Local recurrence after wide excision: about 8% benign, 21–36% borderline or malignant; Recalled: no axillary surgery (nodal spread rare); malignant tumours spread to lung by blood, so stage with chest CT; excise fibroadenomas that grow fast or exceed 3 cm.",
age: "Women (35–55)", specs: ["surg","onc"],
keywords: ["phyllodes tumour","rapidly growing breast lump","fibroepithelial lesion core biopsy","benign borderline malignant phyllodes","wide local excision 1 cm margin","fibroadenoma versus phyllodes","large breast mass young woman","radiotherapy malignant phyllodes","local recurrence breast","no axillary surgery phyllodes","lung metastases sarcoma breast","NCCN phyllodes"],
related: ["benign-breast","breast-cancer-adult","breast-pain-approach","soft-tissue-sarcoma","breast-abscess","idiopathic-granulomatous-mastitis","lumps-lipoma-cyst","hereditary-breast-ovarian-cancer","palliative-care","adolescent-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A breast lump that grows quickly or is larger than 3 cm — even if it looks like a fibroadenoma — needs a core biopsy to exclude phyllodes tumour: treat by wide local excision with clear (ideally ≥ 1 cm) margins and no axillary surgery, add radiotherapy for borderline or malignant tumours with close margins, and follow for local recurrence (and lung metastases if malignant).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Fast-growing lump.</p></div>
<div><h4>Biopsy</h4><p>Core.</p></div>
<div><h4>Surgery</h4><p>Wide excision.</p></div>
<div><h4>Axilla</h4><p>Leave.</p></div>
<div><h4>RT</h4><p>Malignant, close.</p></div>
<div><h4>Spread</h4><p>Lung (blood).</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, breast lumps are assessed in triple assessment at JDWNRH; core biopsy before excision avoids repeated surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>&lt; 1% of breast tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Stromal overgrowth with leaf-like architecture; MED12/TERT mutations.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Margin width; RT indications.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless, mobile, large lump; skin stretching, rarely ulceration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fibroadenoma (juvenile/giant), breast cancer, sarcoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US, mammography, core biopsy, CT chest if malignant.</li></ul>
` },

{ id: "staging", title: "Phyllodes tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="phylcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery ± RT.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No routine chemotherapy; sarcoma regimens for metastases.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: juvenile fibroadenoma more likely.</li><li>Li-Fraumeni: rare association.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Fibroadenoma' doubled in 3 months", "Core biopsy, excise"],["Benign PT, positive margin", "Re-excise or observe (benign)"],["Malignant PT 8 cm", "Mastectomy if needed; RT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local recurrence, metastasis (malignant).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Exam + imaging 6-monthly for 2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rapidly growing breast lump", [F.s("US + core biopsy"), F.a, F.d("Phyllodes?"), F.b([["Yes", F.e("Wide excision ± RT")], ["No", F.e("Fibroadenoma pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Enucleation as fibroadenoma", "Recurrence", "Biopsy first"],["Axillary clearance", "Unnecessary", "Avoid"],["FNAC only", "Low sensitivity", "Core"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mimics?", "Fibroadenoma.")}
${qa("Intern/MO", "Biopsy type?", "Core needle.")}
${qa("Specialist", "Metastatic route?", "Haematogenous (lung).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Phyllodes comprehensive review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11952851/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Phyllodes outcomes after excision (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32145921/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Phyllodes review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7501369/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Margins, RT, recurrence", "<span class='warn'>Search summary</span>", "Reviews"],["Axilla, spread", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phylcalc"]], "qc")}
` }
]
});
