/* Postpartum thyroiditis — NEW (batch N-369, 22 Dec 2026). Related: thyroid-pregnancy, thyroid-adult, subacute-thyroiditis, thyroid-function-tests, postpartum-psychosis, postpartum-anaemia, thyroid-storm, thyroid-eye-disease, breastfeeding, dm-adult. Sources (search summaries): ATA 2017 Guidelines for thyroid disease during pregnancy and the postpartum (eguideline tools — beta-blocker in thyrotoxic phase, no antithyroid drugs, levothyroxine indications, TSH recheck 4–8 weeks); StatPearls NBK557646 (phase timing); Endocrine Society 2012 (PubMed 22869843). Incidence, risk factors, Graves distinction, permanent hypothyroidism, depression recalled, marked. Calculator: pptcalc. */
registerPage({
id: "postpartum-thyroiditis",
title: "Postpartum thyroiditis",
subtitle: "ATA 2017 (via search summary): thyrotoxic phase — lowest effective beta-blocker dose for symptoms (propranolol or metoprolol if breastfeeding); antithyroid drugs NOT recommended; hypothyroid phase — consider levothyroxine if symptomatic, breastfeeding or planning pregnancy within 6 months, then try tapering after 6–12 months; recheck TSH 4–8 weeks after the thyrotoxic phase resolves. Recalled: occurs in 5–10% within a year of birth (or miscarriage); risk with TPO antibodies, type 1 diabetes; classic pattern: hyperthyroid at 1–4 months, hypothyroid at 4–8 months, recovery by 12 months; painless small goitre; distinguish from Graves (TRAb positive, high radioiodine uptake, eye signs); about 20–50% become permanently hypothyroid — yearly TSH; screen for postpartum depression;",
age: "Women within 12 months of birth or pregnancy loss", specs: ["endo","obg"],
keywords: ["postpartum thyroiditis","thyroiditis after delivery","postpartum hyperthyroidism","postpartum hypothyroidism","TPO antibodies postpartum","painless thyroiditis","silent thyroiditis","Graves vs thyroiditis postpartum","tiredness after baby thyroid"],
related: ["thyroid-pregnancy","thyroid-adult","subacute-thyroiditis","thyroid-function-tests","postpartum-psychosis","postpartum-anaemia","thyroid-storm","thyroid-eye-disease","breastfeeding","dm-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In the year after birth, about 1 in 20 women develop painless thyroid inflammation that first leaks hormone (palpitations, anxiety, weight loss at 1–4 months) and then leaves the thyroid underactive (tiredness, low mood, cold intolerance at 4–8 months), usually recovering by a year; treat the overactive phase only with a beta-blocker (not carbimazole or PTU), give levothyroxine in the underactive phase if symptomatic, breastfeeding or planning another pregnancy, distinguish it from Graves disease, and check TSH yearly because many become permanently hypothyroid.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>&lt; 12 months postpartum.</p></div>
<div><h4>Phase 1</h4><p>Toxic: beta-blocker.</p></div>
<div><h4>No</h4><p>Antithyroid drugs.</p></div>
<div><h4>Phase 2</h4><p>Hypo: thyroxine.</p></div>
<div><h4>Not Graves</h4><p>TRAb negative.</p></div>
<div><h4>Later</h4><p>Yearly TSH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider postpartum thyroiditis in mothers presenting to MCH clinics with palpitations, tiredness or low mood; TSH and free T4 are available at regional and national referral hospitals, and propranolol and thyroxine are on the essential medicines list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>5–10% of women; up to 50% of TPO-antibody-positive women (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoimmune (lymphocytic) thyroiditis triggered by immune rebound after pregnancy; destructive release of stored hormone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal postpartum thyroid screening is not recommended; test symptomatic or high-risk women.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Thyrotoxic: palpitations, heat intolerance, irritability, weight loss.</li><li>Hypothyroid: fatigue, low mood, poor concentration, weight gain, dry skin.</li><li>Small, painless, firm goitre.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Graves disease, postpartum depression, anaemia, subacute (painful) thyroiditis, Sheehan syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TSH, free T4 (± free T3); TPO antibodies.</li><li>TRAb to exclude Graves; radioiodine uptake low (avoid if breastfeeding — or use technetium with pause).</li><li>FBC; screen for depression.</li></ul>
` },

{ id: "staging", title: "Postpartum thyroid tool", html: `
<p>Enter results: the tool suggests the phase and treatment.</p>
<div class="calc" data-calc="pptcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Thyrotoxic phase: propranolol or metoprolol for symptoms; repeat TFT every 4–8 weeks.${r(1,2)}</li><li>Hypothyroid phase: levothyroxine if TSH above 10, symptomatic, breastfeeding or pregnancy planned; reassess at 6–12 months.</li><li>After recovery: TSH yearly; before next pregnancy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("propranolol")} or ${dr("metoprolol")}; ${dr("thyroxine")}; avoid ${dr("carbimazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breastfeeding: propranolol and thyroxine are compatible.</li><li>Type 1 diabetes: higher risk — check TSH at 3 and 6 months.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Palpitations 2 months postpartum, low TSH, TRAb negative", "Thyroiditis — propranolol only"],["Low TSH with eye signs", "Graves — antithyroid drugs"],["Tired, low mood 6 months postpartum", "Check TSH + screen depression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent hypothyroidism, recurrence in later pregnancies, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>TFT every 4–8 weeks until normal; TSH yearly thereafter.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thyroid symptoms after birth", [F.s("TSH, FT4, TRAb, TPO"), F.a, F.d("Low TSH?"), F.b([["Yes", F.e("TRAb – : beta-blocker; + : Graves")], ["No", F.e("High TSH: consider thyroxine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Carbimazole for thyrotoxic phase", "Ineffective, harmful", "Beta-blocker only"],["Calling it postnatal 'blues'", "Missed hypothyroidism", "Check TSH"],["No long-term follow-up", "Missed permanent hypothyroidism", "Yearly TSH"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical sequence?", "Hyperthyroid then hypothyroid then recovery.")}
${qa("Intern/MO", "Treatment of thyrotoxic phase?", "Beta-blocker.")}
${qa("Specialist", "Test to distinguish from Graves?", "TRAb (and low uptake).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ATA 2017 thyroid in pregnancy and postpartum guideline (via search summary). <a href="https://eguideline.guidelinecentral.com/i/1545288/48" target="_blank" rel="noopener">ATA</a></li>
<li id="ref-2">StatPearls postpartum thyroiditis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557646/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment by phase, TSH recheck", "<span class='warn'>Search summary</span>", "ATA 2017"],["Incidence, Graves distinction, yearly TSH", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pptcalc"]], "qc")}
` }
]
});
