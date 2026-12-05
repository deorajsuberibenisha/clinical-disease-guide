/* Hyperparathyroidism — primary, secondary (CKD, vitamin D deficiency) and tertiary; adults (children rarely).
   NEW page (batch N-42, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Hyperparathyroidism (Jun 2026: primary — adenoma commonest, usually solitary;
   hyperplasia; MEN; multiglandular ~15%; incidence rises with age, more in postmenopausal women and ≥ 3 decades after neck irradiation;
   usually asymptomatic hypercalcaemia; fatigue, constipation, anorexia, nausea, poor concentration, confusion, depression; stones;
   osteoporosis; osteitis fibrosa cystica; Ca rarely > 12 mg/dL (3 mmol/L); PTH high or inappropriately normal; low phosphate; ALP up;
   24-h urine Ca to exclude FHH (low urine Ca); imaging only to localise, not to diagnose or decide surgery; medical — stay active, fluids,
   avoid thiazides, cinacalcet; Ca and renal function every 6 months, BMD yearly; bisphosphonates for osteoporosis; surgery for symptomatic/
   progressive disease and asymptomatic if Ca > 1 mg/dL (0.25 mmol/L) above ULN, hypercalciuria > 250 mg/day women / > 300 mg/day men or
   stones, CrCl < 60 mL/min, T-score ≤ −2.5 or vertebral fracture, age < 50 (Fifth International Workshop), poor follow-up; intra-op PTH
   fall ≥ 50% at 10 min = success; Ca checked several times a day for 48–72 h after surgery; hungry bone — prolonged hypocalcaemia; pre-op
   calcium loading; secondary — CKD (low calcitriol, high phosphate, FGF-23), low calcium intake, vitamin D deficiency, loop diuretics,
   bisphosphonates; renal osteodystrophy, tendon rupture, calciphylaxis/vascular calcification, pruritus; phosphate restriction and binders
   (calcium carbonate/acetate, sevelamer, lanthanum; avoid aluminium), calcitriol/paricalcitol, cinacalcet, parathyroidectomy; tertiary —
   autonomous PTH in long-standing CKD/after transplant). Merck — Hypercalcemia (Jun 2025, updated Nov 2026: symptoms; Ca > 12 mg/dL
   confusion; > 18 mg/dL shock, renal failure, death; short QTc; primary HPT commonest in women aged 30–50 with single gland; MEN younger,
   multiple glands; Ca > 13 mg/dL (3.25 mmol/L) suggests another cause e.g. cancer; mild < 11.5 mg/dL — treat cause; saline 1–2 L over
   2–4 h, furosemide 20–40 mg IV only after volume repletion; moderate 11.5–18 — bisphosphonates (zoledronic acid 4 mg IV), calcitonin
   4–8 IU/kg SC 12-hourly; > 18 mg/dL — haemodialysis). Bhutan STG 2024 §6.4 urolithiasis lists hyperparathyroidism as a cause of stones;
   no hyperparathyroidism section (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hyperparathyroidism",
title: "Hyperparathyroidism (Primary, Secondary, Tertiary)",
subtitle: "High calcium with a PTH that is high or 'normal' is primary hyperparathyroidism until proved otherwise — exclude FHH, look for bone and kidney damage, and send for surgery when criteria are met",
age: "Adult (rare in children)", specs: ["medicine", "endo", "surg", "neph"],
keywords: ["hyperparathyroidism", "primary hyperparathyroidism", "PHPT", "secondary hyperparathyroidism", "tertiary hyperparathyroidism", "parathyroid adenoma", "parathyroid hyperplasia", "parathyroidectomy", "hypercalcaemia", "hypercalcemia", "PTH", "parathyroid hormone", "familial hypocalciuric hypercalcaemia", "FHH", "sestamibi scan", "cinacalcet", "bones stones groans moans", "osteitis fibrosa cystica", "brown tumour", "hungry bone syndrome", "MEN1", "renal osteodystrophy", "CKD mineral bone disorder", "phosphate binder"],
related: ["calcium-adult", "stones-adult", "osteoporosis-adult", "ckd-adult", "ckd-electrolytes", "dialysis-adult", "myeloma-adult", "pancreatitis-adult", "magnesium-adult", "rickets-child", "thyroid-cancer"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>High calcium on a routine test; kidney stones; osteoporosis or fracture; fatigue, constipation, low mood, poor concentration ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Repeat calcium (albumin-corrected or ionised) with <b>intact PTH</b>: high or inappropriately normal PTH = PTH-driven. Low phosphate supports it. 24-h urine calcium excludes FHH ${r(1)}.</p></div>
<div><h4>Decide</h4><p>Surgery if symptomatic, or calcium &gt; 0.25 mmol/L above normal, stones/hypercalciuria, CrCl &lt; 60, T-score ≤ −2.5 or vertebral fracture, age &lt; 50 ${r(1)}.</p></div>
<div><h4>Secondary</h4><p>In CKD: control phosphate (diet, binders), give calcitriol/analogues, cinacalcet; parathyroidectomy if refractory ${r(1)} ${P("ckd-adult", "CKD")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 §6.4 lists hyperparathyroidism among causes of urinary stones but has no hyperparathyroidism section ${r(3)} ${P("stones-adult", "Stones")}. PTH assays and sestamibi scanning need referral ${LB.exp("BHUTAN PTH / SESTAMIBI ACCESS")}. Vitamin D deficiency is common in the region — check 25(OH)D before calling a high PTH 'primary' ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Mechanism", "Typical labs"], [
["Primary", "Adenoma (usually single), hyperplasia, MEN; rarely carcinoma; multiglandular ~15% " + r(1), "Ca ↑, PTH ↑ or inappropriately normal, phosphate ↓"],
["Secondary", "Low calcium drives PTH: CKD (low calcitriol, high phosphate, FGF-23), vitamin D deficiency, low calcium intake, loop diuretics, bisphosphonates " + r(1), "Ca low/normal, PTH ↑, phosphate ↑ in CKD"],
["Tertiary", "Autonomous PTH after long-standing secondary HPT (years of dialysis, after transplant) " + r(1), "Ca ↑, phosphate ↑, PTH markedly ↑"],
["FHH (mimic)", "Inactivating CASR mutation, autosomal dominant " + r(2), "Ca ↑, PTH normal/mildly ↑, <b>low urine calcium</b>"]
])}
<p>Primary hyperparathyroidism is probably the commonest cause of hypercalcaemia in outpatients; it is commoner in women and in older age, and after neck irradiation ${r(1)} ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>PTH raises calcium by increasing distal tubular reabsorption, mobilising calcium and phosphate from bone, and stimulating renal conversion of vitamin D to calcitriol, which boosts gut absorption. Excess PTH therefore causes hypercalcaemia, phosphaturia (low serum phosphate), bone loss and hypercalciuria with stones. In CKD, phosphate retention and loss of calcitriol drive parathyroid hyperplasia; after years the glands become autonomous (tertiary) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Surgery for asymptomatic disease", "Workshop criteria guide referral; many patients never progress, but surgery improves bone density and is the only cure " + r(1)],
["Pre-operative imaging", "Used to localise for minimally invasive surgery — not to make the diagnosis or decide on surgery " + r(1)],
["Medical management", "Reserved for those unfit for or declining surgery; long-term low calcium may harm bone " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Most are <b>asymptomatic</b> — found on routine biochemistry ${r(1)}.</li>
<li>Hypercalcaemia: fatigue, constipation, anorexia, nausea, polyuria and thirst, poor concentration, depression, confusion (calcium &gt; 3 mmol/L), muscle weakness ${r(1)} ${r(2)}.</li>
<li><b>Kidney:</b> stones, nephrocalcinosis, reduced GFR ${r(1)}.</li>
<li><b>Bone:</b> osteoporosis, fractures; osteitis fibrosa cystica (brown tumours) in severe or long-standing disease ${r(1)}.</li>
<li><b>Secondary HPT in CKD:</b> bone pain, fractures, tendon rupture, proximal weakness, pruritus, vascular and soft-tissue calcification ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis of high calcium", html: `
${tbl(["Cause", "Clue"], [
["Malignancy (PTHrP, bone metastases, myeloma)", "Calcium &gt; 3.25 mmol/L, rapid onset, PTH suppressed " + r(2) + " " + P("myeloma-adult", "Myeloma")],
["FHH", "Lifelong mild high calcium, family history, low urine calcium; surgery does not help " + r(2)],
["Vitamin D or calcium excess, thiazides, lithium", "Drug history " + r(2)],
["Granulomatous disease (TB, sarcoidosis)", "High calcitriol, PTH suppressed " + r(2)],
["Thyrotoxicosis, immobilisation", "Other features " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Repeat calcium (corrected or ionised), <b>intact PTH</b>, phosphate, ALP, creatinine/eGFR, 25(OH) vitamin D, magnesium ${r(1)} ${r(2)}.</li>
<li>24-h urine calcium (low suggests FHH; high is a surgical criterion) ${r(1)}.</li>
<li>DXA at lumbar spine, hip and distal radius; vertebral imaging; renal ultrasound for stones/nephrocalcinosis ${r(1)}.</li>
<li>Localisation before surgery only: neck ultrasound, sestamibi (± SPECT), 4D-CT ${r(1)}.</li>
<li>Young patient, multigland disease or family history: consider MEN testing ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Hypercalcaemia severity and parathyroidectomy criteria", html: `<div class="calc" data-calc="phptsurg"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Acute hypercalcaemia (any cause)</h4>
<ul>
<li>Mild (&lt; 2.9 mmol/L) with few symptoms: treat the cause; fluids ${r(2)}.</li>
<li>Symptomatic or moderate (2.9–4.5 mmol/L): IV 0.9% saline 1–2 L over 2–4 h (unless heart failure); furosemide 20–40 mg IV only once volume replete; zoledronic acid 4 mg IV (mainly cancer-associated); calcitonin 4–8 IU/kg SC 12-hourly for rapid short-term effect ${r(2)} ${P("calcium-adult", "Calcium disorders")}.</li>
<li>Severe (&gt; 4.5 mmol/L) or kidney failure: haemodialysis ${r(2)}.</li>
</ul>
<h4>Primary hyperparathyroidism</h4>
<ul>
<li><b>Parathyroidectomy</b> by an experienced surgeon: high cure rate; intra-operative PTH fall ≥ 50% at 10 min confirms removal ${r(1)}.</li>
<li>After surgery: calcium several times a day for 48–72 h, then weekly to monthly for 2–3 months; watch for <b>hungry bone syndrome</b> (prolonged hypocalcaemia) ${r(1)}.</li>
<li>Not operated: stay active, drink fluids, avoid thiazides; cinacalcet for high calcium; bisphosphonate for osteoporosis; calcium and creatinine every 6 months, DXA yearly ${r(1)}.</li>
</ul>
<h4>Secondary and tertiary</h4>
<ul>
<li>Correct vitamin D deficiency ${dr("cholecalciferol")}.</li>
<li>CKD: dietary phosphate restriction; binders (calcium carbonate/acetate, sevelamer, lanthanum — avoid aluminium); calcitriol or paricalcitol with close calcium/phosphate monitoring; cinacalcet in dialysis patients ${r(1)} ${P("ckd-electrolytes", "CKD electrolytes")}.</li>
<li>Parathyroidectomy for refractory secondary or tertiary disease ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("furosemide"), "20–40 mg IV after volume repletion (hypercalcaemia) " + r(2)],
[dr("calcium_carbonate"), "Phosphate binder in CKD " + r(1)],
[dr("calcitriol"), "Secondary HPT in CKD; post-op hypocalcaemia " + r(1)],
[dr("calcium_gluconate"), "Symptomatic post-operative hypocalcaemia " + P("calcium-adult", "Calcium")],
[dr("cholecalciferol"), "Vitamin D deficiency " + r(1)],
[dr("alendronate"), "Osteoporosis if not operated " + r(1)],
["Cinacalcet", "Calcimimetic: PHPT unfit for surgery; dialysis patients " + r(1)],
["Zoledronic acid", "4 mg IV once — moderate–severe hypercalcaemia " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young adults or multigland disease:</b> think MEN ${r(2)}.</li>
<li><b>Pregnancy:</b> specialist care; surgery timing individualised ${LB.exp("PHPT IN PREGNANCY — SECOND TRIMESTER SURGERY")}.</li>
<li><b>Children:</b> rare; consider genetic causes and FHH ${LB.exp("PAEDIATRIC PHPT")}.</li>
<li><b>Dialysis:</b> secondary and tertiary HPT are common ${P("dialysis-adult", "Dialysis")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Calcium 2.75, PTH 'normal'", "PTH should be suppressed — this is inappropriate; check urine calcium for FHH " + r(1)],
["High PTH with normal calcium", "Check vitamin D and eGFR first — usually secondary " + r(1)],
["Calcium 3.6 with weight loss", "Think cancer before PHPT (&gt; 3.25 suggests another cause) " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Kidney stones, nephrocalcinosis and CKD; osteoporosis and fractures; pancreatitis ${P("pancreatitis-adult", "Pancreatitis")}; hypercalcaemic crisis (shock, renal failure, arrhythmia); after surgery — hypocalcaemia, hungry bones, recurrent laryngeal nerve injury ${LB.exp("RLN INJURY RATE")}. Surgery cures most patients ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Not operated: calcium and creatinine every 6 months; DXA every 12 months ${r(1)}.</li><li>After surgery: calcium closely for 2–3 months; repeat DXA ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Raised calcium", [F.s("Repeat corrected Ca · PTH · phosphate · creatinine · 25(OH)D"), F.a, F.b([["PTH high / normal", F.s("PTH-driven: 24-h urine Ca")], ["PTH suppressed", F.s("Cancer, vitamin D, granuloma, drugs")]]), F.a, F.b([["Urine Ca low", F.s("FHH — no surgery")], ["Urine Ca normal/high", F.s("Primary HPT")]]), F.a, F.e("Criteria met → localise → parathyroidectomy")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Accepting a 'normal' PTH with high calcium", "PHPT missed", "PTH should be low when calcium is high " + r(1)],
["Operating on FHH", "Surgery does not cure it", "Check urine calcium " + r(1)],
["Ordering a sestamibi scan to make the diagnosis", "Negative scan wrongly reassures", "Diagnosis is biochemical " + r(1)],
["Furosemide before fluids", "Worsens dehydration and calcium", "Saline first " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of primary hyperparathyroidism?", "Single parathyroid adenoma.")}
${qa("Intern/MO", "Test that separates FHH from PHPT?", "24-hour urine calcium (low in FHH).")}
${qa("Registrar", "Name four surgical criteria in asymptomatic PHPT.", "Ca > 0.25 mmol/L above ULN; CrCl < 60 or stones/hypercalciuria; T-score ≤ −2.5 or vertebral fracture; age < 50.")}
${qa("Specialist", "Intra-operative sign of successful adenoma removal?", "PTH fall ≥ 50% at 10 minutes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hyperparathyroidism. Jun 2026. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/parathyroid-disorders/hyperparathyroidism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Hypercalcemia. Jun 2025 (updated Nov 2026). <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hypercalcemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §6.4 Urinary tract calculi/urolithiasis.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck hyperparathyroidism, hypercalcaemia", "<span class='pass'>Read</span>", "2025–2026"], ["Bhutan STG", "<span class='pass'>Read</span>", "§6.4 mentions only as cause of stones"], ["Pregnancy, paediatric, RLN rate", "<span class='unv'>Not in source read</span>", "Marked"]], "qc")}` }
]
});
})();
