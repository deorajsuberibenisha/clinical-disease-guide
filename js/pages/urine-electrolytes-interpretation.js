/* Urine electrolytes interpretation (urine sodium, osmolality, FENa, FEurea) — NEW (batch N-357, 22 Dec 2026). Related: hyponatraemia-adult, aki-adult, diabetes-insipidus, potassium-adult, metabolic-acidosis, urinalysis-interpretation, polyuria-thirst, ckd-electrolytes, contrast-associated-aki, exercise-associated-hyponatraemia. Sources (search summaries): Gotfried J et al. Finding the cause of acute kidney injury: which index of fractional sodium excretion is better? (Cleve Clin J Med 2012;79:121 — FENa < 1% prerenal, > 3% intrinsic; FEurea < 35% prerenal; FEurea useful on diuretics; limitations); MDedge/The Hospitalist How should urine electrolytes be ordered and interpreted (hyponatraemia — low UNa in hypovolaemia, cirrhosis, HF, tea-and-toast, beer potomania, polydipsia; high in diuretics; SIADH UNa > 20–40; UNa not Uosm differentiates SIADH vs hypovolaemia; CKD/nonoliguric limitations); PMC6390907; CJASN 2022 systematic review (FENa > 1% specificity 54%). Uosm < 100, urine K, urine anion gap, paired serum recalled, marked. Calculator: uelytecalc. */
registerPage({
id: "urine-electrolytes-interpretation",
title: "Urine electrolytes interpretation (urine sodium, osmolality, FENa, FEurea)",
subtitle: "Via search summary. Acute kidney injury: FENa below 1% favours prerenal AKI; above 3% suggests intrinsic injury; FEurea below 35% suggests prerenal AKI (useful on diuretics); above 50% suggests intrinsic; Pitfalls: low FENa in GN, contrast, sepsis, heart or liver failure; FEurea is unreliable in sepsis; Hyponatraemia: Urine Na below 20–30 suggests hypovolaemia, heart failure, cirrhosis or low solute intake; Urine Na above 20–40 suggests SIADH or diuretics; Urine osmolality is high in both hypovolaemia and SIADH; urine Na is the better discriminator; Recalled: Urine osmolality below 100 suggests polydipsia or low solute intake; Urine K above 20–30 mmol/L with hypokalaemia suggests renal loss; Urine anion gap in normal anion gap acidosis; Always take a spot sample with paired serum;",
age: "Adults", specs: ["neph","medicine","emerg"],
keywords: ["urine sodium","urine osmolality","FENa","fractional excretion of urea","prerenal AKI","acute tubular necrosis","SIADH urine sodium","hyponatraemia work-up","urine potassium","urine anion gap","diuretic effect","spot urine electrolytes"],
related: ["hyponatraemia-adult","aki-adult","diabetes-insipidus","potassium-adult","metabolic-acidosis","urinalysis-interpretation","polyuria-thirst","ckd-electrolytes","contrast-associated-aki","exercise-associated-hyponatraemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Spot urine sodium, osmolality and fractional excretions help only alongside the history, volume status and urinalysis: in AKI a FENa below 1% (or FEurea below 35% if on diuretics) suggests a prerenal state and above 3% intrinsic injury, with many exceptions; in hyponatraemia a urine sodium below about 30 mmol/L points to low effective volume (dehydration, heart failure, cirrhosis), while a higher sodium with concentrated urine suggests SIADH or diuretics, and urine osmolality below 100 suggests excess water or low solute intake.${r(1,2,3)}</p>
<div class="glance">
<div><h4>FENa</h4><p>&lt;1% prerenal.</p></div>
<div><h4>FEurea</h4><p>&lt;35% on diuretics.</p></div>
<div><h4>UNa low</h4><p>Low volume.</p></div>
<div><h4>UNa high</h4><p>SIADH/diuretic.</p></div>
<div><h4>Uosm &lt;100</h4><p>Water excess.</p></div>
<div><h4>Context</h4><p>Always.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, urine sodium and osmolality may only be available at referral hospitals — send paired serum and urine together before giving fluids or diuretics where possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Formulas: FENa = (UNa × PCr) / (PNa × UCr) × 100; FEurea = (Uurea × PCr) / (Purea × UCr) × 100 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Intact tubules conserve sodium and urea when perfusion falls; damaged tubules cannot.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cut-offs and diagnostic accuracy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Interpret with volume status, drugs, urine output.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Prerenal, ATN, GN, obstruction; hypovolaemic vs euvolaemic vs hypervolaemic hyponatraemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Paired serum and urine Na, K, creatinine, urea, osmolality; urinalysis with microscopy.</li></ul>
` },

{ id: "staging", title: "Urine electrolytes tool", html: `
<p>Enter paired values: the tool calculates FENa/FEurea and interprets.</p>
<div class="calc" data-calc="uelytecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Use results to guide fluids, fluid restriction or diuretic withdrawal.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")} and thiazides raise urine sodium for 12–24 h.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: baseline high FENa limits use.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On furosemide, FENa 2%", "Use FEurea"],["Hyponatraemia, UNa 50, euvolaemic", "SIADH — exclude hypothyroidism, adrenal insufficiency"],["Uosm 60", "Primary polydipsia / beer potomania"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misinterpretation leads to wrong fluids.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat with clinical change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Spot urine electrolytes", [F.s("AKI or hyponatraemia?"), F.a, F.d("Diuretics given?"), F.b([["Yes", F.e("Use FEurea / interpret cautiously")], ["No", F.e("FENa / UNa thresholds")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using FENa on diuretics", "False intrinsic", "FEurea"],["Relying on Uosm for SIADH vs hypovolaemia", "Misclassification", "Use UNa"],["Ignoring urinalysis", "Missed GN", "Microscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "FENa prerenal?", "< 1%.")}
${qa("Intern/MO", "On diuretics?", "FEurea < 35%.")}
${qa("Specialist", "SIADH urine sodium?", "> 20–40 mmol/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cleve Clin J Med 2012 FENa vs FEurea (via search summary). <a href="https://www.ccjm.org/content/79/2/121.full.pdf" target="_blank" rel="noopener">CCJM</a></li>
<li id="ref-2">How should urine electrolytes be interpreted (via search summary). <a href="https://mdedge.com/content/how-should-urine-electrolytes-be-ordered-and-interpreted-acute-kidney-injury-and-electrolyte" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-3">Urine indices review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6390907/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cut-offs", "<span class='warn'>Search summary</span>", "Reviews"],["Uosm, urine K", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "uelytecalc"]], "qc")}
` }
]
});
