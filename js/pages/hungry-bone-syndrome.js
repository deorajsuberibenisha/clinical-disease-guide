/* Hungry bone syndrome — NEW (batch N-408, 22 Dec 2026). Related: hyperparathyroidism, hypoparathyroidism, calcium-adult, ckd-mineral-bone-disorder, magnesium-adult, parathyroid-carcinoma, dialysis-adult, osteomalacia-adult, thyroid-adult, neonatal-hypocalcaemia. Sources (search summaries): Review 2025 secondary HPT (PMC12525365 — mechanism, PTH > 1000, ALP > 3–4× ULN, total PTX); narrative review predictors (PMC12608480 — dialysis ≥ 5 years, low pre-op calcium, gland weight, no autotransplant); Diagnostics 2023 (primary HPT predictors); dialysis cohort (PMC7646547 — age, ALP, iPTH, low calcium); StatPearls (statpearls 79790 — BMI, gland volume, bone disease, hypomagnesaemia, hypocalciuria); Leiden thesis (hypophosphataemia, hypomagnesaemia). Definition, timing, other settings, differential, prevention, doses and monitoring recalled, marked. Calculator: hbscalc. */
registerPage({
id: "hungry-bone-syndrome",
title: "Hungry bone syndrome",
subtitle: "Reviews and StatPearls (via search summary): rapid, profound, prolonged hypocalcaemia after parathyroidectomy (also hypophosphataemia, hypomagnesaemia) due to abrupt loss of PTH-driven bone resorption while formation continues — calcium deposits in demineralised bone; risk factors — very high preoperative PTH (> 1000 pg/mL in secondary HPT) and ALP (> 3–4 × ULN), large skeletal deficit, younger age, total parathyroidectomy without autotransplant, dialysis ≥ 5 years, low preoperative calcium, high gland weight; in primary HPT — younger age, high bone ALP, high PTH, normal/low calcium; also high BMI, large glands, radiological bone disease; hypomagnesaemia and hypocalciuria common; some persist despite oral calcium/vitamin D. Recalled: defined as calcium < 2.1 mmol/L for > 4 days after surgery with low phosphate; onset 2–4 days post-op, may last weeks to months; also after thyroidectomy for Graves (thyrotoxic osteodystrophy) and osteoblastic metastases; differential — postoperative hypoparathyroidism (low PTH, high phosphate); prevention — preoperative calcitriol/alfacalcidol and vitamin D repletion, bisphosphonate pre-op in some; treatment — IV calcium gluconate infusion, high-dose oral calcium (up to 6–12 g/day elemental), calcitriol 1–4 µg/day, magnesium; avoid aggressive phosphate replacement (calcium phosphate precipitation) unless very low; check calcium 6–12-hourly.",
age: "Adults after parathyroidectomy (especially dialysis patients)", specs: ["endo","surg","neph"],
keywords: ["hungry bone syndrome","post parathyroidectomy hypocalcaemia","hypocalcaemia after parathyroid surgery","severe hypocalcaemia high alp","tertiary hyperparathyroidism surgery","hypophosphataemia after parathyroidectomy","post thyroidectomy hypocalcaemia graves"],
related: ["hyperparathyroidism","hypoparathyroidism","calcium-adult","ckd-mineral-bone-disorder","magnesium-adult","parathyroid-carcinoma","dialysis-adult","osteomalacia-adult","thyroid-adult","neonatal-hypocalcaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe, persistent low calcium with low phosphate and magnesium starting 2–4 days after parathyroidectomy — especially in dialysis patients with very high PTH and alkaline phosphatase before surgery — is hungry bone syndrome, not simple hypoparathyroidism (PTH is not low); it needs IV calcium gluconate, large oral calcium doses, calcitriol and magnesium, frequent calcium checks, and ideally preoperative vitamin D/calcitriol loading in high-risk patients.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>Days after PTX.</p></div>
<div><h4>Ca</h4><p>Low, prolonged.</p></div>
<div><h4>PO₄/Mg</h4><p>Low.</p></div>
<div><h4>Risk</h4><p>High ALP/PTH.</p></div>
<div><h4>Treat</h4><p>IV Ca, calcitriol.</p></div>
<div><h4>Prevent</h4><p>Pre-op vitamin D.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dialysis patients undergoing parathyroidectomy at JDWNRH need calcium checks 6–12-hourly after surgery, ${dr("calcium_gluconate")} infusion ready, oral ${dr("calcium_carbonate")} and ${dr("calcitriol")}, and ${dr("magnesium_sulfate")} for low magnesium ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in up to a quarter to half of dialysis patients after parathyroidectomy, far less in primary HPT (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sudden PTH fall stops osteoclastic resorption while osteoblasts keep mineralising, drawing calcium, phosphate and magnesium into bone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definitions (calcium threshold and duration) vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Perioral and digital paraesthesia, cramps, carpopedal spasm.</li><li>Chvostek/Trousseau signs, seizures, laryngospasm.</li><li>Prolonged QT, arrhythmia, heart failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Postoperative hypoparathyroidism", "Low PTH, high phosphate"],["Hypomagnesaemia alone", "Low Mg, PTH inappropriately low"],["Vitamin D deficiency", "Low 25-OH D"],["Pancreatitis", "Abdominal pain, lipase"],["Massive transfusion", "Citrate, ionised calcium"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium (ionised) 6–12-hourly, phosphate, magnesium, PTH, ALP.</li><li>ECG (QTc).</li></ul>
` },

{ id: "staging", title: "Hungry bone tool", html: `
<p>Enter pre-operative values: the tool estimates risk and suggests plan.</p>
<div class="calc" data-calc="hbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic/severe: IV ${dr("calcium_gluconate")} bolus then infusion.${r(1,2)}</li><li>Oral elemental calcium (up to 6–12 g/day in divided doses) with ${dr("calcitriol")} 1–4 µg/day.</li><li>Correct magnesium (${dr("magnesium_sulfate")}).</li><li>Phosphate only if severely low; prevention with pre-op calcitriol.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Watch for hypercalcaemia as bones fill — taper calcium and calcitriol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis: adjust dialysate calcium.</li><li>Graves thyroidectomy: similar mechanism.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Calcium 1.6 with tetany day 3", "IV calcium infusion, ECG"],["Calcium won't rise despite infusion", "Check magnesium"],["Weeks of high calcium needs", "Continue; bones remineralising"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, laryngospasm, arrhythmia, prolonged admission.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium and ALP weekly then monthly until stable.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypocalcaemia after parathyroidectomy", [F.s("PTH, phosphate, Mg"), F.a, F.d("Low phosphate and PTH not low?"), F.b([["Yes", F.e("Hungry bone: IV Ca, calcitriol, Mg")], ["No", F.e("Hypoparathyroidism pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharge day 1 in high-risk patient", "Delayed tetany", "Monitor 3–4 days"],["Ignoring magnesium", "Refractory hypocalcaemia", "Check Mg"],["Aggressive phosphate", "Precipitation", "Replace only if severe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Electrolytes typically low?", "Calcium, phosphate, magnesium.")}
${qa("Intern/MO", "Best predictor?", "High preoperative ALP (and PTH).")}
${qa("Specialist", "How to distinguish from hypoparathyroidism?", "Low phosphate, PTH not suppressed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hungry bone syndrome after parathyroidectomy for secondary HPT (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12525365/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Predictors of hungry bone syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12608480/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, risk factors, electrolytes", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Definition, doses, prevention, monitoring", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hbscalc"]], "qc")}
` }
]
});
