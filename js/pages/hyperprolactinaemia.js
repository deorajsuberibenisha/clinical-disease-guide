/* Hyperprolactinaemia — NEW (batch N-140, 22 Dec 2026). Related: pituitary-disorders, infertility-adult, pcos-adult, male-hypogonadism, psychosis-adult, thyroid-adult, aub-adult. Sources (search summaries): Melmed S et al. Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2011;96:273–88 (PubMed 21296991): drug-induced first-line differential; stop drug 3 days or switch then recheck; do not treat asymptomatic drug-induced; macroprolactin in asymptomatic; MRI if not drug-related; surgery if cabergoline not tolerated/ineffective; review: cabergoline normalises ~95% vs bromocriptine 80%; PRL &gt; 250 ng/mL suggests prolactinoma, most others &lt; 100. Marked: doses (expert). Calculator: prlwork. */
registerPage({
id: "hyperprolactinaemia",
title: "Hyperprolactinaemia",
subtitle: "High prolactin causes galactorrhoea, amenorrhoea, infertility and low libido. Exclude pregnancy, drugs (antipsychotics, metoclopramide, domperidone), hypothyroidism and kidney disease first; MRI the pituitary if no drug explains it. Prolactinomas respond to cabergoline.",
age: "Adults", specs: ["endo","obg"],
keywords: ["hyperprolactinaemia","high prolactin","prolactinoma","galactorrhoea","macroprolactin","cabergoline","antipsychotic prolactin"],
related:["pituitary-disorders","infertility-adult","pcos-adult","male-hypogonadism","psychosis-adult","thyroid-adult","aub-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Drug-induced hyperprolactinaemia is very common and should be a first-line consideration.${r(1)} If no drug explains it, get a <b>pituitary MRI</b>; cabergoline is first-line for prolactinoma.${r(1,2)}</p>
<div class="glance">
<div><h4>Pregnancy</h4><p>Exclude.</p></div>
<div><h4>Drugs</h4><p>Antipsychotics.</p></div>
<div><h4>TSH, creatinine</h4><p>Check.</p></div>
<div><h4>Macroprolactin</h4><p>If asymptomatic.</p></div>
<div><h4>MRI</h4><p>If no drug.</p></div>
<div><h4>Cabergoline</h4><p>First-line.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prolactin assay is available at the national referral hospital; pituitary MRI at JDWNRH ${LB.loc()}. Risperidone, widely used in Bhutan psychiatric care, is a common cause ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Physiological", "Pregnancy, breastfeeding, stress, sleep, nipple stimulation"],["Drugs", "Antipsychotics (risperidone, haloperidol), metoclopramide, domperidone, some antidepressants, verapamil, opioids"],["Pituitary", "Prolactinoma, stalk compression by other tumours"],["Systemic", "Hypothyroidism, CKD, cirrhosis, chest wall lesions"],["Laboratory", "Macroprolactin"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Dopamine from the hypothalamus inhibits prolactin; drugs blocking D2 receptors or stalk compression remove this brake. Prolactin suppresses GnRH → hypogonadism.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PRL &gt; 250 ng/mL strongly suggests prolactinoma and most other causes are &lt; 100, but exceptions are common.${r(2)} Very large tumours can give falsely low results (hook effect) — ask the lab to dilute ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Women: oligo/amenorrhoea, galactorrhoea, infertility.</li><li>Men: low libido, erectile dysfunction, gynaecomastia; headaches, visual loss (macroadenoma).</li><li>Drug history; hypothyroid symptoms.</li><li>Visual fields.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Started risperidone, PRL 80", "Drug-induced"],["PRL &gt; 250, adenoma on MRI", "Prolactinoma"],["Large non-secreting tumour, PRL 60", "Stalk effect"],["High TSH", "Primary hypothyroidism"],["No symptoms, high PRL", "Macroprolactin"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat prolactin (rested, not after breast exam); pregnancy test.</li><li>TSH, creatinine, LFT.</li><li>Macroprolactin if asymptomatic.${r(1)}</li><li>Pituitary MRI if no drug cause.${r(1)}</li><li>Visual fields and other pituitary hormones if macroadenoma.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter prolactin and features: the tool sorts likely cause and next step (Endocrine Society 2011; thresholds review).</p>
<div class="calc" data-calc="prlwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drug-induced symptomatic: stop for 3 days or switch (e.g. to aripiprazole with psychiatry) and recheck;${r(1)} asymptomatic drug-induced — no treatment.${r(1)}</li><li>Prolactinoma: cabergoline; surgery if intolerant or resistant.${r(1)}</li><li>Treat hypothyroidism.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Cabergoline 0.25–0.5 mg twice weekly, titrate ${LB.exp()} (not in the local drug cards — check formulary); bromocriptine is an alternative. Never stop an antipsychotic without psychiatric advice (${dr("risperidone")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: stop dopamine agonist for microadenoma; monitor macroadenoma for visual symptoms.</li><li>Men: macroadenomas more common at diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman on risperidone, amenorrhoea, PRL 90", "Psychiatry: switch or add aripiprazole"],["Man, headache, bitemporal hemianopia, PRL 3,000", "Macroprolactinoma — cabergoline first, even with visual loss"],["Woman, PRL 40, no symptoms", "Macroprolactin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infertility, osteoporosis (hypogonadism), visual loss; cabergoline at high doses — valvulopathy ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Prolactin after 1 month of treatment; MRI at 1 year for macroadenoma ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High prolactin", [F.s("Repeat; pregnancy, TSH, creatinine, drugs"), F.a, F.d("Drug explains it?"), F.b([["Yes", F.e("Stop/switch if symptomatic")], ["No", F.e("Pituitary MRI → cabergoline if prolactinoma")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["MRI before excluding drugs", "Incidentaloma confusion", "Drug history"],["Surgery first for prolactinoma", "Unnecessary", "Cabergoline first"],["Stopping antipsychotic abruptly", "Relapse", "Psychiatry involved"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Drugs (and pregnancy).")}
${qa("Intern/MO", "Asymptomatic high PRL — test?", "Macroprolactin.")}
${qa("Specialist", "First-line for macroprolactinoma with visual loss?", "Cabergoline.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Melmed S et al. Diagnosis and treatment of hyperprolactinemia: Endocrine Society guideline. J Clin Endocrinol Metab 2011;96:273–88 (PubMed 21296991) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21296991/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Review of hyperprolactinaemia pitfalls (Arch Endocrinol Metab; doi 10.20945/2359-3997000000032) (via search summary).</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Endocrine Society 2011", "<span class='warn'>Search summary</span>", "Approach"],["Doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "prlwork"]], "qc")}
` }
]
});
