/* Type 1 diabetes in adults — NEW (batch N-252, 22 Dec 2026). Related: dm-adult, dka-adult, insulin-therapy-adult, hypoglycaemia-adult, cgm-interpretation, hba1c-interpretation, diabetic-retinopathy, diabetic-kidney-disease, coeliac-malabsorption, monogenic-diabetes-mody. Sources: no search run for this topic this batch — content recalled from ADA/EASD 2021 consensus report on management of type 1 diabetes in adults (Holt et al.), NICE NG17 (2015, updated 2022: CGM for all; HbA1c ≤ 48 mmol/mol target), NICE TA943 (2023 hybrid closed loop), ADA Standards of Care 2025, marked. Calculator: t1dcalc. */
registerPage({
id: "type-1-diabetes-adult",
title: "Type 1 diabetes in adults",
subtitle: "Type 1 diabetes is autoimmune beta-cell destruction causing absolute insulin deficiency. Around 50% present in adulthood, often misdiagnosed as type 2. Suspect type 1 in an adult with: Ketosis or DKA, rapid weight loss, BMI under 25, age under 50; Personal or family history of autoimmunity; Rapid failure of oral agents; LADA (latent autoimmune diabetes in adults) progresses more slowly. Tests (ADA/EASD 2021 consensus): islet autoantibodies (GAD first, then IA-2, ZnT8). Positive supports type 1. C-peptide (after 3 years, or if diagnosis is uncertain): under 200 pmol/L means type 1 or insulin deficiency. Treatment: insulin for life from diagnosis. Basal-bolus multiple daily injections (MDI): long-acting basal (glargine, degludec, detemir) plus rapid-acting analogue at meals with carbohydrate counting (structured education such as DAFNE). Insulin pump (CSII) or hybrid closed loop (NICE 2023: offer HCL to adults with HbA1c 58 mmol/mol (7.5%) or more, or disabling hypoglycaemia); CGM for all (NICE); Targets: HbA1c 48 mmol/mol (6.5%) or lower if achievable without problematic hypoglycaemia; TIR over 70%; Hypoglycaemia (under 4 mmol/L): 15–20 g fast-acting carbohydrate, recheck in 15 minutes; Glucagon (IM or intranasal) for severe episodes. Educate family; Impaired awareness: assess with the Gold score; use CGM with alarms and raise targets; Sick day rules: never stop basal insulin, check ketones (blood ketones over 1.5: seek help; over 3: DKA risk), fluids, extra correction insulin. Screening: annual retinal, urine ACR, foot, BP, lipids (statin from age 40, or earlier with risk), TFT and coeliac screening, mental health (diabetes distress, eating disorders). Driving rules: test before driving, glucose over 5 to drive.",
age: "Adults", specs: ["endo","medicine"],
keywords: ["type 1 diabetes adult","adult onset type 1 diabetes","LADA latent autoimmune diabetes","GAD antibodies","C-peptide","basal bolus insulin","carbohydrate counting DAFNE","insulin pump hybrid closed loop","CGM type 1 NICE","impaired awareness hypoglycaemia Gold score","sick day rules ketones","glucagon intranasal"],
related: ["dm-adult","dka-adult","insulin-therapy-adult","hypoglycaemia-adult","cgm-interpretation","hba1c-interpretation","diabetic-retinopathy","diabetic-kidney-disease","coeliac-malabsorption","monogenic-diabetes-mody"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adult with ketosis, weight loss, lean build or rapid oral-agent failure → think type 1 (GAD antibodies, C-peptide); insulin for life — basal-bolus with carbohydrate counting, CGM for all, pump/hybrid closed loop if not at target; treat lows with 15–20 g fast carbohydrate, give family glucagon; never stop basal insulin when sick.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Ketosis, lean.</p></div>
<div><h4>Confirm</h4><p>GAD, C-peptide.</p></div>
<div><h4>Insulin</h4><p>Basal-bolus.</p></div>
<div><h4>Monitor</h4><p>CGM.</p></div>
<div><h4>Hypo</h4><p>15–20 g.</p></div>
<div><h4>Sick</h4><p>Keep basal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Insulin (NPH, regular, glargine) is provided free in Bhutan — basal-bolus with NPH/regular is acceptable where analogues are unavailable; teach carbohydrate awareness using local foods (rice, ema datshi) and provide glucagon where possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lifelong autoimmune insulin deficiency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>T-cell–mediated beta-cell destruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HbA1c target 48 vs 53 mmol/mol.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Polyuria, polydipsia, weight loss, DKA.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Type 2, LADA, MODY, pancreatic diabetes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, ketones, HbA1c, GAD, C-peptide.</li><li>TFT, coeliac serology.</li></ul>
` },

{ id: "staging", title: "Insulin start tool", html: `
<p>Enter weight: the tool calculates a starting basal-bolus regimen.</p>
<div class="calc" data-calc="t1dcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Insulin, education, technology.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Insulin (basal + rapid-acting); ${dr("glucagon")}; ${dr("atorvastatin")}; ${dr("enalapril")} if albuminuria.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: pre-conception planning, tight targets.</li><li>Older: avoid hypoglycaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lean 35-year-old, 'type 2' failing metformin", "GAD antibodies — likely LADA/type 1"],["Recurrent unrecognised lows", "CGM with alarms, relax targets"],["Vomiting, stopped insulin", "Sick day rules — basal on, ketones, DKA risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>DKA, severe hypoglycaemia, microvascular and macrovascular disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly HbA1c/AGP; annual screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New adult diabetes", [F.s("Ketosis, lean, rapid onset?"), F.a, F.d("GAD +/low C-peptide?"), F.b([["Yes", F.e("Type 1: insulin for life")], ["No", F.e("Type 2/MODY pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling adult T1D type 2", "DKA", "Antibodies"],["Stopping basal when not eating", "DKA", "Sick day rules"],["No glucagon at home", "Severe hypo harm", "Prescribe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First antibody?", "GAD.")}
${qa("Intern/MO", "Hypo treatment?", "15–20 g fast carbohydrate.")}
${qa("Specialist", "Hybrid closed loop criteria (NICE)?", "HbA1c ≥ 58 or disabling hypos.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Holt RIG, et al. ADA/EASD consensus on type 1 diabetes in adults (2021) (recalled, not searched). <a href="https://diabetesjournals.org/care/article/44/11/2589/138530" target="_blank" rel="noopener">Diabetes Care</a></li>
<li id="ref-2">NICE NG17. Type 1 diabetes in adults (recalled). <a href="https://www.nice.org.uk/guidance/ng17" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE TA943. Hybrid closed loop systems (2023) (recalled). <a href="https://www.nice.org.uk/guidance/ta943" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, regimens, targets, technology", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "t1dcalc"]], "qc")}
` }
]
});
