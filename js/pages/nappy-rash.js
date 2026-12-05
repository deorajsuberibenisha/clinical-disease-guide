/* Nappy (diaper) rash — napkin dermatitis. NEW disease (batch N-38, 5 Dec 2026).
   Sources read directly: Bhutan STG 2024 §16.2.3 Napkin dermatitis (irritation from plastic pants, soiled diapers, urine and faeces,
   yeast overgrowth; moist glazed sore erythema of inner thighs, genitalia and buttocks SPARING skin folds; miconazole 2% cream for a
   few days; change cloth napkins often and wash well; disposable diapers changed several times a day and at night, not kept overnight;
   wash after every change and use emollient; nappy-free time; zinc barrier creams prevent); Bonifaz et al., Mycopathologia 2016
   (full text: Candida (mostly C. albicans) in 70–92% of children with diaper dermatitis vs < 4% without; secondary candidiasis the
   commonest complication; Candida diaper dermatitis — red scaly plaques with maceration, satellite papules/pustules; KOH shows
   pseudohyphae; nystatin, imidazoles, ciclopirox effective; barrier creams with zinc oxide, petrolatum at every change — counter-
   productive if candidiasis present; short course low-potency steroid such as hydrocortisone only; risk factors include antibiotics);
   Merck — Mucocutaneous candidiasis (2026: infrequent diaper changes, antibiotics, heat and humidity are risk factors).
   NEML 2025: miconazole 2% cream, clotrimazole, nystatin, hydrocortisone 1% cream, zinc oxide powder. */
