/* Pituitary disorders: hypopituitarism (incl. Sheehan) and prolactinoma — adults. NEW page (batch N-14, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Generalized hypopituitarism (Carmichael, Jun 2025, updated Dec 2025: primary (pituitary) vs
   secondary (hypothalamic); insidious, sometimes sudden; GH lost first, then gonadotropins, then TSH and ACTH; AVP deficiency with stalk/
   hypothalamic lesions; LH/FSH loss → delayed puberty, amenorrhoea, infertility, ED, low libido; TSH loss → hypothyroidism; ACTH loss → adrenal
   insufficiency; MRI/CT; TSH, prolactin, LH, FSH, free T4, testosterone/oestradiol, cortisol with provocative testing; replacement of target
   hormones; pituitary apoplexy → urgent surgery if visual loss, ophthalmoplegia or falling consciousness, high-dose glucocorticoids; post-surgery/
   radiotherapy testing at 3, 6 months then yearly for 10–15 years) and Prolactinoma (Jun 2025: galactorrhoea; prolactin typically >5× normal;
   non-functioning masses rarely >3–4×; TSH/T4 to exclude hypothyroidism; MRI with contrast; visual fields in macroadenoma; asymptomatic micro with
   prolactin <100 µg/L may be observed with quarterly prolactin and yearly imaging for 2 years; treat for pregnancy wish, amenorrhoea, hirsutism, low
   libido, galactorrhoea, hypogonadism, ED, infertility; cabergoline preferred over bromocriptine; stop at positive pregnancy test; surgery an option).
   NEML 2025: thyroxine, prednisolone, hydrocortisone injection, desmopressin; no cabergoline or bromocriptine found. Sheehan syndrome, drug-induced
   hyperprolactinaemia and 'steroid before thyroxine' are standard — marked. Covers remaining-list item 'Pituitary disorders: prolactinoma,
   hypopituitarism'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pituitary-disorders",
title: "Pituitary Disorders: Hypopituitarism & Prolactinoma",
subtitle: "Amenorrhoea with milky nipple discharge, failure to lactate after a big postpartum bleed, or tiredness with low sodium and low thyroid hormone without a high TSH: check prolactin and the pituitary axes, give steroid before thyroxine, and image the pituitary",
age: "Adult", specs: ["endo", "obg", "neuro"],
keywords: ["hypopituitarism", "panhypopituitarism", "Sheehan syndrome", "postpartum pituitary necrosis", "prolactinoma", "hyperprolactinaemia", "galactorrhoea", "amenorrhoea", "pituitary adenoma", "pituitary apoplexy", "bitemporal hemianopia", "cabergoline", "bromocriptine", "central hypothyroidism", "diabetes insipidus"],
related: ["adrenal-insufficiency", "cushing-syndrome", "thyroid-adult", "pph-preg", "infertility-adult", "aub-adult", "brain-tumour-adult", "sodium-adult", "psychosis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The pituitary can be <b>underactive</b> (hypopituitarism — often after a pituitary tumour or severe postpartum haemorrhage) or <b>overactive</b>, most often secreting prolactin ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Hypopituitarism</h4><p>Fatigue, cold intolerance, amenorrhoea/loss of libido, low sodium, hypoglycaemia; low free T4 with <b>low/normal TSH</b> ${r(1)}.</p></div>
<div><h4>Prolactinoma</h4><p>Galactorrhoea, amenorrhoea, infertility, low libido/ED; prolactin usually &gt;5× normal ${r(2)}.</p></div>
<div><h4>Rule</h4><p>Replace <b>cortisol before thyroxine</b> — thyroxine first can precipitate adrenal crisis ${LB.exp("STANDARD")} ${P("adrenal-insufficiency", "Adrenal insufficiency")}.</p></div>
<div><h4>Emergency</h4><p>Pituitary apoplexy: sudden headache, visual loss, eye-movement palsy, drowsiness → hydrocortisone and urgent neurosurgery ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sheehan syndrome after severe postpartum haemorrhage remains important where PPH occurs ${LB.exp("STANDARD")} ${P("pph-preg", "PPH")}. Thyroxine, prednisolone, hydrocortisone injection and desmopressin are on the NEML; cabergoline and bromocriptine were not found ${LB.loc()}. Many antipsychotics and metoclopramide/domperidone raise prolactin ${LB.exp("STANDARD")}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [
["Pituitary tumours", "Non-functioning adenoma, prolactinoma, craniopharyngioma " + r(1) + " " + r(2)],
["Vascular", "Sheehan syndrome (postpartum necrosis), pituitary apoplexy " + r(1) + " " + LB.exp("SHEEHAN STANDARD")],
["Treatment", "Pituitary surgery, cranial radiotherapy (loss over years) " + r(1)],
["Other", "Head injury, infection (TB meningitis), infiltration, hypothalamic lesions " + LB.exp("STANDARD")],
["Raised prolactin (non-tumour)", "Pregnancy, breastfeeding, hypothyroidism, antipsychotics, metoclopramide, kidney failure " + r(2) + " " + LB.exp("DRUG LIST STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Hypopituitarism", [F.s("Damage to pituitary or hypothalamus"), F.a, F.s("Usual order of loss: GH → LH/FSH → TSH → ACTH"), F.a, F.e("Hypogonadism, hypothyroidism, adrenal insufficiency; DI if stalk/hypothalamus")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck 2025", "Local reality", "This guide"], [
["Prolactinoma drug", "Cabergoline preferred", "Not on NEML", "Refer; private/referral supply " + r(2) + " " + LB.loc()],
["Imaging", "MRI with contrast", "MRI at JDWNRH", "CT if MRI unavailable " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gonadotropin loss: amenorrhoea, infertility, low libido, ED, loss of body hair, delayed puberty ${r(1)}.</li>
<li>TSH loss: tiredness, cold intolerance, puffy face, slow pulse ${r(1)}.</li>
<li>ACTH loss: weakness, low BP, hyponatraemia, hypoglycaemia — no hyperpigmentation ${r(1)} ${LB.exp("STANDARD")}.</li>
<li>Prolactinoma: galactorrhoea, menstrual disturbance; large tumours — headache, bitemporal visual field loss ${r(2)}.</li>
<li>Sheehan: failure to lactate and periods not returning after a severe PPH ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 32-year-old woman from Zhemgang had a massive PPH with her third baby 18 months ago; she could not breastfeed, has had no periods since, is always tired and cold. Na 128, free T4 low, TSH normal. <b>Probable Sheehan syndrome</b>: morning cortisol, start steroid replacement first, then thyroxine; refer to endocrinology ${r(1)} ${LB.exp("STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Primary hypothyroidism", "High TSH " + P("thyroid-adult", "Thyroid")],
["Primary adrenal insufficiency", "Hyperpigmentation, high potassium " + P("adrenal-insufficiency", "Adrenal insufficiency")],
["Anorexia nervosa, chronic liver disease", "Weight loss, liver signs " + r(1)],
["PCOS (amenorrhoea)", "Normal prolactin, androgen excess " + P("pcos-adult", "PCOS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Morning cortisol (± stimulation test), free T4 and TSH, LH/FSH with oestradiol or testosterone, prolactin, sodium, glucose ${r(1)}.</li>
<li>Prolactin: &gt;5× normal suggests prolactinoma; non-functioning masses rarely &gt;3–4×; exclude pregnancy, hypothyroidism and drugs ${r(2)}.</li>
<li>Pituitary MRI with contrast (CT if MRI unavailable); formal visual fields for macroadenomas ${r(1)} ${r(2)}.</li>
<li>Urine/serum osmolality if polyuria (diabetes insipidus) ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Pituitary helper", html: `<div class="calc" data-calc="pitcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Hypopituitarism ${r(1)}</h3>
<ul>
<li>Glucocorticoid first (${dr("prednisolone")} 3–5 mg/day or hydrocortisone), with sick-day rules ${P("adrenal-insufficiency", "Adrenal insufficiency")}.</li>
<li>Then ${dr("thyroxine")} — titrate to free T4 (TSH is not useful in central hypothyroidism) ${LB.exp("FT4 TARGET STANDARD")}.</li>
<li>Sex hormones (oestrogen/progestogen or testosterone) unless contraindicated; fertility treatment via specialist ${r(1)}.</li>
<li>${dr("desmopressin")} for diabetes insipidus ${LB.exp("STANDARD")}.</li>
<li>Treat the cause (tumour surgery/radiotherapy); re-test axes at 3 and 6 months and yearly after treatment ${r(1)}.</li>
</ul>
<h3>Prolactinoma ${r(2)}</h3>
<ul>
<li>Dopamine agonist: cabergoline (preferred) or bromocriptine; stop when pregnancy is confirmed.</li>
<li>Asymptomatic microadenoma with prolactin &lt;100 µg/L may be observed (prolactin every 3 months, imaging yearly for 2 years).</li>
<li>Surgery in selected patients or if drugs fail/are not tolerated.</li>
</ul>
<h3>Pituitary apoplexy ${r(1)}</h3>
<ul><li>${dr("hydrocortisone_iv", "Hydrocortisone")} IV, urgent neurosurgery if visual loss, ophthalmoplegia or falling consciousness.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("prednisolone"), "Glucocorticoid replacement " + LB.exp("STANDARD"), "5 mg"],
[dr("hydrocortisone_iv", "Hydrocortisone injection"), "Crisis, apoplexy " + r(1), "Listed"],
[dr("thyroxine"), "Central hypothyroidism (after steroid) " + r(1), "25/50/100 µg"],
[dr("desmopressin"), "Diabetes insipidus " + LB.exp("STANDARD"), "Listed"],
["Cabergoline / bromocriptine", "Prolactinoma " + r(2), "Not found on NEML"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy with prolactinoma:</b> stop dopamine agonist at positive test; monitor for headache/visual change in macroadenomas ${r(2)} ${LB.exp("MONITORING STANDARD")}.</li><li><b>Children:</b> growth failure, delayed puberty — paediatric endocrinology ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Low T4, normal TSH, tired woman after PPH", "Check cortisol; steroid before thyroxine " + LB.exp("STANDARD")],
["Galactorrhoea on risperidone", "Drug-induced likely; discuss antipsychotic change with psychiatry " + P("psychosis-adult", "Psychosis")],
["Sudden severe headache + visual loss in known adenoma", "Pituitary apoplexy — hydrocortisone, neurosurgery " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Adrenal crisis, myxoedema, infertility, osteoporosis (hypogonadism), visual loss from tumour growth ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lifelong hormone review; sick-day education ${LB.exp("STANDARD")}.</li><li>Prolactin every 3 months initially, imaging yearly ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected pituitary disease", [F.s("Cortisol, fT4 + TSH, LH/FSH + sex steroid, prolactin, Na"), F.a, F.d("Deficiencies or high prolactin?"), F.a, F.b([["Deficiencies", F.e("Steroid first → thyroxine → sex hormones; MRI")], ["Prolactin high", F.s("Exclude pregnancy, drugs, hypothyroidism → MRI → dopamine agonist")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Thyroxine before steroid", "Adrenal crisis", "Cortisol first"],
["Using TSH to monitor central hypothyroidism", "Under-treatment", "Follow free T4"],
["Labelling any high prolactin as prolactinoma", "Misses drugs, pregnancy, hypothyroidism", "Check them first " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Usual order of pituitary hormone loss?", "GH, then LH/FSH, then TSH and ACTH.")}
${qa("Intern/MO", "Which hormone must be replaced before thyroxine?", "Cortisol (glucocorticoid).")}
${qa("Registrar", "Prolactin level suggesting prolactinoma?", "Typically more than 5 times normal.")}
${qa("Specialist", "Preferred dopamine agonist?", "Cabergoline (better tolerated and more potent than bromocriptine).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Generalized hypopituitarism (Carmichael JD, Jun 2025, updated Dec 2025).</li>
<li id="ref-2">Merck Manual Professional Edition. Prolactinoma (Carmichael JD, Jun 2025).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck hypopituitarism + prolactinoma", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Sheehan, drug causes, steroid-first rule", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
