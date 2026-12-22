/* Thyroid function tests: interpreting TSH, free T4 and free T3 — NEW (batch N-158, 22 Dec 2026). Related: thyroid-adult, thyroid-pregnancy, thyroid-child, thyroid-nodule, pituitary-disorders, iodine-deficiency-disorders, thyroid-eye-disease. Sources (search summaries): Review grouping TFTs into six patterns (PMC5922674): TSH, fT4 and fT3 together usually diagnose; non-thyroidal illness — TSH low-normal/partly suppressed with low/normal free hormones; exceptions to TSH-first: central hypothyroidism, thyroid hormone resistance, TSH-oma, treated hyperthyroidism, NTI; discordant results and assay causes (PMC6143469); total vs free (FDH). StatPearls laboratory assessment of thyroid function. Subclinical thresholds (TSH &gt; 10 treat), biotin interference, amiodarone and pregnancy ranges recalled, marked. Calculator: tftcalc. */
registerPage({
id: "thyroid-function-tests",
title: "Thyroid function tests: interpreting TSH, free T4 and free T3",
subtitle: "TSH is the first test. Read it with free T4 (and free T3) to place the result in one of a few patterns: primary hypo- or hyperthyroidism, subclinical disease, central (pituitary) disease, non-thyroidal illness, drug effects, or assay interference such as biotin. Discordant results need repeat testing before treatment.",
age: "Adults and children", specs: ["endo","medicine"],
keywords: ["thyroid function tests","TFT","TSH","free T4","free T3","subclinical hypothyroidism","subclinical hyperthyroidism","sick euthyroid","non-thyroidal illness","biotin interference","central hypothyroidism"],
related: ["thyroid-adult","thyroid-pregnancy","thyroid-child","thyroid-nodule","pituitary-disorders","iodine-deficiency-disorders","thyroid-eye-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">TSH first; add free T4 (± T3) to classify.${r(1)} TSH alone misleads in central hypothyroidism, TSH-oma, recent treatment of hyperthyroidism and acute illness.${r(1,2)}</p>
<div class="glance">
<div><h4>High TSH, low T4</h4><p>Primary hypo.</p></div>
<div><h4>Low TSH, high T4/T3</h4><p>Hyper.</p></div>
<div><h4>High TSH, normal T4</h4><p>Subclinical hypo.</p></div>
<div><h4>Low TSH, low T4</h4><p>Central / illness.</p></div>
<div><h4>Normal TSH, high T4</h4><p>Assay, TSH-oma.</p></div>
<div><h4>Biotin</h4><p>Stop 2 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>TSH and free T4 are available at JDWNRH and regional referral hospitals; samples from districts are sent by courier ${LB.loc()}. Iodine sufficiency has been achieved through salt iodisation, but goitre and thyroiditis remain common ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Patterns", html: `
${tbl(["TSH", "Free T4", "Free T3", "Likely"], [["High", "Low", "Low/normal", "Primary hypothyroidism"],["High (&lt; 10)", "Normal", "Normal", "Subclinical hypothyroidism"],["Low", "High", "High", "Primary hyperthyroidism"],["Low", "Normal", "High", "T3 toxicosis"],["Low", "Normal", "Normal", "Subclinical hyperthyroidism, recovering illness, steroids, dopamine"],["Low/normal", "Low", "Low", "Central hypothyroidism or non-thyroidal illness"],["Normal/high", "High", "High", "TSH-oma, thyroid hormone resistance, assay interference"]])}
<p>Pattern grouping per review;${r(1)} table ${LB.exp("COMPILED")}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Pituitary TSH responds log-linearly to free T4, so TSH changes early and amplifies small changes; acute illness, drugs and pituitary disease break this loop.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment thresholds for subclinical hypothyroidism differ (TSH &gt; 10 vs symptoms/pregnancy) ${LB.exp()}; older adults have higher normal TSH.</p>
` },

{ id: "presentation", title: "When to test", html: `
<ul><li>Symptoms, goitre, nodules, AF, hyperlipidaemia, infertility, pregnancy planning (selected), amiodarone/lithium monitoring.</li><li>Avoid testing in acute illness unless thyroid disease suspected.</li></ul>
` },

{ id: "ddx", title: "Interferences", html: `
<ul><li>Biotin supplements: false low TSH/high T4 in some immunoassays — stop 2 days and repeat ${LB.exp()}.</li><li>Heterophile antibodies, macro-TSH.</li><li>Amiodarone, lithium, steroids, dopamine, heparin (falsely high free T4).</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hyperthyroid: TSH-receptor antibody, uptake scan/ultrasound.</li><li>Hypothyroid: TPO antibodies.</li><li>Central: morning cortisol, other pituitary hormones, MRI.</li></ul>
` },

{ id: "staging", title: "TFT tool", html: `
<p>Enter values and context: the tool names the pattern and next step (ranges lab-dependent).</p>
<div class="calc" data-calc="tftcalc"></div>
` },

{ id: "manage", title: "Management link", html: `
<ul><li>Primary hypothyroidism: levothyroxine (see thyroid-adult).</li><li>Subclinical hypothyroidism: repeat in 6–12 weeks; treat if TSH &gt; 10, pregnancy/planning, or symptoms ${LB.exp()}.</li><li>Central hypothyroidism: check cortisol before levothyroxine; monitor by free T4, not TSH.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("thyroxine")}; ${dr("carbimazole")}; ${dr("propranolol")} for symptoms. On levothyroxine, recheck TSH 6–8 weeks after dose change.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: trimester-specific ranges (TSH upper ~4.0 mU/L) ${LB.exp()}.</li><li>Neonates: TSH surge after birth; screening day 2–5.</li><li>Elderly: mild TSH rise often normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ICU patient, TSH 0.2, fT4 low", "Non-thyroidal illness — repeat after recovery"],["TSH 6.5, fT4 normal, well", "Repeat with TPO antibodies in 6–12 weeks"],["High fT4 with normal TSH, taking biotin", "Stop biotin 2 days, repeat"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Treating abnormal tests during acute illness; titrating central hypothyroidism by TSH; missing biotin.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual TSH on stable levothyroxine; 6–8 weeks after changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TSH result", [F.s("Add free T4 (± T3)"), F.a, F.d("TSH and T4 move in opposite directions?"), F.b([["Yes", F.e("Primary thyroid disease")], ["No", F.e("Central, illness, drugs, assay — repeat, specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using TSH alone in pituitary disease", "Missed central hypothyroidism", "Measure free T4"],["Levothyroxine before cortisol in hypopituitarism", "Adrenal crisis", "Check cortisol first"],["Testing in acute illness", "Misleading results", "Repeat after recovery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line thyroid test?", "TSH.")}
${qa("Intern/MO", "Low TSH with low free T4?", "Central hypothyroidism or non-thyroidal illness.")}
${qa("Specialist", "High fT4 with non-suppressed TSH?", "TSH-oma, thyroid hormone resistance or assay interference.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Thyroid function test patterns review (PMC5922674) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5922674" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Discordant thyroid function tests: case-based review (PMC6143469) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6143469/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Laboratory assessment of thyroid function. StatPearls (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/145897" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["TFT patterns", "<span class='warn'>Search summary</span>", "Review"],["Thresholds, biotin, pregnancy ranges", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tftcalc"]], "qc")}
` }
]
});
