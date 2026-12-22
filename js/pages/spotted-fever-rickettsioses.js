/* Spotted fever group rickettsioses (Indian tick typhus) — NEW (batch N-141, 22 Dec 2026). Related: scrub-adult, scrub-child, afi-adult, fever-approach, dengue-adult, leptospirosis, meningitis-adult, rash-approach. Sources (search summaries): DHR-ICMR Guidelines for diagnosis and management of rickettsial diseases in India, 2015 (doxycycline drug of choice; Weil-Felix ≥ 1:80 OX2/OX19/OXK for probable case; IgM ELISA, IFA gold standard, PCR eschar/blood; empirical treatment without waiting; do not stop for negative test); Weil-Felix sensitivity ~33–49%; South Indian series (palm/sole petechial rash without eschar suggests spotted fever; doxycycline response). Marked: Bhutan epidemiology (local), doses (expert). Calculator: sfgplan. */
registerPage({
id: "spotted-fever-rickettsioses",
title: "Spotted fever group rickettsioses (Indian tick typhus)",
subtitle: "Tick-borne fever with headache and a rash that often involves palms and soles, usually without an eschar. Treat with doxycycline on clinical suspicion — do not wait for tests, and do not stop because a test is negative.",
age: "Adults and children", specs: ["id","medicine","paeds"],
keywords: ["spotted fever","Indian tick typhus","rickettsia conorii","tick typhus","rickettsiosis","Weil-Felix","tick fever rash"],
related:["scrub-adult","scrub-child","afi-adult","fever-approach","dengue-adult","leptospirosis","meningitis-adult","rash-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Doxycycline is the drug of choice for all ages; start empirically and do not stop on a negative test.${r(1)} Palm/sole rash without eschar points to spotted fever rather than scrub typhus.${r(2)}</p>
<div class="glance">
<div><h4>Tick</h4><p>Bite/exposure.</p></div>
<div><h4>Rash</h4><p>Palms, soles.</p></div>
<div><h4>Eschar</h4><p>Often absent.</p></div>
<div><h4>Doxycycline</h4><p>All ages.</p></div>
<div><h4>Weil-Felix</h4><p>Poor test.</p></div>
<div><h4>IgM/PCR</h4><p>Better.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rickettsial infections, mainly scrub typhus, are common causes of acute febrile illness in Bhutan; spotted fever group infection has been reported serologically ${LB.loc()}. Doxycycline is on the NEML and available at all levels ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Disease", "Organism", "Vector"], [["Indian tick typhus", "R. conorii", "Dog tick"],["Scrub typhus (separate genus)", "Orientia tsutsugamushi", "Mite (chigger)"],["Murine typhus", "R. typhi", "Flea"],["Rocky Mountain spotted fever (Americas)", "R. rickettsii", "Tick"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Rickettsiae infect vascular endothelium → vasculitis, rash, capillary leak, organ dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Weil-Felix is cheap but insensitive and nonspecific; IgM ELISA, IFA or PCR are preferred where available.${r(1,2)} Azithromycin is an alternative in pregnancy ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Fever, severe headache, myalgia 3–14 days after tick exposure.</li><li>Maculopapular → petechial rash from day 3–5, spreading to palms and soles.</li><li>Severe: purpura fulminans, gangrene, meningoencephalitis, ARDS, AKI.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Eschar, lymphadenopathy", "Scrub typhus"],["Low platelets, haemoconcentration, monsoon", "Dengue"],["Calf pain, conjunctival suffusion, jaundice", "Leptospirosis"],["Rash + meningism, shock", "Meningococcaemia"],["Rash after new drug", "Drug eruption"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (low platelets), LFT (raised transaminases), creatinine, sodium.</li><li>Rickettsial IgM ELISA/IFA, PCR; Weil-Felix if nothing else (≥ 1:80).${r(1)}</li><li>Malaria, dengue, scrub typhus, blood cultures for the differential.</li></ul>
` },

{ id: "staging", title: "Treatment tool", html: `
<p>Enter age and weight: the tool gives the doxycycline dose and alerts (ICMR 2015; doses expert).</p>
<div class="calc" data-calc="sfgplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Doxycycline as soon as suspected; continue at least 3 days after fever settles (usually 5–7 days) ${LB.exp()}.</li><li>Severe: IV doxycycline where available, supportive ICU care.</li><li>Fever should settle in 24–48 h; if not, reconsider diagnosis.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("doxycycline")} 100 mg twice daily (child 2.2 mg/kg twice daily, max 100 mg) — safe for short courses in children ${LB.exp()}; ${dr("azithromycin")} in pregnancy ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: doxycycline is recommended despite age — short courses do not stain teeth meaningfully ${LB.exp()}.</li><li>Pregnancy: azithromycin; doxycycline if life-threatening ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child, fever 5 days, rash on palms, dog with ticks", "Doxycycline now"],["Weil-Felix negative on day 3, fever persists", "Do not stop doxycycline"],["Fever, rash, shock, gangrene of toes", "ICU, IV doxycycline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gangrene, encephalitis, myocarditis, ARDS, AKI, death if untreated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 48 h; complete course; tick avoidance advice.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + rash ± tick exposure", [F.s("Exclude dengue, malaria, meningococcus"), F.a, F.e("Doxycycline empirically"), F.a, F.d("Afebrile in 48 h?"), F.b([["Yes", F.e("Complete 5–7 days")], ["No", F.e("Reassess diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for tests", "Deaths", "Treat empirically"],["Avoiding doxycycline in children", "Undertreatment", "Use it"],["Trusting negative Weil-Felix", "Missed cases", "Clinical diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Drug of choice?", "Doxycycline.")}
${qa("Intern/MO", "Rash pattern?", "Petechial, palms and soles, often no eschar.")}
${qa("Specialist", "Best confirmatory test?", "IFA (gold standard), IgM ELISA, PCR.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DHR-ICMR. Guidelines for diagnosis and management of rickettsial diseases in India, 2015 (via search summary). <a href="https://icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/DHR-ICMR%20Guidelines%20on%20Ricketesial%20Diseases.pdf" target="_blank" rel="noopener">icmr.gov.in</a></li>
<li id="ref-2">Rickettsial infections in South India — case series and reviews (PMC4510721, PMC7055166) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4510721/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICMR 2015", "<span class='warn'>Search summary</span>", "Diagnosis, doxycycline"],["Doses, Bhutan data", "<span class='warn'>Expert/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sfgplan"]], "qc")}
` }
]
});
