/* Dracunculiasis (Guinea worm disease) — NEW (batch N-425, 22 Dec 2026). Related: wash-hygiene, soil-transmitted-helminths-adult, ssti-adult, tetanus-adult, septic-arthritis-adult, wounds, ssti-child, filariasis-lymphoedema, immunisation-schedule, outbreak-notifiable. Sources (search summaries): CDC MMWR 2025 (mm7442a2 — progress toward eradication, January 2024–June 2025); Carter Center 2026 reports (10 cases in 2025, country breakdown, animal infections, provisional status, 200 countries certified, six uncertified); CIDRAP; AP/Yahoo/AOL and Fox/KTVU coverage (Chad animal counts); Euronews. Parasite, copepod host, incubation, prodrome, blister behaviour, extraction technique, complications, wound care, tetanus, temephos, filters, dog containment recalled, marked. Calculator: gwcalc. */
registerPage({
id: "dracunculiasis",
title: "Dracunculiasis (Guinea worm disease)",
subtitle: "CDC/Carter Center reports (via search summary): 2025 — 10 provisional human cases worldwide, the lowest ever (2 South Sudan, 4 Chad, 4 Ethiopia), down from 15 in 2024; Angola, Cameroon, Central African Republic and Mali reported zero human cases for a second consecutive year; animal infections overall rose slightly (increases in Cameroon and Angola); Chad animal counts differ by source (125 vs 147, described as a 47% drop); figures provisional until the annual meeting (usually April); transmission by drinking water containing larvae; about a year later a worm up to ~1 m exits through a painful blister, usually legs and feet; no treatment or vaccine — pain medication only; eradication relies on behavioural and educational measures, trained volunteers and water filters; case containment and preventing contamination by infected dogs are central; WHO has certified 200 countries free, six uncertified (Angola, Chad, Ethiopia, Mali, South Sudan, Sudan). Recalled: caused by Dracunculus medinensis; intermediate host copepods (water fleas); incubation 10–14 months; prodrome — fever, itching, urticaria, nausea before blister; blister burns intensely and bursts on contact with water, releasing larvae; worm extracted a few centimetres a day wound around a stick/gauze over days to weeks; complications — secondary bacterial infection, cellulitis, abscess, septic arthritis, tetanus, contractures, permanent disability; management — clean wound, topical antibiotic, tetanus prophylaxis, analgesia, gentle traction, do not pull hard (breaking the worm causes severe inflammation); prevention — filter drinking water (cloth/pipe filter), treat water sources with temephos, keep people and dogs with emerging worms out of water, health education.",
age: "Any age (remaining foci in Africa)", specs: ["id","ph","derm"],
keywords: ["dracunculiasis","guinea worm","dracunculus medinensis","worm coming out of leg","blister with worm","water flea infection","guinea worm eradication","filtered drinking water worm"],
related: ["wash-hygiene","soil-transmitted-helminths-adult","ssti-adult","tetanus-adult","septic-arthritis-adult","wounds","ssti-child","filariasis-lymphoedema","immunisation-schedule","outbreak-notifiable"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Guinea worm disease is now almost eradicated — only 10 human cases were reported worldwide in 2025 (Chad, Ethiopia, South Sudan) — but a traveller or migrant from those areas with a burning blister on the leg that bursts in water, releasing a long white worm, still needs recognition: there is no drug cure, so clean the wound, give tetanus cover and analgesia, extract the worm a few centimetres a day without breaking it, keep the person out of water sources, and report the case immediately.${r(1,2)}</p>
<div class="glance">
<div><h4>2025</h4><p>10 cases.</p></div>
<div><h4>Where</h4><p>Chad, Ethiopia, S Sudan.</p></div>
<div><h4>Sign</h4><p>Leg blister.</p></div>
<div><h4>Cure</h4><p>No drug.</p></div>
<div><h4>Do</h4><p>Slow extraction.</p></div>
<div><h4>Report</h4><p>Immediately.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Guinea worm has never been endemic in Bhutan; consider it only in someone who lived in or travelled from Chad, Ethiopia, South Sudan, Mali, Angola or Sudan. Any suspected case must be reported to the Ministry of Health at once and managed with wound care, ${dr("td_vaccine")} tetanus cover and analgesia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>On the brink of eradication; only the second disease after smallpox (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Larvae swallowed in copepods penetrate the gut, mature over 10–14 months; the gravid female migrates to the skin, forms a blister and releases larvae when the limb enters water.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Animal (dog) infection counts by country; figures provisional.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Prodrome: fever, itching, urticaria, nausea.</li><li>Burning blister (usually lower leg/foot), then ulcer with emerging worm.</li><li>Secondary infection, joint involvement, contractures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cellulitis/abscess", "No worm, systemic illness"],["Cutaneous larva migrans", "Serpiginous track, no blister"],["Myiasis", "Larva in wound, different morphology"],["Tropical ulcer", "No emerging worm"],["Filarial abscess", "Microfilariae, lymphatic signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical — identify the worm.</li><li>Wound swab if infected; X-ray if calcified worm/joint involved.</li></ul>
` },

{ id: "staging", title: "Guinea worm tool", html: `
<p>Enter days since the blister appeared: the tool gives care steps.</p>
<div class="calc" data-calc="gwcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Clean and dress wound; topical ${dr("mupirocin")} if infected.${r(1,2)}</li><li>Tetanus prophylaxis; ${dr("paracetamol")}/${dr("ibuprofen")} for pain.</li><li>Extract a few centimetres daily, winding on gauze — never pull to breaking.</li><li>Keep the wound away from water; notify public health.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No anthelmintic cures it; antibiotics for secondary infection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: pain control, schooling support.</li><li>Dog owners (endemic areas): contain infected animals.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Worm breaks during extraction", "Antibiotics, anti-inflammatory, wound care"],["Septic arthritis", "IV antibiotics, drainage"],["Multiple worms", "Sequential extraction, analgesia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary sepsis, tetanus, contractures, permanent disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily dressings until the worm is out and the ulcer heals.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blister with emerging worm", [F.s("Travel history, wound care, notify"), F.a, F.d("Worm visible?"), F.b([["Yes", F.e("Slow daily extraction; tetanus cover")], ["No", F.e("Consider other causes; keep reviewing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Submerging the limb in water", "Releases larvae, spreads disease", "Keep out of water sources"],["Forceful traction", "Worm breaks, severe inflammation", "Gentle daily winding"],["Not notifying", "Missed eradication case", "Report immediately"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is it caught?", "Drinking water containing infected copepods.")}
${qa("Intern/MO", "Is there a drug cure?", "No — extraction and wound care.")}
${qa("Specialist", "Obstacle to eradication?", "Infections in dogs and other animals.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Progress toward eradication of dracunculiasis, 2024–2025 (via search summary). <a href="https://www.cdc.gov/mmwr/volumes/74/wr/mm7442a2.htm" target="_blank" rel="noopener">MMWR</a></li>
<li id="ref-2">Carter Center. Guinea worm cases at all-time low (via search summary). <a href="https://www.cartercenter.org/?p=25301" target="_blank" rel="noopener">Carter Center</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2025 case counts, countries, eradication status", "<span class='warn'>Search summary</span>", "CDC/Carter Center"],["Life cycle, extraction, complications, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gwcalc"]], "qc")}
` }
]
});
