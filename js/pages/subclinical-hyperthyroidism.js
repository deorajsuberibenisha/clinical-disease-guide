/* Subclinical hyperthyroidism — NEW (batch N-237, 22 Dec 2026). Related: thyroid-function-tests, thyroid-adult, thyroid-nodule, goitre, af-adult, osteoporosis-adult, subacute-thyroiditis, amiodarone-thyroid-dysfunction, thyroid-pregnancy, subclinical-hypothyroidism. Sources (search summaries): Biondi B, et al. 2015 ETA guidelines on diagnosis and treatment of endogenous subclinical hyperthyroidism (Eur Thyroid J 2015; PMC4637513; PubMed 26558231; Naples IRIS): causes Graves', autonomously functioning nodules, multinodular goitre; exogenous most common overall; treatment considered &gt; 65 y with TSH 0.1–0.39 (AF risk); treatment indicated &gt; 65 with grade 2 (cardiovascular events, fractures, progression); younger patients may be followed; no long-term RCTs; AFP 2017 subclinical hyperthyroidism (PubMed 28671443); PMC11227059 review. Grade TSH bands (as commonly stated), transient causes, confirmation interval, investigation, treatment options, pregnancy recalled, marked. Calculator: shycalc. */
registerPage({
id: "subclinical-hyperthyroidism",
title: "Subclinical hyperthyroidism",
subtitle: "Subclinical hyperthyroidism means low TSH with normal FT4 and FT3. Grades (ETA 2015): grade 1, TSH 0.1–0.39 mU/L; grade 2, TSH under 0.1. Causes: Exogenous: levothyroxine overtreatment (the commonest); Endogenous: toxic multinodular goitre (common in older people and iodine-deficient areas), toxic adenoma, Graves' disease; Transient: thyroiditis (painless, postpartum, subacute), recovery from illness, first-trimester hCG, drugs (steroids, dopamine, amiodarone, iodine contrast); Non-thyroidal illness and central hypothyroidism can also lower TSH (but FT4 is low or normal); Confirm: repeat TSH, FT4 and FT3 in 6–12 weeks (within 2–6 weeks if AF or heart disease). Then TSH-receptor antibodies (TRAb), and a thyroid scintigraphy or uptake scan (nodular vs Graves vs thyroiditis), plus ultrasound if nodular. Risks (mainly grade 2 and over 65): atrial fibrillation, heart failure, cardiovascular mortality, osteoporosis and fractures (postmenopausal women), progression to overt disease. Treatment (ETA 2015): Grade 2 and age ≥ 65: treat; Grade 2 under 65: consider treating, especially with symptoms, osteoporosis, heart disease, postmenopause, or Graves'; Grade 1 and ≥ 65: consider treating (AF risk) or monitor; Grade 1 under 65: monitor (TSH every 6–12 months); Options: radioiodine for toxic nodular goitre or adenoma, antithyroid drugs (methimazole/carbimazole low dose) for Graves', surgery. Beta-blockers for symptoms or AF rate control. Exogenous: reduce the levothyroxine dose, unless TSH suppression is intended (thyroid cancer). Pregnancy: low TSH in the first trimester is usually physiological (hCG). Do not treat.",
age: "Adults", specs: ["endo","medicine"],
keywords: ["subclinical hyperthyroidism","low TSH normal T4","TSH below 0.1","grade 1 grade 2 subclinical hyperthyroidism","ETA 2015 guideline","toxic multinodular goitre","levothyroxine overtreatment","atrial fibrillation low TSH","osteoporosis low TSH","radioiodine toxic nodule","thyroid scintigraphy","first trimester low TSH"],
related: ["thyroid-function-tests","thyroid-adult","thyroid-nodule","goitre","af-adult","osteoporosis-adult","subacute-thyroiditis","amiodarone-thyroid-dysfunction","thyroid-pregnancy","subclinical-hypothyroidism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Low TSH with normal FT4/FT3: repeat in 6–12 weeks; commonest cause is levothyroxine overtreatment; grade 2 (TSH &lt; 0.1) in ≥ 65 → treat (AF, fractures); grade 1 in younger people → monitor; scintigraphy and TRAb identify cause; low TSH in early pregnancy is physiological.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Grade 1</h4><p>0.1–0.39.</p></div>
<div><h4>Grade 2</h4><p>&lt; 0.1.</p></div>
<div><h4>Commonest</h4><p>Levothyroxine.</p></div>
<div><h4>Risk</h4><p>AF, bone.</p></div>
<div><h4>Treat</h4><p>Grade 2, ≥ 65.</p></div>
<div><h4>Pregnancy</h4><p>hCG effect.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Long-standing multinodular goitre from past iodine deficiency is common in older Bhutanese adults and can become autonomous; radioiodine requires referral abroad — carbimazole and beta-blockers are available locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common laboratory finding with cardiac and bone implications ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mild thyroid hormone excess suppresses TSH.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment of grade 1 in older adults.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; palpitations, AF, weight loss, anxiety.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-thyroidal illness, central hypothyroidism, drugs, pregnancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat TSH/FT4/FT3, TRAb.</li><li>Scintigraphy, ultrasound, ECG, bone density.</li></ul>
` },

{ id: "staging", title: "Low TSH tool", html: `
<p>Enter TSH and age and tick features: the tool suggests treat vs monitor.</p>
<div class="calc" data-calc="shycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat by grade and age.${r(1)}</li><li>Adjust levothyroxine if exogenous.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("carbimazole")}; ${dr("propranolol")}; ${dr("thyroxine")} dose reduction.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: physiological in first trimester.</li><li>Thyroid cancer: intended suppression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TSH 0.05, age 72, nodular goitre", "Treat — radioiodine or carbimazole"],["TSH 0.3, age 40, no symptoms", "Monitor 6–12-monthly"],["On levothyroxine 150 µg, TSH 0.02", "Reduce dose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AF, stroke, osteoporosis, overt hyperthyroidism.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>TSH 6–12-monthly if monitored.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low TSH, normal FT4/FT3", [F.s("Repeat 6–12 weeks; drugs?"), F.a, F.d("TSH < 0.1 and age ≥ 65?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("Individualise / monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring levothyroxine dose", "AF, bone loss", "Check dose"],["Treating first-trimester low TSH", "Fetal harm", "hCG effect"],["Single test diagnosis", "Transient causes", "Repeat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Levothyroxine overtreatment.")}
${qa("Intern/MO", "Main risk in elderly?", "Atrial fibrillation.")}
${qa("Specialist", "Grade 2 TSH?", "&lt; 0.1 mU/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Biondi B, et al. ETA subclinical hyperthyroidism guideline (2015) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4637513" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AFP. Subclinical hyperthyroidism: when to treat (2017) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28671443/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Subclinical hyperthyroidism review (PMC11227059) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11227059" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, treatment by age/grade", "<span class='warn'>Search summary</span>", "ETA 2015"],["Grade bands, work-up, pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "shycalc"]], "qc")}
` }
]
});
