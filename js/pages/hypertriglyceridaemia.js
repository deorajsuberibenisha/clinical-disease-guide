/* Hypertriglyceridaemia — NEW (batch N-190, 22 Dec 2026). Related: lipids-adult, familial-hypercholesterolaemia, pancreatitis-adult, dm-adult, obesity-adult, alcohol-adult, masld-adult, hiv-adult, statin-intolerance, thyroid-adult. Sources (search summaries): Reviews and guidance summaries — ESC/EAS classifies severe HTG ≥ 10 mmol/L (880 mg/dL), pancreatitis rare below; AHA/ACC severe 5.6 mmol/L (PMC8587207); GPnotebook/UK summary: ≥ 10 mmol/L specialist advice, consider fibrate; 4.5–9.9 lifestyle, no specific drug; SW London guideline refer if ≥ 10 despite measures; tabulated summaries (PMC4201123 T3; PMC10498001 T10): TG &gt; 5.6 — fibrate, high-purity omega-3, niacin to reduce pancreatitis; &gt; 10 — prevent pancreatitis; RACGP AJGP 2025: icosapent ethyl for statin-treated CVD with TG 1.7–5.6 (REDUCE-IT); Edinburgh BP clinic guideline; Medicine Today 2026. TG-induced pancreatitis management (insulin infusion, plasmapheresis), familial chylomicronaemia (volanesorsen/olezarsen/plozasiran), fat &lt; 10–15% energy in FCS, check lipids fasting if &gt; 4.5 recalled, marked. Calculator: htgcalc. */
registerPage({
id: "hypertriglyceridaemia",
title: "Hypertriglyceridaemia",
subtitle: "Hypertriglyceridaemia is common. It is mild to moderate (2–10 mmol/L) with obesity, diabetes, alcohol, hypothyroidism, CKD and drugs (steroids, oestrogens, antiretrovirals, isotretinoin, antipsychotics), where it adds to cardiovascular risk. It is severe (≥ 10 mmol/L, per ESC/EAS) in familial chylomicronaemia or polygenic disease with secondary factors, where the main danger is acute pancreatitis. Find and treat secondary causes, especially uncontrolled diabetes and alcohol. Mild to moderate disease needs lifestyle measures and a statin for cardiovascular risk, plus icosapent ethyl in selected statin-treated patients. In severe disease, prevent pancreatitis with a very low-fat diet, no alcohol, a fibrate and omega-3, and refer to a specialist.",
age: "Adults (children with genetic forms)", specs: ["medicine","endo","cardio","gi"],
keywords: ["hypertriglyceridaemia","high triglycerides","severe hypertriglyceridaemia","chylomicronaemia","triglyceride pancreatitis","fibrate","fenofibrate","omega-3 fatty acids","icosapent ethyl","eruptive xanthomas","lipaemia retinalis","secondary dyslipidaemia"],
related: ["lipids-adult","familial-hypercholesterolaemia","pancreatitis-adult","dm-adult","obesity-adult","alcohol-adult","masld-adult","hiv-adult","statin-intolerance","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe HTG ≥ 10 mmol/L (ESC/EAS) — pancreatitis risk;${r(1)} ≥ 10 despite measures: specialist, fibrate;${r(2)} icosapent ethyl for statin-treated CVD with TG 1.7–5.6.${r(3)}</p>
<div class="glance">
<div><h4>Mild</h4><p>2–10 mmol/L.</p></div>
<div><h4>Severe</h4><p>≥ 10.</p></div>
<div><h4>Look for</h4><p>Diabetes, alcohol.</p></div>
<div><h4>CV risk</h4><p>Statin.</p></div>
<div><h4>Pancreatitis</h4><p>Fibrate, low fat.</p></div>
<div><h4>Signs</h4><p>Eruptive xanthoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol (ara/beer) and uncontrolled diabetes are the commonest drivers locally — address both before adding drugs ${LB.loc()}. In acute pancreatitis check triglycerides early; TG-induced pancreatitis may need IV insulin infusion ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>TG &gt; 1.7 mmol/L in ~25–30% of adults; severe ≥ 10 in ~0.1–0.2% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Overproduction of VLDL (insulin resistance, alcohol) and/or impaired lipoprotein lipase clearance (LPL, APOC2, APOA5, GPIHBP1 variants) → chylomicronaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Severe threshold (5.6 vs 10 mmol/L); role of omega-3/icosapent.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; eruptive xanthomas, lipaemia retinalis, hepatosplenomegaly, abdominal pain, pancreatitis; milky plasma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Familial combined hyperlipidaemia, dysbetalipoproteinaemia, FCS, secondary causes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting lipids (if non-fasting TG &gt; 4.5), glucose/HbA1c, TSH, LFT, renal function, urine protein, alcohol history, drugs.</li><li>Lipase in abdominal pain.</li><li>Genetic testing for suspected FCS (specialist).</li></ul>
` },

{ id: "staging", title: "Triglyceride tool", html: `
<p>Enter values: the tool categorises TG and suggests steps.</p>
<div class="calc" data-calc="htgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat secondary causes: glycaemic control, stop alcohol, weight loss, review drugs.${r(2)}</li><li>Mild–moderate: lifestyle; statin per CV risk; icosapent ethyl in selected statin-treated CVD patients.${r(3)}</li><li>Severe (≥ 10): very low-fat diet, no alcohol, fenofibrate, omega-3; specialist referral.${r(1,2)}</li><li>TG-induced pancreatitis: supportive care, IV insulin ± dextrose, consider plasmapheresis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atorvastatin")}; ${dr("metformin")}; ${dr("insulin_soluble")}; fenofibrate, omega-3/icosapent ethyl (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: TG rise in 3rd trimester → pancreatitis risk in predisposed women.</li><li>HIV on ART: drug review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TG 25 mmol/L, abdominal pain", "Lipase; TG-pancreatitis — insulin infusion"],["TG 6 with type 2 diabetes, HbA1c 11%", "Improve glycaemia first; statin"],["TG 3 on statin with prior MI", "Consider icosapent ethyl"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute pancreatitis (recurrent), cardiovascular disease, fatty liver.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lipids 6–12 weeks after changes; glycaemia; alcohol abstinence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised triglycerides", [F.s("Repeat fasting; secondary causes"), F.a, F.d("TG ≥ 10?"), F.b([["Yes", F.e("Low-fat diet, no alcohol, fibrate, specialist")], ["No", F.e("Lifestyle + statin per CV risk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Fibrate without fixing diabetes/alcohol", "Poor response", "Treat cause"],["Missing TG in pancreatitis", "Recurrence", "Check TG"],["Statin + gemfibrozil", "Myopathy", "Use fenofibrate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main danger of TG ≥ 10?", "Acute pancreatitis.")}
${qa("Intern/MO", "Two common secondary causes?", "Uncontrolled diabetes and alcohol.")}
${qa("Specialist", "Drug for severe HTG?", "Fibrate (± omega-3).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hypertriglyceridaemia review — thresholds (PMC8587207) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8587207" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">South West London. Management of hypertriglyceridaemia (via search summary). <a href="https://swlimo.southwestlondon.icb.nhs.uk/wp-content/uploads/Management-of-Hypertriglyceridaemia.pdf" target="_blank" rel="noopener">NHS SWL</a></li>
<li id="ref-3">RACGP AJGP. Hypertriglyceridaemia: practical approach for primary care (2025) (via search summary). <a href="https://www1.racgp.org.au/ajgp/2025/november/hypertriglyceridaemia-a-practical-approach-for-pri" target="_blank" rel="noopener">RACGP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, fibrate, icosapent indication", "<span class='warn'>Search summary</span>", "Reviews/NHS/RACGP"],["Pancreatitis therapy, FCS details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "htgcalc"]], "qc")}
` }
]
});
