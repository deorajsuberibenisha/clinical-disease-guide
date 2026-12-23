/* Inpatient hyperglycaemia and diabetes in hospital — NEW (batch N-235, 22 Dec 2026). Related: dm-adult, insulin-therapy-adult, perioperative-diabetes, steroid-induced-hyperglycaemia, dka-adult, hyperosmolar-hyperglycaemic-state, hypoglycaemia-adult, diabetes-older-adults, sepsis-adult, iv-fluid-therapy. Sources (search summaries): ADA Standards of Care in Diabetes 2025, section 16 Diabetes care in the hospital, and section 6 Glycemic goals and hypoglycemia (PubMed 39651981; PMC11635037): hospital hyperglycaemia &gt; 140 mg/dL (7.8 mmol/L); once insulin started target 140–180 mg/dL (7.8–10.0 mmol/L) for most critically and non-critically ill; higher ranges acceptable in terminal illness, severe comorbidity, or settings without frequent monitoring; insulin preferred; sole use of sliding-scale insulin strongly discouraged; NEJM Journal Watch guideline summary (initiate/intensify when glucose ≥ 180 mg/dL at least twice in 24 h — attributed to ADA 2026, unverified); ACP 2025 conference coverage; Endotext NBK279093. JBDS-IP targets, insulin dosing, oral agent holds, steroid NPH, VRIII, hypoglycaemia treatment, discharge recalled, marked. Calculator: ihgcalc. */
registerPage({
id: "inpatient-hyperglycaemia",
title: "Inpatient hyperglycaemia and diabetes in hospital",
subtitle: "Hyperglycaemia in hospital means glucose over 7.8 mmol/L (140 mg/dL) (ADA). It affects many inpatients and worsens outcomes (infection, length of stay). Check HbA1c on admission to separate known, new or stress hyperglycaemia. Targets: 7.8–10.0 mmol/L (140–180 mg/dL) once insulin is started, for most critically ill and non-critically ill patients (ADA 2025). JBDS-IP (UK) uses 6–10 mmol/L (4–12 acceptable). Higher targets are acceptable in terminal illness, severe comorbidity, or where monitoring is limited. Start or intensify treatment when glucose is ≥ 10 mmol/L (180 mg/dL) on two occasions in 24 hours. Insulin: Eating: basal-bolus (basal plus prandial plus correction). Total daily dose about 0.3–0.5 units/kg (lower, 0.2–0.3, if age over 65, eGFR under 45 or low intake), half basal and half prandial; Poor intake or NPO: basal plus correction; Sliding-scale insulin alone is strongly discouraged; Continue a home insulin regimen (often reduce basal by 20%). Oral agents are often paused when acutely ill: metformin (contrast, AKI, sepsis), SGLT2 inhibitors (euglycaemic DKA risk, stop 3 days before surgery), sulfonylureas (hypoglycaemia). DPP-4 inhibitors may be continued in mild hyperglycaemia. Steroid hyperglycaemia: NPH (isophane) insulin in the morning, alongside the prednisolone dose. Variable-rate IV insulin (VRIII) for NPO patients with T1DM, prolonged fasting, or persistent hyperglycaemia; always continue basal insulin in T1DM. Hypoglycaemia (under 4 mmol/L): treat with 15–20 g fast carbohydrate (or IV glucose or IM glucagon if unable to swallow), recheck in 15 minutes, review the cause and adjust doses. Every hospital needs a hypoglycaemia protocol. Check capillary glucose before meals and at bedtime (or 4–6-hourly if NPO). Screen for DKA and HHS if glucose is very high or the patient is unwell (ketones). Discharge: reconcile the regimen, teach injection and monitoring, give hypoglycaemia education, and arrange follow-up within 1–2 weeks if treatment was changed.",
age: "Adults", specs: ["medicine","endo","surg"],
keywords: ["inpatient hyperglycaemia","diabetes in hospital","hospital glucose target 7.8-10","140-180 mg/dL","basal bolus insulin","sliding scale insulin discouraged","correction insulin","VRIII","stress hyperglycaemia","inpatient hypoglycaemia protocol","holding metformin SGLT2 in hospital","JBDS inpatient"],
related: ["dm-adult","insulin-therapy-adult","perioperative-diabetes","steroid-induced-hyperglycaemia","dka-adult","hyperosmolar-hyperglycaemic-state","hypoglycaemia-adult","diabetes-older-adults","sepsis-adult","iv-fluid-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Inpatient target 7.8–10 mmol/L (140–180 mg/dL); start insulin when ≥ 10 twice in 24 h; basal-bolus (0.3–0.5 U/kg/day, lower in older/renal) — never sliding scale alone; never stop basal insulin in type 1; treat hypoglycaemia &lt; 4 immediately.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Target</h4><p>7.8–10 mmol/L.</p></div>
<div><h4>Start</h4><p>≥ 10 × 2.</p></div>
<div><h4>Regimen</h4><p>Basal-bolus.</p></div>
<div><h4>Avoid</h4><p>Sliding scale only.</p></div>
<div><h4>Type 1</h4><p>Never stop basal.</p></div>
<div><h4>Hypo</h4><p>&lt; 4: treat now.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NPH and soluble insulin are on the Bhutan essential medicines list; where analogue insulin is unavailable use NPH twice daily as basal with soluble insulin before meals, and ensure ward glucometers and a written hypoglycaemia protocol ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe glycaemic management of inpatients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Stress hormones, steroids, infection, feeding changes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ADA 7.8–10 vs JBDS 6–10 mmol/L.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Polyuria, dehydration, infection; often asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stress hyperglycaemia, undiagnosed diabetes, steroid-induced, DKA/HHS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Capillary glucose, HbA1c, ketones, U&amp;E.</li></ul>
` },

{ id: "staging", title: "Insulin dose tool", html: `
<p>Enter weight and glucose and tick features: the tool suggests a starting regimen.</p>
<div class="calc" data-calc="ihgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Basal-bolus/basal-plus.${r(1,2)}</li><li>Hold risky oral agents; hypoglycaemia protocol.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("insulin_nph")}; ${dr("insulin_soluble")}; ${dr("insulin_analogue")}; ${dr("metformin")} (hold when acutely ill).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/renal: lower doses.</li><li>Enteral/parenteral feeding: tailored regimens.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["T1DM NPO for surgery", "VRIII + continue basal"],["Prednisolone 40 mg, afternoon glucose 18", "Morning NPH"],["Glucose 3.2 at 3 am", "15–20 g glucose, recheck, reduce basal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, DKA, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Discharge plan and review in 1–2 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Inpatient glucose ≥ 10", [F.s("Eating?"), F.a, F.d("Eating?"), F.b([["Yes", F.e("Basal-bolus + correction")], ["No", F.e("Basal + correction or VRIII")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sliding scale alone", "Swings, DKA", "Basal-bolus"],["Stopping basal in T1DM", "DKA", "Always continue"],["SGLT2i continued when unwell", "Euglycaemic DKA", "Hold"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inpatient target?", "7.8–10 mmol/L (140–180 mg/dL).")}
${qa("Intern/MO", "Starting TDD?", "0.3–0.5 U/kg/day.")}
${qa("Specialist", "Steroid hyperglycaemia insulin?", "Morning NPH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADA. Glycemic goals and hypoglycemia: Standards of Care 2025 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39651981/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ADA Standards of Care 2025 (PMC11635037) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/11635037" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Endotext. Management of diabetes and hyperglycaemia in hospital (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK279093/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, targets, sliding scale", "<span class='warn'>Search summary</span>", "ADA 2025"],["Doses, oral agents, VRIII, hypo", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ihgcalc"]], "qc")}
` }
]
});
