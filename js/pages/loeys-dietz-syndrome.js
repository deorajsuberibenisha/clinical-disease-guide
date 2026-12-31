/* Loeys–Dietz syndrome — NEW (batch N-414, 22 Dec 2026). Related: marfan-ehlers-danlos, aortic-aneurysm-dissection, bicuspid-aortic-valve, cervical-artery-dissection, unruptured-intracranial-aneurysm, visceral-artery-aneurysms, cleft-child, craniosynostosis, aortic-regurgitation, tall-stature. Sources (search summaries): Genet Med 2014 primer (PMC4131122 — 4.0 cm threshold, dissection at 3.9–4.0); 2022 ACC/AHA aortic disease guideline table (PMC9876736 T11/T51 — variant-specific thresholds, high-risk features); Frontiers Cardiovasc Med 2024 (fcvm.2024.1429222 — cohort thresholds by type); PMC11363540 (early diagnosis outcomes); PMC6947024 (2019 — no consensus criteria). Genes/types, clinical triad, skeletal and allergic features, pregnancy, head-to-pelvis imaging, medicines, exercise and drug avoidance, surgery type, cascade screening recalled, marked. Calculator: ldscalc. */
registerPage({
id: "loeys-dietz-syndrome",
title: "Loeys–Dietz syndrome",
subtitle: "Genet Med 2014 primer, 2022 ACC/AHA aortic guideline, cohort studies (via search summary): aortic root repair at 4.0 cm in adults with LDS types 1/2 (dissection reported at 3.9–4.0 cm, unlike Marfan 5.0 cm); 2022 guideline — variant-specific thresholds (e.g. ≥ 4.5 cm for TGFBR1 without high-risk features), lower with high-risk features: specific variants, small body size in women with TGFBR2, family history of dissection, growth > 0.3 cm/year, craniosynostosis, cleft palate, hypertelorism, bifid uvula, marked arterial tortuosity, widened scars, translucent skin; cohort — prophylactic surgery at 40 mm (LDS1/2), 40–42 (LDS3/SMAD3), 42–45 (LDS4/TGFB2, LDS5/TGFB3); no international consensus on diagnostic criteria. Recalled: autosomal dominant TGF-β pathway variants — TGFBR1 (LDS1), TGFBR2 (LDS2), SMAD3 (LDS3, aneurysm-osteoarthritis), TGFB2 (LDS4), TGFB3 (LDS5), SMAD2; triad — hypertelorism, bifid uvula/cleft palate, arterial tortuosity with aneurysms/dissection throughout arterial tree; marfanoid skeleton (pectus, scoliosis, arachnodactyly, joint laxity, club foot, cervical spine instability), no lens dislocation; allergies/eosinophilic GI disease; pregnancy high risk (dissection, uterine rupture); imaging — echo, plus head-to-pelvis MRA/CTA at diagnosis and periodically; beta-blocker/losartan; avoid contact sports, isometric exercise, fluoroquinolones, stimulants; valve-sparing root replacement; genetic testing and cascade screening.",
age: "Children and adults", specs: ["cardio","paeds","surg"],
keywords: ["loeys dietz syndrome","loeys-dietz","tgfbr1","tgfbr2","smad3 aneurysm osteoarthritis","bifid uvula hypertelorism","arterial tortuosity","marfan-like aortic aneurysm child","early aortic dissection young"],
related: ["marfan-ehlers-danlos","aortic-aneurysm-dissection","bicuspid-aortic-valve","cervical-artery-dissection","unruptured-intracranial-aneurysm","visceral-artery-aneurysms","cleft-child","craniosynostosis","aortic-regurgitation","tall-stature"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or young adult with an enlarged aortic root plus widely spaced eyes, a split (bifid) uvula or cleft palate, twisted (tortuous) arteries, marfan-like skeleton or easy scarring may have Loeys–Dietz syndrome — aortas can dissect at smaller sizes than in Marfan syndrome; confirm by genetic testing, image the whole arterial tree from head to pelvis, start a beta-blocker or losartan, and refer for prophylactic aortic root surgery at about 4.0–4.5 cm depending on the gene and risk features.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Hypertelorism.</p></div>
<div><h4>Palate</h4><p>Bifid uvula.</p></div>
<div><h4>Arteries</h4><p>Tortuous.</p></div>
<div><h4>Image</h4><p>Head–pelvis.</p></div>
<div><h4>Surgery</h4><p>Root ~4.0 cm.</p></div>
<div><h4>Genes</h4><p>TGFBR1/2, SMAD3.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young person with aortic root dilatation and bifid uvula should be referred to cardiology at JDWNRH, started on ${dr("losartan")} or ${dr("bisoprolol")}, and referred abroad for genetics and surgery; avoid ${dr("ciprofloxacin")}/${dr("levofloxacin")} where possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; aggressive vascular course without treatment (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Variants in TGF-β signalling genes paradoxically increase TGF-β activity in the arterial wall, causing medial degeneration, aneurysms, tortuosity and early dissection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgical thresholds by gene and age vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypertelorism, bifid uvula/cleft palate, craniosynostosis.</li><li>Aortic root aneurysm; aneurysms of other arteries; tortuosity.</li><li>Pectus, scoliosis, joint laxity, club foot, cervical instability.</li><li>Soft translucent skin, wide scars; allergies; early osteoarthritis (SMAD3).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Marfan syndrome", "Lens dislocation, FBN1"],["Vascular Ehlers–Danlos", "Thin skin, arterial rupture, COL3A1"],["Bicuspid aortic valve aortopathy", "Valve morphology"],["Arterial tortuosity syndrome", "SLC2A10, recessive"],["Familial thoracic aortic aneurysm", "No syndromic features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiography (root z-score).</li><li>MRA/CTA head to pelvis.</li><li>Genetic testing; cervical spine X-ray (flexion/extension).</li></ul>
` },

{ id: "staging", title: "Loeys–Dietz tool", html: `
<p>Enter aortic root size and growth: the tool suggests surgical timing.</p>
<div class="calc" data-calc="ldscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("losartan")} or beta-blocker (${dr("bisoprolol")}/${dr("propranolol")}).${r(1,2)}</li><li>Valve-sparing aortic root replacement at gene-specific threshold.</li><li>Endovascular/open repair of other aneurysms.</li><li>Avoid contact sports, isometric lifting, fluoroquinolones, stimulants.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Fluoroquinolones linked to aortic aneurysm/dissection — avoid.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high risk — pre-pregnancy counselling, imaging, specialist care.</li><li>Children: earlier surgery for rapid growth/severe features.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Chest pain in LDS patient", "Assume dissection — CT aorta"],["Root 4.2 cm, TGFBR2, small woman", "Surgery"],["Fluoroquinolone needed", "Choose alternative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aortic/arterial dissection or rupture, stroke, uterine rupture, cervical instability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo 6–12-monthly; head-to-pelvis imaging every 1–2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Aortic root dilatation + syndromic features", [F.s("Genetics, head-to-pelvis imaging"), F.a, F.d("LDS confirmed — root ≥ threshold?"), F.b([["Yes", F.e("Valve-sparing root replacement")], ["No", F.e("Losartan/beta-blocker, surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using Marfan 5 cm threshold", "Dissection", "Gene-specific thresholds"],["Imaging aorta only", "Missed aneurysms", "Head-to-pelvis"],["Missing uvula exam", "Missed diagnosis", "Look in mouth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Hypertelorism, bifid uvula/cleft palate, arterial tortuosity/aneurysms.")}
${qa("Intern/MO", "Pathway affected?", "TGF-β signalling.")}
${qa("Specialist", "Root threshold for LDS1/2 adults?", "About 4.0 cm (gene and features modify).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Loeys–Dietz syndrome primer (Genetics in Medicine, via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4131122" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">2022 ACC/AHA aortic disease guideline — LDS thresholds (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/table/T11" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgical thresholds, high-risk features", "<span class='warn'>Search summary</span>", "Primer/guideline/cohort"],["Genes, features, imaging, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ldscalc"]], "qc")}
` }
]
});
