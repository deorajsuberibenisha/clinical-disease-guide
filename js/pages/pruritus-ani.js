/* Pruritus ani (anal itching). NEW disease (batch N-61, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section (haemorrhoids, worm infestation sections exist); NEML 2025 (hydrocortisone 1% cream,
   zinc oxide powder, albendazole 400 mg, clotrimazole, permethrin). Merck Manual Professional, Pruritus Ani (Jan 2025: mostly
   idiopathic and hygiene-related — too little or too much cleaning, wipes, strong soaps; haemorrhoids, mucus, soiling; incontinence
   in young/old with candida; itch–scratch cycle; sensitising topicals; causes table — IBD, haemorrhoids, bacterial, candida,
   pinworms, scabies, atopic dermatitis, perianal carcinoma (Bowen, extramammary Paget), psoriasis, skin tags, antibiotics, foods
   (beer, caffeine, chocolate, hot peppers, milk, nuts, tomato, citrus, spices, vitamin C), sweating, irritants; history, ROS,
   exam incl. DRE, anoscopy; red flags — draining fistula, bloody diarrhoea, large external or prolapsing haemorrhoids, soilage,
   dull thickened skin; pinworm tape test; biopsy/culture uncertain lesions; treat causes; loose clothing; clean with water-moistened
   cotton/soft tissue; avoid soaps/wipes; cornstarch; hydrocortisone acetate 1% ointment QID < 1 week; avoid long-term steroids).
   MedlinePlus, Anal itching – self-care (Apr 2025: spicy foods, caffeine, alcohol, scented paper/soap, diarrhoea, haemorrhoids, STIs,
   antibiotics, yeast, pinworms; gentle cleaning with water, pat dry; hydrocortisone or zinc oxide products; cotton underwear; fibre;
   see doctor for rash/lump, bleeding/discharge, fever, or no improvement in 2–3 weeks). */
