/* Monogenic diabetes (MODY and neonatal diabetes) — NEW (batch N-205, 22 Dec 2026). Related: dm-adult, dm-child, dm-pregnancy, prediabetes, dka-adult, cystic-fibrosis, vesicoureteric-reflux, hypo-child, idm-child, hearing-loss. Sources (search summaries): MODY reviews and references (StatPearls MODY NBK532900; GeneReviews/NCBI NBK500456; PMC7765647; PMC6625604; PMC4871313; PMC4785020; PMC7376807; NBK597414; PMC4640698 table): MODY clinical risk calculator — &gt; 25% post-test probability in those not on insulin within 6 months should trigger testing; clinical features with ≥ 3 negative antibodies indicate testing; HNF1A — glycosuria, very low CRP &lt; 0.5 mg/dL; GCK — mild fasting hyperglycaemia from birth, stable HbA1c &lt; 7.8% (62 mmol/mol); GCK no treatment except pregnancy with healthy fetus considerations; HNF1A/HNF4A sulfonylureas; HNF1A and GCK most common; ~15-year delay to genetic diagnosis; early referral to monogenic diabetes service; only genetic test gives definitive diagnosis. ISPAD 2022 monogenic diabetes chapter, neonatal diabetes &lt; 6 months universal testing, KCNJ11/ABCC8 switch to sulfonylurea, HNF1B features, HNF4A macrosomia/neonatal hypoglycaemia, C-peptide threshold, prevalence 1–5%, GCK pregnancy fetal-growth approach recalled, marked. Calculator: modycalc. */
registerPage({
id: "monogenic-diabetes-mody",
title: "Monogenic diabetes (MODY and neonatal diabetes)",
subtitle: "Monogenic diabetes causes 1–5% of diabetes and is frequently misdiagnosed as type 1 or type 2, with a delay of about 15 years to genetic diagnosis. MODY (maturity-onset diabetes of the young) is autosomal dominant: diabetes typically appears before 25–35 years, with a strong family history over generations, no autoimmunity and preserved C-peptide. GCK-MODY causes stable mild fasting hyperglycaemia from birth (fasting glucose 5.5–8 mmol/L, HbA1c below 7.5–7.8%) and needs no treatment, except sometimes in pregnancy depending on fetal genotype and growth. HNF1A-MODY is progressive and very sensitive to low-dose sulfonylureas, with glycosuria and very low CRP. HNF4A-MODY is similar, with neonatal macrosomia and hypoglycaemia. HNF1B causes renal cysts and genital tract malformations. Neonatal diabetes (onset before 6 months) needs urgent genetic testing: KCNJ11 and ABCC8 cases can switch from insulin to high-dose sulfonylurea. Use the Exeter MODY probability calculator (test if above 25%), negative islet autoantibodies and positive C-peptide to select patients for testing. Cascade-test relatives.",
age: "Children and young adults", specs: ["endo","paeds"],
keywords: ["MODY","maturity-onset diabetes of the young","monogenic diabetes","GCK MODY","HNF1A MODY","HNF4A","HNF1B renal cysts","neonatal diabetes","KCNJ11 sulfonylurea","MODY probability calculator","C-peptide","islet autoantibodies"],
related: ["dm-adult","dm-child","dm-pregnancy","prediabetes","dka-adult","cystic-fibrosis","vesicoureteric-reflux","hypo-child","idm-child","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test when MODY probability &gt; 25%, or clinical features with negative antibodies;${r(1,2)} GCK-MODY: no treatment (stable HbA1c &lt; 7.8%); HNF1A/HNF4A: sulfonylureas;${r(2,3)} diagnosis is delayed ~15 years on average.${r(3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Young + family.</p></div>
<div><h4>Antibodies</h4><p>Negative.</p></div>
<div><h4>C-peptide</h4><p>Preserved.</p></div>
<div><h4>GCK</h4><p>No treatment.</p></div>
<div><h4>HNF1A</h4><p>Sulfonylurea.</p></div>
<div><h4>&lt; 6 months</h4><p>Neonatal DM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Genetic testing is not available in Bhutan; samples can be sent abroad (e.g. Exeter's international service) for strongly suspected cases, especially infants diagnosed before 6 months ${LB.loc()}. A trial of low-dose sulfonylurea in a young, antibody-negative patient with a strong family history may be considered with specialist advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most MODY patients are misclassified as type 1 or 2 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Single-gene defects in beta-cell glucose sensing (GCK) or transcription factors (HNF1A/4A/1B); KATP channel mutations in neonatal diabetes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age cut-offs for testing; GCK in pregnancy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Non-obese, no ketosis, low insulin need, family history in ≥ 2 generations; HNF1B renal cysts, genital anomalies.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Type 1 (antibodies, low C-peptide), type 2 (obesity, insulin resistance), mitochondrial diabetes (deafness), CF-related diabetes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Islet autoantibodies (GAD, IA-2, ZnT8), C-peptide (&gt; 200 pmol/L after 3 years).</li><li>hsCRP (low in HNF1A); renal US (HNF1B).</li><li>Genetic panel testing.${r(3)}</li></ul>
` },

{ id: "staging", title: "MODY tool", html: `
<p>Enter features: the tool suggests likelihood and next step.</p>
<div class="calc" data-calc="modycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>GCK: stop treatment; no complications screening intensity needed.${r(2)}</li><li>HNF1A/HNF4A: low-dose sulfonylurea (beware hypoglycaemia); insulin later if needed.${r(2)}</li><li>HNF1B: usually insulin; renal care.</li><li>Neonatal KCNJ11/ABCC8: high-dose sulfonylurea.</li><li>Cascade testing of relatives; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("glipizide")}; ${dr("metformin")}; ${dr("insulin_nph")}; ${dr("insulin_soluble")}; glibenclamide, gliclazide (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy with GCK: management depends on fetal genotype/growth.</li><li>HNF4A: neonatal macrosomia and hypoglycaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen on insulin, antibody-negative, mother/grandfather diabetic", "MODY testing"],["Mild fasting hyperglycaemia found in pregnancy, slim", "Consider GCK"],["Diabetes at 3 months of age", "Urgent neonatal diabetes genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Microvascular complications in HNF1A/4A/1B (like type 1/2); rare in GCK.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review; monitor for loss of SU response.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young, atypical diabetes", [F.s("Antibodies, C-peptide, family history"), F.a, F.d("Antibody-negative, C-peptide +?"), F.b([["Yes", F.e("MODY probability → genetics")], ["No", F.e("Type 1 pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Insulin for GCK-MODY", "Unnecessary", "Genetic test"],["Full-dose SU in HNF1A", "Hypoglycaemia", "Start low"],["Not testing infants &lt; 6 months", "Missed SU switch", "Test all"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance of MODY?", "Autosomal dominant.")}
${qa("Intern/MO", "Treatment for HNF1A-MODY?", "Low-dose sulfonylurea.")}
${qa("Specialist", "Which MODY needs no treatment?", "GCK-MODY.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MODY clinical review (PMC7765647) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7765647" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. MODY (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK532900/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Monogenic diabetes review (PMC6625604) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6625604" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Probability &gt; 25%, antibodies, GCK/HNF1A features and treatment, delay", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Neonatal diabetes, HNF1B, pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "modycalc"]], "qc")}
` }
]
});
