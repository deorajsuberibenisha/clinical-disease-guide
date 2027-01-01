/* Gordon syndrome (pseudohypoaldosteronism type 2) — NEW (batch N-448, 22 Dec 2026). Related: monogenic-hypertension, apparent-mineralocorticoid-excess, liddle-syndrome, primary-aldosteronism, ckd-adult, genetic-counselling, glucocorticoid-remediable-aldosteronism, renal-tubular-acidosis, short-stature, gitelman-bartter. Sources (search summaries): GeneReviews pseudohypoaldosteronism type II NBK65707 (electrolyte and blood pressure abnormalities in children and adults often corrected with thiazide diuretics); reviews PMC12173208, PMC12436166, PMC6947027 and Pediatr Nephrol 2024 10.1007/s00467-024-06590-4 (rare monogenic hypertension with hyperkalaemia and metabolic acidosis; WNK1, WNK4, KLHL3 and CUL3 variants constitutively activating the sodium-chloride cotransporter; KLHL3 and CUL3 normally degrading WNK kinases; thiazide sensitivity as the final indicator; case reports of correction on low-dose thiazide, normalisation on chlorothiazide, and hydrochlorothiazide hypersensitivity with very low doses; frequent diagnostic delay). The mirror-image relationship with Gitelman syndrome, the full biochemical pattern including suppressed renin and non-suppressed aldosterone, short stature and dental findings, the late appearance of hypertension relative to the biochemistry, and the drug hazards recalled, marked. Calculator: gordoncalc. */
registerPage({
id: "gordon-syndrome",
title: "Gordon syndrome (pseudohypoaldosteronism type 2)",
subtitle: "GeneReviews and reviews (via search summary): this is a rare inherited monogenic form of hypertension associated with hyperkalaemia and metabolic acidosis, in which the electrolyte and blood pressure abnormalities in children and adults are often corrected with thiazide diuretics; several genes are involved, with variants in WNK1, WNK4, KLHL3 and CUL3, and the mechanism is that heterozygous mutations in these genes constitutively activate the sodium-chloride cotransporter leading to abnormally increased salt reabsorption and salt-sensitive hypertension, KLHL3 and CUL3 normally degrading WNK kinases so that loss of them raises WNK activity; thiazide sensitivity is a key feature, and increased sensitivity to a thiazide diuretic has been called the final indicator of a possible diagnosis; in reported cases a 14-year-old with no hypertension had gradual correction of the electrolyte disturbances on low-dose thiazides, one girl's blood pressure and electrolytes normalised completely after switching to chlorothiazide, and an adult with a KLHL3 variant showed hypersensitivity to hydrochlorothiazide so doses were kept very low; because of its rarity the diagnosis is often delayed. Recalled: this is the mirror image of Gitelman syndrome and that is the clearest way to hold it in mind — where Gitelman syndrome loses cotransporter function and produces low blood pressure with hypokalaemia and alkalosis, this condition gains function and produces hypertension with hyperkalaemia and acidosis, and the same drug that harms one treats the other; the picture that should prompt the test is hyperkalaemia out of proportion to renal function in a patient who is not on an angiotensin blocker or potassium-sparing diuretic, with a normal or even raised glomerular filtration rate, a hyperchloraemic metabolic acidosis, suppressed renin and an aldosterone that is normal or only mildly raised rather than suppressed, and often short stature with dental abnormalities in children; the hypertension frequently appears later than the biochemistry, so a child may have only hyperkalaemia for years, which is why it is so often missed or attributed to laboratory error and repeated samples; the practical warnings are that angiotensin-converting enzyme inhibitors, angiotensin receptor blockers, spironolactone and potassium supplements are all hazardous here and can precipitate dangerous hyperkalaemia, and that the thiazide dose required is often a small fraction of the usual one so starting at a standard adult dose risks severe hypokalaemia and hypotension.",
age: "Children, adolescents and adults", specs: ["neph","cardio","endo"],
keywords: ["gordon syndrome","pseudohypoaldosteronism type 2","familial hyperkalaemic hypertension","wnk1 wnk4 klhl3 cul3","hyperkalaemia with normal kidney function","hyperchloraemic acidosis with hypertension","thiazide sensitive hypertension","mirror image of gitelman syndrome"],
related: ["monogenic-hypertension","apparent-mineralocorticoid-excess","liddle-syndrome","primary-aldosteronism","ckd-adult","genetic-counselling","glucocorticoid-remediable-aldosteronism","renal-tubular-acidosis","short-stature","gitelman-bartter"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hyperkalaemia with a normal or raised glomerular filtration rate, hyperchloraemic acidosis and hypertension, in someone taking no angiotensin blocker or potassium-sparing drug, is Gordon syndrome — the mirror image of Gitelman syndrome; a thiazide corrects it, often at a small fraction of the usual dose, while angiotensin blockers, spironolactone and potassium supplements are hazardous.${r(1,2)}</p>
<div class="glance">
<div><h4>Potassium</h4><p>High.</p></div>
<div><h4>Kidneys</h4><p>Working.</p></div>
<div><h4>Acidosis</h4><p>Hyperchloraemic.</p></div>
<div><h4>Renin</h4><p>Suppressed.</p></div>
<div><h4>Treat</h4><p>Thiazide, small dose.</p></div>
<div><h4>Avoid</h4><p>Spironolactone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, do not dismiss a persistently high potassium with normal kidney function as a laboratory error or a haemolysed sample — check the chloride and bicarbonate, measure renin and aldosterone, and look at the blood pressure. A low dose of ${dr("hydrochlorothiazide")} corrects both the potassium and the pressure; start low, because these patients are unusually sensitive. Stop any ${dr("enalapril")}, ${dr("losartan")}, ${dr("spironolactone")} or potassium supplement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant or recessive monogenic hypertension ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gain of function of the thiazide-sensitive sodium-chloride cotransporter, through WNK1 or WNK4 variants or loss of the KLHL3-CUL3 complex that degrades WNK kinases, increases salt reabsorption and impairs potassium and hydrogen secretion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether low-dose thiazide alone suffices long term.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hyperkalaemia with a normal or raised glomerular filtration rate; hyperchloraemic metabolic acidosis.</li><li>Hypertension, often appearing years after the biochemical abnormality.</li><li>Suppressed renin with a normal or only mildly raised aldosterone; short stature and dental abnormalities in some children.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Chronic kidney disease", "Reduced glomerular filtration rate"],["Drug-induced hyperkalaemia", "Angiotensin blocker, spironolactone or potassium supplement"],["Addison disease", "Hypotension, low sodium, high renin"],["Type 4 renal tubular acidosis", "Often diabetic nephropathy; low aldosterone effect"],["Gitelman syndrome", "The mirror image: low pressure, hypokalaemia, alkalosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Potassium, chloride, bicarbonate, creatinine with estimated glomerular filtration rate.</li><li>Plasma renin and aldosterone; exclude causative drugs.</li><li>WNK1, WNK4, KLHL3 and CUL3 sequencing; a therapeutic trial of low-dose thiazide supports the diagnosis.</li></ul>
` },

{ id: "staging", title: "Gordon syndrome tool", html: `
<p>Enter potassium, bicarbonate, glomerular filtration rate and blood pressure: the tool sorts the causes and guides dosing.</p>
<div class="calc" data-calc="gordoncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("hydrochlorothiazide")} at a LOW starting dose, titrated by potassium and blood pressure — sensitivity is often marked.${r(1,2)}</li><li>Stop angiotensin-converting enzyme inhibitors, angiotensin receptor blockers, ${dr("spironolactone")} and potassium supplements.</li><li>Dietary salt and potassium moderation.</li><li>Family testing and counselling; test relatives with unexplained hyperkalaemia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Thiazides correct both the electrolytes and the pressure because they block the overactive cotransporter directly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: hyperkalaemia may precede hypertension by years; short stature and dental problems occur.</li><li>Adults: may present as resistant hypertension with unexplained hyperkalaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated 'haemolysed' potassium results", "Take a fresh careful sample and investigate properly"],["Severe hypokalaemia after starting thiazide", "Dose was too high — reduce markedly"],["Hyperkalaemia worsening on an angiotensin blocker", "Stop it; it is contraindicated here"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiac arrhythmia from hyperkalaemia, hypertensive end-organ damage, growth failure in children.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly potassium, bicarbonate, creatinine and blood pressure until stable, then 6-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hyperkalaemia with normal kidney function", [F.s("Check chloride and bicarbonate, renin, aldosterone, blood pressure; review drugs"), F.a, F.d("Hyperchloraemic acidosis with hypertension and suppressed renin, off causative drugs?"), F.b([["Yes", F.e("Gordon syndrome likely: low-dose thiazide trial and genetic testing")], ["No", F.e("Chronic kidney disease, drugs or adrenal causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it a sample error", "Years of delay", "Investigate persistent hyperkalaemia"],["Standard adult thiazide dose", "Severe hypokalaemia and hypotension", "Start low and titrate"],["Adding spironolactone for hypertension", "Dangerous hyperkalaemia", "Use a thiazide instead"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which electrolyte pattern?", "Hyperkalaemia with hyperchloraemic acidosis and hypertension.")}
${qa("Intern/MO", "Which drug class treats it?", "Thiazide diuretics.")}
${qa("Specialist", "Which condition is its mirror image?", "Gitelman syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Pseudohypoaldosteronism type II (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK65707/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Review of familial hyperkalaemic hypertension (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6947027" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and mechanism, thiazide correction and sensitivity, diagnostic delay", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Mirror-image framing, full biochemical pattern, late hypertension, drug hazards", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gordoncalc"]], "qc")}
` }
]
});
