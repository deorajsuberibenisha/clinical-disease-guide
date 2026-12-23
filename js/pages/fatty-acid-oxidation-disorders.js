/* Fatty acid oxidation disorders (MCAD, VLCAD, LCHAD deficiency) — NEW (batch N-173, 22 Dec 2026). Related: inborn-errors-metabolism, hypo-child, hypo-adult, brue-sids, rhabdomyolysis, cardiomyopathy-adult, hyperammonaemia, acute-liver-failure-adult, ge-child. Sources (search summaries): MCADD reviews (PMC5174908, J Inherit Metab Dis 2009): typical presentation 3 months–2 years with hypoketotic hypoglycaemia, vomiting, lethargy → coma/death; elevated medium-chain acylcarnitines (octanoylcarnitine) on newborn screening. Patient.info MCADD: maximum fasting 8 h (6–12 months), 10 h (2nd year), 12 h thereafter. 2023 study: emergency regimen needed regardless of residual activity. BIMDG MCADD emergency guideline: oral glucose polymer ER feeds (10% &lt; 1 y up to 25% ≥ 10 y), IV fluids if vomiting/unwell/dehydrated, treat infection. lcFAOD (PMC6331364): hypoglycaemia, cardiomyopathy, myopathy; all — avoid fasting, aggressive illness treatment. IV 10% dextrose rates, MCT for long-chain, LCHAD–AFLP association, avoid valproate recalled, marked. Calculator: faodcheck. */
registerPage({
id: "fatty-acid-oxidation-disorders",
title: "Fatty acid oxidation disorders (MCAD, VLCAD, LCHAD deficiency)",
subtitle: "Fatty acid oxidation disorders stop the body using fat for energy during fasting or illness. MCAD deficiency is the most common. A previously well child aged 3 months to 2 years becomes vomiting, lethargic and comatose, with hypoketotic hypoglycaemia. Long-chain disorders (VLCAD, LCHAD) also cause cardiomyopathy, rhabdomyolysis and liver disease, and LCHAD carriers can develop AFLP or HELLP in pregnancy. Acylcarnitine testing diagnoses them. Prevent with no prolonged fasting and an emergency glucose regimen during illness.",
age: "Infants and children (also adults)", specs: ["paeds","medicine","picu"],
keywords: ["fatty acid oxidation disorder","MCAD deficiency","MCADD","VLCAD deficiency","LCHAD deficiency","hypoketotic hypoglycaemia","acylcarnitine profile","octanoylcarnitine","emergency regimen metabolic","carnitine deficiency","sudden infant death metabolic"],
related: ["inborn-errors-metabolism","hypo-child","hypo-adult","brue-sids","rhabdomyolysis","cardiomyopathy-adult","hyperammonaemia","acute-liver-failure-adult","ge-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MCADD: well child 3 months–2 years with vomiting, lethargy and hypoketotic hypoglycaemia;${r(1)} avoid fasting (8–12 h maximum by age);${r(2)} emergency regimen in illness, IV glucose if vomiting.${r(3)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Fasting, illness.</p></div>
<div><h4>Sign</h4><p>Low glucose, low ketones.</p></div>
<div><h4>Test</h4><p>Acylcarnitines.</p></div>
<div><h4>Prevent</h4><p>No long fasts.</p></div>
<div><h4>Illness</h4><p>Emergency regimen.</p></div>
<div><h4>Vomiting</h4><p>IV 10% dextrose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Newborn screening for FAODs is not routine; send acylcarnitine profile (dried blood spot) abroad when a child has hypoketotic hypoglycaemia or a sibling died suddenly ${LB.loc()}. Give families a written emergency letter ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive; MCADD ~1 in 10 000–20 000 in Europeans; frequency in South Asians less clear ${LB.exp()}.</p>
` },

{ id: "patho", title: "Types", html: `
${tbl(["Disorder", "Features"], [["MCAD", "Hypoketotic hypoglycaemia, encephalopathy, sudden death; well between episodes"],["VLCAD", "Neonatal cardiomyopathy/arrhythmia, hypoglycaemia, later exercise rhabdomyolysis"],["LCHAD/TFP", "Hypoglycaemia, cardiomyopathy, liver disease, retinopathy, neuropathy; maternal AFLP/HELLP"],["CPT1/CPT2", "Hypoglycaemia (CPT1); adult exercise rhabdomyolysis (CPT2)"],["Primary carnitine deficiency", "Cardiomyopathy, hypoglycaemia; responds to carnitine"]])}
<p>${r(4)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Safe fasting times are defined for MCADD only; mild variants may tolerate longer.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Vomiting, lethargy, seizures, coma during intercurrent illness; hepatomegaly; muscle pain and dark urine (long-chain).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ketotic hypoglycaemia, hyperinsulinism, adrenal insufficiency, sepsis, Reye-like illness, other inborn errors.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>During hypoglycaemia ("critical sample"): glucose, ketones (low), free fatty acids (high), acylcarnitines, ammonia, lactate, CK, LFT, insulin, cortisol.</li><li>Acylcarnitine profile, urine organic acids, genetic testing.${r(1)}</li><li>ECG/echo for long-chain disorders.</li></ul>
` },

{ id: "staging", title: "FAOD emergency checker", html: `
<p>Enter details: the tool gives emergency actions.</p>
<div class="calc" data-calc="faodcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid fasting; regular feeds; bedtime snack ${LB.exp()}.</li><li>Illness: oral glucose polymer emergency regimen every 2–3 h; IV 10% dextrose (with electrolytes) at maintenance or above if vomiting/unwell.${r(3)}</li><li>Long-chain: low long-chain fat diet with MCT; avoid strenuous exercise without carbohydrate.</li><li>Avoid valproate; carnitine for primary carnitine deficiency.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("dextrose")} IV 10%; levocarnitine (specialist, plain text); avoid ${dr("valproate")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: mother carrying LCHAD-affected fetus — AFLP/HELLP risk.</li><li>Surgery: minimise fasting, IV dextrose peri-operatively.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["18-month-old, gastroenteritis, drowsy, glucose 1.8, ketones negative", "IV 10% dextrose; critical sample; suspect FAOD"],["Known MCADD, vomiting twice", "Hospital — IV dextrose; don't wait"],["Teen with exercise-induced dark urine, CK 50 000", "CPT2/VLCAD — rhabdomyolysis care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, brain injury, cardiomyopathy, rhabdomyolysis, renal failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Metabolic team; emergency letter; screen siblings.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypoglycaemia in unwell child", [F.s("Critical sample; check ketones"), F.a, F.d("Ketones low/absent?"), F.b([["Yes", F.e("Suspect FAOD/hyperinsulinism — IV 10% dextrose, acylcarnitines")], ["No", F.e("Ketotic hypoglycaemia / other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging vomiting MCADD child", "Death", "Admit, IV dextrose"],["No critical sample", "Missed diagnosis", "Draw before glucose"],["Prolonged pre-op fasting", "Decompensation", "IV dextrose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hallmark biochemistry?", "Hypoketotic hypoglycaemia.")}
${qa("Intern/MO", "Diagnostic test?", "Plasma acylcarnitine profile.")}
${qa("Specialist", "Maternal complication of LCHAD fetus?", "AFLP/HELLP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MCAD deficiency review (PMC5174908) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5174908" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Patient.info Professional. MCAD deficiency (via search summary). <a href="https://patient.info/doctor/mcad-deficiency.htm" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-3">BIMDG. MCADD emergency management guideline (via search summary). <a href="https://scotlanddeanery.nhs.scot/media/891862/bimdg-mcadd-guideline-a.pdf" target="_blank" rel="noopener">BIMDG</a></li>
<li id="ref-4">Long-chain fatty acid oxidation disorders review (PMC6331364) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6331364" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MCADD presentation, fasting limits, ER", "<span class='warn'>Search summary</span>", "BIMDG/PMC"],["IV rates, LCHAD-AFLP, carnitine", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "faodcheck"]], "qc")}
` }
]
});
