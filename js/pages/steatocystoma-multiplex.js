/* Steatocystoma multiplex — NEW (batch N-345, 22 Dec 2026). Related: lumps-lipoma-cyst, hidradenitis-suppurativa, acne-rosacea, dermatofibroma, pilomatrixoma, nail-disorders, keratosis-pilaris, sebaceous-hyperplasia, syringoma, bartholin-cyst. Sources (search summaries): MedlinePlus Genetics (KRT17; autosomal dominant; variant of pachyonychia congenita; some without mutation); Cutis review (isotretinoin, tetracyclines, intralesional steroid, minimally invasive procedures); Canadian Family Physician atlas (education; treatment outcomes table); case reports (surgery, laser, cryotherapy, radiofrequency probe, isotretinoin); Dovepress 2026 epidemiology review; PMC6371868, PMC7992486. Appearance, suppurativa variant, isotretinoin caveats, nail check recalled, marked. Calculator: steatocalc. */
registerPage({
id: "steatocystoma-multiplex",
title: "Steatocystoma multiplex",
subtitle: "Multiple small, oily, sebaceous-lined dermal cysts on the chest, axillae and groin, starting at puberty; may be autosomal dominant (KRT17, related to pachyonychia congenita) (via search summary). Via search summary: Management centres on education; Options: isotretinoin, tetracyclines, intralesional steroid for inflamed cysts, and minimally invasive excision (incision and extraction, radiofrequency, laser); Recalled: Yellowish 2–20 mm cysts that drain oily fluid; \"Suppurativa\" variant mimics hidradenitis; Isotretinoin may shrink inflamed lesions but can paradoxically worsen; cysts recur when stopped; Check nails for pachyonychia;",
age: "Adolescents and young adults", specs: ["derm"],
keywords: ["steatocystoma multiplex","multiple cysts chest","oily cysts","KRT17","pachyonychia congenita","sebaceous cysts puberty","steatocystoma suppurativa","cyst extraction","isotretinoin cysts","axillary groin cysts","genetic cysts","hidradenitis mimic"],
related: ["lumps-lipoma-cyst","hidradenitis-suppurativa","acne-rosacea","dermatofibroma","pilomatrixoma","nail-disorders","keratosis-pilaris","sebaceous-hyperplasia","syringoma","bartholin-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dozens of small, smooth yellowish cysts on the chest, armpits or groin starting in the teens — which drain oily fluid when pricked — suggest steatocystoma multiplex: explain it is benign and often inherited, check the nails (pachyonychia congenita), treat inflamed cysts with doxycycline or an intralesional steroid, and offer small-incision extraction or laser for troublesome lesions; isotretinoin is an option but cysts tend to recur.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cysts</h4><p>Many, oily.</p></div>
<div><h4>Where</h4><p>Chest, axillae.</p></div>
<div><h4>Onset</h4><p>Puberty.</p></div>
<div><h4>Gene</h4><p>KRT17.</p></div>
<div><h4>Inflamed</h4><p>Doxycycline.</p></div>
<div><h4>Remove</h4><p>Small incision.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, multiple chest cysts in a teenager are often mistaken for acne; a pinprick releasing oily fluid supports steatocystoma ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; sporadic or familial (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Keratin 17 defect in sebaceous duct lining.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best treatment.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>2–20 mm cysts; may inflame, scar.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Epidermoid cysts, eruptive vellus hair cysts, acne, hidradenitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; biopsy if unsure.</li></ul>
` },

{ id: "staging", title: "Steatocystoma tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="steatocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education; treat inflammation; procedural removal.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")} for inflamed cysts; intralesional steroid; isotretinoin (specialist; pregnancy prevention).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Thick nails, painful soles: pachyonychia congenita — genetics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent abscesses, scars", "Suppurativa variant — dermatology"],["Cosmetic concern many cysts", "Incision/extraction sessions"],["Nail dystrophy", "Pachyonychia evaluation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Inflammation, scarring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Multiple chest cysts", [F.s("Oily content? nails?"), F.a, F.d("Inflamed?"), F.b([["Yes", F.e("Doxycycline/intralesional steroid")], ["No", F.e("Reassure or extract")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called acne", "Wrong treatment", "Check contents"],["Large excisions", "Scars", "Small incisions"],["Missing nails", "Missed syndrome", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "KRT17.")}
${qa("Intern/MO", "Associated syndrome?", "Pachyonychia congenita.")}
${qa("Specialist", "Procedure?", "Mini-incision extraction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus steatocystoma multiplex (via search summary). <a href="https://medlineplus.gov/genetics/condition/steatocystoma-multiplex" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Steatocystoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6371868/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Steatocystoma treatment report (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7992486/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, options", "<span class='warn'>Search summary</span>", "Reviews"],["Variant, caveats", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "steatocalc"]], "qc")}
` }
]
});
