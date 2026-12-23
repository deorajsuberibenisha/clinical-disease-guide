/* Hypopituitarism (adult) — NEW (batch N-184, 22 Dec 2026). Related: pituitary-disorders, adrenal-insufficiency, diabetes-insipidus, hyperprolactinaemia, acromegaly, pph-preg, thyroid-function-tests, immune-checkpoint-inhibitor-toxicity, headinjury-adult, menopause-adult. Sources (search summaries): Fleseriu M, et al. Hormonal replacement in hypopituitarism in adults: Endocrine Society CPG 2016 (Endocrine Society pages; CPG resource; press release; core.ac.uk; Medicine Today 2023): central hypothyroidism — measure fT4 and TSH; levothyroxine to fT4 upper half of reference range; start if symptoms or falling fT4 when borderline; hydrocortisone once daily or divided, lowest tolerable dose; HPA testing ≥ 18–24 h after last hydrocortisone; emergency card/bracelet, hydrocortisone 50–100 mg injection in crisis; double/triple on sick days; stress-dose steroids before surgery; levothyroxine before non-emergency surgery. Hydrocortisone before levothyroxine, 9 am cortisol thresholds (&lt; 100 nmol/L deficient, &gt; 450 sufficient — assay dependent), synacthen after 6 weeks, Sheehan (failed lactation, amenorrhoea), apoplexy emergency, DI unmasked by steroids, GH replacement criteria, sex steroid HRT, TBI screening recalled, marked. Calculator: hypopitcheck. */
registerPage({
id: "hypopituitarism",
title: "Hypopituitarism (adult)",
subtitle: "Hypopituitarism is deficiency of one or more anterior pituitary hormones (ACTH, TSH, LH/FSH, GH, prolactin), sometimes with posterior (ADH) deficiency. Causes are pituitary adenomas and their surgery or radiotherapy, traumatic brain injury, subarachnoid haemorrhage, apoplexy, postpartum haemorrhage (Sheehan syndrome), hypophysitis (including checkpoint inhibitors) and infiltrative disease. ACTH deficiency is life-threatening. Replace hydrocortisone first, then levothyroxine (targeting free T4 in the upper half of normal, because TSH is unreliable), then sex steroids and GH. Teach sick-day rules and provide an emergency card.",
age: "Adults (any age)", specs: ["endo","medicine"],
keywords: ["hypopituitarism","panhypopituitarism","pituitary insufficiency","ACTH deficiency","secondary adrenal insufficiency","central hypothyroidism","hypogonadotropic hypogonadism","growth hormone deficiency","Sheehan syndrome","pituitary apoplexy","sick day rules","hydrocortisone replacement"],
related: ["pituitary-disorders","adrenal-insufficiency","diabetes-insipidus","hyperprolactinaemia","acromegaly","pph-preg","thyroid-function-tests","immune-checkpoint-inhibitor-toxicity","headinjury-adult","menopause-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Central hypothyroidism: use fT4, aim upper half of normal;${r(1)} hydrocortisone at lowest dose with sick-day rules and emergency card;${r(1)} replace cortisol before thyroxine.${r(2)}</p>
<div class="glance">
<div><h4>Danger</h4><p>ACTH deficiency.</p></div>
<div><h4>Test</h4><p>9 am cortisol, fT4.</p></div>
<div><h4>Order</h4><p>Steroid then T4.</p></div>
<div><h4>T4 target</h4><p>Upper-half fT4.</p></div>
<div><h4>Sick day</h4><p>Double/triple.</p></div>
<div><h4>Crisis</h4><p>HC 100 mg IV/IM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask about severe postpartum haemorrhage in women with fatigue, amenorrhoea or failure to lactate — Sheehan syndrome is still seen ${LB.loc()}. Ensure every patient on hydrocortisone has a steroid emergency card and spare injection supply at home/BHU ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~45/100,000; increased mortality mainly from adrenal crisis and cardiovascular disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of pituitary tissue (compression, infarction, inflammation) or hypothalamic input; GH and gonadotrophins usually lost first, ACTH and TSH later.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hydrocortisone dosing regimens and GH replacement thresholds vary.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>ACTH: fatigue, weight loss, hypotension, hyponatraemia, hypoglycaemia (no hyperpigmentation). TSH: hypothyroid features. Gonadotrophin: amenorrhoea, low libido, ED, infertility, osteoporosis. GH: reduced energy, adiposity. ADH: polyuria. Mass: headache, bitemporal hemianopia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary adrenal/thyroid/gonadal failure (high trophic hormones), depression, chronic fatigue, exogenous steroid suppression, opioid-induced hypogonadism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>9 am cortisol (± synacthen/ITT), fT4 + TSH, LH/FSH with testosterone/oestradiol, prolactin, IGF-1, sodium, osmolalities.${r(1)}</li><li>Pituitary MRI; visual fields.</li><li>Test cortisol ≥ 18–24 h after last hydrocortisone dose.${r(1)}</li></ul>
` },

{ id: "staging", title: "Hypopituitarism tool", html: `
<p>Enter values and tick features: the tool suggests replacement steps.</p>
<div class="calc" data-calc="hypopitcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ACTH deficiency: hydrocortisone 15–25 mg/day in divided doses (lowest effective); sick-day rules (double/triple), emergency injection, card/bracelet.${r(1)}</li><li>TSH deficiency: levothyroxine after cortisol replaced, titrated to fT4 upper half of range.${r(1)}</li><li>Gonadotrophin: oestrogen (+ progestogen) HRT or testosterone; fertility induction (specialist).</li><li>GH: consider in severe deficiency with impaired QoL (specialist).</li><li>DI: desmopressin (may appear after starting steroids).</li><li>Surgery: stress-dose steroids.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")}; hydrocortisone tablets (plain text); ${dr("thyroxine")}; ${dr("desmopressin")}; testosterone, GH (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: increase hydrocortisone in 3rd trimester; levothyroxine dose rises.</li><li>Checkpoint-inhibitor hypophysitis: ACTH deficiency usually permanent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden headache, visual loss, collapse in known adenoma", "Pituitary apoplexy — IV hydrocortisone, MRI, neurosurgery"],["Low fT4 with normal TSH", "Central hypothyroidism — check cortisol before thyroxine"],["Vomiting patient on hydrocortisone", "IM/IV hydrocortisone, hospital"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, hyponatraemia, osteoporosis, infertility, CV risk; over-replacement (Cushingoid, AF).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly review: symptoms, weight, BP, fT4, bone density; sick-day education repeatedly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected hypopituitarism", [F.s("9 am cortisol, fT4/TSH, gonadal axis, prolactin, IGF-1, MRI"), F.a, F.d("Cortisol deficient?"), F.b([["Yes", F.e("Hydrocortisone first + sick-day rules, then thyroxine")], ["No", F.e("Replace other axes as needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thyroxine before hydrocortisone", "Precipitates adrenal crisis", "Cortisol first"],["Titrating thyroxine to TSH", "Under-replacement", "Use fT4"],["No sick-day plan", "Fatal crisis", "Card, injection kit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sheehan syndrome cause?", "Pituitary infarction after postpartum haemorrhage.")}
${qa("Intern/MO", "Monitor central hypothyroidism with?", "Free T4 (not TSH).")}
${qa("Specialist", "Which hormone first?", "Hydrocortisone before levothyroxine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fleseriu M, et al. Hormonal replacement in hypopituitarism in adults: Endocrine Society guideline (via search summary). <a href="https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism" target="_blank" rel="noopener">Endocrine Society</a></li>
<li id="ref-2">Endocrine Society hypopituitarism CPG resource page (via search summary). <a href="https://support.endocrine.org/-/media/endocrine/files/cpg/hypopituitary-cpg-resource-page-13feb18.pdf" target="_blank" rel="noopener">Endocrine Society</a></li>
<li id="ref-3">Hayes A. Hypopituitarism review (Medicine Today 2023) (via search summary). <a href="https://endocrinology.medicinetoday.com.au/system/files/pdf/ET2023-11-014-HAYES.pdf" target="_blank" rel="noopener">Medicine Today</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["fT4 target, hydrocortisone, sick-day, surgery", "<span class='warn'>Search summary</span>", "Endocrine Society 2016"],["Order of replacement, Sheehan, cortisol cut-offs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypopitcheck"]], "qc")}
` }
]
});