registerPage({
id: "nappy-rash",
title: "Nappy Rash (Napkin Dermatitis)",
subtitle: "Red, sore skin under the nappy from wetness, urine and stool. Irritant rash spares the skin creases; candida involves the creases with satellite spots. Change nappies often, wash gently, leave nappy-free time, and use a zinc or petroleum barrier at every change. Add an antifungal (miconazole) for candida; a short course of mild hydrocortisone only if very inflamed",
age: "Infants and toddlers (also incontinent adults)", specs: ["paeds", "derm", "neo"],
keywords: ["nappy rash", "diaper rash", "napkin dermatitis", "diaper dermatitis", "irritant diaper dermatitis", "candida nappy rash", "candidal diaper dermatitis", "satellite lesions", "zinc oxide cream", "barrier cream", "miconazole nappy", "incontinence-associated dermatitis", "Jacquet erosive"],
related: ["fungal-skin", "eczema", "ssti-child", "breastfeeding", "child-abuse", "pressure-ulcer"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Nappy rash is the commonest skin problem of babies. Skin kept wet, rubbed and in contact with urine and stool becomes inflamed; yeast (Candida) often joins in (Bhutan STG §16.2.3).${r(1)}</p>
<div class="glance">
<div><h4>Irritant rash</h4><p>Moist, glazed, sore redness of buttocks, inner thighs and genitals — <b>skin folds spared</b> (STG).</p></div>
<div><h4>Candida</h4><p>Red scaly plaques <b>in the folds</b> too, with <b>satellite spots</b> (papules or pustules) at the edge (Bonifaz).</p></div>
<div><h4>Care</h4><p>Change often (day and night), wash gently, pat dry, nappy-free time, barrier cream every change.</p></div>
<div><h4>Antifungal</h4><p><b>Miconazole 2% cream</b> (NEML) for candida; nystatin or clotrimazole are alternatives.</p></div>
<div><h4>Steroid</h4><p>Only mild <b>hydrocortisone 1%</b>, only for a few days, only if very inflamed. Never strong steroids.</p></div>
<div><h4>See again if</h4><p>Blisters, pus, fever, ulcers, rash elsewhere, or no better after treatment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 §16.2.3 covers napkin dermatitis: miconazole 2% cream, frequent changes of cloth napkins (washed thoroughly), disposable nappies changed several times a day and not kept on overnight, washing after every change, emollients, nappy-free time, and zinc barrier creams. NEML 2025 has <b>miconazole 2% cream</b>, <b>clotrimazole</b>, <b>nystatin</b>, <b>hydrocortisone 1% cream</b> and <b>zinc oxide</b>. Avoid plastic pants over cloth napkins and talcum powder. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes and types", html: `
${tbl(["Type", "Features"], [
["Irritant (commonest)", "Convex surfaces red and shiny; folds spared (STG)"],
["Candida", "Folds involved; beefy red with satellite papules/pustules; often after antibiotics; Candida found in 70–92% of children with nappy rash vs < 4% without (Bonifaz)"],
["Seborrhoeic dermatitis", "Greasy salmon-pink plaques in folds; cradle cap on scalp"],
["Bacterial (impetigo, streptococcal)", "Honey crusts, blisters, bright red perianal rash"],
["Other", "Psoriasis, allergic contact dermatitis, zinc deficiency (acrodermatitis enteropathica), Langerhans cell histiocytosis — rare, persistent"]])}
${tbl(["Risk factors", "Source"], [
["Infrequent changes, prolonged wet or soiled nappies, plastic pants", "STG"],
["Diarrhoea", "Common practice"],
["Antibiotics, heat and humidity", "Bonifaz; Merck candidiasis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Nappy rash", [F.s("Wet, occluded skin under the nappy"), F.a, F.e("Skin softens (maceration); friction"), F.a, F.e("Urine + stool enzymes irritate; skin pH rises"), F.a, F.e("Irritant dermatitis"), F.a, F.e("Candida overgrows (secondary infection — commonest complication)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG 2024", "Bonifaz 2016", "This guide"], [
["Antifungal", "Miconazole 2% for a few days", "Nystatin, imidazoles, ciclopirox", "Miconazole (NEML) when candida suspected or rash persists"],
["Barrier cream", "Zinc barrier to prevent", "Zinc oxide/petrolatum every change; counterproductive if candida present", "Barrier for prevention and irritant rash; treat candida first"],
["Nappy type", "Disposable if possible, changed often", "—", "Any nappy, changed often; cloth washed well"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["", "Irritant", "Candida"], [
["Distribution", "Buttocks, genitals, inner thighs; folds spared", "Folds involved"],
["Appearance", "Shiny, glazed red; may erode", "Beefy red, scaly edge, satellite papules or pustules"],
["Mouth", "Normal", "Often oral thrush too"],
["Trigger", "Wet nappies, diarrhoea", "Antibiotics, persistent rash > a few days"]])}
<p>Ask about nappy type and changes, washing products, wipes, diarrhoea, antibiotics, creams used (strong steroids). Look at the mouth, scalp, skin elsewhere, and growth.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Seborrhoeic dermatitis", "Cradle cap, folds, greasy scale"],
["Impetigo / streptococcal perianal disease", "Crusts, blisters, bright red around anus, fever"],
["Psoriasis", "Well-defined plaques, family history, not responding"],
["Acrodermatitis enteropathica (zinc deficiency)", "Rash around mouth and nappy area, diarrhoea, hair loss"],
["Child abuse (burns, bruises)", "Pattern injury, inconsistent history"],
["Herpes simplex, scabies", "Grouped vesicles; burrows and itching elsewhere"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Usually none. If unsure or not responding: skin scraping with <b>KOH</b> for pseudohyphae; swab for culture (bacteria, Candida); zinc level if acrodermatitis suspected (Bonifaz).${r(2)}</p>
${tbl(["Situation", "Test"], [["Pustules, crusts", "Bacterial swab"], ["Persistent despite antifungal", "KOH scraping, culture; consider other diagnoses"], ["Rash + diarrhoea + perioral rash", "Serum zinc"]])}` },

{ id: "staging", title: "Nappy rash helper", html: `
<p>Tick what you see; the tool suggests the type and treatment.</p>
<div class="calc" data-calc="nappyplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Keep it dry</b>: change nappies often, including at night; do not keep a nappy on overnight; nappy-free time each day (STG).${r(1)}</li>
<li><b>Clean gently</b>: lukewarm water at every change; pat dry; avoid soaps, perfumed wipes and talc.</li>
<li><b>Barrier</b>: zinc oxide or petroleum jelly at every change (STG; Bonifaz); emollient.</li>
<li><b>Cloth napkins</b>: change frequently and wash thoroughly; avoid plastic pants (STG).</li>
<li><b>Candida</b>: miconazole 2% cream twice daily on the rash (STG: for a few days; continue until clear) — apply the antifungal first, barrier later once candida is treated (Bonifaz).${r(2)}</li>
<li><b>Very inflamed</b>: add hydrocortisone 1% for a few days only (Bonifaz: low-potency, short course).</li>
<li><b>Oral thrush</b> too: treat the mouth (nystatin suspension) and check the mother's nipples if breastfeeding.</li>
<li><b>Bacterial</b> infection: topical or oral antibiotic per skin infection guidance.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Use", "Notes"], [
["Miconazole 2% cream", "Candida nappy rash (STG)", "Apply thinly; continue a few days after clearing"],
[dr("clotrimazole") + " cream", "Alternative antifungal", "—"],
[dr("nystatin"), "Cream for skin; suspension for oral thrush", "Imidazoles also effective (Bonifaz)"],
["Hydrocortisone 1% cream", "Severe inflammation, short course only", "Never potent steroids under a nappy — skin thinning, striae"],
["Zinc oxide / petroleum jelly", "Barrier at every change", "Prevention and irritant rash"]])}
<p>Twice-daily antifungal application is common practice; STG states only 'for a few days'.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Babies on antibiotics", "Candida rash likely — barrier and early antifungal"],
["Babies with diarrhoea", "Change immediately after each stool"],
["Incontinent adults", "Same principles (incontinence-associated dermatitis); prevent pressure ulcers"],
["Newborns", "Very thin skin — water only; seek review if blisters or pustules (infection)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Rash in the folds with satellite spots after amoxicillin", "Candida — miconazole; barrier after"],
["Rash not improving after a week of miconazole", "Review diagnosis: seborrhoeic, psoriasis, bacterial, zinc deficiency"],
["Parents using a strong steroid cream from a pharmacy", "Stop; explain risks; hydrocortisone 1% only if needed"],
["Punched-out ulcers and nodules", "Severe irritant (Jacquet) dermatitis or other cause — specialist review"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Secondary candidiasis (commonest) or bacterial infection</li><li>Erosions and ulcers in severe irritant dermatitis</li><li>Steroid damage (thinning, striae) from strong creams</li><li>Pain, poor sleep</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Most improve within days of good care. Review if not better after treatment, if blisters, pus, fever or rash elsewhere appear, or if it keeps coming back.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Mild irritant nappy rash", src: "images/diaper-irritant.jpg", mod: "Clinical photograph", ctx: "3-week-old, cloth nappies", loc: "Nappy area", find: "Mild redness on convex skin", interp: "Irritant pattern — folds spared", by: "Dailyboth", page: "https://commons.wikimedia.org/wiki/File:Irritant_diaper_dermatitis.jpg", lic: "CC0" })}
${fig({ title: "Nappy rash complicated by candida", src: "images/diaper-candida.png", mod: "Clinical photograph", ctx: "Infant", loc: "Nappy area", find: "Red rash involving folds with satellite lesions", interp: "Candida — add an antifungal", by: "Elaine C. Siegfried, Adelaide A. Hebert", page: "https://commons.wikimedia.org/wiki/File:DiaperRashCandida.png", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nappy rash", [F.s("Dry care: frequent changes, water, nappy-free time, barrier"), F.a, F.d("Folds involved or satellite spots, or > a few days?"), F.a, F.b([["Yes", F.e("Candida: miconazole 2%; treat oral thrush")], ["No", F.ok("Irritant: continue barrier care")]]), F.a, F.d("Blisters, crusts, fever or no improvement?"), F.a, F.e("Swab, consider bacterial infection, seborrhoeic, psoriasis, zinc deficiency")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Potent steroid creams", "Skin atrophy, striae, worse candida", "Hydrocortisone 1% only, short"],
["Barrier cream over untreated candida", "Counterproductive (Bonifaz)", "Treat candida first"],
["Talc and perfumed wipes", "Irritation, inhalation", "Water and gentle drying"],
["Missing oral thrush", "Re-infection", "Look in the mouth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Skin folds spared or involved in irritant nappy rash?", "Spared.")}
${qa("Intern/MO", "Sign of candida in nappy rash?", "Fold involvement with satellite papules or pustules.")}
${qa("Intern/MO", "Bhutan STG antifungal for napkin dermatitis?", "Miconazole 2% cream.")}
${qa("Specialist", "Persistent nappy and perioral rash with diarrhoea — think of?", "Acrodermatitis enteropathica (zinc deficiency).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §16.2.3 Napkin dermatitis.</li>
<li id="ref-2">Bonifaz A, Rojas R, Tirado-Sánchez A, et al. Superficial mycoses associated with diaper dermatitis. Mycopathologia 2016;181(9–10):671–679. <a href="https://doi.org/10.1007/s11046-016-0020-9" target="_blank" rel="noopener">doi:10.1007/s11046-016-0020-9</a></li>
<li id="ref-3">Candidiasis (mucocutaneous). Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/candidiasis-mucocutaneous" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG §16.2.3", "<span class='pass'>Read directly</span>", "Causes, signs, management"],
["Bonifaz 2016", "<span class='pass'>Read directly</span>", "Full text (PMC5014885)"],
["Merck candidiasis", "<span class='pass'>Read directly</span>", "Risk factors"],
["Miconazole twice daily", "<span class='unv'>Not read</span>", "Frequency not stated in STG; common practice"],
["Seborrhoeic, psoriasis, Jacquet, talc advice", "<span class='unv'>Not read</span>", "Practice knowledge; not in sources read"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "nappyplan"]], "qc")}` }
]
});
