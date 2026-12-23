/* Starting and adjusting insulin in adults with type 2 diabetes — NEW (batch N-218, 22 Dec 2026). Related: dm-adult, hypoglycaemia-adult, diabetes-older-adults, dka-adult, hyperosmolar-hyperglycaemic-state, steroid-induced-hyperglycaemia, perioperative-diabetes, dm-pregnancy, diabetic-kidney-disease, medication-safety. Sources (search summaries): Basal insulin initiation/titration sources (ADA 2025 Intensifying injectable therapy handout diabetesed.net; PMC8231382 practical guidance for primary care; ADA professional insulin intensification titration guide 2024; PMC7364465; PubMed 40116796 modern role of basal insulin; UConn pharmacy; ADA therapeutic inertia initiating/intensifying/deintensifying insulin; PMC11060609; AAFP 2026 outpatient insulin management): start 0.1–0.2 units/kg/day or 10 units daily; titrate ±2 units every 3 days to FPG target; hypoglycaemia without clear reason lower 10–20%; overbasalisation basal &gt; 0.5 units/kg/day — add prandial rather than keep raising basal (to verify against ADA Section 9). Indications, GLP-1 RA first, prandial start dose, premix split, safety teaching recalled, marked. Calculator: insulincalc. */
registerPage({
id: "insulin-therapy-adult",
title: "Starting and adjusting insulin in adults with type 2 diabetes",
subtitle: "Insulin is needed in type 2 diabetes for symptomatic hyperglycaemia or catabolism (weight loss, ketosis), HbA1c > 10% or glucose ≥ 16.7 mmol/L, failure of other agents, pregnancy, and during acute illness or steroids. Consider a GLP-1 receptor agonist before insulin where available (ADA), and continue metformin. Starting basal insulin: NPH at bedtime, or a long-acting analogue (glargine, detemir, degludec) once daily, at 10 units or 0.1–0.2 units/kg/day. Titrate by 2 units every 3 days to a fasting target (e.g. 4.4–7.2 mmol/L, individualised). If hypoglycaemia occurs, reduce by 10–20%. Overbasalisation: basal > 0.5 units/kg/day, a large bedtime-to-morning glucose drop, hypoglycaemia, or high glucose variability. Then add prandial insulin (1 injection at the largest meal, 4 units or 10% of basal, reducing basal equally) or switch to premixed twice daily (2/3 morning, 1/3 evening), or add a GLP-1 RA. Sulfonylureas are usually stopped or reduced when prandial insulin starts. Safety: teach injection technique and site rotation (lipohypertrophy), storage (refrigerate unopened; in-use pens at room temperature for 4 weeks), recognising and treating hypoglycaemia (15 g fast carbohydrate, recheck in 15 minutes), sick-day rules (never stop basal), and driving. Monitor with SMBG or CGM. Use insulin-dose units carefully: write \"units\" in full and never use \"U\". NPH and human regular insulin are cheapest; analogues carry less nocturnal hypoglycaemia.",
age: "Adults", specs: ["endo","medicine"],
keywords: ["insulin initiation","starting insulin","basal insulin","insulin titration","NPH insulin","insulin glargine","premixed insulin","basal-bolus","overbasalisation","insulin dose calculation","type 2 diabetes insulin","hypoglycaemia insulin"],
related: ["dm-adult","hypoglycaemia-adult","diabetes-older-adults","dka-adult","hyperosmolar-hyperglycaemic-state","steroid-induced-hyperglycaemia","perioperative-diabetes","dm-pregnancy","diabetic-kidney-disease","medication-safety"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start basal 10 units or 0.1–0.2 units/kg; titrate 2 units every 3 days to fasting target; reduce 10–20% for hypoglycaemia; beyond ~0.5 units/kg add prandial insulin rather than more basal.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Start</h4><p>10 units basal.</p></div>
<div><h4>Titrate</h4><p>+2 every 3 days.</p></div>
<div><h4>Hypo</h4><p>−10–20%.</p></div>
<div><h4>Ceiling</h4><p>0.5 units/kg.</p></div>
<div><h4>Then</h4><p>Prandial/premix.</p></div>
<div><h4>Teach</h4><p>Hypo, sick days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NPH and premixed human insulin are the main insulins in Bhutan — start bedtime NPH 10 units with metformin, teach glucose monitoring, and ensure a refrigerator or cool storage (clay pot) at home ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Delayed insulin initiation (clinical inertia) is common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Progressive β-cell failure in type 2 diabetes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fasting targets; analogue vs human insulin.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent hyperglycaemia, weight loss, polyuria despite oral agents.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>LADA/type 1 (ketosis, young, lean), pancreatic diabetes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c, SMBG/CGM, ketones, renal function.</li><li>Weight for dose calculation.</li></ul>
` },

{ id: "staging", title: "Insulin tool", html: `
<p>Enter values: the tool calculates start dose and titration.</p>
<div class="calc" data-calc="insulincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Basal start and titrate.${r(1,3)}</li><li>Intensify with prandial/premix/GLP-1 RA.${r(2)}</li><li>Continue metformin; review sulfonylurea.</li><li>Education and follow-up.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("insulin_nph")}; ${dr("insulin_soluble")}; ${dr("insulin_premix")}; ${dr("insulin_analogue")}; ${dr("metformin")}; ${dr("glucagon")}; ${dr("dextrose")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/frail: simple once-daily, relaxed targets.</li><li>CKD: lower doses, hypoglycaemia risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Basal 0.7 units/kg, FPG fine, HbA1c high", "Overbasalised — add prandial"],["Night hypoglycaemia on NPH", "Reduce dose / switch analogue"],["Vomiting on insulin", "Sick-day rules, ketones, don't stop basal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, weight gain, lipohypertrophy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly contact during titration; HbA1c 3-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Type 2 DM not at target", [F.s("GLP-1 RA or basal insulin"), F.a, F.d("FPG at target, HbA1c high?"), F.b([["Yes", F.e("Add prandial/premix")], ["No", F.e("Titrate basal +2 every 3 d")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Writing 'U' for units", "10-fold errors", "Write 'units'"],["Endless basal increases", "Overbasalisation", "Add prandial"],["Same injection site", "Lipohypertrophy, erratic absorption", "Rotate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical starting basal dose?", "10 units or 0.1–0.2 units/kg.")}
${qa("Intern/MO", "Titration?", "2 units every 3 days to fasting target.")}
${qa("Specialist", "Overbasalisation threshold?", "~0.5 units/kg/day.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Practical guidance on basal insulin initiation and titration (PMC8231382) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8231382/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ADA. Insulin intensification in type 2 diabetes (titration guide) (via search summary). <a href="https://professional.diabetes.org/sites/dpro/files/2024-05/oti-insulin-intensification-type-2-diabetes-titrate-basal-insulin_hcp.pdf" target="_blank" rel="noopener">ADA</a></li>
<li id="ref-3">AAFP. Type 2 diabetes: outpatient insulin management (2026) (via search summary). <a href="https://www.aafp.org/afp/2026/0600/type-2-diabetes-insulin-management" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Start dose, titration, hypo reduction, 0.5 units/kg", "<span class='warn'>Search summary</span>", "ADA-derived"],["Indications, prandial/premix, safety", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "insulincalc"]], "qc")}
` }
]
});
