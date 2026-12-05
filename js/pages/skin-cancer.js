/* Skin cancer — basal cell carcinoma, squamous cell carcinoma, melanoma (adults). NEW page (batch N-29, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional (Nambudiri, full review Mar 2026, updated Oct 2026): Melanoma (risk factors — sunburn,
   tanning/PUVA, family history, >5 atypical or >50 naevi, immunosuppression, giant congenital naevus >20 cm, CDKN2A/BRCA2; ~30% from moles; dark skin
   → nail bed, palms, soles; ABCDE (D >6 mm, E new mole after 30 or changing); types superficial spreading 70%, lentigo maligna 15%, nodular ~5%,
   acral lentiginous 1% but commonest in dark skin, amelanotic; excisional biopsy full dermis with small margin, no radical surgery before histology;
   Breslow to 0.1 mm, ulceration, mitoses; 1-cm margin for <0.8 mm; SLNB for 1.0–4.0 mm and >4 mm, consider 0.8–1.0 or <0.8 with ulceration;
   in situ → excision/Mohs, imiquimod or cryotherapy if not operable; metastatic → immunotherapy first line (PD-1, CTLA-4, LAG-3), BRAF-targeted,
   radiotherapy; 5-y survival 99.6% localised, 73.9% regional, 35.1% distant; mucosal melanoma poor and relatively commoner in Asian people).
   Basal cell carcinoma (commonest; head/neck 80%; pearly border, telangiectasia, central ulcer, crusts and heals; nodular 51%, superficial 34%,
   morpheaform/infiltrative 5–10%; Gorlin, xeroderma pigmentosum, arsenic, transplant; low-risk vs high-risk features; excision, curettage,
   imiquimod/5-FU, cryo, PDT; Mohs for high risk; vismodegib/sonidegib, cemiplimab). Squamous cell carcinoma (second commonest; actinic keratosis,
   leukoplakia, burn scars; more metastasis than BCC; high-risk head/neck/hands/feet/anogenital; excision 4–6 mm margins low risk, Mohs high risk;
   radiotherapy; aggressive features >2 cm, >2 mm deep, perineural, ear/lip; 5-y survival ~98%). NICE NG12 §1.7 (weighted 7-point checklist ≥3 →
   suspected cancer referral; dermoscopy suggesting melanoma; nodular melanoma; SCC suspected-cancer referral; BCC non-urgent unless site/size).
   Bhutan STG: only mention as cause of fungating wounds (palliative). NEML 2025: fluorouracil injection only (no topical 5-FU/imiquimod found). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "skin-cancer",
title: "Skin Cancer — Basal Cell, Squamous Cell, Melanoma",
subtitle: "Biopsy the non-healing sun-exposed sore and the changing mole; in South Asian skin look at palms, soles, nails and mucosa for melanoma",
age: "Adult", specs: ["derm", "onc", "surg"],
keywords: ["skin cancer", "melanoma", "basal cell carcinoma", "BCC", "rodent ulcer", "squamous cell carcinoma", "SCC skin", "Marjolin ulcer", "actinic keratosis", "ABCDE", "7-point checklist", "acral lentiginous melanoma", "subungual melanoma", "Breslow thickness", "sentinel node", "Mohs surgery", "xeroderma pigmentosum", "non-healing ulcer", "mole change", "keratinocyte cancer"],
related: ["cancer-warning-adult", "lumps-lipoma-cyst", "burns-adult", "palliative-care", "oral-lesions", "eyelid-disorders", "lymphnode-adult", "vitiligo", "leprosy"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Basal cell carcinoma (BCC) is the commonest skin cancer — slow, locally destructive, rarely spreads. Squamous cell carcinoma (SCC) is second and can metastasise. Melanoma is &lt;2% of skin cancers but causes most skin-cancer deaths ${r(1)} ${r(2)} ${r(3)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Non-healing lesion on sun-exposed skin; pearly nodule; ulcer in a burn scar; mole that changes (ABCDE) ${r(1)} ${r(2)} ${r(3)}.</p></div>
<div><h4>Refer</h4><p>7-point checklist ≥3, suspected SCC or nodular melanoma → suspected-cancer pathway; BCC → routine unless site/size worrying ${r(4)}.</p></div>
<div><h4>Diagnose</h4><p>Excision biopsy (full dermis, small margin) — never radical surgery before histology ${r(1)}.</p></div>
<div><h4>Prognosis</h4><p>Melanoma 5-year survival 99.6% localised vs 35% distant — early excision saves lives ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG mentions skin cancers only as a cause of fungating wounds; the NEML 2025 lists fluorouracil injection but no topical 5-FU or imiquimod ${r(5)}. High-altitude UV exposure and outdoor farming work raise sun damage ${LB.loc()} ${LB.exp("LOCAL INCIDENCE NOT FOUND")}. In darker skin, check soles, palms, nail beds and the mouth for melanoma, and burn/chronic-ulcer scars for SCC ${r(1)} ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Typical look", "Behaviour"], [
["BCC — nodular (51%)", "Pearly, translucent nodule, telangiectasia, rolled edge, central ulcer that crusts and 'heals' " + r(2), "Local destruction; metastasis rare " + r(2)],
["BCC — superficial (34%)", "Pink scaly plaque on trunk, mistaken for psoriasis/eczema " + r(2), "Low risk"],
["BCC — morpheaform/infiltrative (5–10%)", "Flat scar-like plaque, vague border " + r(2), "High risk — deep invasion, recurrence"],
["SCC", "Red scaly/crusted papule or plaque → nodule, warty, ulcerates; arises in actinic keratosis, leukoplakia, burn scar " + r(3), "Can metastasise to nodes " + r(3)],
["Melanoma — superficial spreading (70%)", "Flat irregular plaque, variegated colours " + r(1), "Radial then vertical growth"],
["Melanoma — lentigo maligna (15%)", "Older adults, face; irregular brown macule " + r(1), "In situ phase long"],
["Melanoma — nodular (~5%)", "Dark (or pink) rapidly growing nodule " + r(1), "Deep early"],
["Melanoma — acral lentiginous (1%)", "Palms, soles, under nails " + r(1), "Commonest type in dark skin"],
["Mucosal melanoma", "Mouth, nose, anorectal, genital " + r(1), "Poor prognosis; relatively commoner in Asian people"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Skin cancer causes", [F.s("UV radiation (childhood sunburns → BCC/melanoma; cumulative sun → SCC)"), F.a, F.s("Mutations: Hedgehog/PTCH1 (BCC), TP53 (SCC), BRAF / C-kit (melanoma)"), F.a, F.s("Extra risk: immunosuppression, arsenic, burn scars, xeroderma pigmentosum, Gorlin, family history"), F.a, F.e("Depth of invasion predicts spread (Breslow in melanoma)")])} <p>${r(1)} ${r(2)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Spotting melanoma", "Merck/US: ABCDE (diameter &gt;6 mm) " + r(1) + "; NICE: weighted 7-point checklist (≥7 mm scores 1) " + r(4)],
["Melanoma margins", "1 cm for &lt;0.8 mm; thicker lesions wider — exact widths debated " + r(1)],
["Positive sentinel node", "Surveillance imaging preferred over completion lymph node dissection, with exceptions " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>ABCDE</b>: Asymmetry, irregular Border, Colour variation, Diameter &gt;6 mm, Evolution (new mole after 30 or changing) ${r(1)}.</li>
<li>Other melanoma red flags: enlargement, surface change, bleeding, ulceration, itching, tenderness; satellite nodules; sometimes nodes before the primary is seen ${r(1)}.</li>
<li>BCC: 80% head and neck; painless; may itch, crust or bleed repeatedly ${r(2)}.</li>
<li>SCC: any non-healing lesion on sun-exposed skin; high-risk sites head, neck, hands, feet, anogenital; lip/ear lesions aggressive ${r(3)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 64-year-old farmer has a pearly nodule beside the nose for 2 years that crusts and bleeds, then "heals". → Nodular BCC on a high-risk (facial) site: non-urgent referral, consider faster if close to eye; Mohs or excision with margin control ${r(2)} ${r(4)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Lesion", "Clue"], [
["Seborrhoeic keratosis", "'Stuck-on', warty, older people " + LB.exp("STANDARD")],
["Benign naevus", "Symmetric, uniform colour, stable " + r(1)],
["Actinic keratosis", "Rough scaly patch on sun-damaged skin — SCC precursor " + r(3)],
["Pyogenic granuloma", "Rapid bleeding red nodule — amelanotic melanoma mimic " + LB.exp("STANDARD")],
["Subungual haematoma / fungal nail", "Trauma history; grows out — versus melanoma streak " + LB.exp("STANDARD") + " " + P("fungal-skin", "Fungal skin")],
["Chronic ulcer (venous, leprosy, diabetic)", "Biopsy if not healing or edges heap up " + r(3)],
["Psoriasis / eczema patch", "Superficial BCC mimic " + r(2)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Whole-skin and lymph node examination; dermoscopy if trained ${r(1)}.</li>
<li><b>Biopsy</b>: excisional for suspected melanoma (full dermis, slightly beyond edges); broad shave or several samples for large facial lesions; punch/incisional for BCC/SCC ${r(1)} ${LB.exp("BCC/SCC BIOPSY TYPE STANDARD")}.</li>
<li>Melanoma histology report: Breslow thickness (0.1 mm), ulceration, mitoses, margins, microsatellites, perineural/lymphovascular invasion ${r(1)}.</li>
<li>Staging for advanced melanoma: FBC, LDH, liver tests; chest X-ray, CT, PET ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Skin lesion checklist and risk", html: `<div class="calc" data-calc="skinca"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Melanoma ${r(1)}</h3>
<ul>
<li>Wide local excision: 1-cm margin for &lt;0.8 mm thick; wider for thicker tumours.</li>
<li>Sentinel node biopsy: Breslow 1.0–4.0 mm or &gt;4 mm without palpable nodes; consider for 0.8–1.0 mm or thinner with ulceration/high mitoses.</li>
<li>Clinically involved nodes → node dissection. In situ: excision/Mohs; imiquimod or cryotherapy if surgery not possible.</li>
<li>Metastatic: immune checkpoint inhibitors first line; BRAF-targeted drugs if mutated; radiotherapy; oncology-led ${LB.exp("AVAILABILITY IN BHUTAN — REFER ABROAD")}.</li>
</ul>
<h3>BCC ${r(2)}</h3>
<ul>
<li>Low risk (trunk/limbs &lt;2 cm, well defined, primary, nodular/superficial): excision, curettage and electrodesiccation; topical imiquimod or 5-FU, cryotherapy, PDT (more recurrence, better cosmesis).</li>
<li>High risk (face/hands/feet/genitals any size, ≥2 cm elsewhere, poorly defined, recurrent, aggressive subtype, perineural, immunosuppressed, prior radiotherapy): Mohs or margin-controlled excision.</li>
<li>Advanced: vismodegib/sonidegib; cemiplimab.</li>
</ul>
<h3>SCC ${r(3)}</h3>
<ul>
<li>Excision with 4–6 mm clear margins (low risk); Mohs/wider margins for high risk; lip lesions must be excised.</li>
<li>Radiotherapy adjuvant or if not operable; PD-1 inhibitors for advanced disease. Follow closely — metastasis risk.</li>
</ul>
<h3>Prevention ${r(1)}</h3>
<p>Sun avoidance at midday, hats and clothing, sunscreen; treat actinic keratoses; teach self-examination to high-risk people.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Imiquimod (topical)", "Superficial BCC; melanoma in situ if not operable " + r(1) + " " + r(2), "Not found"],
["5-fluorouracil (topical)", "Superficial BCC/SCC in situ, actinic keratosis " + r(2) + " " + r(3), "Injection only " + r(5)],
["Vismodegib / sonidegib", "Advanced BCC " + r(2), "Not found"],
["PD-1 inhibitors (pembrolizumab, nivolumab, cemiplimab)", "Metastatic melanoma, advanced SCC/BCC " + r(1), "Not found"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Dark/brown skin:</b> melanoma rarer but often acral or mucosal and found late ${r(1)}.</li>
<li><b>Transplant recipients / immunosuppressed:</b> much higher SCC and melanoma risk — yearly skin checks ${r(1)} ${r(3)} ${P("kidney-transplant-adult", "Kidney transplant")} ${LB.exp("YEARLY INTERVAL STANDARD")}.</li>
<li><b>Albinism, xeroderma pigmentosum:</b> very high risk from childhood ${r(2)} ${LB.exp("ALBINISM NOT IN SOURCE")}.</li>
<li><b>Pregnancy:</b> moles often darken uniformly; pregnancy does not cause melanoma — still biopsy suspicious change ${r(1)}.</li>
<li><b>Children:</b> melanoma very rare; mainly in giant congenital naevi ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Ulcer in an old burn scar with heaped edge", "Biopsy edge — Marjolin (SCC) " + r(3) + " " + P("burns-adult", "Burns")],
["Black streak along a toenail, widening", "Refer for nail matrix biopsy — subungual melanoma " + r(1) + " " + LB.exp("BIOPSY SITE STANDARD")],
["Enlarged groin node, no skin lesion found", "Look at soles, nails, anorectum, genitals — occult melanoma " + r(1)],
["Elderly patient, large BCC near the eye", "Urgent/expedited referral due to site " + r(4)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Local tissue destruction (eye, nose, ear), nodal and distant metastasis (SCC, melanoma), recurrence after incomplete excision, fungating wounds needing palliative care ${r(1)} ${r(2)} ${r(3)} ${P("palliative-care", "Palliative care")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Melanoma: regular skin and node checks; patients at higher risk of second melanoma ${r(1)} ${LB.exp("SCHEDULE NOT IN SOURCE")}.</li><li>SCC: close follow-up for recurrence and nodes ${r(3)}.</li><li>BCC: check for new lesions — sun-damaged skin forms more ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Use the dermoscopy/clinical images in the Merck pages (references) for teaching.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspicious skin lesion", [F.s("History of change, sun, scars, immunosuppression"), F.a, F.s("Examine all skin + nodes; 7-point checklist / ABCDE"), F.a, F.d("Pigmented lesion score ≥3, nodular, or suspected SCC?"), F.a, F.b([["Yes", F.s("Suspected-cancer referral; excision biopsy")], ["BCC", F.s("Non-urgent referral (faster if face/large)")]]), F.a, F.e("Histology → margins, SLNB, oncology as needed")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating a 'non-healing ulcer' with repeated antibiotics", "Delayed SCC/BCC diagnosis", "Biopsy persistent lesions " + r(3)],
["Shave/cautery of a suspicious mole", "No Breslow depth", "Excision biopsy " + r(1)],
["Not looking at feet and nails in dark skin", "Missed acral melanoma", "Full skin exam " + r(1)],
["Reassured when BCC 'heals'", "It crusts and heals cyclically", "Biopsy " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Minimum score on the weighted 7-point checklist for suspected-cancer referral?", "3 or more.")}
${qa("Intern/MO", "Commonest melanoma type in people with dark skin?", "Acral lentiginous melanoma.")}
${qa("Registrar", "Most important prognostic measure in primary melanoma?", "Breslow thickness (with ulceration, mitoses).")}
${qa("Specialist", "When is sentinel node biopsy recommended?", "Breslow 1.0–4.0 mm or &gt;4 mm without clinical nodes; consider 0.8–1.0 mm or thinner with ulceration.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Melanoma. Full review Mar 2026, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cancers-of-the-skin/melanoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Basal cell carcinoma. Mar 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cancers-of-the-skin/basal-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Squamous cell carcinoma. Mar 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cancers-of-the-skin/squamous-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">NICE. Suspected cancer: recognition and referral (NG12), section 1.7 Skin cancers. <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-5">Ministry of Health, Bhutan. Standard Treatment Guidelines; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck melanoma/BCC/SCC", "<span class='pass'>Read</span>", "2026"], ["NICE NG12 §1.7", "<span class='pass'>Read</span>", "—"], ["NICE NG14 melanoma", "<span class='unv'>Not read</span>", "Follow-up schedule marked"], ["Bhutan incidence", "<span class='unv'>Not found</span>", "Marked"]], "qc")}` }
]
});
})();
