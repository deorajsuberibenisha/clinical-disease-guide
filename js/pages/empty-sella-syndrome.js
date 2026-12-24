/* Empty sella (primary and secondary) — NEW (batch N-307, 22 Dec 2026). Related: hypopituitarism, pituitary-disorders, idiopathic-intracranial-hypertension, adrenal-insufficiency, thyroid-function-tests, headache-adult, pph-preg, optic-disc-drusen, obesity-adult, adrenal-function-tests. Sources (search summaries): Chiloiro S et al. Empty sella review (PMC5842341 — PES 2–20%; autopsy 6–20%; causes; hormone evaluation recommended); Frontiers Endocrinology 2022 (fendo.2022.925378 — hypopituitarism 40.5% multicentre cohort; hypogonadism commonest); Frontiers Endocrinology 2025 (fendo.2025.1632824 — prevalence 5.5–35%; SES highest risk; only 20% referred); StatPearls Empty Sella (PubMed 30321014). Test list, CSF leak, demographic recalled, marked. Calculator: esellacalc. */
registerPage({
id: "empty-sella-syndrome",
title: "Empty sella (primary and secondary)",
subtitle: "Herniation of the subarachnoid space into the sella with a flattened pituitary, usually an incidental MRI finding. Prevalence of primary empty sella: about 6–20% in autopsy series; imaging estimates 5.5–35% (via search summary). Types: Primary: no cause; obese, hypertensive, multiparous women (recalled). Associated with raised intracranial pressure including IIH (via search summary); Secondary: after pituitary surgery, radiotherapy, Sheehan syndrome, apoplexy, trauma, tumours (via search summary); Hypopituitarism (via search summary): reported in 19–68% (40.5% in one multicentre primary empty sella cohort; hypogonadism commonest). Higher in secondary empty sella. Only 20% of incidental cases were referred to endocrinology in one study, which is too few. Management: Baseline pituitary function at diagnosis: 9 am cortisol, TFTs, LH/FSH with oestradiol or testosterone, prolactin, IGF-1 (recalled list; testing recommended at diagnosis, via search summary); Replace deficits; Look for IIH (headache, papilloedema) and CSF rhinorrhoea (recalled); If function is normal at diagnosis, risk of later hypopituitarism is low and routine repeat testing may not be needed (via search summary);",
age: "Adults (mostly middle-aged women)", specs: ["endo","neuro"],
keywords: ["empty sella syndrome","primary empty sella incidental MRI","secondary empty sella Sheehan surgery","partially empty sella","hypopituitarism empty sella","idiopathic intracranial hypertension empty sella","pituitary function tests incidental","hypogonadism pituitary","CSF rhinorrhoea empty sella","obese multiparous woman headache","9 am cortisol IGF-1 prolactin","endocrinology referral incidental finding"],
related: ["hypopituitarism","pituitary-disorders","idiopathic-intracranial-hypertension","adrenal-insufficiency","thyroid-function-tests","headache-adult","pph-preg","optic-disc-drusen","obesity-adult","adrenal-function-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An "empty sella" reported on an MRI done for something else is common and usually harmless, but pituitary hormone deficiency is found in a large minority — check 9 am cortisol, thyroid function, gonadotrophins with sex steroids, prolactin and IGF-1 at diagnosis, replace deficits (cortisol first), and look for raised intracranial pressure (IIH) or causes of secondary empty sella such as Sheehan syndrome or previous surgery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Incidental MRI.</p></div>
<div><h4>Primary</h4><p>No cause.</p></div>
<div><h4>Secondary</h4><p>Surgery, Sheehan.</p></div>
<div><h4>Risk</h4><p>Hypopituitarism.</p></div>
<div><h4>Test</h4><p>Baseline pituitary.</p></div>
<div><h4>Link</h4><p>IIH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women with a history of severe postpartum haemorrhage and an empty sella should be assessed for Sheehan syndrome; basic pituitary hormones are available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Frequent incidental finding ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Diaphragma sellae defect + CSF pressure → pituitary flattening.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for repeat testing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; headache, menstrual change, fatigue, visual symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Arachnoid cyst, cystic pituitary adenoma, Rathke cleft cyst.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pituitary hormone panel; fundoscopy; visual fields if symptoms.</li></ul>
` },

{ id: "staging", title: "Empty sella tool", html: `
<p>Enter results: the tool flags deficits.</p>
<div class="calc" data-calc="esellacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Replace deficits; treat IIH; reassure if normal.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")} in crisis; ${dr("thyroxine")} after cortisol replacement.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: more often secondary/congenital — growth assessment.</li><li>Post-partum: Sheehan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental empty sella, well", "Baseline hormones; reassure if normal"],["Empty sella + headache + papilloedema", "IIH pathway"],["Low cortisol + low T4", "Steroids first, then thyroxine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, infertility, CSF leak.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Only if deficits or symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Empty sella on MRI", [F.s("Baseline pituitary panel"), F.a, F.d("Deficit?"), F.b([["Yes", F.e("Replace (cortisol first); endocrinology")], ["No", F.e("Reassure; review if symptoms")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring report", "Missed hypopituitarism", "Test hormones"],["Thyroxine before cortisol", "Crisis", "Order"],["Not asking about PPH", "Missed Sheehan", "History"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Primary vs secondary?", "No cause vs after surgery/Sheehan/tumour.")}
${qa("Intern/MO", "Associated raised-pressure disorder?", "IIH.")}
${qa("Specialist", "Commonest deficit?", "Hypogonadism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Empty sella review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5842341/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Empty sella cohort (Front Endocrinol 2022) (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fendo.2022.925378/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-3">Empty sella study (Front Endocrinol 2025) (via search summary). <a href="https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2025.1632824/full" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, hypopituitarism, causes", "<span class='warn'>Search summary</span>", "Reviews"],["Test list, CSF leak", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "esellacalc"]], "qc")}
` }
]
});
