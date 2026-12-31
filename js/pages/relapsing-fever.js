/* Relapsing fever (louse-borne and tick-borne borreliosis) — NEW (batch N-412, 22 Dec 2026). Related: pediculosis, lyme-disease, malaria-adult, fever-returned-traveller, fever-approach, spotted-fever-rickettsioses, tick-borne-encephalitis, sepsis-adult, leptospirosis, scrub-adult. Sources (search summaries): CDC Clinical guidance for LBRF (single-dose and combined regimens, monitor ≥ 4 h for JHR); MSD/Merck Manual Relapsing fever (relapse counts, microscopy, TBRF/LBRF regimens, paracetamol pre-treatment, 10% mortality); StatPearls NBK441913 (species, ticks, epidemics); PMC5239707, PMC8887751 (JHR rates 19.3% vs 55.8%); Cutler 2015 reviews (UEL repository). Incubation, fever pattern, signs, labs, Giemsa smear, pregnancy, delousing, myocarditis, geography recalled, marked. Calculator: rfcalc. */
registerPage({
id: "relapsing-fever",
title: "Relapsing fever (louse-borne and tick-borne borreliosis)",
subtitle: "CDC, MSD Manual, StatPearls (via search summary): louse-borne relapsing fever (LBRF) caused solely by Borrelia recurrentis (humans only reservoir), epidemics in war zones and refugee camps, untreated mortality up to ~10%, usually a single relapse; tick-borne relapsing fever (TBRF) — ≥ 8 Borrelia species via soft Ornithodoros ticks (occasionally Ixodes), up to ~10 relapses; diagnosis by darkfield/brightfield microscopy; TBRF — doxycycline 100 mg 12-hourly (or tetracycline/erythromycin 500 mg 6-hourly) for 10 days; LBRF — single dose tetracycline/erythromycin/azithromycin 500 mg, doxycycline 200 mg or procaine penicillin 400,000–800,000 units IM; longer combined courses reduce recurrence and Jarisch–Herxheimer reactions (JHR); JHR rates ~19% TBRF vs ~56% LBRF; monitor ≥ 4 hours after first antibiotic dose (rigors, hypotension, high fever); paracetamol before/after first dose may lessen severity. Recalled: incubation ~7 days (2–18); febrile episodes 3–7 days separated by afebrile ~7 days, ending in a \"crisis\"; headache, myalgia, arthralgia, hepatosplenomegaly, jaundice, petechiae, epistaxis, meningism, cranial nerve palsy (TBRF neuro more common, B. miyamotoi meningoencephalitis in immunocompromised); thrombocytopenia, raised bilirubin, DIC; spirochaetes on thick/thin Giemsa smear during fever (same smear as malaria) — repeat smears; pregnancy — fetal loss, neonatal infection; erythromycin/penicillin in pregnancy and children < 8 years; delousing (clothing, permethrin) to control outbreaks; myocarditis cause of death; Horn of Africa (Ethiopia, Sudan), East African soft-tick areas, Central Asia, Himalayan region reported.",
age: "Any age; refugees, homeless, travellers, cave/cabin sleepers", specs: ["id","medicine","emerg"],
keywords: ["relapsing fever","borrelia recurrentis","louse borne relapsing fever","tick borne relapsing fever","recurrent fever spirochaete","spirochaetes on blood film","jarisch herxheimer reaction","soft tick fever","borrelia miyamotoi"],
related: ["pediculosis","lyme-disease","malaria-adult","fever-returned-traveller","fever-approach","spotted-fever-rickettsioses","tick-borne-encephalitis","sepsis-adult","leptospirosis","scrub-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent bouts of high fever lasting several days, separated by about a week of wellness, with headache, aches, jaundice, bleeding or an enlarged spleen — in someone with body lice (crowding, refugee camps) or exposure to soft ticks in huts or caves — suggests relapsing fever; spirochaetes are seen on a blood film taken during fever; treat with doxycycline (single dose for louse-borne, 7–10 days for tick-borne) and watch closely for at least 4 hours for a Jarisch–Herxheimer reaction.${r(1,2)}</p>
<div class="glance">
<div><h4>Fever</h4><p>Recurs weekly.</p></div>
<div><h4>Vector</h4><p>Lice, soft ticks.</p></div>
<div><h4>Film</h4><p>Spirochaetes.</p></div>
<div><h4>Treat</h4><p>Doxycycline.</p></div>
<div><h4>Watch</h4><p>JHR ≥ 4 h.</p></div>
<div><h4>Control</h4><p>Delousing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask the laboratory to look for spirochaetes on the malaria smear when fever relapses and malaria tests are negative; treat with ${dr("doxycycline")} (or ${dr("erythromycin")}/${dr("benzylpenicillin")} in pregnancy and young children), with IV fluids ready for a Jarisch–Herxheimer reaction; report clusters to public health and treat lice with ${dr("permethrin")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Neglected in many regions; outbreaks follow conflict and displacement (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Borrelia undergo antigenic variation; each relapse reflects a new serotype escaping antibody, with febrile spirochaetaemia, endothelial damage, thrombocytopenia and organ involvement.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Single-dose vs longer combined regimens for LBRF; JHR rates vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abrupt high fever, rigors, headache, myalgia, 3–7 days; afebrile gap ~7 days.</li><li>Hepatosplenomegaly, jaundice, petechiae, epistaxis.</li><li>Meningism, facial palsy, iritis (TBRF).</li><li>Shock, myocarditis, DIC in severe LBRF.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Malaria", "Plasmodia on film, RDT positive"],["Typhoid", "Stepwise fever, blood culture"],["Leptospirosis", "Water exposure, conjunctival suffusion"],["Scrub typhus", "Eschar"],["Dengue", "No relapses, NS1"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Thick and thin Giemsa blood film during fever (repeat if negative).</li><li>FBC (low platelets), LFTs, clotting, creatinine.</li><li>PCR where available; CSF if neurological signs.</li></ul>
` },

{ id: "staging", title: "Relapsing fever tool", html: `
<p>Enter weight and findings: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="rfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>LBRF: single-dose ${dr("doxycycline")} 200 mg (or ${dr("tetracycline")}/${dr("erythromycin")}/${dr("azithromycin")} 500 mg, or procaine penicillin).${r(1,2)}</li><li>TBRF: doxycycline 100 mg 12-hourly for 10 days; ${dr("ceftriaxone")} for CNS involvement.</li><li>Monitor ≥ 4 hours for JHR: IV fluids, ${dr("paracetamol")}, inotropes if needed.</li><li>Delousing; treat contacts' clothing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Doxycycline avoided in pregnancy; use erythromycin or penicillin; short courses acceptable in children per guidance.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: fetal loss risk — treat promptly.</li><li>Refugee camps: mass delousing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypotension 1–2 h after first dose", "JHR: fluids, supportive care"],["Fever recurs, malaria negative", "Repeat film for spirochaetes"],["Outbreak in a camp", "Delousing, case finding, public health"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>JHR, myocarditis, haemorrhage, DIC, neurological sequelae, fetal loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review for relapse within 2–4 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent fever with lice/tick exposure", [F.s("Blood film during fever"), F.a, F.d("Spirochaetes seen?"), F.b([["Yes", F.e("Doxycycline; monitor for JHR")], ["No", F.e("Repeat film; other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Film read only for malaria", "Missed spirochaetes", "Ask lab to look"],["Leaving patient after dose", "Unmonitored JHR", "Observe ≥ 4 h"],["Ignoring lice", "Outbreak continues", "Delousing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector of louse-borne disease?", "Body louse.")}
${qa("Intern/MO", "Reaction after first dose?", "Jarisch–Herxheimer reaction.")}
${qa("Specialist", "LBRF treatment?", "Single-dose doxycycline/tetracycline/erythromycin or penicillin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical guidance for louse-borne relapsing fever (via search summary). <a href="https://cdc.gov/relapsing-fever/hcp/louse-borne-relapsing-fever/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MSD Manual. Relapsing fever (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/spirochetes/relapsing-fever" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Species, relapses, regimens, JHR rates, monitoring", "<span class='warn'>Search summary</span>", "CDC/MSD"],["Fever pattern, signs, smear, pregnancy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rfcalc"]], "qc")}
` }
]
});
