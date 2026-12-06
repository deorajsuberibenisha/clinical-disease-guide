/* Generalised pruritus (itch), including chronic itch without primary rash. NEW disease (batch N-61, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no pruritus section (scabies, eczema, urticaria sections); NEML 2025 (cetirizine 10 mg, hydroxyzine
   25 mg, calamine powder, hydrocortisone 1% cream, white soft paraffin, gabapentin, permethrin). Merck Manual Professional, Pruritus
   (Aug 2026: dermatologic, systemic, neurogenic mechanisms; history incl. medicines, topicals, family members, occupation, travel;
   ROS for thyroid, iron deficiency, cancer, MS, cholestasis, diabetes; red flags weight loss/fatigue/night sweats, limb weakness or
   numbness, abdominal pain + jaundice, thirst/polyuria/weight loss; drug-induced (IV contrast, vancomycin); biopsy, skin-prick/patch
   tests; CBC, liver, renal, thyroid, cancer evaluation; skin care — lukewarm water, mild soap, emollients, humidify, avoid wool and
   fragrance; topical menthol/camphor, pramoxine, capsaicin, steroid ointments (hydrocortisone 2.5%, triamcinolone 0.1%; < 2 weeks,
   avoid face/folds), tacrolimus; avoid topical benzocaine, diphenhydramine, doxepin (sensitisers); hydroxyzine/doxepin at night;
   second-generation antihistamines by day; biologics; cholestyramine (renal failure, cholestasis, PV), naltrexone (biliary),
   gabapentin (uraemic, after dialysis), difelikefalin; UV phototherapy; older adults — xerotic eczema, cancer concern, sedation
   and falls). MedlinePlus Encyclopedia, Itching (003217: local and generalised causes incl. hepatitis, iron deficiency, kidney,
   liver, pregnancy, drugs — penicillin, sulfonamides, isoniazid, opiates, phenothiazines, vitamin A; home care — short nails, loose
   clothing, lukewarm baths, oatmeal/cornstarch, moisturiser, cold compress, OTC antihistamine, hydrocortisone). */
