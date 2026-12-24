/* Blood gas interpretation (arterial and venous) — NEW (batch N-353, 22 Dec 2026). Related: metabolic-acidosis, metabolic-alkalosis, acute-respiratory-failure, lactate-interpretation, dka-adult, copd-adult, sepsis-adult, hypoxaemia-approach, dysfunctional-breathing, ckd-electrolytes. Sources (search summaries): Luks AM ABG primer (University of Washington MED 610 — confirm arterial sample, check consistency with chemistry, primary disorder, compensation); LITFL blood gas interpretation (pH, pCO2, HCO3 sequence); SAFP 2025 CLEAR framework (scielo — compensation adequacy; VBG reliable for pH/HCO3, not oxygenation); ATS Kaufman ABG six-step anion-gap guide; PMC9416819 (venous TCO2 2–4 mM above arterial HCO3; substitution in critical care errant); Winters formula 1.5 × HCO3 + 8 ± 2; OTC teaching handout (stepwise methods may miss mixed disorders); PMC5873626, PMC2936733. Other compensation rules, A-a gradient, unit conversion recalled, marked. Calculator: bgascalc. */
registerPage({
id: "blood-gas-interpretation",
title: "Blood gas interpretation (arterial and venous)",
subtitle: "A stepwise reading of a blood gas: check the sample and clinical context, look at pH, find the primary disorder from pCO2 and bicarbonate, check compensation (Winters formula for metabolic acidosis: expected pCO2 = 1.5 × HCO3 + 8 ± 2), then calculate the anion gap and delta ratio (via search summary). Via search summary: A venous gas gives useful pH and bicarbonate but not oxygenation; venous total CO2 runs 2–4 mmol/L above arterial bicarbonate; Stepwise methods can miss complex mixed disorders; Recalled: Compensation rules: metabolic alkalosis pCO2 rises 0.7 per 1 mmol/L HCO3 rise; acute respiratory acidosis HCO3 rises 1 per 10 mmHg pCO2 rise, chronic 3.5–4; A-a gradient for hypoxaemia; Use kPa × 7.5 to convert to mmHg;",
age: "All ages (adult values shown)", specs: ["medicine","emerg","resp","picu"],
keywords: ["arterial blood gas","ABG interpretation","venous blood gas","acid-base","Winters formula","anion gap","delta ratio","respiratory acidosis","respiratory alkalosis","metabolic compensation","A-a gradient","mixed acid-base disorder"],
related: ["metabolic-acidosis","metabolic-alkalosis","acute-respiratory-failure","lactate-interpretation","dka-adult","copd-adult","sepsis-adult","hypoxaemia-approach","dysfunctional-breathing","ckd-electrolytes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Read every blood gas in the same order — clinical picture, pH (acidaemia below 7.35, alkalaemia above 7.45), the primary process from pCO2 and bicarbonate, whether compensation is appropriate (Winters formula for metabolic acidosis), then anion gap (corrected for albumin) and delta ratio to uncover mixed disorders — and use a venous gas for pH, bicarbonate and lactate but an arterial gas when oxygenation or precise pCO2 matters.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Step 1</h4><p>pH.</p></div>
<div><h4>Step 2</h4><p>CO2 vs HCO3.</p></div>
<div><h4>Step 3</h4><p>Compensation.</p></div>
<div><h4>Winters</h4><p>1.5×HCO3+8±2.</p></div>
<div><h4>Step 4</h4><p>Anion gap.</p></div>
<div><h4>VBG</h4><p>pH, HCO3 OK.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many district hospitals have point-of-care gas analysers; a venous gas is adequate for DKA and sepsis follow-up, saving painful arterial punctures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Core acute-care skill ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Henderson-Hasselbalch: pH depends on HCO3/pCO2 ratio.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Stepwise vs physicochemical (Stewart) approach.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Depend on cause: Kussmaul breathing, drowsiness, tetany.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lab error, venous sample labelled arterial, delayed analysis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Gas, electrolytes, albumin, lactate, ketones, glucose, renal function, osmolality.</li></ul>
` },

{ id: "staging", title: "Blood gas tool", html: `
<p>Enter values: the tool works through the steps.</p>
<div class="calc" data-calc="bgascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Bicarbonate only in selected severe acidosis; oxygen to target saturations.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>COPD: chronic compensated respiratory acidosis.</li><li>Pregnancy: normal pCO2 lower (~4 kPa).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["pH normal, CO2 and HCO3 both abnormal", "Mixed disorder"],["High AG, delta ratio > 2", "Plus metabolic alkalosis"],["pCO2 rising on oxygen", "Hypercapnic failure — NIV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misinterpretation leads to wrong treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat after interventions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blood gas", [F.s("pH"), F.a, F.d("Primary: CO2 or HCO3?"), F.b([["HCO3", F.e("Metabolic — Winters, anion gap")], ["CO2", F.e("Respiratory — acute vs chronic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring compensation", "Missed mixed", "Winters formula"],["Uncorrected anion gap", "Missed acidosis", "Correct for albumin"],["VBG for oxygenation", "Misleading", "SpO2 or ABG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Winters formula?", "pCO2 = 1.5 × HCO3 + 8 ± 2.")}
${qa("Intern/MO", "VBG good for?", "pH, HCO3, lactate.")}
${qa("Specialist", "Delta ratio > 2?", "Concurrent metabolic alkalosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ABG primer (via search summary). <a href="https://courses.washington.edu/med610/abg/abg_primer.html" target="_blank" rel="noopener">UW</a></li>
<li id="ref-2">ATS ABG interpretation (via search summary). <a href="https://thoracic.org/professionals/clinical-resources/critical-care/clinical-education/abgs.php" target="_blank" rel="noopener">ATS</a></li>
<li id="ref-3">Venous vs arterial review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9416819/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steps, Winters, VBG", "<span class='warn'>Search summary</span>", "Primers"],["Other rules", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bgascalc"]], "qc")}
` }
]
});
