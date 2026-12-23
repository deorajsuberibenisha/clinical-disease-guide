/* Male infertility — NEW (batch N-203, 22 Dec 2026). Related: infertility-adult, hydrocele-varicocele, male-hypogonadism, sex-chromosome-disorders, undescended-testis-child, mumps, sti-adult, ed-adult, cystic-fibrosis, testicular-cancer. Sources (search summaries): Minhas S, et al. EAU Guidelines on Male Sexual and Reproductive Health: 2025 update on male infertility (PubMed 40118737); EAU Sexual and Reproductive Health chapter 11 male infertility (uroweb, incl. 2026 edition): WHO 6th edition semen manual July 2021; focused evaluation — history, examination, semen analysis with WHO reference values, hormones; semen analysis cannot distinguish fertile from infertile; EAU 2023 varicocele repair for clinical varicocele + abnormal semen + unexplained infertility with good female ovarian reserve, not for normal semen or subclinical (review table PMC11703451). AUA/ASRM 2024 male infertility guideline and amendment: Y-microdeletion for azoospermia or ≤ 1 million/mL with elevated FSH; no routine diagnostic testicular biopsy; genetic testing severe oligozoospermia/azoospermia; micro-TESE for NOA. First Australian male infertility guidelines (MJA 2025). Florence 2021 EAU update; UroToday algorithms. WHO 2021 lower reference limits (volume 1.4 mL, 16 million/mL, total 39 million, progressive motility 30%, morphology 4%), karyotype &lt; 10 million/mL, CFTR in CBAVD, testosterone effect recalled, marked. Calculator: semencalc. */
registerPage({
id: "male-infertility",
title: "Male infertility",
subtitle: "A male factor contributes to about half of infertile couples (no conception after 12 months of regular unprotected intercourse). Causes include idiopathic oligo-astheno-teratozoospermia, varicocele, infection (mumps orchitis, STIs), undescended testes, genetic causes (Klinefelter, Y-chromosome microdeletions, CFTR with congenital absence of the vas), hypogonadotrophic hypogonadism, obstruction, drugs (anabolic steroids, testosterone, chemotherapy), heat, smoking, alcohol and obesity. EAU guidance recommends evaluating both partners together. The man needs a reproductive history, examination (testicular volume, varicocele, vas), semen analysis using WHO 2021 reference values (two samples if abnormal), and hormones (FSH, LH, testosterone). Do genetic tests (karyotype, Y microdeletion) in azoospermia or severe oligozoospermia (≤ 1–5 million/mL with high FSH). Repair varicocele when it is clinical, semen is abnormal and the female partner has good ovarian reserve. Stop exogenous testosterone, which suppresses spermatogenesis. Use gonadotrophins for hypogonadotrophic hypogonadism, and IUI, IVF/ICSI or micro-TESE as indicated.",
age: "Adult men", specs: ["uro","endo"],
keywords: ["male infertility","semen analysis WHO 2021","oligozoospermia","azoospermia","varicocele repair","Y chromosome microdeletion","Klinefelter infertility","FSH male","testosterone suppresses sperm","micro-TESE","ICSI","hypogonadotrophic hypogonadism"],
related: ["infertility-adult","male-hypogonadism","sex-chromosome-disorders","undescended-testis-child","mumps","sti-adult","ed-adult","cystic-fibrosis","testicular-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Evaluate with history, examination, semen analysis using WHO 2021 values and hormones;${r(1,2)} repair clinical varicocele with abnormal semen when partner has good ovarian reserve;${r(3)} Y-microdeletion testing for azoospermia/≤ 1 million/mL with high FSH.${r(4)}</p>
<div class="glance">
<div><h4>Share</h4><p>~50% of couples.</p></div>
<div><h4>Test</h4><p>Semen × 2.</p></div>
<div><h4>Hormones</h4><p>FSH, LH, T.</p></div>
<div><h4>Genetics</h4><p>Karyotype, AZF.</p></div>
<div><h4>Fixable</h4><p>Varicocele, drugs.</p></div>
<div><h4>ART</h4><p>ICSI, TESE.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Semen analysis is available at JDWNRH and some regional laboratories; ART (IVF/ICSI) requires referral abroad ${LB.loc()}. Ask about mumps orchitis, alcohol, smoking and anabolic steroid or testosterone use among gym users ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Infertility affects ~15% of couples ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pre-testicular (hormonal), testicular (spermatogenic failure), post-testicular (obstruction, ejaculatory dysfunction).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Varicocele repair criteria; genetic testing thresholds.${r(3,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; small testes, varicocele, absent vas, gynaecomastia, low libido/ED.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Female factor, coital problems, timing issues.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Semen analysis ×2 (2–7 days abstinence).${r(2)}</li><li>FSH, LH, testosterone, prolactin.</li><li>Scrotal US; karyotype, Y microdeletion, CFTR as indicated.${r(4)}</li></ul>
` },

{ id: "staging", title: "Semen tool", html: `
<p>Enter results: the tool compares with WHO 2021 limits and suggests work-up.</p>
<div class="calc" data-calc="semencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle: stop smoking, limit alcohol, weight loss, avoid heat.</li><li>Stop exogenous testosterone/anabolic steroids.</li><li>Varicocele repair when indicated.${r(3)}</li><li>Hypogonadotrophic hypogonadism: hCG ± FSH.</li><li>Obstruction: surgical reconstruction or sperm retrieval.</li><li>ART: IUI, IVF/ICSI, micro-TESE for NOA.${r(4)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("clomiphene")} (off-label, selected); hCG, FSH (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cancer patients: sperm banking before treatment.</li><li>Klinefelter: micro-TESE, consider early.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Azoospermia, high FSH, small testes", "Karyotype, AZF; micro-TESE"],["Azoospermia on testosterone", "Stop; recovery months"],["Grade 3 varicocele, low count, partner 34", "Repair"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Psychological distress, relationship strain; associated health risks (hypogonadism, testicular cancer).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat semen 3–6 months after intervention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Couple not conceiving 12 months", [F.s("Evaluate both partners"), F.a, F.d("Semen abnormal?"), F.b([["Azoospermia", F.e("Hormones, genetics, obstruction vs NOA")], ["Oligo/astheno", F.e("Varicocele, lifestyle, ART")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testosterone for low T in man wanting fertility", "Azoospermia", "hCG/clomiphene"],["Single semen test", "Variability", "Repeat"],["Investigating woman only", "Missed male factor", "Both partners"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO 2021 lower limit for concentration?", "16 million/mL.")}
${qa("Intern/MO", "Drug that causes azoospermia?", "Exogenous testosterone/anabolic steroids.")}
${qa("Specialist", "Genetic test in NOA?", "Karyotype and Y-chromosome microdeletion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU 2025 update on male infertility (PubMed 40118737) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40118737/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EAU Sexual and Reproductive Health: male infertility chapter (via search summary). <a href="https://uroweb.org/guidelines/sexual-and-reproductive-health-2026/chapter/male-infertility" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">Guideline comparison table (PMC11703451) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11703451/table/t0003" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">AUA/ASRM male infertility guideline 2024 amendment (via search summary). <a href="https://auanet.org/documents/Guidelines/PDF/2024%20Guidelines/Male%20Infertility%20Amendment%20Summary%202024.pdf" target="_blank" rel="noopener">AUA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Evaluation, WHO 2021, varicocele, Y-microdeletion, biopsy", "<span class='warn'>Search summary</span>", "EAU/AUA"],["WHO limits, karyotype threshold", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "semencalc"]], "qc")}
` }
]
});
