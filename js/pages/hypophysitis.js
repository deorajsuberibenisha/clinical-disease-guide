/* Hypophysitis (lymphocytic and checkpoint inhibitor-related) — NEW (batch N-314, 22 Dec 2026). Related: hypopituitarism, pituitary-disorders, immune-checkpoint-inhibitor-toxicity, diabetes-insipidus, visual-field-defects, adrenal-insufficiency, sodium-adult, thyroid-pregnancy, cerebral-salt-wasting, adrenal-function-tests. Sources (search summaries): ICI hypophysitis reviews (PMC7537807, PMC8052567, PMC12777828 — lymphocytic in pregnancy/postpartum; anti-CTLA4 70% of 276 cases (ipilimumab 190); PD-1/PD-L1 ~1%, isolated ACTH deficiency; MRI may be normal; diagnosis clinical/biochemical/imaging; replace deficient hormones; high-dose GC in severe; corticotroph deficiency usually permanent); MDPI J Clin Med 2023. Other aetiologies, features, hydrocortisone-before-thyroxine, ICI continuation recalled, marked. Calculator: hypophcalc. */
registerPage({
id: "hypophysitis",
title: "Hypophysitis (lymphocytic and checkpoint inhibitor-related)",
subtitle: "Inflammation of the pituitary gland. Types: Primary (via search summary): lymphocytic hypophysitis classically in late pregnancy or postpartum. Recalled: granulomatous, xanthomatous and IgG4-related forms; Secondary (via search summary): immune checkpoint inhibitors, about 70% with anti-CTLA-4 (ipilimumab); PD-1/PD-L1 inhibitors cause it less often (about 1%), typically isolated ACTH deficiency; Recalled: also sarcoidosis, TB, GPA; Presentation (recalled): headache, fatigue, hypotension, hyponatraemia (ACTH deficiency), visual field loss (mass effect), diabetes insipidus (infundibuloneurohypophysitis). Diagnosis (via search summary): clinical, biochemical and imaging. MRI shows an enlarged gland with thickened stalk, but may be normal in ICI hypophysitis; a normal MRI does not exclude it. Treatment (via search summary): replace deficient hormones. High-dose glucocorticoids only for severe forms (mass effect). Corticotroph deficiency is usually permanent; other axes may recover. Recalled: give hydrocortisone before thyroxine; sick-day rules; ICIs can often continue.",
age: "Adults (pregnant/postpartum women; patients on checkpoint inhibitors)", specs: ["endo","onc"],
keywords: ["hypophysitis","lymphocytic hypophysitis pregnancy postpartum","checkpoint inhibitor hypophysitis ipilimumab","isolated ACTH deficiency PD-1","headache fatigue hyponatraemia cancer immunotherapy","enlarged pituitary thickened stalk","hypopituitarism replacement","hydrocortisone before thyroxine","diabetes insipidus infundibulitis","IgG4-related hypophysitis","sick day rules adrenal","normal MRI does not exclude"],
related: ["hypopituitarism","pituitary-disorders","immune-checkpoint-inhibitor-toxicity","diabetes-insipidus","visual-field-defects","adrenal-insufficiency","sodium-adult","thyroid-pregnancy","cerebral-salt-wasting","adrenal-function-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient on checkpoint inhibitors (especially ipilimumab), or a woman in late pregnancy/postpartum, with headache, fatigue, low blood pressure or hyponatraemia may have hypophysitis — check 9 am cortisol/ACTH, TSH/fT4, gonadotrophins, sodium and MRI (which may be normal), start hydrocortisone before thyroxine, reserve high-dose steroids for mass effect, and expect ACTH deficiency to be permanent.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Classic</h4><p>Peripartum.</p></div>
<div><h4>Modern</h4><p>Ipilimumab.</p></div>
<div><h4>PD-1</h4><p>Isolated ACTH ↓.</p></div>
<div><h4>MRI</h4><p>May be normal.</p></div>
<div><h4>Rx</h4><p>Replace hormones.</p></div>
<div><h4>Order</h4><p>Steroid before T4.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cortisol and thyroid tests and MRI are available at JDWNRH; patients on immunotherapy abroad should carry steroid emergency cards; hydrocortisone is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>ICI hypophysitis in up to ~10% on ipilimumab (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoimmune infiltration; CTLA-4 expressed on pituitary cells (ICI).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>High-dose steroid benefit.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, fatigue, nausea, hypotension, visual loss, polyuria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pituitary adenoma/apoplexy, metastasis, Sheehan, sarcoid, adrenal metastasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>9 am cortisol/ACTH, TSH/fT4, LH/FSH, prolactin, sodium, osmolalities, MRI pituitary, visual fields.</li></ul>
` },

{ id: "staging", title: "Hypophysitis tool", html: `
<p>Enter labs: the tool interprets.</p>
<div class="calc" data-calc="hypophcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hormone replacement; steroids for mass.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")} (crisis); ${dr("thyroxine")} after steroid; ${dr("desmopressin")} for DI; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: distinguish from Sheehan; replace hormones.</li><li>Cancer patients: continue ICI usually.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ipilimumab + headache + Na 128", "Cortisol + MRI; hydrocortisone"],["Visual field loss", "High-dose steroids; neurosurgery"],["Low TSH + low fT4", "Central — check cortisol first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, visual loss, permanent hypopituitarism.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endocrine review; reassess axes at 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Headache/fatigue on ICI or peripartum", [F.s("Cortisol, TSH/fT4, Na, MRI"), F.a, F.d("Low cortisol?"), F.b([["Yes", F.e("Hydrocortisone, then other replacement")], ["No", F.e("Monitor; other axes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thyroxine first", "Adrenal crisis", "Steroid first"],["Normal MRI reassures", "Missed", "Biochemistry"],["Stopping ICI unnecessarily", "Cancer progression", "Replace and continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic setting?", "Late pregnancy/postpartum.")}
${qa("Intern/MO", "ICI most associated?", "Ipilimumab (anti-CTLA-4).")}
${qa("Specialist", "Usually permanent deficit?", "ACTH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ICI hypophysitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7537807/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hypophysitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8052567/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ICI hypophysitis systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12777828/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICI patterns, MRI, Rx", "<span class='warn'>Search summary</span>", "Reviews"],["Other aetiologies", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hypophcalc"]], "qc")}
` }
]
});
