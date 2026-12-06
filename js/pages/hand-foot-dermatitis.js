/* Hand and foot dermatitis including dyshidrotic eczema / pompholyx. NEW disease (batch N-59, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — eczema/dermatitis covered generally (no pompholyx section); NEML 2025 (white soft paraffin,
   betamethasone dipropionate 0.05%, clobetasol propionate 0.05% (RRH), prednisolone 20 mg, cetirizine, cloxacillin, potassium
   permanganate crystals, methotrexate). Merck Manual Professional, Hand and Foot Dermatitis (Nov 2025: contact (irritant/allergic)
   or atopic; spongiosis → vesicles visible on palms/soles = dyshidrotic dermatitis; pompholyx = coalescent bullae
   (cheiro-/podo-); triggers water, detergents, atopy; ddx tinea (annular), palmoplantar psoriasis (sharp plaques, sterile pustules),
   infections, keratolysis exfoliativa, hand-foot syndrome from chemotherapy; treat cause, avoid allergens/irritants; topical steroids
   by severity; antihistamines; narrow-band UVB or soak PUVA; antibiotics for superinfection; short systemic steroids; ciclosporin,
   mycophenolate, methotrexate long term). MedlinePlus Encyclopedia, Pompholyx eczema (cause unknown; seasonal; stress, allergies,
   dermatitis elsewhere, wet hands, cement/chromium/cobalt/nickel; women more; itchy vesicles on finger sides, palms, soles; biopsy
   or patch testing; moisturisers; antihistamines; topical steroids, immunomodulators). Potassium permanganate soak strength NOT read. */
