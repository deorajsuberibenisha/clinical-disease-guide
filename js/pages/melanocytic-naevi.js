/* Moles (melanocytic naevi): assessment and when to refer — NEW (batch N-271, 22 Dec 2026). Related: skin-cancer, benign-skin-growths, birthmarks, actinic-keratosis, photodermatoses, albinism, nail-disorders, hyperpigmentation-approach, cancer-screening-adult, uveal-melanoma. Sources: no search run for this topic this batch — content recalled from NICE NG14 Melanoma (2015/2022) and NG12 Suspected cancer referral (weighted 7-point checklist), BAD guidelines for melanoma management (2010/2022), ESMO/EADO melanoma guidelines (2022: ABCDE, dermoscopy), Grob ugly duckling sign (1998), acral melanoma epidemiology in Asia, marked. Calculator: molecalc. */
registerPage({
id: "melanocytic-naevi",
title: "Moles (melanocytic naevi): assessment and when to refer",
subtitle: "Benign proliferations of melanocytes. Most adults have 10–40 moles. They appear in childhood and early adulthood, may evolve slowly, and often fade later in life. Types: junctional (flat, brown), compound (raised, brown), intradermal (raised, skin-coloured, often on the face), congenital naevi (present at birth; large or giant over 20 cm carry a higher melanoma risk), blue naevi, Spitz naevi (children; pink or red dome), halo naevi (white ring), atypical or dysplastic naevi (larger, irregular). Melanoma risk factors: over 100 moles, atypical naevi (atypical mole syndrome), previous melanoma, family history (two or more first-degree relatives), fair skin, red hair, freckling, sunburn history (especially in childhood), sunbed use, immunosuppression, large congenital naevi. Assessing a pigmented lesion: ABCDE: Asymmetry, Border irregularity, Colour variation (several shades, blue-black, regression), Diameter over 6 mm, Evolution (change in size, shape or colour; the most important); \"Ugly duckling\" sign: a lesion that looks different from the patient's other moles; Weighted 7-point checklist (NICE NG12): major features (2 points each): change in size, irregular shape, irregular colour; minor (1 point each): largest diameter 7 mm or more, inflammation, oozing, change in sensation. A score of 3 or more prompts suspected cancer referral; Dermoscopy improves diagnostic accuracy in trained hands (pattern analysis, e.g. atypical network, regression structures, blue-white veil); Acral and nail melanoma (palms, soles, nail bed: a longitudinal pigmented band that widens or with pigment on the nail fold, Hutchinson sign) is the commonest melanoma type in Asian and darker-skinned people and is often diagnosed late. Management: Reassure for typical benign moles; give self-examination advice (monthly) and sun protection (shade, clothing, SPF 30+ broad-spectrum sunscreen, no sunbeds); Urgent suspected cancer referral (2-week wait) for suspicious lesions; do not shave or partially excise suspicious lesions in primary care: excision biopsy with a 2 mm margin by an experienced clinician; Photographic or dermoscopic monitoring for patients with many atypical naevi; Cosmetic removal of benign moles (shave or excision) after confirming benignity; send all removed lesions for histology;",
age: "All ages", specs: ["derm"],
keywords: ["melanocytic naevi","moles assessment","ABCDE melanoma","ugly duckling sign","weighted 7 point checklist","dysplastic atypical naevi","congenital melanocytic naevus","Spitz naevus","acral lentiginous melanoma Asian","nail pigmented band Hutchinson sign","dermoscopy pigmented lesion","melanoma risk factors moles"],
related: ["skin-cancer","benign-skin-growths","birthmarks","actinic-keratosis","photodermatoses","albinism","nail-disorders","hyperpigmentation-approach","uveal-melanoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most moles are benign; assess change (Evolution), ABCDE, the ugly duckling sign and the weighted 7-point checklist (≥ 3 → urgent referral); look at palms, soles and nails (acral melanoma is commonest in Asians); refer suspicious lesions for complete excision — never shave a suspicious mole; teach self-examination and sun protection.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Key</h4><p>Change.</p></div>
<div><h4>ABCDE</h4><p>+ ugly duckling.</p></div>
<div><h4>7-point</h4><p>≥ 3 refer.</p></div>
<div><h4>Asians</h4><p>Acral/nail.</p></div>
<div><h4>Biopsy</h4><p>Excision, 2 mm.</p></div>
<div><h4>Prevent</h4><p>Sun protection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Melanoma is uncommon in Bhutan but acral melanoma (soles, palms, nails) is the typical form and often presents late — examine the feet in anyone with a changing dark patch, and remember the high-altitude UV exposure; refer suspicious lesions to dermatology/surgery for excision ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distinguish the rare melanoma from many benign moles ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benign clonal melanocyte proliferation (BRAF/NRAS mutations); malignant transformation rare.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Population screening; dermoscopy use in primary care.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Uniform colour, symmetry, stable over time (benign).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Seborrhoeic keratosis, dermatofibroma, haemangioma, pigmented BCC, melanoma, lentigo.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy; excision biopsy with histology.</li></ul>
` },

{ id: "staging", title: "Mole assessment tool", html: `
<p>Tick features: the tool calculates the 7-point score.</p>
<div class="calc" data-calc="molecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure, monitor, or refer for excision.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Broad-spectrum sunscreen SPF 30+ (prevention).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: Spitz naevi; large congenital naevi — dermatology follow-up.</li><li>Pregnancy: moles may darken; changing lesions still need assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Enlarging black spot on sole, 60-year-old", "Urgent referral — acral melanoma"],["New pigmented nail band widening", "Refer — subungual melanoma"],["Patient wants shave of irregular mole", "Refer for excision, not shave"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed melanoma; scarring after removal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Self-examination monthly; photo monitoring if many atypical naevi.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pigmented lesion", [F.s("ABCDE, ugly duckling, 7-point"), F.a, F.d("Score ≥ 3 / suspicious?"), F.b([["Yes", F.e("Urgent referral, excision biopsy")], ["No", F.e("Reassure, self-check, sun protection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining soles/nails", "Missed acral melanoma", "Full skin exam"],["Shave of suspicious lesion", "Wrong staging", "Excision"],["Discarding removed moles", "Missed melanoma", "Always histology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most important ABCDE feature?", "Evolution (change).")}
${qa("Intern/MO", "7-point referral score?", "≥ 3.")}
${qa("Specialist", "Commonest melanoma in Asians?", "Acral lentiginous.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG14. Melanoma: assessment and management (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng14" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG12. Suspected cancer: recognition and referral (recalled). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Garbe C, et al. European consensus guideline on melanoma (EADO 2022) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/35570085/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Assessment tools, referral, acral", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "molecalc"]], "qc")}
` }
]
});
