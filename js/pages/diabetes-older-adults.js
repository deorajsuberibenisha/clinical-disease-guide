/* Diabetes in older adults — NEW (batch N-216, 22 Dec 2026). Related: dm-adult, hypoglycaemia-adult, frailty, older-people-health, polypharmacy-deprescribing, dementia-adult, diabetic-kidney-disease, metformin-lactic-acidosis, prescribing-renal-hepatic, malnutrition-older. Sources (search summaries): ADA Standards of Care Section 13 Older Adults (2025 and 2026; PMC12690186; PMC12690168; PMID 39651977; PMC10725804 (2024); PMC9810468 (2023); NIDDK changes 2025; Diabetes &amp; Primary Care factsheet ADA 2026; John A Hartford Foundation resource; LinkedIn summary): individualised HbA1c and CGM goals by age, health and function; summary — ~7.0–7.5% healthy, &lt; 8.0% multiple chronic illnesses or mild cognitive impairment, complex/frail — avoid hypoglycaemia and symptomatic hyperglycaemia rather than strict target (to verify against ADA text); goals based on functional status, cognition, comorbidities, frailty, life expectancy; greater hypoglycaemia risk — ascertain at routine visits; polypharmacy, renal impairment, cognitive decline, irregular nutrition. Prevalence, drug choices, deintensification triggers, BP/statins, care homes recalled, marked. Calculator: dmoldcalc. */
registerPage({
id: "diabetes-older-adults",
title: "Diabetes in older adults",
subtitle: "Over a quarter of people aged over 65 have diabetes. Older adults are more prone to hypoglycaemia (impaired awareness, renal impairment, polypharmacy, erratic eating), falls, cognitive impairment, depression, frailty and functional decline, and treatment burden matters. ADA Standards (Section 13, 2025/2026) individualise targets by health status: Healthy (few comorbidities, intact cognition and function): HbA1c < 7.0–7.5%; Complex/intermediate (multiple chronic illnesses, mild–moderate cognitive impairment or ADL limitation): HbA1c < 8.0%; Very complex/poor health (end-stage illness, moderate–severe dementia, long-term care): avoid reliance on HbA1c, avoid hypoglycaemia and symptomatic hyperglycaemia; Screen annually for cognitive impairment, depression, falls, frailty and hypoglycaemia. Drug choice: metformin (reduce dose at eGFR 30–45; stop below 30). SGLT2 inhibitors and GLP-1 receptor agonists for cardiorenal benefit, if not frail or underweight, with caution for dehydration and weight loss. DPP-4 inhibitors are low-risk. Avoid sulfonylureas, especially glibenclamide; if needed use gliclazide or glipizide at low dose. Insulin: once-daily basal is simpler, and avoid sliding scales. Deintensify when hypoglycaemia occurs, HbA1c is below target on high-risk drugs, or health declines. Simplify regimens and match them to the patient's or carer's ability. Also treat BP (often < 130/80, individualised), statins by life expectancy, and the feet and eyes. In care homes: relaxed targets, regular meals, hypoglycaemia protocols.",
age: "Older adults (≥ 65)", specs: ["endo","medicine"],
keywords: ["diabetes older adults","elderly diabetes","frailty diabetes","HbA1c target elderly","deintensification diabetes","hypoglycaemia older people","ADA older adults section 13","diabetes dementia","care home diabetes","sulfonylurea elderly","simplify insulin","geriatric diabetes"],
related: ["dm-adult","hypoglycaemia-adult","frailty","older-people-health","polypharmacy-deprescribing","dementia-adult","diabetic-kidney-disease","metformin-lactic-acidosis","prescribing-renal-hepatic"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Targets by health status (healthy ~7.0–7.5%, complex &lt; 8.0%, very complex: avoid hypo and symptomatic hyperglycaemia); ask about hypoglycaemia at every visit;${r(1,2)} deintensify when risk outweighs benefit.</p>
<div class="glance">
<div><h4>Healthy</h4><p>&lt; 7.0–7.5%.</p></div>
<div><h4>Complex</h4><p>&lt; 8.0%.</p></div>
<div><h4>Frail</h4><p>Avoid hypo.</p></div>
<div><h4>Avoid</h4><p>Glibenclamide.</p></div>
<div><h4>Screen</h4><p>Cognition, falls.</p></div>
<div><h4>Do</h4><p>Deintensify.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older adults in rural areas often live alone with irregular meals — prefer metformin and avoid glibenclamide; if insulin is needed, use once-daily basal that family can supervise ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Overtreatment and hypoglycaemia are common in older adults ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Insulin resistance, reduced β-cell function, sarcopenia, reduced counter-regulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact HbA1c targets by category.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; atypical hypoglycaemia (confusion, falls); dehydration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Steroid-induced hyperglycaemia, pancreatic cancer (new weight loss), LADA.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c, eGFR, urine ACR, lipids.</li><li>Cognitive screen, falls/frailty assessment.</li></ul>
` },

{ id: "staging", title: "Older diabetes tool", html: `
<p>Enter details: the tool suggests a target and deintensification.</p>
<div class="calc" data-calc="dmoldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Individualised target.${r(1)}</li><li>Low-hypo drugs; avoid sulfonylureas where possible.</li><li>Deintensify and simplify.</li><li>BP, statins, feet, eyes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")}; ${dr("glipizide")}; ${dr("dapagliflozin")}; ${dr("atorvastatin")}; ${dr("glucagon")}; ${dr("dextrose")}; sitagliptin, linagliptin, insulin glargine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: carer-supervised regimens.</li><li>End of life: minimal monitoring, symptom focus.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HbA1c 6.2% on glibenclamide, falls", "Stop sulfonylurea"],["Care home resident, HbA1c 9%, no symptoms", "Avoid hyperglycaemic symptoms; simplify"],["Basal-bolus with dementia", "Switch to once-daily basal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, falls, fractures, cognitive decline, hyperosmolar state.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly review; annual comprehensive geriatric screen.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult with diabetes", [F.s("Assess health status"), F.a, F.d("Hypoglycaemia or over-target treatment?"), F.b([["Yes", F.e("Deintensify")], ["No", F.e("Maintain individual target")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Same target as young adults", "Hypoglycaemia", "Individualise"],["Glibenclamide", "Prolonged hypo", "Avoid"],["Never deprescribing", "Harm", "Review yearly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why higher hypo risk?", "Renal impairment, polypharmacy, reduced awareness.")}
${qa("Intern/MO", "Target for complex health?", "HbA1c &lt; 8.0%.")}
${qa("Specialist", "When deintensify?", "Hypoglycaemia, low HbA1c on high-risk drugs, declining health.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADA. Section 13 Older adults: Standards of Care 2026 (PMC12690186) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12690186" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NIDDK. Changes in Standards of Care 2025 (via search summary). <a href="https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/changes-standards-care-diabetes2025" target="_blank" rel="noopener">NIDDK</a></li>
<li id="ref-3">Diabetes &amp; Primary Care. ADA standards 2026 factsheet (via search summary). <a href="https://diabetesonthenet.com/wp-content/uploads/4.-Factsheet_ADA-standards-2026.pdf" target="_blank" rel="noopener">DiabetesOnTheNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Individualised targets, hypo risk factors", "<span class='warn'>Search summary</span>", "ADA (targets via secondary summary)"],["Drug choices, deintensification", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dmoldcalc"]], "qc")}
` }
]
});
