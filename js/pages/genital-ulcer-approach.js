/* Approach to genital ulcers — NEW (batch N-289, 22 Dec 2026). Related: sti-adult, syphilis, genital-herpes, behcet-disease, hiv-pep-prep, syphilis-serology, pr-papular-fde, vulval-cancer, penile-cancer, urethritis-men. Sources (search summary): WHO Guidelines for the management of symptomatic sexually transmitted infections (2021; NCBI Bookshelf NBK572654) — sections on genital ulcer disease (HSV, syphilis, H. ducreyi), lab-based treatment where molecular assays available, modified syndromic management otherwise. Specific regimens and clinical features recalled from WHO 2021/2016 STI guidance and BASHH, marked. Calculator: gudcalc. */
registerPage({
id: "genital-ulcer-approach",
title: "Approach to genital ulcers",
subtitle: "Genital ulcer disease (GUD) increases HIV acquisition and transmission. Causes: Infectious: herpes simplex (the most common worldwide: painful, multiple, vesicles to shallow ulcers); primary syphilis (painless indurated chancre, rubbery nodes); chancroid (Haemophilus ducreyi: painful, ragged, purulent ulcers with suppurative buboes); LGV (Chlamydia trachomatis L1–L3: transient painless ulcer, then large tender inguinal nodes, the \"groove sign\", or proctitis); donovanosis (granuloma inguinale, Klebsiella granulomatis: painless, beefy-red, bleeding ulcer); Non-infectious: Behçet's disease, fixed drug eruption, trauma, aphthae (including Lipschütz ulcers in girls with EBV), lichen planus, Crohn's, malignancy (squamous cell carcinoma), bullous disorders; WHO 2021 symptomatic STI guidelines (via search summary): where quality-assured molecular tests are available, treat based on lab diagnosis; where testing is limited, use modified syndromic management. Syndromic treatment of GUD (WHO, recalled regimens): Treat syphilis: benzathine penicillin G 2.4 million units IM single dose (doxycycline 100 mg twice daily for 14 days if allergic); Treat HSV if consistent or prevalent: aciclovir 400 mg three times daily for 7–10 days; Where chancroid is prevalent: azithromycin 1 g single dose or ceftriaxone 250 mg IM; Persistent ulcer or buboes suggesting LGV: doxycycline 100 mg twice daily for 21 days; Assessment: sexual history; number, pain, induration, base, discharge; lymph nodes. Tests: HSV PCR swab; syphilis serology (treponemal plus non-treponemal) with or without dark-field or PCR; HIV test (offer PrEP or PEP); NAAT for LGV if proctitis or buboes; biopsy if the ulcer persists beyond 4 weeks or looks atypical. Also: aspirate fluctuant buboes (do not incise); notify and treat partners; review in 7 days; screen for hepatitis B and other STIs.",
age: "Adolescents and adults", specs: ["id","derm","uro","obg"],
keywords: ["genital ulcer approach","genital ulcer disease syndromic management","herpes simplex genital ulcer","primary syphilis chancre","chancroid Haemophilus ducreyi","lymphogranuloma venereum LGV buboes","donovanosis granuloma inguinale","benzathine penicillin genital ulcer","aciclovir syndromic","Behcet genital ulcers","WHO 2021 symptomatic STI guidelines","HIV risk genital ulcer"],
related: ["sti-adult","syphilis","genital-herpes","behcet-disease","hiv-pep-prep","syphilis-serology","pr-papular-fde","vulval-cancer","penile-cancer","urethritis-men"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Painful multiple ulcers suggest herpes; a painless indurated chancre suggests syphilis; painful ragged ulcers with buboes suggest chancroid; buboes or proctitis suggest LGV — test (HSV PCR, syphilis serology, HIV) and, where testing is limited, treat syndromically (benzathine penicillin + aciclovir ± azithromycin for chancroid), aspirate buboes, treat partners and biopsy ulcers persisting beyond 4 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Painful</h4><p>Herpes/chancroid.</p></div>
<div><h4>Painless</h4><p>Syphilis.</p></div>
<div><h4>Buboes</h4><p>Chancroid/LGV.</p></div>
<div><h4>Test</h4><p>PCR, serology, HIV.</p></div>
<div><h4>Syndromic</h4><p>BPG + aciclovir.</p></div>
<div><h4>Persistent</h4><p>Biopsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's STI services use syndromic management at most facilities — give benzathine penicillin and aciclovir for genital ulcers, offer HIV testing at every visit, and use the national partner notification approach ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Syndrome with HIV-facilitating effect ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal breach; inflammatory cells recruit HIV target cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Syndromic vs lab-based; chancroid coverage by region.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ulcer(s), pain, nodes, discharge.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Behçet's, FDE, trauma, aphthae, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HSV PCR, syphilis serology, HIV, LGV NAAT, biopsy if persistent.</li></ul>
` },

{ id: "staging", title: "Genital ulcer triage tool", html: `
<p>Tick features: the tool suggests likely cause and treatment.</p>
<div class="calc" data-calc="gudcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lab-based or syndromic treatment, partners, HIV prevention.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Benzathine penicillin G; ${dr("aciclovir")}; ${dr("azithromycin")}; ${dr("ceftriaxone")}; ${dr("doxycycline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: syphilis treatment urgent (penicillin only); avoid doxycycline.</li><li>HIV: atypical, persistent ulcers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painless indurated ulcer", "Syphilis — BPG, serology, partners"],["Painful vesicles", "HSV — aciclovir, PCR"],["Fluctuant inguinal bubo", "Aspirate; azithromycin/doxycycline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HIV acquisition, scarring, fistulae (LGV), congenital syphilis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 7 days; repeat syphilis serology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Genital ulcer", [F.s("History, exam, tests"), F.a, F.d("Lab tests available?"), F.b([["Yes", F.e("Treat by result")], ["No", F.e("Syndromic: BPG + aciclovir ± chancroid cover")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating herpes only", "Missed syphilis", "Cover syphilis"],["Incising bubo", "Sinus", "Aspirate"],["No HIV test", "Missed HIV", "Offer always"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause worldwide?", "Herpes simplex.")}
${qa("Intern/MO", "Painless indurated ulcer?", "Primary syphilis.")}
${qa("Specialist", "Groove sign?", "LGV.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Management of symptomatic STIs (2021) (via search summary). <a href="https://www.who.int/publications/i/item/9789240024168" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO 2021 — NCBI Bookshelf (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK572654/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">BASHH. Genital ulcer guidance (recalled). <a href="https://www.bashh.org/" target="_blank" rel="noopener">BASHH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline structure, syndromic approach", "<span class='warn'>Search summary</span>", "WHO 2021"],["Regimens, features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gudcalc"]], "qc")}
` }
]
});
