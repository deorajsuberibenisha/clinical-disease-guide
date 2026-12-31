/* Neonatal herpes simplex virus (HSV) infection — NEW (batch N-368, 22 Dec 2026). Related: genital-herpes, neonatal-rashes, sepsis-child, torch-screen-interpretation, neonatal-conjunctivitis, neonatal-cholestasis, neonatal-thrombocytopenia, congenital-cmv, hiv-pregnancy, neonatal-transport. Sources (search summaries): Kimberlin NEJM 2011 (PubMed 21991950 — oral acyclovir suppression 300 mg/m² TID × 6 months improves neurodevelopment after CNS HSV); Kimberlin 2001 high-dose IV acyclovir (PubMed 11483782); reviews PMC8946680, PMC3250992 (60 mg/kg/day × 14 d SEM, ≥ 21 d CNS/disseminated); MSD Manual neonatal HSV (neutropenia with suppression). Timing, presentations, risk factors, CSF repeat recalled, marked. Calculator: nhsvcalc. */
registerPage({
id: "neonatal-herpes",
title: "Neonatal herpes simplex virus (HSV) infection",
subtitle: "IV acyclovir 60 mg/kg/day in three doses: 14 days for skin–eye–mouth (SEM) disease, at least 21 days for CNS or disseminated disease, followed by oral acyclovir 300 mg/m² three times daily for 6 months (improved neurodevelopment after CNS disease; NIAID trial — via search summary); suppression can cause neutropenia. Recalled: presents day 5–21; only ~ half have skin vesicles; disseminated disease looks like sepsis with liver failure; CNS disease: seizures, lethargy, fever around day 10–14; Highest risk when mother has primary genital herpes near delivery; Start empirical acyclovir in any unwell newborn with seizures, vesicles, or raised ALT; Repeat CSF HSV PCR at end of CNS treatment;",
age: "Newborns (first 6 weeks)", specs: ["neo","paeds","id"],
keywords: ["neonatal herpes","neonatal HSV","herpes simplex newborn","acyclovir newborn","neonatal vesicles","neonatal encephalitis","disseminated HSV","skin eye mouth disease","SEM disease","maternal genital herpes delivery","HSV PCR CSF newborn"],
related: ["genital-herpes","neonatal-rashes","sepsis-child","torch-screen-interpretation","neonatal-conjunctivitis","neonatal-cholestasis","neonatal-thrombocytopenia","congenital-cmv","hiv-pregnancy","neonatal-transport"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Neonatal herpes usually appears between days 5 and 21 as skin or eye blisters, seizures and lethargy, or a sepsis-like illness with liver failure — and half of babies never have blisters — so any unwell newborn with seizures, vesicles, unexplained high liver enzymes or sepsis not responding to antibiotics should have HSV swabs, blood and CSF PCR and start IV acyclovir immediately, for 14 days (skin, eye, mouth) or at least 21 days (brain or disseminated), followed by 6 months of oral acyclovir.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>Day 5–21.</p></div>
<div><h4>Blisters</h4><p>Only half.</p></div>
<div><h4>Start</h4><p>IV acyclovir now.</p></div>
<div><h4>SEM</h4><p>14 days.</p></div>
<div><h4>CNS/DIS</h4><p>≥ 21 days.</p></div>
<div><h4>Then</h4><p>Oral 6 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, HSV PCR may need to be sent to the national laboratory; do not wait for results — start IV acyclovir in district or regional hospitals and transfer to the national referral NICU if there are seizures or liver failure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence about 1 in 3,000–20,000 births; mortality of untreated disseminated disease &gt; 80% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Usually acquired during birth from maternal genital shedding (often unrecognised); HSV-1 and HSV-2.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Empirical acyclovir criteria in febrile infants vary between centres.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>SEM: vesicles, conjunctivitis/keratitis, mouth ulcers.</li><li>CNS: seizures, lethargy, poor feeding, bulging fontanelle.</li><li>Disseminated: shock, DIC, hepatitis, pneumonitis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacterial sepsis/meningitis, enteroviral infection, metabolic disease, incontinentia pigmenti, staphylococcal pustules.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Swabs (mouth, nasopharynx, conjunctivae, rectum) and vesicle fluid for HSV PCR; blood HSV PCR.</li><li>LP: cells, protein, HSV PCR; ALT; FBC, coagulation.</li><li>EEG/MRI in CNS disease; eye exam.</li></ul>
` },

{ id: "staging", title: "Neonatal HSV tool", html: `
<p>Enter findings: the tool suggests action and duration.</p>
<div class="calc" data-calc="nhsvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV acyclovir 20 mg/kg every 8 h (adjust for kidney function/prematurity), with good hydration.${r(1,2)}</li><li>SEM: 14 days; CNS/disseminated: ≥ 21 days and until CSF HSV PCR is negative.</li><li>Then oral acyclovir 300 mg/m² three times daily for 6 months; neutrophils at 2 and 4 weeks then monthly.</li><li>Eye involvement: topical antiviral + ophthalmology.</li><li>Supportive care: seizures, shock, DIC.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")} IV then oral; ${dr("ampicillin")} + ${dr("gentamicin")} or ${dr("cefotaxime")} until bacterial sepsis excluded.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Baby of mother with active genital lesions at delivery: swabs at 24 h, consider caesarean if primary infection late in pregnancy; empirical acyclovir for primary maternal infection.</li><li>Preterm: longer dosing interval.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 10, seizures, CSF normal early", "Still start acyclovir; repeat LP"],["Day 7, shock, ALT 800, cultures negative", "Disseminated HSV — acyclovir"],["Cold sore in father, baby well", "Hand hygiene, no kissing; review if unwell"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, epilepsy, cerebral palsy, blindness, recurrent skin lesions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurodevelopment, eyes, hearing; recurrences on suppression need review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unwell newborn day 5–21", [F.s("Swabs, blood + CSF PCR, ALT"), F.a, F.d("Seizures, vesicles or high ALT?"), F.b([["Yes", F.e("IV acyclovir now")], ["No", F.e("Sepsis care; acyclovir if no improvement")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for vesicles", "Half never have them", "Treat on suspicion"],["Stopping at 21 days without repeat CSF", "Relapse", "Repeat CSF PCR"],["No suppression course", "Worse development", "6 months oral acyclovir"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does neonatal HSV usually present?", "Day 5–21.")}
${qa("Intern/MO", "IV acyclovir dose?", "60 mg/kg/day in 3 doses.")}
${qa("Specialist", "Benefit of 6-month suppression?", "Better neurodevelopment after CNS disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Oral acyclovir suppression after neonatal herpes, NEJM 2011 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21991950/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Neonatal HSV treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8946680/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Doses, durations, suppression", "<span class='warn'>Search summary</span>", "NEJM, reviews"],["Presentation, risk factors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nhsvcalc"]], "qc")}
` }
]
});
