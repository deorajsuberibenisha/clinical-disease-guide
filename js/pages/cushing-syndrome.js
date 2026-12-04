/* Cushing syndrome, including steroid-induced — adults (child note). NEW page (batch N-14, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Cushing syndrome (Grossman, Jan 2026: ACTH-dependent (pituitary Cushing disease, ectopic ACTH
   e.g. small-cell lung, exogenous ACTH) vs ACTH-independent (therapeutic glucocorticoids, adrenal adenoma/carcinoma); moon face, plethora,
   truncal obesity, supraclavicular/dorsal fat pads, striae, thin limbs, proximal weakness, thin skin, bruising, poor healing, hypertension, renal
   stones, osteoporosis, glucose intolerance, infections, mental disturbance, growth arrest in children, menstrual irregularity, virilism with
   adrenal tumours; tests: 24-h urinary free cortisol (>120 µg/24 h in almost all; 100–150 overlaps obesity, depression, PCOS; >4× ULN almost
   certain; 2–3 normal collections usually exclude), 1 mg overnight dexamethasone suppression (cortisol <1.8 µg/dL / 50 nmol/L excludes),
   low-dose 2-day test, midnight serum/salivary cortisol, ACTH; treatment: protein, potassium/spironolactone, treat glucose and BP, prophylactic
   LMWH; metyrapone 250 mg–1 g tds or ketoconazole 200–400 mg 2–3×/day (max 400 mg tds), osilodrostat, mifepristone, etomidate for fulminant
   disease; surgery/radiotherapy for tumours). NEML 2025: prednisolone, dexamethasone, spironolactone, enoxaparin/heparin; no metyrapone, no oral
   ketoconazole found. Steroid taper principles and adulterated 'herbal' steroid products are standard/local — marked. Covers remaining-list item
   'Cushing syndrome, including steroid-induced'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cushing-syndrome",
title: "Cushing Syndrome (incl. steroid-induced)",
subtitle: "Moon face, central obesity, purple stretch marks, thin skin, weak thighs, high BP and sugar: first ask about steroid tablets, injections, creams and 'herbal' remedies; if none, screen with overnight dexamethasone or 24-hour urine cortisol",
age: "Adult (child note)", specs: ["endo", "medicine"],
keywords: ["Cushing syndrome", "Cushing disease", "steroid-induced Cushing", "iatrogenic Cushing", "moon face", "buffalo hump", "purple striae", "hypercortisolism", "dexamethasone suppression test", "urinary free cortisol", "adrenal adenoma", "ectopic ACTH", "steroid withdrawal", "herbal steroid adulteration"],
related: ["adrenal-insufficiency", "pituitary-disorders", "dm-adult", "htn-adult", "osteoporosis-adult", "obesity-adult", "pcos-adult", "depression-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Too much cortisol. The commonest cause by far is <b>steroid medicine</b> — tablets, injections, inhalers, creams or adulterated remedies. Endogenous Cushing (pituitary, adrenal, ectopic) is rare but serious ${r(1)} ${LB.exp("HERBAL ADULTERATION — STANDARD")}.</p>
<div class="glance">
<div><h4>Spot it</h4><p>Moon face, plethora, buffalo hump, wide purple striae, thin limbs, proximal weakness, bruising, poor healing ${r(1)}.</p></div>
<div><h4>Complications</h4><p>Hypertension, diabetes, osteoporosis, infections, stones, depression, clots ${r(1)}.</p></div>
<div><h4>Screen (no steroid use)</h4><p>1 mg overnight dexamethasone test (8–9 am cortisol &lt;50 nmol/L excludes) or 24-h urine free cortisol ×2–3 ${r(1)}.</p></div>
<div><h4>Steroid-induced</h4><p>Reduce to the lowest dose and taper — <b>never stop suddenly</b> (adrenal crisis) ${P("adrenal-insufficiency", "Adrenal insufficiency")} ${LB.exp("STANDARD")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask specifically about repeated "pain injections", long courses of prednisolone or dexamethasone, strong steroid creams (skin lightening, eczema) and unlabelled remedies ${LB.loc()}. Cortisol tests and imaging are at JDWNRH; metyrapone is not on the NEML ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Causes"], [
["Exogenous (commonest)", "Glucocorticoid tablets, injections, inhaled/topical high doses " + r(1)],
["ACTH-dependent", "Pituitary adenoma (Cushing disease); ectopic ACTH (small-cell lung, neuroendocrine tumours) " + r(1) + " " + P("pituitary-disorders", "Pituitary")],
["ACTH-independent", "Adrenal adenoma or carcinoma; rare nodular hyperplasia " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Cushing", [F.s("Chronic excess cortisol"), F.a, F.s("Protein breakdown, fat redistribution, insulin resistance, sodium retention, immune suppression"), F.a, F.e("Thin skin, weakness, diabetes, hypertension, osteoporosis, infections")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck 2026", "Local reality", "This guide"], [
["Medical blockade", "Metyrapone, ketoconazole, osilodrostat", "Not on NEML", "Refer; control BP, sugar, potassium meanwhile " + r(1) + " " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Most discriminating: easy bruising, facial plethora, proximal muscle weakness, wide (&gt;1 cm) purple striae ${r(1)} ${LB.exp("DISCRIMINATING SIGNS — STANDARD")}.</li>
<li>Moon face, buffalo hump, central obesity, thin arms and legs ${r(1)}.</li>
<li>Hypertension, diabetes, osteoporosis/fractures, kidney stones, infections, depression/psychosis ${r(1)}.</li>
<li>Women: menstrual irregularity; virilism with adrenal tumours. Children: weight gain with <b>growth arrest</b> ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 52-year-old man from Wangdue has gained weight in his face and belly, bruises easily and struggles to climb stairs; BP 170/100, new diabetes. He has had monthly "pain injections" at a private clinic for knee pain for a year. <b>Likely steroid-induced Cushing</b>: stop further injections, do not stop abruptly if on oral steroids; assess adrenal function; treat BP, sugar, bones ${r(1)} ${LB.exp("STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Simple obesity / metabolic syndrome", "No purple striae, bruising or weakness " + P("obesity-adult", "Obesity")],
["PCOS", "Hirsutism, irregular periods, normal cortisol tests " + P("pcos-adult", "PCOS")],
["Alcohol, severe depression (pseudo-Cushing)", "Mildly raised cortisol " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Exclude exogenous steroids first ${r(1)}.</li>
<li>1 mg overnight dexamethasone suppression test (11 pm–midnight; cortisol at 8–9 am &lt;50 nmol/L / 1.8 µg/dL excludes) ${r(1)}.</li>
<li>24-h urinary free cortisol (2–3 collections); late-night salivary/serum cortisol ${r(1)}.</li>
<li>If confirmed: ACTH (low = adrenal; normal/high = pituitary or ectopic), then pituitary MRI or adrenal/chest CT ${r(1)}.</li>
<li>Glucose, potassium, BP, bone density ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Cushing helper", html: `<div class="calc" data-calc="cushingcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Steroid-induced ${LB.exp("STANDARD")}</h3>
<ul>
<li>Use the lowest effective dose; steroid-sparing treatment for the underlying disease.</li>
<li>Taper gradually after more than a few weeks of treatment; sick-day cover; consider adrenal testing before stopping ${P("adrenal-insufficiency", "Adrenal insufficiency")}.</li>
<li>Bone protection, BP and glucose control.</li>
</ul>
<h3>Endogenous ${r(1)}</h3>
<ul>
<li>Surgery (transsphenoidal pituitary surgery, adrenalectomy, resection of ectopic tumour) or radiotherapy.</li>
<li>Meanwhile: high protein, potassium replacement or ${dr("spironolactone")}, treat hypertension and diabetes, prophylactic LMWH (${dr("enoxaparin")}).</li>
<li>Medical blockade (specialist): metyrapone or ketoconazole; etomidate infusion for fulminant disease.</li>
<li>After surgery, temporary adrenal insufficiency is expected — replacement and taper ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("spironolactone"), "Hypokalaemia " + r(1), "Listed"],
[dr("enoxaparin"), "VTE prophylaxis " + r(1), "Listed"],
["Metyrapone / ketoconazole", "Cortisol blockade (specialist) " + r(1), "Not listed"],
[dr("prednisolone"), "Taper/replacement after steroid excess " + LB.exp("STANDARD"), "5 mg"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Children:</b> weight gain with slowing height is Cushing until proven otherwise; topical/inhaled steroids can cause it ${r(1)} ${LB.exp("STANDARD")}.</li><li><b>Pregnancy:</b> testing is difficult — specialist ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient wants to stop prednisolone immediately", "Explain crisis risk; taper " + LB.exp("STANDARD")],
["Unlabelled 'herbal' tablets giving rapid relief", "Possible hidden steroid — stop gradually, check adrenal function " + LB.exp("STANDARD")],
["Severe hypokalaemia, rapid onset, weight loss, smoker", "Ectopic ACTH (lung cancer) " + r(1) + " " + P("lung-cancer-adult", "Lung cancer")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Cardiovascular disease, diabetes, fractures, infections, VTE, psychiatric illness; adrenal crisis on abrupt steroid withdrawal ${r(1)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>BP, glucose, bone health; recurrence surveillance after surgery ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Cushingoid features", [F.d("Steroid exposure (any route)?"), F.a, F.b([["Yes", F.e("Lowest dose, taper, never stop suddenly")], ["No", F.s("1 mg overnight DST or 24-h UFC")]]), F.a, F.s("Abnormal → ACTH → pituitary MRI / adrenal CT; specialist")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Testing cortisol in someone on steroids", "Uninterpretable", "Take a full steroid history " + r(1)],
["Stopping long-term steroids abruptly", "Adrenal crisis", "Taper"],
["Missing growth arrest in an obese child", "Missed Cushing", "Plot height velocity"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of Cushing syndrome?", "Exogenous glucocorticoid treatment.")}
${qa("Intern/MO", "Cut-off for the 1 mg overnight dexamethasone test?", "Morning cortisol <50 nmol/L (1.8 µg/dL) excludes Cushing syndrome.")}
${qa("Registrar", "Low ACTH in confirmed Cushing suggests?", "An adrenal (ACTH-independent) cause.")}
${qa("Specialist", "Emergency medical treatment of fulminant hypercortisolism?", "IV etomidate infusion in an ICU setting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Cushing syndrome (Grossman AB, Jan 2026).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck Cushing syndrome", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Steroid taper, discriminating signs, herbal adulteration", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
