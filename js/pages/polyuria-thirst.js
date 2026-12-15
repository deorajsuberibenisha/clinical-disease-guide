/* Polyuria and excessive thirst in adults: an approach (diabetes insipidus vs primary polydipsia) — NEW (batch N-114, 14 Dec 2026).
   Related: dm-adult, dka-adult, pituitary-disorders, calcium-adult, potassium-adult, sodium-adult, bipolar-adult, ckd-adult, bph-adult.
   Sources read: Merck Manual Professional, Polyuria (Oct 2026: > 3 L/day; distinguish from frequency; solute diuresis — diabetes, SGLT2i,
   recovering AKI; water diuresis; without diabetes/diuretics commonest are primary polydipsia, AVP deficiency, AVP resistance; lithium,
   cidofovir, foscarnet, ifosfamide, hypercalcaemia, hypokalaemia; red flags — abrupt onset, first years of life, night sweats/cough/weight loss
   with smoking, psychiatric disorder; tests — glucose, electrolytes, calcium, serum/urine osmolality; urine osm < 100 in psychogenic
   polydipsia; water deprivation under close supervision; > 700 mOsm normal; AVP deficiency responds to vasopressin, resistance does not).
   Bhutan STG 2024: no diabetes insipidus section (checked). NEML 2025: desmopressin tablet (checked). Marked: sodium interpretation, urine
   osm ≥ 300 solute, Bhutan context (expert/local). No image used. */
