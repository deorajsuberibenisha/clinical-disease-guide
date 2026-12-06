/* Lichen simplex chronicus (neurodermatitis) and prurigo nodularis. NEW disease (batch N-60, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no LSC section (eczema, lichen planus sections); NEML 2025 (clobetasol 0.05% (RRH), betamethasone
   0.05%, triamcinolone 40 mg/mL injection, white soft paraffin, cetirizine; salicylic acid ointment). Merck Manual Professional,
   Lichen Simplex Chronicus (Apr 2025: secondary to repeated scratching/rubbing; itch–scratch cycle; anxiety, stress, atopy; scrotal/
   vulval LSC from sacral radiculopathy; dry scaling hyperpigmented lichenified plaques at reachable sites — legs, arms, neck, upper
   trunk, genitals; prurigo nodularis related; diagnosis clinical, biopsy vs lichen planus; treat cause; education; high-potency steroid
   (clobetasol ointment) under occlusion overnight; steroid tape; intralesional steroid; oral H1 antihistamines, emollients, topical
   capsaicin). MedlinePlus Encyclopedia, Lichen simplex chronicus (000872: allergies, eczema, psoriasis, anxiety/depression; adults
   and children; sites ankle, wrist, neck, anal, forearm, thigh, knee, elbow; biopsy; steroid cream, numbing medicine, salicylic/
   lactic/urea peeling ointments, occlusive dressings left a week, cotton gloves at night, antihistamines, intralesional steroids,
   antidepressants/tranquillisers if emotional cause, counselling, stress management, behaviour modification). */
