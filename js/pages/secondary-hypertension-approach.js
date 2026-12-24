/* Secondary hypertension: who to screen and how — NEW (batch N-365, 22 Dec 2026). Related: htn-adult, resistant-hypertension, primary-aldosteronism, renal-artery-stenosis, osa-adult, cushing-syndrome, thyroid-adult, ckd-adult, monogenic-hypertension, bicuspid-aortic-valve. Sources (search summaries): 2024 ESC Guidelines for the management of elevated blood pressure and hypertension (Eur Heart J 2024;45:3912 — screening for secondary hypertension if diagnosed < 40 years except obese young adults where OSA screening first; signs/symptoms; resistant hypertension; PA screening with renin/aldosterone considered in all confirmed hypertension IIa/B; opportunistic BP screening every 3 years < 40, yearly ≥ 40); ACC Ten points 2024 ESC; PCR online review; PMC11857694. Cause list, prevalence, clues recalled, marked. Calculator: sechtncalc. */
registerPage({
id: "secondary-hypertension-approach",
title: "Secondary hypertension: who to screen and how",
subtitle: "2024 ESC (via search summary): Screen adults diagnosed before age 40, those with suggestive features, and resistant hypertension. In obese young adults, check for sleep apnoea first; Consider aldosterone/renin screening for primary aldosteronism in all adults with confirmed hypertension (IIa); Recalled causes: Primary aldosteronism (5–10%; more in resistant hypertension); OSA; Renal parenchymal disease; renovascular (fibromuscular dysplasia in young women, atheroma in older adults); Drugs: NSAIDs, combined pill, steroids, decongestants, VEGF inhibitors, alcohol; Phaeochromocytoma, Cushing, thyroid, coarctation; Clues: hypokalaemia, sudden onset or worsening, flash pulmonary oedema, creatinine rise of more than 30% on ACE inhibitor, paroxysms, target organ damage out of proportion.",
age: "Adults (and children — see paediatric page)", specs: ["cardio","endo","neph","medicine"],
keywords: ["secondary hypertension","young hypertension","resistant hypertension","primary aldosteronism","aldosterone renin ratio","renal artery stenosis","fibromuscular dysplasia","sleep apnoea hypertension","drug-induced hypertension","phaeochromocytoma","coarctation","ESC 2024 hypertension"],
related: ["htn-adult","resistant-hypertension","primary-aldosteronism","renal-artery-stenosis","osa-adult","cushing-syndrome","thyroid-adult","ckd-adult","monogenic-hypertension","bicuspid-aortic-valve"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Look for a secondary cause when high blood pressure starts before 40, is severe or resistant to three drugs, rises suddenly, comes with low potassium, flash pulmonary oedema, a big creatinine rise on ACE inhibitors, paroxysms of headache, sweating and palpitations, or Cushingoid features: check renin and aldosterone (primary aldosteronism is common and treatable), ask about snoring and medicines (NSAIDs, the pill, steroids, decongestants), and test kidney function, urine, thyroid, and arm-leg pressures for coarctation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Screen if</h4><p>&lt; 40, resistant.</p></div>
<div><h4>Commonest</h4><p>Aldosteronism, OSA.</p></div>
<div><h4>Low K</h4><p>Renin/aldosterone.</p></div>
<div><h4>Drugs</h4><p>NSAIDs, pill, steroids.</p></div>
<div><h4>ACEi Cr ↑</h4><p>Renal artery.</p></div>
<div><h4>Paroxysms</h4><p>Phaeo.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, aldosterone and renin assays may need referral to India; start with potassium, creatinine, urine dipstick, TSH and medication review at the district hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>5–15% of hypertension is secondary (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hormonal excess, renal salt retention, sympathetic activation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal vs targeted aldosteronism screening.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Depends on cause: hypokalaemia, snoring, bruits, radio-femoral delay, striae.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>White-coat effect, poor adherence, measurement error.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&E, eGFR, urine ACR, TSH, aldosterone/renin ratio, ECG; targeted: metanephrines, overnight dexamethasone test, renal Doppler/CTA, sleep study.</li></ul>
` },

{ id: "staging", title: "Secondary hypertension tool", html: `
<p>Tick features: the tool suggests tests.</p>
<div class="calc" data-calc="sechtncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; continue BP control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("spironolactone")} for aldosteronism; stop offending drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young women: fibromuscular dysplasia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 170/100, K 3.1, age 35", "Aldosterone/renin (off interfering drugs)"],["Creatinine up 40% on ramipril", "Renal artery imaging"],["Episodic headache, sweats, BP spikes", "Plasma metanephrines"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Target organ damage from delayed diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist (endocrine/renal) as indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New hypertension", [F.s("Age, severity, K, drugs, clues"), F.a, F.d("Screening criteria met?"), F.b([["Yes", F.e("ARR, renal, TSH ± targeted tests")], ["No", F.e("Standard management; ARR if resistant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking potassium", "Missed aldosteronism", "U&E"],["Ignoring NSAIDs", "Drug-induced BP", "Medication review"],["ARR on spironolactone", "False result", "Stop interfering drugs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest endocrine cause?", "Primary aldosteronism.")}
${qa("Intern/MO", "Age cut-off for screening?", "< 40 years.")}
${qa("Specialist", "Obese young adult first test?", "Sleep apnoea screening.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2024 ESC hypertension guideline (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Arterial-hypertension" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ACC key points ESC 2024 (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/09/05/14/11/2024-esc-guidelines-for-bp-esc-2024" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">Review of ESC 2024 hypertension (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11857694/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening criteria", "<span class='warn'>Search summary</span>", "ESC 2024"],["Causes, clues", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sechtncalc"]], "qc")}
` }
]
});
