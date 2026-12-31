/* Breast cysts — NEW (batch N-388, 22 Dec 2026). Related: benign-breast, breast-pain-approach, breast-imaging-interpretation, breast-cancer-adult, breast-abscess, nipple-discharge, menopause-adult, hereditary-breast-ovarian-cancer, gynaecomastia, mondor-disease. Sources (search summaries): Breast cyst reviews (PMC3020576, PMC7060017, NBK562196 — BI-RADS categories, aspiration, bloody aspirate, core biopsy); Radiology 2003 complicated cysts (RSNA); RadioGraphics 2024 figure; Radiopaedia complex cystic and solid mass; Amboss/Osmosis summaries (6-month follow-up). Demographics, clinical features, HRT, triple assessment, fluid handling, recurrence, review timing, cancer risk recalled, marked. Calculator: bccystcalc. */
registerPage({
id: "breast-cysts",
title: "Breast cysts",
subtitle: "Breast imaging reviews (via search summary): simple cysts — anechoic, well-circumscribed, BI-RADS 2; aspirate only if symptomatic; most disappear after aspiration; complicated cysts (internal debris) — BI-RADS 3, intervene if enlarging, abscess suspected or suspicious change; multiple bilateral simple/complicated cysts can be BI-RADS 2; complex cystic and solid masses — BI-RADS 4, biopsy; bloody aspirate → cytology; core biopsy if mass persists after aspiration or bloody aspirate; symptomatic complicated cysts generally warrant aspiration; repeat clinical exam and ultrasound about 6 months for BI-RADS 2–3 complicated cysts. Recalled: commonest in women 35–50 (perimenopause), hormone-responsive, smooth mobile tender lump, may fluctuate with cycle; HRT can cause; triple assessment (exam, imaging, aspiration/biopsy); discard clear/green/straw fluid if lump resolves; recurrence common — re-aspirate; review 4–6 weeks after aspiration; breast cancer risk not raised by simple cysts;",
age: "Women 35–50 (perimenopausal)", specs: ["surg","obg"],
keywords: ["breast cyst","breast lump fluid","simple breast cyst","complicated breast cyst","breast cyst aspiration","fibrocystic breast","tender breast lump","breast cyst ultrasound","BI-RADS cyst"],
related: ["benign-breast","breast-pain-approach","breast-imaging-interpretation","breast-cancer-adult","breast-abscess","nipple-discharge","menopause-adult","hereditary-breast-ovarian-cancer","gynaecomastia","mondor-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A smooth, mobile, sometimes tender breast lump in a woman aged 35–50 is often a fluid-filled cyst; every new lump still needs triple assessment — ultrasound confirms a simple cyst (benign, needs nothing unless painful, when it can be drained), complicated cysts with debris are watched or aspirated, and any cyst with a solid part, bloody fluid or a lump that remains after drainage needs biopsy.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women 35–50.</p></div>
<div><h4>Image</h4><p>Ultrasound.</p></div>
<div><h4>Simple</h4><p>Benign (BI-RADS 2).</p></div>
<div><h4>Painful</h4><p>Aspirate.</p></div>
<div><h4>Solid part</h4><p>Biopsy.</p></div>
<div><h4>Bloody fluid</h4><p>Cytology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, breast ultrasound is available at JDWNRH and regional referral hospitals; all women with a new breast lump should be referred for triple assessment, and simple cysts can be aspirated in surgical clinics to relieve pain ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in perimenopausal women; regress after menopause unless on HRT (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Involution of lobules with obstructed terminal ducts causes fluid accumulation, influenced by oestrogen.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Follow-up of complicated cysts.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Smooth, round, mobile lump; may be tender.</li><li>Size changes with menstrual cycle; often multiple.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fibroadenoma, breast cancer, abscess, galactocele, fat necrosis, intracystic papilloma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound (all ages); mammogram if ≥ 40 years.</li><li>Aspiration; cytology if bloody; core biopsy if residual mass.</li></ul>
` },

{ id: "staging", title: "Breast cyst tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="bccystcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Simple asymptomatic: reassurance.${r(1,2)}</li><li>Symptomatic: aspiration; review 4–6 weeks.</li><li>Complicated: 6-month follow-up or aspiration if symptomatic.</li><li>Complex cystic-solid: biopsy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}); review HRT if recurrent.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Under 35: ultrasound first.</li><li>Lactating: galactocele.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful simple cyst", "Aspirate"],["Lump persists after aspiration", "Core biopsy"],["Bloody aspirate", "Cytology + biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, infection; missed malignancy if assessment incomplete.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-aspiration review; recurrent cysts re-aspirated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breast lump", [F.s("Triple assessment"), F.a, F.d("Simple cyst?"), F.b([["Yes", F.e("Reassure/aspirate")], ["No", F.e("Biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming cyst without imaging", "Missed cancer", "Ultrasound"],["Discarding bloody fluid", "Missed papilloma/cancer", "Cytology"],["No review after aspiration", "Missed residual mass", "Recheck"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Simple cyst BI-RADS?", "2 (benign).")}
${qa("Intern/MO", "When aspirate?", "If symptomatic.")}
${qa("Specialist", "Complex cystic-solid mass?", "BI-RADS 4 — biopsy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Breast cysts review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3020576/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Complicated breast cysts — Radiology 2003 (via search summary). <a href="https://pubs.rsna.org/doi/10.1148/radiol.2272020660" target="_blank" rel="noopener">RSNA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BI-RADS, aspiration, biopsy", "<span class='warn'>Search summary</span>", "Imaging reviews"],["Demographics, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bccystcalc"]], "qc")}
` }
]
});
