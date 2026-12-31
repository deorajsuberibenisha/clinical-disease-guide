/* Orf (ecthyma contagiosum) — NEW (batch N-412, 22 Dec 2026). Related: anthrax, animal-bite-wounds, erythema-multiforme, skin-abscess-adult, paronychia, erysipeloid, hand-injuries, corynebacterial-skin-infections, mpox. Sources (search summaries): Cutis 2022 Thompson et al. (MDedge — stages, timing, prognosis, EM rare, transmission, diagnosis); Duke scholars 1554499; AUB scholarworks; PubMed 32965862; Wikipedia (EM one third — flagged unreliable). Lesion appearance, sites, lymphadenitis, occupations, milker's nodule, differential, avoidance of excision, secondary infection, gloves, giant orf treatments recalled, marked. Calculator: orfcalc. */
registerPage({
id: "orf-ecthyma-contagiosum",
title: "Orf (ecthyma contagiosum)",
subtitle: "Cutis 2022 review and others (via search summary): parapoxvirus zoonosis from sheep and goats (young lambs with mouth/nose lesions); transmission by direct contact with infected animals or fomites, human-to-human rare; lesion appears 3–7 days after inoculation and resolves spontaneously in 6–8 weeks, evolving through 6 stages (maculopapular, targetoid, acute weeping, regenerative/dry, papillomatous, regression); excellent prognosis in immunocompetent (epitheliotropic, no viraemia); reinfection possible and milder; immunocompromised may develop persistent/giant lesions; erythema multiforme rare complication (immune clearance) — one source claims one third (less reliable); diagnosis clinical history; biopsy or PCR if unclear. Recalled: usually solitary (1–3) firm nodule on dorsal finger/hand, 1–3 cm, may have umbilicated or crusted centre; lymphangitis and tender lymphadenitis, mild fever; occupational — shepherds, farmers, butchers, veterinarians, Eid/festival sacrifice exposure; similar to milker's nodule (cattle); differential pyogenic granuloma, cutaneous anthrax, keratoacanthoma, bacterial abscess, herpetic whitlow; avoid unnecessary excision/incision; secondary bacterial infection treat with antibiotics; wound care, cover lesion; gloves when handling lambs; giant orf — cidofovir/imiquimod, cryotherapy, excision.",
age: "Any age; farmers, herders, butchers", specs: ["derm","id"],
keywords: ["orf","ecthyma contagiosum","contagious pustular dermatitis","sheep pox hand","goat virus finger","parapoxvirus","milker nodule","farmyard pox","nodule on finger after handling sheep"],
related: ["anthrax","animal-bite-wounds","erythema-multiforme","skin-abscess-adult","paronychia","erysipeloid","hand-injuries","corynebacterial-skin-infections","mpox"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">One or a few firm, red-to-target-like nodules on a finger or hand that appear 3–7 days after handling sheep or goats (especially lambs with sore mouths) are orf, a parapoxvirus infection; it heals by itself in 6–8 weeks, so do not cut it out — keep it clean and covered, treat secondary bacterial infection, watch for erythema multiforme, and refer only large or persistent lesions in immunocompromised people.${r(1,2)}</p>
<div class="glance">
<div><h4>Source</h4><p>Sheep, goats.</p></div>
<div><h4>Onset</h4><p>3–7 days.</p></div>
<div><h4>Site</h4><p>Fingers.</p></div>
<div><h4>Course</h4><p>6–8 weeks.</p></div>
<div><h4>Treat</h4><p>Wound care.</p></div>
<div><h4>Avoid</h4><p>Excision.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, herders and families handling sheep and goats — and people slaughtering animals for festivals — may develop orf; reassure, dress the lesion and give ${dr("cloxacillin")} or ${dr("cefalexin")} only if bacterial infection; consider cutaneous anthrax if a black eschar with marked oedema appears ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Worldwide wherever sheep and goats are kept (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Parapoxvirus enters through skin breaks, replicating in keratinocytes; host immunity clears infection, and the virus encodes immunomodulators that allow reinfection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of erythema multiforme is disputed.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Papule → target nodule → weeping → crust → papillomatous → healing.</li><li>Lymphangitis, tender nodes, low fever.</li><li>Erythema multiforme 1–3 weeks later (uncommon).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cutaneous anthrax", "Painless black eschar, oedema"],["Pyogenic granuloma", "Bleeding, no animal exposure"],["Herpetic whitlow", "Grouped vesicles, painful"],["Bacterial abscess", "Fluctuant, pus"],["Milker's nodule", "Cattle exposure, identical"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; PCR or electron microscopy/biopsy if unclear.</li><li>Swab if secondary infection.</li></ul>
` },

{ id: "staging", title: "Orf tool", html: `
<p>Tick findings: the tool suggests diagnosis and care.</p>
<div class="calc" data-calc="orfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance, cleaning, dry dressing; rest affected hand.${r(1,2)}</li><li>Antibiotics for secondary bacterial infection.</li><li>Giant/persistent (immunocompromised): cryotherapy, imiquimod, cidofovir, excision.</li><li>Gloves when handling animals; treat flock.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antivirals not routinely needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunocompromised/transplant: giant orf — dermatology.</li><li>Children on farms: same course.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Surgeon plans excision", "Avoid — self-limiting"],["Target lesions spread on body", "Erythema multiforme — supportive care"],["Black eschar, swelling", "Think anthrax"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, erythema multiforme, giant lesions, scarring (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if not healed by 8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hand nodule after sheep/goat contact", [F.s("Exam: eschar? pus?"), F.a, F.d("Typical evolving nodule?"), F.b([["Yes", F.e("Orf: wound care, reassure")], ["No", F.e("Anthrax/abscess/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excision", "Scarring, unnecessary", "Take animal history"],["Missing anthrax", "Systemic disease", "Eschar + oedema → treat"],["Routine antibiotics", "Unnecessary", "Only for infection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Animal source?", "Sheep and goats.")}
${qa("Intern/MO", "Natural course?", "Resolves in 6–8 weeks.")}
${qa("Specialist", "Immune complication?", "Erythema multiforme.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Orf virus in humans: case series and clinical review (Cutis, via search summary). <a href="https://www.mdedge.com/cutis/article/256132/infectious-diseases/orf-virus-humans-case-series-and-clinical-review/page/0/1" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-2">Orf review (via search summary). <a href="https://www.pubmed.gov/32965862/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Stages, timing, transmission, prognosis, EM", "<span class='warn'>Search summary</span>", "Cutis review"],["Appearance, differential, treatment of giant orf", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "orfcalc"]], "qc")}
` }
]
});