registerPage({
id: "generalised-pruritus",
title: "Generalised Itch (Pruritus) Without Obvious Rash",
subtitle: "Itching all over is one of the commonest reasons people see a doctor. Usually it comes from dry skin, eczema, scabies or a medicine, but persistent itch without a rash can be the first sign of liver, kidney, thyroid or blood disease, iron deficiency, diabetes or a lymphoma. Look for a cause, treat it, and calm the itch with skin care and antihistamines.",
age: "All ages; especially older adults", specs: ["derm", "medicine"],
keywords: ["pruritus", "itching all over", "generalised itch", "itch without rash", "chronic itch", "elderly itch", "uraemic itch", "cholestatic itch", "itch after bath", "aquagenic pruritus", "itch lymphoma", "dry skin itch", "antihistamine"],
related: ["scabies-adult", "eczema", "urticaria", "ckd-adult", "cirrhosis-adult", "mpn-polycythaemia", "leukaemia-lymphoma", "lichen-simplex-chronicus"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pruritus may come from skin disease, systemic disease or nerve disease; scratching adds secondary changes that can hide the cause (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Dry skin, eczema, scabies, urticaria, drug reactions.</p></div>
<div><h4>No rash?</h4><p>Check liver, kidney, thyroid, CBC/ferritin, glucose; think lymphoma.</p></div>
<div><h4>Red flags</h4><p>Weight loss, night sweats, jaundice, thirst, neuro symptoms.</p></div>
<div><h4>Skin care</h4><p>Lukewarm short baths, mild soap, emollient, avoid wool.</p></div>
<div><h4>Antihistamines</h4><p>${dr("cetirizine")} by day; sedating at night (care in elderly).</p></div>
<div><h4>Avoid</h4><p>Topical benzocaine/diphenhydramine creams — sensitise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG pruritus section. Scabies is common in hostels, monasteries and families — examine contacts. NEML: ${dr("cetirizine")}, hydroxyzine 25 mg, calamine, hydrocortisone 1% cream, white soft paraffin, ${dr("gabapentin")}, ${dr("permethrin")}. Basic tests (CBC, LFT, creatinine, TSH, glucose) are available at district hospitals.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Mechanism", "Examples (Merck; MedlinePlus)"], [
["Dermatologic", "Eczema, urticaria, psoriasis, scabies, lice, dry skin, insect bites"],
["Systemic", "Cholestasis/hepatitis, chronic kidney disease, iron deficiency, thyroid disease, diabetes, polycythaemia vera, lymphoma and other cancers, HIV, pregnancy"],
["Neurogenic", "Multiple sclerosis, neuropathies"],
["Drugs", "Opiates, antibiotics (penicillin, sulfonamides), isoniazid, phenothiazines, IV contrast, vancomycin, vitamin A"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Itch", [F.s("Pruritogens: histamine, IL-4/13/31, neuropeptides, opioids"), F.a, F.e("C-fibre itch neurons → spinal cord → brain"), F.a, F.e("Scratching relieves briefly but amplifies itch centrally"), F.a, F.e("Excoriation, infection, lichenification — more itch")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Sedating antihistamine", "Effective at night (Merck)", "Falls risk in older adults (Merck)", "Night only; low dose in elderly"],
["Topical antihistamine", "OTC creams used", "Sensitise — avoid (Merck)", "Avoid"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Clue"], [
["Night itch, family affected", "Scabies, lice"],
["Legs, winter, older person", "Xerosis / asteatotic eczema (Merck)"],
["After bathing", "Polycythaemia vera"],
["Palms and soles, pregnancy", "Obstetric cholestasis"],
["Jaundice", "Cholestasis"],
["Weight loss, sweats, nodes", "Lymphoma"],
["Only scratch marks", "Systemic or neurogenic cause"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Scabies", "Burrows, family"],
["Urticaria", "Transient wheals"],
["Dermatitis herpetiformis", "Grouped vesicles elbows/buttocks"],
["Delusional parasitosis", "Belief of infestation, specimens brought"],
["Drug eruption", "Timing with a new medicine"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Looks for (Merck)"], [
["CBC with film, ferritin", "Iron deficiency, polycythaemia, lymphoma clues, eosinophilia"],
["Liver tests", "Cholestasis, hepatitis"],
["Creatinine, urea", "Kidney disease"],
["TSH", "Thyroid disease"],
["Glucose / HbA1c", "Diabetes"],
["HIV, hepatitis serology; CXR", "As indicated; cancer screening"],
["Skin scraping, biopsy, patch test", "Uncertain skin lesions"]])}
` },

{ id: "staging", title: "Itch work-up helper", html: `
<div class="calc" data-calc="itchcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Treat the cause (Merck)</h4>
<ul><li>Scabies (${dr("permethrin")} for all contacts), drug withdrawal, iron replacement, thyroid treatment, dialysis optimisation, cholestasis care.</li></ul>
<h4>Skin care (Merck; MedlinePlus)</h4>
<ul><li>Lukewarm, short, infrequent baths; mild soap; emollient (white soft paraffin) after bathing; humidify dry air; cotton clothing; short nails; cold compresses; calamine.</li></ul>
<h4>Topical (Merck)</h4>
<ul><li>Menthol/camphor, pramoxine, capsaicin; steroid ointment for inflamed skin (hydrocortisone 2.5%, triamcinolone 0.1%) for &lt; 2 weeks; avoid on face and folds; avoid topical benzocaine, diphenhydramine, doxepin.</li></ul>
<h4>Systemic (Merck)</h4>
<ul><li>Day: ${dr("cetirizine")}. Night: hydroxyzine (NEML) — sedating; low dose in older adults.</li>
<li>Cholestatic: cholestyramine, naltrexone. Uraemic: ${dr("gabapentin")} after dialysis (low dose, titrate). Polycythaemia vera: cholestyramine, treat PV.</li>
<li>Resistant: UVB phototherapy; biologics for atopic dermatitis or prurigo nodularis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("cetirizine"), "Daytime itch", "NEML"],
["Hydroxyzine 25 mg", "Night itch", "NEML; sedation, falls"],
[dr("gabapentin"), "Uraemic itch", "After dialysis (Merck)"],
["Calamine; hydrocortisone 1%", "Topical relief", "NEML"],
[dr("permethrin"), "Scabies", "Treat contacts"],
["Cholestyramine / naltrexone", "Cholestatic itch", "Specialist; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Xerotic eczema common; severe diffuse itch → consider cancer; avoid daytime sedation (Merck)"],
["Pregnancy", "Obstetric cholestasis — bile acids"],
["CKD / dialysis", "Uraemic pruritus"],
["HIV", "Pruritic papular eruption, scabies, drug reactions"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["75-year-old, itchy legs in winter, dry cracked skin", "Emollients, lukewarm baths; mild steroid for eczema"],
["Itch for 3 months, night sweats, weight loss", "Lymphoma work-up"],
["Dialysis patient itching", "Optimise dialysis; gabapentin after sessions"],
["Whole family itching at night", "Scabies — treat all at once"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Excoriation, infection", "Merck"],
["Lichenification, prurigo", "Chronic scratching"],
["Sleep loss, depression", "Chronic itch"],
["Falls", "Sedating antihistamines in elderly"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review results and response in 2–4 weeks. If no cause found and itch persists, repeat evaluation periodically — itch may precede an underlying disease.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Itch without rash — first tests", [F.s("CBC + ferritin"), F.a, F.e("LFT, creatinine"), F.a, F.e("TSH, glucose"), F.a, F.e("± HIV, hepatitis, CXR")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itch", [F.d("Primary rash?"), F.a, F.b([["Yes", F.e("Diagnose skin disease; biopsy if unclear")], ["No", F.e("Drug review + systemic tests")]]), F.a, F.d("Red flags?"), F.a, F.b([["Yes", F.e("Cancer / organ work-up")], ["No", F.ok("Skin care + antihistamine; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Endless antihistamines without tests", "Missed lymphoma, liver, kidney disease", "Baseline tests in chronic itch"],
["Treating only the patient for scabies", "Reinfestation", "Treat household"],
["Strong sedating antihistamine in elderly by day", "Falls", "Non-sedating by day"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name four systemic causes of itch.", "Cholestasis, CKD, iron deficiency, thyroid disease (also lymphoma, PV, diabetes).")}
${qa("Intern/MO", "Itch after a hot shower with high Hb suggests?", "Polycythaemia vera.")}
${qa("Specialist", "Treatment for uraemic pruritus?", "Gabapentin after dialysis; difelikefalin (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Pruritus. Aug 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/approach-to-the-dermatologic-patient/pruritus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Itching. <a href="https://medlineplus.gov/ency/article/003217.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck pruritus", "<span class='pass'>Read directly</span>", "Aug 2026"],
["MedlinePlus itching", "<span class='pass'>Read directly</span>", "Causes, home care"],
["Causes + skin care", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Drug doses", "<span class='unv'>Not read</span>", "Sources give drugs without doses"],
["Calculator", "<span class='pass'>Tested</span>", "itchcheck"]], "qc")}` }
]
});
