/* Multiple endocrine neoplasia (MEN1, MEN2) — NEW (batch N-197, 22 Dec 2026). Related: hyperparathyroidism, neuroendocrine-tumours, phaeochromocytoma, thyroid-cancer, thyroid-nodule, pituitary-disorders, hyperprolactinaemia, hypercalcaemia, apd-adult, adrenal-incidentaloma. Sources (search summaries): Wells SA, et al. Revised ATA guidelines for management of medullary thyroid carcinoma (2015; PMC4490627): sporadic and hereditary MTC; RET risk tiers — highest MEN2B p.Met918Thr, high p.Cys634 and p.Ala883Phe (reviews PMC8882936, PMC6065486, PMC4803041); prophylactic thyroidectomy by age 1 in highest risk; ideally before MTC develops or confined to thyroid; calcitonin-guided timing (PMC3599705); 26-year experience (PubMed 24064755); Approach to hereditary MTC (JCEM 2025, PubMed 40105880); AACE 2015 MEN thyroidectomy; GeneReviews MEN2 (NBK1257): prophylactic thyroidectomy for germline RET pathogenic variant. Thakker 2012 MEN1 guideline (clinical/familial/genetic diagnosis, PHPT &gt; 90%, surveillance from age 5 with calcium, PTH, prolactin, IGF-1, gastrin, chromogranin, MRI), high-risk by age 5, moderate risk calcitonin-guided, exclude phaeo before surgery, MEN4 CDKN1B recalled, marked. Calculator: mencheck. */
registerPage({
id: "multiple-endocrine-neoplasia",
title: "Multiple endocrine neoplasia (MEN1, MEN2)",
subtitle: "Multiple endocrine neoplasia syndromes are autosomal dominant tumour syndromes. MEN1 (MEN1 gene, menin) causes primary hyperparathyroidism in over 90% by age 50, pancreatic neuroendocrine tumours (gastrinoma, insulinoma, non-functioning) and pituitary adenomas. Suspect MEN1 when two of these three occur, or with hyperparathyroidism before age 30. MEN2 (RET proto-oncogene) causes medullary thyroid carcinoma (MTC) in nearly all carriers, plus phaeochromocytoma and, in MEN2A, hyperparathyroidism. MEN2B adds mucosal neuromas and a marfanoid habitus. ATA 2015 stratifies RET variants: highest risk M918T (thyroidectomy in the first year), high risk C634/A883F (by age 5, guided by calcitonin), moderate risk others. Offer genetic testing to index cases and first-degree relatives, run lifelong surveillance programmes, and always exclude phaeochromocytoma before any surgery.",
age: "Children to adults (inherited)", specs: ["endo","onc","surg"],
keywords: ["multiple endocrine neoplasia","MEN1","MEN2A","MEN2B","RET mutation","medullary thyroid carcinoma","prophylactic thyroidectomy","menin","gastrinoma insulinoma MEN","hyperparathyroidism young","calcitonin","hereditary phaeochromocytoma"],
related: ["hyperparathyroidism","neuroendocrine-tumours","phaeochromocytoma","thyroid-cancer","thyroid-nodule","pituitary-disorders","hyperprolactinaemia","hypercalcaemia","apd-adult","adrenal-incidentaloma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ATA 2015: RET M918T highest risk, C634/A883F high risk;${r(1,2)} thyroidectomy by age 1 for highest risk;${r(2)} prophylactic thyroidectomy for germline RET carriers.${r(3)}</p>
<div class="glance">
<div><h4>MEN1</h4><p>3 Ps.</p></div>
<div><h4>MEN2A</h4><p>MTC, phaeo, PTH.</p></div>
<div><h4>MEN2B</h4><p>MTC, phaeo, neuromas.</p></div>
<div><h4>Genes</h4><p>MEN1, RET.</p></div>
<div><h4>Screen</h4><p>Relatives.</p></div>
<div><h4>Before surgery</h4><p>Exclude phaeo.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Genetic testing is sent abroad; suspect MEN in young patients with hypercalcaemia, recurrent peptic ulcers, or medullary thyroid cancer and refer to JDWNRH endocrinology/surgery ${LB.loc()}. Calcitonin and metanephrines may also need external laboratories ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>MEN1 ~1 in 30,000; MEN2 ~1 in 35,000 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MEN1: loss of tumour suppressor menin (two-hit). MEN2: activating RET mutations; genotype predicts MTC aggressiveness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fixed age vs calcitonin-guided thyroidectomy.${r(2,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>MEN1: hypercalcaemia, stones, ulcers/diarrhoea (gastrinoma), hypoglycaemia, prolactinoma/acromegaly. MEN2: thyroid nodule, diarrhoea, hypertension/paroxysms; MEN2B lip/tongue neuromas, marfanoid habitus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sporadic hyperparathyroidism, sporadic NET/MTC, VHL, NF1, SDH paraganglioma syndromes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Genetic testing (MEN1, RET); cascade testing of relatives.</li><li>Calcium, PTH, prolactin, IGF-1, gastrin, fasting glucose/insulin, chromogranin.</li><li>Calcitonin, CEA, plasma metanephrines; neck US; pancreas/pituitary MRI.</li></ul>
` },

{ id: "staging", title: "MEN check", html: `
<p>Tick findings: the tool suggests syndrome and actions.</p>
<div class="calc" data-calc="mencheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MEN1 PHPT: subtotal/total parathyroidectomy with thymectomy.</li><li>Pancreatic NET: PPI for gastrinoma; surgery for insulinoma or tumours &gt; 2 cm.</li><li>RET carriers: prophylactic thyroidectomy timed by risk tier and calcitonin.${r(1,2)}</li><li>Phaeochromocytoma: alpha-blockade, adrenalectomy first.</li><li>Lifelong surveillance; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("octreotide")}; ${dr("thyroxine")}; cabergoline, phenoxybenzamine, doxazosin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children of carriers: RET testing early (infancy for M918T families).</li><li>Pregnancy: screen for phaeochromocytoma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MTC found on FNA", "RET testing + metanephrines before surgery"],["PHPT at age 25", "Test for MEN1"],["Child with C634 variant", "Thyroidectomy by age 5 (earlier if calcitonin rising)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Metastatic MTC/NET, hypertensive crisis, peptic ulcer complications, hypoparathyroidism after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual biochemistry; imaging per protocol; calcitonin after thyroidectomy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected MEN", [F.s("Genetic test; biochemistry"), F.a, F.d("Which syndrome?"), F.b([["MEN1", F.e("PTH surgery, NET/pituitary surveillance")], ["MEN2", F.e("Exclude phaeo → thyroidectomy by risk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thyroid surgery with undiagnosed phaeo", "Intraoperative crisis", "Metanephrines first"],["No family testing", "Missed carriers", "Cascade screening"],["Single gland excision in MEN1", "Recurrence", "Subtotal parathyroidectomy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three Ps of MEN1?", "Parathyroid, pancreas, pituitary.")}
${qa("Intern/MO", "Gene in MEN2?", "RET.")}
${qa("Specialist", "Highest-risk RET variant?", "M918T (MEN2B).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wells SA, et al. Revised ATA MTC guidelines 2015 (PMC4490627) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/4490627/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hereditary MTC review (PMC8882936) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8882936" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">GeneReviews. Multiple endocrine neoplasia type 2 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1257/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-4">Calcitonin in timing prophylactic thyroidectomy (PMC3599705) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3599705/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["RET tiers, age 1 surgery, RET prophylaxis", "<span class='warn'>Search summary</span>", "ATA 2015/reviews"],["MEN1 Thakker details, surveillance", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mencheck"]], "qc")}
` }
]
});
