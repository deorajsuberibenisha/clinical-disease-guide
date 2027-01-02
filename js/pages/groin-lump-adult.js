/* Groin lump in adults: approach — NEW (batch N-242, 22 Dec 2026). Related: hernia-adult, inguinal-hernia-child, lymphnode-adult, lumps-lipoma-cyst, hydrocele-varicocele, undescended-testis-child, varicose-veins-adult, filariasis-lymphoedema, sti-adult, scrotal-swelling-approach. Sources: epiphora search did not return groin lump guidance — content recalled from HerniaSurge 2018 international guidelines for groin hernia management (mesh repair, watchful waiting for minimally symptomatic men, urgent femoral hernia repair) and standard surgical texts, marked. Calculator: groincalc. */
registerPage({
id: "groin-lump-adult",
title: "Groin lump in adults: approach",
subtitle: "Groin lumps are common. Inguinal hernia: the commonest. Above and medial to the pubic tubercle, cough impulse, reducible, may extend into the scrotum. Mostly men; Femoral hernia: below and lateral to the pubic tubercle, often irreducible, high strangulation risk. More common in older women. Repair urgently; Lymphadenopathy: infection of the leg, perineum or genitals, STIs (LGV, chancroid, syphilis, herpes), filariasis, TB, lymphoma, or metastases from skin (melanoma), anal, vulval or penile cancer. Examine the drainage area; Saphena varix: soft, compressible, disappears lying down, cough thrill, varicose veins; Femoral artery aneurysm or pseudoaneurysm: pulsatile, expansile; after catheterisation or in injecting drug use; Lipoma, sebaceous cyst; Psoas abscess (TB spine, fever, hip flexion); Undescended or ectopic testis (check the scrotum), hydrocele of the cord, lymphocele; Emergency: an irreducible, tender, red hernia with vomiting, distension or absolute constipation is strangulation or obstruction. Arrange emergency surgery. Do not attempt forceful reduction if strangulation is suspected. Assessment: examine standing and lying, cough impulse, reducibility, relation to the pubic tubercle, pulsatility, transillumination, scrotal exam, lymph node drainage areas (legs, feet, perineum, anus, external genitalia), abdominal exam. Ultrasound when uncertain (occult hernia, node characterisation, aneurysm). FNA or biopsy for persistent nodes over 1.5–2 cm without infection (over 3–6 weeks), or hard or fixed nodes. CT for psoas abscess. Management: elective mesh repair for symptomatic inguinal hernia (watchful waiting acceptable for minimally symptomatic men); urgent repair for femoral hernia.",
age: "Adults", specs: ["surg","medicine"],
keywords: ["groin lump","groin swelling","inguinal hernia","femoral hernia strangulation","inguinal lymphadenopathy causes","saphena varix","femoral artery aneurysm pseudoaneurysm","psoas abscess","strangulated hernia emergency","pubic tubercle relation","lymphogranuloma venereum","groin ultrasound"],
related: ["hernia-adult","inguinal-hernia-child","lymphnode-adult","lumps-lipoma-cyst","undescended-testis-child","varicose-veins-adult","filariasis-lymphoedema","sti-adult","scrotal-swelling-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most groin lumps are inguinal hernias (above/medial to pubic tubercle, cough impulse); femoral hernias (below/lateral, older women) strangulate — repair urgently; nodes — examine leg, perineum, anus and genitals; pulsatile = aneurysm; vanishes lying down with thrill = saphena varix; irreducible tender lump with vomiting = emergency.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Inguinal hernia.</p></div>
<div><h4>Femoral</h4><p>Urgent repair.</p></div>
<div><h4>Nodes</h4><p>Check drainage.</p></div>
<div><h4>Pulsatile</h4><p>Aneurysm.</p></div>
<div><h4>Thrill</h4><p>Saphena varix.</p></div>
<div><h4>Irreducible</h4><p>Emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hernia repair is done at district hospitals with surgeons; refer femoral hernias promptly; consider STI-related nodes and TB psoas abscess ${LB.loc()}.</p><p>Filariasis: WHO's 2024 report does not name Bhutan among the countries with lymphatic filariasis; India, Nepal and Bangladesh are named ${r(4)}. No survey from Bhutan was found, so ask about living or working in those countries; do not rule it out by address alone.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Examination distinguishes most causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hernias through inguinal or femoral canal; reactive or malignant nodes; vascular dilatations.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Watchful waiting for asymptomatic inguinal hernia.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Reducibility, cough impulse, pain, pulsatility, fever, drainage-area lesions.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hernias, nodes, saphena varix, aneurysm, lipoma, psoas abscess, testicular causes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound.</li><li>FNA/biopsy for persistent nodes; CT for abscess.</li></ul>
` },

{ id: "staging", title: "Groin lump tool", html: `
<p>Tick features: the tool suggests diagnosis and urgency.</p>
<div class="calc" data-calc="groincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Repair hernias by urgency.${r(1)}</li><li>Investigate persistent nodes.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; ${dr("doxycycline")} (LGV); ${dr("albendazole")} with DEC or ivermectin only for proven filariasis, with specialist advice.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older women: femoral hernia.</li><li>Injecting drug use: pseudoaneurysm — do not aspirate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 75, tender irreducible lump below tubercle, vomiting", "Strangulated femoral hernia — theatre"],["Hard groin node, pigmented foot lesion", "Melanoma — biopsy, dermatology"],["Pulsatile lump after angiogram", "Pseudoaneurysm — duplex"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Strangulation, obstruction, rupture (aneurysm).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Node re-examination at 3–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Groin lump", [F.s("Tender, irreducible, vomiting?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Emergency surgery")], ["No", F.e("Examine: hernia, node, vascular; US")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing femoral hernia", "Strangulation", "Pubic tubercle"],["Aspirating pulsatile lump", "Haemorrhage", "Duplex first"],["Not examining drainage area", "Missed cancer", "Feet to anus"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Femoral hernia position?", "Below and lateral to pubic tubercle.")}
${qa("Intern/MO", "Saphena varix sign?", "Cough thrill, disappears lying down.")}
${qa("Specialist", "Femoral hernia management?", "Urgent repair.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HerniaSurge Group. International guidelines for groin hernia management (2018) (recalled, not searched this batch). <a href="https://pubmed.ncbi.nlm.nih.gov/29330835/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NICE NG12. Suspected cancer: lymphadenopathy (recalled). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">WHO. Lymphatic filariasis (recalled). <a href="https://www.who.int/news-room/fact-sheets/detail/lymphatic-filariasis" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-4">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. <i>Wkly Epidemiol Rec</i> 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Differential, hernia management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "groincalc"]], "qc")}
` }
]
});
