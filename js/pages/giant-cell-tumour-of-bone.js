/* Giant cell tumour of bone (GCTB) — NEW (batch N-321, 22 Dec 2026). Related: bone-tumours, knee-pain-adult, fracture-adult, soft-tissue-sarcoma, bone-metastases, hyperparathyroidism, joint-replacement-aftercare, fracture-nonunion, lbp-adult, childhood-solid-tumours. Sources (search summaries): Tsukamoto et al. Current concepts in treatment of GCTB (Cancers 2021; PMC8344974 — curettage standard Campanacci 1–2; burr; adjuvants; recurrence 27–65% vs 12–27%; denosumab before curettage ↑ recurrence; reserve for inoperable; lung mets observe then denosumab); 2024 update (PMC11048866 — curettage extremities, pelvis, sacrum, spine if no prior denosumab); denosumab MDT review (PMC9100084 — lung mets 0–13.7% axial). Age, site, radiology, biopsy, en bloc, malignant transformation recalled, marked. Calculator: gctbcalc. */
registerPage({
id: "giant-cell-tumour-of-bone",
title: "Giant cell tumour of bone (GCTB)",
subtitle: "A locally aggressive, usually benign, epiphyseal-metaphyseal tumour of skeletally mature young adults, commonly around the knee (recalled). Recalled presentation: pain, swelling, pathological fracture. X-ray shows an eccentric lytic lesion reaching subchondral bone without a sclerotic rim; MRI and CT chest for staging; biopsy at a sarcoma centre. Treatment (via search summary): Intralesional curettage is standard for Campanacci stage 1–2, with high-speed burr and adjuvants (phenol, liquid nitrogen, PMMA cement); Recurrence: 27–65% after curettage alone, 12–27% with adjuvants; Denosumab before curettage raises recurrence; reserve it for inoperable tumours or where resection would cause severe dysfunction; Lung metastases (uncommon): observe, then denosumab if growing; Recalled: en bloc resection for extensive destruction; rare malignant transformation.",
age: "Young adults (20–40)", specs: ["ortho","onc"],
keywords: ["giant cell tumour of bone","epiphyseal lytic lesion knee","eccentric lytic subchondral","young adult bone pain swelling","pathological fracture lytic","curettage high-speed burr adjuvant","PMMA cement phenol","denosumab giant cell tumour","Campanacci stage","local recurrence bone tumour","benign metastasising lung","sacral spine giant cell"],
related: ["bone-tumours","knee-pain-adult","fracture-adult","soft-tissue-sarcoma","bone-metastases","hyperparathyroidism","joint-replacement-aftercare","fracture-nonunion","lbp-adult","childhood-solid-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Knee pain and swelling in a young adult with an eccentric lytic lesion reaching the joint surface on X-ray suggests giant cell tumour of bone — refer to a bone sarcoma centre for MRI, chest CT and biopsy, treat with extended curettage (burr plus adjuvant and cement) to preserve the joint, avoid denosumab before curettage, keep denosumab for inoperable disease, and follow for local recurrence and lung metastases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young adults.</p></div>
<div><h4>Site</h4><p>Knee epiphysis.</p></div>
<div><h4>X-ray</h4><p>Eccentric lytic.</p></div>
<div><h4>Rx</h4><p>Curettage + adjuvant.</p></div>
<div><h4>Denosumab</h4><p>Inoperable.</p></div>
<div><h4>Watch</h4><p>Recurrence, lung.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, X-ray detects these lesions; MRI, biopsy and specialised bone tumour surgery at JDWNRH or referral — do not curette without biopsy and staging ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5% of primary bone tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>H3F3A-mutant stromal cells express RANKL → osteoclast-like giant cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adjuvant denosumab after curettage.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, reduced joint movement, fracture.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Aneurysmal bone cyst, chondroblastoma, brown tumour, osteosarcoma, metastasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray, MRI, CT chest, calcium/PTH, core biopsy at centre.</li></ul>
` },

{ id: "staging", title: "GCTB tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="gctbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Curettage; resection selectively.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Denosumab (specialist); analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: tumour may grow.</li><li>Spine/sacrum: denosumab, embolisation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lytic distal femur lesion, age 25", "Refer to sarcoma centre"],["Pathological fracture through GCTB", "Specialist fixation/resection"],["Sacral GCTB", "Denosumab/embolisation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, arthritis, fracture, lung metastases.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray/MRI + chest imaging for 5+ years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lytic epiphyseal lesion", [F.s("MRI, chest CT, biopsy"), F.a, F.d("Resectable joint-preserving?"), F.b([["Yes", F.e("Extended curettage + adjuvant")], ["No", F.e("Resection or denosumab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Curettage without biopsy", "Wrong diagnosis", "Biopsy"],["Pre-op denosumab", "More recurrence", "Avoid"],["Check calcium missed", "Brown tumour", "PTH"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Around the knee.")}
${qa("Intern/MO", "X-ray?", "Eccentric lytic, subchondral.")}
${qa("Specialist", "Drug target?", "RANKL (denosumab).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GCTB current concepts (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8344974/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">GCTB update 2024 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11048866/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Denosumab in GCTB (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9100084/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Curettage, denosumab", "<span class='warn'>Search summary</span>", "Reviews"],["Imaging, biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gctbcalc"]], "qc")}
` }
]
});
