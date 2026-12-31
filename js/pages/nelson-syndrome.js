/* Nelson syndrome (corticotroph tumour progression after adrenalectomy) — NEW (batch N-408, 22 Dec 2026). Related: cushing-syndrome, pituitary-disorders, pituitary-apoplexy, adrenal-insufficiency, hyperpigmentation-approach, thyroid-adult, visual-field-defects, long-term-steroid-therapy, headache-adult. Sources (search summaries): Cureus narrative review (PMC10272858 — definition, radiosurgery); expert consensus systematic review (PMC8060870 — CTP-BADX/NS name, first 5 years, lifelong surveillance, no consensus previously); meta-analysis (PMC8416875 — prevalence aim); Croatian review 2025 (hrcak 494916 — triad, 1–4 years, up to 24 years, treatments); long-term cohort (PMC10522264 — Barber criteria, 46% after 24 months). Risk factors, mass effects, surveillance intervals, medical agents and replacement education recalled, marked. Calculator: nelscalc. */
registerPage({
id: "nelson-syndrome",
title: "Nelson syndrome (corticotroph tumour progression after adrenalectomy)",
subtitle: "Reviews, meta-analysis and expert consensus (via search summary): complication of bilateral adrenalectomy for persistent Cushing disease — growth of an ACTH-producing pituitary tumour; proposed name corticotroph tumour progression after bilateral adrenalectomy (CTP-BADX/NS); classic triad progressive hyperpigmentation, markedly raised ACTH, pituitary enlargement; usually 1–4 years after adrenalectomy but up to 24 years; highest risk in first 5 years, lifelong surveillance essential; criteria (Barber) ACTH > 500 ng/L rising on ≥ 3 occasions and/or expanding pituitary mass; one cohort 46% (6/13) after mean 24 months; treatment — repeat transsphenoidal surgery, fractionated radiotherapy or stereotactic radiosurgery (controversial but essential), medical therapy; no prior consensus. Recalled: risk factors — younger age, residual tumour on MRI, rapid ACTH rise in first year, no prior pituitary radiotherapy; mass effects — headache, bitemporal hemianopia, cranial nerve palsies (cavernous sinus), apoplexy; pigmentation of skin, scars, gums, nails; surveillance — ACTH (before morning glucocorticoid) and pituitary MRI 3–6 months after adrenalectomy, then yearly ~3 years, then less often; medical — pasireotide, cabergoline, temozolomide for aggressive tumours; patients need lifelong glucocorticoid and mineralocorticoid replacement and adrenal crisis education.",
age: "Adults after bilateral adrenalectomy (any age; higher in younger)", specs: ["endo","nsurg"],
keywords: ["nelson syndrome","corticotroph tumour progression","hyperpigmentation after adrenalectomy","bilateral adrenalectomy cushing","acth very high pituitary tumour","pituitary macroadenoma acth","ctp-badx"],
related: ["cushing-syndrome","pituitary-disorders","pituitary-apoplexy","adrenal-insufficiency","hyperpigmentation-approach","thyroid-adult","visual-field-defects","long-term-steroid-therapy","headache-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient who had both adrenal glands removed for Cushing disease and later develops darkening skin, gums and scars, headache or visual field loss, with a very high and rising ACTH, has Nelson syndrome — growth of the pituitary corticotroph tumour; surveillance with ACTH and pituitary MRI is lifelong (highest risk in the first 5 years), and treatment is pituitary surgery and/or radiotherapy, while glucocorticoid and fludrocortisone replacement and adrenal crisis precautions continue.${r(1,2)}</p>
<div class="glance">
<div><h4>After</h4><p>Bilateral adrenalectomy.</p></div>
<div><h4>Skin</h4><p>Hyperpigmentation.</p></div>
<div><h4>ACTH</h4><p>&gt; 500, rising.</p></div>
<div><h4>MRI</h4><p>Growing tumour.</p></div>
<div><h4>Treat</h4><p>Surgery, radiotherapy.</p></div>
<div><h4>Always</h4><p>Steroid replacement.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients after bilateral adrenalectomy (usually done abroad) need a written steroid emergency card, stock of ${dr("hydrocortisone_iv")} and ${dr("prednisolone")}, and yearly ACTH/MRI arranged via JDWNRH endocrinology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reported in roughly a quarter of patients after bilateral adrenalectomy for Cushing disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of cortisol negative feedback allows a residual corticotroph adenoma to grow and secrete ACTH and POMC-derived melanocyte-stimulating peptides.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic thresholds and role of prophylactic pituitary radiotherapy are debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Progressive hyperpigmentation (skin creases, scars, gums, nails).</li><li>Headache, visual field defects, ophthalmoplegia.</li><li>Pituitary apoplexy; hypopituitarism.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Under-replacement of glucocorticoid", "Raised ACTH, stable MRI, symptoms of insufficiency"],["Recurrent Cushing from adrenal rest", "High cortisol despite adrenalectomy"],["Addison disease", "No adrenalectomy history"],["Other pituitary macroadenoma", "Normal ACTH"],["Drug pigmentation", "Drug history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma ACTH (before morning steroid dose), trend over time.</li><li>Pituitary MRI; visual fields; other pituitary hormones.</li></ul>
` },

{ id: "staging", title: "Nelson tool", html: `
<p>Enter ACTH values: the tool suggests interpretation and surveillance.</p>
<div class="calc" data-calc="nelscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Transsphenoidal surgery for visible tumour.${r(1,2)}</li><li>Fractionated radiotherapy or stereotactic radiosurgery for residual/progressive tumour.</li><li>Medical: pasireotide, cabergoline; temozolomide for aggressive tumours.</li><li>Lifelong glucocorticoid and fludrocortisone; sick-day rules.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Ensure adequate hydrocortisone; stress dosing during illness or surgery.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young patients and children: higher risk — closer surveillance.</li><li>Pregnancy: tumour growth possible — monitor fields.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Darkening skin years after adrenalectomy", "ACTH and MRI"],["Sudden headache and visual loss", "Pituitary apoplexy — urgent imaging, steroids"],["Rising ACTH, no visible tumour", "Continue MRI surveillance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Visual loss, cranial nerve palsies, apoplexy, hypopituitarism, invasive tumour.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ACTH and MRI at 3–6 months, yearly for ~3 years, then every 2–4 years lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("After bilateral adrenalectomy", [F.s("ACTH + MRI surveillance"), F.a, F.d("ACTH rising > 500 or tumour growth?"), F.b([["Yes", F.e("Surgery/radiotherapy")], ["No", F.e("Continue surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping surveillance after 5 years", "Late cases missed", "Lifelong follow-up"],["ACTH after steroid dose", "Misleading", "Measure before dose"],["Forgetting adrenal crisis risk", "Death", "Emergency card, education"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic skin sign?", "Hyperpigmentation.")}
${qa("Intern/MO", "Operation preceding it?", "Bilateral adrenalectomy for Cushing disease.")}
${qa("Specialist", "When is risk highest?", "First five years, but lifelong.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nelson's syndrome: narrative review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10272858/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Corticotroph tumour progression after bilateral adrenalectomy: consensus (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8060870" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, triad, timing, criteria, treatments", "<span class='warn'>Search summary</span>", "Reviews/consensus"],["Risk factors, surveillance intervals, medical agents", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nelscalc"]], "qc")}
` }
]
});
