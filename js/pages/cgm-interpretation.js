/* Continuous glucose monitoring (CGM): reading the report — NEW (batch N-252, 22 Dec 2026). Related: type-1-diabetes-adult, dm-adult, insulin-therapy-adult, hypoglycaemia-adult, hba1c-interpretation, dm-pregnancy, dm-child, dka-adult, diabetes-older-adults, mri-safety. Sources (search summaries): Battelino T, et al. Clinical targets for CGM data interpretation: International Consensus on Time in Range (Diabetes Care 2019; PubMed 31177185; PMC6973648; NIDDK summary): TIR 70–180 mg/dL &gt; 70% and TBR &lt; 70 mg/dL &lt; 4% for most adults with T1D/T2D; TBR level 2 &lt; 54 mg/dL &lt; 1%; CV &lt; 36%; ≥ 70% data from 14 days; separate targets for older/high-risk and pregnancy. TAR targets, GMI, TIR–HbA1c relation, approach and pitfalls, NICE 2022 eligibility recalled, marked. Calculator: cgmcalc. */
registerPage({
id: "cgm-interpretation",
title: "Continuous glucose monitoring (CGM): reading the report",
subtitle: "CGM (real-time or intermittently scanned) measures interstitial glucose every 1–15 minutes. Use the standardised Ambulatory Glucose Profile (AGP) report from 14 days with at least 70% sensor wear. Core metrics (International Consensus on Time in Range 2019), for most adults with type 1 or type 2 diabetes: Time in range (TIR) 3.9–10.0 mmol/L (70–180 mg/dL): over 70% (correlates with HbA1c about 7%; each 10% change in TIR is about 0.5–0.8% HbA1c); Time below range (TBR) under 3.9 mmol/L: under 4%. Under 3.0 mmol/L (level 2): under 1%; Time above range (TAR) over 10: under 25%. Over 13.9: under 5%; Coefficient of variation (CV) 36% or less (higher means unstable, more hypoglycaemia); Glucose management indicator (GMI): an estimated HbA1c from mean glucose. It may differ from lab HbA1c; Older or high-risk patients: TIR over 50%, TBR under 1%. Pregnancy with type 1 diabetes: TIR 3.5–7.8 mmol/L over 70%. Approach: Address hypoglycaemia FIRST: look at time, pattern and cause (nocturnal: reduce basal; post-exercise; alcohol; insulin stacking); Then hyperglycaemia patterns: overnight or fasting rise (basal), post-meal spikes (bolus timing, pre-bolus 15–20 minutes, carbohydrate counting), dawn phenomenon; Then variability; Pitfalls: Sensor lag of about 5–15 minutes behind blood glucose (confirm with fingerstick if symptoms do not match, or glucose is changing rapidly); Compression lows at night; Interference (high-dose vitamin C, paracetamol in some older sensors, hydroxyurea); Remove before MRI; Who benefits: type 1 diabetes (all, NICE NG17/18 2022), type 2 on multiple daily insulin, problematic hypoglycaemia, pregnancy.",
age: "All ages", specs: ["endo","medicine","paeds"],
keywords: ["continuous glucose monitoring","CGM report","ambulatory glucose profile AGP","time in range 70%","time below range 4%","level 2 hypoglycaemia 1%","coefficient of variation 36%","glucose management indicator GMI","Libre Dexcom","flash glucose monitoring","nocturnal hypoglycaemia CGM","sensor lag fingerstick"],
related: ["type-1-diabetes-adult","dm-adult","insulin-therapy-adult","hypoglycaemia-adult","hba1c-interpretation","dm-pregnancy","dm-child","dka-adult","diabetes-older-adults","mri-safety"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">From a 14-day AGP with ≥ 70% wear: aim TIR &gt; 70% (3.9–10 mmol/L), TBR &lt; 4% (&lt; 1% below 3.0), TAR &lt; 25%, CV ≤ 36%; fix hypoglycaemia first, then overnight/fasting highs (basal), then post-meal spikes (bolus timing); confirm odd readings with a fingerstick.${r(1,2,3)}</p>
<div class="glance">
<div><h4>TIR</h4><p>&gt; 70%.</p></div>
<div><h4>TBR</h4><p>&lt; 4%.</p></div>
<div><h4>&lt; 3.0</h4><p>&lt; 1%.</p></div>
<div><h4>CV</h4><p>≤ 36%.</p></div>
<div><h4>Data</h4><p>14 d, ≥ 70%.</p></div>
<div><h4>Order</h4><p>Lows first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CGM sensors are not yet widely available through the Bhutan health system — patients may buy them abroad; the same principles apply to structured fingerstick logs (fasting, pre-meal, 2 h post-meal, bedtime) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CGM metrics complement HbA1c ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Interstitial glucose lags blood glucose by minutes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TIR targets in older and pregnant populations.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hypoglycaemia symptoms, nocturnal events, post-meal highs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sensor error, compression lows, interference.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>AGP report, HbA1c, fingerstick checks.</li></ul>
` },

{ id: "staging", title: "CGM tool", html: `
<p>Enter AGP metrics: the tool flags targets and priorities.</p>
<div class="calc" data-calc="cgmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hypo first, then basal, then bolus.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Insulin adjustment; ${dr("glucagon")} for severe hypoglycaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: tighter range.</li><li>Older: avoid lows.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TIR 72%, TBR 9%", "Reduce insulin — lows first"],["Overnight rise from 6 to 12", "Increase basal / dawn phenomenon"],["GMI 7.0, HbA1c 8.2", "Discordance — check anaemia, haemoglobin variant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin reactions, alarm fatigue, misreading.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review AGP every 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("AGP report", [F.s("≥ 70% data?"), F.a, F.d("TBR > 4% or < 3.0 > 1%?"), F.b([["Yes", F.e("Fix hypoglycaemia first")], ["No", F.e("Address highs: basal then bolus")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Chasing highs before lows", "Severe hypos", "Lows first"],["Ignoring sensor lag", "Overcorrection", "Fingerstick"],["Too little data", "Misleading", "≥ 70% wear"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "TIR target?", "&gt; 70%.")}
${qa("Intern/MO", "TBR target?", "&lt; 4% (&lt; 1% below 3.0).")}
${qa("Specialist", "CV target?", "≤ 36%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Battelino T, et al. International consensus on time in range (Diabetes Care 2019) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31177185/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NIDDK. Clinical targets for CGM data (via search summary). <a href="https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/clinical-targets-for-continuous-glucose-monitoring-data" target="_blank" rel="noopener">NIDDK</a></li>
<li id="ref-3">Time in range consensus full text (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6973648" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["TIR/TBR/CV/data targets", "<span class='warn'>Search summary</span>", "Consensus 2019"],["TAR, GMI, approach, pitfalls", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cgmcalc"]], "qc")}
` }
]
});
