/* Stasis (venous) dermatitis. NEW disease (batch N-60, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section (varicose veins/leg ulcer content elsewhere in this guide); NEML 2025 (triamcinolone 0.1% only as oral paste — skin
   cream NOT listed; betamethasone 0.05%, hydrocortisone 1% cream, zinc oxide powder, cloxacillin, white soft paraffin). Merck Manual Professional, Stasis Dermatitis (Apr 2025: lower-leg inflammation from chronic oedema — venous
   insufficiency, right heart failure, lymphoedema; fibrin leakage; shins; arms after axillary radiotherapy; contact dermatitis from
   topicals common; pruritus, ill-defined erythema, scaling, lichenification, weeping crusted plaques, superinfection; varicose veins,
   haemosiderin, lipodermatosclerosis 'inverted bowling pin'; clinical diagnosis, Doppler; treat cause, compression and elevation;
   mid-potency steroid triamcinolone acetonide 0.1% for non-eroded; hydrocolloid for weeping; ulcers — compresses, bland dressings
   (zinc oxide paste), hydrocolloids; oral antibiotics (cephalosporins, dicloxacillin) for cellulitis; topical mupirocin/silver
   sulfadiazine for superinfected erosions; avoid complex/OTC topicals — sensitisers lanolin, antibiotics, anaesthetics).
   MedlinePlus Encyclopedia, Stasis dermatitis and ulcers (000834: CVI mechanism; aching, heaviness, swelling; thin then brown skin;
   lipodermatosclerosis, cobblestone, ulcers inside ankle; blood-flow tests; heart problems; compression stockings, avoid long
   standing/sitting, elevate 3–4 times daily ~15 min, weight loss, exercise; sclerotherapy, laser, phlebectomy, ablation). */
