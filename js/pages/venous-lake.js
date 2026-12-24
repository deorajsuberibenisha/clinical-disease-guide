/* Venous lake — NEW (batch N-340, 22 Dec 2026). Related: lip-disorders, skin-cancer, uveal-melanoma, oral-cancer, benign-skin-growths, actinic-keratosis, chondrodermatitis-nodularis-helicis, sebaceous-hyperplasia, dermatosis-papulosa-nigra, easy-bruising-approach. Sources (search summaries): Laser and light treatments of venous lakes review (PubMed 27056704 — long-pulsed 1064 Nd:YAG); Medscape venous lakes; BAD leaflet 2023 (no treatment unless bleeding/soreness); case reports (PMC6132091, PMC4248532 — diascopy lightening; melanoma does not change); 755 nm alexandrite 41 lesions 80.5% optimal; Cebeci sclerotherapy 25 patients; Trafalski & Jurczyszyn 2025 oral mucosa review (electrocoagulation, laser, infrared, sclerotherapy). Sun damage, biopsy triggers recalled, marked. Calculator: vlakecalc. */
registerPage({
id: "venous-lake",
title: "Venous lake",
subtitle: "A soft dark-blue or purple papule of a dilated venule, usually on the lower lip, ear or face of people over 50 (via search summary). Via search summary: Blanches on diascopy (compression), unlike melanoma or BCC; No treatment unless it bleeds, is sore or causes cosmetic concern; Options: long-pulsed Nd:YAG or alexandrite laser (80% optimal in one series), cryotherapy, sclerotherapy, electrocoagulation, infrared coagulation, excision; Recalled: Sun damage association; Biopsy if it does not blanch, is firm or growing;",
age: "Adults over 50", specs: ["derm"],
keywords: ["venous lake","blue lip lesion","dark purple papule lip","diascopy blanching","melanoma differential lip","dilated venule","lip vascular lesion","Nd:YAG laser lip","sclerotherapy lip","cryotherapy vascular","older adult lip spot","bleeding lip papule"],
related: ["lip-disorders","skin-cancer","uveal-melanoma","oral-cancer","benign-skin-growths","actinic-keratosis","chondrodermatitis-nodularis-helicis","sebaceous-hyperplasia","dermatosis-papulosa-nigra","easy-bruising-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A soft, compressible dark-blue bump on the lower lip, ear or face of an older person that empties and pales when pressed with a glass slide is a venous lake: reassure (benign), treat only if it bleeds or bothers them (laser, cryotherapy, sclerotherapy or excision), and biopsy any lesion that does not blanch, feels firm or is growing (melanoma).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Soft blue papule.</p></div>
<div><h4>Site</h4><p>Lower lip, ear.</p></div>
<div><h4>Test</h4><p>Diascopy blanches.</p></div>
<div><h4>Nature</h4><p>Benign.</p></div>
<div><h4>Treat</h4><p>Optional laser.</p></div>
<div><h4>Biopsy</h4><p>No blanch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, sun exposure at altitude makes lip lesions common — a glass slide test in clinic distinguishes venous lake from melanoma ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in elderly (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dilated superficial venule with thin wall; sun-damaged dermis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best modality.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>2–10 mm soft blue/purple papule; may bleed after trauma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nodular melanoma, pigmented BCC, mucocele, haemangioma, blue naevus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diascopy; dermoscopy; biopsy if not blanching.</li></ul>
` },

{ id: "staging", title: "Venous lake tool", html: `
<p>Enter details: the tool checks blanching and risk.</p>
<div class="calc" data-calc="vlakecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; treat if symptomatic.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None; pressure for bleeding.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anticoagulated: more bleeding — consider treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Does not blanch", "Biopsy"],["Recurrent bleeding", "Laser/excision"],["Young person lip swelling", "Mucocele"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, scarring after treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blue lip papule", [F.s("Diascopy"), F.a, F.d("Blanches?"), F.b([["Yes", F.e("Venous lake — reassure")], ["No", F.e("Biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No diascopy", "Missed melanoma", "Press it"],["Excising all", "Scars", "Reassure"],["Cryo without diagnosis", "Missed cancer", "Diagnose first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Site?", "Lower lip.")}
${qa("Intern/MO", "Bedside test?", "Diascopy.")}
${qa("Specialist", "Laser?", "Long-pulsed Nd:YAG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Laser treatment venous lakes review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27056704/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">BAD venous lake leaflet (via search summary). <a href="https://www.skinhealthinfo.org.uk/wp-content/uploads/2018/11/Venous-lake-PIL-Nov-2023.pdf" target="_blank" rel="noopener">BAD</a></li>
<li id="ref-3">Oral venous lake review 2025 (via search summary). <a href="https://advances.umw.edu.pl/en/article/2025/34/6/1039/" target="_blank" rel="noopener">ACEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diascopy, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Biopsy triggers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vlakecalc"]], "qc")}
` }
]
});
