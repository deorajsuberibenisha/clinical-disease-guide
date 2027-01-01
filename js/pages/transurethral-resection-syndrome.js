/* Transurethral resection syndrome — NEW (batch N-459, 22 Dec 2026). Related: hyponatraemia-adult, spinal-anaesthesia, general-anaesthesia, metabolic-acidosis, aki-adult, sepsis-adult, arrhythmia-adult, prostatitis, prostate-cancer-adult, transfusion-associated-circulatory-overload. Sources (search summaries): LITFL TURP syndrome (fluid overload with iso-osmolar hyponatraemia from irrigation absorbed through venous sinuses; glycine, serine and ammonia rise; haemodilution; benzodiazepines for seizures and magnesium sometimes considered); BAUS trainees page (hypertonic saline for neurological manifestations only when osmolality is below 260 mOsmol/kg, raising sodium by no more than 10 to 12 mmol in 24 hours; glycine fluids used less often); WikEM (sodium below 120 mmol/L in severe cases; no definitive diagnostic criteria; supportive treatment best when caught early); PMC2980658 (3% saline to correct sodium and counteract osmotic diuresis; acute hyponatraemia so rapid correction less of a concern; bipolar cautery with isotonic saline as the most effective prevention; fluid deficit of 1 to 1.5 litres linked to a rise in neurological symptoms); teaching summary (hypertension, bradycardia and altered mental status; stop intravenous fluids and give furosemide 40 mg; avoid glycine-containing fluids). Secondary summaries only; no primary guideline returned. The diagnostic value of bradycardia with hypertension, the argument for regional anaesthesia because an awake patient reports early symptoms, the drivers of absorbed volume, fluid-deficit monitoring, and the acute-hyponatraemia correction rule recalled, marked. Calculator: turpcalc. */
registerPage({
id: "transurethral-resection-syndrome",
title: "Transurethral resection syndrome",
subtitle: "Reviews and specialty summaries (via search summary): the syndrome is fluid overload with iso-osmolar hyponatraemia caused by large volumes of irrigation fluid absorbed through open venous sinuses, and glycine absorption also raises glycine, serine and ammonia levels and causes haemodilution, with severe cases showing a serum sodium below 120 mmol/L; there are no definitive diagnostic criteria, so clinicians must maintain a high index of suspicion in any patient who becomes unwell after the procedure, and classic features include hypertension, bradycardia and altered mental status; treatment is mainly supportive and works best when the condition is caught early, with initial steps following airway, breathing and circulation principles, stopping intravenous fluids and giving intravenous furosemide 40 mg to promote diuresis, while hypertonic saline is used for severe cases, one source describing 3% saline as useful for correcting sodium and counteracting glycine- or sorbitol-driven osmotic diuresis and another saying it is indicated for neurological manifestations only when serum osmolality is below 260 mOsmol/kg, aiming to raise sodium by no more than 10 to 12 mmol in 24 hours, with rapid correction less of a concern than in chronic hyponatraemia because the fall is acute; seizures are treated with benzodiazepines and magnesium is sometimes considered; the most effective prevention is bipolar cautery, which allows irrigation with isotonic saline, glycine-based fluids are now used less often, fluids containing glycine can be toxic if infused in large amounts and should be avoided where possible, and a fluid deficit of 1 to 1.5 litres has been linked to a significant rise in neurological symptoms; much of this comes from secondary summaries, some with citation-needed tags, and no primary guideline with bipolar-resection hypertonic saline protocols was returned. Recalled: the single feature that makes this syndrome recognisable and that examiners most often get wrong is the BRADYCARDIA WITH HYPERTENSION, because every other cause of peri-operative collapse gives tachycardia with hypotension, so a restless, confused, nauseated patient part-way through a resection whose pulse is slowing and whose blood pressure is rising has this diagnosis until proved otherwise; the reason regional rather than general anaesthesia is preferred for these operations is precisely that an awake patient reports the earliest symptoms — restlessness, headache, nausea and visual disturbance — which under general anaesthesia are invisible until the patient is already in trouble, and this is the strongest practical argument for spinal anaesthesia here; the mechanism to hold in mind is that resection opens prostatic venous sinuses so the irrigation fluid enters the circulation directly, which is why the height of the irrigation bag, the duration of resection beyond about an hour, the weight of the gland and capsular perforation all drive the volume absorbed; the monitoring that prevents the syndrome is measuring the FLUID DEFICIT, the difference between irrigation run in and fluid recovered, and stopping when it reaches about a litre rather than waiting for symptoms; and the correction rule that matters is that this hyponatraemia is ACUTE, so the fear of osmotic demyelination should not delay hypertonic saline in a fitting or obtunded patient, while an asymptomatic patient needs only fluid restriction, furosemide and time.",
age: "Adults, mostly older men", specs: ["uro","surg","medicine"],
keywords: ["transurethral resection syndrome","turp syndrome","bradycardia with hypertension","glycine irrigation","acute dilutional hyponatraemia","fluid deficit one litre","bipolar resection with saline","spinal anaesthesia lets the patient warn you"],
related: ["hyponatraemia-adult","spinal-anaesthesia","general-anaesthesia","metabolic-acidosis","aki-adult","sepsis-adult","arrhythmia-adult","prostatitis","prostate-cancer-adult","transfusion-associated-circulatory-overload"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BRADYCARDIA WITH HYPERTENSION in a restless, confused patient during or after a resection is the signature — every other peri-operative collapse gives tachycardia with hypotension. Measure the FLUID DEFICIT and stop at about a litre. The hyponatraemia is ACUTE, so do not let fear of demyelination delay hypertonic saline in a fitting patient.${r(1,2)}</p>
<div class="glance">
<div><h4>Pulse</h4><p>Slow.</p></div>
<div><h4>Pressure</h4><p>High.</p></div>
<div><h4>Sodium</h4><p>Falling fast.</p></div>
<div><h4>Measure</h4><p>Fluid deficit.</p></div>
<div><h4>Prevent</h4><p>Bipolar, saline.</p></div>
<div><h4>Awake</h4><p>Patient warns you.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, prefer spinal anaesthesia for transurethral resection so the patient can report restlessness, headache, nausea and visual disturbance early. Ask theatre to record the fluid deficit and stop resecting at about a litre. Stop intravenous fluids, give ${dr("furosemide")} 40 mg, and use ${dr("hypertonic_saline")} for seizures or obtundation, treating fits with ${dr("diazepam")} or ${dr("lorazepam")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Absorption of irrigation fluid through open prostatic venous sinuses ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Resection opens venous sinuses, so irrigation fluid enters the circulation directly, producing volume overload and dilutional hyponatraemia; glycine adds serine and ammonia toxicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No definitive diagnostic criteria exist and hypertonic saline thresholds differ between sources.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Restlessness, headache, nausea and visual disturbance early in an awake patient.</li><li>BRADYCARDIA WITH HYPERTENSION, confusion, then seizures, pulmonary oedema and collapse.</li><li>Serum sodium falling acutely, below 120 mmol/L in severe cases, with haemodilution and raised ammonia where glycine was used.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Septic shock from urosepsis", "TACHYCARDIA with hypotension, fever"],["Haemorrhage", "Tachycardia, hypotension, falling haemoglobin"],["Bladder perforation", "Abdominal pain and distension, shoulder tip pain"],["Anaphylaxis", "Rash, bronchospasm, hypotension"],["Transfusion circulatory overload", "Transfusion given; similar overload picture"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urgent serum sodium and osmolality, glucose, urea and creatinine; ammonia where glycine irrigation was used.</li><li>Record the FLUID DEFICIT: irrigation run in minus fluid recovered.</li><li>Arterial blood gas, electrocardiogram, chest radiograph for pulmonary oedema.</li></ul>
` },

{ id: "staging", title: "Resection syndrome tool", html: `
<p>Enter sodium, fluid deficit, pulse and pressure: the tool grades severity and sets correction.</p>
<div class="calc" data-calc="turpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop the resection, stop intravenous fluids, and give ${dr("furosemide")} 40 mg intravenously.${r(1,2)}</li><li>${dr("hypertonic_saline")} for seizures or obtundation; one source restricts it to osmolality below 260 mOsmol/kg, aiming to raise sodium by no more than 10 to 12 mmol in 24 hours.</li><li>Treat seizures with ${dr("diazepam")} or ${dr("lorazepam")}; magnesium is sometimes considered.</li><li>Asymptomatic patients need only fluid restriction, diuresis and time.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid further hypotonic fluid; the hyponatraemia is dilutional, not sodium loss.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Large glands and resections over an hour: highest absorbed volumes.</li><li>Patients under general anaesthesia: early symptoms are invisible — monitor deficit and vital signs instead.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fitting with sodium 112 mmol/L", "Hypertonic saline now — the fall is acute"],["Deficit reaching a litre", "Stop resecting before symptoms appear"],["General anaesthesia", "Rely on deficit, pulse and pressure, not symptoms"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, cerebral oedema, pulmonary oedema, haemolysis, acute kidney injury, hyperammonaemic encephalopathy, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck sodium until stable; review the irrigation fluid and technique used.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unwell during or after transurethral resection", [F.s("Check pulse and pressure, sodium, osmolality and the fluid deficit; stop the resection and intravenous fluids"), F.a, F.d("Seizures, obtundation or sodium below 120 mmol/L?"), F.b([["Yes", F.e("Hypertonic saline, furosemide, benzodiazepine for fits, critical care")], ["No", F.e("Fluid restriction, furosemide, recheck sodium")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reading bradycardia as vagal", "The syndrome missed", "Bradycardia with hypertension is the signature"],["Waiting for symptoms", "Presentation is already late", "Stop at a litre of deficit"],["Fearing demyelination", "Treatment delayed in a fitting patient", "This hyponatraemia is acute"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which vital sign pattern is characteristic?", "Bradycardia with hypertension.")}
${qa("Intern/MO", "What is the fluid deficit?", "Irrigation run in minus fluid recovered.")}
${qa("Specialist", "What prevents the syndrome best?", "Bipolar resection with isotonic saline irrigation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">TURP syndrome (via search summary). <a href="https://litfl.com/turp-syndrome/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-2">Transurethral resection syndrome (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2980658" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism and glycine effects, absence of criteria, classic features, furosemide and hypertonic saline advice with osmolality threshold and correction rate, bipolar prevention, deficit of 1 to 1.5 litres", "<span class='warn'>Search summary</span>", "LITFL/BAUS/PMC"],["Diagnostic value of bradycardia with hypertension, argument for regional anaesthesia, drivers of absorbed volume, deficit monitoring, acute-hyponatraemia correction rule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "turpcalc"]], "qc")}
` }
]
});
