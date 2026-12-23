/* Lipoprotein(a): testing and management — NEW (batch N-251, 22 Dec 2026). Related: familial-hypercholesterolaemia, lipids-adult, cardiovascular-risk-assessment, acs-adult, stroke-adult, pad-adult, aortic-stenosis, angina-adult, statin-intolerance, inoca-minoca. Sources: the batch search did not return Lp(a) content — content recalled from EAS 2022 consensus statement on lipoprotein(a) (Kronenberg et al., Eur Heart J 2022: test once in a lifetime; &lt; 30 mg/dL/75 nmol/L, &gt; 50 mg/dL/125 nmol/L, &gt; 180 mg/dL/430 nmol/L), ESC/EAS 2019 dyslipidaemia guideline, HEART UK 2019 Lp(a) statement, and ongoing Lp(a)-HORIZON/OCEAN(a) trials, marked. Calculator: lpacalc. */
registerPage({
id: "lipoprotein-a",
title: "Lipoprotein(a): testing and management",
subtitle: "Lipoprotein(a) [Lp(a)] is an LDL-like particle with apolipoprotein(a). Levels are about 90% genetically determined, stable through life, and largely unaffected by diet or exercise. A raised Lp(a) is an independent, causal risk factor for ASCVD (MI, stroke, PAD) and calcific aortic stenosis. About 20% of people have Lp(a) over 50 mg/dL (about 105–125 nmol/L). Levels are higher in people of African and South Asian ancestry. Who to test (EAS 2022 and ESC/EAS 2019): measure once in every adult's lifetime to identify very high levels. Especially test with: Premature ASCVD, or a family history of premature ASCVD or high Lp(a); Familial hypercholesterolaemia; Recurrent events despite treatment; Borderline risk where it would change a treatment decision; Interpretation (EAS 2022): Under 30 mg/dL (under 75 nmol/L): risk not increased; 30–50 mg/dL: grey zone; Over 50 mg/dL (over 125 nmol/L): increased risk; reclassify risk upward; Over 180 mg/dL (over 430 nmol/L): risk similar to heterozygous FH; Use nmol/L where possible; conversion between units is approximate. Management (no approved Lp(a)-specific therapy yet; antisense and siRNA agents such as pelacarsen and olpasiran are in outcome trials): Intensify control of all other risk factors; Lower LDL-C more aggressively: high-intensity statin plus ezetimibe or PCSK9 inhibitor (PCSK9 inhibitors lower Lp(a) by 20–30%). Statins may slightly raise Lp(a), but are still beneficial; Lipoprotein apheresis in selected progressive disease; Cascade screening of first-degree relatives; Niacin is not recommended;",
age: "Adults", specs: ["cardio","endo"],
keywords: ["lipoprotein(a)","Lp(a)","Lp(a) measure once lifetime","Lp(a) 50 mg/dL 125 nmol/L","Lp(a) 180 mg/dL FH equivalent","EAS 2022 Lp(a) consensus","Lp(a) aortic stenosis","Lp(a) South Asian","PCSK9 inhibitor Lp(a)","pelacarsen olpasiran","lipoprotein apheresis","cascade screening Lp(a)"],
related: ["familial-hypercholesterolaemia","lipids-adult","cardiovascular-risk-assessment","acs-adult","stroke-adult","pad-adult","aortic-stenosis","angina-adult","statin-intolerance","inoca-minoca"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Measure Lp(a) once in every adult (especially premature ASCVD, FH, family history); &gt; 50 mg/dL (&gt; 125 nmol/L) raises risk — reclassify upwards; &gt; 180 mg/dL ≈ FH-level risk; no specific drug yet — lower LDL-C harder (statin + ezetimibe ± PCSK9i), control all risk factors, and screen relatives.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Test</h4><p>Once in life.</p></div>
<div><h4>&lt; 30</h4><p>Normal.</p></div>
<div><h4>&gt; 50</h4><p>Higher risk.</p></div>
<div><h4>&gt; 180</h4><p>FH-like.</p></div>
<div><h4>Treat</h4><p>LDL harder.</p></div>
<div><h4>Family</h4><p>Cascade.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lp(a) testing is not routinely available in Bhutan — consider it for young patients with MI or stroke via referral laboratories; South Asian ancestry tends to higher levels ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common, inherited, under-tested risk factor ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pro-atherogenic, pro-inflammatory (oxidised phospholipids) and possibly pro-thrombotic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal vs selective testing; thresholds (50 vs 30 mg/dL).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>None; premature ASCVD, aortic stenosis, family history.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>FH, other dyslipidaemias.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lp(a) (nmol/L preferred), full lipid profile.</li></ul>
` },

{ id: "staging", title: "Lp(a) tool", html: `
<p>Enter Lp(a) and units: the tool interprets risk.</p>
<div class="calc" data-calc="lpacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Global risk reduction, LDL lowering.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atorvastatin")}; ezetimibe; PCSK9 inhibitor (specialist); ${dr("aspirin")} only for secondary prevention.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young stroke/MI: test.</li><li>Children of high-Lp(a) parents: cascade testing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MI at 42, LDL 2.8, Lp(a) 210 nmol/L", "Intensive LDL lowering, family screening"],["Borderline 10-yr risk, Lp(a) 150 nmol/L", "Reclassify upward — start statin"],["Lp(a) 20 mg/dL", "No added risk — no repeat needed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>MI, stroke, aortic stenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>No need to repeat Lp(a) (stable) except after new therapy in trials.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lp(a) result", [F.s("Units, value"), F.a, F.d("> 50 mg/dL (> 125 nmol/L)?"), F.b([["Yes", F.e("Reclassify risk, intensify LDL")], ["No", F.e("Standard risk management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Never testing", "Hidden risk", "Once in life"],["Repeat testing", "Waste", "Stable level"],["Niacin", "No benefit, harm", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lp(a) determinant?", "Genetic.")}
${qa("Intern/MO", "High-risk threshold?", "&gt; 50 mg/dL (&gt; 125 nmol/L).")}
${qa("Specialist", "Lp(a)-lowering drugs available?", "PCSK9i modestly; specific agents in trials.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kronenberg F, et al. EAS consensus on lipoprotein(a) (Eur Heart J 2022) (recalled, not searched). <a href="https://academic.oup.com/eurheartj/article/43/39/3925/6670882" target="_blank" rel="noopener">EHJ</a></li>
<li id="ref-2">ESC/EAS 2019 dyslipidaemia guidelines (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Dyslipidaemias-Management-of" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">HEART UK consensus statement on Lp(a) (2019) (recalled). <a href="https://www.heartuk.org.uk/" target="_blank" rel="noopener">HEART UK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, testing, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "lpacalc"]], "qc")}
` }
]
});
