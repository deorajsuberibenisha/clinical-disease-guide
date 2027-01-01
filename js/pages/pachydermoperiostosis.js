/* Primary hypertrophic osteoarthropathy (pachydermoperiostosis) — NEW (batch N-427, 22 Dec 2026). Related: clubbing-signs, acromegaly, hyperhidrosis, lung-cancer-adult, bronchiectasis-adult, psoriatic-arthritis, thyroid-eye-disease, perforated-peptic-ulcer, cutaneous-tb, camurati-engelmann-disease. Sources (search summaries): Frontiers in Endocrinology 2023 review 10.3389/fendo.2023.1235040 (PGE2 pathway, three subtypes, HPGD/SLCO2A1, COX-2 inhibitors, palliative options, colchicine); Frontiers in Genetics 2022 case report 10.3389/fgene.2022.1053999 (etoricoxib 60 mg daily, improvement, withdrawal and rechallenge); PMC10497106 (genetics, clinical features and management); DOAJ records. Triad and natural history, sex difference, associated features, urinary PGE2, secondary causes to exclude, radiology signs, bisphosphonates and cosmetic options recalled, marked. Calculator: phocalc. */
registerPage({
id: "pachydermoperiostosis",
title: "Primary hypertrophic osteoarthropathy (pachydermoperiostosis)",
subtitle: "Reviews and case report (via search summary): a genetic disorder of impaired prostaglandin E2 (PGE2) breakdown, classified into three subtypes by gene and inheritance — PHOAR1 from HPGD mutation, PHOAR2 and autosomal dominant PHOAD from SLCO2A1; monoallelic SLCO2A1 variants cause the dominant form with incomplete penetrance in heterozygotes; COX-2 is the rate-limiting enzyme for prostaglandin production, so COX-2 inhibitors have been used and showed effective results, though side effects restrain use; other palliative options — NSAIDs, corticosteroids, tamoxifen, retinoids, risedronate; colchicine may help pain from subperiosteal new bone formation; a 2022 case report of a 22-year-old Emirati man with homozygous SLCO2A1 variant treated with etoricoxib 60 mg once daily showed significant improvement at 6 months, reversed on withdrawal and regained on restarting, well tolerated, with the authors arguing for etoricoxib as first-line in confirmed disease (single case). Recalled: triad — digital clubbing, periostosis (painful swelling of long bones, especially distal tibia/fibula and forearms) and pachydermia (thickened, furrowed skin of the face and scalp — cutis verticis gyrata); usually begins in adolescence and progresses for about 10 years then stabilises; males far more often and more severely affected; other features — excessive sweating (hyperhidrosis) of palms and soles, seborrhoea, acne, ptosis, joint effusions, arthralgia, gastric ulcers and hypertrophic gastropathy (Ménétrier-like), anaemia, myelofibrosis; PGE2 high in urine and plasma; differential — secondary hypertrophic osteoarthropathy (lung cancer, bronchiectasis, cyanotic heart disease, liver disease, inflammatory bowel disease — always exclude with chest imaging), acromegaly (large jaw, high IGF-1), thyroid acropachy, syphilitic periostitis, leukaemia; investigations — X-ray of long bones (symmetrical periosteal new bone, especially diaphyseal), bone scan (double stripe sign), chest X-ray/CT to rule out lung cancer, IGF-1, genetic testing; management — explain the benign but disfiguring course, NSAID or COX-2 inhibitor for bone pain, colchicine, bisphosphonate (risedronate, pamidronate) reported helpful, cosmetic surgery (botulinum toxin, facelift) for pachydermia, vagotomy rarely for gastropathy; monitor for ulcers with NSAIDs.",
age: "Adolescents and young adults (mostly male)", specs: ["rheum","derm","ortho"],
keywords: ["pachydermoperiostosis","primary hypertrophic osteoarthropathy","touraine solente gole","clubbing thick skin forehead","cutis verticis gyrata","painful shins clubbing young man","periostosis","hpgd slco2a1"],
related: ["clubbing-signs","acromegaly","hyperhidrosis","lung-cancer-adult","bronchiectasis-adult","psoriatic-arthritis","thyroid-eye-disease","perforated-peptic-ulcer","cutaneous-tb","camurati-engelmann-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young man with clubbed fingers, painful swollen shins and forearms, and thickened, deeply furrowed facial and scalp skin — often with heavy sweating of the palms — has primary hypertrophic osteoarthropathy, caused by faulty breakdown of prostaglandin E2 (HPGD or SLCO2A1); always take a chest X-ray first to exclude lung cancer and other secondary causes, then treat bone pain with an NSAID or COX-2 inhibitor (etoricoxib has helped in reported cases), adding colchicine or a bisphosphonate, and explain that the disease usually stabilises after about a decade.${r(1,2)}</p>
<div class="glance">
<div><h4>Fingers</h4><p>Clubbed.</p></div>
<div><h4>Shins</h4><p>Painful, swollen.</p></div>
<div><h4>Face</h4><p>Thick, furrowed.</p></div>
<div><h4>Cause</h4><p>PGE2 excess.</p></div>
<div><h4>Exclude</h4><p>Lung cancer.</p></div>
<div><h4>Treat</h4><p>COX-2 inhibitor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, clubbing with painful long bones must first prompt a chest X-ray for tuberculosis, bronchiectasis and lung cancer before a primary diagnosis is made. ${dr("ibuprofen")} or ${dr("diclofenac")} with gastric protection, or ${dr("colchicine")}, can relieve bone pain; confirmatory genetic testing needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; males predominate and are more severely affected (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of 15-hydroxyprostaglandin dehydrogenase (HPGD) or of the prostaglandin transporter (SLCO2A1) leaves PGE2 high, driving periosteal bone formation, vasodilatation, clubbing and skin thickening.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether COX-2 inhibitors should be first-line (case-level evidence).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Clubbing, painful periostosis of distal limbs.</li><li>Pachydermia, cutis verticis gyrata, seborrhoea, acne.</li><li>Palmoplantar hyperhidrosis, joint effusions, ptosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Secondary hypertrophic osteoarthropathy", "Lung cancer, bronchiectasis, liver or bowel disease"],["Acromegaly", "Jaw and hand growth, high IGF-1"],["Thyroid acropachy", "Graves disease, exophthalmos"],["Syphilitic periostitis", "Serology"],["Leukaemia/myelofibrosis", "Blood film, marrow"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest X-ray/CT (exclude malignancy); long bone X-rays.</li><li>IGF-1, TFTs, inflammatory markers; bone scan if unclear.</li><li>HPGD/SLCO2A1 genetic testing.</li></ul>
` },

{ id: "staging", title: "Clubbing pathway tool", html: `
<p>Enter age and symptom duration: the tool separates primary from secondary disease and lists treatments.</p>
<div class="calc" data-calc="phocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude secondary causes first.${r(1,2)}</li><li>NSAID or COX-2 inhibitor (etoricoxib reported effective) with gastric protection.</li><li>${dr("colchicine")} for periosteal pain; bisphosphonate reported helpful.</li><li>Cosmetic options for pachydermia; treat hyperhidrosis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Gastropathy and ulcers are part of the disease — be careful with NSAIDs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: growth and psychological support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clubbing appearing in an adult smoker", "Urgent chest imaging — think cancer"],["Severe pain despite NSAIDs", "Add colchicine or bisphosphonate"],["Gastrointestinal bleeding", "Stop NSAID, endoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability from bone pain, disfigurement, peptic ulcer, anaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly review; reassess for secondary causes if the picture changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clubbing with painful long bones", [F.s("Chest imaging, long bone X-ray"), F.a, F.d("Underlying lung, heart, liver or bowel disease?"), F.b([["Yes", F.e("Secondary — treat the cause")], ["No", F.e("Primary HOA: NSAID/COX-2, genetics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping chest imaging", "Missed lung cancer", "Always image the chest"],["NSAIDs without gastric cover", "Ulcer, bleeding", "Add a proton pump inhibitor"],["Calling it acromegaly", "Wrong work-up", "Check IGF-1, look at the skin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Clubbing, periostosis and pachydermia.")}
${qa("Intern/MO", "First test?", "Chest X-ray to exclude secondary causes.")}
${qa("Specialist", "Genes?", "HPGD and SLCO2A1 (PGE2 pathway).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Primary hypertrophic osteoarthropathy: genetics, clinical features and management (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10497106/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Etoricoxib in autosomal recessive PHO: case report (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fgene.2022.1053999/full" target="_blank" rel="noopener">Front Genet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PGE2 pathway, subtypes, COX-2 inhibitors, etoricoxib", "<span class='warn'>Search summary</span>", "Reviews/case report"],["Triad, natural history, secondary causes, radiology", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phocalc"]], "qc")}
` }
]
});
