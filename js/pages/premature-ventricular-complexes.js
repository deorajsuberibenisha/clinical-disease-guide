/* Premature ventricular complexes (ectopic beats) — NEW (batch N-191, 22 Dec 2026). Related: palpitations-approach, ventricular-tachycardia, arrhythmogenic-cardiomyopathy, dilated-cardiomyopathy, hf-adult, thyroid-adult, potassium-adult, magnesium-adult, syncope-adult, inherited-arrhythmia-syndromes. Sources (search summaries): PVC/PVC-induced cardiomyopathy reviews and guideline tables (PMC8459311 T20; PMC8183869; PMC7011820 table 9; PMC11084868; PMC5739884; PubMed 25741605, 31122375; CCJM 2016 83:524): most PIC at burden &gt; 10%, optimal test characteristics 16–24%; LVEF decline threshold 10% (RV origin) and 20% (LV origin); 24% "line in sand" (174 patients); catheter ablation preferred for most PIC (JACC EP 2019); 2019 HRS/EHRA/APHRS/LAHRS expert consensus Class I — ablation for frequent monomorphic PVCs suspected of causing cardiomyopathy when AADs ineffective/not tolerated/not preferred; ablation over metoprolol/propafenone for symptomatic RVOT PVCs in normal heart; conservative management with imaging follow-up when LV preserved; burden &gt; 10% → evaluate LV function with periodic echo. 2022 ESC VA guideline not retrieved. Triggers, beta-blocker/verapamil/diltiazem, flecainide in normal heart, CMR if suspected structural disease, exercise test (suppression reassuring), red flags recalled, marked. Calculator: pvccalc. */
registerPage({
id: "premature-ventricular-complexes",
title: "Premature ventricular complexes (ectopic beats)",
subtitle: "Premature ventricular complexes (PVCs, ventricular ectopics) are very common, and most people with a structurally normal heart have no symptoms or only \"skipped beats\". Assess with a 12-lead ECG, echocardiogram and 24–48 h Holter to measure burden. Look for structural heart disease, red flags (syncope, family history of sudden death, exercise-induced or polymorphic PVCs) and PVC-induced cardiomyopathy. The latter usually occurs with a burden above ~10%, and more often above 16–24%. Treat reversible triggers (caffeine, alcohol, stimulants, low K or Mg, thyroid). Reassure benign cases. Treat symptoms with beta-blockers or non-dihydropyridine calcium channel blockers. Catheter ablation is preferred for PVC-induced cardiomyopathy or drug-refractory symptoms.",
age: "Any age; increases with age", specs: ["cardio","medicine"],
keywords: ["premature ventricular complexes","PVC","ventricular ectopics","ventricular extrasystoles","skipped beats","PVC burden","Holter monitor","PVC-induced cardiomyopathy","RVOT ectopy","catheter ablation PVC","bigeminy","palpitations benign"],
related: ["palpitations-approach","ventricular-tachycardia","arrhythmogenic-cardiomyopathy","dilated-cardiomyopathy","hf-adult","thyroid-adult","potassium-adult","magnesium-adult","syncope-adult","inherited-arrhythmia-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PVC cardiomyopathy usually with burden &gt; 10% (best discrimination 16–24%);${r(1)} burden &gt; 10% → assess LV function and repeat echo;${r(2)} ablation preferred for PVC-induced cardiomyopathy.${r(3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Usually benign.</p></div>
<div><h4>Tests</h4><p>ECG, echo, Holter.</p></div>
<div><h4>Burden</h4><p>&gt; 10% matters.</p></div>
<div><h4>Triggers</h4><p>Caffeine, K, thyroid.</p></div>
<div><h4>Drugs</h4><p>BB / CCB.</p></div>
<div><h4>Ablate</h4><p>PVC-CMP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most patients with ectopics and a normal echo need reassurance and trigger reduction (doma/areca, alcohol, energy drinks, caffeine) ${LB.loc()}. Holter monitoring is available at JDWNRH; ablation requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found on Holter in &gt; 50% of adults; frequent PVCs (&gt; 1/min) in ~1–4% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Triggered activity or automaticity (outflow tracts commonest) or re-entry around scar; frequent PVCs cause dyssynchrony → LV dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Burden thresholds and timing of ablation vs drugs.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpitations, "missed beat", thump, fatigue, dyspnoea (if cardiomyopathy); pulse deficit in bigeminy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PACs/aberrancy, ventricular tachycardia, ARVC, sarcoidosis, ischaemic scar, long QT.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG (morphology: LBBB inferior axis = RVOT), K⁺, Mg²⁺, TSH, FBC.</li><li>24–48 h Holter (burden %), echo; exercise test.${r(2)}</li><li>CMR if abnormal echo, non-outflow morphology, or red flags.</li></ul>
` },

{ id: "staging", title: "PVC tool", html: `
<p>Enter Holter count and EF: the tool calculates burden and action.</p>
<div class="calc" data-calc="pvccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance; reduce caffeine, alcohol, stimulants; correct K⁺/Mg²⁺, thyroid.</li><li>Symptomatic, normal heart: beta-blocker or verapamil/diltiazem.</li><li>PVC-induced cardiomyopathy or drug-refractory symptoms: catheter ablation (or amiodarone).${r(3)}</li><li>Burden &gt; 10% with normal EF: echo surveillance (6–12-monthly).${r(2)}</li><li>Structural heart disease: treat underlying condition, HF therapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")}; ${dr("metoprolol")}; ${dr("diltiazem")}; ${dr("amiodarone_iv")}; verapamil, flecainide (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: suppression with exercise reassuring; complex ectopy → evaluate.</li><li>Pregnancy: usually benign; metoprolol if needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anxious woman, ectopics, normal echo, burden 2%", "Reassure, triggers"],["Burden 22%, EF 40%", "PVC-CMP — ablation referral"],["Polymorphic PVCs with exercise + syncope", "Exclude CPVT/ARVC/ischaemia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiomyopathy, rarely triggering VF in structural disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat echo/Holter in high burden; review symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ectopic beats", [F.s("ECG, echo, Holter, electrolytes, TSH"), F.a, F.d("Structural disease or burden &gt; 10%?"), F.b([["Yes", F.e("Cardiology: treat disease, ablation if CMP")], ["No", F.e("Reassure; BB/CCB for symptoms")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No Holter burden", "Missed PVC-CMP", "Quantify"],["Ignoring red flags", "Missed ARVC/CPVT", "Check syncope, family history"],["Over-treating benign PVCs", "Drug side effects", "Reassure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest origin?", "Right ventricular outflow tract.")}
${qa("Intern/MO", "Burden warranting echo surveillance?", "&gt; 10%.")}
${qa("Specialist", "Preferred treatment for PVC-CMP?", "Catheter ablation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PVC-induced cardiomyopathy review (PMC8183869) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8183869" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CCJM. Premature ventricular contractions in primary care (via search summary). <a href="https://www.ccjm.org/content/83/7/524.full.pdf" target="_blank" rel="noopener">CCJM</a></li>
<li id="ref-3">Premature ventricular complex-induced cardiomyopathy (PubMed 31122375) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31122375/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Burden thresholds, ablation role, surveillance", "<span class='warn'>Search summary</span>", "Reviews/HRS 2019"],["Drug choices, red flags", "<span class='warn'>Recalled</span>", "Marked; ESC 2022 not retrieved"],["Calculator", "<span class='pass'>Tested</span>", "pvccalc"]], "qc")}
` }
]
});