registerPage({
id: "hand-foot-dermatitis",
title: "Hand & Foot Dermatitis (Pompholyx / Dyshidrotic Eczema)",
subtitle: "Itchy eczema of the hands and feet, often with tiny deep blisters along the sides of the fingers, palms and soles (dyshidrotic eczema); large blisters are called pompholyx. Wet work, detergents, metals like nickel and cement, and an atopic background are the usual drivers. Protect the skin, use plenty of emollient and a strong enough steroid for a short time.",
age: "Adults and adolescents; more often women", specs: ["derm", "medicine"],
keywords: ["hand eczema", "hand dermatitis", "pompholyx", "dyshidrotic eczema", "dyshidrosis", "blisters on fingers", "itchy blisters palms soles", "cheiropompholyx", "housewife hand eczema", "cement dermatitis", "nickel allergy", "wet work"],
related: ["eczema", "fungal-skin", "psoriasis", "occupational-health", "scabies-adult", "rash-approach"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Hand and foot dermatitis is a contact (irritant or allergic) or atopic dermatitis of the hands and/or feet; visible vesicles define dyshidrotic dermatitis and coalescent bullae define pompholyx (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Itchy tiny vesicles on finger sides, palms, soles; scaling, cracks.</p></div>
<div><h4>Triggers</h4><p>Water and detergents, cement/nickel/chromium, stress, atopy.</p></div>
<div><h4>Rule out</h4><p>Tinea (annular edge), palmoplantar psoriasis, scabies.</p></div>
<div><h4>Basic care</h4><p>Gloves, soap substitute, emollient after every wash.</p></div>
<div><h4>Steroid</h4><p>Potent (betamethasone dipropionate) short course; very potent for severe pompholyx.</p></div>
<div><h4>Severe</h4><p>Short oral prednisolone; phototherapy; immunosuppressants via dermatology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG covers eczema generally. NEML: white soft paraffin, betamethasone 0.05%, clobetasol 0.05% (RRH), ${dr("prednisolone")}, ${dr("cetirizine")}, ${dr("cloxacillin")}, potassium permanganate crystals. Common local exposures: cement and construction work (chromium), farming wet work, dishwashing, and nickel in tools. Gloves with cotton liners are cheap protection.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Detail (Merck; MedlinePlus)"], [
["Irritant contact", "Water, detergents, wet work — commonest"],
["Allergic contact", "Nickel, chromium (cement), cobalt, rubber"],
["Atopic", "Personal or family atopy"],
["Dyshidrotic", "Visible vesicles on palms/soles — not related to sweating"],
["Pompholyx", "Vesicles coalesce into bullae; cheiro- (hands), podo- (feet)"],
["Pattern", "Often seasonal; women more"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hand-foot dermatitis", [F.s("Irritant, allergen or atopic tendency"), F.a, F.e("Spongiosis — fluid between keratinocytes"), F.a, F.e("Thick palm/sole skin keeps vesicles intact → visible blisters"), F.a, F.e("Scratching, cracks, infection, thickening")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "View A", "View B", "This guide"], [
["Oral steroids", "Short course for severe disease (Merck)", "Rebound flares on stopping", "Only short; plan maintenance"],
["Patch testing", "If allergy suspected (MedlinePlus)", "Not widely available", "Refer if chronic or occupational"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Vesicles", "Small, deep, itchy, on finger sides, palms, soles"],
["Bullae", "Pompholyx — large, painful"],
["Later", "Peeling, scaling, cracks, thick skin"],
["Infection", "Pus, crusts, pain"],
["Course", "Recurrent, may be seasonal"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (Merck)"], [
["Tinea manuum/pedis", "Annular edge, one hand, toe webs — scraping"],
["Palmoplantar psoriasis", "Sharp plaques, sterile pustules, nail pits"],
["Scabies", "Finger-web burrows, family itch"],
["Herpetic whitlow", "Grouped painful vesicles on one finger"],
["Keratolysis exfoliativa", "Air-filled peeling rings, no fluid blisters"],
["Hand-foot syndrome", "Chemotherapy (capecitabine, 5-FU)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Skin scraping / KOH", "Possible tinea"],
["Patch testing", "Suspected allergy, occupational, chronic (MedlinePlus)"],
["Skin biopsy", "Uncertain — psoriasis vs eczema (MedlinePlus)"],
["Swab", "Secondary infection"]])}
` },

{ id: "staging", title: "Treatment helper", html: `
<div class="calc" data-calc="handderm"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Protect the skin (Merck; MedlinePlus)</h4>
<ul><li>Avoid irritants and allergens: gloves (cotton liners under rubber) for wet work; avoid detergents; soap substitute.</li>
<li>Emollient (white soft paraffin) after every wash and at night; apply to damp skin.</li></ul>
<h4>Medicines</h4>
<ul><li>Topical corticosteroid by severity: potent (betamethasone dipropionate 0.05%) for hands/feet; very potent (clobetasol 0.05%) short course for severe pompholyx (Merck — potency by severity).</li>
<li>Antihistamine (${dr("cetirizine")}, or a sedating one at night) for itch (Merck; MedlinePlus).</li>
<li>Infection: topical or oral antibiotic (${dr("cloxacillin")}) (Merck).</li>
<li>Severe flare: short course of ${dr("prednisolone")} (Merck).</li>
<li>Recurrent severe: dermatology — narrow-band UVB or soak PUVA; ciclosporin, mycophenolate or methotrexate (Merck).</li>
<li>Large blisters: drain with a sterile needle leaving the roof; potassium permanganate soaks are used locally (strength not in sources read — follow local dermatology practice).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["White soft paraffin", "Emollient", "NEML"],
["Betamethasone dipropionate 0.05%", "Potent topical steroid", "NEML 0.05%"],
["Clobetasol propionate 0.05%", "Very potent — severe pompholyx", "NEML (RRH); short course"],
[dr("cetirizine"), "Itch", "NEML"],
[dr("prednisolone"), "Severe flare", "Short course"],
[dr("cloxacillin"), "Infected eczema", "NEML"],
["Potassium permanganate", "Wet soaks for blisters", "NEML crystals; dilution not read"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Construction workers", "Chromium in cement — allergic contact dermatitis (MedlinePlus)"],
["Health workers, cleaners, cooks", "Wet work — irritant dermatitis"],
["Atopic patients", "Higher risk; long-term emollients"],
["On chemotherapy", "Hand-foot syndrome, not eczema"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Mason with cracked, itchy palms for months", "Cement (chromium) — gloves, patch test, potent steroid, emollient"],
["Itchy blisters along fingers every summer", "Dyshidrotic eczema — potent steroid short course, emollient"],
["One-hand scaling with both feet scaling", "'Two feet one hand' tinea — scraping, antifungal"],
["Large painful blisters, can't walk", "Severe pompholyx — clobetasol, short prednisolone, dermatology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Secondary bacterial infection", "Staph — antibiotics (Merck)"],
["Chronic lichenified skin", "Scratching (MedlinePlus)"],
["Loss of work", "Occupational dermatitis"],
["Skin atrophy", "Prolonged potent steroids"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 2 weeks to step down steroid potency; long-term emollient and protection. Refer recurrent, occupational or unresponsive cases for patch testing and phototherapy.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Glove routine", [F.s("Cotton liner"), F.a, F.e("Rubber/nitrile glove for wet work"), F.a, F.e("Change if wet inside"), F.a, F.ok("Emollient after removing gloves")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy hands/feet with vesicles", [F.d("Annular / one-hand / toe-web scaling?"), F.a, F.b([["Yes", F.e("Scraping → tinea")], ["No", F.d("Sharp plaques + pustules?")]]), F.a, F.b([["Yes", F.e("Palmoplantar psoriasis")], ["No", F.ok("Dermatitis: avoid triggers, emollient, steroid by severity")]]), F.a, F.e("Chronic / occupational → patch test")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroid on tinea", "Tinea incognito", "Scrape first if annular"],
["Weak steroid on palms", "No effect through thick skin", "Potent steroid, short"],
["Ignoring work exposure", "Relapse", "Ask about job, gloves, cement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why are vesicles visible on palms but not elsewhere?", "Thick stratum corneum keeps them intact (Merck).")}
${qa("Intern/MO", "Allergen in cement?", "Chromium.")}
${qa("Specialist", "Two phototherapy options?", "Narrow-band UVB; soak PUVA (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Hand and Foot Dermatitis. Nov 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/dermatitis/hand-and-foot-dermatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Pompholyx eczema. <a href="https://medlineplus.gov/ency/article/000832.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "General eczema section"],
["Merck hand and foot dermatitis", "<span class='pass'>Read directly</span>", "Nov 2025"],
["MedlinePlus pompholyx", "<span class='pass'>Read directly</span>", "Triggers, care"],
["Potassium permanganate dilution", "<span class='unv'>Not read</span>", "DermNet page 404"],
["Calculator", "<span class='pass'>Tested</span>", "handderm"]], "qc")}` }
]
});
