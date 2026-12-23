/* Cardiovascular risk assessment and primary prevention — NEW (batch N-237, 22 Dec 2026). Related: htn-adult, lipids-adult, dm-adult, familial-hypercholesterolaemia, tobacco-dependence, healthy-diet, obesity-adult, ckd-adult, stroke-adult, acs-adult. Sources (search summaries): WHO CVD Risk Chart Working Group. World Health Organization cardiovascular disease risk charts: revised models to estimate risk in 21 global regions (Lancet Glob Health 2019;7:e1332; PMC7025029; Oxford ORA, Cambridge, Utrecht, Bristol repositories; HDR UK; IHME): recalibrated models for 21 GBD regions; derived from 376,177 individuals in 85 cohorts aged 40–80 without CVD; predictors age, smoking, SBP, diabetes, total cholesterol; external validation C index 0.685–0.833; example 60-year-old male smoker 10-year risk 11% (Andean Latin America) to 30% (central Asia); 79-country surveys &lt; 1% (Uganda) to &gt; 16% (Egypt) aged 40–64 above 20% risk. Non-laboratory BMI version, risk bands, HEARTS/PEN treatment thresholds, aspirin, risk modifiers recalled, marked. Calculator: cvrcalc. */
registerPage({
id: "cardiovascular-risk-assessment",
title: "Cardiovascular risk assessment and primary prevention",
subtitle: "Estimate total 10-year CVD risk (fatal and non-fatal MI and stroke) in adults aged 40–80 without established CVD, using the WHO 2019 regional risk charts (21 regions; South Asia chart for Bhutan). Chart versions: Laboratory-based: age, sex, smoking, systolic BP, diabetes, total cholesterol; Non-laboratory: BMI instead of cholesterol, for settings without lipid tests; Used in WHO HEARTS and the WHO PEN package. Risk categories: under 5%, 5–10%, 10–20%, 20–30%, ≥ 30% (WHO). Other tools include QRISK3 (UK), SCORE2 (Europe), and PCE (US). Treat directly without a chart (already high risk): Established CVD (secondary prevention); Diabetes aged ≥ 40 (statin); CKD; Familial hypercholesterolaemia or LDL ≥ 4.9 mmol/L; BP ≥ 160/100; Management by risk (WHO PEN/HEARTS): All: lifestyle advice (stop tobacco, healthy diet with salt under 5 g a day, physical activity 150 min a week, limit alcohol, healthy weight); Risk ≥ 20%: statin and BP treatment if BP is ≥ 130/80 (≥ 140/90 at lower risk). Review every 3–6 months; Risk 10–20%: lifestyle plus BP drugs if BP is persistently ≥ 140/90. Consider a statin; Risk under 10%: lifestyle, and reassess in 1–2 years (5 years if very low); Aspirin is NOT routinely recommended for primary prevention (bleeding outweighs benefit), except selected high-risk individuals per specialist. Risk communication: use heart age or a risk visual. Risk is underestimated with family history of premature CVD, South Asian ethnicity, severe mental illness, autoimmune disease, HIV, and in pre-eclampsia and gestational diabetes histories.",
age: "Adults 40–80", specs: ["medicine","cardio","ph"],
keywords: ["cardiovascular risk assessment","WHO CVD risk charts 2019","non-laboratory risk chart BMI","10-year CVD risk","HEARTS technical package","WHO PEN","statin primary prevention","risk 20% statin","aspirin primary prevention not recommended","QRISK3 SCORE2","total cardiovascular risk","heart age"],
related: ["htn-adult","lipids-adult","dm-adult","familial-hypercholesterolaemia","tobacco-dependence","healthy-diet","obesity-adult","ckd-adult","stroke-adult","acs-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use the WHO 2019 South Asia chart (lab or non-lab) for adults 40–80 without CVD; diabetes ≥ 40, CKD, FH and established CVD are high risk without a chart; ≥ 20% → statin + BP control; all get lifestyle advice; no routine aspirin for primary prevention.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Chart</h4><p>WHO 2019 regional.</p></div>
<div><h4>No lab</h4><p>BMI version.</p></div>
<div><h4>Direct high</h4><p>DM ≥ 40, CKD, FH.</p></div>
<div><h4>≥ 20%</h4><p>Statin + BP.</p></div>
<div><h4>All</h4><p>Lifestyle.</p></div>
<div><h4>Aspirin</h4><p>Not routine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan implements WHO PEN (Package of Essential NCD interventions) and HEARTS at BHU and hospital level — use the WHO South-East Asia/South Asia non-laboratory chart where lipids are unavailable, and record risk in the NCD register ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Total risk guides treatment intensity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Multiplicative effects of risk factors on atherosclerosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Statin thresholds (10% vs 20%) across guidelines.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic risk factors.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP, BMI, glucose/HbA1c, lipids (if available), creatinine, urine albumin.</li></ul>
` },

{ id: "staging", title: "CVD risk tool", html: `
<p>Enter risk factors: the tool gives an approximate risk band and actions (use the official WHO chart for exact values).</p>
<div class="calc" data-calc="cvrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-based treatment.${r(1,2)}</li><li>Lifestyle for all.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atorvastatin")}; ${dr("amlodipine")}; ${dr("enalapril")}; ${dr("losartan")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Over 80: individualise.</li><li>Women with pre-eclampsia/GDM history: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 45, diabetes, BP 128/82", "Statin (diabetes ≥ 40)"],["Age 58 smoker, BP 150/92, no labs", "Non-lab chart; treat BP, stop smoking"],["Risk 8%, wants aspirin", "Not recommended"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>MI, stroke, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess per risk band.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult 40–80, no CVD", [F.s("DM ≥ 40, CKD, FH?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("High risk — statin, BP control")], ["No", F.e("WHO chart → treat by band")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating single risk factors in isolation", "Misallocated treatment", "Total risk"],["Aspirin for everyone", "Bleeding", "Not routine"],["Using chart in established CVD", "Undertreatment", "Secondary prevention"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Chart predictors?", "Age, sex, smoking, SBP, diabetes, cholesterol (or BMI).")}
${qa("Intern/MO", "Statin threshold (WHO)?", "Risk ≥ 20% or diabetes ≥ 40.")}
${qa("Specialist", "Why non-lab chart?", "Settings without lipid testing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO CVD Risk Chart Working Group. Revised risk charts in 21 regions (2019) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7025029" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WHO CVD risk charts (HDR UK summary) (via search summary). <a href="https://www.hdruk.ac.uk/resources/world-health-organization-cardiovascular-disease-risk-charts-revised-models-to-estimate-risk-in-21-global-regions/" target="_blank" rel="noopener">HDR UK</a></li>
<li id="ref-3">WHO CVD risk charts (Oxford repository) (via search summary). <a href="https://ora.ox.ac.uk/objects/uuid:bd588239-907a-4a01-9b55-2ee61ed0a295" target="_blank" rel="noopener">ORA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Chart derivation, predictors, regional variation", "<span class='warn'>Search summary</span>", "Lancet GH 2019"],["Risk bands, HEARTS/PEN thresholds, aspirin", "<span class='warn'>Recalled</span>", "Marked"],["Calculator (approximate bands)", "<span class='pass'>Tested</span>", "cvrcalc"]], "qc")}
` }
]
});
