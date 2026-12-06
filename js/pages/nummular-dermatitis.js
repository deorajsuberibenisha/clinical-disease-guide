/* Nummular (discoid) dermatitis. NEW disease (batch N-60, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — eczema covered generally; NEML 2025 (hydrocortisone 1% cream, betamethasone 0.05%, clobetasol 0.05% (RRH),
   white soft paraffin, coal tar solution 20%, cetirizine, cloxacillin). Merck Manual Professional, Nummular
   Dermatitis (Apr 2025: coin-shaped/discoid eczematous lesions; many atopic (nummular atopic dermatitis); non-atopic — bacterial
   colonisation, contact allergy, id reaction; middle-aged/older; erythematous scaly intensely itchy plaques, well- but not sharply
   demarcated, 1–50 lesions, 2–10 cm; extensor limbs, buttocks, trunk; evaluate for atopy, patch test non-atopic; ddx psoriasis
   (sharper), impetigo (yellow crusts), tinea (annular, central clearing); treatment like atopic dermatitis — counselling,
   antipruritics, topical steroids, NB-UVB; dupilumab, calcineurin inhibitors, crisaborole for atopic; systemic immunosuppressants
   rarely). MedlinePlus Encyclopedia, Nummular eczema (000870: cause unknown, atopy/asthma history; worsened by dry skin, irritants,
   temperature change, stress; coin-shaped red itchy scaly lesions on arms/legs, may ooze/crust; biopsy, allergy testing; mild
   hydrocortisone first then stronger; calcineurin creams > 2 years; coal tar for thick areas; wet wraps; lukewarm short baths, no
   soap, bath oil, moisturise damp skin, loose clothing). */
