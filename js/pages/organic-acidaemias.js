/* Organic acidaemias (propionic and methylmalonic acidaemia) — NEW (batch N-392, 22 Dec 2026). Related: inborn-errors-metabolism, hyperammonaemia, metabolic-acidosis, floppy-infant, biotinidase-deficiency, neonatal-thrombocytopenia, feeding-difficulties-child, epilepsy-child, cerebral-palsy, developmental-regression. Sources (search summaries): European MMA/PA guidelines (Baumgartner et al. 2014, s13023-014-0130-8; Forny et al. 2021 revision, PMC8252715); PMC6282273 (emergency principles, calories 100–120 kcal/kg/day, ammonia thresholds); BIMDG propionic acidaemia emergency guideline (age-based glucose polymer regimens). Clinical presentation, laboratory pattern, drug doses (carnitine, carglumic acid, benzoate), dialysis thresholds, B12 test, long-term care and complications recalled, marked. Calculator: orgacalc. */
registerPage({
id: "organic-acidaemias",
title: "Organic acidaemias (propionic and methylmalonic acidaemia)",
subtitle: "European MMA/PA guideline 2014 and 2021 revision, BIMDG emergency regimens and reviews (via search summary): acute decompensation is a metabolic emergency — IV calories as glucose and lipid to promote anabolism (infants 100–120 kcal/kg/day), carnitine to remove organic acid esters, correct acidosis; hyperammonaemia over 75 µmol/L with symptomatic decompensation, over 200 µmol/L with impaired consciousness; BIMDG emergency glucose polymer regimens by age (10% for infants up to 1 year, then 15%, 20%, 25%). Recalled: autosomal recessive; neonatal onset after a few normal days — poor feeding, vomiting, lethargy, hypotonia, coma, \"septic-looking\" baby; high anion gap metabolic acidosis, ketosis/ketonuria in neonate (abnormal), hyperammonaemia, neutropenia/thrombocytopenia, hypoglycaemia or hyperglycaemia, raised lactate; diagnosis — plasma ammonia, blood gas, plasma acylcarnitines (raised C3), urine organic acids, then enzyme/genes; emergency — stop protein (24–48 h max), IV glucose 10% at about 1.5× maintenance with insulin if hyperglycaemic, start lipid, L-carnitine 100 mg/kg IV, carglumic acid for hyperammonaemia, sodium benzoate, haemodialysis/haemofiltration if ammonia over 250–500 or rising; MMA — vitamin B12 (hydroxocobalamin) responsiveness test; metronidazole cycles reduce gut propionate; long-term — protein-restricted diet with special formula, carnitine, sick-day plan; complications — cardiomyopathy and long QT (PA), chronic kidney disease (MMA), basal ganglia stroke, pancreatitis, optic atrophy; liver/kidney transplant options.",
age: "Newborns (classic), also infants and children with episodic crises; rarely adults", specs: ["paeds","neo","nicu","picu"],
keywords: ["propionic acidaemia","methylmalonic acidaemia","organic acidemia","organic aciduria","high anion gap acidosis newborn","hyperammonaemia newborn","metabolic crisis child","carnitine","acylcarnitine c3","sick day regimen metabolic"],
related: ["inborn-errors-metabolism","hyperammonaemia","metabolic-acidosis","floppy-infant","biotinidase-deficiency","neonatal-thrombocytopenia","feeding-difficulties-child","epilepsy-child","cerebral-palsy","developmental-regression"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn who feeds well for a few days and then vomits, becomes floppy, drowsy and breathes fast, with a severe high anion gap metabolic acidosis, ketones and raised ammonia, may have an organic acidaemia (propionic or methylmalonic); check ammonia and blood gas immediately, stop protein, give IV 10% glucose at high rate (with insulin if glucose rises) plus lipid and IV carnitine, treat hyperammonaemia (carglumic acid, sodium benzoate, dialysis if very high), and call the metabolic team — every hour of high ammonia damages the brain.${r(1,2)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Sepsis.</p></div>
<div><h4>Labs</h4><p>Acidosis, NH₃, ketones.</p></div>
<div><h4>Stop</h4><p>Protein.</p></div>
<div><h4>Give</h4><p>IV glucose + lipid.</p></div>
<div><h4>Plus</h4><p>Carnitine.</p></div>
<div><h4>NH₃ high</h4><p>Dialysis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborns with "sepsis" who do not improve, or with unexplained acidosis and ketones, need an ammonia level (on ice, analysed within 30 minutes) at JDWNRH or regional referral hospitals; start stopping protein and IV 10% dextrose at once, give carnitine if available, and seek metabolic advice by telephone from referral centres abroad; dried blood spots for acylcarnitines can be sent abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Each occurs in roughly 1 in 50,000–100,000 births; more common with consanguinity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defects in propionyl-CoA carboxylase (PA) or methylmalonyl-CoA mutase/B12 metabolism (MMA) block breakdown of certain amino acids, odd-chain fats and gut propionate; toxic organic acids cause acidosis, inhibit the urea cycle (hyperammonaemia) and mitochondria, and suppress bone marrow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Emergency glucose concentrations and calorie targets vary by age band and centre protocols; follow the local metabolic team's regimen.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Neonatal: normal at birth, then poor feeding, vomiting, lethargy, hypotonia, tachypnoea, seizures, coma.</li><li>Later onset: episodic vomiting, ataxia, encephalopathy with illness or high protein; failure to thrive, developmental delay.</li><li>Labs: high anion gap acidosis, ketonuria, high ammonia, neutropenia, thrombocytopenia, hypo-/hyperglycaemia, high lactate.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Neonatal sepsis", "Cultures positive; acidosis without big ketosis or ammonia rise"],["Urea cycle disorder", "Very high ammonia, respiratory alkalosis, no ketoacidosis"],["Maple syrup urine disease", "Sweet odour, high leucine"],["Fatty acid oxidation disorder", "Hypoketotic hypoglycaemia"],["Congenital lactic acidosis", "Very high lactate, normal ammonia"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urgent: blood gas, anion gap, glucose, ammonia, lactate, urine ketones, blood count, electrolytes, liver tests.</li><li>Plasma acylcarnitines (C3 raised), plasma amino acids, urine organic acids — save samples before treatment if possible but never delay treatment.</li><li>Plasma total homocysteine and B12 (cobalamin defects); enzyme/gene testing.</li></ul>
` },

{ id: "staging", title: "Organic acidaemia tool", html: `
<p>Enter weight and ammonia: the tool gives emergency fluid, carnitine and escalation steps.</p>
<div class="calc" data-calc="orgacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop protein (for no more than 24–48 h); IV 10% glucose at about 1.5 times maintenance (infants about 8–10 mg/kg/min); insulin if glucose over about 10–12 mmol/L; add IV lipid.${r(1,2)}</li><li>IV L-carnitine 100 mg/kg/day; correct acidosis carefully; treat dehydration and infection.</li><li>Hyperammonaemia: carglumic acid, sodium benzoate; haemodialysis/haemofiltration if ammonia over about 250–500 µmol/L or rising/encephalopathic.</li><li>MMA: test B12 responsiveness (IM hydroxocobalamin 1 mg daily); ${dr("metronidazole")} short courses reduce gut propionate.</li><li>Reintroduce protein gradually within 24–48 h; long-term protein-restricted diet with metabolic formula, carnitine, written emergency (sick-day) plan.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ondansetron")} for vomiting (check QT in PA); avoid valproate (worsens hyperammonaemia) and prolonged fasting; avoid steroids where possible (catabolic).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: highest risk of brain injury — dialysis access early.</li><li>Children with PA: yearly ECG and echo (cardiomyopathy, long QT).</li><li>MMA: monitor kidney function; transplantation options.</li><li>Pregnancy in affected women: specialist metabolic and obstetric care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ammonia 600 µmol/L, no dialysis on site", "Glucose, carnitine, benzoate/carglumic acid if available; urgent transfer for dialysis"],["Known PA child with gastroenteritis", "Start sick-day regimen; IV glucose if vomiting"],["'Sepsis' baby not improving on antibiotics", "Ammonia and blood gas now"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Brain injury (basal ganglia stroke), developmental delay, seizures, cardiomyopathy and arrhythmia (PA), chronic kidney disease (MMA), pancreatitis, optic atrophy, death in crisis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Metabolic clinic: growth, diet, amino acids, carnitine, kidney/heart monitoring, development, emergency letter updated yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sick neonate with acidosis", [F.s("Gas, anion gap, ammonia, ketones"), F.a, F.d("High ammonia or ketoacidosis?"), F.b([["Yes", F.e("Stop protein, IV glucose + lipid, carnitine; metabolic team")], ["No", F.e("Sepsis/other work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not measuring ammonia in a 'septic' neonate", "Brain damage", "Ammonia in every sick neonate"],["Low glucose infusion rate", "Ongoing catabolism", "High-rate 10% glucose + insulin"],["Prolonged protein stop", "Catabolism, worsening", "Reintroduce within 24–48 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key acid–base finding?", "High anion gap metabolic acidosis with ketosis.")}
${qa("Intern/MO", "First emergency steps?", "Stop protein, IV 10% glucose high rate, lipid, carnitine, check ammonia.")}
${qa("Specialist", "Acylcarnitine marker for PA/MMA?", "Raised propionylcarnitine (C3).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Forny P et al. Guidelines for MMA and PA: first revision, 2021 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8252715" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Organic acidaemia emergency management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6282273" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Emergency principles, calories, ammonia levels", "<span class='warn'>Search summary</span>", "Guidelines/review"],["Drug doses, dialysis thresholds, long-term care", "<span class='warn'>Recalled</span>", "Specialist review"],["Calculator", "<span class='pass'>Tested</span>", "orgacalc"]], "qc")}
` }
]
});
