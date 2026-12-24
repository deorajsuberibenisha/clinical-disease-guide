/* Chromoblastomycosis — NEW (batch N-308, 22 Dec 2026). Related: mycetoma-sporotrichosis, fungal-skin, cutaneous-leishmaniasis, nocardiosis-actinomycosis, tb-adult, lymphoedema, skin-cancer, soft-tissue-sarcoma, leprosy, histoplasmosis-talaromycosis. Sources (search summaries): MSD Manual Chromoblastomycosis; CDC clinical overview (itraconazole first-line; cure 15–80%; terbinafine alternative; amphotericin B ineffective); systematic review of 37 studies (pulsed itraconazole 67–100%; surgery/cryotherapy + antifungal best; surgery 100% for very small lesions); Chromoblastomycosis: a neglected tropical disease review (PMC10506812); muriform bodies pathognomonic, Fontana-Masson. Species, clinical detail, SCC risk, prevention recalled, marked. Calculator: cbmcalc. */
registerPage({
id: "chromoblastomycosis",
title: "Chromoblastomycosis",
subtitle: "A chronic implantation (subcutaneous) mycosis caused by dematiaceous fungi (Fonsecaea, Cladophialophora, Phialophora) entering via minor trauma, typically in barefoot agricultural workers in tropical and subtropical areas (via search summary; recalled species). Clinical: Slowly enlarging verrucous, nodular or plaque lesions on the legs or feet, with \"black dots\" (recalled); Lymphoedema and secondary bacterial infection; Rare squamous cell carcinoma in longstanding lesions (recalled); Diagnosis (via search summary): muriform (sclerotic, Medlar) bodies, copper-coloured, on KOH scraping or histology are pathognomonic. Culture identifies the species. Treatment (via search summary): Best results combine antifungal plus physical treatment; Itraconazole first line (cure rates 15–80%; pulsed regimens 67–100% in a systematic review). Terbinafine is an alternative; combinations (itraconazole plus terbinafine or flucytosine) for refractory disease. Amphotericin B is ineffective; Surgery for small lesions (up to 100% cure for very small); cryotherapy as an adjunct (monthly sessions, slow response); Recalled: long courses (6–12+ months); wear footwear and gloves for prevention;",
age: "Adults (rural agricultural workers)", specs: ["derm","id"],
keywords: ["chromoblastomycosis","implantation mycosis subcutaneous","dematiaceous fungi Fonsecaea","verrucous plaque leg farmer","muriform cells sclerotic bodies Medlar","black dots verrucous lesion","itraconazole terbinafine chronic fungal","cryotherapy fungal skin","barefoot agricultural worker","neglected tropical disease skin","squamous cell carcinoma chronic lesion","lymphoedema verrucous"],
related: ["mycetoma-sporotrichosis","fungal-skin","cutaneous-leishmaniasis","nocardiosis-actinomycosis","tb-adult","lymphoedema","skin-cancer","soft-tissue-sarcoma","leprosy","histoplasmosis-talaromycosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A farmer with a slowly growing, warty plaque on the foot or leg for years, studded with black dots, may have chromoblastomycosis — confirm by finding copper-coloured muriform bodies on scraping or biopsy, then treat with prolonged itraconazole (or terbinafine) combined with surgery or cryotherapy, and advise footwear to prevent it.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Barefoot farmers.</p></div>
<div><h4>Lesion</h4><p>Verrucous plaque.</p></div>
<div><h4>Clue</h4><p>Black dots.</p></div>
<div><h4>Diagnosis</h4><p>Muriform bodies.</p></div>
<div><h4>Treat</h4><p>Itraconazole + physical.</p></div>
<div><h4>Not</h4><p>Amphotericin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's southern and subtropical districts, chronic warty leg lesions in farmers should be scraped for KOH microscopy and biopsied; itraconazole is available through JDWNRH dermatology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Neglected implantation mycosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Traumatic inoculation of melanised fungi → granulomatous, hyperplastic reaction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal antifungal regimen.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Verrucous, cauliflower or scarring plaques; itch; satellite lesions.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cutaneous TB (verrucosa cutis), leishmaniasis, sporotrichosis, mycetoma, SCC, psoriasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>KOH scraping (black dots), histology, culture.</li></ul>
` },

{ id: "staging", title: "Chromoblastomycosis tool", html: `
<p>Enter lesion size: the tool suggests treatment.</p>
<div class="calc" data-calc="cbmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antifungal + surgery/cryotherapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Itraconazole; terbinafine; flucytosine (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Extensive disease: combination, long courses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Small 2 cm lesion", "Excision + antifungal"],["Extensive leg disease", "Itraconazole ± terbinafine, cryotherapy"],["Ulcerating, changing lesion", "Biopsy for SCC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lymphoedema, bacterial infection, SCC, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until clinical and mycological cure.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic verrucous leg lesion", [F.s("KOH scraping + biopsy"), F.a, F.d("Muriform bodies?"), F.b([["Yes", F.e("Chromoblastomycosis — itraconazole + physical")], ["No", F.e("TB, leishmaniasis, SCC work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as warts/psoriasis", "Progression", "KOH scraping"],["Short antifungal course", "Relapse", "Months of treatment"],["Amphotericin B", "Ineffective", "Use azoles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pathognomonic finding?", "Muriform (Medlar) bodies.")}
${qa("Intern/MO", "First-line drug?", "Itraconazole.")}
${qa("Specialist", "Ineffective drug?", "Amphotericin B.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Chromoblastomycosis clinical overview (via search summary). <a href="https://cdc.gov/chromoblastomycosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Chromoblastomycosis NTD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10506812/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MSD Manual. Chromoblastomycosis (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/fungal-infections/chromoblastomycosis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "CDC/reviews"],["Species, SCC, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cbmcalc"]], "qc")}
` }
]
});
