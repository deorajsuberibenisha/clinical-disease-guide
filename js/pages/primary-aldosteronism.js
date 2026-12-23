/* Primary aldosteronism (Conn syndrome) — NEW (batch N-183, 22 Dec 2026). Related: endocrine-htn, htn-adult, potassium-adult, adrenal-incidentaloma, phaeochromocytoma, af-adult, ckd-adult, stroke-adult, osa-adult. Sources (search summaries): Adler GK, et al. Primary Aldosteronism: Endocrine Society Clinical Practice Guideline 2025 (PubMed 40658480; JCEM 2025;110(9):2453–2495; Endocrine Society page and press release; Endocrine News; CCJM 2026 interpretation): suggest screening all people with hypertension (conditional, low certainty) with paired aldosterone and renin; screening possible on interfering medications (no/minimal/full withdrawal protocols); probability-based approach can skip confirmatory testing when high pretest probability (spontaneous hypokalaemia, suppressed renin, high aldosterone); PA-specific therapy (medical or surgical). Prevalence, CT adrenal, AVS before surgery (&lt; 35 years with clear adenoma may skip), spironolactone/eplerenone titrated to renin, correct K⁺ before testing, beta-blockers false positive, MRAs false negative, CV/renal harms recalled, marked. Calculator: arrcalc. */
registerPage({
id: "primary-aldosteronism",
title: "Primary aldosteronism (Conn syndrome)",
subtitle: "Primary aldosteronism is the commonest curable cause of hypertension, found in 5–10% of hypertensive adults and up to 20% with resistant hypertension. Autonomous aldosterone secretion comes from bilateral adrenal hyperplasia or an aldosterone-producing adenoma. Hypokalaemia is present in only a minority. It causes more strokes, AF and kidney damage than essential hypertension at the same blood pressure. The 2025 Endocrine Society guideline suggests screening all people with hypertension using paired aldosterone and renin. PA-specific treatment is surgery (unilateral disease after adrenal vein sampling) or an MRA.",
age: "Adults 30–60", specs: ["endo","medicine","cardio"],
keywords: ["primary aldosteronism","Conn syndrome","hyperaldosteronism","aldosterone renin ratio","ARR","resistant hypertension","hypokalaemia hypertension","adrenal vein sampling","aldosterone-producing adenoma","bilateral adrenal hyperplasia","spironolactone","adrenalectomy"],
related: ["endocrine-htn","htn-adult","potassium-adult","adrenal-incidentaloma","phaeochromocytoma","af-adult","ckd-adult","stroke-adult","osa-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2025: screen all hypertensive adults with aldosterone + renin;${r(1)} testing can start on current medicines;${r(2)} treat with surgery or MRA.${r(1)}</p>
<div class="glance">
<div><h4>Prevalence</h4><p>5–10% of HTN.</p></div>
<div><h4>Screen</h4><p>Aldosterone + renin.</p></div>
<div><h4>K⁺</h4><p>Often normal.</p></div>
<div><h4>Image</h4><p>Adrenal CT.</p></div>
<div><h4>Lateralise</h4><p>AVS.</p></div>
<div><h4>Treat</h4><p>Surgery / MRA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Start with patients most likely to benefit: resistant hypertension, hypokalaemia (including diuretic-induced), young-onset hypertension, adrenal incidentaloma, AF without cause ${LB.loc()}. Aldosterone/renin testing may need referral; spironolactone is an affordable PA-specific therapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Greatly under-diagnosed (&lt; 1% of cases detected) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Renin-independent aldosterone → sodium retention, potassium loss, suppressed renin; direct cardiac/renal fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>2025 universal screening vs earlier targeted screening; ARR thresholds vary by assay.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hypertension (often resistant), muscle weakness/cramps, polyuria (hypokalaemia), AF; frequently asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Secondary hyperaldosteronism (renal artery stenosis, diuretics — high renin), Cushing, liquorice, Liddle syndrome, CAH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Morning aldosterone and renin (correct K⁺ first); positive if renin suppressed with inappropriate aldosterone.${r(1)}</li><li>Confirmatory suppression test unless high pretest probability.${r(2)}</li><li>Adrenal CT; adrenal vein sampling if surgery considered.</li></ul>
` },

{ id: "staging", title: "ARR tool", html: `
<p>Enter values: the tool interprets screening.</p>
<div class="calc" data-calc="arrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Unilateral disease (adenoma, confirmed by AVS): laparoscopic adrenalectomy — cures/improves hypertension and hypokalaemia.</li><li>Bilateral or not surgical: MRA (spironolactone; eplerenone if gynaecomastia), titrated to raise renin ${LB.exp()}.</li><li>Add other antihypertensives as needed; monitor K⁺ and creatinine.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("spironolactone")}; eplerenone (plain text); ${dr("amlodipine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: spironolactone avoided — use other agents.</li><li>Familial hyperaldosteronism: early-onset, glucocorticoid-remediable.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 165/100 on 3 drugs, K⁺ 3.2", "Screen aldosterone/renin"],["Adrenal incidentaloma with hypertension", "ARR screening"],["Gynaecomastia on spironolactone", "Switch to eplerenone"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, AF, LVH, CKD; hyperkalaemia on MRA.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP, K⁺, renin after treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypertension", [F.s("Paired aldosterone + renin"), F.a, F.d("Renin suppressed, aldosterone inappropriately high?"), F.b([["Yes", F.e("Confirm → CT → AVS → surgery or MRA")], ["No", F.e("Essential HTN care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening only if hypokalaemic", "Most missed", "Screen widely"],["Testing while hypokalaemic", "False negative", "Correct K⁺"],["Surgery on CT alone", "Wrong side", "AVS"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest curable cause of hypertension?", "Primary aldosteronism.")}
${qa("Intern/MO", "Screening test?", "Paired aldosterone and renin.")}
${qa("Specialist", "How to lateralise?", "Adrenal vein sampling.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Endocrine Society. Primary aldosteronism clinical practice guideline 2025 (PubMed 40658480) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40658480/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Cleveland Clinic J Med. Interpreting the 2025 Endocrine Society PA guideline (via search summary). <a href="https://www.ccjm.org/content/93/9/515" target="_blank" rel="noopener">CCJM</a></li>
<li id="ref-3">Endocrine Society press release: increased screening for PA (via search summary). <a href="https://www.endocrine.org/news-and-advocacy/news-room/2025/endocrine-society-guideline-calls-for-increased-screening-for-common-cause-of-high-blood-pressure" target="_blank" rel="noopener">Endocrine Society</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Universal screening, medicines, PA-specific therapy", "<span class='warn'>Search summary</span>", "Endocrine Society 2025"],["AVS, MRA titration, interferences", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "arrcalc"]], "qc")}
` }
]
});