registerPage({
id: "pruritus-ani",
title: "Pruritus Ani (Anal Itching)",
subtitle: "Itching around the anus. Most cases come from cleaning habits (too little or too much, wipes, scented soap), moisture, haemorrhoids, certain foods, or in children pinworms. A few are due to skin disease, infection, inflammatory bowel disease or a small skin cancer, so persistent cases need an examination. Gentle water cleaning, keeping dry and a short course of hydrocortisone usually settle it.",
age: "Adults (men more often); children with pinworms", specs: ["surg", "derm", "gi"],
keywords: ["pruritus ani", "anal itching", "itchy bottom", "perianal itch", "itchy anus at night", "pinworm itch", "threadworm", "perianal dermatitis", "anal hygiene", "itchy haemorrhoids"],
related: ["haemorrhoids-adult", "worms-child", "anal-fissure", "perianal-abscess", "fungal-skin", "scabies-adult", "crohns-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most anal itching is idiopathic or hygiene-related; rule out infectious, neoplastic and other treatable causes (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Common causes</h4><p>Hygiene (too little or too much), wipes/soaps, moisture, haemorrhoids, foods.</p></div>
<div><h4>Children</h4><p>Pinworms — night itch, tape test, albendazole for household.</p></div>
<div><h4>Red flags</h4><p>Fistula, bloody diarrhoea, prolapsing piles, soiling, thickened or scaly skin.</p></div>
<div><h4>Care</h4><p>Water cleaning, pat dry, cotton underwear, cornstarch, no wipes.</p></div>
<div><h4>Medicine</h4><p>Hydrocortisone 1% ointment up to 4×/day for &lt; 1 week.</p></div>
<div><h4>See doctor</h4><p>If no better in 2–3 weeks, bleeding, lump, rash.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Pinworm and other worm infestations are common in children — ${dr("albendazole")} (NEML) for the whole household. NEML also has hydrocortisone 1% cream, zinc oxide and ${dr("clotrimazole")}. Spicy food (chillies) and alcohol are common local aggravators — a 2–3 week elimination trial is worthwhile.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Group", "Causes (Merck; MedlinePlus)"], [
["Hygiene", "Residue of stool/sweat; over-cleaning, wipes, strong or scented soap"],
["Anorectal", "Haemorrhoids, skin tags, fissure, fistula, IBD, incontinence/soiling"],
["Infection", "Pinworms, candida, bacterial, scabies, STIs"],
["Skin disease", "Atopic or contact dermatitis, psoriasis, lichen sclerosus, perianal Bowen or Paget disease"],
["Diet/drugs", "Spices, caffeine, beer, chocolate, citrus, milk, nuts, tomatoes, vitamin C; antibiotics"],
["Other", "Sweating, tight synthetic clothing; diarrhoea"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pruritus ani", [F.s("Moisture, residue, irritant or disease"), F.a, F.e("Perianal skin irritation"), F.a, F.e("Itch–scratch cycle; excoriation"), F.a, F.e("Secondary infection; topical sensitisation; thickened skin")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Wipes", "Avoid premoistened wipes (Merck)", "Unscented baby wipes acceptable (MedlinePlus)", "Plain water and soft tissue preferred"],
["Steroid duration", "< 1 week (Merck)", "Follow package (MedlinePlus)", "Short course only"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Clue"], [
["Night itch in a child", "Pinworms"],
["Bleeding, lump", "Haemorrhoids"],
["Red moist rash with satellite spots", "Candida"],
["Dull, thickened, pale skin", "Chronic itch / lichenification — red flag (Merck)"],
["Scaly or crusted patch", "Psoriasis, Bowen, Paget — biopsy"],
["Discharge, opening", "Fistula — IBD"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Perianal abscess", "Pain, swelling, fever"],
["Anal fissure", "Pain on defecation, bleeding"],
["Genital warts", "Warty papules"],
["Lichen sclerosus", "White atrophic figure-of-eight in women"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (Merck)"], [
["Inspection, DRE, anoscopy", "All persistent cases"],
["Sticky-tape test (early morning)", "Pinworms, especially children"],
["Skin scraping", "Candida, tinea"],
["Biopsy / culture", "Lesions of uncertain cause"],
["Glucose", "Recurrent candida"],
["Sigmoidoscopy/colonoscopy", "Bloody diarrhoea, fistula (IBD)"]])}
` },

{ id: "staging", title: "Anal itch helper", html: `
<div class="calc" data-calc="aniitch"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat specific causes: pinworms (${dr("albendazole")} for household), candida (${dr("clotrimazole")}), haemorrhoids, IBD, scabies (Merck).</li>
<li>Stop suspect foods/drinks and irritating topicals for 2–3 weeks (Merck; MedlinePlus).</li>
<li>Clean after stool with water-moistened cotton or soft tissue (or a squeeze bottle); no soap or wipes; pat dry (Merck; MedlinePlus).</li>
<li>Keep dry: loose cotton underwear, light bedclothes, plain cornstarch dusting (Merck).</li>
<li>Hydrocortisone 1% ointment up to 4 times daily for less than 1 week; zinc oxide barrier (Merck; MedlinePlus). Avoid long-term steroids.</li>
<li>Fibre for regular, formed stools (MedlinePlus).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Hydrocortisone 1%", "Short-term itch relief", "NEML; < 1 week (Merck)"],
["Zinc oxide", "Barrier", "NEML powder; MedlinePlus"],
[dr("albendazole"), "Pinworms", "NEML 400 mg; household"],
[dr("clotrimazole"), "Candida", "Topical"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Pinworms (Merck)"],
["Elderly / incontinent", "Soiling, candida (Merck)"],
["Diabetes", "Candida"],
["Anxious / obsessive cleaners", "Over-cleaning — counsel (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-year-old scratching at night, siblings too", "Tape test or empirical albendazole for household"],
["Adult using wet wipes 6 times daily", "Stop wipes; water and pat dry"],
["Persistent scaly perianal patch in older adult", "Biopsy — Bowen/Paget disease"],
["Itch with bloody diarrhoea and fistula", "IBD work-up"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Excoriation, infection", "Merck"],
["Contact allergy to creams", "Merck"],
["Skin thinning", "Prolonged steroid"],
["Missed cancer", "Persistent lesion not biopsied"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 2–3 weeks of self-care; examine (DRE, anoscopy) and biopsy as needed if no improvement (MedlinePlus; Merck).</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Sticky-tape test (Merck)", [F.s("Early morning, before washing"), F.a, F.e("Press clear tape to perianal skin"), F.a, F.e("Stick onto a glass slide"), F.a, F.ok("Look for pinworm eggs under microscope")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anal itch", [F.d("Child / night itch?"), F.a, F.b([["Yes", F.e("Pinworms — albendazole household")], ["No", F.d("Red flags?")]]), F.a, F.b([["Yes", F.e("Examine, anoscopy, biopsy")], ["No", F.ok("Hygiene change, keep dry, short hydrocortisone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term strong steroid", "Atrophy, worse itch", "< 1 week mild steroid"],
["Never examining", "Missed fistula, cancer", "Inspect and DRE"],
["Treating only the child for pinworms", "Reinfection", "Household treatment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in children?", "Pinworms.")}
${qa("Intern/MO", "How long to use hydrocortisone 1%?", "Less than 1 week (Merck).")}
${qa("Specialist", "Two perianal cancers presenting with itch?", "Bowen disease (SCC in situ) and extramammary Paget disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Pruritus Ani (Anal Itching). Jan 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/pruritus-ani-anal-itching" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus. Anal itching – self-care. Apr 2025. <a href="https://medlineplus.gov/ency/patientinstructions/000689.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck pruritus ani", "<span class='pass'>Read directly</span>", "Jan 2025"],
["MedlinePlus self-care", "<span class='pass'>Read directly</span>", "Apr 2025"],
["Hygiene + hydrocortisone", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "aniitch"]], "qc")}` }
]
});
