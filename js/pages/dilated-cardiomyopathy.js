/* Dilated cardiomyopathy — NEW (batch N-183, 22 Dec 2026). Related: cardiomyopathy-adult, hf-adult, hypertrophic-cardiomyopathy, myocarditis, alcohol-adult, heart-disease-pregnancy, af-adult, mitral-regurgitation, ventricular-tachycardia, thyroid-adult. Sources (search summaries): Arbelo E, et al. 2023 ESC Guidelines for the management of cardiomyopathies (PubMed 37622657; ESC pages; ACC Ten Points; Eur Heart J 2024 45:1101 corrigendum): first guideline covering all cardiomyopathies including DCM and NDLVC; pharmacological treatment of DCM same as chronic HF; genetic testing with counselling class I (B); SCD risk varies by cause and genotype; pregnancy and postpartum raise risk — MDT; lifestyle/alcohol section. Four pillars (ARNI/ACEi, beta-blocker, MRA, SGLT2i), ICD LVEF ≤ 35% after ≥ 3 months GDMT (weaker for non-ischaemic), LMNA earlier ICD, CRT LBBB ≥ 150 ms, alcohol abstinence reversibility, anthracycline monitoring, peripartum bromocriptine, thiamine (beriberi) recalled, marked. Calculator: dcmcheck. */
registerPage({
id: "dilated-cardiomyopathy",
title: "Dilated cardiomyopathy",
subtitle: "Dilated cardiomyopathy is left (or biventricular) dilatation with systolic dysfunction that is not explained by coronary disease or abnormal loading. Causes include genetic variants (TTN, LMNA and others; up to 40% are familial), alcohol, chemotherapy (anthracyclines, trastuzumab), myocarditis, the peripartum state, tachycardia, thyroid disease, nutritional deficiency (thiamine, selenium) and Chagas disease. It presents as heart failure, arrhythmia or embolism. Treatment is standard heart-failure therapy (the four pillars, plus devices) and removal of the cause. ESC 2023 recommends genetic testing with counselling, and family screening.",
age: "Adults 20–60; children (familial, myocarditis)", specs: ["cardio","medicine"],
keywords: ["dilated cardiomyopathy","DCM","non-ischaemic cardiomyopathy","alcoholic cardiomyopathy","peripartum cardiomyopathy","chemotherapy cardiotoxicity","familial cardiomyopathy","LMNA","titin","tachycardia-induced cardiomyopathy","LV systolic dysfunction","heart failure reduced ejection fraction"],
related: ["cardiomyopathy-adult","hf-adult","hypertrophic-cardiomyopathy","myocarditis","alcohol-adult","heart-disease-pregnancy","af-adult","mitral-regurgitation","ventricular-tachycardia","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">DCM drug treatment = chronic HF therapy;${r(2)} genetic testing with counselling is class I;${r(1)} SCD risk depends on cause and genotype.${r(1)}</p>
<div class="glance">
<div><h4>Echo</h4><p>Dilated, low EF.</p></div>
<div><h4>Exclude</h4><p>CAD, valves.</p></div>
<div><h4>Causes</h4><p>Genes, alcohol, chemo.</p></div>
<div><h4>Treat</h4><p>4 pillars.</p></div>
<div><h4>Devices</h4><p>ICD/CRT.</p></div>
<div><h4>Family</h4><p>Screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol is a leading reversible cause in Bhutan — complete abstinence can restore function ${LB.loc()}. Check thiamine status in heavy drinkers and malnourished patients; offer echo to first-degree relatives of young DCM patients ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~1:250–500; leading indication for heart transplantation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Myocyte loss/dysfunction → dilatation, functional MR, neurohormonal activation, arrhythmia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Primary-prevention ICD benefit in non-ischaemic DCM is debated; genotype (LMNA, FLNC) shifts thresholds.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dyspnoea, orthopnoea, oedema, fatigue, palpitations, syncope, embolic stroke; displaced apex, S3, functional MR murmur.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ischaemic cardiomyopathy, valvular disease, hypertensive heart disease, myocarditis, sarcoidosis, haemochromatosis, takotsubo.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, ECG, BNP; coronary angiography/CTCA to exclude CAD; cardiac MRI (LGE pattern, inflammation).</li><li>TSH, ferritin, HIV, thiamine (if risk), CK (muscular dystrophy).</li><li>Genetic testing with counselling; family ECG/echo.${r(1)}</li></ul>
` },

{ id: "staging", title: "DCM tool", html: `
<p>Enter values and tick features: the tool suggests cause-directed and device steps.</p>
<div class="calc" data-calc="dcmcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>GDMT: ARNI/ACEi/ARB, beta-blocker, MRA, SGLT2 inhibitor; diuretics for congestion.${r(2)}</li><li>Remove cause: alcohol abstinence, stop cardiotoxins, rate/rhythm control, thiamine, thyroid treatment.</li><li>ICD if LVEF ≤ 35% despite ≥ 3 months GDMT (earlier with high-risk genotype); CRT if QRS ≥ 150 ms LBBB.</li><li>Anticoagulate AF/LV thrombus; advanced HF — transplant/LVAD.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sacubitril")}; ${dr("enalapril")}; ${dr("bisoprolol")}; ${dr("spironolactone")}; ${dr("dapagliflozin")}; ${dr("furosemide")}; ${dr("thiamine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Peripartum cardiomyopathy: late pregnancy to 5 months postpartum; ACEi after delivery; bromocriptine (specialist); future pregnancy counselling.</li><li>Childhood cancer survivors (anthracyclines): lifelong echo surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["35-year-old heavy drinker, EF 25%", "Abstinence + GDMT; reassess at 3–6 months"],["Breathless 2 months postpartum", "Peripartum cardiomyopathy — echo"],["DCM with AV block in young adult", "Think LMNA — early ICD discussion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HF, VT/SCD, AF, thromboembolism, functional MR.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Uptitrate GDMT; echo at 3–6 months; family screening every 3–5 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("LV dilatation + low EF", [F.s("Exclude CAD/valve disease; MRI"), F.a, F.d("Reversible cause?"), F.b([["Yes", F.e("Treat cause + GDMT")], ["No", F.e("GDMT, genetics, devices, family screening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ICD before GDMT optimisation", "Unneeded device", "Reassess EF after 3 months"],["Ignoring alcohol", "Missed reversibility", "Ask, support abstinence"],["No family screening", "Missed relatives", "Echo/ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest reversible cause?", "Alcohol (also tachycardia, thyroid, thiamine).")}
${qa("Intern/MO", "Four pillars?", "ARNI/ACEi, beta-blocker, MRA, SGLT2 inhibitor.")}
${qa("Specialist", "High-risk genotype?", "LMNA (also FLNC, RBM20, DSP).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arbelo E, et al. 2023 ESC Guidelines for cardiomyopathies (PubMed 37622657) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37622657" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACC. 2023 ESC cardiomyopathies key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/08/30/02/53/2023-esc-guidelines-for-cardiomyopathies-esc-2023" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">ESC Cardiomyopathy guidelines page (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Cardiomyopathy-Guidelines" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HF therapy, genetic testing, SCD by genotype", "<span class='warn'>Search summary</span>", "ESC 2023"],["ICD/CRT thresholds, causes, PPCM", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dcmcheck"]], "qc")}
` }
]
});
