/* Rathke cleft cyst — NEW (batch N-423, 22 Dec 2026). Related: pituitary-disorders, hypopituitarism, hyperprolactinaemia, craniopharyngioma, visual-field-defects, pituitary-apoplexy, diabetes-insipidus, headache-adult, pineal-cyst, adrenal-incidentaloma. Sources (search summaries): PMC8571240, PMC3347493 (symptoms, autopsy 4–33%, natural history, treat if symptomatic/progressive); PMC9634343, PMC9794344, PMC2982869 (headache 24/25, visual recovery, 63%/65%); Frontiers Endocrinol 2025 (fendo.2025.1630695 — recurrence 16–33%, 5-year observation); Marcus et al. UCL 2020 (Acta Neurochir s00701-020-04237-5 — long-term follow-up); PMC9688520 (15% reoperation); Diagnostics 2025 15:886. Embryology, size, demographics, MRI features including waxy nodule, endocrine patterns, differential, incidental surveillance schedule, drainage vs radical removal, hormone replacement recalled, marked. Calculator: rccalc. */
registerPage({
id: "rathke-cleft-cyst",
title: "Rathke cleft cyst",
subtitle: "Reviews and series (via search summary): symptomatic RCC — headache, visual impairment (optic chiasm compression), pituitary dysfunction; AVP deficiency (diabetes insipidus) less common; incidental at autopsy 4–33%; natural history variable — many stable, some resolve; treatment reserved for symptoms and radiological progression; transsphenoidal surgery gold standard; headache improved in 24/25, visual field defects recovered in 4 (one series); another — headache resolution 63%, visual symptoms 65%; recurrence 16–33% despite adequate surgery, 15% reoperation in another series; post-operative observation usually ≥ 5 years — long-term follow-up needed (UCL). Recalled: remnant of Rathke pouch between anterior and posterior pituitary, sella/suprasellar, usually < 10 mm; women 30–50; MRI — non-enhancing cyst (thin rim), variable T1 signal (mucoid content bright), intracystic waxy nodule (T2 dark) characteristic, no calcification (vs craniopharyngioma); hyperprolactinaemia (stalk effect), hypogonadism, GH deficiency, hypocortisolism; rare apoplexy, hypophysitis/inflammation; differential — craniopharyngioma (calcification, solid enhancing), cystic pituitary adenoma (fluid level, enhancement), arachnoid cyst, epidermoid; management — incidental asymptomatic: pituitary hormone screen, MRI at 6–12 months then less often; surgery — drainage and partial wall biopsy (radical removal raises endocrine risk); post-op endocrine and visual follow-up; hormone replacement.",
age: "Adults (and children)", specs: ["endo","nsurg","neuro"],
keywords: ["rathke cleft cyst","rathke's cleft cyst","pituitary cyst","sellar cyst","incidental pituitary cyst","cyst in pituitary gland headache","suprasellar cyst visual field","pars intermedia cyst"],
related: ["pituitary-disorders","hypopituitarism","hyperprolactinaemia","craniopharyngioma","visual-field-defects","pituitary-apoplexy","diabetes-insipidus","headache-adult","pineal-cyst","adrenal-incidentaloma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A non-enhancing cyst between the front and back of the pituitary on MRI — often found by chance — is usually a Rathke cleft cyst; check pituitary hormones (prolactin, cortisol, thyroid, gonadal, sodium/urine for diabetes insipidus) and visual fields, observe small asymptomatic cysts with repeat MRI at 6–12 months, and refer for transsphenoidal drainage if there is visual loss, progressive hypopituitarism, severe attributable headache or growth — warning that cysts recur in about 1 in 5 and need years of follow-up.${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>4–33% autopsy.</p></div>
<div><h4>MRI</h4><p>Non-enhancing.</p></div>
<div><h4>Check</h4><p>Hormones, fields.</p></div>
<div><h4>Incidental</h4><p>Observe.</p></div>
<div><h4>Surgery</h4><p>Transsphenoidal.</p></div>
<div><h4>Recurs</h4><p>16–33%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an incidental pituitary cyst needs prolactin, morning cortisol, TFTs and visual field assessment at JDWNRH; symptomatic cysts need neurosurgery (transsphenoidal surgery may require referral); provide ${dr("hydrocortisone_iv")}/oral steroid cover if cortisol is low ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common incidental sellar lesion; women 30–50 more often symptomatic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Remnant of Rathke's pouch lined by epithelium accumulates mucoid fluid; growth compresses pituitary, stalk and chiasm; leakage can cause inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance schedule; extent of cyst wall removal.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Headache (frontal/retro-orbital).</li><li>Bitemporal field loss.</li><li>Hypopituitarism, hyperprolactinaemia, diabetes insipidus.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Craniopharyngioma", "Calcification, solid enhancing parts"],["Cystic pituitary adenoma", "Enhancing wall, fluid level"],["Arachnoid cyst", "CSF signal throughout"],["Epidermoid", "Restricted diffusion"],["Hypophysitis", "Thick enhancing stalk, pregnancy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pituitary MRI with contrast.</li><li>Prolactin, cortisol, TSH/FT4, LH/FSH, sex steroids, IGF-1, sodium/osmolality.</li><li>Formal visual fields.</li></ul>
` },

{ id: "staging", title: "Rathke cyst tool", html: `
<p>Enter cyst size: the tool suggests management.</p>
<div class="calc" data-calc="rccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic: observe — MRI 6–12 months, then less often if stable.${r(1,2)}</li><li>Symptomatic/progressive: transsphenoidal drainage + wall biopsy.</li><li>Hormone replacement (steroid first, then thyroxine).</li><li>Post-op: MRI and endocrine follow-up ≥ 5 years.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Glucocorticoid replacement before ${dr("thyroxine")}; ${dr("desmopressin")} for DI.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: cysts may enlarge — monitor fields.</li><li>Children: growth and puberty assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache with small cyst", "Treat headache; surgery rarely helps if cyst small"],["Sudden headache, vision loss", "Urgent MRI — apoplexy"],["Recurrence", "Repeat drainage if symptomatic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypopituitarism, visual loss, DI, recurrence, surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI and hormones; lifelong if treated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sellar cyst on MRI", [F.s("Hormones, visual fields"), F.a, F.d("Visual loss, progressive hypopituitarism or growth?"), F.b([["Yes", F.e("Transsphenoidal surgery")], ["No", F.e("Observe: MRI 6–12 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No hormone screen", "Missed adrenal insufficiency", "Full pituitary panel"],["Thyroxine before steroids", "Adrenal crisis", "Steroid first"],["Discharging after surgery", "Missed recurrence", "Long-term MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Embryological origin?", "Rathke's pouch.")}
${qa("Intern/MO", "Key MRI difference from craniopharyngioma?", "No calcification or solid enhancement.")}
${qa("Specialist", "Recurrence after surgery?", "About 16–33%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rathke cleft cyst review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8571240" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Rathke's cleft cysts following transsphenoidal surgery: long-term outcomes (via search summary). <a href="https://link.springer.com/10.1007/s00701-020-04237-5" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Symptoms, prevalence, surgery outcomes, recurrence", "<span class='warn'>Search summary</span>", "Reviews/series"],["MRI features, endocrine work-up, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rccalc"]], "qc")}
` }
]
});
