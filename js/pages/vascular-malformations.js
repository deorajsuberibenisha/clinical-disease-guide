/* Vascular malformations (venous, lymphatic, arteriovenous) — NEW (batch N-177, 22 Dec 2026). Related: infantile-haemangioma, neurocutaneous-syndromes, hht, cerebral-avm, varicose-veins-adult, vte-adult, neck-cysts-child, birthmarks. Sources (search summaries): ISSVA classification (1996 Rome; 2014, 2018 revisions): vascular tumours vs malformations; reviews (PMC7394567, PMC4078199, PMC8876303 IJMS 2022, PMC7331351, Frontiers Med 2024, PMC9767763): VMs subdivided by molecular genetics (TEK, PIK3CA); first-line VM treatment sclerotherapy; LMs macrocystic, microcystic, mixed; sclerotherapy (doxycycline, OK-432, bleomycin) damages endothelium; sirolimus effective for some LMs and blue rubber bleb naevus syndrome, often after failed therapy. Haemangioma GLUT1, D-dimer/LIC in VMs, phleboliths, Schobinger staging, alpelisib for PROS, compression, aspirin for thrombosis pain recalled, marked. Calculator: vmcheck. */
registerPage({
id: "vascular-malformations",
title: "Vascular malformations (venous, lymphatic, arteriovenous)",
subtitle: "Vascular malformations are congenital errors of vessel formation. Unlike infantile haemangiomas, which are tumours that grow then involute, they grow with the child and never regress. The ISSVA classification separates them into slow-flow types (capillary, venous, lymphatic) and fast-flow types (arteriovenous). Use Doppler ultrasound and MRI, and refer to a multidisciplinary vascular anomalies team. First-line treatment is sclerotherapy for venous and macrocystic lymphatic malformations. Sirolimus is used for complex or refractory slow-flow lesions, and embolisation with or without surgery for AVMs.",
age: "All ages (present at birth)", specs: ["paeds","surg","derm"],
keywords: ["vascular malformation","venous malformation","lymphatic malformation","cystic hygroma","arteriovenous malformation peripheral","capillary malformation port wine stain","ISSVA classification","sclerotherapy","sirolimus vascular anomaly","Klippel-Trenaunay","PIK3CA overgrowth","blue rubber bleb"],
related: ["infantile-haemangioma","neurocutaneous-syndromes","hht","cerebral-avm","varicose-veins-adult","vte-adult","neck-cysts-child","birthmarks"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ISSVA: tumours (haemangioma) vs malformations;${r(1)} sclerotherapy first-line for venous malformations;${r(2)} sirolimus for refractory lymphatic/complex lesions.${r(3)}</p>
<div class="glance">
<div><h4>Present</h4><p>From birth.</p></div>
<div><h4>Growth</h4><p>With child.</p></div>
<div><h4>Slow</h4><p>Venous, lymphatic.</p></div>
<div><h4>Fast</h4><p>AVM.</p></div>
<div><h4>Image</h4><p>Doppler, MRI.</p></div>
<div><h4>Treat</h4><p>Sclero, sirolimus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Do not label every lump in a baby a haemangioma — Doppler ultrasound at JDWNRH helps; lymphatic malformations of the neck can obstruct the airway ${LB.loc()}. Sclerotherapy and sirolimus require referral to a vascular anomalies centre ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Malformations are present at birth (may become visible later), grow proportionately, and expand with trauma, infection or hormones ${LB.exp()}.</p>
` },

{ id: "patho", title: "Haemangioma vs malformation", html: `
${tbl(["Feature", "Infantile haemangioma", "Vascular malformation"], [["Nature", "Tumour (GLUT1+)", "Structural malformation"],["Course", "Proliferates, then involutes", "Grows with child, never regresses"],["At birth", "Often absent or precursor", "Present (may be subtle)"],["Treatment", "Propranolol", "Sclerotherapy, sirolimus, embolisation, surgery"]])}
<p>${r(1)}${LB.exp()}</p>
<h4>Types</h4>
${tbl(["Type", "Clinical", "Key treatment"], [["Capillary (port-wine)", "Flat pink-red stain; Sturge–Weber if V1 face", "Pulsed dye laser"],["Venous", "Blue compressible mass, swells dependent/Valsalva, phleboliths, pain", "Compression, sclerotherapy, sirolimus"],["Lymphatic", "Macro-/microcystic; neck/axilla; infection, bleeding", "Sclerotherapy (macrocystic), sirolimus (microcystic)"],["Arteriovenous", "Warm, pulsatile, thrill; ulceration, heart failure", "Embolisation ± resection"],["Combined/syndromic", "Klippel–Trenaunay (PIK3CA), Parkes Weber", "MDT; targeted drugs"]])}
<p>${r(2,3)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sirolimus versus sclerotherapy as first-line for microcystic LM is evolving.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mass, discolouration, pain (thrombosis), swelling, limb overgrowth, bleeding, infection, functional or airway compromise.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infantile/congenital haemangioma, kaposiform haemangioendothelioma, soft-tissue sarcoma, lipoma, branchial cyst.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Doppler ultrasound (flow type).</li><li>MRI with contrast for extent; CT angiography for AVM.</li><li>D-dimer, fibrinogen in extensive VMs (localised intravascular coagulopathy) ${LB.exp()}.</li><li>Genetic testing (PIK3CA, TEK) in complex cases.</li></ul>
` },

{ id: "staging", title: "Vascular anomaly tool", html: `
<p>Tick features: the tool suggests type and next step.</p>
<div class="calc" data-calc="vmcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer to multidisciplinary vascular anomalies team.</li><li>Venous: compression garments, aspirin/LMWH for painful thrombosis, sclerotherapy, surgery for localised.${r(2)}</li><li>Lymphatic: sclerotherapy for macrocystic; sirolimus for microcystic/complex; treat infection promptly.${r(3)}</li><li>AVM: embolisation ± surgery; avoid partial resection (stimulates growth).</li><li>Capillary: laser.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Sirolimus (specialist, plain text); ${dr("aspirin")}; ${dr("enoxaparin")} (LIC before surgery); ${dr("propranolol")} (haemangioma, not malformations).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: neck lymphatic malformation — airway (EXIT/airway plan).</li><li>Pregnancy/puberty: venous and AV malformations may enlarge.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baby with large soft neck cyst, stridor", "Airway — lymphatic malformation; urgent ENT/MDT"],["Teen with painful blue thigh mass, phleboliths", "Venous malformation — compression, sclerotherapy"],["Warm pulsatile ear lesion bleeding", "AVM — embolisation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosis, coagulopathy, infection, bleeding, limb overgrowth, high-output heart failure (AVM), disfigurement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MDT; growth, pain, function; psychosocial support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Congenital vascular lesion", [F.s("History of growth; Doppler"), F.a, F.d("Involuting tumour (haemangioma)?"), F.b([["Yes", F.e("Haemangioma pathway (propranolol)")], ["No", F.e("Malformation — flow type, MRI, MDT treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling malformations 'haemangiomas'", "Wrong treatment", "Use ISSVA terms"],["Partial AVM excision", "Aggressive regrowth", "MDT plan"],["Surgery on extensive VM without coagulation check", "Bleeding/DIC", "D-dimer, fibrinogen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Do malformations involute?", "No — they grow with the child.")}
${qa("Intern/MO", "First-line for venous malformation?", "Sclerotherapy.")}
${qa("Specialist", "Drug for complex lymphatic malformations?", "Sirolimus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ISSVA classification and vascular anomalies review (PMC7394567) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7394567" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Venous malformations: genetics and treatment. IJMS 2022 (PMC8876303) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8876303" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Lymphatic malformations and sirolimus (PMC7331351) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7331351" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Vascular anomalies review (PMC4078199) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4078199" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ISSVA, VM sclerotherapy, LM types, sirolimus", "<span class='warn'>Search summary</span>", "PMC reviews"],["Type table details, coagulopathy, AVM staging", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vmcheck"]], "qc")}
` }
]
});
