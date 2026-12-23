/* Resistant hypertension — NEW (batch N-221, 22 Dec 2026). Related: htn-adult, endocrine-htn, primary-aldosteronism, renal-artery-stenosis, phaeochromocytoma, osa-adult, ckd-adult, hypertensive-emergency, blood-pressure-measurement, obesity-adult. Sources (search summaries): Resistant hypertension reviews (PMC11231817; PubMed 38983582 global burden and treatment options; PMC5640321; PMC7065661; KU Leuven 18-26-P; PMC6784919 management by guidelines and SPRINT; PMC4972478; PMC6699444; Curr Hypertens Rep s11906-022-01185-6; PMC8030975): resistant HTN uncontrolled on ≥ 3 drugs (classic threshold 140/90, AHA/ACC 2017 &lt; 130/80); refractory uncontrolled on ≥ 5 incl. diuretic and MRA; PATHWAY-2 spironolactone superior to doxazosin and bisoprolol as 4th drug; pseudo-resistance (adherence, white coat) ~ half; ABPM to confirm; DENERVHTA spironolactone more effective than RDN; RDN complementary in refractory cases. AHA 2018 diuretic-inclusive definition, secondary causes, potassium thresholds, ESH 2023 RDN position recalled, marked. Calculator: rhtncalc. */
registerPage({
id: "resistant-hypertension",
title: "Resistant hypertension",
subtitle: "Resistant hypertension is BP above target despite 3 antihypertensives of different classes at optimal doses, including a diuretic, usually an ACEi or ARB plus a calcium channel blocker plus a thiazide-like diuretic. It also covers BP controlled only on 4 or more drugs. Refractory hypertension is uncontrolled BP on 5 or more drugs, including a diuretic and an MRA. About half of apparent resistance is pseudo-resistance: Poor adherence (the commonest; check pill counts, pharmacy records, drug levels); White-coat effect: confirm with ABPM or home BP; Poor measurement technique (small cuff); Suboptimal regimen (no diuretic, low doses); Look for contributing factors: high salt intake, alcohol, obesity, NSAIDs, steroids, oral contraceptives, decongestants, sympathomimetics, licorice, CKD and OSA. Screen for secondary causes: primary aldosteronism (aldosterone/renin ratio; common, 10–20% of resistant cases), renal artery stenosis, CKD, phaeochromocytoma, Cushing syndrome, thyroid disease, coarctation. Assess target-organ damage. Treatment: Lifestyle: salt < 5 g/day, weight loss, alcohol reduction, exercise; Optimise the triple regimen as single-pill combinations; use a thiazide-like diuretic (chlorthalidone or indapamide), or a loop diuretic if eGFR < 30; Add spironolactone 25–50 mg as 4th line. PATHWAY-2 showed it superior to doxazosin and bisoprolol. Monitor K⁺ and creatinine; avoid if K⁺ > 4.5–5 or eGFR < 30–45 without specialist input; Then a beta-blocker, alpha-blocker, centrally acting agents or hydralazine; Renal denervation is an option in specialist centres for uncontrolled BP (ESH 2023);",
age: "Adults", specs: ["cardio","medicine","neph"],
keywords: ["resistant hypertension","refractory hypertension","pseudo-resistance","white coat hypertension","spironolactone fourth line","PATHWAY-2","primary aldosteronism screening","adherence hypertension","ambulatory BP","renal denervation","uncontrolled blood pressure","single pill combination"],
related: ["htn-adult","endocrine-htn","primary-aldosteronism","renal-artery-stenosis","phaeochromocytoma","osa-adult","ckd-adult","hypertensive-emergency","blood-pressure-measurement","obesity-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclude pseudo-resistance (adherence, white coat — about half of cases), screen for primary aldosteronism, and add spironolactone as the 4th drug (PATHWAY-2).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 3 drugs incl. diuretic.</p></div>
<div><h4>Exclude</h4><p>Adherence, white coat.</p></div>
<div><h4>Confirm</h4><p>ABPM/HBPM.</p></div>
<div><h4>Screen</h4><p>Aldosterone/renin.</p></div>
<div><h4>4th drug</h4><p>Spironolactone.</p></div>
<div><h4>Salt</h4><p>&lt; 5 g/day.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High salt intake (suja butter tea, salted cheese, dried meats) and alcohol drive uncontrolled BP in Bhutan — address diet and adherence before adding drugs; aldosterone/renin testing is at referral level ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Resistant hypertension carries high cardiovascular risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Volume expansion, aldosterone excess, sympathetic activation, arterial stiffness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BP targets and RDN role.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; target-organ damage.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudo-resistance, secondary hypertension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABPM/HBPM, U&E, K⁺, aldosterone/renin, urine ACR, ECG.</li><li>Targeted tests for secondary causes.</li></ul>
` },

{ id: "staging", title: "Resistant HTN tool", html: `
<p>Enter details: the tool works through the checklist.</p>
<div class="calc" data-calc="rhtncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Address pseudo-resistance.${r(2)}</li><li>Optimise triple therapy, add spironolactone.${r(3)}</li><li>Specialist referral for refractory BP.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("spironolactone")}; ${dr("amlodipine")}; ${dr("losartan")}; ${dr("hydrochlorothiazide")}; ${dr("bisoprolol")}; ${dr("hydralazine")}; chlorthalidone, indapamide, doxazosin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: loop diuretic, careful MRA.</li><li>Young patients: screen secondary causes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clinic 168/98, home 128/80", "White coat — no escalation"],["K⁺ 3.2 on thiazide", "Screen primary aldosteronism"],["Spironolactone gynaecomastia", "Eplerenone/amiloride"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, MI, HF, CKD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>K⁺/creatinine after MRA; ABPM review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Uncontrolled on 3 drugs", [F.s("Check adherence, technique, ABPM"), F.a, F.d("True resistance?"), F.b([["Yes", F.e("Screen secondary, add spironolactone")], ["No", F.e("Address pseudo-resistance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Adding drugs without ABPM", "Overtreatment", "Confirm"],["No diuretic in regimen", "Undertreated", "Thiazide-like"],["Missing aldosteronism", "Curable cause missed", "ARR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Uncontrolled on 3 drugs incl. diuretic.")}
${qa("Intern/MO", "4th-line drug?", "Spironolactone.")}
${qa("Specialist", "Commonest secondary cause?", "Primary aldosteronism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Global burden of resistant hypertension and treatment options (PubMed 38983582) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38983582/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Management of resistant hypertension across guidelines (PMC6784919) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6784919/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Resistant hypertension review (PMC5640321) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5640321/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, PATHWAY-2, pseudo-resistance, RDN evidence", "<span class='warn'>Search summary</span>", "Reviews"],["Secondary causes, K⁺ thresholds, ESH RDN", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rhtncalc"]], "qc")}
` }
]
});
