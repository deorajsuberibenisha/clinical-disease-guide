/* Keratosis pilaris. NEW disease (batch N-61, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section; NEML 2025 (white soft paraffin, salicylic acid powder (compounding), hydrocortisone 1%
   cream; no urea, lactic acid or tretinoin). Merck Manual Professional, Keratosis Pilaris (Feb 2025: horny follicular plugs; common;
   often autosomal dominant; associated atopic dermatitis, allergic rhinitis, ichthyosis vulgaris, obesity, type 1 diabetes; small
   pointed keratotic follicular papules on lateral upper arms, thighs, buttocks; face in children (keratosis pilaris rubra); worse in
   cold weather; mainly cosmetic, may itch, rarely pustules; treatment often unnecessary; petrolatum + water 1:1 or petrolatum with
   3% salicylic acid; ammonium lactate, urea, 6% salicylic acid gel, tretinoin 0.1%, adapalene 0.1%, tazarotene 0.05%, tacrolimus,
   azelaic acid; avoid acid creams in young children; pulsed-dye / Nd:YAG laser for facial redness). MedlinePlus Encyclopedia,
   Keratosis pilaris (001462, reviewed Nov 2025: harmless, familial, dry skin, eczema; worse in winter; goose-bump rough sandpaper
   bumps on upper arms and thighs, face may mimic acne; moisturisers; urea, lactic, glycolic, salicylic acid, tretinoin, vitamin D
   creams; steroid creams for redness; improvement takes months, recurs if stopped; may fade with age). */
registerPage({
id: "keratosis-pilaris",
title: "Keratosis Pilaris ('Chicken Skin')",
subtitle: "Very common, harmless rough 'goose-bump' spots on the backs of the upper arms, thighs, buttocks and sometimes the cheeks of children, caused by plugs of keratin in hair follicles. It runs in families, goes with dry skin and eczema, and is worse in winter. Moisturisers and gentle peeling creams smooth it; it often fades with age.",
age: "Children, teenagers, young adults", specs: ["derm", "paeds"],
keywords: ["keratosis pilaris", "chicken skin", "rough bumps upper arms", "goose bumps that don't go", "follicular keratosis", "red cheeks bumps child", "keratosis pilaris rubra"],
related: ["eczema", "acne-rosacea", "fungal-skin", "nummular-dermatitis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Keratosis pilaris is a common disorder of keratinisation in which horny plugs fill hair-follicle openings (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Tiny rough pointed bumps, sometimes pink, like sandpaper.</p></div>
<div><h4>Where</h4><p>Outer upper arms, thighs, buttocks; cheeks in children.</p></div>
<div><h4>Associations</h4><p>Eczema, dry skin, ichthyosis, allergic rhinitis.</p></div>
<div><h4>Harmless</h4><p>Cosmetic; treatment optional.</p></div>
<div><h4>Treat</h4><p>Emollient; salicylic/urea/lactic creams; retinoid.</p></div>
<div><h4>Expect</h4><p>Improvement takes months; recurs if stopped.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Reassurance is the main treatment. White soft paraffin (NEML) mixed half-and-half with water works as an emollient; salicylic acid powder (NEML) can be compounded into petrolatum by the pharmacy. Avoid acid creams in young children.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Cause", "Unknown; often autosomal dominant"],
["Associations", "Atopic dermatitis, allergic rhinitis, ichthyosis vulgaris, obesity, type 1 diabetes, dry skin"],
["Season", "Worse in cold, dry weather; better in summer"],
["Course", "Often fades with age"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Keratosis pilaris", [F.s("Inherited tendency + dry skin"), F.a, F.e("Excess keratin plugs follicle openings"), F.a, F.e("Rough pointed papules ± redness")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
<p>Merck and MedlinePlus agree; both note variable, often unsatisfactory response and recurrence after stopping treatment.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Papules", "Small, pointed, keratotic, follicular, skin-coloured or pink (Merck)"],
["Feel", "Rough sandpaper (MedlinePlus)"],
["Face", "Children — can look like acne (keratosis pilaris rubra)"],
["Symptoms", "Usually none; sometimes itch; rarely pustules"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Acne", "Comedones, face/back, teenagers"],
["Folliculitis", "Pustules, tender"],
["Phrynoderma (vitamin A deficiency)", "Malnutrition, night blindness — check diet"],
["Lichen spinulosus", "Grouped spiny papules"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Clinical diagnosis; tests are usually not needed (MedlinePlus). Consider vitamin A status in a malnourished child with widespread follicular papules.</p>` },

{ id: "staging", title: "Options helper", html: `
<div class="calc" data-calc="kpplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; treatment is optional (Merck).</li>
<li>Emollient daily — petrolatum and water 1:1, or petrolatum with 3% salicylic acid (Merck).</li>
<li>Keratolytics: ammonium lactate (lactic acid), urea, 6% salicylic acid gel — not in young children (stinging) (Merck; MedlinePlus).</li>
<li>Retinoids: tretinoin 0.1%, adapalene 0.1%, tazarotene 0.05% (Merck).</li>
<li>Redness: mild steroid cream short course (MedlinePlus); laser for facial redness (Merck).</li>
<li>Continue to maintain results (MedlinePlus).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["White soft paraffin", "Emollient", "NEML"],
["Salicylic acid 3–6%", "Keratolytic", "NEML powder (compounded)"],
["Urea / lactic acid cream", "Keratolytic", "Not on NEML"],
["Tretinoin / adapalene", "Retinoid", "Not on NEML"],
["Hydrocortisone 1%", "Redness/itch", "NEML; short course"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Young children", "Avoid acid creams (Merck)"],
["Atopic patients", "Treat eczema too"],
["Malnourished children", "Exclude phrynoderma"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teen embarrassed by rough upper arms", "Emollient + salicylic/urea; months of use"],
["Toddler with red rough cheeks", "Emollient only; reassure"],
["Malnourished child with widespread bumps and night blindness", "Vitamin A deficiency — see vitamin A page"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Itch", "Occasional"],
["Pustules / folliculitis", "Rare (Merck)"],
["Irritation from acids/retinoids", "Use less often"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>No routine follow-up; review if pustules, uncertainty about diagnosis, or distress.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Where to look", [F.s("Back/outer upper arms"), F.a, F.e("Front of thighs"), F.a, F.e("Buttocks"), F.a, F.e("Cheeks (children)")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rough follicular bumps", [F.d("Malnutrition / night blindness?"), F.a, F.b([["Yes", F.e("Vitamin A deficiency")], ["No", F.ok("Keratosis pilaris: reassure + emollient ± keratolytic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as acne with antibiotics", "No benefit", "Look for comedones"],
["Acid creams on toddlers", "Stinging", "Plain emollient"],
["Promising cure", "Disappointment", "Explain recurrence"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Outer upper arms and thighs.")}
${qa("Intern/MO", "Associated skin condition?", "Atopic dermatitis (also ichthyosis vulgaris).")}
${qa("Specialist", "Laser used for facial redness?", "Pulsed-dye or Q-switched Nd:YAG (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Keratosis Pilaris. Feb 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cornification-disorders/keratosis-pilaris" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Keratosis pilaris. Nov 2025. <a href="https://medlineplus.gov/ency/article/001462.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck keratosis pilaris", "<span class='pass'>Read directly</span>", "Feb 2025"],
["MedlinePlus", "<span class='pass'>Read directly</span>", "Nov 2025"],
["Treatment", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "kpplan"]], "qc")}` }
]
});
