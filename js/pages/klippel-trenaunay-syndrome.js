/* Klippel–Trénaunay syndrome — NEW (batch N-428, 22 Dec 2026). Related: vascular-malformations, birthmarks, lymphoedema, varicose-veins-adult, vte-prophylaxis, pik3ca-related-overgrowth, sturge-weber-syndrome, infantile-haemangioma, ssti-adult, scoliosis. Sources (search summaries): Klippel–Trenaunay syndrome: current management (PubMed 18274338 — tourniquet, IVC filter, multidisciplinary care); Journal of Lymphoedema / Wounds International review (compression indications, intermittent pneumatic compression, caution where deep veins absent); Klippel–Trénaunay syndrome: spectrum and management (PubMed 9443675); PMC7282379, PMC4356473, PMC3132084, PMC10496303 (sclerotherapy, gastrointestinal involvement, thrombosis risk); Frontiers in Surgery 2025; patient.info. Classic triad, lateral marginal vein, slow-flow PIK3CA basis versus Parkes Weber, leg length and coagulopathy complications, imaging, epiphysiodesis, sirolimus/alpelisib, vein-stripping caution recalled, marked. Calculator: ktscalc. */
registerPage({
id: "klippel-trenaunay-syndrome",
title: "Klippel–Trénaunay syndrome",
subtitle: "Reviews (via search summary): compression is the hallmark of conservative management, with laser for port-wine stains; indications for compression garments include chronic venous insufficiency, lymphoedema, recurrent cellulitis and recurrent bleeding from malformations in the limb; intermittent pneumatic compression may reduce limb size and control varicosities, but elastic compression may be unsuitable where deep veins are absent or hypoplastic; symptoms include pain, swelling, lymphoedema, bleeding, superficial thrombophlebitis and deep vein thrombosis; for surgery, intraoperative tourniquet decreases bleeding and selective use of an inferior vena cava filter prevents pulmonary embolism, with a multidisciplinary approach warranted; sclerotherapy is an increasingly popular option, and dual reflux or stagnant flow in rectosigmoid and mesenteric veins can predispose to thrombosis; treatments for venous malformation include elastic compression, NSAIDs, low molecular weight heparin, sclerotherapy and surgery; current consensus separates Klippel–Trénaunay syndrome from Parkes Weber syndrome because management and prognosis differ. Recalled: the classic triad — capillary malformation (port-wine stain, usually lateral aspect of the limb), varicose or anomalous veins (including the persistent lateral marginal vein of Servelle), and soft tissue and bone overgrowth of the affected limb (usually one leg); it is a slow-flow combined capillary–lymphatic–venous malformation, caused by mosaic PIK3CA variants (so it sits within the PIK3CA-related overgrowth spectrum), unlike Parkes Weber syndrome which is fast-flow with arteriovenous fistulas and usually RASA1-related; complications — leg length discrepancy and scoliosis, lymphatic vesicles with leakage and bleeding, recurrent cellulitis, chronic pain, localised intravascular coagulopathy (raised D-dimer with low fibrinogen) and thrombosis, pulmonary embolism, rectal or bladder bleeding with pelvic involvement; investigations — duplex ultrasound, MRI and MR venography of the limb and pelvis, leg length radiographs, D-dimer and fibrinogen, tissue sequencing for PIK3CA where available; management — compression garments, limb elevation, skin care, physiotherapy, shoe raise or epiphysiodesis for leg length difference, sclerotherapy or laser for vesicles and bleeding, anticoagulation around surgery and in coagulopathy, sirolimus for severe disease and alpelisib in PIK3CA-confirmed cases; avoid stripping anomalous veins that are the main deep drainage.",
age: "Newborns, children and adults", specs: ["derm","surg","ortho"],
keywords: ["klippel trenaunay","port wine stain with big leg","limb overgrowth varicose veins","capillary lymphatic venous malformation","lateral marginal vein","one leg longer birthmark","pik3ca overgrowth","parkes weber difference"],
related: ["vascular-malformations","birthmarks","lymphoedema","varicose-veins-adult","vte-prophylaxis","pik3ca-related-overgrowth","sturge-weber-syndrome","infantile-haemangioma","ssti-adult","scoliosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a port-wine stain down one leg, abnormal or varicose veins and a limb that is longer and thicker than the other has Klippel–Trénaunay syndrome — a slow-flow capillary–lymphatic–venous malformation from a mosaic PIK3CA change, distinct from the fast-flow Parkes Weber syndrome; treatment is compression garments, skin care, physiotherapy and leg length management, with sclerotherapy or laser for leaking vesicles and bleeding, attention to the raised clotting risk around surgery, and sirolimus or alpelisib for severe disease — never strip a vein that is the limb's main deep drainage.${r(1,2)}</p>
<div class="glance">
<div><h4>Stain</h4><p>Port-wine.</p></div>
<div><h4>Veins</h4><p>Anomalous.</p></div>
<div><h4>Limb</h4><p>Overgrown.</p></div>
<div><h4>Flow</h4><p>Slow.</p></div>
<div><h4>Clot</h4><p>Raised risk.</p></div>
<div><h4>Base</h4><p>Compression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, measure leg lengths and arrange duplex ultrasound before considering any vein surgery — the abnormal vein may be the limb's only deep drainage. Compression garments, good skin care and prompt antibiotics for cellulitis do most of the work; ${dr("enoxaparin")} cover is needed around operations ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare congenital combined vascular malformation with overgrowth ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A mosaic activating PIK3CA variant drives capillary, lymphatic and venous malformation with soft tissue and bone overgrowth; sluggish flow in malformed veins causes localised intravascular coagulopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of surgery; use of targeted drugs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Capillary malformation on the limb from birth.</li><li>Varicose or lateral marginal veins; lymphatic vesicles that leak or bleed.</li><li>Limb overgrowth, leg length difference, pain, recurrent cellulitis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Parkes Weber syndrome", "Fast flow, bruit, arteriovenous fistulas, RASA1"],["CLOVES syndrome", "Truncal lipomatous masses, PIK3CA"],["Proteus syndrome", "Progressive asymmetric overgrowth, cerebriform soles, AKT1"],["Isolated lymphoedema", "No capillary stain or varicosities"],["Hemihyperplasia", "Overgrowth without vascular malformation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex ultrasound; MRI and MR venography of limb and pelvis.</li><li>Leg length radiographs; D-dimer and fibrinogen.</li><li>Tissue PIK3CA sequencing where available.</li></ul>
` },

{ id: "staging", title: "Klippel–Trénaunay tool", html: `
<p>Enter leg length difference and D-dimer: the tool prioritises orthopaedic and clotting management.</p>
<div class="calc" data-calc="ktscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Graduated compression garments, elevation, skin care.${r(1,2)}</li><li>Shoe raise; orthopaedic review for epiphysiodesis.</li><li>Sclerotherapy/laser for vesicles, bleeding and the stain.</li><li>${dr("enoxaparin")} around surgery and for coagulopathy; sirolimus or alpelisib in severe disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not stop compression for pain alone — check for thrombophlebitis first.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high thrombosis risk — specialist anticoagulation plan.</li><li>Pelvic involvement: watch for rectal or urinary bleeding.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful hard vein", "Thrombophlebitis — NSAID, anticoagulation, duplex"],["Rectal bleeding", "Imaging for pelvic malformation, specialist"],["Deep veins absent on duplex", "Do not strip superficial veins; careful compression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosis and pulmonary embolism, bleeding, cellulitis, disability, scoliosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly limb measurement and vascular review; lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Limb stain with overgrowth", [F.s("Duplex, MRI, leg lengths"), F.a, F.d("Fast flow with bruit?"), F.b([["Yes", F.e("Parkes Weber syndrome — different management")], ["No", F.e("Klippel–Trénaunay: compression, MDT care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stripping the lateral marginal vein", "Removes main drainage, severe swelling", "Duplex first"],["Ignoring D-dimer", "Missed coagulopathy", "Check before surgery"],["No compression because of the stain", "Progressive swelling", "Fit proper garments"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Capillary malformation, anomalous veins, limb overgrowth.")}
${qa("Intern/MO", "Slow or fast flow?", "Slow flow.")}
${qa("Specialist", "Underlying gene?", "Mosaic PIK3CA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Klippel–Trenaunay syndrome: current management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18274338" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Compression in Klippel–Trenaunay syndrome (via search summary). <a href="https://woundsinternational.com/wp-content/uploads/2023/02/content_11125.pdf" target="_blank" rel="noopener">Wounds International</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Compression, surgery precautions, sclerotherapy, nomenclature", "<span class='warn'>Search summary</span>", "Reviews"],["Triad, PIK3CA basis, coagulopathy, orthopaedic care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ktscalc"]], "qc")}
` }
]
});
