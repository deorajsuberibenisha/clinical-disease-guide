/* Phosphate disorders (hypophosphataemia and hyperphosphataemia) — NEW (batch N-165, 22 Dec 2026). Related: nutrition-adult, eating-disorders, alcohol-adult, dka-adult, ckd-adult, ckd-electrolytes, calcium-adult, magnesium-adult, potassium-adult, rhabdomyolysis, hyperparathyroidism, rickets-child, sam-child. Sources (search summaries): WA Country Health phosphate supplementation guideline: &lt; 0.3 mmol/L life-threatening — IV phosphate in monitored setting; avoid IV if hyperphosphataemia/hypocalcaemia risk or GFR &lt; 30. RCH Melbourne hypophosphataemia: 0.36 mmol/kg IV slowly, repeat to max 2 mmol/kg/day (70 mmol/day); monitor for over-correction (bradycardia, hypotension, arrhythmia). NHS Highland hypophosphataemia guideline: halve doses if eGFR &lt; 30; not for critical care. Uncontrolled series 50 mmol IV over 24 h effective; recurrence common (PMC). NHS refeeding syndrome guidance. Binder and dietary detail, causes list, oral dosing recalled, marked. Calculator: phoscalc. */
registerPage({
id: "phosphate-disorders",
title: "Phosphate disorders (hypophosphataemia and hyperphosphataemia)",
subtitle: "Low phosphate is common in refeeding, alcohol misuse, DKA treatment, sepsis and critical illness. Severe cases cause weakness, respiratory failure, heart failure, haemolysis and confusion. High phosphate is usually due to kidney disease, and also follows tumour lysis and rhabdomyolysis. Replace low phosphate orally, or IV when severe; manage high phosphate with diet, binders and dialysis.",
age: "Adults and children", specs: ["medicine","neph","endo"],
keywords: ["hypophosphataemia","hypophosphatemia","low phosphate","hyperphosphataemia","hyperphosphatemia","high phosphate","phosphate replacement","phosphate binder","refeeding hypophosphataemia","tumour lysis phosphate"],
related: ["nutrition-adult","eating-disorders","alcohol-adult","dka-adult","ckd-adult","ckd-electrolytes","calcium-adult","magnesium-adult","potassium-adult","rhabdomyolysis","hyperparathyroidism","rickets-child","sam-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Phosphate &lt; 0.3 mmol/L is life-threatening — IV replacement with monitoring;${r(1)} halve doses if eGFR &lt; 30;${r(3)} watch for overcorrection (hypocalcaemia, arrhythmia).${r(2)}</p>
<div class="glance">
<div><h4>Low causes</h4><p>Refeeding, alcohol, DKA.</p></div>
<div><h4>Severe</h4><p>&lt; 0.3 mmol/L.</p></div>
<div><h4>Oral</h4><p>Mild–moderate.</p></div>
<div><h4>IV</h4><p>Severe / symptomatic.</p></div>
<div><h4>High causes</h4><p>CKD, lysis.</p></div>
<div><h4>High Rx</h4><p>Diet, binders.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Health Service Standard 2019 lists serum phosphorus from 20-bed hospitals upwards; IV potassium/sodium phosphate may be limited — oral phosphate or milk (rich in phosphate) can help mild cases ${LB.loc()}. Check phosphate daily when re-feeding malnourished patients, alcohol-dependent patients and those with eating disorders ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Normal adult serum phosphate is ~0.8–1.5 mmol/L (2.5–4.5 mg/dL) ${LB.exp()}; children run higher.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Low: intracellular shift (insulin, refeeding, respiratory alkalosis), reduced intake/absorption (alcohol, antacids, vitamin D deficiency), renal loss (hyperparathyroidism, Fanconi). High: reduced excretion (CKD), cell lysis, excess intake (phosphate enemas), hypoparathyroidism.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IV dosing schemes differ (weight-based vs fixed 50 mmol/24 h).${r(2,4)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Low: weakness, failure to wean ventilation, heart failure, confusion, seizures, rhabdomyolysis, haemolysis; chronic — rickets/osteomalacia.</li><li>High: usually silent; hypocalcaemia (tetany), vascular calcification, itch in CKD.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypokalaemia/hypomagnesaemia (co-exist), myopathies, Guillain–Barré (weakness), pseudohyperphosphataemia (haemolysed sample, paraproteins).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Phosphate, calcium, magnesium, potassium, renal function, glucose; PTH and vitamin D if chronic.</li><li>Urine phosphate (fractional excretion) if renal loss suspected.</li></ul>
` },

{ id: "staging", title: "Phosphate calculator", html: `
<p>Enter phosphate, weight and eGFR: the tool grades severity and suggests replacement.</p>
<div class="calc" data-calc="phoscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cut-offs vary a little: MSD grades mild 0.65–0.81, moderate 0.32–0.65 and severe under 0.32 mmol/L.</li><li>Mild (0.6–0.8): diet, oral phosphate if ongoing loss.</li><li>Moderate (0.3–0.6): oral phosphate ~1 mmol/kg/day in divided doses (diarrhoea limits) ${LB.exp()}; IV if unable to take orally.</li><li>Severe (&lt; 0.3) or symptomatic: IV phosphate 0.3–0.5 mmol/kg over 6–12 h, max ~50 mmol per dose; recheck after each dose; halve in eGFR &lt; 30.${r(1,2,3)}</li><li>High phosphate: low-phosphate diet, binders with meals (calcium carbonate, sevelamer), treat cause, dialysis if severe with AKI.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Phosphate (oral/IV, plain text); ${dr("calcium_carbonate")} and ${dr("sevelamer")} as binders; ${dr("calcium_gluconate")} for symptomatic hypocalcaemia; ${dr("thiamine")} before refeeding.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Refeeding: start feed slowly, thiamine first, check phosphate, K, Mg daily for a week.</li><li>DKA: phosphate falls with insulin; replace only if &lt; 0.3 or symptomatic.</li><li>Children/SAM: careful slow refeeding (F-75).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Alcohol-dependent, day 3 of feeding, PO₄ 0.25, weak", "IV phosphate, slow feed, thiamine, check K/Mg"],["Dialysis patient PO₄ 2.6", "Diet, binder adherence, dialysis adequacy"],["Tumour lysis, PO₄ 3.0, Ca 1.6", "Fluids, renal team, avoid calcium unless symptomatic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, arrhythmias, haemolysis (low); metastatic calcification, hypocalcaemia (high or overcorrection).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck after each IV dose and daily during refeeding; CKD-MBD monitoring for chronic high phosphate.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal phosphate", [F.s("Check Ca, Mg, K, renal function"), F.a, F.d("Low &lt; 0.3 or symptomatic?"), F.b([["Yes", F.e("IV phosphate, monitored; recheck")], ["No", F.e("Oral replacement or treat high cause (diet, binders)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking phosphate when refeeding", "Refeeding death", "Daily bloods week 1"],["Full IV dose in CKD", "Hyperphosphataemia, hypocalcaemia", "Halve if eGFR &lt; 30"],["Ignoring Mg/K", "Persistent deficit", "Replace together"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic cause of severe hypophosphataemia?", "Refeeding syndrome.")}
${qa("Intern/MO", "Level needing IV phosphate?", "&lt; 0.3 mmol/L or symptomatic.")}
${qa("Specialist", "Two phosphate binders?", "Calcium carbonate, sevelamer.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WA Country Health Service. Phosphate supplementation in adults guideline (via search summary). <a href="https://www.wacountry.health.wa.gov.au/~/media/WACHS/Documents/About-us/Policies/Phosphate-Supplementation-in-Adults-Guideline.pdf?thn=0" target="_blank" rel="noopener">WACHS</a></li>
<li id="ref-2">Royal Children's Hospital Melbourne. Hypophosphataemia (via search summary). <a href="https://www.rch.org.au/clinicalguide/guideline_index/hypophosphataemia/" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-3">NHS Highland. Hypophosphataemia guidelines (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/adult-therapeutic-guidelines/fluid-and-electrolytes/treatment-of-low-electrolytes-guidelines/hypophosphataemia-guidelines/" target="_blank" rel="noopener">NHS Highland</a></li>
<li id="ref-4">IV phosphate regimen in refeeding hypophosphataemia (PMC2440847) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2440847" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Severity threshold, IV dosing, renal adjustment", "<span class='warn'>Search summary</span>", "WACHS/RCH/NHS"],["Oral dose, binders, causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "phoscalc"]], "qc")}
` }
]
});
