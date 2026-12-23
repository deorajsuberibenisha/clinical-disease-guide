/* MRSA (meticillin-resistant Staphylococcus aureus): infection and decolonisation — NEW (batch N-267, 22 Dec 2026). Related: staphylococcus-aureus-bacteraemia, ssti-adult, ssti-child, isolation-precautions, hospital-acquired-pneumonia, central-line-infection, surgical-site-infection, endocarditis-adult, amr-stewardship, pyomyositis. Sources (search summaries): IDSA MRSA guideline (Liu, Clin Infect Dis 2011;52:e18; AAFP summary): I&amp;D primary treatment (A-II); antibiotics for severe/extensive disease, rapid progression with cellulitis, systemic illness, immunosuppression, extremes of age, difficult sites, failure of I&amp;D; oral options clindamycin, TMP-SMX, doxycycline/minocycline, linezolid; decolonisation with nasal mupirocin bd 5–10 days ± chlorhexidine; no routine surveillance cultures after decolonisation; IDSA SSTI guideline 2014; 2018 RCT (786 patients) — TMP-SMX or clindamycin after drainage improved cure. Vancomycin AUC (ASHP/IDSA 2020), daptomycin, bacteraemia management and PVL guidance recalled, marked. Calculator: mrsacalc. */
registerPage({
id: "mrsa-infection",
title: "MRSA (meticillin-resistant Staphylococcus aureus): infection and decolonisation",
subtitle: "S. aureus resistant to all beta-lactams (except ceftaroline and ceftobiprole) through the mecA gene (PBP2a). Healthcare-associated MRSA (HA-MRSA) causes line infections, surgical site infections, pneumonia and bacteraemia. Community-associated MRSA (CA-MRSA, often PVL-positive) causes recurrent boils and abscesses, necrotising pneumonia, and spreads in households, sports teams, prisons and the military. Skin and soft tissue (IDSA 2011/2014): Abscess or boil: incision and drainage is the main treatment. Add an antibiotic if the abscess is large (over 2 cm in some guidance) or multiple, with extensive cellulitis, systemic features, immunosuppression, extremes of age, a difficult site (face, hands, genitals), or failure of drainage. Trials show TMP-SMX or clindamycin after drainage improves cure; Oral options: co-trimoxazole (TMP-SMX), doxycycline, clindamycin (check local resistance, inducible resistance), linezolid; Purulent cellulitis: cover MRSA; non-purulent cellulitis: streptococci are usual (beta-lactam); Serious infection: vancomycin IV (AUC-guided dosing 400–600 mg·h/L preferred over trough-only; trough 15–20 mg/L in older practice), daptomycin (bacteraemia or endocarditis; NOT pneumonia, because surfactant inactivates it), linezolid (pneumonia, SSTI; watch myelosuppression and serotonin syndrome), teicoplanin, ceftaroline. MRSA bacteraemia: always significant. Remove the line or source, repeat blood cultures at 48–72 hours, echocardiography (TTE, then TOE if high risk), and treat for at least 14 days (uncomplicated) or 4–6 weeks (complicated). Get ID consultation (improves survival). Decolonisation (to prevent recurrence or before surgery): nasal mupirocin 2% twice daily for 5 days plus chlorhexidine 4% body wash daily for 5 days (± hair wash), clean towels and bedding, and treat household contacts in recurrent CA-MRSA. Avoid repeated mupirocin courses (resistance). Pre-operative screening and decolonisation for high-risk surgery (cardiac, orthopaedic implants). Prevention: hand hygiene, contact precautions, line care bundles, and antimicrobial stewardship. PVL-S. aureus: recurrent boils in contacts, or necrotising pneumonia after influenza. Toxin-suppressing antibiotics (clindamycin or linezolid) for severe disease.",
age: "All ages", specs: ["id","derm","surg"],
keywords: ["MRSA","meticillin resistant Staphylococcus aureus","CA-MRSA boils abscess","incision and drainage abscess antibiotic","co-trimoxazole doxycycline MRSA","vancomycin AUC dosing","daptomycin not for pneumonia","linezolid MRSA","MRSA bacteraemia management","MRSA decolonisation mupirocin chlorhexidine","PVL Staphylococcus aureus","preoperative MRSA screening"],
related: ["staphylococcus-aureus-bacteraemia","ssti-adult","ssti-child","hospital-acquired-pneumonia","central-line-infection","surgical-site-infection","endocarditis-adult","amr-stewardship","pyomyositis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MRSA abscess: incision and drainage first, add co-trimoxazole/doxycycline/clindamycin for large, multiple, spreading or high-risk cases; serious infection: vancomycin (AUC-guided), daptomycin (not pneumonia) or linezolid; MRSA bacteraemia always needs source control, repeat cultures, echo, ≥ 14 days and ID input; decolonise with mupirocin + chlorhexidine for 5 days for recurrence or before surgery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Abscess</h4><p>Drain.</p></div>
<div><h4>Oral</h4><p>TMP-SMX, doxy.</p></div>
<div><h4>IV</h4><p>Vancomycin.</p></div>
<div><h4>Pneumonia</h4><p>Not daptomycin.</p></div>
<div><h4>Bacteraemia</h4><p>Echo, ≥ 14 d.</p></div>
<div><h4>Decolonise</h4><p>5 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRSA rates are rising in Bhutanese hospitals (JDWNRH microbiology reports); vancomycin and linezolid are reserve (Reserve/Watch) antibiotics — use culture results, drain abscesses, and enforce hand hygiene and contact precautions ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common resistant pathogen in hospital and community ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>mecA → PBP2a with low beta-lactam affinity; PVL toxin causes leukocyte destruction and necrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotics after small abscess drainage; vancomycin AUC vs trough.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Boils, abscesses, wound/line infection, pneumonia, bacteraemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>MSSA, streptococcal cellulitis, hidradenitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pus culture, blood cultures, echo, imaging for deep foci; nasal screen.</li></ul>
` },

{ id: "staging", title: "MRSA treatment tool", html: `
<p>Enter infection type and features: the tool suggests treatment.</p>
<div class="calc" data-calc="mrsacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Source control, appropriate antibiotic, infection control.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cotrimoxazole")}; ${dr("doxycycline")}; clindamycin; ${dr("linezolid")}; ${dr("vancomycin")}; daptomycin; ${dr("rifampicin")} (adjunct, prosthetic material only); ${dr("mupirocin")}; chlorhexidine wash.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children &lt; 8 and pregnancy: avoid doxycycline; co-trimoxazole caution near term.</li><li>Renal impairment: vancomycin level-guided dosing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent boils in family", "PVL test, household decolonisation"],["MRSA bacteraemia from cannula", "Remove line, repeat cultures, echo, 14 days IV"],["MRSA pneumonia", "Vancomycin or linezolid (not daptomycin)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endocarditis, osteomyelitis, necrotising pneumonia, sepsis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recurrence; screen before future surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected MRSA infection", [F.s("Abscess?"), F.a, F.d("Severe/systemic or high-risk?"), F.b([["Yes", F.e("I&D + IV vancomycin/linezolid; cultures")], ["No", F.e("I&D ± oral TMP-SMX/doxycycline")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics without drainage", "Failure", "Drain"],["Daptomycin for pneumonia", "Inactivated", "Vancomycin/linezolid"],["Short course for bacteraemia", "Relapse, endocarditis", "≥ 14 days, echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Resistance gene?", "mecA (PBP2a).")}
${qa("Intern/MO", "Main abscess treatment?", "Incision and drainage.")}
${qa("Specialist", "Why not daptomycin in pneumonia?", "Surfactant inactivates it.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Liu C, et al. IDSA MRSA guideline (2011) (via search summary). <a href="https://academic.oup.com/cid/article/52/3/e18/306145" target="_blank" rel="noopener">CID</a></li>
<li id="ref-2">Stevens DL, et al. IDSA SSTI guideline (2014) (via search summary). <a href="https://academic.oup.com/cid/article/59/2/e10/2895845" target="_blank" rel="noopener">CID</a></li>
<li id="ref-3">AAFP summary of IDSA MRSA guidelines (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2011/0815/p455.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SSTI management, oral options, decolonisation", "<span class='warn'>Search summary</span>", "IDSA 2011/2014"],["Vancomycin AUC, bacteraemia, PVL", "<span class='warn'>Recalled</span>", "Check local guidance"],["Calculator", "<span class='pass'>Tested</span>", "mrsacalc"]], "qc")}
` }
]
});
