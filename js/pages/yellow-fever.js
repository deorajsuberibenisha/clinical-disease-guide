/* Yellow fever — NEW (batch N-151, 22 Dec 2026, session fac334e4). Sources (search summaries): India IHPOE yellow fever page (live attenuated 17D; single 0.5 mL SC dose; immunity from 10 days, lifelong; certificate required for travel to and from endemic countries; contraindications — egg/chicken/gelatin allergy, previous severe reaction, immune deficiency from medication or disease, symptomatic HIV); CDC ICVP page (vaccine valid for life even if card has an expiry date; medical exemption section and stamp); NHS Fit for Travel (lifelong after one dose; booster only if first dose given in pregnancy, < 2 years, immunosuppressed, HIV, before bone-marrow transplant); Hong Kong Travel Health (WHO: travellers ≥ 9 months; since 11 July 2016 boosters cannot be required for entry); TravelHealthPro (not for infants < 6 months; minimum age 9 months, 6–8 months case by case); Singapore ICA (certificate valid 10 days after vaccination; quarantine of unvaccinated arrivals); Wikivoyage and World Travel Guide (Bhutan requires certificate from travellers arriving from endemic zones — secondary sources). Bhutan STG: no section. Marked: Bhutan entry rule (secondary sources), clinical illness details (expert). */
registerPage({
id: "yellow-fever",
title: "Yellow Fever — Vaccine Certificates and Travellers",
subtitle: "Yellow fever does not occur in Bhutan, but Bhutan, like its neighbours, requires a valid certificate from travellers arriving from countries with yellow fever. One dose of the live vaccine protects for life; know who must not receive it.",
age: "Travellers of all ages", specs: ["id","ph"],
keywords: ["yellow fever","yellow fever vaccine","yellow fever certificate","ICVP","travellers Africa South America","17D vaccine","live vaccine contraindications","haemorrhagic fever travel","jaundice fever traveller"],
related: ["travel-medicine","fever-returned-traveller","ebola-vhf","immunisation-schedule","hepatitis-adult","malaria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">One dose of the live <b>17D vaccine (0.5 mL subcutaneously)</b> gives lifelong immunity starting <b>10 days</b> after vaccination; the certificate (ICVP) is valid for life.${r(1,2)} Bhutan requires a valid certificate from travellers arriving from yellow-fever-endemic areas (secondary sources).${r(3)} Do not give it to infants under 6 months, people with severe egg allergy or significant immunosuppression.${r(1,4)}</p>
<div class="glance">
<div><h4>Dose</h4><p>One, for life.</p></div>
<div><h4>Valid</h4><p>From day 10.</p></div>
<div><h4>Age</h4><p>From 9 months.</p></div>
<div><h4>Avoid</h4><p>&lt; 6 months, immunosuppressed, egg anaphylaxis.</p></div>
<div><h4>Pregnancy</h4><p>Only if travel unavoidable.</p></div>
<div><h4>Ill traveller</h4><p>Fever + jaundice + bleeding → isolate, refer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Bhutanese workers, students and pilgrims travelling to Africa or South America need the vaccine and certificate from an authorised centre before travel ${LB.loc()}. Arrivals from endemic areas without a valid certificate are handled by port health under the International Health Regulations ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>A mosquito-borne (Aedes) flavivirus infection of tropical Africa and South America; most infections are mild, but a minority develop a toxic phase with jaundice, bleeding and kidney failure ${LB.exp()}.</p>
` },

{ id: "patho", title: "Why certificates matter", html: `
<p>Aedes mosquitoes exist in South Asia; an infected traveller could start local transmission, so countries with the vector require proof of vaccination (International Health Regulations 2005).${r(5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Boosters", "Not required for entry since 2016 (WHO); NHS: booster if first dose in pregnancy, < 2 years, HIV or immunosuppressed", "Single dose; booster only for those groups when at ongoing risk"],["Infants 6–8 months", "Case by case (TravelHealthPro)", "Specialist advice"]])}
` },

{ id: "presentation", title: "Clinical features in a returning traveller", html: `
<ul><li>Fever, headache, back pain, vomiting 3–6 days after exposure ${LB.exp()}.</li><li>Toxic phase: jaundice, bleeding, shock, kidney failure ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Malaria", "Test first in any febrile traveller from Africa"],["Viral hepatitis", "Serology"],["Leptospirosis", "Water exposure"],["Dengue", "Rash, low platelets"],["Ebola/other VHF", "Exposure history — isolate (see ebola-vhf)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Malaria test, CBC, liver and kidney tests; PCR/serology through the national reference laboratory; notify ${LB.exp()}.</p>
` },

{ id: "staging", title: "Yellow fever vaccine tool", html: `
<p>Enter age and tick conditions: the tool advises vaccination, exemption or specialist referral.</p>
<div class="calc" data-calc="yfvax"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Vaccine: one 0.5 mL subcutaneous dose at least 10 days before travel.${r(1)}</li><li>Issue ICVP from an authorised centre; record exemptions with the official stamp.${r(2)}</li><li>Mosquito-bite avoidance always.${r(5)}</li><li>Suspected disease: supportive care, isolate from mosquitoes, refer, notify ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No antiviral. Avoid aspirin and NSAIDs in suspected disease (bleeding) ${LB.exp()}. ${dr("paracetamol")} for fever.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Advice"], [["Infants < 6 months", "Contraindicated"],["Age ≥ 60, first dose", "Higher risk of serious reactions — weigh risk " + LB.exp()],["Pregnancy, breastfeeding", "Only if travel unavoidable " + LB.exp()],["HIV", "Not if symptomatic/low CD4; booster if vaccinated with HIV"],["Immunosuppressive drugs, thymus disease", "Contraindicated — exemption letter"]])}
<p>${r(1,4)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Monk travelling to Kenya next month", "Vaccinate now (valid in 10 days)"],["Traveller on methotrexate", "Exemption certificate; strict bite avoidance"],["Lost certificate, vaccinated in 2010", "Still immune; obtain duplicate record"]])}
` },

{ id: "complications", title: "Vaccine reactions", html: `
<p>Mild fever and aches common; rare serious neurological or multi-organ reactions, more often in older first-time recipients ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>None after a single dose for most people.${r(4)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Travel to yellow fever area", [F.s("Contraindication?"), F.a, F.b([["No", F.e("Vaccinate ≥ 10 days before; ICVP")], ["Yes", F.e("Exemption letter + bite avoidance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Vaccinating the day before travel", "Certificate not yet valid", "≥ 10 days before"],["Giving boosters every 10 years", "Unnecessary", "Single dose is lifelong"],["Vaccinating an immunosuppressed person", "Vaccine disease", "Screen contraindications"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vaccine type?", "Live attenuated 17D.")}
${qa("Intern/MO", "When is the certificate valid?", "From 10 days after vaccination, for life.")}
${qa("Specialist", "Who may need a booster?", "Those first vaccinated in pregnancy, under 2, with HIV or immunosuppression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health and Family Welfare India, IHPOE: Yellow fever vaccination — summary.</li>
<li id="ref-2">CDC: International Certificate of Vaccination or Prophylaxis — summary.</li>
<li id="ref-3">Wikivoyage: Yellow fever (country requirements); World Travel Guide: Bhutan — secondary summaries.</li>
<li id="ref-4">NHS Fit for Travel; TravelHealthPro yellow fever factsheet; Hong Kong Travel Health Service — summaries.</li>
<li id="ref-5">International Health Regulations (2005) via TravelHealthPro — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Vaccine facts", "<span class='warn'>Search summaries</span>", "IHPOE, CDC, NHS"],["Bhutan entry rule", "<span class='warn'>Secondary sources</span>", "Verify with port health"],["Clinical disease", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "yfvax"]], "qc")}
` }
]
});
