/* Electrolyte and acid–base problems in chronic kidney disease — potassium, acidosis, phosphate/calcium (CKD-MBD), sodium/fluid; when to dialyse. NEW page (batch N-24, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Chronic kidney disease' (last updated Feb 2026: concentrating ability lost early, then excretion
   of phosphate, acid and potassium; sodium and water balance usually maintained — hyponatraemia/overload uncommon unless intake very restricted or
   excessive; heart failure from Na/water overload with poor cardiac reserve; potassium normal until advanced failure or high intake; drugs raising K —
   ACE inhibitors, ARBs, beta-blockers, NSAIDs, ciclosporin, tacrolimus, co-trimoxazole, pentamidine; calcitriol deficiency →
   hypocalcaemia; hyperphosphataemia; secondary hyperparathyroidism; renal osteodystrophy; moderate metabolic acidosis (HCO3 15–20) → muscle wasting,
   bone loss, faster CKD progression; treat to HCO3 >18 with oral sodium bicarbonate 1–2 g BD titrated, or fruit/vegetable alkaline diet; sodium <2 g/day;
   protein ~0.8 g/kg/day if eGFR <60; monitor Ca, PO4, PTH, 25-OH-D, ALP from G3a (KDIGO 2024); dietary phosphate 0.8–1 g/day; binders calcium acetate
   or sevelamer (non-calcium if hypercalcaemia, adynamic bone, vascular calcification); total calcium ≤2000 mg/day; vitamin D3/D2 to 25-OH-D 30–50 ng/mL;
   calcitriol or cinacalcet if PTH rising/very high (>9× ULN); dialysis when symptoms not controlled medically; pericarditis, encephalopathy, seizures in
   advanced CKD).
   Bhutan STG 2024 §6.6 AKI: dialysis for hyperkalaemia and pulmonary oedema; avoid nephrotoxins (gentamicin, NSAIDs); §6.7 CKD: antihypertensives, glucose
   control, calcium and vitamin D, iron and folic acid, refer for RRT evaluation. Acute hyperkalaemia regimen: see potassium-adult page (UKKA July 2026) —
   not repeated here. Classic urgent-dialysis indications (AEIOU) are standard teaching, partly in sources — marked. NEML: sodium bicarbonate tablets,
   calcium carbonate, calcitriol, sevelamer not individually checked — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ckd-electrolytes",
title: "Electrolyte Problems in Chronic Kidney Disease",
subtitle: "In CKD watch potassium (and the drugs that raise it), correct acidosis to bicarbonate above 18, control phosphate and calcium, limit salt — and know when it is time for dialysis",
age: "Adult", specs: ["neph", "medicine"],
keywords: ["CKD electrolytes", "hyperkalaemia CKD", "metabolic acidosis CKD", "sodium bicarbonate CKD", "hyperphosphataemia", "phosphate binders", "calcium acetate", "sevelamer", "CKD mineral bone disorder", "CKD-MBD", "secondary hyperparathyroidism", "renal osteodystrophy", "calcitriol", "fluid overload CKD", "indications for dialysis", "uraemia"],
related: ["ckd-adult", "aki-adult", "potassium-adult", "acidbase-adult", "calcium-adult", "sodium-adult", "dialysis-adult", "kidney-transplant-adult", "hf-adult", "dm-adult", "htn-adult", "ckd-child"],
updated: "26 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">As kidney function falls, the kidney loses its ability to excrete phosphate, acid and potassium. Sodium and water usually stay balanced until intake is extreme or the heart is weak ${r(1)}.</p>
<div class="glance">
<div><h4>Potassium</h4><p>Usually normal until advanced CKD — high K is often drug- or diet-driven ${r(1)}. Emergency: ${P("potassium-adult", "Potassium page")}.</p></div>
<div><h4>Acidosis</h4><p>HCO₃ 15–20 is typical; treat to &gt;18 with sodium bicarbonate or fruit/vegetables ${r(1)}.</p></div>
<div><h4>Phosphate/calcium</h4><p>From stage 3a monitor Ca, PO₄, PTH, vitamin D, ALP; diet, binders, vitamin D ${r(1)}.</p></div>
<div><h4>Dialysis</h4><p>Hyperkalaemia or pulmonary oedema not controlled, or uraemic symptoms despite treatment ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG: dialysis for hyperkalaemia and pulmonary oedema in AKI; in CKD give calcium and vitamin D, iron and folic acid, control BP and glucose, and refer to a specialist centre to assess for dialysis ${r(2)}. Haemodialysis is at JDWNRH and some regional hospitals ${LB.loc()} ${P("dialysis-adult", "Dialysis")}.</p>`)}
` },

{ id: "overview", title: "The problems", html: `
${tbl(["Problem", "Key facts " + r(1)], [
["Hyperkalaemia", "Late in CKD; triggered by ACEi/ARB, beta-blockers, NSAIDs, co-trimoxazole, ciclosporin/tacrolimus, high-K diet; potassium-sparing diuretics " + LB.exp("NOT IN EXTRACT") + ""],
["Metabolic acidosis", "HCO₃ 15–20; causes muscle wasting, bone loss, faster CKD progression"],
["Hyperphosphataemia", "Reduced excretion; linked to cardiovascular risk"],
["Hypocalcaemia, high PTH", "Low calcitriol; secondary hyperparathyroidism; renal osteodystrophy"],
["Sodium and water", "Usually balanced; overload with high intake or heart failure; hyponatraemia uncommon"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Falling GFR", [F.s("Lose concentrating ability early"), F.a, F.s("Then phosphate, acid and potassium excretion fall"), F.a, F.s("Low calcitriol → low Ca → high PTH → bone disease"), F.a, F.e("Acidosis + high PO₄ accelerate bone and vascular damage")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Bicarbonate target", "&gt;18 mmol/L (Merck) " + r(1) + ". UK Kidney Association 2026: give bicarbonate in CKD when the level is under 22 mmol/L " + r(3)],
["Binder choice", "Non-calcium (sevelamer) if hypercalcaemia, adynamic bone or vascular calcification; calcium total ≤2000 mg/day " + r(1)],
["PTH target in G3a–5 (not on dialysis)", "Optimal level unknown; treat if rising or &gt;9× ULN " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Often none — found on routine bloods ${r(1)}.</li>
<li>Hyperkalaemia: weakness, palpitations, ECG changes ${P("potassium-adult", "Potassium")}.</li>
<li>Overload: oedema, breathlessness, high BP ${r(1)}.</li>
<li>Advanced uraemia: itching (phosphate), cramps, neuropathy, pericarditis, encephalopathy, seizures ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 60-year-old with diabetic CKD (eGFR 22) on enalapril has K 6.0, HCO₃ 16, phosphate 2.1 mmol/L and itching. → K 6.0 is moderate: ECG now and repeat K within a day ${r(3)}; stop enalapril and any NSAID for now and review diet; sodium bicarbonate 1 g BD; phosphate diet + binder; check Ca, PTH, vitamin D; nephrology referral for dialysis planning ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Other causes to consider", html: `
${tbl(["Finding", "Also think of"], [
["High K", "Haemolysed sample, AKI on CKD, drugs " + P("aki-adult", "AKI")],
["Acidosis with high anion gap", "DKA, lactic acidosis, poisoning " + P("acidbase-adult", "Acid–base")],
["Low Na", "Excess water intake, diuretics, heart failure " + P("sodium-adult", "Sodium")],
["High Ca", "Too much calcium binder/vitamin D, tertiary hyperparathyroidism " + P("calcium-adult", "Calcium")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Electrolytes, urea, creatinine/eGFR, bicarbonate, calcium, phosphate, FBC ${r(1)}.</li>
<li>From stage 3a: PTH, 25-OH vitamin D, alkaline phosphatase ${r(1)}.</li>
<li>ECG if K high ${P("potassium-adult", "Potassium")}.</li>
</ul>
` },

{ id: "staging", title: "CKD electrolyte check", html: `<div class="calc" data-calc="ckdlytes"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Potassium ${r(1)}</h3><ul><li>Review drugs (ACEi/ARB, NSAIDs, co-trimoxazole; spironolactone ${LB.exp("NOT IN EXTRACT")}) and diet; acute hyperkalaemia per ${P("potassium-adult", "Potassium page")}.</li><li>5.5–5.9: repeat within 3 days. 6.0–6.4: repeat within 1 day, with an ECG. 6.5 or more, ECG change or unwell: hospital now ${r(3)}.</li><li>Binders for lasting high K: the UK now uses sodium zirconium cyclosilicate or patiromer and no longer suggests calcium polystyrene ${r(3)}. Calcium polystyrene is the only one on the Bhutan list, so use it with that in mind.</li></ul>
<h3>Acidosis ${r(1)}</h3><ul><li>Sodium bicarbonate 1–2 g orally twice daily, titrated to HCO₃ &gt;18, unless sodium overload; or more fruit and vegetables.</li></ul>
<h3>Phosphate and calcium ${r(1)} ${r(2)}</h3>
<ul>
<li>Dietary phosphate 0.8–1 g/day; binders: calcium acetate/carbonate or sevelamer; keep total calcium ≤2000 mg/day.</li>
<li>Vitamin D (cholecalciferol/ergocalciferol) to 25-OH-D 30–50 ng/mL if no high Ca/PO₄; calcitriol or cinacalcet if PTH keeps rising (specialist).</li>
<li>STG: calcium and vitamin D supplements in CKD.</li>
</ul>
<h3>Sodium and fluid ${r(1)}</h3><ul><li>Salt &lt;2 g/day sodium if overload, high BP or heart failure; diuretics per ${P("ckd-adult", "CKD")}.</li></ul>
<h3>Dialysis ${r(1)} ${r(2)}</h3><ul><li>When hyperkalaemia, acidosis, fluid overload/pulmonary oedema or uraemic complications (pericarditis, encephalopathy) cannot be controlled medically ${LB.exp("AEIOU LIST")} ${P("dialysis-adult", "Dialysis")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Sodium bicarbonate (oral)", "Acidosis, 1–2 g BD titrated " + r(1), "Watch sodium/fluid"],
["Calcium acetate / carbonate", "Phosphate binder " + r(1), "Total Ca ≤2000 mg/day"],
["Sevelamer", "Non-calcium binder " + r(1), "If high Ca, calcification"],
["Cholecalciferol / ergocalciferol", "Vitamin D deficiency " + r(1), "Target 30–50 ng/mL"],
["Calcitriol, cinacalcet", "Rising/very high PTH " + r(1), "Specialist"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Diabetes:</b> commonest CKD cause; type 4 RTA-like high K with ACEi ${LB.exp("RTA NOT IN SOURCE")} ${P("dm-adult", "Diabetes")}.</li>
<li><b>Heart failure:</b> overload risk; K rises with ACEi + MRA ${r(1)} ${P("hf-adult", "Heart failure")}.</li>
<li><b>Children:</b> see ${P("ckd-child", "CKD in children")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["K 6.8 with ECG changes in CKD 5", "Emergency treatment now, then dialysis " + r(2) + " " + P("potassium-adult", "Potassium")],
["Bicarbonate makes legs swell", "Sodium overload — reduce dose, use diet (fruit/veg), diuretic " + r(1)],
["Ca high on calcium binder", "Switch to non-calcium binder, review vitamin D " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Arrhythmia (K), muscle wasting and bone disease (acidosis), renal osteodystrophy, vascular calcification and cardiovascular events (phosphate), heart failure (overload), itching, pericarditis, encephalopathy ${r(1)}.</p>` },

{ id: "followup", title: "Monitoring", html: `<ul><li>Electrolytes, bicarbonate, Ca, PO₄ regularly by CKD stage; PTH, vitamin D, ALP from G3a ${r(1)} ${LB.exp("INTERVALS")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("CKD bloods", [F.d("K high?"), F.a, F.b([["≥6.5 or ECG change", F.s("Emergency — potassium page")], ["6.0–6.4", F.s("ECG; drugs, diet; repeat within 1 day")], ["5.5–5.9", F.s("Drugs, diet; repeat within 3 days")]]), F.a, F.s("HCO₃ &lt;18 → bicarbonate / fruit-veg"), F.a, F.s("PO₄ high → diet, binder; Ca/PTH/vit D"), F.a, F.e("Not controllable → dialysis planning")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["NSAIDs for pain in CKD", "Raise K, worsen kidney function", "Avoid " + r(2)],
["Ignoring low bicarbonate", "Bone loss, faster progression", "Treat to &gt;18 " + r(1)],
["Unlimited calcium binders", "Calcium load, calcification", "≤2000 mg/day total " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Bicarbonate target in CKD (Merck)?", "Above 18 mmol/L.")}
${qa("Intern/MO", "Name three drugs that raise potassium in CKD.", "ACE inhibitors/ARBs, NSAIDs, co-trimoxazole (also beta-blockers, ciclosporin/tacrolimus, pentamidine).")}
${qa("Registrar", "When to start monitoring PTH and vitamin D in CKD?", "From stage G3a (KDIGO 2024).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Chronic kidney disease. Last updated Feb 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/chronic-kidney-disease/chronic-kidney-disease" target="_blank" rel="noopener">merckmanuals.com</a> (cites KDIGO 2024).</li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §6.6 Acute kidney injury and §6.7 Chronic kidney disease.</li>
<li id="ref-3">UK Kidney Association. Clinical practice guideline: management of hyperkalaemia in adults, updated July 2026. <a href="https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf" target="_blank" rel="noopener">ukkidney.org (PDF)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck CKD", "<span class='pass'>Read</span>", "Feb 2026"], ["Bhutan STG AKI/CKD", "<span class='pass'>Read</span>", "Dialysis, Ca/vit D"], ["UKKA hyperkalaemia, July 2026", "<span class='pass'>Read</span>", "Potassium bands, recheck times, binders, bicarbonate"], ["KDIGO 2024 directly", "<span class='unv'>Not read</span>", "Via Merck"], ["NEML items (bicarbonate, binders)", "<span class='unv'>Not checked</span>", "Marked"], ["Calculator PO₄/Ca cut-offs (1.5, 2.1, 2.6)", "<span class='unv'>Usual lab ranges</span>", "Not from source"]], "qc")}` }
]
});
})();
