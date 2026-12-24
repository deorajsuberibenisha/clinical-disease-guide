/* Testicular microlithiasis — NEW (batch N-299, 22 Dec 2026). Related: testicular-cancer, undescended-testis-child, male-infertility, scrotal-swelling-approach, hydrocele-varicocele, testicular-torsion, acute-scrotum-child, infertility-adult, ejaculatory-disorders, cancer-screening-adult. Sources: no search run this batch — recalled from Richenberg J et al. ESUR Scrotal Imaging Subcommittee testicular microlithiasis recommendations (Eur Radiol 2015), EAU Testicular Cancer and Sexual and Reproductive Health guidelines, marked. Calculator: tmlcalc. */
registerPage({
id: "testicular-microlithiasis",
title: "Testicular microlithiasis",
subtitle: "Multiple small (under 3 mm) non-shadowing echogenic foci in the testicular parenchyma on ultrasound, usually incidental. Classic microlithiasis is defined as 5 or more microliths per image (recalled; ESUR scrotal and penile imaging working group 2015, EAU). Prevalence: 2–5% of men on ultrasound; Associated with testicular germ cell tumour, especially when risk factors coexist; Risk factors: previous germ cell tumour, cryptorchidism or orchidopexy, testicular atrophy (volume under 12 mL), infertility, contralateral GCNIS, and a first-degree relative with testicular cancer; Management (ESUR, recalled): Microlithiasis alone with no risk factors: no routine ultrasound follow-up; teach monthly testicular self-examination; Microlithiasis with risk factors: annual ultrasound until age 55. Consider biopsy in infertile men with microlithiasis and atrophy (EAU); Children: ultrasound follow-up is not routinely recommended; self-examination from puberty; A testicular mass found on ultrasound needs tumour markers (AFP, hCG, LDH) and urology referral.",
age: "Adolescent and adult men", specs: ["uro"],
keywords: ["testicular microlithiasis","echogenic foci testis ultrasound","germ cell tumour risk","cryptorchidism orchidopexy risk factor","testicular atrophy infertility","ESUR scrotal imaging guideline","testicular self-examination","annual ultrasound risk factors","GCNIS germ cell neoplasia in situ","incidental scrotal ultrasound finding","contralateral testis biopsy","tumour markers AFP hCG LDH"],
related: ["testicular-cancer","undescended-testis-child","male-infertility","scrotal-swelling-approach","hydrocele-varicocele","testicular-torsion","acute-scrotum-child","infertility-adult","ejaculatory-disorders","cancer-screening-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Incidental microlithiasis on scrotal ultrasound needs no routine imaging follow-up if there are no risk factors — teach monthly self-examination — but men with prior germ cell tumour, undescended testis, atrophy (under 12 mL), infertility or a family history should have annual ultrasound to age 55 and, if infertile with atrophy, be considered for biopsy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 5 per image.</p></div>
<div><h4>Prevalence</h4><p>2–5%.</p></div>
<div><h4>Alone</h4><p>Self-exam.</p></div>
<div><h4>Risk factors</h4><p>Annual US.</p></div>
<div><h4>Infertile + small</h4><p>Biopsy.</p></div>
<div><h4>Mass</h4><p>Markers, urology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, scrotal ultrasound is widely available at regional hospitals — reassure men with isolated microlithiasis and teach self-examination; refer those with risk factors to urology at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common incidental finding; risk is in context ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calcified intratubular debris; marker of testicular dysgenesis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for surveillance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic; found on scans for pain, infertility, swelling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Macrocalcification, scar, tumour calcification.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Scrotal US; markers if mass; semen analysis if infertile.</li></ul>
` },

{ id: "staging", title: "Microlithiasis risk tool", html: `
<p>Tick risk factors: the tool suggests follow-up.</p>
<div class="calc" data-calc="tmlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Self-exam vs annual ultrasound vs biopsy.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: no routine follow-up.</li><li>Prior GCT: annual US of remaining testis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated microlithiasis, age 30", "Reassure; self-exam"],["Infertile, 9 mL testes, microlithiasis", "Consider biopsy (GCNIS)"],["Orchidopexy history + microlithiasis", "Annual US to 55"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Associated germ cell tumour.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Microlithiasis on US", [F.s("Mass present?"), F.a, F.d("Risk factors?"), F.b([["Yes", F.e("Annual US ± biopsy")], ["No", F.e("Self-examination only")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Annual scans for all", "Anxiety, cost", "Risk-stratify"],["No self-exam teaching", "Late detection", "Teach"],["Ignoring infertility context", "Missed GCNIS", "Assess"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "≥ 5 microliths per image.")}
${qa("Intern/MO", "Without risk factors?", "Self-examination only.")}
${qa("Specialist", "Atrophy threshold?", "< 12 mL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Richenberg J et al. ESUR testicular microlithiasis (Eur Radiol 2015) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EAU. Testicular cancer guideline (recalled). <a href="https://uroweb.org/" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">EAU. Sexual and reproductive health (recalled). <a href="https://uroweb.org/" target="_blank" rel="noopener">EAU</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "tmlcalc"]], "qc")}
` }
]
});
