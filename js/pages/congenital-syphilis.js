/* Congenital syphilis: evaluating and treating the newborn — NEW (batch N-367, 22 Dec 2026). Related: syphilis, syphilis-serology, torch-screen-interpretation, neonatal-rashes, neonatal-cholestasis, neonatal-thrombocytopenia, hiv-pregnancy, hepatitis-b-pregnancy, neonatal-anaemia, sepsis-child. Sources (search summaries): CDC STI Treatment Guidelines 2021 — Congenital syphilis (scenario-based evaluation; aqueous penicillin G 50,000 U/kg IV q12h ×7 d then q8h to 10 days; procaine alternative; benzathine single dose for "less likely"; > 1 month regimen); AAP congenital syphilis evaluation guide (2024 Red Book). Screening, maternal treatment, titre comparison, clinical signs recalled, marked. Calculator: cscalc. */
registerPage({
id: "congenital-syphilis",
title: "Congenital syphilis: evaluating and treating the newborn",
subtitle: "CDC 2021 STI guideline (via search summary): aqueous crystalline penicillin G 50,000 units/kg IV every 12 h for the first 7 days of life, then every 8 h, total 10 days (or procaine penicillin 50,000 units/kg IM daily for 10 days) for proven/highly probable or possible congenital syphilis; a single benzathine penicillin 50,000 units/kg IM for \"less likely\" scenarios or possible cases with normal evaluation and sure follow-up; over 1 month old: 50,000 units/kg IV every 4–6 h for 10 days. Recalled: Screen every pregnant woman at booking (and third trimester/delivery if at risk); maternal treatment with benzathine penicillin ≥ 30 days before delivery prevents most cases; compare infant and maternal non-treponemal titres (fourfold higher = proven); Early signs: snuffles, rash on palms/soles, hepatosplenomegaly, jaundice, pseudoparalysis; Late: Hutchinson teeth, saddle nose, sabre shins, keratitis, deafness;",
age: "Newborns and infants; pregnant women", specs: ["neo","paeds","id","obg"],
keywords: ["congenital syphilis","neonatal syphilis","RPR newborn","VDRL infant","snuffles","Parrot pseudoparalysis","Hutchinson teeth","aqueous penicillin newborn","benzathine penicillin pregnancy","antenatal syphilis screening","EMTCT syphilis"],
related: ["syphilis","syphilis-serology","torch-screen-interpretation","neonatal-rashes","neonatal-cholestasis","neonatal-thrombocytopenia","hiv-pregnancy","hepatitis-b-pregnancy","neonatal-anaemia","sepsis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Congenital syphilis is fully preventable by testing every pregnant woman for syphilis at booking and treating positive mothers with benzathine penicillin at least a month before birth; every baby born to a mother with positive syphilis serology needs examination, a non-treponemal test (RPR/VDRL) compared with the mother's titre, and a decision — using the four CDC scenarios — between 10 days of IV penicillin, a single benzathine injection, or follow-up only.${r(1,2)}</p>
<div class="glance">
<div><h4>Prevent</h4><p>Screen all mothers.</p></div>
<div><h4>Mother</h4><p>Benzathine ≥ 30 d.</p></div>
<div><h4>Baby test</h4><p>RPR vs mother.</p></div>
<div><h4>Proven</h4><p>IV penicillin 10 d.</p></div>
<div><h4>Less likely</h4><p>Benzathine × 1.</p></div>
<div><h4>Follow</h4><p>RPR to negative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, syphilis screening is part of the national antenatal package (elimination of mother-to-child transmission of HIV, syphilis and hepatitis B); report every case to the national STI programme and treat partners ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Untreated maternal syphilis causes stillbirth, preterm birth, neonatal death or infected infants in up to 80% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Treponema pallidum crosses the placenta at any stage of pregnancy; risk highest with early maternal syphilis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benzathine for "possible" congenital syphilis only when evaluation is complete and follow-up certain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Early (&lt; 2 years): hepatosplenomegaly, jaundice, snuffles, rash/desquamation of palms and soles, pseudoparalysis, anaemia, low platelets, non-immune hydrops.</li><li>Late: Hutchinson teeth, saddle nose, frontal bossing, sabre shins, interstitial keratitis, deafness.</li><li>Most infected newborns look normal at birth.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other TORCH infections, neonatal sepsis, haemolytic disease, staphylococcal skin infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Infant RPR/VDRL (not cord blood); compare with maternal titre.</li><li>If proven/possible: FBC, CSF (cells, protein, VDRL), long-bone X-rays, LFT; eye and hearing checks as indicated.</li><li>Placenta/lesion PCR where available; test mother and infant for HIV.</li></ul>
` },

{ id: "staging", title: "Scenario tool", html: `
<p>Enter findings: the tool gives the CDC scenario and treatment.</p>
<div class="calc" data-calc="cscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Proven/highly probable (abnormal exam, or RPR ≥ 4× mother's, or positive PCR): aqueous penicillin G 50,000 units/kg IV q12h days 1–7 then q8h, 10 days total.${r(1,2)}</li><li>Possible (normal exam, RPR ≤ 4×, mother untreated/inadequately treated/treated &lt; 30 days before birth): 10 days IV penicillin, or benzathine 50,000 units/kg IM once if full evaluation normal and follow-up certain.</li><li>Less likely (mother adequately treated ≥ 30 days before birth, no relapse): benzathine 50,000 units/kg IM once.</li><li>Unlikely (mother treated before pregnancy, low stable titre): no treatment; follow serology.</li><li>If more than 1 day of the 10 days is missed, restart the course.</li></ul>
<p>Weight-based penicillin doses: check them against the national formulary or your senior.</p>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzylpenicillin")} (aqueous penicillin G); ${dr("benzathine_pen")} for mother and for low-risk infants.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Mother with penicillin allergy: desensitise in pregnancy — no alternative prevents fetal infection.</li><li>Infant > 1 month: 50,000 units/kg IV every 4–6 h for 10 days.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mother treated 2 weeks before birth, baby well", "Possible — evaluate, treat"],["Baby RPR 1:64, mother 1:8", "Proven — 10 days IV penicillin"],["Booking RPR positive at 36 weeks", "Treat mother today; baby evaluation at birth"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stillbirth, neonatal death, neurosyphilis, deafness, blindness, bone and dental deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Non-treponemal test every 2–3 months until negative (should fall by 6 months); repeat CSF if abnormal at start; developmental, eye and hearing review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mother RPR positive", [F.s("Examine baby, infant RPR"), F.a, F.d("Abnormal exam or RPR ≥ 4× mother?"), F.b([["Yes", F.e("Full work-up; IV penicillin 10 days")], ["No", F.e("Check maternal treatment → scenario")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing cord blood", "False results", "Infant venous blood"],["Assuming a well baby is uninfected", "Late disease", "Use scenarios"],["Not treating partner", "Reinfection of mother", "Partner notification"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic nasal sign of early congenital syphilis?", "Snuffles.")}
${qa("Intern/MO", "Maternal treatment interval that counts as adequate?", "≥ 30 days before delivery.")}
${qa("Specialist", "Neonatal penicillin regimen in proven disease?", "50,000 U/kg IV q12h ×7 d then q8h, 10 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC STI Treatment Guidelines 2021 — Congenital syphilis (via search summary). <a href="https://www.cdc.gov/std/treatment-guidelines/congenital-syphilis.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">AAP congenital syphilis evaluation and treatment guide (via search summary). <a href="https://www.aap.org/en/patient-care/congenital-syphilis/congenital-syphilis-evaluation-and-treatment-guide/" target="_blank" rel="noopener">AAP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Scenarios, penicillin regimens", "<span class='warn'>Search summary</span>", "CDC 2021, AAP"],["Clinical signs, screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cscalc"]], "qc")}
` }
]
});
