/* Thyroid nodule — NEW (batch N-140, 22 Dec 2026). Related: goitre, thyroid-cancer, thyroid-adult, lymphnode-adult, iodine-deficiency-disorders, neck-cysts-child. Sources (search summaries): Tessler FN et al. ACR TI-RADS white paper, J Am Coll Radiol 2017 (PubMed 28372962) — points in 5 categories, TR1–TR5; FNA TR3 ≥ 2.5 cm, TR4 ≥ 1.5 cm (follow ≥ 1 cm), TR5 ≥ 1 cm (follow ≥ 0.5 cm per white paper — marked); ATA 2015 pattern-based (high suspicion FNA ≥ 1 cm; intermediate ≥ 1 cm; low ≥ 1.5 cm; very low ≥ 2 cm — marked as recalled, verify); ACR TI-RADS gives 25–50% fewer biopsies. Marked: Bethesda management, Bhutan availability. Calculator: tirads. */
registerPage({
id: "thyroid-nodule",
title: "Thyroid nodule",
subtitle: "Thyroid nodules are common and mostly benign. Check TSH first (low TSH → scan for a hot nodule), then grade the nodule on ultrasound (ACR TI-RADS or ATA pattern) and biopsy by risk level and size.",
age: "Adults", specs: ["endo","surg","ent"],
keywords: ["thyroid nodule","thyroid lump","TI-RADS","thyroid FNA","Bethesda","neck lump thyroid"],
related:["goitre","thyroid-cancer","thyroid-adult","lymphnode-adult","iodine-deficiency-disorders","neck-cysts-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">First test is <b>TSH</b>; then ultrasound risk grading. ACR TI-RADS sums points (composition, echogenicity, shape, margin, echogenic foci) into TR1–TR5 and sets FNA thresholds by size.${r(1)}</p>
<div class="glance">
<div><h4>TSH</h4><p>First.</p></div>
<div><h4>Ultrasound</h4><p>TI-RADS.</p></div>
<div><h4>TR5</h4><p>FNA ≥ 1 cm.</p></div>
<div><h4>TR4</h4><p>FNA ≥ 1.5 cm.</p></div>
<div><h4>TR3</h4><p>FNA ≥ 2.5 cm.</p></div>
<div><h4>Bethesda</h4><p>Cytology I–VI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Goitre and nodules are common in Bhutan's older population from past iodine deficiency ${LB.loc()}. Ultrasound and FNA are available at the national and some regional referral hospitals; thyroid surgery at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Note"], [["Colloid/hyperplastic nodule", "Commonest; benign"],["Cyst", "Purely cystic benign"],["Toxic (hot) adenoma", "Low TSH; rarely malignant"],["Follicular neoplasm", "Needs histology"],["Carcinoma", "Papillary (most), follicular, medullary, anaplastic"]])}
` },

{ id: "patho", title: "Risk", html: `
<p>Higher cancer risk: neck irradiation in childhood, family history of thyroid cancer/MEN2, rapid growth, hoarseness, fixed nodule, cervical nodes, age &lt; 20 or &gt; 70 ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ACR TI-RADS recommends 25–50% fewer biopsies than ATA, EU-TIRADS or K-TIRADS;${r(2)} ACR was more sensitive and ATA more specific in one study.${r(2)} ATA size thresholds by pattern are given in the tool ${LB.exp("RECALLED — VERIFY")}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Duration, growth, compressive symptoms (dysphagia, stridor, hoarseness).</li><li>Hyper/hypothyroid symptoms.</li><li>Examine: size, consistency, fixation, nodes, voice.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Low TSH", "Toxic adenoma/multinodular goitre"],["Tender, fever, high ESR", "Subacute thyroiditis"],["Hard, fixed, nodes", "Carcinoma"],["Rapidly enlarging in elderly", "Anaplastic carcinoma, lymphoma"],["Midline, moves with tongue", "Thyroglossal cyst"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TSH; if low → radionuclide scan (hot nodule needs no FNA) ${LB.exp()}.</li><li>Ultrasound of thyroid and neck nodes.${r(1)}</li><li>FNA by TI-RADS level/size; report in Bethesda categories I–VI.</li><li>Calcitonin if family history of medullary cancer/MEN2.</li></ul>
` },

{ id: "staging", title: "ACR TI-RADS", html: `
<p>Choose the ultrasound features: the tool sums points, gives TR level and FNA/follow-up advice (ACR 2017).</p>
<div class="calc" data-calc="tirads"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Benign cytology: ultrasound follow-up; surgery for compression or cosmesis.</li><li>Bethesda III/IV: repeat FNA or diagnostic lobectomy ${LB.exp()}.</li><li>Bethesda V/VI: surgery (see thyroid-cancer).</li><li>Toxic nodule: antithyroid drug then radioiodine or surgery.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("carbimazole")} and ${dr("propranolol")} for toxic nodules before definitive treatment. Levothyroxine suppression of benign nodules is not recommended ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: FNA can be done; radionuclide scan contraindicated.</li><li>Children: nodules more often malignant — refer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman, 45, 2 cm solid hypoechoic nodule, irregular margin", "TR5 — FNA"],["Man, 60, 3 cm spongiform nodule", "TR1 — no FNA"],["Woman with low TSH and nodule", "Scan — hot nodule; no FNA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Compression, haemorrhage into cyst (sudden pain/swelling), malignancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ultrasound per TI-RADS: TR3 ≥ 1.5 cm and TR4 ≥ 1 cm at intervals (e.g. 1, 2, 3 and 5 years) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thyroid nodule", [F.s("TSH"), F.a, F.d("Low?"), F.b([["Yes", F.e("Scan — hot nodule: treat hyperthyroid")], ["No", F.e("Ultrasound → TI-RADS → FNA by size")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA of every nodule", "Overdiagnosis", "Use TI-RADS"],["Skipping TSH", "FNA of hot nodule", "TSH first"],["Ignoring hoarseness", "Missed invasive cancer", "Laryngoscopy, urgent referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First test?", "TSH.")}
${qa("Intern/MO", "TR5 FNA threshold?", "≥ 1 cm.")}
${qa("Specialist", "Cytology system?", "Bethesda I–VI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tessler FN et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper. J Am Coll Radiol 2017 (PubMed 28372962) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28372962/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Comparison of thyroid risk categorisation systems (reviews PMC9462918, PMC7541514) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9462918" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Haugen BR et al. 2015 ATA guidelines for adult thyroid nodules and differentiated thyroid cancer. Thyroid 2016 (not read). </li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ACR TI-RADS", "<span class='warn'>Search summary</span>", "Thresholds"],["ATA thresholds", "<span class='warn'>Recalled</span>", "Verify"],["Calculator", "<span class='pass'>Tested</span>", "tirads"]], "qc")}
` }
]
});
