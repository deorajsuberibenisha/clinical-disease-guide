/* Hereditary palmoplantar keratoderma — NEW (batch N-429, 22 Dec 2026). Related: pachyonychia-congenita, papillon-lefevre-syndrome, ichthyosis, psoriasis, corns-calluses, hand-foot-dermatitis, pityriasis-rubra-pilaris, arrhythmogenic-cardiomyopathy, oesophageal-cancer-adult, hearing-loss. Sources (search summaries): Thomas and O'Toole, Acta Derm Venereol 2020 "Diagnosis and management of inherited palmoplantar keratodermas" 10.2340/00015555-3430 (oral retinoids for diffuse forms, erythema caveat, KLICK acitretin, mal de Meleda variant); hereditary PPK clinical and genetic differential diagnosis (PubMed 26945534 — four morphological groups); Palmoplantar keratodermas: clinical and genetic aspects (PubMed 26819106); PMC9128927; PubMed 15708285, 29489036; Merck Manual professional. Named non-syndromic and syndromic forms with genes, cardiac and oesophageal associations, acquired mimics, practical keratolytic regimen and screening recalled, marked. Calculator: ppkcalc. */
registerPage({
id: "palmoplantar-keratoderma",
title: "Hereditary palmoplantar keratoderma",
subtitle: "Reviews (via search summary): hereditary palmoplantar keratoderma (PPK) is sorted by the pattern of hyperkeratosis into diffuse, focal, striate and punctate forms according to clinical patterns of the hyperkeratotic lesions; the morphological scheme is now paired with, and increasingly replaced by, gene-based classification, since similar clinical pictures can result from mutations in different genes; for diffuse non-syndromic forms treatment is mainly mechanical debridement and keratolytics such as urea, salicylic acid and lactic acid in an emollient, sometimes under occlusion; oral retinoids are the mainstay for diffuse forms but pain from increased skin fragility limits use and erythema may worsen; secondary infections require antimicrobials; acitretin is noted as helpful for both the ichthyosis and keratoderma in KLICK syndrome; the diffuse keratoderma of Gamborg-Nielsen, also from ARS (SLURP1) mutations, is likely a mild variant of mal de Meleda. Recalled: common non-syndromic forms — Unna–Thost (diffuse non-epidermolytic, KRT1), Vörner (diffuse epidermolytic, KRT9 — identical clinically, separated on biopsy), mal de Meleda (transgrediens — spreading onto the dorsa in a glove-and-stocking pattern, SLURP1, autosomal recessive, common in consanguineous families), Greither disease, striate keratoderma (DSG1, DSP — linear streaks along the fingers in manual workers), punctate keratoderma (AAGAB — tiny hard plugs, may be associated with malignancy in some reports), keratolytic winter erythema; syndromic forms that must not be missed — Papillon–Lefèvre and Haim–Munk (periodontitis, CTSC), Vohwinkel (honeycomb keratoderma with constricting bands, deafness with GJB2), Naxos and Carvajal (woolly hair, arrhythmogenic cardiomyopathy — ECG and echocardiogram essential), Huriez (scleroatrophy and squamous cell carcinoma), Olmsted (periorificial plaques, TRPV3), tylosis with oesophageal cancer (RHBDF2 — endoscopic surveillance), KID syndrome (keratitis, ichthyosis, deafness); acquired mimics — psoriasis, eczema, tinea (do microscopy), lichen planus, Reiter, arsenic keratoses, paraneoplastic (tripe palms, Bazex), keratoderma climactericum; management — soaking and paring, urea 10–40% or salicylic acid, emollients, topical retinoid, antifungal for secondary tinea, podiatry and footwear, acitretin in severe cases with monitoring (teratogenic), surgical excision and grafting rarely; always examine hair, teeth, ears, heart and oesophageal history.",
age: "Children and adults", specs: ["derm"],
keywords: ["palmoplantar keratoderma","thick skin on palms and soles","hereditary keratoderma","unna thost","vorner","mal de meleda","striate keratoderma","punctate keratoderma"],
related: ["pachyonychia-congenita","papillon-lefevre-syndrome","ichthyosis","psoriasis","corns-calluses","hand-foot-dermatitis","pityriasis-rubra-pilaris","arrhythmogenic-cardiomyopathy","oesophageal-cancer-adult","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Thick skin confined to the palms and soles that began in childhood and runs in the family is a hereditary palmoplantar keratoderma — described as diffuse, focal, striate or punctate, and increasingly named by gene; the essential step is to look beyond the skin, because woolly hair with keratoderma means a cardiomyopathy (ECG and echocardiogram), early periodontitis means Papillon–Lefèvre, and a family history of oesophageal cancer means tylosis needing endoscopic surveillance; treatment is soaking and paring, urea or salicylic acid keratolytics, emollients and footwear, with acitretin for severe cases.${r(1,2)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Diffuse/focal.</p></div>
<div><h4>Onset</h4><p>Childhood.</p></div>
<div><h4>Check</h4><p>Heart, gums.</p></div>
<div><h4>Exclude</h4><p>Tinea.</p></div>
<div><h4>Base</h4><p>Pare, urea.</p></div>
<div><h4>Severe</h4><p>Acitretin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, thick cracked palms and soles are often from barefoot work and tinea — take skin scrapings before calling it hereditary. In a true hereditary keratoderma, check the gums, hair, hearing and heart; urea-based creams, soaking and paring, and proper footwear give most of the benefit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A large group of inherited disorders, some with serious internal associations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutations in keratins, desmosomal proteins, connexins, transporters or proteases weaken or dysregulate the thick palmoplantar epidermis, which responds with hyperkeratosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Morphological versus genetic classification; place of oral retinoids.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Diffuse: whole palm and sole, often with a red rim.</li><li>Focal/striate: pressure points or linear streaks along the fingers.</li><li>Punctate: many tiny hard plugs; transgrediens forms spread to the dorsa.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Tinea manuum/pedis", "Asymmetry, scale at edge, positive microscopy"],["Psoriasis", "Plaques elsewhere, nail pitting"],["Hand eczema", "Itch, vesicles, contact history"],["Paraneoplastic (tripe palms, Bazex)", "Adult onset, weight loss, underlying cancer"],["Arsenic keratoses", "Punctate, pigment changes, exposure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin scrapings for fungus; biopsy if the pattern is unclear.</li><li>ECG and echocardiogram if woolly hair or cardiac symptoms.</li><li>Dental, hearing and oesophageal assessment as indicated; gene panel.</li></ul>
` },

{ id: "staging", title: "Keratoderma tool", html: `
<p>Note the pattern and associated features: the tool suggests the subtype and essential screening.</p>
<div class="calc" data-calc="ppkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Soaking and paring; urea 10–40% or salicylic acid keratolytic.${r(1,2)}</li><li>Emollients, topical retinoid; antifungal for secondary tinea.</li><li>Podiatry, cushioned footwear; treat painful fissures.</li><li>Acitretin in severe cases (teratogenic — pregnancy prevention).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Salicylic acid over large areas can cause systemic toxicity in children.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Woolly hair: cardiac surveillance for life.</li><li>Family history of oesophageal cancer: endoscopic surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful deep fissures", "Soak, pare, occlusive ointment, tape, treat infection"],["Worsening redness on acitretin", "Reduce dose or stop"],["Constricting bands round digits", "Vohwinkel — surgical release, hearing test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fissures and infection, immobility, missed cardiac or cancer syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly; lifelong cardiac or endoscopic surveillance where indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thick palms and soles", [F.s("Scrapings; family history; examine hair, gums, heart"), F.a, F.d("Woolly hair, periodontitis or deafness?"), F.b([["Yes", F.e("Syndromic PPK: cardiac, dental, hearing work-up")], ["No", F.e("Non-syndromic: keratolytics, paring, footwear")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating everything as tinea", "Years of antifungals", "Microscopy, family history"],["Missing woolly hair", "Sudden cardiac death", "ECG and echocardiogram"],["Strong salicylic acid in a child", "Salicylism", "Use urea, limit area"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four morphological patterns?", "Diffuse, focal, striate, punctate.")}
${qa("Intern/MO", "Which association needs an echocardiogram?", "Woolly hair (Naxos/Carvajal).")}
${qa("Specialist", "Which needs endoscopic surveillance?", "Tylosis with oesophageal cancer (RHBDF2).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Thomas B, O'Toole E. Diagnosis and management of inherited palmoplantar keratodermas (via search summary). <a href="https://www.medicaljournals.se/acta/content/html/10.2340/00015555-3430" target="_blank" rel="noopener">Acta Derm Venereol</a></li>
<li id="ref-2">Hereditary palmoplantar keratoderma: clinical and genetic differential diagnosis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26945534/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, keratolytics, oral retinoids, KLICK", "<span class='warn'>Search summary</span>", "Reviews"],["Named subtypes and genes, cardiac/cancer screening, mimics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppkcalc"]], "qc")}
` }
]
});
