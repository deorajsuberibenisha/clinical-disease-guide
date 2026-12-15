/* Nail disorders: nail changes and what they mean — NEW (batch N-113, 14 Dec 2026).
   Related: paronychia, fungal-skin, psoriasis, clubbing-signs, skin-cancer, anaemia-adult, ckd-adult, hand-injuries.
   Sources read: Merck Manual Professional, Nail dystrophies (biopsy of matrix/bed for inflammatory or malignant disease; Beau lines; koilonychia
   iron deficiency; Lindsay nails 20–50% CKD, also cirrhosis, Crohn, healthy people; Terry nails; melanonychia striata — melanoma features: new
   after middle age, dominant thumb/hallux, rapid growth/darkening, > 3 mm, dystrophy, Hutchinson sign; melanonychia common in children,
   melanoma rare; blue nails from drugs; green nail Pseudomonas; onycholysis — onychomycosis, psoriasis, wet work, drugs; lichen planus urgent),
   Overview of nail disorders, Nail trauma (subungual haematoma, drainage, permanent dystrophy; onychogryphosis; nail biting). Bhutan STG 2024
   (onychomycosis: KOH of nail clipping; psoriasis nail pitting). Marked: nail growth rate, Bhutan context, treatment of green nail (expert/local).
   Ingrown toenail and paronychia covered in paronychia; onychomycosis treatment in fungal-skin. No image used. */
