/* Photodermatoses: polymorphous light eruption, solar urticaria, drug/plant photosensitivity, sunburn — NEW (batch N-101, 14 Dec 2026).
   Related: cutaneous-lupus, acute-porphyria, scurvy-pellagra, urticaria, melasma, skin-cancer, vitiligo, acne-rosacea, erythroderma, heat-illness.
   Sources read: Bhutan STG 2024 — no photosensitivity or sunburn section (grep 0). Merck Manual Professional, Photosensitivity (reactions to
   sunlight): causes (idiopathic photodermatoses, drugs/chemicals, genetic e.g. xeroderma pigmentosum, systemic disease e.g. SLE, porphyria,
   pellagra), PLE (most common; 30 min–hours, pruritic papules/vesicles/plaques on exposed skin, spring/summer; diagnosis by history;
   sunscreen, narrowband UVB desensitisation, oral immunosuppressants incl. hydroxychloroquine if disabling), solar urticaria (minutes,
   wheals on exposed skin; H1 blockers, topical steroids, sunscreens, UVB/PUVA desensitisation), phototoxicity (exaggerated sunburn,
   exposed skin only; tetracyclines, thiazides, furocoumarins, coal tar, 5-FU) vs photoallergy (type IV, eczema, may spread; sunscreens,
   aftershave, sulfonamides), phytophotodermatitis, SLE photosensitivity, XP cancer risk, evaluation for SLE/dermatomyositis/porphyria.
   Merck Sunburn: erythema to blisters, cool compresses, NSAIDs, water-based lotions, blistered areas managed like partial-thickness burns,
   prevention. Marked: chronic actinic dermatitis and actinic prurigo points, SPF/reapplication specifics, Bhutan altitude UV (expert/local).
   No image used. */
