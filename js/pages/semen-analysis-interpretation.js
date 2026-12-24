/* Semen analysis interpretation (WHO 2021) — NEW (batch N-357, 22 Dec 2026). Related: male-infertility, infertility-adult, male-hypogonadism, hydrocele-varicocele, hyperprolactinaemia, ed-adult, undescended-testis-child, anabolic-steroid-misuse, haematospermia, cystic-fibrosis. Sources (search summaries): WHO laboratory manual for the examination and processing of human semen, 6th edition 2021 — lower reference limits as tabulated in PMC8403200, PMC10929669, PMC8842884 and Manchester University NHS FT andrology reference ranges (volume 1.4 mL; concentration 16 × 10⁶/mL; total 39 × 10⁶; total motility 42%; progressive 30%; normal forms 4%); manual note that 5th centile is not a fertility cut-off; Hum Reprod 2022 (37:2237) commentary; 2010 values for comparison. Collection, repeat, azoospermia and low-volume work-up recalled, marked. Calculator: semen21calc. */
registerPage({
id: "semen-analysis-interpretation",
title: "Semen analysis interpretation (WHO 2021)",
subtitle: "WHO 2021 (6th edition) lower reference limits, the 5th centile in men whose partners conceived within a year (via search summary): Volume 1.4 mL; Concentration 16 million/mL; Total sperm number 39 million; Total motility 42%; Progressive motility 30%; Normal forms 4%; These limits are not a fertile/infertile cut-off. The 2010 values differ (15 million/mL, 32% progressive). Recalled: Collect after 2–7 days of abstinence; deliver to the lab within 1 hour at body temperature; Repeat an abnormal result after about 3 months (one spermatogenic cycle is about 74 days); Azoospermia needs a centrifuged sample, FSH, LH, testosterone, karyotype and Y-microdeletion testing; Low volume with acidic pH suggests ejaculatory duct obstruction or CBAVD (CFTR); Leucocytes above 1 million/mL: consider infection;",
age: "Adult men", specs: ["uro","endo","obg"],
keywords: ["semen analysis","sperm count","WHO 2021 reference limits","oligozoospermia","asthenozoospermia","teratozoospermia","azoospermia","male infertility","sperm motility","sperm morphology","abstinence period","Y chromosome microdeletion"],
related: ["male-infertility","infertility-adult","male-hypogonadism","hydrocele-varicocele","hyperprolactinaemia","ed-adult","undescended-testis-child","anabolic-steroid-misuse","haematospermia","cystic-fibrosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Compare each semen parameter with the WHO 2021 lower reference limits — volume 1.4 mL, concentration 16 million/mL, total count 39 million, progressive motility 30%, normal forms 4% — remembering that these are 5th-centile values, not a line between fertile and infertile; confirm any abnormal result on a repeat sample about 3 months later (2–7 days' abstinence, to the lab within an hour), and investigate azoospermia or severe oligozoospermia with FSH, LH, testosterone, karyotype and Y-microdeletion testing.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Volume</h4><p>≥ 1.4 mL.</p></div>
<div><h4>Conc.</h4><p>≥ 16 M/mL.</p></div>
<div><h4>Progressive</h4><p>≥ 30%.</p></div>
<div><h4>Morphology</h4><p>≥ 4%.</p></div>
<div><h4>Repeat</h4><p>~3 months.</p></div>
<div><h4>Zero</h4><p>Hormones, genetics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, semen analysis is done at JDWNRH and regional referral hospitals; counsel couples that infertility is often shared and that a single abnormal result needs repeating ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Male factor contributes to about half of couple infertility (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pre-testicular (hormonal), testicular (spermatogenic failure), post-testicular (obstruction, ejaculatory dysfunction).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>WHO 2010 vs 2021 limits; laboratory variation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>History: duration of infertility, mumps, cryptorchidism, chemotherapy, anabolic steroids, heat; exam: testicular volume, varicocele, vas.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Collection error, short abstinence, recent fever (spermatogenesis suppressed for ~3 months).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat semen analysis; FSH, LH, testosterone, prolactin; karyotype, Y-microdeletion, CFTR; scrotal ultrasound.</li></ul>
` },

{ id: "staging", title: "Semen analysis tool", html: `
<p>Enter the values: the tool flags each parameter.</p>
<div class="calc" data-calc="semen21calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat reversible causes; refer to fertility services.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop exogenous testosterone/anabolic steroids; ${dr("clomiphene")} only in specialist hands.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Before chemotherapy: sperm banking.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Azoospermia, small testes, high FSH", "Non-obstructive — karyotype (Klinefelter), micro-TESE referral"],["Azoospermia, normal FSH, absent vas", "CBAVD — CFTR testing both partners"],["Low volume, low pH", "Ejaculatory duct obstruction — TRUS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, relationship strain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat at 3 months; fertility clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Semen analysis result", [F.s("Compare with WHO 2021"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("Repeat at 3 months; hormones")], ["No", F.e("Assess female partner")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single sample diagnosis", "Variability", "Repeat"],["Treating 5th centile as cut-off", "Over-labelling", "Interpret in context"],["Missing testosterone use", "Reversible azoospermia", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO 2021 concentration limit?", "16 million/mL.")}
${qa("Intern/MO", "When to repeat?", "About 3 months.")}
${qa("Specialist", "Absent vas + azoospermia?", "CFTR testing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO 2021 lower reference limits (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8403200/table/tb1" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MFT andrology reference ranges (via search summary). <a href="https://mft.nhs.uk/saint-marys/services/gynaecology/reproductive-medicine/andrology/reference-ranges/" target="_blank" rel="noopener">MFT</a></li>
<li id="ref-3">Hum Reprod 2022 commentary (via search summary). <a href="https://academic.oup.com/humrep/article/37/10/2237/6645757" target="_blank" rel="noopener">OUP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Reference limits", "<span class='warn'>Search summary</span>", "WHO 2021"],["Work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "semen21calc"]], "qc")}
` }
]
});