registerPage({
id: "stasis-dermatitis",
title: "Stasis (Venous) Dermatitis",
subtitle: "Itchy, red-brown, scaly skin on the lower legs caused by long-standing swelling — usually from leaky leg veins (varicose veins, old DVT), sometimes heart failure. Untreated it hardens the skin and leads to leg ulcers. Compression and leg elevation treat the cause; a medium-strength steroid calms the skin; avoid piling on creams, which often cause allergy.",
age: "Older adults; people who stand all day", specs: ["derm", "surg", "medicine"],
keywords: ["stasis dermatitis", "venous eczema", "gravitational eczema", "brown discoloured lower legs", "itchy swollen legs", "lipodermatosclerosis", "venous ulcer", "varicose eczema", "compression stockings", "haemosiderin staining"],
related: ["varicose-veins-adult", "vte-adult", "hf-adult", "wounds", "filariasis-lymphoedema", "ssti-adult", "eczema"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Stasis dermatitis is inflammation of lower-leg skin caused by chronic oedema, usually from venous insufficiency (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Itchy, scaly, red-brown shins; weeping crusts; brown staining.</p></div>
<div><h4>Causes</h4><p>Venous insufficiency, right heart failure, lymphoedema.</p></div>
<div><h4>Core treatment</h4><p>Compression and elevation (check arterial supply first).</p></div>
<div><h4>Skin</h4><p>Mid-potency steroid; hydrocolloid for weeping areas.</p></div>
<div><h4>Avoid</h4><p>Multiple creams — contact allergy is common.</p></div>
<div><h4>Complications</h4><p>Ulcers, cellulitis, lipodermatosclerosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Common in people who stand all day (shopkeepers, cooks, farmers) and after DVT. Compression stockings may be limited — firm crepe bandaging and elevation help. NEML: betamethasone 0.05%, white soft paraffin, ${dr("cloxacillin")}. </p><p>Filarial lymphoedema: WHO's 2024 report does not name Bhutan among the countries with lymphatic filariasis; India, Nepal and Bangladesh are named ${r(4)}. No survey from Bhutan was found, so ask about living or working in those countries; do not rule it out by address alone.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Mechanism", "High venous pressure → fibrin and blood leak into skin → inflammation"],
["Causes", "Chronic venous insufficiency, right heart failure, lymphoedema"],
["Site", "Shins, inner ankle; arms after axillary radiotherapy"],
["Associated", "Varicose veins, haemosiderin staining, lipodermatosclerosis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Venous stasis", [F.s("Damaged vein valves / heart failure"), F.a, F.e("High capillary pressure, oedema"), F.a, F.e("Fibrin leak, haemosiderin, inflammation"), F.a, F.e("Dermatitis → fibrosis (lipodermatosclerosis) → ulcer")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Topical antibiotics", "For superinfected erosions (Merck)", "Also common sensitisers (Merck)", "Short courses only when infected"],
["Vein procedures", "Treat CVI (Merck)", "Sclerotherapy, ablation, phlebectomy (MedlinePlus)", "Refer suitable patients"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Skin", "Itch, ill-defined redness, scaling, lichenification; weeping, crusts (Merck)"],
["Colour", "Brown/yellow-brown staining (haemosiderin)"],
["Shape", "Hard narrowed ankle, wide calf — 'inverted bowling pin' (Merck)"],
["Symptoms", "Aching, heaviness, swelling worse on standing (MedlinePlus)"],
["Ulcer", "Usually inner ankle (MedlinePlus)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Cellulitis", "Usually one leg, hot, tender, fever — stasis is often both legs"],
["Contact dermatitis to creams", "Sharp edges where applied"],
["DVT", "Acute unilateral swelling — Doppler"],
["Arterial disease", "Weak pulses, pain at rest"],
["Pretibial myxoedema, lipoedema", "Thyroid, fat distribution"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Clinical diagnosis", "Usual (Merck)"],
["Venous Doppler", "Assess reflux, DVT (Merck; MedlinePlus)"],
["Pulses / ABPI", "Before compression"],
["Heart assessment", "If heart failure suspected (MedlinePlus)"],
["Swab", "Infected erosions"],
["Patch test", "Suspected allergy to topicals (Merck)"]])}
` },

{ id: "staging", title: "Plan helper", html: `
<div class="calc" data-calc="stasischeck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Correct the cause of swelling; treat venous insufficiency (Merck).</li>
<li>Compression (stockings or bandages) once arterial disease excluded; elevate legs 3–4 times a day for about 15 minutes; avoid long standing/sitting; walk; lose weight (Merck; MedlinePlus).</li>
<li>Non-eroded dermatitis: mid-potency steroid (triamcinolone acetonide 0.1%) (Merck).</li>
<li>Weeping areas: hydrocolloid dressing (Merck).</li>
<li>Ulcers: compresses, bland dressings (zinc oxide paste) or hydrocolloids; see wound care (Merck).</li>
<li>Cellulitis: oral antibiotic — cephalosporin or ${dr("cloxacillin")} (Merck).</li>
<li>Avoid multiple/OTC creams (lanolin, topical antibiotics, anaesthetics are sensitisers) (Merck).</li>
<li>Varicose veins: refer for sclerotherapy, ablation or phlebectomy where suitable (MedlinePlus).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Triamcinolone acetonide 0.1% cream/ointment", "Mid-potency steroid", "Merck; not on NEML as skin cream — use betamethasone sparingly or hydrocortisone 1%"],
["White soft paraffin", "Emollient", "NEML; bland"],
["Zinc oxide paste / hydrocolloid", "Ulcers, weeping", "Merck"],
[dr("cloxacillin"), "Cellulitis", "NEML"],
[dr("cefalexin"), "Cellulitis", "Merck: cephalosporins"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Heart failure", "Treat failure; careful compression"],
["Diabetes / arterial disease", "ABPI before compression"],
["After DVT", "Post-thrombotic syndrome — compression"],
["After breast cancer radiotherapy", "Arm involvement possible (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Brown itchy shins, varicose veins, shopkeeper", "Compression, elevation, steroid; vein referral"],
["Worsening rash after many ointments", "Allergic contact dermatitis — stop all, bland emollient, patch test"],
["Weeping ulcer inner ankle", "Ulcer care + compression if pulses good"],
["Both legs red and scaly, afebrile", "Stasis dermatitis — not bilateral cellulitis"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Venous ulcers", "Inner ankle (MedlinePlus)"],
["Cellulitis, superinfection", "Merck"],
["Allergic contact dermatitis", "Topicals (Merck)"],
["Lipodermatosclerosis", "Permanent (MedlinePlus)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review every 2–4 weeks until settled; lifelong compression and skin care; check legs at each visit for early ulcers.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Leg elevation routine (MedlinePlus)", [F.s("3–4 times a day"), F.a, F.e("About 15 minutes each"), F.a, F.e("Feet above heart level"), F.a, F.ok("Plus walking and compression")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy brown scaly lower legs", [F.e("Look for cause: veins, heart, lymph"), F.a, F.d("Pulses good / ABPI normal?"), F.a, F.b([["Yes", F.ok("Compression + elevation + mid steroid")], ["No", F.e("Vascular review before compression")]]), F.a, F.e("Weeping → hydrocolloid; ulcer → wound care; cellulitis → antibiotic")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating bilateral stasis as cellulitis", "Unneeded antibiotics", "Cellulitis is usually unilateral and hot"],
["Compressing ischaemic legs", "Necrosis", "Check pulses/ABPI"],
["Many creams", "Contact allergy", "Simple regimen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pigment causing brown staining?", "Haemosiderin.")}
${qa("Intern/MO", "Core treatment?", "Compression and elevation, plus treating the cause.")}
${qa("Specialist", "Common topical sensitisers in leg dermatitis?", "Lanolin/wool alcohols, topical antibiotics, anaesthetics (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Stasis Dermatitis. Apr 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/dermatitis/stasis-dermatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Stasis dermatitis and ulcers. <a href="https://medlineplus.gov/ency/article/000834.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-4">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. <i>Wkly Epidemiol Rec</i> 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck stasis dermatitis", "<span class='pass'>Read directly</span>", "Apr 2025"],
["MedlinePlus", "<span class='pass'>Read directly</span>", "Compression, elevation"],
["Compression + elevation", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["ABPI threshold", "<span class='unv'>Not read</span>", "General vascular advice"],
["Calculator", "<span class='pass'>Tested</span>", "stasischeck"]], "qc")}` }
]
});