registerPage({
id: "photodermatoses",
title: "Sun-induced rashes (photodermatoses and photosensitivity)",
subtitle: "Rashes caused or worsened by sunlight: polymorphous light eruption, solar urticaria, drug- and plant-induced reactions, sunburn, and sun-sensitive diseases such as lupus, porphyria and pellagra. The pattern — only on exposed skin, sparing under the chin and behind the ears — gives the diagnosis away; timing and drug history identify the type.",
age: "All ages", specs: ["derm", "medicine"],
keywords: ["photosensitivity", "photodermatosis", "polymorphous light eruption", "polymorphic light eruption", "PLE", "PMLE", "sun allergy", "solar urticaria", "phototoxic", "photoallergic", "phytophotodermatitis", "lime dermatitis", "sunburn", "chronic actinic dermatitis", "actinic prurigo", "drug photosensitivity", "doxycycline sun rash", "xeroderma pigmentosum"],
related: ["cutaneous-lupus", "acute-porphyria", "scurvy-pellagra", "urticaria", "melasma", "skin-cancer", "vitiligo", "acne-rosacea", "erythroderma", "heat-illness"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A rash limited to sun-exposed skin with sharp edges at clothing, sparing the shaded areas (under the chin, behind ears, upper eyelids), is photosensitivity (Merck).${r(1)} <b>Minutes → solar urticaria; hours → polymorphous light eruption or sunburn/phototoxic drug; days with eczema spreading → photoallergy.</b> Always ask about drugs (e.g. ${dr("doxycycline")}, thiazides) and look for lupus, porphyria and pellagra (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Most common</h4><p>Polymorphous light eruption.</p></div>
<div><h4>Within minutes</h4><p>Solar urticaria.</p></div>
<div><h4>Drug sunburn</h4><p>Phototoxic — exposed skin only.</p></div>
<div><h4>Spreads, eczema</h4><p>Photoallergy.</p></div>
<div><h4>Think also</h4><p>Lupus, porphyria, pellagra.</p></div>
<div><h4>Protect</h4><p>Shade, clothing, hat, SPF ≥ 30.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No photosensitivity or sunburn section in the Bhutan STG 2024 ${r(3)}. UV radiation is intense at Bhutan's altitudes and with snow reflection, so sunburn and sun-related rashes are common among farmers, herders, trekkers and visitors ${LB.loc()}. Doxycycline (for scrub typhus/rickettsia), thiazides and sulfonamides are common photosensitisers in Bhutanese practice ${LB.loc()}. Pellagra still occurs with heavy alcohol use and maize-based diets ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Type", "Onset after sun", "Look", "Source"], [
["Polymorphous light eruption (PLE)", "30 min to hours (sometimes days)", "Itchy papules, vesicles, plaques; spring/early summer; improves with repeated exposure", "Merck"],
["Solar urticaria", "Minutes", "Wheals on exposed skin, fade within hours", "Merck"],
["Phototoxic reaction", "Hours", "Exaggerated sunburn, exposed skin only; later pigmentation", "Merck"],
["Photoallergic reaction", "1–3 days", "Eczema; may spread to covered skin", "Merck"],
["Phytophotodermatitis", "Hours–1 day", "Streaks/blotches where plant juice touched + sun; then brown marks", "Merck"],
["Sunburn", "Hours, peak ~24 h", "Erythema → blisters", "Merck"],
["Chronic actinic dermatitis", "Persistent", "Thick eczema on face/neck in older men", LB.exp()],
["Disease-related", "Variable", "Lupus (malar/annular), porphyria (blisters, fragility), pellagra (Casal necklace), XP", "Merck"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Two drug mechanisms (Merck)", [F.b([["Phototoxic", F.e("Drug absorbs UV → free radicals → direct cell damage (anyone, dose-related)")], ["Photoallergic", F.e("UV changes drug into an allergen → type IV immune reaction (few people)")]])])}
<p>PLE is a delayed-type hypersensitivity to UV-altered skin antigens, with failure of normal UV-induced immune suppression (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["PLE prevention", "Sunscreen, avoidance; UVB 'hardening' in spring for severe", "Antihistamines", "Sun protection + topical steroids; refer for hardening if severe"],
["Hydroxychloroquine", "Option for disabling disease", "Rarely used", "Dermatology decision"],
["Sunscreen SPF", "Broad-spectrum", "Any", "Broad-spectrum SPF ≥ 30, reapply every 2 h " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Distribution: face, V of neck, backs of hands and forearms, lower legs; <b>sparing</b> under the chin, behind ears, skin folds, under watch straps (Merck) ${r(1)}.</li>
<li>Ask: time from sun to rash, duration, season, window glass (UVA passes), new drugs and creams, plants (lime, wild parsnip, fig), perfumes, occupation.</li>
<li>Systemic clues: joint pain, mouth ulcers, alopecia (lupus); blisters and fragility on hands, dark urine (porphyria cutanea tarda); diarrhoea and confusion (pellagra).</li>
<li>Children with severe sunburn after little exposure, freckling, early skin cancers → xeroderma pigmentosum.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Airborne contact dermatitis (e.g. Parthenium weed)", "Also affects shaded areas — eyelids, under chin " + LB.exp()],
["Seborrhoeic dermatitis, rosacea", "Not sun-limited; flushing (see acne-rosacea)"],
["Atopic eczema", "Flexures, history"],
["Ordinary urticaria", "Covered skin too (see urticaria)"],
["Melasma", "Brown patches, not inflamed (see melasma)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical PLE, sunburn, obvious drug/plant cause"],
["ANA, anti-Ro, FBC, urine", "Lupus suspected (Merck)"],
["Urine/plasma porphyrins, LFT, hepatitis C, ferritin", "Blisters/fragility (Merck)"],
["Phototesting, photopatch testing", "Specialist — unclear or severe cases (Merck)"],
["Skin biopsy", "Atypical cases"]])}
` },

{ id: "staging", title: "Sun-rash type tool", html: `
<p>Choose the timing and appearance and tick any clues: the tool suggests the most likely type and its treatment (Merck).</p>
<div class="calc" data-calc="photoderm"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All</h4>
<ul>
<li>Shade, especially 10 am–4 pm; hat, long sleeves, sunglasses; broad-spectrum sunscreen SPF ≥ 30 applied generously and reapplied every 2 h and after sweating ${LB.exp()}.</li>
<li>Stop or change a photosensitising drug when possible (Merck) ${r(1)}.</li>
</ul>
<h4>By type (Merck)</h4>
<ul>
<li><b>PLE:</b> moderate-potency topical steroid for flares; oral antihistamine (${dr("cetirizine")}) for itch; severe → dermatology for narrowband UVB hardening in early spring; disabling → short oral ${dr("prednisolone")} or ${dr("hydroxychloroquine")}.</li>
<li><b>Solar urticaria:</b> non-sedating H1 antihistamine daily before sun (higher doses under specialist), sunscreen, clothing; refer if severe.</li>
<li><b>Phototoxic / photoallergic:</b> stop the agent, cool compresses, topical steroid; photoallergy may need oral steroid if widespread.</li>
<li><b>Sunburn:</b> cool compresses, oral NSAID (${dr("ibuprofen")}), water-based moisturiser (e.g. aloe); blisters → treat as partial-thickness burn with sterile dressing; extensive blistering, fever or dehydration → admit (Merck) ${r(2)}.</li>
<li><b>Disease-related:</b> lupus (see cutaneous-lupus), porphyria (see acute-porphyria), pellagra — nicotinamide (see scurvy-pellagra).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("cetirizine"), "Itch, solar urticaria", "10 mg daily (higher by specialist)"],
["Topical steroid (moderate potency)", "PLE, photoallergy", "Short courses on face"],
[dr("ibuprofen"), "Sunburn pain", "First 24–48 h"],
[dr("hydroxychloroquine"), "Severe PLE, lupus", "Eye checks on long-term use"],
[dr("prednisolone"), "Severe flares", "Short course"]])}
<p><b>Common photosensitisers</b> (Merck): tetracyclines (${dr("doxycycline")}), thiazides, sulfonamides (${dr("cotrimoxazole")}), quinolones, NSAIDs, amiodarone, chlorpromazine, isotretinoin, voriconazole, coal tar, perfumes, some sunscreens.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Sunburn prevention; XP if extreme sensitivity (Merck)"],
["Outdoor workers, herders, trekkers at altitude", "High UV — hats, sunglasses, sunscreen " + LB.loc()],
["Darker skin", "Burns less but PLE and drug reactions still occur; pigmentation lasts " + LB.exp()],
["People on doxycycline", "Counsel sun protection at the time of prescribing " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Itchy papules on arms 3 h after first sunny trek of spring", "PLE — topical steroid, protect; will 'harden' over the season"],
["Severe 'sunburn' of hands and face on day 3 of doxycycline", "Phototoxic — protect or switch drug; cool compresses"],
["Hives on forearms within 5 min outdoors", "Solar urticaria — antihistamine, clothing"],
["Butterfly rash + joint pain after sun", "Lupus work-up"],
["Brown streaks on hands after making lime pickle in sun", "Phytophotodermatitis — reassure; fades"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Post-inflammatory pigmentation", "Merck"],
["Infected blisters after severe sunburn", "Merck"],
["Skin cancer with chronic UV damage (very high in XP)", "Merck"],
["Lupus flare after UV exposure", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Recurrent or severe cases: dermatology review and phototesting.</li>
<li>Re-check the drug list at each recurrence.</li>
<li>Lupus/porphyria: follow their pages.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash on sun-exposed skin", [F.d("Systemic features or blisters/fragility?"), F.a, F.b([["Yes", F.e("Lupus / porphyria / pellagra work-up")], ["No", F.d("Onset after sun?")]]), F.a, F.b([["Minutes", F.e("Solar urticaria")], ["Hours", F.e("PLE / sunburn / phototoxic drug")], ["Days, eczema", F.e("Photoallergy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about drugs", "Recurrent reactions", "Drug and cream history"],
["Missing lupus", "Organ disease untreated", "Ask systemic questions; ANA"],
["Sunscreen as the only protection", "PLE and urticaria continue", "Clothing, shade, timing"],
["Forgetting window glass", "UVA through windows/vehicles", "Tinted film, clothing"],
["Calling airborne contact dermatitis PLE", "Continued exposure", "Check shaded areas"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common photodermatosis?", "Polymorphous light eruption (Merck).")}
${qa("Student", "Phototoxic vs photoallergic?", "Phototoxic: dose-related exaggerated sunburn, exposed skin only; photoallergic: immune eczema, can spread (Merck).")}
${qa("Intern/MO", "Name 3 photosensitising drugs.", "Doxycycline/tetracyclines, thiazides, sulfonamides (also quinolones, NSAIDs, amiodarone) (Merck).")}
${qa("Intern/MO", "Rash appears within minutes of sun and fades in hours?", "Solar urticaria (Merck).")}
${qa("Specialist", "Which systemic diseases cause photosensitivity?", "Lupus, dermatomyositis, porphyrias, pellagra, xeroderma pigmentosum (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Photosensitivity. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/reactions-to-sunlight/photosensitivity" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Sunburn. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/reactions-to-sunlight/sunburn" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no photosensitivity section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["Merck photosensitivity, Merck sunburn", "<span class='pass'>Read directly</span>", "Types, drugs, treatment"],
["Chronic actinic dermatitis, SPF details, airborne contact dermatitis, Bhutan UV and drug use", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "photoderm"]], "qc")}` }
]
});
