/* Breast pain (mastalgia): approach — NEW (batch N-242, 22 Dec 2026). Related: benign-breast, breast-cancer-adult, premenstrual-syndrome, mastitis-preg, breast-engorgement, chest-wall-pain, nipple-discharge, hereditary-breast-ovarian-cancer, gynaecomastia, chest-pain-adult-approach. Sources (search summaries): StatPearls Mastalgia (NBK562195, NBK559249); AMBOSS Mastalgia; Management of mastalgia (PubMed 36335929); Clinical management of breast pain: a review (PubMed 12172222): history and examination first to exclude malignancy; cancer in 2–7% of women with breast pain; cyclical mastalgia without mass needs no imaging regardless of age; focal non-cyclical pain without mass — mammography if ≥ 40 or risk factors, no imaging &lt; 40; palpable mass needs imaging; reassurance and bra fitting (limited evidence), topical NSAIDs, oral NSAIDs/paracetamol; cyclical pain often resolves but recurs; non-cyclical more resistant; 92% cyclical and 64% non-cyclical obtained relief. Drug causes, extramammary causes, tamoxifen/danazol, evening primrose evidence recalled, marked. Calculator: mastcalc. */
registerPage({
id: "breast-pain-approach",
title: "Breast pain (mastalgia): approach",
subtitle: "Breast pain is very common and rarely due to cancer (about 2–7% of women presenting with pain alone). Cyclical mastalgia: bilateral, diffuse, upper outer quadrants, worse premenstrually, in women in their 30s–40s; hormonally driven. Non-cyclical mastalgia: unilateral, focal or constant. Causes include duct ectasia, cysts, mastitis or abscess (lactation, smokers), trauma, fat necrosis, large breasts, drugs (HRT, oral contraceptives, SSRIs, spironolactone, digoxin), pregnancy, and rarely cancer (inflammatory carcinoma: diffuse redness, peau d'orange). Extramammary pain: costochondritis or chest wall pain (reproducible on palpation), cervical radiculopathy, cardiac, gallbladder, shingles. Assessment: history (timing with cycle, location, drugs, family history), examination of both breasts, axillae and chest wall, pregnancy test if relevant. Imaging: Cyclical pain with no mass: none needed at any age; Focal non-cyclical pain without a mass: mammography if age 40 or over or high risk; ultrasound for focal pain; often none if under 30–40; Any palpable mass, skin change or nipple change: triple assessment; Management: Reassurance (often the main therapy); A well-fitting supportive bra, including at night and during exercise; Topical NSAID (diclofenac gel) first-line, oral NSAID or paracetamol; Review hormonal drugs and reduce caffeine (limited evidence); Pain diary for 2–3 cycles; Refractory severe pain: specialist. Tamoxifen 10 mg or danazol short-term (side effects). Evening primrose oil is not effective; 92% of cyclical and 64% of non-cyclical cases improve with treatment.",
age: "Adult women", specs: ["surg","obg","medicine"],
keywords: ["breast pain","mastalgia","cyclical mastalgia","non-cyclical breast pain","breast pain cancer risk low","breast pain imaging","well-fitting bra","topical NSAID breast pain","costochondritis vs breast pain","mastitis breast abscess","tamoxifen mastalgia","pain diary"],
related: ["benign-breast","breast-cancer-adult","premenstrual-syndrome","mastitis-preg","breast-engorgement","chest-wall-pain","nipple-discharge","hereditary-breast-ovarian-cancer","gynaecomastia","chest-pain-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mastalgia is rarely cancer: examine both breasts and chest wall; cyclical bilateral pain with no mass needs no imaging; focal pain → ultrasound (± mammography if ≥ 40); any lump or skin change → triple assessment; treat with reassurance, a supportive bra and topical NSAID.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cancer</h4><p>2–7%.</p></div>
<div><h4>Cyclical</h4><p>No imaging.</p></div>
<div><h4>Focal</h4><p>Ultrasound.</p></div>
<div><h4>Lump</h4><p>Triple assessment.</p></div>
<div><h4>Treat</h4><p>Bra, topical NSAID.</p></div>
<div><h4>Chest wall</h4><p>Reproducible.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Breast ultrasound is available at regional hospitals; reassure women with cyclical pain and normal examination; refer focal pain with a lump or skin change to the surgical/breast clinic at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Anxiety about cancer is the main driver of consultation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hormonal sensitivity of breast tissue; focal lesions; referred pain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Imaging for focal pain under 40.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Timing, laterality, focality, mass, skin change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cyclical, cysts, mastitis, duct ectasia, chest wall pain, cancer, cardiac.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical exam, pregnancy test.</li><li>Ultrasound/mammography by age and focality.</li></ul>
` },

{ id: "staging", title: "Breast pain tool", html: `
<p>Tick features: the tool classifies pain and suggests imaging.</p>
<div class="calc" data-calc="mastcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure, bra, topical NSAID.${r(1,2)}</li><li>Specialist if refractory.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("paracetamol")}; topical diclofenac; tamoxifen (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lactation: mastitis/abscess.</li><li>Men: gynaecomastia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral premenstrual pain, normal exam", "Reassure, bra, topical NSAID"],["Age 52, focal pain one spot", "Mammography + ultrasound"],["Red, swollen, peau d'orange", "Urgent — inflammatory cancer vs abscess"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, missed cancer if lump overlooked.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pain diary; review in 2–3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breast pain", [F.s("Examine breasts, chest wall"), F.a, F.d("Lump or skin change?"), F.b([["Yes", F.e("Triple assessment")], ["No", F.e("Cyclical → reassure; focal → ultrasound")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Imaging all cyclical pain", "Anxiety, cost", "Examine, reassure"],["Missing chest wall cause", "Wrong treatment", "Palpate chest wall"],["Ignoring a lump", "Missed cancer", "Triple assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cancer risk with pain alone?", "Low (2–7%).")}
${qa("Intern/MO", "First-line treatment?", "Bra fitting, topical NSAID.")}
${qa("Specialist", "Refractory option?", "Tamoxifen short-term.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Mastalgia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK562195/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Management of mastalgia (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36335929/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Clinical management of breast pain: a review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/12172222/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cancer rate, imaging, conservative care, outcomes", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Drug causes, tamoxifen, extramammary", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mastcalc"]], "qc")}
` }
]
});