registerPage({
id: "polyuria-thirst",
title: "Polyuria and excessive thirst in adults",
subtitle: "A patient who drinks and passes huge amounts of urine most often has diabetes. When glucose is normal, the answer is usually a drug (diuretic, lithium), high calcium, or habit drinking — and rarely diabetes insipidus. Measuring the volume, sodium and urine concentration sorts it out.",
age: "Adults (red flags in children)", specs: ["medicine", "endo", "neph"],
keywords: ["polyuria", "polydipsia", "excessive thirst", "passing lots of urine", "diabetes insipidus", "arginine vasopressin deficiency", "nephrogenic diabetes insipidus", "primary polydipsia", "psychogenic polydipsia", "water deprivation test", "lithium polyuria", "nocturia"],
related: ["dm-adult", "dka-adult", "pituitary-disorders", "calcium-adult", "potassium-adult", "sodium-adult", "bipolar-adult", "ckd-adult", "bph-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Polyuria = urine <b>&gt; 3 L/day</b>; first separate it from frequency (Merck).${r(1)} Commonest: <b>diabetes, diuretics</b>; otherwise primary polydipsia, AVP deficiency (cranial DI) or AVP resistance (nephrogenic DI — lithium, hypercalcaemia, hypokalaemia) (Merck).${r(1)} Urine osm &lt; 100 → primary polydipsia; water deprivation test only under <b>close supervision</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 3 L/day.</p></div>
<div><h4>First</h4><p>Glucose.</p></div>
<div><h4>Then</h4><p>Ca, K, Na.</p></div>
<div><h4>Drugs</h4><p>Lithium.</p></div>
<div><h4>Osm</h4><p>&lt; 100 drinking.</p></div>
<div><h4>Test</h4><p>Supervised.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on diabetes insipidus ${r(2)}. Desmopressin tablets are on the NEML ${r(2)}. Water deprivation testing should be done only at JDWNRH or a regional referral hospital ${LB.loc()}. Undiagnosed diabetes is the commonest cause in Bhutanese adults ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `
${tbl(["Group", "Causes"], [
["Solute diuresis", "Diabetes, SGLT2 inhibitors, recovering AKI, saline"],
["Drugs", "Diuretics, lithium"],
["AVP resistance (nephrogenic DI)", "Lithium, hypercalcaemia, hypokalaemia, sickle cell, amyloid, Sjögren"],
["AVP deficiency (cranial DI)", "Head injury, pituitary surgery/tumour, infiltration"],
["Primary polydipsia", "Psychiatric illness, habit"]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Water balance (Merck)", [F.e("ADH (AVP) concentrates urine in collecting duct"), F.a, F.b([["No ADH", F.e("Cranial DI")], ["Kidney resistant", F.e("Nephrogenic DI")]]), F.a, F.e("Large volumes of dilute urine → thirst")])}
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Diagnosis of DI", "Water deprivation", "Copeptin stimulation tests", "Water deprivation where available (Merck); copeptin " + LB.exp()]])}
` },

{ id: "presentation", title: "History", html: `
<ul>
<li>Measured intake and output; night-time thirst (drinking from taps at night suggests DI) ${LB.exp()}.</li>
<li>Diabetes symptoms, drugs, head injury, psychiatric history, cancer (Merck) ${r(1)}.</li>
<li>Red flags: abrupt onset, early childhood, night sweats/cough/weight loss in smoker (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Polyuria vs frequency", html: `
${tbl(["Feature", "Polyuria", "Frequency"], [
["Total volume", "> 3 L", "Normal"],
["Void size", "Large", "Small"],
["Causes", "As above", "UTI, overactive bladder, prostate, pregnancy"]])}
` },

{ id: "invest", title: "Investigations (Merck)", html: `
${tbl(["Test", "Purpose"], [
["24-h urine volume", "Confirm"],
["Glucose, HbA1c", "Diabetes"],
["Na, K, calcium, creatinine", "Electrolyte causes"],
["Serum + urine osmolality", "Dilute urine?"],
["Water deprivation + desmopressin", "DI type (supervised)"],
["MRI pituitary", "Cranial DI"]])}
` },

{ id: "staging", title: "Polyuria tool", html: `
<p>Enter measurements and tick features: the tool points to the likely cause (Merck).</p>
<div class="calc" data-calc="polyuriachk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat diabetes, correct calcium/potassium, review drugs (Merck).</li>
<li>Primary polydipsia: gradual fluid restriction; treat psychiatric illness (Merck).</li>
<li>Cranial DI: ${dr("desmopressin")} — specialist; risk of hyponatraemia ${LB.exp()}.</li>
<li>Nephrogenic DI: stop offending drug if possible; thiazide, low-salt diet (specialist) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("desmopressin"), "Cranial DI", "Check sodium " + LB.exp()],
["Thiazide", "Nephrogenic DI", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["On lithium", "Monitor renal function, urine volume (see bipolar-adult)"],
["Pregnancy", "Transient DI from placental vasopressinase " + LB.exp()],
["Children", "Red flag; refer (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Thirsty 45-year-old, glucose 18", "Diabetes"],
["Patient on lithium passing 6 L/day", "Nephrogenic DI — specialist"],
["Schizophrenia, Na 129, urine osm 80", "Primary polydipsia"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Hypernatraemia (DI with no access to water)", LB.exp()],
["Hyponatraemia (polydipsia, desmopressin)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Sodium checks on desmopressin ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Polyuria", [F.s("> 3 L/day?"), F.a, F.b([["No", F.e("Frequency")], ["Yes", F.d("Glucose high?")]]), F.a, F.b([["Yes", F.e("Diabetes")], ["No", F.e("Ca, K, Na, osmolality → DI vs polydipsia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not measuring volume", "Frequency mislabelled", "24-h collection"],
["Unsupervised water deprivation", "Dangerous hypernatraemia", "Supervise"],
["Forgetting calcium", "Missed cancer", "Check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of polyuria?", "> 3 L/day (Merck).")}
${qa("Intern/MO", "Drug causing nephrogenic DI?", "Lithium (Merck).")}
${qa("Specialist", "Urine osmolality in primary polydipsia?", "< 100 mOsm/kg (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Polyuria (Oct 2026). <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/symptoms-of-genitourinary-disorders/polyuria" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck polyuria", "<span class='pass'>Read directly</span>", "Causes, tests, red flags"],
["Bhutan STG/NEML", "<span class='pass'>Checked</span>", "No DI section; desmopressin"],
["Sodium interpretation, treatment", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "polyuriachk"]], "qc")}` }
]
});
