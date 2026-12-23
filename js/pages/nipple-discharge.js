/* Nipple discharge: approach — NEW (batch N-240, 22 Dec 2026). Related: benign-breast, breast-cancer-adult, hyperprolactinaemia, mastitis-preg, gynaecomastia, pituitary-disorders, thyroid-adult, amenorrhoea-approach, hereditary-breast-ovarian-cancer, breastfeeding. Sources (search summaries): ACR Appropriateness Criteria Evaluation of nipple discharge, 2022 update (J Am Coll Radiol 2022;19(11S):S304–S318; PubMed 36436958; 2017 version PubMed 28473070): physiological discharge common, no imaging; pathological discharge in women, men and transgender patients needs imaging; ≥ 40 mammography/DBT with ultrasound; 30–39 either; &lt; 30 ultrasound first, mammography if suspicious or predisposed; men ≥ 25 mammography with ultrasound; targeted retroareolar ultrasound; DCIS often calcifications; MRI and ductography not initial but useful if standard imaging negative. Clinical definitions, galactorrhoea causes, malignancy rates, triple assessment, surgery recalled, marked. Calculator: nipplecalc. */
registerPage({
id: "nipple-discharge",
title: "Nipple discharge: approach",
subtitle: "Nipple discharge is a common breast symptom. Most is benign. Physiological discharge: bilateral, multiple ducts, expressed only (not spontaneous), clear, milky, yellow or green. Causes include duct ectasia, fibrocystic change and recent lactation. No imaging is needed (ACR). Galactorrhoea is milky discharge, bilateral, not breastfeeding. Check pregnancy, prolactin and TFT. Causes include drugs (antipsychotics, metoclopramide, domperidone, methyldopa, SSRIs, opioids), prolactinoma (with amenorrhoea, headache, visual field defects), hypothyroidism, CKD and chest wall irritation. Pathological discharge: spontaneous, unilateral, single duct, bloody or serous (clear), persistent, any discharge in a man, or with a mass or skin change. Causes include intraductal papilloma (commonest), duct ectasia, DCIS or carcinoma (about 5–15%). Imaging (ACR 2022): Age 40 and over: mammography or tomosynthesis plus retroareolar ultrasound; Age 30–39: either first; Under 30: ultrasound first; Men 25 and over: mammography plus ultrasound; MRI or ductography if standard imaging is negative; Refer pathological discharge to the breast clinic for triple assessment: clinical examination, imaging, and cytology or biopsy of any lesion. Duct excision (microdochectomy) is done for persistent pathological discharge with negative imaging or for papilloma. Other causes: periductal mastitis or abscess (smokers; discharge with pain) and Paget disease (eczematous nipple: biopsy).",
age: "Adults", specs: ["surg","onc","obg"],
keywords: ["nipple discharge","pathological nipple discharge","bloody nipple discharge","single duct spontaneous discharge","intraductal papilloma","duct ectasia","galactorrhoea prolactin","ACR nipple discharge imaging","retroareolar ultrasound","microdochectomy","male nipple discharge","Paget disease nipple"],
related: ["benign-breast","breast-cancer-adult","hyperprolactinaemia","mastitis-preg","gynaecomastia","pituitary-disorders","thyroid-adult","amenorrhoea-approach","hereditary-breast-ovarian-cancer","breastfeeding"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bilateral, multi-duct, expressed-only discharge is physiological — reassure; spontaneous, unilateral, single-duct, bloody or serous discharge (or any in a man) is pathological — imaging (mammography + ultrasound by age) and breast clinic; milky bilateral discharge → pregnancy test, prolactin, TFT, drug review.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Physiological</h4><p>Bilateral, expressed.</p></div>
<div><h4>Pathological</h4><p>Unilateral, spontaneous.</p></div>
<div><h4>Bloody</h4><p>Image, refer.</p></div>
<div><h4>Milky</h4><p>Prolactin, drugs.</p></div>
<div><h4>Commonest</h4><p>Papilloma.</p></div>
<div><h4>Men</h4><p>Always image.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Mammography and breast ultrasound are available at JDWNRH and some regional hospitals; refer pathological discharge to the surgical/breast clinic; check for metoclopramide or domperidone use in galactorrhoea ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Characteristics separate benign from concerning discharge ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ductal secretion, papillary lesions, ductal dilatation or prolactin excess.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age cut-offs for first imaging test.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Colour, laterality, ducts, spontaneity, mass, skin change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Papilloma, duct ectasia, galactorrhoea, DCIS/cancer, periductal mastitis, Paget.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Mammography/ultrasound by age.</li><li>Prolactin, TFT, pregnancy test for galactorrhoea.</li></ul>
` },

{ id: "staging", title: "Nipple discharge tool", html: `
<p>Tick features: the tool classifies and suggests work-up.</p>
<div class="calc" data-calc="nipplecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pathological: imaging, triple assessment.${r(1,2)}</li><li>Physiological: reassure; avoid squeezing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cabergoline for prolactinoma (specialist); review causative drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: bloody discharge can be benign but still assess.</li><li>Men: higher cancer risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 55, spontaneous bloody single duct", "Mammography + US, breast clinic"],["On risperidone, bilateral milky", "Prolactin; review drug"],["Imaging normal, persistent bloody", "Microdochectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed DCIS/cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per findings.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nipple discharge", [F.s("Characteristics"), F.a, F.d("Pathological features?"), F.b([["Yes", F.e("Imaging, breast clinic")], ["No", F.e("Milky? prolactin; else reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassuring single-duct bloody", "Missed cancer", "Image"],["Not checking drugs", "Unneeded tests", "Drug history"],["Ignoring male discharge", "Missed cancer", "Image all men"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of bloody discharge?", "Intraductal papilloma.")}
${qa("Intern/MO", "Galactorrhoea tests?", "Pregnancy, prolactin, TFT.")}
${qa("Specialist", "Imaging age &lt; 30?", "Ultrasound first.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACR Appropriateness Criteria. Evaluation of nipple discharge (via search summary). <a href="https://acsearch.acr.org/docs/3099312/Narrative/" target="_blank" rel="noopener">ACR</a></li>
<li id="ref-2">ACR nipple discharge 2022 update (via search summary). <a href="https://www.pubmed.gov/36436958/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ACR nipple discharge 2017 (via search summary). <a href="https://www.pubmed.gov/28473070/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging by age and sex, physiological vs pathological", "<span class='warn'>Search summary</span>", "ACR"],["Galactorrhoea causes, cancer rates, surgery", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nipplecalc"]], "qc")}
` }
]
});
