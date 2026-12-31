/* Osmotic demyelination syndrome (central pontine myelinolysis) — NEW (batch N-398, 22 Dec 2026). Related: hyponatraemia-adult, sodium-adult, locked-in-syndrome, alcohol-adult, refeeding-syndrome, liver-transplant-recipient, hyponatraemia-child, wernicke-encephalopathy, marchiafava-bignami-disease, parkinsons-adult. Sources (search summaries): PMC8786124 (ODS within limits, < 8 mmol/L/24 h for high risk, relowering with water/D5W ± desmopressin); PMC11893709, PMC7015090, PMC7380358 reviews (US 10–12/18 vs high-risk 8; European 10/day; relowering within 12 h, no harm reported, mostly animal/case data); CCJM 2024; PMC7302644 case (late relowering with D5W + desmopressin). High-risk list, biphasic course, clinical features, MRI timing, overcorrection mechanisms, desmopressin clamp, monitoring and outcomes recalled, marked. Calculator: odscalc. */
registerPage({
id: "osmotic-demyelination-syndrome",
title: "Osmotic demyelination syndrome (central pontine myelinolysis)",
subtitle: "Reviews (via search summary): ODS can occur even within correction limits, especially when sodium is under 115; limit correction to under 8 mmol/L in 24 h in high-risk patients; US expert panel — 10–12 mmol/L in 24 h and 18 in 48 h for average risk, 8 in 24 h for high risk; European guideline upper limit 10 mmol/L per day; if the limit is exceeded, relower sodium with water or IV 5% dextrose with or without desmopressin; relowering within about 12 h can prevent demyelination in animal and case data, without reported harm; evidence mostly animal models and case reports. Recalled: high-risk features — sodium ≤ 105 (or < 115 with other risks), hypokalaemia, alcohol use disorder, malnutrition, advanced liver disease, liver transplant, thiazides; typical biphasic course — initial improvement as sodium rises, then 2–6 days later dysarthria, dysphagia, quadriparesis, behavioural change, locked-in syndrome, coma; extrapontine (basal ganglia — parkinsonism, dystonia); MRI may be normal early — changes appear 1–2 weeks later (\"trident\" pontine lesion), repeat MRI; danger of overcorrection from water diuresis when cause removed (hypovolaemia corrected, thiazide stopped, desmopressin effect wears off, cortisol replaced); proactive desmopressin (\"clamp\") strategy; monitor sodium every 2–4 h; supportive care and rehabilitation; outcome better than once thought — many recover partially.",
age: "Adults (mostly), children rarely", specs: ["neuro","medicine","emerg"],
keywords: ["osmotic demyelination syndrome","ods","central pontine myelinolysis","cpm","rapid sodium correction","overcorrection hyponatraemia","locked in after sodium","pontine myelinolysis","extrapontine myelinolysis","sodium correction limit"],
related: ["hyponatraemia-adult","sodium-adult","locked-in-syndrome","alcohol-adult","refeeding-syndrome","liver-transplant-recipient","hyponatraemia-child","wernicke-encephalopathy","marchiafava-bignami-disease","parkinsons-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Correcting long-standing low sodium too fast can damage the brainstem days later (osmotic demyelination: slurred speech, swallowing difficulty, weakness of all limbs, even locked-in syndrome); prevent it by limiting the rise to under 8 mmol/L in any 24 hours in high-risk patients (sodium under 115–120, alcohol, malnutrition, low potassium, liver disease) and about 10 in others, checking sodium every 2–4 hours, and if it overshoots, bring it back down with 5% dextrose or water plus desmopressin — early MRI may be normal.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Fast Na rise.</p></div>
<div><h4>Limit</h4><p>&lt; 8 high risk.</p></div>
<div><h4>Check</h4><p>Na every 2–4 h.</p></div>
<div><h4>Overshoot</h4><p>Re-lower now.</p></div>
<div><h4>Signs</h4><p>Day 2–6, bulbar.</p></div>
<div><h4>MRI</h4><p>May lag 1–2 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, severe hyponatraemia is common with alcohol use, thiazides and vomiting illness; district hospitals should check sodium frequently during correction, avoid large volumes of normal saline in chronic cases without monitoring, and contact JDWNRH physicians early; ${dr("desmopressin")} and ${dr("dextrose")} are used to re-lower sodium if it rises too fast ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but devastating; almost always follows correction of chronic (over 48 hours) hyponatraemia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>In chronic hyponatraemia brain cells lose organic osmolytes to avoid swelling; a rapid rise in sodium shrinks cells faster than osmolytes can be restored, damaging oligodendrocytes and myelin, especially in the pons and basal ganglia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>US guidance allows 10–12 mmol/L per 24 h in average-risk patients, European guidance up to 10; both advise lower limits (8) in high-risk patients.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Biphasic: improvement as sodium rises, then deterioration 2–6 days later.</li><li>Dysarthria, dysphagia, spastic quadriparesis, pseudobulbar palsy, eye-movement problems.</li><li>Confusion, behavioural change, seizures, coma; locked-in syndrome.</li><li>Extrapontine: parkinsonism, dystonia, tremor.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Wernicke encephalopathy", "Ophthalmoplegia, ataxia, confusion — give thiamine"],["Brainstem stroke", "Sudden onset, vascular territory"],["Hepatic encephalopathy", "Liver disease, asterixis, ammonia"],["Hypoxic brain injury", "Arrest history"],["Marchiafava–Bignami disease", "Corpus callosum lesions, alcohol"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Sodium every 2–4 hours during correction; urine output and urine osmolality (water diuresis warning).</li><li>Potassium, glucose, liver tests, alcohol history.</li><li>MRI brain (diffusion/T2) — repeat after 1–2 weeks if early scan normal.</li></ul>
` },

{ id: "staging", title: "ODS risk tool", html: `
<p>Enter sodium values: the tool sets the safe limit and action.</p>
<div class="calc" data-calc="odscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention: set a 24-hour target (high risk under 8 mmol/L; others 10); treat severe symptoms with small hypertonic saline boluses then stop once symptoms improve.${r(1,2)}</li><li>Watch for water diuresis (urine output over 100 mL/h) after cause is removed.</li><li>Overcorrection: re-lower with ${dr("dextrose")} 5% (or oral water) and ${dr("desmopressin")} (e.g. 2 µg IV), recheck sodium hourly.</li><li>Established ODS: supportive care, airway protection, nutrition, physiotherapy, rehabilitation; give ${dr("thiamine")} if alcohol/malnutrition.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Proactive desmopressin "clamp" with controlled hypertonic saline is used in some units for very high-risk patients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Alcohol use disorder, malnutrition, liver disease, hypokalaemia: highest risk.</li><li>Correcting potassium also raises sodium — include in plans.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sodium 108 → 122 in 18 h", "Overcorrected — D5W + desmopressin, target back near 116"],["Patient improving then mute and weak on day 4", "Suspect ODS — MRI, supportive care"],["Huge urine output after saline in vomiting patient", "Water diuresis — check sodium hourly, consider desmopressin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Locked-in syndrome, aspiration pneumonia, long-term disability, death; partial or full recovery possible.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurorehabilitation; repeat MRI; review alcohol and medication causes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Correcting chronic hyponatraemia", [F.s("Set 24 h limit, Na every 2–4 h"), F.a, F.d("Rise exceeds limit?"), F.b([["Yes", F.e("Re-lower: D5W ± desmopressin")], ["No", F.e("Continue, watch urine output")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Infrequent sodium checks", "Missed overshoot", "2–4-hourly checks"],["Ignoring water diuresis", "Rapid rise", "Monitor urine output"],["Assuming normal early MRI excludes ODS", "Missed diagnosis", "Repeat MRI later"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause of ODS?", "Overly rapid correction of chronic hyponatraemia.")}
${qa("Intern/MO", "24-hour limit in high-risk patients?", "Under 8 mmol/L.")}
${qa("Specialist", "How to treat overcorrection?", "Re-lower with 5% dextrose/water and desmopressin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Osmotic demyelination syndrome and sodium correction: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8786124" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hyponatraemia correction limits and relowering: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11893709" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Correction limits, relowering", "<span class='warn'>Search summary</span>", "Reviews/guidelines"],["Risk factors, course, MRI timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "odscalc"]], "qc")}
` }
]
});
