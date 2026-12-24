/* Latent autoimmune diabetes in adults (LADA) — NEW (batch N-325, 22 Dec 2026). Related: dm-adult, type-1-diabetes-adult, monogenic-diabetes-mody, insulin-therapy-adult, autoimmune-polyglandular-syndromes, coeliac-malabsorption, thyroid-adult, prediabetes, diabetes-older-adults, insulinoma. Sources (search summaries): Buzzetti R et al. Management of LADA: consensus statement from an international expert panel (Diabetes 2020;69:2037; PubMed 32847960 — C-peptide drives therapy; < 0.3 MDI; 0.3–0.7 grey area modified ADA/EASD with insulin; > 0.7 modified T2D algorithm with monitoring; screen new T2D with GAD; few trials); AAFP 2024 LADA blog (metformin and others in grey area; recheck C-peptide); PMC12522475 2025 review. Age cut-off, clinical clues, sulfonylurea avoidance, SGLT2 DKA, autoimmune screening recalled, marked. Calculator: ladacalc. */
registerPage({
id: "latent-autoimmune-diabetes-adults",
title: "Latent autoimmune diabetes in adults (LADA)",
subtitle: "Slowly progressive autoimmune diabetes in adults (usually over 30, recalled) who do not need insulin at diagnosis but have islet autoantibodies (GAD) (via search summary). Recalled clues: lean build, personal or family autoimmunity, rapid failure of oral agents. Management (via search summary; international expert consensus 2020): Screen newly diagnosed \"type 2\" patients with GAD antibodies; Base treatment on random C-peptide: < 0.3 nmol/L: multiple-dose insulin as in type 1; 0.3–0.7 nmol/L (grey zone): modified ADA/EASD algorithm with insulin plus other agents (metformin, DPP-4i, GLP-1 RA, SGLT2i by CV and renal risk); > 0.7 nmol/L: modified type 2 algorithm with C-peptide monitoring; Recalled: avoid sulfonylureas (faster beta-cell failure); SGLT2 inhibitors carry euglycaemic DKA risk when insulin-deficient; screen thyroid and coeliac disease; recheck C-peptide yearly.",
age: "Adults (30–50+)", specs: ["endo","medicine"],
keywords: ["latent autoimmune diabetes in adults","LADA","GAD antibodies adult diabetes","slow onset type 1 diabetes","C-peptide guided treatment","type 1.5 diabetes","failure of oral hypoglycaemics lean","avoid sulfonylurea autoimmune","insulin early LADA","SGLT2 euglycaemic DKA","autoimmune thyroid coeliac screen","misclassified type 2 diabetes"],
related: ["dm-adult","type-1-diabetes-adult","monogenic-diabetes-mody","insulin-therapy-adult","autoimmune-polyglandular-syndromes","coeliac-malabsorption","thyroid-adult","prediabetes","diabetes-older-adults","insulinoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with apparent type 2 diabetes who is lean, has other autoimmune disease or quickly fails oral drugs may have LADA — check GAD antibodies and C-peptide, start insulin early if C-peptide is low (&lt; 0.3 nmol/L), use insulin plus metformin and other agents in the grey zone, avoid sulfonylureas, and recheck C-peptide yearly because insulin deficiency progresses.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Adult "T2D".</p></div>
<div><h4>Test</h4><p>GAD Ab.</p></div>
<div><h4>Guide</h4><p>C-peptide.</p></div>
<div><h4>&lt; 0.3</h4><p>Basal-bolus.</p></div>
<div><h4>Avoid</h4><p>Sulfonylureas.</p></div>
<div><h4>Recheck</h4><p>Yearly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, GAD antibody and C-peptide tests may need sending to referral labs; suspect LADA in lean adults failing metformin/gliclazide; insulin is free in the public system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5–10% of adults labelled type 2 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Slower autoimmune beta-cell destruction than childhood type 1.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria; role of newer agents.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hyperglycaemia, weight loss, lower BMI, autoimmune comorbidity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Type 2, type 1, MODY, pancreatic diabetes, ketosis-prone diabetes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>GAD (± IA-2, ZnT8), C-peptide, HbA1c, TSH, coeliac serology.</li></ul>
` },

{ id: "staging", title: "LADA tool", html: `
<p>Enter values: the tool suggests a regimen.</p>
<div class="calc" data-calc="ladacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>C-peptide-guided.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Insulin; ${dr("metformin")}; DPP-4 inhibitors, GLP-1 RA, SGLT2i (caution).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy planning: insulin.</li><li>Older adults: avoid hypoglycaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HbA1c rising despite 3 orals, BMI 22", "GAD + C-peptide"],["GAD+, C-peptide 0.2", "Basal-bolus insulin"],["On SGLT2i, unwell, glucose 9", "Check ketones (euglycaemic DKA)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>DKA, microvascular disease, hypoglycaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly HbA1c; yearly C-peptide.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult diabetes, atypical features", [F.s("GAD antibodies"), F.a, F.d("Positive?"), F.b([["Yes", F.e("C-peptide-guided therapy")], ["No", F.e("Type 2 pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating sulfonylureas", "Beta-cell failure", "Test GAD"],["Delaying insulin", "DKA", "Check C-peptide"],["No autoimmune screen", "Missed thyroid/coeliac", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key antibody?", "GAD.")}
${qa("Intern/MO", "What guides treatment?", "C-peptide.")}
${qa("Specialist", "C-peptide < 0.3?", "Multiple-dose insulin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LADA international consensus (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32847960/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAFP LADA recognition and management (via search summary). <a href="https://www.aafp.org/afp/afp-community-blog/latent-autoimmune-diabetes-in-adults-recognition-and-management" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">LADA diagnostic and therapeutic challenges (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12522475/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["C-peptide algorithm", "<span class='warn'>Search summary</span>", "Consensus 2020"],["Clinical clues, SU", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ladacalc"]], "qc")}
` }
]
});
