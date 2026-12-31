/* Pituitary apoplexy — NEW (batch N-369, 22 Dec 2026). Related: hypopituitarism, pituitary-disorders, adrenal-insufficiency, sah-adult, headache-adult, visual-field-defects, raised-icp-adult, thyroid-function-tests, adrenal-function-tests, hyponatraemia-adult. Sources (search summaries): Society for Endocrinology Endocrine Emergency Guidance — emergency management of pituitary apoplexy in adults 2016 (Endocr Connect; hydrocortisone 100 mg; surgery indications); UK guidelines Rajasekaran 2011 (Clin Endocrinol); NNUH protocol (100 mg IM if unwell, don't wait); Patient.info (conservative vs surgery uncertain; daily visual testing). Symptoms, triggers, imaging, labs, outcomes recalled, marked. Calculator: papcalc. */
registerPage({
id: "pituitary-apoplexy",
title: "Pituitary apoplexy",
subtitle: "Society for Endocrinology emergency guidance 2016 (updating UK guidelines 2011; via search summary): hydrocortisone 100 mg (IM/IV bolus) can be lifesaving — give without waiting for results if unwell; consider surgery for severely reduced visual acuity, severe persistent field defects or falling consciousness; otherwise conservative management is reasonable — formal visual testing daily until clearly improving. Recalled: sudden severe headache (\"thunderclap\"), vomiting, visual loss, ophthalmoplegia (III, IV, VI), reduced consciousness; often first presentation of a pituitary adenoma; triggers — anticoagulation, surgery, dopamine agonists, pregnancy (Sheehan); MRI best; CT may show haemorrhage; check sodium, cortisol, TFT, prolactin; long-term hypopituitarism common;",
age: "Adults (often with an unknown pituitary adenoma)", specs: ["endo","nsurg","emerg"],
keywords: ["pituitary apoplexy","pituitary haemorrhage","sudden headache visual loss","ophthalmoplegia headache","thunderclap headache pituitary","pituitary adenoma bleed","hydrocortisone apoplexy","Sheehan syndrome","bitemporal hemianopia sudden"],
related: ["hypopituitarism","pituitary-disorders","adrenal-insufficiency","sah-adult","headache-adult","visual-field-defects","raised-icp-adult","thyroid-function-tests","adrenal-function-tests","hyponatraemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden severe headache with vomiting, loss of vision, double vision or drooping eyelid, or confusion may be bleeding into a pituitary tumour — pituitary apoplexy — which causes acute adrenal failure; give hydrocortisone 100 mg immediately without waiting for blood results, check sodium, glucose, cortisol and other pituitary hormones, get an MRI (or CT) and urgent neurosurgical and endocrine review, test vision daily, and operate if vision is badly reduced or worsening or consciousness falls.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Headache + vision.</p></div>
<div><h4>Give</h4><p>Hydrocortisone 100 mg.</p></div>
<div><h4>Image</h4><p>MRI pituitary.</p></div>
<div><h4>Check</h4><p>Na, cortisol, TFT.</p></div>
<div><h4>Surgery</h4><p>Bad/worse vision.</p></div>
<div><h4>Later</h4><p>Hypopituitarism.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT and MRI are available at JDWNRH and regional referral hospitals; start hydrocortisone at the first hospital before transfer, because adrenal crisis is the main early killer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in 2–12% of pituitary adenomas; often the first sign of the tumour (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haemorrhage or infarction of an adenoma raises pressure in the sella, compressing optic chiasm, cavernous sinus nerves and normal pituitary.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Early surgery versus conservative management in moderate visual loss.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden severe headache, vomiting, meningism.</li><li>Visual field loss (bitemporal), reduced acuity, ophthalmoplegia, ptosis.</li><li>Hypotension, hyponatraemia, reduced consciousness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Subarachnoid haemorrhage, meningitis, cavernous sinus thrombosis, migraine, stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E, glucose, FBC, coagulation; random cortisol, TSH/FT4, prolactin, LH/FSH, IGF-1.</li><li>MRI pituitary (CT if MRI not available — may miss infarction).</li><li>Formal visual acuity and fields; eye movements.</li></ul>
` },

{ id: "staging", title: "Apoplexy tool", html: `
<p>Enter findings: the tool gives the immediate plan.</p>
<div class="calc" data-calc="papcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hydrocortisone 100 mg IV/IM, then 50–100 mg 6-hourly (or infusion); IV fluids.${r(1,2)}</li><li>Neurosurgery + endocrinology discussion; transsphenoidal surgery if severe/worsening vision or falling GCS.</li><li>Conservative: daily visual testing, steroids, fluid and sodium balance.</li><li>Treat other deficits (thyroxine only after steroids started).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")}; ${dr("thyroxine")} after cortisol cover.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: pituitary enlarges; Sheehan syndrome after major PPH.</li><li>On anticoagulants: reverse if bleeding.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thunderclap headache, CT shows sellar bleed", "Hydrocortisone, MRI, neurosurgery"],["Na 124, hypotension, headache", "Cortisol deficiency — hydrocortisone now"],["Vision improving on day 3", "Continue conservative care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, permanent visual loss, hypopituitarism, diabetes insipidus, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pituitary hormone testing at 4–8 weeks; MRI at 3–6 months; steroid sick-day rules and emergency card.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden headache + visual change", [F.s("Hydrocortisone 100 mg; bloods"), F.a, F.d("Severe or worsening vision / GCS?"), F.b([["Yes", F.e("Urgent surgery")], ["No", F.e("Conservative; daily vision")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for cortisol result", "Adrenal crisis", "Give hydrocortisone first"],["Labelling as migraine", "Missed tumour bleed", "Check vision, eye movements"],["Thyroxine before steroids", "Precipitates crisis", "Steroids first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic visual field defect?", "Bitemporal hemianopia.")}
${qa("Intern/MO", "First drug?", "Hydrocortisone 100 mg.")}
${qa("Specialist", "Indications for surgery?", "Severe/worsening vision or falling consciousness.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Society for Endocrinology emergency guidance — pituitary apoplexy 2016 (via search summary). <a href="https://eprints.whiterose.ac.uk/114916/" target="_blank" rel="noopener">White Rose</a></li>
<li id="ref-2">Acute pituitary failure, Patient.info (via search summary). <a href="https://patient.info/doctor/endocrine-disorders/acute-pituitary-failure" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Hydrocortisone, surgery indications", "<span class='warn'>Search summary</span>", "SfE 2016"],["Symptoms, triggers, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "papcalc"]], "qc")}
` }
]
});