registerPage({
id: "lichen-simplex-chronicus",
title: "Lichen Simplex Chronicus (Neurodermatitis)",
subtitle: "A thick, dark, leathery itchy patch of skin created by years of scratching or rubbing the same spot — on the ankle, neck, wrist, forearm or genitals. Itch leads to scratching, scratching to thicker skin and more itch. Breaking the cycle with a strong steroid under a cover, emollients, night-time gloves and stress control clears most patches.",
age: "Adults (mostly); also children", specs: ["derm", "psych"],
keywords: ["lichen simplex chronicus", "neurodermatitis", "thick itchy patch", "leathery skin", "itch scratch cycle", "itchy neck patch", "itchy ankle patch", "scrotal itch", "vulval itch thick skin", "prurigo nodularis", "lichenification"],
related: ["eczema", "lichen-planus", "psoriasis", "anxiety-adult", "lichen-sclerosus", "nummular-dermatitis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lichen simplex chronicus is a chronic dermatitis caused by repeated scratching or rubbing, sustained by the itch–scratch cycle (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Thick, dark, leathery plaque with exaggerated skin lines and scale.</p></div>
<div><h4>Sites</h4><p>Ankle, shin, wrist, forearm, back of neck, genitals, anus — places you can reach.</p></div>
<div><h4>Drivers</h4><p>Atopy, stress/anxiety; genital LSC — sometimes sacral radiculopathy.</p></div>
<div><h4>Treat</h4><p>Stop scratching; clobetasol ointment under occlusion; emollient.</p></div>
<div><h4>Extras</h4><p>Cotton gloves at night, antihistamine, intralesional steroid.</p></div>
<div><h4>Mimic</h4><p>Lichen planus — biopsy if unsure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML: clobetasol 0.05% (RRH), betamethasone 0.05%, triamcinolone 40 mg/mL (intralesional), white soft paraffin, ${dr("cetirizine")}, salicylic acid ointment. Ask about stress, alcohol and family problems — common drivers of habitual scratching.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Nature", "Secondary process — not a primary skin disease"],
["Predisposition", "Atopy, eczema, psoriasis, allergies; anxiety, emotional stress"],
["Genital", "Scrotal/vulval LSC — itch signal from sacral radiculopathy possible"],
["Related", "Prurigo nodularis — thicker, multiple nodules"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Itch–scratch cycle", [F.s("Initial itch (clothing, eczema, stress, nerve)"), F.a, F.e("Rubbing/scratching"), F.a, F.e("Skin thickens (lichenification)"), F.a, F.e("Thick skin itches more"), F.a, F.e("More scratching — cycle continues")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Occlusion", "Plastic wrap overnight with steroid (Merck)", "Moisturising dressings left a week (MedlinePlus)", "Either; avoid prolonged occlusion on genitals"],
["Psychoactive drugs", "Not in Merck", "Antidepressants/tranquillisers if emotional cause (MedlinePlus)", "When anxiety/depression present"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Plaque", "Itchy, dry, scaling, hyperpigmented, lichenified, irregular/oval (Merck)"],
["Itch", "Intense, worse with stress, scratching during sleep (MedlinePlus)"],
["Distribution", "Reachable sites only (spares mid-back) (Merck)"],
["Prurigo nodularis", "Multiple firm itchy nodules"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Lichen planus (hypertrophic)", "Violaceous, flat-topped; oral lacy lines; biopsy (Merck)"],
["Psoriasis", "Silvery scale, sharp edge, nails"],
["Tinea", "Annular, scraping positive"],
["Lichen sclerosus (genital)", "White atrophic plaques"],
["Squamous cell carcinoma", "Non-healing, enlarging — biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Clinical diagnosis", "Usually enough (Merck)"],
["Skin biopsy", "Lichen planus or tumour suspected (Merck; MedlinePlus)"],
["Scraping", "Possible tinea"],
["Patch test", "Suspected contact allergy"],
["Back examination ± imaging", "Genital LSC with radicular symptoms"]])}
` },

{ id: "staging", title: "Treatment plan helper", html: `
<div class="calc" data-calc="lsccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat any trigger: atopy, ill-fitting shoes, radiculopathy (Merck).</li>
<li>Education about the itch–scratch cycle; habit reversal, stress management, counselling (Merck; MedlinePlus).</li>
<li>Thick plaques: clobetasol 0.05% ointment (high potency), under occlusion overnight (Merck).</li>
<li>Small resistant plaques: intralesional triamcinolone (Merck; MedlinePlus).</li>
<li>Emollient (white soft paraffin); salicylic acid, lactic acid or urea ointments for thick scale (MedlinePlus).</li>
<li>Oral antihistamine (${dr("cetirizine")}, or a sedating one at night); cotton gloves at night (Merck; MedlinePlus).</li>
<li>Topical capsaicin (Merck).</li>
<li>Anxiety/depression: treat (MedlinePlus).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Clobetasol propionate 0.05% ointment", "Thick plaques", "NEML (RRH); limit duration"],
["Betamethasone dipropionate 0.05%", "Potent alternative", "NEML"],
["Triamcinolone 40 mg/mL", "Intralesional", "NEML"],
[dr("cetirizine"), "Itch", "NEML"],
["Salicylic acid ointment", "Thick scale", "NEML"],
["White soft paraffin", "Emollient", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Genital LSC", "Lower-potency or short courses; consider radiculopathy (Merck)"],
["Atopic patients", "Higher risk (Merck)"],
["Anxiety/stress", "Address — main driver"],
["Children", "Can occur (MedlinePlus)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Thick dark itchy ankle plaque for years", "Clobetasol under occlusion; gloves at night"],
["Scrotal itching with leathery skin and back pain", "LSC ± sacral radiculopathy — examine spine"],
["Plaque not responding, growing, bleeding", "Biopsy — exclude SCC"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Secondary infection", "Raw areas"],
["Skin atrophy, striae", "Prolonged potent steroids"],
["Permanent pigment change", "Common in dark skin"],
["Sleep loss, distress", "Chronic itch"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 2–4 weeks; taper steroid as the plaque flattens; continue emollient and habit control to prevent relapse.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Break the cycle", [F.s("Cover the patch (occlusion / dressing)"), F.a, F.e("Steroid to calm inflammation"), F.a, F.e("Gloves and short nails at night"), F.a, F.ok("Replace scratching with pressing or cold pack")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thick itchy patch", [F.d("Violaceous / oral lines?"), F.a, F.b([["Yes", F.e("Lichen planus — biopsy")], ["No", F.ok("LSC: steroid under occlusion + habit change")]]), F.a, F.d("Genital?"), F.a, F.e("Gentler steroid; check spine")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Weak steroid on thick plaque", "No response", "High potency + occlusion"],
["Ignoring stress", "Relapse", "Behavioural support"],
["Not biopsying an atypical plaque", "Missed tumour or lichen planus", "Biopsy if unusual"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does LSC spare the mid-back?", "Patients cannot reach it to scratch (Merck).")}
${qa("Intern/MO", "Best topical regimen for a thick plaque?", "High-potency steroid (clobetasol) under occlusion overnight.")}
${qa("Specialist", "Neurological cause of genital LSC?", "Sacral sensory radiculopathy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Lichen Simplex Chronicus. Apr 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/dermatitis/lichen-simplex-chronicus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Lichen simplex chronicus. <a href="https://medlineplus.gov/ency/article/000872.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck LSC", "<span class='pass'>Read directly</span>", "Apr 2025"],
["MedlinePlus LSC", "<span class='pass'>Read directly</span>", "Treatment list"],
["Treatment", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "lsccheck"]], "qc")}` }
]
});
