/* Onchocerciasis (river blindness) — NEW (batch N-395, 22 Dec 2026). Related: loiasis, filariasis-lymphoedema, eosinophilia-approach, fever-returned-traveller, travel-medicine, generalised-pruritus, keratitis, uveitis, scabies-adult, strongyloidiasis. Sources (search summaries): WHO Onchocerciasis fact sheet (ivermectin yearly 10–15 years, Loa adjustment); CDC Clinical treatment of onchocerciasis (expert consult with Loa, rare reactions without Loa, ivermectin 1 week before doxycycline, Loa < 8,000/mL); Mectizan SAE working group report (PMC2147070 — Loa encephalopathy, high loads); PMC6382410 VigiBase analysis. Vector, geography, skin/eye features, diagnostics, Mazzotti reaction, doses and moxidectin recalled, marked. Calculator: onchcalc. */
registerPage({
id: "onchocerciasis",
title: "Onchocerciasis (river blindness)",
subtitle: "WHO fact sheet and CDC clinical treatment (via search summary): WHO — ivermectin at least once yearly for 10–15 years in programmes; strategies adjusted where Loa loa co-exists; CDC — do not treat Loa-co-infected patients for onchocerciasis without a loiasis expert (fatal encephalopathy risk); severe ivermectin reactions without Loa are rare; doxycycline (kills Wolbachia, sterilises/kills adult worms) — start ivermectin one week before doxycycline; doxycycline in co-infection only studied with Loa counts under 8,000/mL; Loa encephalopathy after mass ivermectin linked to high microfilarial loads, no specific treatment. Recalled: Onchocerca volvulus, spread by Simulium blackflies breeding in fast rivers; mainly sub-Saharan Africa (also Yemen, small foci in Latin America); intense itching, papular dermatitis, lichenification, depigmentation (\"leopard skin\"), \"lizard skin\", hanging groin, subcutaneous nodules (onchocercomas) over bony points; eye — punctate keratitis, sclerosing keratitis, uveitis, chorioretinitis, optic atrophy → blindness; epilepsy (nodding syndrome association); diagnosis — skin snips, slit lamp microfilariae in anterior chamber, nodule excision, serology (Ov16) mostly for travellers; Mazzotti reaction (itch, rash, fever after DEC) — DEC contraindicated; ivermectin 150 µg/kg every 3–6 months for travellers; doxycycline 200 mg daily for 6 weeks; moxidectin approved 12 years and over.",
age: "Adults and children living in or returning from endemic Africa (long exposure)", specs: ["id","eye","derm"],
keywords: ["onchocerciasis","river blindness","onchocerca volvulus","blackfly","simulium","leopard skin","onchocercoma","skin snip","mazzotti reaction","nodding syndrome"],
related: ["loiasis","filariasis-lymphoedema","eosinophilia-approach","fever-returned-traveller","travel-medicine","generalised-pruritus","keratitis","uveitis","scabies-adult","strongyloidiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe itching with a bumpy, thickened or patchy depigmented skin, firm lumps over the hips or ribs, and eye inflammation in someone who has lived near fast rivers in sub-Saharan Africa suggests onchocerciasis (river blindness); confirm with skin snips or serology and an eye exam, treat with ivermectin (repeated) plus doxycycline for 6 weeks to kill the adult worms, and always exclude Loa loa first — ivermectin can cause fatal brain reactions in people with heavy Loa loa infection.${r(1,2)}</p>
<div class="glance">
<div><h4>Vector</h4><p>Blackflies.</p></div>
<div><h4>Where</h4><p>Africa rivers.</p></div>
<div><h4>Skin</h4><p>Itch, leopard skin.</p></div>
<div><h4>Eye</h4><p>Keratitis → blind.</p></div>
<div><h4>Treat</h4><p>Ivermectin + doxy.</p></div>
<div><h4>First</h4><p>Exclude Loa loa.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Onchocerciasis is not transmitted in Bhutan; consider it in people returning from long work or peacekeeping in sub-Saharan Africa with itching, eosinophilia or eye inflammation; ${dr("ivermectin")} and ${dr("doxycycline")} are available, but check for Loa loa (daytime blood film) first and seek specialist advice through JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 20 million infected, over 99% in Africa; the second infectious cause of blindness after trachoma historically (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Blackfly bites deposit larvae that mature into adult worms in subcutaneous nodules; females release microfilariae that migrate through skin and eyes; dying microfilariae (and their Wolbachia bacteria) trigger inflammation causing itch, skin damage and eye scarring.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Serious neurological events after ivermectin may not be fully explained by heavy Loa loa co-infection (pharmacovigilance data).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Skin: intense pruritus, papular rash, excoriation, lichenification, depigmentation (shins), atrophy, hanging groin.</li><li>Nodules: painless, firm, over iliac crest, ribs, head.</li><li>Eye: itching, photophobia, punctate then sclerosing keratitis, uveitis, chorioretinitis, optic atrophy.</li><li>Eosinophilia; association with epilepsy and nodding syndrome in children.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Scabies", "Burrows, family itching"],["Loiasis", "Calabar swellings, eye worm, daytime microfilaraemia"],["Strongyloidiasis", "Larva currens, serology"],["Atopic or contact dermatitis", "No exposure, no eosinophilia/nodules"],["Lymphatic filariasis", "Lymphoedema, night blood film"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin snips (iliac crest, scapulae) for microfilariae; slit lamp (microfilariae in anterior chamber/cornea).</li><li>Serology (Ov16) — useful in travellers; nodule excision histology; eosinophil count.</li><li>Daytime blood film for Loa loa before treatment (if from Central/West African Loa areas).</li></ul>
` },

{ id: "staging", title: "Onchocerciasis tool", html: `
<p>Enter weight and Loa count: the tool gives ivermectin/doxycycline doses and safety steps.</p>
<div class="calc" data-calc="onchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude heavy Loa loa first (expert advice if Loa present).${r(1,2)}</li><li>${dr("ivermectin")} 150 µg/kg single dose, repeated every 3–6 months while symptomatic (programmes: yearly for 10–15 years).</li><li>${dr("doxycycline")} 200 mg daily for 6 weeks, starting a week after ivermectin (kills adult worms via Wolbachia).</li><li>Eye inflammation: ophthalmology; topical steroid for uveitis/keratitis.</li><li>Nodulectomy for nodules near the head (eye risk) in some practices.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Diethylcarbamazine is contraindicated (severe Mazzotti reaction and eye damage); moxidectin is approved from 12 years where available.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children under 15 kg or 5 years, and pregnancy: ivermectin not given; doxycycline avoided under 8 years and in pregnancy.</li><li>Breastfeeding: delay ivermectin per guidance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Returned worker from Cameroon with itch and eosinophilia", "Check Loa loa film before ivermectin"],["Eye inflammation with visible microfilariae", "Ophthalmology, steroid cover with treatment"],["Itching worsens after ivermectin", "Expected reaction — antihistamine, reassure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, disfiguring skin disease, chronic itch with sleep loss, epilepsy, stigma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat skin snips or symptom review at 6–12 months; eye follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itch + eosinophilia after Africa", [F.s("Skin snips/serology, slit lamp, Loa film"), F.a, F.d("Loa loa count ≥ 8,000/mL?"), F.b([["Yes", F.e("Expert: reduce Loa load first")], ["No", F.e("Ivermectin, then doxycycline 6 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ivermectin without checking Loa", "Fatal encephalopathy", "Daytime blood film"],["Using DEC", "Severe reaction, blindness", "Never DEC in onchocerciasis"],["Single ivermectin dose only", "Adult worms survive", "Repeat + doxycycline"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Simulium blackflies.")}
${qa("Intern/MO", "Why add doxycycline?", "Kills Wolbachia, sterilising and killing adult worms.")}
${qa("Specialist", "Check before ivermectin in Central Africa?", "Loa loa microfilarial load.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Onchocerciasis fact sheet (via search summary). <a href="https://www.who.int/News-Room/Fact-Sheets/Detail/Onchocerciasis" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">CDC. Clinical treatment of onchocerciasis (via search summary). <a href="https://www.cdc.gov/filarial-worms/hcp/clinical-care/onchocerciasis.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Ivermectin programme, Loa caution, doxycycline timing", "<span class='warn'>Search summary</span>", "WHO/CDC"],["Clinical features, doses, DEC/moxidectin", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "onchcalc"]], "qc")}
` }
]
});