registerPage({
id: "nummular-dermatitis",
title: "Nummular (Discoid) Eczema",
subtitle: "Itchy, coin-shaped patches of eczema, usually on the arms, legs and trunk, often in middle-aged or older people and in those with an atopic background. They can ooze and crust and are easily mistaken for ringworm or psoriasis. Treatment is like other eczema: emollients, no soap, and a strong enough steroid; wet wraps for flares.",
age: "Middle-aged and older adults; atopic people of any age", specs: ["derm", "medicine"],
keywords: ["nummular eczema", "discoid eczema", "nummular dermatitis", "coin shaped rash", "round itchy patches", "oozing patches legs", "eczema mistaken for ringworm", "wet wraps"],
related: ["eczema", "fungal-skin", "psoriasis", "lichen-simplex-chronicus", "hand-foot-dermatitis", "rash-approach"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Nummular dermatitis is skin inflammation with coin-shaped eczematous plaques, often a manifestation of atopic dermatitis (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Round, red, scaly, very itchy patches 2–10 cm; may ooze and crust.</p></div>
<div><h4>Where</h4><p>Extensor arms and legs, buttocks, trunk.</p></div>
<div><h4>Who</h4><p>Middle-aged/older; atopic people.</p></div>
<div><h4>Not ringworm</h4><p>No central clearing; scraping negative.</p></div>
<div><h4>Treat</h4><p>Emollient, soap substitute, topical steroid stepped up as needed.</p></div>
<div><h4>Resistant</h4><p>Wet wraps, phototherapy, dermatology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG covers eczema generally. Discoid eczema is often treated as tinea with antifungal creams or steroid–antifungal mixtures — scrape if unsure. NEML: white soft paraffin, betamethasone 0.05%, clobetasol 0.05% (RRH), ${dr("cetirizine")}, ${dr("cloxacillin")}. Dry winters worsen it — regular emollient.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Atopic form", "Localised atopic dermatitis (nummular atopic dermatitis)"],
["Non-atopic", "Cause unclear — bacterial colonisation, contact allergy, id reaction"],
["Triggers", "Dry skin, irritants, temperature change, stress"],
["Number/size", "1 to about 50 plaques, 2–10 cm"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Discoid eczema", [F.s("Dry skin barrier + atopy / allergen / bacteria"), F.a, F.e("Coin-shaped eczematous inflammation"), F.a, F.e("Itch, scratch, ooze, crust"), F.a, F.e("Chronic lichenified patches if untreated")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Starting steroid strength", "Mild hydrocortisone first (MedlinePlus)", "Potency by severity (Merck)", "Moderate/potent for thick limb plaques"],
["Coal tar", "For thick areas (MedlinePlus)", "Not mentioned (Merck)", "Option where available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Plaques", "Erythematous, scaly, intensely itchy, coin-shaped, well- but not sharply demarcated (Merck)"],
["Wet phase", "Ooze, crust (MedlinePlus)"],
["Dark skin", "Erythema less visible; hyperpigmented, lichenified plaques (Merck)"],
["Distribution", "Extensor limbs, buttocks, trunk"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (Merck)"], [
["Tinea corporis", "Annular, advancing scale, central clearing"],
["Psoriasis", "Sharper border, silvery scale"],
["Impetigo", "Yellow honey crusts first"],
["Contact dermatitis", "Shape follows contact"],
["Mycosis fungoides", "Persistent, unusual — biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Clinical diagnosis", "Usually enough (Merck)"],
["Skin scraping/KOH", "Rule out tinea"],
["Swab", "Crusting, oozing"],
["Patch test", "Non-atopic patients (Merck)"],
["Biopsy", "Doubtful cases (MedlinePlus)"]])}
` },

{ id: "staging", title: "Diagnosis and plan helper", html: `
<div class="calc" data-calc="numcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Skin care: lukewarm short baths, no soap (gentle cleanser), bath oil, emollient on damp skin, loose cotton clothing (MedlinePlus).</li>
<li>Topical steroid — start mild, step up to moderate or potent (betamethasone) if needed (MedlinePlus; Merck).</li>
<li>Wet wraps for flares: emollient or steroid ointment, wet bandage, dry layer over (MedlinePlus).</li>
<li>Coal tar for thick areas (MedlinePlus); calcineurin inhibitor creams (age > 2) for sensitive areas.</li>
<li>Itch: ${dr("cetirizine")} or sedating antihistamine at night.</li>
<li>Infection: ${dr("cloxacillin")} or topical antibiotic.</li>
<li>Resistant/widespread: narrow-band UVB; dupilumab for atopic; rarely systemic immunosuppressants (Merck).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["White soft paraffin", "Emollient", "NEML"],
["Hydrocortisone 1% cream", "Mild start", "MedlinePlus; NEML"],
["Betamethasone dipropionate 0.05%", "Moderate–potent", "NEML"],
[dr("cetirizine"), "Itch", "NEML"],
[dr("cloxacillin"), "Infected plaques", "NEML"],
["Coal tar preparations", "Thick plaques", "MedlinePlus; NEML coal tar solution 20% (compounded)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Dry skin — xerosis care"],
["Atopic children", "Same plan; gentler steroids"],
["Dark skin", "Erythema masked — look for texture and pigment"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Coin patches treated for months with antifungal cream", "Scrape; if negative treat as eczema"],
["Oozing crusted coins on legs", "Swab; antibiotic + steroid; wet wraps"],
["Widespread non-atopic coins", "Patch test for contact allergy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Secondary infection", "Impetiginisation"],
["Post-inflammatory pigment change", "Dark skin"],
["Chronic lichenification", "Untreated"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 2–4 weeks; step down steroid once flat; continue emollient. Discoid eczema tends to recur — keep a flare plan.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Wet wrap steps (MedlinePlus)", [F.s("Apply emollient or steroid ointment"), F.a, F.e("Wet bandage / damp clothing layer"), F.a, F.e("Dry layer on top"), F.a, F.ok("Keep on as advised; repeat")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy coin-shaped patches", [F.d("Central clearing / annular?"), F.a, F.b([["Yes", F.e("Scrape — tinea")], ["No", F.d("Sharp silvery?")]]), F.a, F.b([["Yes", F.e("Psoriasis")], ["No", F.ok("Discoid eczema — emollient + steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antifungal for eczema", "No improvement", "Scrape before treating"],
["Too weak a steroid on limbs", "Persistent itch", "Step up potency"],
["Soap and hot water", "Worse dryness", "Soap substitute, lukewarm"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical size of discoid eczema patches?", "2–10 cm (Merck).")}
${qa("Intern/MO", "How to tell from tinea?", "No central clearing/advancing edge; negative scraping.")}
${qa("Specialist", "Phototherapy used?", "Narrow-band UVB (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Nummular Dermatitis. Apr 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/dermatitis/nummular-dermatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Nummular eczema. <a href="https://medlineplus.gov/ency/article/000870.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "General eczema"],
["Merck nummular dermatitis", "<span class='pass'>Read directly</span>", "Apr 2025"],
["MedlinePlus nummular eczema", "<span class='pass'>Read directly</span>", "Care, wet wraps"],
["Treatment", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "numcheck"]], "qc")}` }
]
});
