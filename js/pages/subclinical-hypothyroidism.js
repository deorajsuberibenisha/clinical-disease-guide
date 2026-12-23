/* Subclinical hypothyroidism — NEW (batch N-235, 22 Dec 2026). Related: thyroid-function-tests, thyroid-adult, thyroid-pregnancy, amiodarone-thyroid-dysfunction, subacute-thyroiditis, goitre, infertility-adult, diabetes-older-adults, lipids-adult, older-people-health. Sources (search summaries): Bekkering GE, et al. BMJ Rapid Recommendation — thyroid hormones for subclinical hypothyroidism (BMJ 2019; AFP 2020;102:316 summary): strong recommendation against levothyroxine for most adults; substantial evidence no benefit ≥ 65 y; benefit unknown in pregnancy, TSH &gt; 20, severe symptoms, age ≤ 30; Pearce SHS, et al. 2013 ETA guideline (PMC3923601): L-thyroxine recommended for younger patients (&lt; 65–70 y) with TSH &gt; 10 even without symptoms; guideline comparison table (PMC10475969, incl. NICE 2019); RACGP first do no harm: consider treatment if TSH &gt; 10 on two tests 3 months apart and symptoms (non-pregnant). Prevalence, progression, age-related TSH, ATA 2017 pregnancy thresholds, dosing, monitoring recalled, marked. Calculator: schcalc. */
registerPage({
id: "subclinical-hypothyroidism",
title: "Subclinical hypothyroidism",
subtitle: "Subclinical hypothyroidism means raised TSH with normal free T4. It is common (4–10%, more in older women and with iodine excess). About 2–5% a year progress to overt hypothyroidism (higher with TPO antibodies or TSH over 10). Confirm: repeat TSH and FT4 after 2–3 months, since TSH rises transiently in recovery from illness, after thyroiditis, at night, and with assay interference. TSH also rises with age (upper limit up to about 7 in over-80s). Check TPO antibodies. Treatment: TSH ≥ 10 on repeat testing: consider levothyroxine, especially if under 65–70 (ETA 2013). RACGP: consider if TSH over 10 on 2 tests 3 months apart and symptomatic; TSH 4.5–10: generally do not treat. The BMJ Rapid Recommendation (2019) advises against levothyroxine for most adults because there is no benefit for symptoms or quality of life (TRUST trial in over-65s). A 3–6-month trial may be considered in younger symptomatic patients, with treatment stopped if there is no benefit; Over 70–80: avoid treatment unless TSH is over 10–20; overtreatment causes AF and osteoporosis; Pregnancy or planning pregnancy (ATA 2017): use trimester-specific ranges (TSH over about 4 if no local range). Treat if TSH is over 10, or over 2.5–4 with positive TPO antibodies (consider treating TPO-negative women over 4). Start low-dose levothyroxine (25–50 µg) and check TSH every 4 weeks. Dosing: 25–50 µg daily (or about 1 µg/kg). Recheck TSH at 6–8 weeks. Target TSH in the lower half of the reference range (higher in older adults). Take on an empty stomach, apart from iron and calcium. Monitoring if untreated: TSH every 6–12 months (yearly if TPO-positive).",
age: "Adults (pregnancy noted)", specs: ["endo","medicine","obg"],
keywords: ["subclinical hypothyroidism","raised TSH normal T4","TSH 4.5-10","TSH above 10 treat","TPO antibodies progression","levothyroxine subclinical","BMJ rapid recommendation subclinical hypothyroidism","TRUST trial","older adults TSH","pregnancy TSH ATA 2017","repeat TSH 2-3 months","levothyroxine overtreatment AF"],
related: ["thyroid-function-tests","thyroid-adult","thyroid-pregnancy","amiodarone-thyroid-dysfunction","subacute-thyroiditis","goitre","infertility-adult","diabetes-older-adults","lipids-adult","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Raised TSH with normal FT4: repeat in 2–3 months with TPO antibodies; TSH ≥ 10 (persistent) — consider levothyroxine in younger adults; TSH &lt; 10 — usually do not treat (BMJ 2019, TRUST); older adults — avoid overtreatment; pregnancy — treat with lower thresholds (ATA).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>Repeat 2–3 months.</p></div>
<div><h4>TSH ≥ 10</h4><p>Consider treating.</p></div>
<div><h4>TSH 4.5–10</h4><p>Usually observe.</p></div>
<div><h4>Older</h4><p>Higher TSH OK.</p></div>
<div><h4>Pregnancy</h4><p>Lower threshold.</p></div>
<div><h4>TPO+</h4><p>Progression risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan achieved iodine sufficiency through salt iodisation; TSH testing is available at referral hospitals — avoid starting lifelong levothyroxine on a single mildly raised TSH, especially in older adults ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A biochemical diagnosis; treatment benefit is limited ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early autoimmune thyroid failure; compensatory TSH rise.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BMJ (against treatment) vs ETA (treat TSH &gt; 10 in younger adults).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; fatigue, weight gain are non-specific.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Recovery from illness, thyroiditis recovery, assay interference, adrenal insufficiency, obesity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat TSH, FT4, TPO antibodies.</li><li>Lipids; pregnancy test if relevant.</li></ul>
` },

{ id: "staging", title: "TSH tool", html: `
<p>Enter TSH and age and tick features: the tool suggests treat vs observe.</p>
<div class="calc" data-calc="schcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe most; treat TSH ≥ 10 in younger adults.${r(2,3)}</li><li>Pregnancy: treat per ATA.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thyroxine")} 25–50 µg daily.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat earlier.</li><li>Elderly: avoid overtreatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TSH 7.2, age 78, well", "Observe, recheck 12 months"],["TSH 12 twice, age 45, tired", "Levothyroxine 50 µg"],["TSH 3.8, TPO+, 8 weeks pregnant", "Consider levothyroxine 25–50 µg"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to overt hypothyroidism; overtreatment AF/osteoporosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>TSH 6–12-monthly untreated; 6–8 weeks after dose changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TSH raised, FT4 normal", [F.s("Repeat in 2–3 months + TPO"), F.a, F.d("Pregnant?"), F.b([["Yes", F.e("Treat per ATA")], ["No", F.e("TSH ≥ 10: consider treating; < 10: observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating one mild TSH", "Lifelong unnecessary drug", "Repeat"],["Full dose in elderly", "AF, angina", "Start low"],["Testing during acute illness", "False rise", "Wait"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Raised TSH, normal FT4.")}
${qa("Intern/MO", "When to repeat?", "2–3 months.")}
${qa("Specialist", "TRUST trial result?", "No symptom benefit in older adults.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BMJ Rapid Recommendation: subclinical hypothyroidism (AFP summary) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2020/0901/p316.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Pearce SHS, et al. ETA guideline subclinical hypothyroidism (2013) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3923601" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RACGP. Management of subclinical hypothyroidism (via search summary). <a href="https://www.racgp.org.au/clinical-resources/clinical-guidelines/key-racgp-guidelines/view-all-racgp-guidelines/first-do-no-harm/gp-resources/management-of-subclinical-hypothyroidism" target="_blank" rel="noopener">RACGP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BMJ, ETA, RACGP thresholds", "<span class='warn'>Search summary</span>", "BMJ/ETA/RACGP"],["Pregnancy ATA, dosing, monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "schcalc"]], "qc")}
` }
]
});
