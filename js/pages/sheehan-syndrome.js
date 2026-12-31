/* Sheehan syndrome (postpartum pituitary necrosis) — NEW (batch N-397, 22 Dec 2026). Related: hypopituitarism, pph-preg, adrenal-insufficiency, pituitary-disorders, hyponatraemia-adult, amenorrhoea-approach, breastfeeding, empty-sella-syndrome, pituitary-apoplexy, premature-ovarian-insufficiency. Sources (search summaries): PMC11762620, PMC5471854, PMC7784809 reviews; StatPearls NBK459166; PubMed 15237929, 26323346; MedlinePlus (failure of lactation and menses commonest; delayed diagnosis; acute presentation with hypotension, hyponatraemia, hypoglycaemia; labs; empty sella; prognosis). Steroid-before-thyroxine order, FT4 over TSH, replacement doses, sick-day rules, risk factors and late adrenal crisis recalled from standard endocrine teaching (not found in search), marked. Calculator: sheecalc. */
registerPage({
id: "sheehan-syndrome",
title: "Sheehan syndrome (postpartum pituitary necrosis)",
subtitle: "Reviews, StatPearls NBK459166 and case series (via search summary): pituitary necrosis after severe postpartum haemorrhage causing hypopituitarism; a few present abruptly soon after delivery, most are mild and undiagnosed for a long time; failure of lactation and failure of menses to return are the commonest presenting symptoms; hypothyroid symptoms may appear months later; non-specific features delay diagnosis; acute form — persistent hypotension and tachycardia mimicking hypovolaemia, with hyponatraemia and persistent hypoglycaemia as clues; labs — hypothyroidism, hypoglycaemia, low prolactin, adrenal insufficiency; tests TSH/FT4, FSH/LH, prolactin, oestrogen, cortisol, GH, MRI — most have empty sella; prognosis depends on timely diagnosis; can be grave if missed. Recalled (standard endocrine teaching, not confirmed in search): start glucocorticoid before thyroxine to avoid adrenal crisis; TSH is unreliable — use free T4; hydrocortisone 15–25 mg/day in divided doses, sick-day rules, emergency injection; oestrogen–progestogen replacement; GH replacement in selected adults; diabetes insipidus rare; risk factors — PPH, hypotension, enlarged pituitary of pregnancy, home births with limited transfusion; common where obstetric care is limited; can present decades later with adrenal crisis triggered by infection or surgery.",
age: "Women after childbirth (weeks to decades after a severe postpartum haemorrhage)", specs: ["endo","obg","medicine"],
keywords: ["sheehan syndrome","sheehan's syndrome","postpartum pituitary necrosis","failure of lactation after haemorrhage","no periods after delivery","postpartum hypopituitarism","empty sella after pph","amenorrhoea after postpartum haemorrhage","pituitary failure after childbirth"],
related: ["hypopituitarism","pph-preg","adrenal-insufficiency","pituitary-disorders","hyponatraemia-adult","amenorrhoea-approach","breastfeeding","empty-sella-syndrome","pituitary-apoplexy","premature-ovarian-insufficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A woman who had a severe bleed at delivery and then could not breastfeed, whose periods never came back, and who later feels tired, cold, weak or faint — or collapses with low sodium and low sugar during an illness — may have Sheehan syndrome (pituitary damage); check morning cortisol, free T4 (TSH can look normal), prolactin and gonadotrophins, give hydrocortisone first and thyroxine after, and teach sick-day rules — untreated, an infection or operation can cause a fatal adrenal crisis.${r(1,2)}</p>
<div class="glance">
<div><h4>Story</h4><p>Big PPH.</p></div>
<div><h4>Clue</h4><p>No milk, no periods.</p></div>
<div><h4>Later</h4><p>Tired, cold, faint.</p></div>
<div><h4>Crisis</h4><p>Low Na, low glucose.</p></div>
<div><h4>Test</h4><p>Cortisol, free T4.</p></div>
<div><h4>Order</h4><p>Steroid then thyroxine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, postpartum haemorrhage remains a leading cause of maternal morbidity, especially after home or remote births; ask every woman with past severe PPH about breastfeeding and return of periods, check cortisol and thyroid tests through district or referral hospitals, and refer to the endocrinology/medicine team at JDWNRH; ${dr("hydrocortisone_iv")} for any suspected adrenal crisis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Less common where obstetric care is good, but still an important cause of hypopituitarism in low- and middle-income countries (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The pituitary enlarges in pregnancy and is vulnerable to low blood flow; severe haemorrhage and hypotension cause infarction of the anterior pituitary, leading to loss of prolactin, GH, gonadotrophins, ACTH and TSH (posterior pituitary usually spared).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Presentation ranges from acute collapse after delivery to diagnosis decades later; the degree of hormone loss varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Failure of lactation; no return of periods; loss of pubic/axillary hair.</li><li>Fatigue, weakness, cold intolerance, weight change, pale skin, low blood pressure.</li><li>Acute: hypotension, tachycardia, hypoglycaemia, hyponatraemia, confusion — adrenal crisis.</li><li>Late presentations: crisis triggered by infection, surgery or another pregnancy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Postpartum thyroiditis", "Goitre, high or low TSH with matching FT4"],["Lymphocytic hypophysitis", "Late pregnancy/postpartum headache, no PPH"],["Primary adrenal insufficiency", "Pigmentation, high ACTH, high potassium"],["Postpartum depression", "Normal hormones"],["Premature ovarian insufficiency", "High FSH, normal prolactin/cortisol"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>9 am cortisol (with ACTH), free T4 and TSH, prolactin, FSH/LH, oestradiol, IGF-1; sodium and glucose.</li><li>Synacthen or other dynamic test if cortisol borderline (specialist).</li><li>MRI pituitary: empty or partially empty sella.</li></ul>
` },

{ id: "staging", title: "Sheehan tool", html: `
<p>Enter results: the tool flags deficiencies and the replacement order.</p>
<div class="calc" data-calc="sheecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Adrenal crisis: IV ${dr("hydrocortisone_iv")} 100 mg then 50 mg 6-hourly (or infusion), IV fluids with glucose, treat trigger.${r(1,2)}</li><li>Long term: oral hydrocortisone (about 15–25 mg/day in divided doses) first; then ${dr("thyroxine")} titrated to free T4 (not TSH).</li><li>Oestrogen–progestogen replacement until the usual age of menopause (bone and heart health); fertility treatment if desired.</li><li>Sick-day rules: double steroid dose with fever, injectable hydrocortisone for vomiting; steroid card/bracelet.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Starting thyroxine before steroid can precipitate adrenal crisis; GH replacement in selected adults (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Future pregnancy: increase steroid around delivery; obstetric and endocrine co-care.</li><li>Surgery: stress-dose steroids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman with low sodium and hypotension during pneumonia, past PPH", "IV hydrocortisone now, then tests"],["Low FT4 with normal TSH", "Central hypothyroidism — check cortisol first"],["Diagnosed 20 years after delivery", "Full pituitary replacement; bone density"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis and death, hypoglycaemia, hyponatraemia, osteoporosis, cardiovascular risk, infertility, poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endocrine review every 6–12 months: symptoms, FT4, electrolytes, bone health, steroid education.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Past severe PPH + no lactation/periods", [F.s("Cortisol, FT4, prolactin, FSH/LH, Na, glucose"), F.a, F.d("Unwell/hypotensive?"), F.b([["Yes", F.e("IV hydrocortisone first")], ["No", F.e("Oral hydrocortisone, then thyroxine, HRT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on TSH", "Missed central hypothyroidism", "Measure free T4"],["Thyroxine before steroid", "Adrenal crisis", "Steroid first"],["Not asking about lactation after PPH", "Years of missed diagnosis", "Ask every woman with past PPH"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest presenting symptoms?", "Failure of lactation and absent periods after delivery.")}
${qa("Intern/MO", "Which hormone to replace first?", "Glucocorticoid (hydrocortisone) before thyroxine.")}
${qa("Specialist", "Typical MRI finding?", "Empty sella.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sheehan syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11762620/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. Sheehan syndrome (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK459166" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Presentation, acute clues, labs, empty sella", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Replacement order, doses, sick-day rules", "<span class='warn'>Recalled</span>", "Endocrine review"],["Calculator", "<span class='pass'>Tested</span>", "sheecalc"]], "qc")}
` }
]
});
