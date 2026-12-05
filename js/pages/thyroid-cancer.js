/* Thyroid nodule and thyroid cancer — adults. NEW page (batch N-29, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Thyroid cancers (Boucai, full review Jan 2026, updated Oct 2026: papillary ~84%
   (80–90%), follicular ~2–4%, medullary ~4%, anaplastic ~1% (20% of deaths); NIFTP benign; most present as asymptomatic nodules; FNA; DTC 5-y
   survival 98.4%; papillary F:M 3:1, age 30–60, BRAF V600E, nodes in 1/3; active surveillance <1.5 cm (15% grow 3 mm, 3.4% nodes at 10 y);
   hemithyroidectomy 1.5–4 cm; total for >4 cm or multifocal; ATA 2025 4-tier risk; RAI not for low risk; TSH-suppressive levothyroxine for
   intermediate/high risk; thyroglobulin + antibodies + US follow-up; 20–30% recurrence intermediate/high; survivorship after 5 y; follicular —
   older, iodine-deficient regions, haematogenous, lobectomy <4 cm, total + RAI if >4 foci vascular invasion; oncocytic; anaplastic rapid painful
   growth, lymphoma with Hashimoto, BRAF-targeted therapy; medullary — calcitonin, RET testing for all, MEN2A/2B, screen relatives).
   Merck Approach to the patient with a thyroid nodule (Jan 2026: palpable ~5%, US ~50% older adults; risk factors — neck irradiation in childhood,
   age >55, family history/MEN2, dysphagia, dysphonia, growth, higher TSH; men more aggressive; signs hard, fixed, nodes, hoarseness; TSH first — low
   → uptake scan, hot nodules rarely malignant; US features; TI-RADS — FNA if TR5 >1 cm or TR4 >1.5 cm, not <1 cm or purely cystic; Bethesda
   II/III–IV/V/VI; molecular testing or calcitonin for indeterminate). NICE NG12 §1.8.5 (consider suspected-cancer referral for unexplained thyroid
   lump). Bhutan STG: thyroid exam only (no cancer section). NEML 2025: thyroxine 25/50/100 mcg listed; radioactive iodine not found.
   Medullary treatment details and radiation-induced section not read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "thyroid-cancer",
title: "Thyroid Nodule and Thyroid Cancer",
subtitle: "Most nodules are benign: TSH first, then ultrasound; FNA by size and TI-RADS; papillary cancer is usually curable — avoid both missing and over-treating it",
age: "Adult", specs: ["endo", "ent", "surg", "onc"],
keywords: ["thyroid cancer", "thyroid nodule", "papillary thyroid carcinoma", "follicular thyroid carcinoma", "medullary thyroid carcinoma", "anaplastic thyroid cancer", "TI-RADS", "Bethesda", "FNAC thyroid", "fine needle aspiration", "thyroglobulin", "calcitonin", "RET mutation", "MEN 2", "radioactive iodine", "thyroidectomy", "hemithyroidectomy", "neck lump", "goitre"],
related: ["thyroid-adult", "thyroid-child", "hoarseness-laryngeal", "lymphnode-adult", "cancer-warning-adult", "calcium-adult", "lumps-lipoma-cyst", "pituitary-disorders"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Thyroid nodules are very common (felt in ~5% of middle-aged adults; on ultrasound in ~50% of older adults) and most are benign. Thyroid cancer usually presents as a painless nodule; papillary cancer (80–90%) has a 5-year survival of about 98% ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Work-up</h4><p>TSH → if low, uptake scan; if normal/high, ultrasound → FNA by TI-RADS and size ${r(2)}.</p></div>
<div><h4>Worry if</h4><p>Hard, fixed, growing nodule; hoarseness; nodes; childhood neck irradiation; age &gt;55; MEN2/family history ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Surgery sized to the tumour; RAI and TSH suppression only for intermediate/high risk ${r(1)}.</p></div>
<div><h4>Emergency</h4><p>Rapid painful neck mass in an older person → anaplastic cancer or lymphoma — same-week specialist ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG covers thyroid examination but has no thyroid-cancer section; thyroxine 25/50/100 mcg is on the NEML 2025, radioactive iodine is not ${r(4)}. Bhutan had historic iodine-deficiency goitre — follicular cancer is commoner in iodine-deficient regions ${r(1)} ${LB.loc()}. Ultrasound-guided FNA and thyroid surgery are at referral hospitals; RAI may need referral abroad ${LB.exp("LOCAL SERVICE AVAILABILITY")}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Share", "Key points " + r(1)], [
["Papillary", "80–90%", "Women 3:1, age 30–60; lymph node spread in a third; BRAF V600E; excellent prognosis if &lt;55 y and confined"],
["Follicular", "~2–4%", "Older, iodine-deficient regions; blood-borne spread to lung/bone; RAS"],
["Oncocytic (Hürthle)", "Small", "Less RAI-responsive when widely invasive"],
["Medullary", "~4%", "C cells, calcitonin; 25% familial (RET, MEN 2A/2B); test RET in all"],
["Anaplastic", "~1%", "Older; rapid painful growth; 20% of thyroid-cancer deaths"],
["NIFTP", "—", "Now classed as benign"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Thyroid cancer origin", [F.s("Follicular cells → papillary, follicular, oncocytic, poorly differentiated, anaplastic"), F.a, F.s("Differentiated cancers keep thyroglobulin secretion and iodine uptake"), F.a, F.s("→ thyroglobulin as tumour marker; RAI can treat them; TSH drives growth"), F.a, F.e("C cells → medullary: calcitonin marker, no RAI uptake")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Small papillary cancer &lt;1.5 cm", "Active ultrasound surveillance is an alternative to surgery for selected patients " + r(1)],
["Radioactive iodine after surgery", "Not for low-risk disease (no reduction in recurrence) " + r(1)],
["Referral of a thyroid lump", "NICE: consider suspected-cancer referral for any unexplained thyroid lump " + r(3) + "; Merck: risk-stratify with TSH, US, TI-RADS " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Painless nodule found by patient, doctor or incidentally on imaging ${r(1)} ${r(2)}.</li>
<li>Compressive symptoms (dysphagia, breathlessness, hoarseness) raise cancer risk ${r(2)} ${P("hoarseness-laryngeal", "Hoarseness")}.</li>
<li>Pain suggests thyroiditis or bleed into a cyst; hyperthyroid symptoms suggest a hot adenoma ${r(2)}.</li>
<li>Medullary: diarrhoea/flushing from hormones; family history of MEN2 (phaeochromocytoma, hyperparathyroidism) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 38-year-old woman has a 2-cm painless right thyroid nodule; TSH normal. Ultrasound: solid, hypoechoic, taller-than-wide with microcalcifications (TI-RADS 5). FNA: Bethesda VI papillary carcinoma. → Hemithyroidectomy is usually curative for 1.5–4 cm low-risk tumours; no RAI if low risk ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Colloid / multinodular goitre", "Multiple nodules, benign FNA " + r(2) + " " + P("thyroid-adult", "Thyroid disease")],
["Thyroid cyst", "Purely cystic on US — FNA not needed " + r(2)],
["Toxic (hot) adenoma", "Low TSH, hot on scan " + r(2)],
["Thyroiditis", "Painful, tender, recent viral illness " + r(2)],
["Thyroid lymphoma", "Rapid growth in Hashimoto thyroiditis " + r(1)],
["Thyroglossal cyst, nodes, other neck lumps", "Midline, moves with tongue; lateral nodes " + P("lumps-lipoma-cyst", "Lumps") + " " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li><b>TSH</b> first. Low → radioiodine uptake scan (hot nodules rarely malignant) ${r(2)}.</li>
<li><b>Ultrasound</b>: suspicious features — hypoechoic, marked internal vascularity, irregular margin, taller-than-wide, microcalcifications; score with TI-RADS ${r(2)}.</li>
<li><b>FNA</b> (US-guided): TI-RADS 5 nodule &gt;1 cm or TI-RADS 4 &gt;1.5 cm; not for &lt;1 cm or purely cystic nodules ${r(2)} ${LB.exp("ACR TI-RADS ALSO USES TR3 THRESHOLDS — NOT IN SOURCE")}.</li>
<li>Bethesda cytology: II benign; III–IV indeterminate (molecular tests or calcitonin); V suspicious; VI malignant ${r(2)}.</li>
<li>Medullary: serum calcitonin; RET germline test; exclude phaeochromocytoma before surgery ${r(1)} ${LB.exp("PHAEO EXCLUSION STANDARD")}.</li>
<li>Calcium/PTH and vocal cord check before thyroidectomy ${LB.exp("STANDARD")} ${P("calcium-adult", "Calcium")}.</li>
</ul>
` },

{ id: "staging", title: "Thyroid nodule pathway helper", html: `<div class="calc" data-calc="thynod"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Papillary ${r(1)}</h3>
<ul>
<li>&lt;1.5 cm, low risk: surgery or active ultrasound surveillance.</li>
<li>1.5–4 cm: hemithyroidectomy (lobectomy) — almost always curative.</li>
<li>&gt;4 cm or multifocal: total/near-total thyroidectomy.</li>
<li>ATA risk (low / low-intermediate / intermediate-high / high) guides RAI and TSH suppression.</li>
</ul>
<h3>Follicular ${r(1)}</h3>
<ul><li>&lt;4 cm encapsulated: lobectomy may suffice; extensive vascular invasion (&gt;4 foci): near-total thyroidectomy + RAI.</li></ul>
<h3>After surgery ${r(1)}</h3>
<ul>
<li>RAI: remnant ablation, adjuvant for intermediate/high risk, staging or treating metastases — not for low risk.</li>
<li>${dr("thyroxine")} replacement after total thyroidectomy; TSH-suppressive doses for intermediate/high risk ${r(1)} ${LB.exp("TSH TARGETS NOT IN SOURCE")}.</li>
<li>RAI-refractory progressive metastases: more surgery or tyrosine kinase inhibitors.</li>
</ul>
<h3>Medullary and anaplastic ${r(1)}</h3>
<ul><li>Medullary: specialist thyroidectomy with node surgery; RET testing for patient and relatives ${LB.exp("SURGICAL EXTENT NOT READ")}.</li><li>Anaplastic: urgent oncology — BRAF-targeted therapy ± immunotherapy before surgery improves survival.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("thyroxine"), "Replacement / TSH suppression after thyroidectomy " + r(1), "Listed (25, 50, 100 mcg) " + r(4)],
["Radioactive iodine (I-131)", "Ablation, adjuvant, metastases " + r(1), "Not found"],
["Tyrosine kinase inhibitors", "RAI-refractory progressive DTC " + r(1), "Not found"],
["Dabrafenib + trametinib", "BRAF-mutant anaplastic cancer " + r(1), "Not found"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Childhood neck irradiation:</b> higher cancer risk in any nodule ${r(2)}.</li>
<li><b>Men and older patients:</b> fewer nodules but more aggressive cancers ${r(2)}; papillary worse in older age ${r(1)}.</li>
<li><b>MEN2 families:</b> RET testing and calcitonin screening of relatives ${r(1)}.</li>
<li><b>Children / pregnancy:</b> specialist care ${LB.exp("NOT IN SOURCES READ")} ${P("thyroid-child", "Thyroid (child)")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Older woman, neck mass doubled in 3 weeks, stridor", "Anaplastic cancer or lymphoma — airway assessment, urgent ENT/oncology " + r(1)],
["Incidental 6-mm nodule on carotid scan", "FNA not recommended for &lt;1 cm " + r(2)],
["Bethesda III result", "Repeat FNA/molecular test or calcitonin; specialist discussion " + r(2)],
["Hoarse voice after thyroidectomy", "Recurrent laryngeal nerve injury — laryngoscopy " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Of disease: nodal/lung/bone metastases, airway compression, recurrence (20–30% in intermediate/high risk) ${r(1)}. Of treatment: hypoparathyroidism (low calcium), recurrent laryngeal nerve palsy, lifelong thyroxine ${LB.exp("SURGICAL COMPLICATIONS STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Thyroglobulin + thyroglobulin antibodies and neck ultrasound to detect recurrence ${r(1)}.</li><li>After 5 years disease-free, recurrence risk &lt;1% → survivorship/primary care; repeat US + thyroglobulin every 5 years ${r(1)}.</li><li>Medullary: calcitonin ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Thyroid nodule", [F.s("History, exam, TSH"), F.a, F.d("TSH low?"), F.a, F.b([["Yes", F.s("Uptake scan: hot → treat hyperthyroidism")], ["No", F.s("Ultrasound + TI-RADS")]]), F.a, F.s("FNA if TR5 >1 cm, TR4 >1.5 cm"), F.a, F.e("Bethesda → surgery / surveillance / repeat")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["FNA every tiny nodule", "Over-diagnosis of indolent cancers", "Follow size/TI-RADS rules " + r(2)],
["Ignoring hoarseness with a nodule", "Possible nerve invasion", "Urgent assessment " + r(2)],
["RAI for every papillary cancer", "No benefit in low risk", "Use ATA risk " + r(1)],
["Not testing RET in medullary cancer", "Missed MEN2 in family", "Germline test all " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First test for a thyroid nodule?", "TSH.")}
${qa("Intern/MO", "Commonest thyroid cancer?", "Papillary (80–90%).")}
${qa("Registrar", "Tumour marker for medullary carcinoma?", "Calcitonin (and RET germline testing).")}
${qa("Specialist", "Operation for a 2.5-cm low-risk papillary cancer?", "Hemithyroidectomy (lobectomy).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Thyroid cancers. Full review Jan 2026, updated Oct 2026 (cites ATA 2025 DTC guideline). <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/thyroid-cancers" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Approach to the patient with a thyroid nodule. Jan 2026. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/approach-to-the-patient-with-a-thyroid-nodule" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE. Suspected cancer: recognition and referral (NG12), recommendation 1.8.5. <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck thyroid cancer + nodule", "<span class='pass'>Read</span>", "2026"], ["NICE NG12", "<span class='pass'>Read</span>", "1.8.5"], ["ATA 2025 full text", "<span class='unv'>Not read</span>", "Via Merck"], ["TSH targets, medullary surgery", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
