/* HbA1c: interpretation and pitfalls — NEW (batch N-252, 22 Dec 2026). Related: dm-adult, prediabetes, type-1-diabetes-adult, cgm-interpretation, microcytic-anaemia-approach, beta-thalassaemia, sickle-cell-disease, ckd-adult, dm-pregnancy, diabetes-older-adults. Sources: no search run for this topic this batch — content recalled from WHO 2011 report on HbA1c in diagnosis of diabetes, ADA Standards of Care 2025 (diagnostic and prediabetes thresholds; conditions affecting HbA1c), NICE NG28/PH38 (42–47 mmol/mol), NGSP/IFCC conversion and ADAG eAG equation, marked. Calculator: hba1ccalc. */
registerPage({
id: "hba1c-interpretation",
title: "HbA1c: interpretation and pitfalls",
subtitle: "HbA1c reflects average glucose over about 2–3 months (weighted to the last 30 days). Diagnosis (WHO/ADA): 48 mmol/mol (6.5%) or more = diabetes (confirm with a repeat test unless symptomatic with hyperglycaemia); 42–47 mmol/mol (6.0–6.4%): prediabetes (WHO/NICE). ADA uses 39–47 (5.7–6.4%); Do NOT use HbA1c for diagnosis in: children and young people, suspected type 1, symptoms under 2 months, acutely ill people, pregnancy (or 2 months postpartum), drugs causing rapid hyperglycaemia (steroids, antipsychotics), pancreatic damage or surgery, end-stage CKD, HIV treatment, or conditions altering red cell lifespan. Falsely LOW (shorter red cell survival or younger cells): Haemolysis, blood loss, transfusion, recent treatment of iron, B12 or folate deficiency; Erythropoietin, haemoglobin variants (HbS, HbC: assay-dependent); Splenomegaly, pregnancy, dapsone, ribavirin, CKD on ESA; Falsely HIGH: iron deficiency anaemia (untreated), B12 or folate deficiency (older red cells), asplenia, alcohol, uraemia (carbamylated Hb, method-dependent), some variants. Haemoglobin variants and thalassaemia (common in South Asia, HbE in Bhutan's region) may interfere: check the lab method. Use fructosamine or CGM/glucose monitoring instead. Conversion: mmol/mol = (% − 2.15) × 10.929; estimated average glucose (mmol/L) = 1.59 × % − 2.59. Targets: 48–53 mmol/mol (6.5–7%) for most; 53–64 (7–8%) for frail older adults or hypoglycaemia risk; individualise. Discordance between HbA1c and glucose meter or CGM (GMI): consider the factors above.",
age: "Adults", specs: ["endo","medicine"],
keywords: ["HbA1c interpretation","HbA1c diagnosis 48 mmol/mol 6.5%","prediabetes HbA1c 42-47","HbA1c pitfalls","falsely low HbA1c haemolysis","falsely high HbA1c iron deficiency","haemoglobin variant HbA1c","HbE thalassaemia HbA1c","fructosamine alternative","HbA1c conversion IFCC DCCT","estimated average glucose","HbA1c GMI discordance"],
related: ["dm-adult","prediabetes","type-1-diabetes-adult","cgm-interpretation","microcytic-anaemia-approach","beta-thalassaemia","sickle-cell-disease","ckd-adult","dm-pregnancy","diabetes-older-adults"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HbA1c ≥ 48 mmol/mol (6.5%) diagnoses diabetes (repeat to confirm if asymptomatic); 42–47 = prediabetes; it is unreliable with anaemia, haemolysis, transfusion, haemoglobin variants/thalassaemia, pregnancy, CKD and rapid-onset diabetes — use glucose, fructosamine or CGM instead; iron deficiency raises it, haemolysis and blood loss lower it.${r(1,2,3)}</p>
<div class="glance">
<div><h4>≥ 48</h4><p>Diabetes.</p></div>
<div><h4>42–47</h4><p>Prediabetes.</p></div>
<div><h4>False low</h4><p>Haemolysis, blood loss.</p></div>
<div><h4>False high</h4><p>Iron deficiency.</p></div>
<div><h4>Variants</h4><p>Check method.</p></div>
<div><h4>Alternative</h4><p>Fructosamine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HbE and thalassaemia traits are present in the region and iron deficiency is common — interpret HbA1c with the FBC and confirm diagnosis with fasting glucose/OGTT when results do not fit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Powerful but fallible marker ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-enzymatic glycation of haemoglobin over red cell lifespan.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prediabetes threshold (39 vs 42 mmol/mol).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discordance with symptoms or glucose readings.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Assay interference vs true glycaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin, haemoglobin electrophoresis.</li><li>Fasting glucose, OGTT, fructosamine, CGM.</li></ul>
` },

{ id: "staging", title: "HbA1c tool", html: `
<p>Enter HbA1c and context: the tool converts units and flags pitfalls.</p>
<div class="calc" data-calc="hba1ccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diagnose and target appropriately.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Per diabetes plan (${dr("metformin")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: use OGTT.</li><li>CKD: fallible — use glucose/CGM.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HbA1c 38, fasting glucose 9", "Discordance — check haemolysis/variant; OGTT"],["HbA1c 50, Hb 92, ferritin 5", "Iron deficiency raises HbA1c — repeat after treatment"],["After transfusion", "Unreliable for 2–3 months"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed or false diagnosis; wrong treatment intensity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6 monthly in diabetes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HbA1c result", [F.s("Any interfering condition?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Use glucose/OGTT/fructosamine/CGM")], ["No", F.e("Interpret: ≥ 48 diabetes, 42–47 prediabetes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["HbA1c in suspected type 1", "Delay, DKA", "Glucose + ketones"],["Ignoring anaemia", "Misclassification", "Check FBC"],["HbA1c in pregnancy diagnosis", "Missed GDM", "OGTT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic HbA1c?", "≥ 48 mmol/mol (6.5%).")}
${qa("Intern/MO", "Iron deficiency effect?", "Falsely high.")}
${qa("Specialist", "Alternative marker?", "Fructosamine; CGM.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Use of HbA1c in the diagnosis of diabetes (2011) (recalled, not searched). <a href="https://www.who.int/publications/i/item/use-of-glycated-haemoglobin-(-hba1c)-in-diagnosis-of-diabetes-mellitus" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">ADA Standards of Care 2025: diagnosis (recalled). <a href="https://diabetesjournals.org/care/issue/48/Supplement_1" target="_blank" rel="noopener">ADA</a></li>
<li id="ref-3">NICE PH38. Type 2 diabetes: prevention in people at high risk (recalled). <a href="https://www.nice.org.uk/guidance/ph38" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, pitfalls, conversions", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "hba1ccalc"]], "qc")}
` }
]
});
