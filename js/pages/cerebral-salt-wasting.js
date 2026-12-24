/* Cerebral salt wasting (and hyponatraemia after brain injury) — NEW (batch N-314, 22 Dec 2026). Related: hyponatraemia-adult, hyponatraemia-child, sah-adult, sodium-adult, hypopituitarism, diabetes-insipidus, meningitis-child, headinjury-child, dural-arteriovenous-fistula, hypophysitis. Sources (search summaries): StatPearls CSW (CSW hypovolaemic + high urine Na; SIADH euvolaemic; diagnosis of exclusion; monitor sodium); Marupudi & Mittal review (PMC4415499); BMJ Case Report (misdiagnosis harmful; fludrocortisone effective); neurosurgical hyponatraemia review (fluid restriction relatively contraindicated in SAH; central adrenal insufficiency responds to hydrocortisone); Hannon/Thompson SAH review (SIAD + glucocorticoid deficiency, not CSW); Neurocritical Care 2023 dysnatremia guidance (s12028-023-01735-z). Fractional urate, correction limits recalled, marked. Calculator: cswcalc. */
registerPage({
id: "cerebral-salt-wasting",
title: "Cerebral salt wasting (and hyponatraemia after brain injury)",
subtitle: "Renal sodium loss with true volume depletion after intracranial disease (SAH, TBI, neurosurgery, meningitis), proposed to be mediated by natriuretic peptides (recalled). Distinction from SIADH (via search summary): CSW is hypovolaemic with high urine sodium; SIADH is euvolaemic with high urine sodium. Volume assessment is key but imprecise. Recalled: persistently raised fractional urate excretion after sodium correction favours CSW. Debate (via search summary): CSW is controversial. After mild–moderate SAH, hyponatraemia may be mostly SIAD and acute glucocorticoid deficiency, which responds to hydrocortisone. Mechanisms remain unclear. Treatment (via search summary): replace volume and sodium (isotonic or hypertonic saline, salt tablets); fludrocortisone has been reported effective. Fluid restriction is relatively contraindicated after SAH because of vasospasm and ischaemia risk. Monitor sodium frequently. Recalled: Neurocritical Care 2023 guidance; correct by at most 8–10 mmol/L in 24 h unless symptomatic; check cortisol.",
age: "Any age (neurosurgical patients)", specs: ["neuro","nsurg","medicine"],
keywords: ["cerebral salt wasting","hyponatraemia subarachnoid haemorrhage","SIADH versus cerebral salt wasting","hypovolaemic hyponatraemia high urine sodium","fludrocortisone hyponatraemia","fluid restriction contraindicated SAH","hypertonic saline neurosurgery","natriuretic peptide sodium loss","fractional excretion urate","glucocorticoid deficiency after brain injury","traumatic brain injury sodium","vasospasm hyponatraemia"],
related: ["hyponatraemia-adult","hyponatraemia-child","sah-adult","sodium-adult","hypopituitarism","diabetes-insipidus","meningitis-child","headinjury-child","dural-arteriovenous-fistula","hypophysitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hyponatraemia after subarachnoid haemorrhage or brain injury needs careful volume assessment — hypovolaemia with high urine sodium suggests cerebral salt wasting (replace salt and volume, consider fludrocortisone), euvolaemia suggests SIADH, and always check cortisol; never fluid-restrict after SAH because of vasospasm risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Setting</h4><p>SAH, TBI.</p></div>
<div><h4>CSW</h4><p>Hypovolaemic.</p></div>
<div><h4>SIADH</h4><p>Euvolaemic.</p></div>
<div><h4>Both</h4><p>High urine Na.</p></div>
<div><h4>Rx CSW</h4><p>Salt + volume.</p></div>
<div><h4>SAH</h4><p>No restriction.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neurosurgical patients at JDWNRH should have daily sodium; urine sodium/osmolality and cortisol are available; hypertonic saline per ICU protocol ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hyponatraemia affects up to half of SAH patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proposed natriuretic peptide release and reduced sympathetic renal drive → natriuresis → volume loss.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Existence/frequency of CSW vs SIAD.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, falling GCS, postural hypotension, negative fluid balance, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SIADH, adrenal insufficiency, diuretics, hypothyroidism, over-hydration.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum/urine osmolality, urine sodium, fluid balance, cortisol, TFT, urate.</li></ul>
` },

{ id: "staging", title: "CSW tool", html: `
<p>Enter findings: the tool distinguishes.</p>
<div class="calc" data-calc="cswcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Volume-guided; avoid restriction in SAH.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hypertonic_saline")}; fludrocortisone (specialist); ${dr("hydrocortisone_iv")} if cortisol deficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with meningitis/TBI: similar dilemma.</li><li>Pituitary surgery: triphasic response.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SAH day 5, Na 126, hypotensive, negative balance", "CSW — saline ± fludrocortisone"],["Euvolaemic Na 128 post-TBI", "SIADH; avoid strict restriction"],["Na 118 + seizure", "Hypertonic saline bolus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, cerebral oedema, vasospasm/infarction, osmotic demyelination.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Sodium 6–12 hourly during treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hyponatraemia after brain injury", [F.s("Cortisol, urine Na/osm, volume"), F.a, F.d("Hypovolaemic?"), F.b([["Yes", F.e("CSW: saline/salt ± fludrocortisone")], ["No", F.e("SIADH (no strict restriction in SAH)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Fluid restricting SAH", "Ischaemia", "Avoid"],["Missing cortisol deficiency", "Ongoing hyponatraemia", "Check cortisol"],["Overcorrection", "ODS", "≤ 8–10 mmol/L/24 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CSW volume status?", "Hypovolaemic.")}
${qa("Intern/MO", "Why not restrict in SAH?", "Vasospasm/ischaemia risk.")}
${qa("Specialist", "Adjunct drug?", "Fludrocortisone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Marupudi & Mittal. CSW review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4415499/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Neurocritical Care 2023 dysnatremia guidance (via search summary). <a href="https://link.springer.com/10.1007/s12028-023-01735-z" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">LITFL. SIADH vs CSW (via search summary). <a href="https://litfl.com/ccc/siadh-versus-cerebral-salt-wasting/" target="_blank" rel="noopener">LITFL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Distinction, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Urate, limits", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cswcalc"]], "qc")}
` }
]
});
