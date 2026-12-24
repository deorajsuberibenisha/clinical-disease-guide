/* Pseudohypoaldosteronism type 1 (neonatal salt wasting) — NEW (batch N-351, 22 Dec 2026). Related: congenital-adrenal-hyperplasia, hyponatraemia-child, potassium-adult, renal-tubular-acidosis, ftt-child, uti-child, monogenic-hypertension, aki-child, cerebral-salt-wasting, adrenal-insufficiency. Sources (search summaries): Amin N et al. PHA1: clinical features and management in infancy (PMC3922296 — systemic harder to control; salbutamol, calcium resonium, low-K feeds; short steroid courses before weaning); Clinical Pediatric Endocrinology review (PMC5537208 — renal form salt stops by 1–3 years; systemic 6–7 g/day salt); Güran T et al. (PMC3119449 — systemic lifelong salt and K-lowering; rashes precede crises); Alkhatib case (PMC10822876 — renal AD, systemic AR; SPS in feeds); Challenges in diagnosis and management of PHA1 (PMC4428644). Differentials, steroid non-response, acute care recalled, marked. Calculator: phacalc. */
registerPage({
id: "pseudohypoaldosteronism",
title: "Pseudohypoaldosteronism type 1 (neonatal salt wasting)",
subtitle: "Aldosterone resistance causing neonatal salt wasting, hyponatraemia, hyperkalaemia and acidosis with very high renin and aldosterone (via search summary). Renal PHA1 (autosomal dominant, MR gene): Responds to salt; Needs often end by age 1–3; Systemic PHA1 (autosomal recessive, ENaC): Needs lifelong high-dose salt and potassium control; Recurrent crises; Rashes may precede crises; Recalled: Distinguish from salt-wasting CAH (17-OHP raised) and obstructive uropathy or UTI (secondary PHA); Steroids do not help primary PHA1; Acute care: IV saline and hyperkalaemia treatment;",
age: "Neonates and infants (presentation first weeks)", specs: ["neo","paeds","endo","neph"],
keywords: ["pseudohypoaldosteronism","PHA1","neonatal salt wasting","hyperkalaemia neonate","hyponatraemia infant","aldosterone resistance","ENaC","mineralocorticoid receptor","secondary PHA UTI","sodium supplementation","CAH differential","renin aldosterone high"],
related: ["congenital-adrenal-hyperplasia","hyponatraemia-child","potassium-adult","renal-tubular-acidosis","ftt-child","uti-child","monogenic-hypertension","aki-child","cerebral-salt-wasting","adrenal-insufficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn or young infant with poor feeding, weight loss, low sodium, high potassium and acidosis — with very high renin and aldosterone — has pseudohypoaldosteronism once salt-wasting CAH (17-OHP) and secondary causes (UTI, urinary obstruction) are excluded: resuscitate with IV saline and treat hyperkalaemia, then give oral sodium supplements; the renal form usually settles by 1–3 years, while the systemic form needs lifelong high-dose salt and potassium control.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Labs</h4><p>Low Na, high K.</p></div>
<div><h4>Hormones</h4><p>Renin, aldo very high.</p></div>
<div><h4>Exclude</h4><p>CAH, UTI.</p></div>
<div><h4>Acute</h4><p>IV saline.</p></div>
<div><h4>Renal</h4><p>Salt, outgrows.</p></div>
<div><h4>Systemic</h4><p>Lifelong.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a salt-wasting neonate needs urgent referral to the JDWNRH NICU; send 17-OHP, renin, aldosterone and urine culture before steroids where possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 in 80,000, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss-of-function MR (renal) or ENaC (systemic) → aldosterone resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Salt doses.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Vomiting, dehydration, failure to thrive; systemic: lung infections, rash.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Salt-wasting CAH, adrenal hypoplasia, aldosterone synthase deficiency, secondary PHA (UTI, obstruction).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Na, K, gas, renin, aldosterone, 17-OHP, cortisol, urine Na, culture, renal ultrasound, genetics.</li></ul>
` },

{ id: "staging", title: "PHA tool", html: `
<p>Enter values: the tool interprets the pattern.</p>
<div class="calc" data-calc="phacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Saline, hyperkalaemia care, oral sodium.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")} nebulised and calcium resonium for hyperkalaemia; ${dr("sodium_bicarbonate")} for acidosis (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Secondary PHA with UTI/obstruction: resolves with treatment of cause.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["K > 7 with ECG changes", "Calcium, salbutamol, insulin-dextrose"],["17-OHP raised", "CAH — hydrocortisone"],["Recurrent crises", "Increase salt; specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, death in crisis, growth failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Electrolytes and growth monthly in infancy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonatal salt wasting", [F.s("Na, K, 17-OHP, renin, aldo, urine"), F.a, F.d("17-OHP normal, aldo high?"), F.b([["Yes", F.e("PHA — saline, sodium")], ["No", F.e("CAH/adrenal pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing UTI", "Secondary PHA", "Urine culture"],["Steroids alone", "Ineffective", "Salt"],["Assuming CAH", "Wrong treatment", "17-OHP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Aldosterone level?", "Very high.")}
${qa("Intern/MO", "Secondary cause?", "UTI or obstruction.")}
${qa("Specialist", "Systemic inheritance?", "Autosomal recessive (ENaC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PHA1 in infancy (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3922296/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PHA1 review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3119449/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Challenges in PHA1 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4428644/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Forms, management", "<span class='warn'>Search summary</span>", "Case series"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phacalc"]], "qc")}
` }
]
});
