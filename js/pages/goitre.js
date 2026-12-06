/* Goitre and thyroid nodules — simple (euthyroid) goitre, endemic iodine-deficiency goitre, multinodular goitre, solitary nodule;
   TSH-first work-up, ultrasound TI-RADS, FNA, Bethesda; levothyroxine, surgery, radioiodine, RFA; iodised salt.
   NEW page (batch N-73, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   - Merck Manual Professional — Simple Nontoxic Goiter (Boucai; Full Review Jan 2026): noncancerous hypertrophy, diffuse or nodular,
     no hyper/hypothyroidism or inflammation; frequent at puberty, pregnancy, menopause; causes — hormone synthesis defects, goitrogens
     (cassava, broccoli, cauliflower, cabbage), drugs (amiodarone, iodine compounds, lithium); iodine deficiency most common cause
     worldwide (endemic goitre) — TSH rises, recurrent stimulation → nodular goitre; mostly asymptomatic; large → dysphagia, hoarseness,
     globus; early soft symmetric smooth, later nodules and cysts; tests — RAIU, scan, US, T4/T3/TSH, antibodies to exclude Hashimoto;
     endemic: TSH slightly high, T4 low-normal, T3 normal/high; US features guide FNA (ACR TI-RADS); treatment — iodised salt, oral
     iodised oil, yearly IM iodised oil, iodination of water/crops/fodder; stop goitrogens; levothyroxine 100–150 mcg daily in younger
     patients to low-normal TSH; contraindicated in older patients with nodular goitre (autonomy → hyperthyroidism); surgery for
     compression/cosmesis; I-131 generally ineffective unless autonomous (suppressed TSH).
   - Merck Manual Professional — Approach to the Patient With a Thyroid Nodule (Boucai; Jan 2026): palpable in ~5% middle-aged/older,
     ~50% of older adults by US/autopsy; benign — colloid goitre, cysts, thyroiditis, adenoma; pain → thyroiditis or cyst haemorrhage;
     compressive symptoms raise cancer risk; cancer risk factors — irradiation (esp. childhood), age > 55, female, family history/MEN,
     solitary nodule, dysphagia, dysphonia, growth, higher TSH; males more aggressive; stony hard, fixed, nodes, hoarseness; TSH first —
     low → radioiodine scan (hot nodules seldom malignant); else ultrasound — hypoechoic, vascular, irregular borders, taller-than-wide,
     microcalcifications (papillary), dense calcification (medullary); FNA for TI-RADS 5 > 1 cm or TI-RADS 4 > 1.5 cm; no FNA < 1 cm or
     purely cystic; Bethesda II benign, V suspicious, VI malignant, III–IV indeterminate → molecular tests/calcitonin; benign nodules
     with hypothyroidism may shrink on replacement; TSH suppression for small benign nodules works in ≤ half, seldom done; RFA for large
     benign compressive nodules; thyroidectomy for growth/compression; RAI for toxic nodules; otherwise follow with exam ± repeat US.
   - Hatch-McChesney A, Lieberman HR. Iodine and iodine deficiency: a comprehensive review of a re-emerging issue. Nutrients
     2022;14:3474 (PMC9459956, Europe PMC): deficiency affects 35–45% of world population; adequacy median UIC 100–199 µg/L (non-pregnant,
     ≥ 6 y), 150–249 µg/L pregnancy, ≥ 100 µg/L lactation and < 2 y; > 299 possible excess; < 20 µg/L severe; mild deficiency goitre
     5–20%; RDA 90 µg (1–8 y), 120 (9–13), 150 (≥ 14), 220 pregnancy, 290 lactation; UL 1100 µg; cretinism (neurological/myxoedematous),
     deafness and developmental impairment in children.
   Bhutan STG 2024 mentions toxic multinodular goitre under hyperthyroidism only. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "goitre",
title: "Goitre and Thyroid Nodules",
subtitle: "A neck swelling that moves on swallowing — check TSH first; ultrasound decides which nodules need a needle; iodised salt prevents endemic goitre; operate for compression, cancer or cosmesis",
age: "Children, adolescents, adults; pregnancy", specs: ["endo", "ent", "surg", "medicine"],
keywords: ["goitre", "goiter", "thyroid swelling", "neck swelling moves on swallowing", "simple goitre", "colloid goitre", "endemic goitre", "iodine deficiency", "iodised salt", "multinodular goitre", "thyroid nodule", "solitary thyroid nodule", "TI-RADS", "fine needle aspiration thyroid", "Bethesda thyroid", "retrosternal goitre", "goitrogens", "cretinism", "urinary iodine"],
related: ["thyroid-adult", "thyroid-child", "thyroid-cancer", "hoarseness-laryngeal", "lymphnode-adult", "hyperparathyroidism"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Confirm</h4><p>Moves up on swallowing; soft smooth early, nodular later ${r(1)}.</p></div>
<div><h4>Test</h4><p>TSH first. Low → scan (hot nodule rarely cancer). Normal/high → ultrasound ${r(2)}.</p></div>
<div><h4>Needle</h4><p>FNA for TI-RADS 5 nodule > 1 cm or TI-RADS 4 > 1.5 cm; not &lt; 1 cm or pure cysts ${r(2)}.</p></div>
<div><h4>Red flags</h4><p>Hard fixed nodule, hoarseness, nodes, rapid growth, childhood neck radiation, stridor ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan was historically an iodine-deficient Himalayan country; universal salt iodisation has made endemic goitre much rarer — keep promoting iodised salt, especially in pregnancy ${LB.loc()}. TSH and neck ultrasound are available at JDWNRH and regional referral hospitals; FNA cytology and thyroid surgery at JDWNRH ${LB.loc()}. Thyroxine 25 and 50 mcg is on the NEML ${P("thyroid-adult", "Thyroid disease")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Features"], [
["Simple (euthyroid) goitre", "Puberty, pregnancy, menopause; normal function " + r(1)],
["Endemic (iodine deficiency)", "Most common cause worldwide; mild deficiency → goitre in 5–20% " + r(1) + " " + r(3)],
["Multinodular goitre", "Cycles of stimulation; may become toxic in older people " + r(1)],
["Solitary nodule", "Palpable ~5% older adults, ~50% on ultrasound; most benign " + r(2)],
["Other", "Hashimoto, Graves, thyroiditis, cancer " + P("thyroid-cancer", "Thyroid cancer")]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Low iodine or goitrogens (cassava, cabbage, cauliflower, broccoli) or drugs (lithium, amiodarone) reduce hormone synthesis; TSH rises slightly and stimulates thyroid growth. Repeated cycles of stimulation and involution produce nodules and cysts, some of which become autonomous ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Levothyroxine to shrink goitre", "Merck: useful in younger patients; contraindicated in older nodular goitre " + r(1)],
["TSH suppression for nodules", "Works in ≤ half, seldom done " + r(2)],
["Radioiodine for nontoxic goitre", "Ineffective unless autonomous " + r(1)],
["WHO goitre grading", "0 none; 1 palpable not visible; 2 visible with neck normal " + LB.exp("WHO GRADE")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Usually painless swelling; large goitres — dysphagia, hoarseness, globus, breathlessness ${r(1)}.</li>
<li>Pain: thyroiditis or bleed into a cyst ${r(2)}.</li>
<li>Hyper- or hypothyroid symptoms point to toxic nodule/Graves or Hashimoto ${r(2)}.</li>
<li>Cancer signs: stony hard, fixed, cervical nodes, vocal cord palsy ${r(2)}.</li>
<li>Children in severe deficiency: developmental delay, deafness, cretinism ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Midline cyst moving with tongue protrusion", "Thyroglossal cyst " + LB.exp("TGC")],
["Lateral neck lump", "Lymph node " + P("lymphnode-adult", "Lymph node")],
["Tender gland, fever, recent URTI", "Subacute thyroiditis " + P("thyroid-adult", "Thyroid")],
["Hard fixed nodule", "Thyroid cancer " + P("thyroid-cancer", "Thyroid cancer")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>TSH (± free T4, T3); thyroid antibodies for Hashimoto ${r(1)} ${r(2)}.</li>
<li>Ultrasound: size, cysts, suspicious features (hypoechoic, irregular, taller-than-wide, microcalcifications, vascularity) — TI-RADS ${r(2)}.</li>
<li>Radioiodine scan if TSH low ${r(2)}.</li>
<li>FNA cytology, Bethesda II–VI ${r(2)}.</li>
<li>Population: median urinary iodine 100–199 µg/L adequate (150–249 in pregnancy) ${r(3)}.</li>
<li>CT neck/chest for retrosternal extension or airway compression ${LB.exp("CT")}.</li>
</ul>
` },

{ id: "staging", title: "Goitre and nodule work-up", html: `<div class="calc" data-calc="goitreplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Iodine deficiency:</b> iodised salt; iodised oil orally or IM yearly in severe areas; stop goitrogens ${r(1)}.</li>
<li><b>Hypothyroid goitre:</b> ${dr("thyroxine")} replacement — nodules may shrink ${r(2)}.</li>
<li><b>Euthyroid young patient:</b> levothyroxine 100–150 mcg to low-normal TSH may shrink; avoid in older nodular goitre ${r(1)}.</li>
<li><b>Benign nodule, no symptoms:</b> periodic examination, repeat ultrasound if growth ${r(2)}.</li>
<li><b>Compression or growth:</b> partial/total thyroidectomy; RFA for large benign nodules ${r(1)} ${r(2)}.</li>
<li><b>Toxic nodule:</b> radioiodine ${r(2)}.</li>
<li><b>Malignant/suspicious:</b> surgery ${P("thyroid-cancer", "Thyroid cancer")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("thyroxine"), "Replacement; 100–150 mcg suppression in younger euthyroid goitre " + r(1)],
["Iodised oil", "Oral, or IM yearly in severe deficiency " + r(1)],
["Radioiodine (I-131)", "Toxic nodules/autonomous goitre " + r(1) + " " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> iodine need 220 µg/day; goitre common; check TSH ${r(3)} ${r(1)}.</li>
<li><b>Children/adolescents:</b> puberty goitre; nodules in children more often malignant ${LB.exp("PAED NODULE")} ${P("thyroid-child", "Thyroid child")}.</li>
<li><b>Older adults:</b> avoid levothyroxine suppression; autonomy common ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teenager, soft diffuse goitre, TSH normal", "Iodised salt, observe " + r(1)],
["70-year-old, large MNG, TSH low", "Toxic MNG — scan, radioiodine/surgery " + r(1)],
["2 cm TI-RADS 4 nodule", "FNA " + r(2)],
["Bethesda III", "Repeat FNA/molecular tests, MDT " + r(2)],
["Goitre with stridor", "Urgent surgical airway assessment " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Tracheal/oesophageal compression, retrosternal extension ${r(1)}.</li><li>Toxic transformation; malignancy in some nodules ${r(1)} ${r(2)}.</li><li>Surgery: recurrent laryngeal nerve palsy, hypocalcaemia ${LB.exp("SURG")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Benign nodules: neck exam, repeat US if growth ${r(2)}.</li><li>On levothyroxine: TSH 6–8 weeks after dose change ${LB.exp("TSH FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Thyroid swelling", [F.s("Examine, TSH"), F.a, F.d("TSH low?"), F.a, F.b([["Yes", F.s("Radioiodine scan — hot nodule")], ["No", F.s("Ultrasound — TI-RADS")]]), F.a, F.d("Meets FNA size/feature criteria?"), F.a, F.b([["Yes", F.s("FNA — Bethesda")], ["No", F.s("Follow-up exam/US")]]), F.a, F.e("Surgery if malignant, compressive or growing")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ultrasound before TSH", "Misses hot nodules", "TSH first " + r(2)],
["Thyroxine in elderly MNG", "Hyperthyroidism", "Avoid " + r(1)],
["FNA every tiny nodule", "Overdiagnosis", "Size + TI-RADS " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First test for a thyroid nodule?", "TSH.")}
${qa("Intern/MO", "Commonest cause of goitre worldwide?", "Iodine deficiency.")}
${qa("Registrar", "FNA thresholds by Merck/TI-RADS?", "TI-RADS 5 > 1 cm; TI-RADS 4 > 1.5 cm.")}
${qa("Specialist", "Adequate population median urinary iodine in pregnancy?", "150–249 µg/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Simple Nontoxic Goiter. Boucai L. Jan 2026. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/simple-nontoxic-goiter" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Approach to the Patient With a Thyroid Nodule. Boucai L. Jan 2026. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/approach-to-the-patient-with-a-thyroid-nodule" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Hatch-McChesney A, Lieberman HR. Iodine and iodine deficiency: a comprehensive review of a re-emerging issue. Nutrients 2022;14:3474. <a href="https://europepmc.org/article/PMC/PMC9459956" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck goitre + nodule", "<span class='pass'>Read</span>", "Jan 2026"],
["Iodine review 2022", "<span class='pass'>Read</span>", "UIC, RDA"],
["WHO grade, paediatric nodule risk, surgical risks", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