registerPage({
id: "nail-disorders",
title: "Nail disorders (what nail changes mean)",
subtitle: "Nails can show iron deficiency, kidney or liver disease, psoriasis, fungal infection, an old illness — and, rarely, melanoma. A short look at the nails during every exam, and knowing the few patterns that matter, catches these early.",
age: "All ages", specs: ["derm", "medicine"],
keywords: ["nail disorders", "nail changes", "melanonychia", "dark band nail", "koilonychia", "spoon nails", "Beau lines", "onycholysis", "nail pitting", "half and half nails", "Lindsay nails", "Terry nails", "green nail", "subungual haematoma", "nail dystrophy", "Hutchinson sign"],
related: ["fungal-skin", "psoriasis", "clubbing-signs", "skin-cancer", "anaemia-adult", "ckd-adult", "hand-injuries"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A dark nail band with <b>Hutchinson sign, width &gt; 3 mm, single thumb/big toe, or new onset in middle age</b> needs biopsy for melanoma (Merck).${r(1)} Koilonychia → iron deficiency; Lindsay nails in 20–50% of CKD; Beau lines → past illness; pitting → psoriasis (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Dark band</h4><p>Melanoma rules.</p></div>
<div><h4>Spoon</h4><p>Iron.</p></div>
<div><h4>Half-white</h4><p>Kidney.</p></div>
<div><h4>Groove</h4><p>Past illness.</p></div>
<div><h4>Pits</h4><p>Psoriasis.</p></div>
<div><h4>Thick toenail</h4><p>Fungus — KOH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG asks for KOH of nail clippings before treating onychomycosis and notes nail pitting in psoriasis ${r(3)}. Multiple, narrow longitudinal dark bands are common in dark-skinned Bhutanese adults and usually benign ${LB.loc()}. Farmers and cooks with wet hands get onycholysis and chronic paronychia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Nail signs", html: `
${tbl(["Sign", "Meaning", "Source"], [
["Longitudinal melanonychia", "Ethnic, naevus, drug, melanoma", "Merck"],
["Koilonychia", "Iron deficiency", "Merck"],
["Beau lines", "Growth arrest — illness, chemo", "Merck"],
["Pitting, oil spots", "Psoriasis", "Merck"],
["Onycholysis", "Fungus, psoriasis, wet work, thyroid, drugs", "Merck"],
["Lindsay (half-and-half)", "CKD (20–50%)", "Merck"],
["Terry nails", "Cirrhosis, heart failure, diabetes", "Merck"],
["Green nail", "Pseudomonas", "Merck"],
["Clubbing", "Lung, heart, liver disease (see clubbing-signs)", "—"]])}
` },

{ id: "patho", title: "Nail growth", html: `<p>Fingernails grow ~3 mm/month (replace in ~6 months), toenails slower (~12–18 months) ${LB.exp()}. A Beau line's distance from the cuticle dates the illness.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Thick toenail", "Treat empirically", "Confirm with KOH first", "Confirm (Bhutan STG; Merck)"],
["Subungual haematoma > 50%", "Remove nail, repair bed", "Trephine only", "Trephine; unclear benefit of removal (Merck)"]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>All 20 nails: number involved, colour, shape, surface, attachment, folds ${LB.exp()}.</li>
<li>Single-nail changes → local cause (trauma, tumour); all nails → systemic/skin disease (Merck).</li>
<li>Skin, scalp, joints (psoriasis), conjunctival pallor.</li>
</ul>
` },

{ id: "ddx", title: "Dark nail — causes", html: `
${tbl(["Cause", "Clue"], [
["Ethnic melanonychia", "Several nails, stable, dark skin"],
["Subungual haematoma", "Injury, moves distally, purple-black"],
["Fungal (dermatophyte/non-dermatophyte)", "Thick, crumbly"],
["Drugs (hydroxyurea, zidovudine, minocycline)", "Multiple nails (Merck)"],
["Melanoma", "Single, widening, Hutchinson (see skin-cancer)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["KOH / nail clipping", "Suspected onychomycosis (Merck; Bhutan STG)"],
["Hb, ferritin", "Koilonychia"],
["Creatinine, LFT", "Lindsay/Terry nails"],
["Nail matrix biopsy", "Melanoma features, lichen planus (Merck)"],
["X-ray", "Crush injury with haematoma"]])}
` },

{ id: "staging", title: "Nail change tool", html: `
<p>Choose the main nail change and tick features: the tool gives meaning and action (Merck).</p>
<div class="calc" data-calc="nailclue"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause (iron, psoriasis, CKD).</li>
<li>Melanoma features → refer for biopsy (Merck) ${r(1)}.</li>
<li>Onycholysis: trim short, keep dry, gloves (Merck).</li>
<li>Painful subungual haematoma: trephine (Merck) ${r(2)}.</li>
<li>Onychomycosis: see fungal-skin; paronychia/ingrown nail: see paronychia.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Cause-specific: ${dr("ferrous")} for iron deficiency; antifungals per fungal-skin. Nail psoriasis: specialist ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Melanonychia common; melanoma exceedingly rare (Merck)"],
["Dark skin", "Multiple bands usually benign (Merck)"],
["Diabetes, elderly", "Thick toenails — podiatry, foot care " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["55-year-old, new 4 mm band on thumb with fold pigment", "Urgent biopsy referral"],
["Woman with spoon nails and fatigue", "Iron studies"],
["Cook with lifted nails and green colour", "Pseudomonas; keep dry"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Source"], [
["Permanent dystrophy after trauma", "Merck"],
["Missed nail melanoma (late diagnosis)", "Merck"],
["Lichen planus nail loss", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Photograph pigmented bands with a ruler; review 3–6 monthly if not biopsied ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nail change", [F.s("One nail or many?"), F.a, F.b([["One", F.d("Dark band with warning features?")], ["Many", F.e("Systemic/skin disease: iron, CKD, psoriasis")]]), F.a, F.b([["Yes", F.e("Biopsy referral")], ["No", F.e("Trauma, fungus, wart — treat, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling a single new band 'fungus'", "Missed melanoma", "Warning features"],
["Antifungals without KOH", "Wrong diagnosis", "Test first"],
["Ignoring koilonychia", "Missed anaemia", "Check Hb"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Koilonychia suggests?", "Iron deficiency (Merck).")}
${qa("Intern/MO", "Half-and-half nails suggest?", "CKD (20–50%) (Merck).")}
${qa("Specialist", "Melanoma features of melanonychia?", "New in middle age, thumb/hallux, > 3 mm, dystrophy, Hutchinson sign (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Nail dystrophies; Overview of nail disorders. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/nail-disorders/nail-dystrophies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Nail trauma. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/nail-disorders/nail-trauma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (fungal infections, psoriasis).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck nail dystrophies, trauma", "<span class='pass'>Read directly</span>", "Signs, melanoma features"],
["Bhutan STG", "<span class='pass'>Read</span>", "KOH, psoriasis"],
["Growth rates, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "nailclue"]], "qc")}` }
]
});
