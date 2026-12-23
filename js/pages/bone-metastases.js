/* Bone metastases and skeletal-related events — NEW (batch N-209, 22 Dec 2026). Related: cord-compression-adult, hypercalcaemia, cancer-pain, oncology-emergencies, breast-cancer-adult, prostate-cancer-adult, lung-cancer-adult, myeloma-adult, bone-tumours, palliative-care. Sources (search summaries): Coleman R, et al. Bone health in cancer: ESMO clinical practice guidelines (Ann Oncol 2020; ESMO guideline page; Sapienza Coleman Bone 2020 PDF; ESMO bone health patient guide; KU Leuven, Leiden repositories): covers incidence, consequences, diagnosis and multidisciplinary management; SREs = pathological fracture, radiotherapy to bone, surgery to bone, spinal cord compression, hypercalcaemia; zoledronic acid and denosumab reduce risk/delay SREs in several tumours; denosumab most frequently used. Mirels score sources (review PMC5070259; Wikipedia; denosumab study PMC10585877): range 4–12; low ≤ 7, moderate 8, high ≥ 9; &gt; 8 suggests prophylactic fixation before irradiation. Cancer Metastasis Rev 2025. Single 8 Gy fraction, MSCC MRI within 24 h (NICE), SINS, ONJ dental review, calcium/vitamin D recalled, marked. Calculator: mirels. */
registerPage({
id: "bone-metastases",
title: "Bone metastases and skeletal-related events",
subtitle: "Bone metastases are common in advanced breast, prostate, lung, kidney and thyroid cancer and in myeloma (lytic). They cause pain, pathological fracture, metastatic spinal cord compression (MSCC), hypercalcaemia and marrow failure: the \"skeletal-related events\" (SREs). Suspect them with new persistent bone pain (worse at night or on weight bearing), raised calcium or ALP, or neurological symptoms in someone with cancer. Imaging: X-ray of painful sites; bone scan, CT, MRI or PET by tumour type. MRI of the whole spine urgently (within 24 hours) if MSCC is suspected. Assess fracture risk in long bones with the Mirels score (site, pain, lesion type, cortical size; 4–12). A score of 9 or more is high risk and supports prophylactic fixation before radiotherapy; 8 is borderline. Management (ESMO 2020) is multidisciplinary: analgesia (WHO ladder, NSAIDs, opioids, adjuvants), and external beam radiotherapy for painful uncomplicated metastases, where a single 8 Gy fraction is as effective as multiple fractions. Use surgery for impending or actual fractures and spinal instability (SINS). Give bone-targeted agents (denosumab or zoledronic acid) to reduce SREs in breast and prostate cancer and myeloma, with calcium and vitamin D, dental review first (osteonecrosis of the jaw risk) and monitoring of calcium and renal function. Systemic anticancer therapy treats the cause.",
age: "Adults with cancer", specs: ["onc","ortho","pall"],
keywords: ["bone metastases","skeletal related events","pathological fracture","Mirels score","impending fracture","single fraction radiotherapy 8 Gy","denosumab","zoledronic acid","osteonecrosis of jaw","metastatic spinal cord compression","bone pain cancer","SINS spinal instability"],
related: ["cord-compression-adult","hypercalcaemia","cancer-pain","oncology-emergencies","breast-cancer-adult","prostate-cancer-adult","lung-cancer-adult","myeloma-adult","bone-tumours","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SREs = fracture, radiotherapy, surgery to bone, cord compression, hypercalcaemia; denosumab or zoledronic acid reduce/delay SREs;${r(1)} Mirels ≥ 9 high fracture risk — consider prophylactic fixation before radiotherapy.${r(2)}</p>
<div class="glance">
<div><h4>Sites</h4><p>Spine, pelvis, femur.</p></div>
<div><h4>Pain</h4><p>Night/weight-bearing.</p></div>
<div><h4>Risk</h4><p>Mirels.</p></div>
<div><h4>RT</h4><p>8 Gy × 1.</p></div>
<div><h4>Agents</h4><p>Denosumab/ZA.</p></div>
<div><h4>Emergency</h4><p>MSCC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Palliative radiotherapy needs referral to India; analgesia, morphine and orthopaedic fixation are available at JDWNRH — teach patients the warning signs of cord compression and hypercalcaemia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 70% of advanced breast and prostate cancers develop bone metastases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tumour–osteoclast vicious cycle (RANKL) → lysis; osteoblastic lesions in prostate.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mirels cut-off (8 vs 9).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Localised pain, functional (mechanical) pain predicting fracture, back pain with neurology, symptoms of hypercalcaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Osteoporotic fracture, osteomyelitis, degenerative disease, primary bone tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray painful sites; bone scan/CT/PET; MRI whole spine for suspected MSCC.</li><li>Calcium, ALP, renal function, FBC; biopsy if no known primary.</li></ul>
` },

{ id: "staging", title: "Mirels tool", html: `
<p>Enter lesion features: the tool scores fracture risk.</p>
<div class="calc" data-calc="mirels"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Analgesia: paracetamol, NSAID, opioid; dexamethasone for flare/MSCC.</li><li>Radiotherapy for pain (single 8 Gy).</li><li>Orthopaedic fixation for impending/actual fractures.${r(2)}</li><li>Bone-targeted agent with calcium/vitamin D after dental check.${r(1)}</li><li>Systemic therapy; MDT; palliative care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("dexamethasone")}; ${dr("calcium_vitd")}; denosumab, zoledronic acid (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Myeloma: all patients get bone-targeted therapy.</li><li>CKD: zoledronic acid dose adjust; denosumab hypocalcaemia risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Back pain + leg weakness", "Dexamethasone, MRI within 24 h, oncology"],["Femoral lytic lesion, pain on walking", "Mirels high — orthopaedic fixation"],["Jaw pain on denosumab", "ONJ — dental, stop agent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fracture, paralysis, hypercalcaemia, ONJ, hypocalcaemia (denosumab).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium/renal monitoring; pain review; neurological warning advice.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cancer + bone pain", [F.s("Imaging, calcium"), F.a, F.d("Neurology / high Mirels?"), F.b([["Yes", F.e("MSCC pathway / fixation")], ["No", F.e("Analgesia, RT, bone agent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring new back pain in cancer", "Paralysis", "Early MRI"],["Starting denosumab without dental check", "ONJ", "Dental review"],["Multiple RT fractions routinely", "Burden", "Single 8 Gy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cancers spreading to bone?", "Breast, prostate, lung, kidney, thyroid.")}
${qa("Intern/MO", "Fracture risk score?", "Mirels.")}
${qa("Specialist", "ONJ prevention?", "Dental review before bone agents.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Coleman R, et al. Bone health in cancer: ESMO guideline 2020 (via search summary). <a href="https://esmo.org/guidelines/supportive-and-palliative-care/bone-health-in-cancer-patients" target="_blank" rel="noopener">ESMO</a></li>
<li id="ref-2">Mirels score review (PMC5070259) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5070259" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Mirels score (via search summary). <a href="https://en.wikipedia.org/wiki/Mirel%27s_score" target="_blank" rel="noopener">Wikipedia</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SREs, bone agents, Mirels cut-offs", "<span class='warn'>Search summary</span>", "ESMO/reviews"],["8 Gy, MSCC timing, ONJ", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mirels"]], "qc")}
` }
]
});
