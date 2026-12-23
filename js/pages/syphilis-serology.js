/* Syphilis serology: interpretation — NEW (batch N-233, 22 Dec 2026). Related: syphilis, sti-adult, antenatal-care, hiv-adult, hiv-pregnancy, genital-herpes, uveitis, meningitis-adult, pityriasis-rosea, lip-disorders. Sources (search summaries): CDC Syphilis serologic testing algorithms (lab page; 2024 MMWR laboratory recommendations, stacks.cdc.gov 48172): traditional (RPR → treponemal) vs reverse (EIA/CIA → RPR/VDRL → TP-PA for discordance); treponemal tests objective, reverse avoids prozone; traditional less sensitive for early and late latent; Indiana DOH interpretation of algorithms; reviews PMC5568569, PMC10849099, PMC7312234 (similar case detection; reverse possibly costlier; switch to EIA increased positivity — latent infections; IUSTI and others endorse reverse algorithm); PMC3256710 (primary syphilis sensitivities CLIA 100%, EIA 57%, RPR 86% in 7 cases). False-positive causes, fourfold decline, serofast, treatment regimens, WHO POC recalled, marked. Calculator: sysercalc. */
registerPage({
id: "syphilis-serology",
title: "Syphilis serology: interpretation",
subtitle: "Two types of test: Non-treponemal (RPR, VDRL): titres reflect activity and are used for diagnosis support and to monitor treatment. False positives occur in pregnancy, autoimmune disease, HIV, IV drug use, older age, malaria, TB and other infections. False negatives occur in very early primary syphilis, late latent syphilis, and the prozone effect (very high antibody; dilute the sample); Treponemal (TPPA, TPHA, EIA/CIA, rapid point-of-care tests): usually remain positive for life, so they cannot distinguish current from past treated infection; Algorithms: Traditional: RPR screen, then a treponemal test to confirm; Reverse (CDC 2024 lab recommendations accept it): treponemal EIA/CIA screen, then RPR. If EIA is positive and RPR negative, do a second treponemal test (TPPA). TPPA positive means past treated syphilis or early or late latent untreated syphilis (treat unless prior treatment is documented). TPPA negative suggests a false-positive EIA; WHO and LMIC antenatal settings: rapid treponemal POC test with same-day treatment (dual HIV/syphilis tests); Interpretation: a positive treponemal test with reactive RPR means active or recently treated syphilis. Stage by clinical findings (primary chancre, secondary rash and condylomata, latent, tertiary, neurosyphilis at any stage). Test for HIV and other STIs. Treatment response: a fourfold (two-dilution) fall in RPR titre by 6–12 months (12–24 months for latent). Serofast means a persistent low titre without a rise. A fourfold rise means reinfection or failure. Treatment: benzathine penicillin G 2.4 MU IM single dose (early syphilis), or weekly for 3 weeks (late latent or unknown duration). Doxycycline 100 mg twice daily (14 or 28 days) if allergic and not pregnant; in pregnancy, desensitise to penicillin. Neurosyphilis or ocular syphilis needs IV benzylpenicillin.",
age: "Adults, pregnancy and infants", specs: ["id","obg","derm"],
keywords: ["syphilis serology","RPR VDRL","TPPA TPHA","treponemal EIA","reverse algorithm syphilis","prozone","serofast","fourfold titre decline","rapid syphilis test antenatal","benzathine penicillin","congenital syphilis screening","false positive RPR"],
related: ["sti-adult","antenatal-care","hiv-adult","hiv-pregnancy","genital-herpes","uveitis","meningitis-adult","pityriasis-rosea","lip-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Treponemal tests stay positive for life; RPR/VDRL titres show activity and treatment response; reverse algorithm discordance → TPPA; treat unless documented past treatment; fourfold titre fall = response; benzathine penicillin remains first line.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Treponemal</h4><p>Lifelong +.</p></div>
<div><h4>RPR</h4><p>Activity, titre.</p></div>
<div><h4>Discordant</h4><p>TPPA.</p></div>
<div><h4>Prozone</h4><p>Dilute.</p></div>
<div><h4>Response</h4><p>4-fold fall.</p></div>
<div><h4>Treat</h4><p>Benzathine pen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Antenatal syphilis screening with rapid tests is part of Bhutan's elimination of mother-to-child transmission (EMTCT) programme — treat positive women the same day with benzathine penicillin and treat partners ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Correct interpretation prevents over- and under-treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-treponemal tests detect cardiolipin antibodies; treponemal tests detect T. pallidum antibodies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Traditional vs reverse algorithm.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Chancre, rash on palms/soles, condylomata lata, neurological/ocular signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>False-positive RPR causes; other genital ulcers.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Treponemal + RPR with titre; HIV.</li><li>LP if neurological/ocular signs.</li></ul>
` },

{ id: "staging", title: "Serology tool", html: `
<p>Tick results: the tool interprets and suggests treatment.</p>
<div class="calc" data-calc="sysercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Interpret pattern.${r(1)}</li><li>Stage, treat, follow titres.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzathine_pen")}; ${dr("benzylpenicillin")}; ${dr("doxycycline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: penicillin only (desensitise).</li><li>HIV: closer follow-up.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["EIA+, RPR−, TPPA+, no treatment history", "Treat as late latent"],["EIA+, RPR−, TPPA−", "False-positive EIA"],["RPR titre 1:8 → 1:32", "Reinfection/failure — retreat, LP if indicated"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neurosyphilis, congenital syphilis, stillbirth.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>RPR at 6, 12 (24) months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Treponemal test positive", [F.s("RPR with titre"), F.a, F.d("RPR reactive?"), F.b([["Yes", F.e("Active — stage and treat")], ["No", F.e("TPPA: past treated vs latent vs false +")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using treponemal titre to monitor", "Stays positive", "Use RPR"],["Ignoring prozone", "Missed secondary syphilis", "Dilute"],["Doxycycline in pregnancy", "Congenital syphilis", "Penicillin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Test that stays positive for life?", "Treponemal test.")}
${qa("Intern/MO", "Adequate response?", "Fourfold RPR fall.")}
${qa("Specialist", "EIA+/RPR− next?", "TPPA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Syphilis serologic testing algorithms (via search summary). <a href="https://www.cdc.gov/std/syphilis/lab/testing/serologic-testing-algorithms.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Indiana DOH. Interpretation of syphilis serology testing algorithms (via search summary). <a href="https://secure.in.gov/health/files/Interpretation-of-Syphilis-Serology-Testing-Algorithms.pdf" target="_blank" rel="noopener">Indiana DOH</a></li>
<li id="ref-3">Review: syphilis serological algorithms (PMC7312234) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7312234" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Algorithms, prozone, performance", "<span class='warn'>Search summary</span>", "CDC/reviews"],["False positives, response criteria, treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sysercalc"]], "qc")}
` }
]
});
