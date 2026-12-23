/* Actinic keratosis — NEW (batch N-254, 22 Dec 2026). Related: skin-cancer, benign-skin-growths, lip-disorders, kidney-transplant-adult, liver-transplant-recipient, albinism, photodermatoses, eczema, immune-checkpoint-inhibitor-toxicity, nail-disorders. Sources: no search run for this topic this batch — content recalled from BAD guidelines for actinic keratosis (de Berker et al., BJD 2017), EDF/EADO European consensus on AK (2024), Cochrane review on AK interventions, ONTRAC trial (nicotinamide, NEJM 2015), marked. Calculator: akcalc. */
registerPage({
id: "actinic-keratosis",
title: "Actinic keratosis",
subtitle: "Actinic (solar) keratoses (AKs) are rough, scaly, pink or skin-coloured papules or plaques on chronically sun-exposed skin (face, scalp in bald men, ears, dorsal hands, forearms) in fair-skinned older adults. They are a marker of UV damage and SCC risk. An individual AK progresses to SCC at about 0.1–1% per year; many regress. Field cancerisation means multiple lesions. Higher-risk features (biopsy or refer): induration, tenderness, rapid growth, bleeding, ulceration, diameter over 1 cm, hyperkeratotic horn, failure to respond, and immunosuppression (organ transplant recipients: high SCC risk). Variants: hypertrophic AK, actinic cheilitis (lip: higher risk), Bowen's disease (SCC in situ: well-demarcated scaly plaque). Management (BAD 2017, EDF/EADO 2024): Sun protection for all; Mild or few lesions: no treatment or emollient is acceptable; Single lesions: cryotherapy (liquid nitrogen); curettage if thick; Field treatment for multiple lesions: 5-fluorouracil cream (5% once or twice daily for 3–4 weeks; or 0.5% with salicylic acid), imiquimod (5% three times a week for 4 weeks, or 3.75%), diclofenac 3% gel (90 days, mild AK), photodynamic therapy (PDT, good cosmesis); Warn about the inflammatory reaction with 5-FU and imiquimod, which is expected; Transplant recipients: frequent surveillance, field treatment, consider nicotinamide 500 mg twice daily (reduced new NMSC in ONTRAC), and review immunosuppression; In darker skin types (most Bhutanese) AKs are uncommon, but high-altitude UV exposure increases risk in fairer-skinned residents.",
age: "Older adults", specs: ["derm"],
keywords: ["actinic keratosis","solar keratosis","field cancerisation","SCC risk actinic keratosis","cryotherapy liquid nitrogen","5-fluorouracil cream","imiquimod","photodynamic therapy","diclofenac gel actinic","actinic cheilitis","Bowen disease","nicotinamide skin cancer prevention"],
related: ["skin-cancer","benign-skin-growths","lip-disorders","kidney-transplant-adult","liver-transplant-recipient","albinism","photodermatoses","eczema","immune-checkpoint-inhibitor-toxicity","nail-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rough scaly spots on sun-damaged skin: AKs; protect from sun; treat single lesions with cryotherapy and fields with 5-FU, imiquimod, diclofenac gel or PDT; biopsy or refer if thick, tender, bleeding, fast-growing or &gt; 1 cm (possible SCC); transplant recipients need close surveillance and nicotinamide.${r(1,2,3)}</p>
<div class="glance">
<div><h4>All</h4><p>Sunscreen.</p></div>
<div><h4>Single</h4><p>Cryotherapy.</p></div>
<div><h4>Field</h4><p>5-FU/imiquimod.</p></div>
<div><h4>Mild</h4><p>Diclofenac/watch.</p></div>
<div><h4>Red flag</h4><p>Biopsy.</p></div>
<div><h4>Transplant</h4><p>Surveil.</p></div>
</div>
${box("bt", "Bhutan note", `<p>AKs are uncommon in darker skin but high-altitude UV is intense in Bhutan — fair-skinned residents, people with albinism and transplant recipients need sun protection and skin checks; refer suspicious lesions to dermatology at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common premalignant lesion in fair skin ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>UV-induced keratinocyte dysplasia (p53 mutations).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether to treat all AKs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rough scaly papules, better felt than seen.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SCC, Bowen's, seborrhoeic keratosis, BCC, discoid eczema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; dermoscopy; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "AK tool", html: `
<p>Enter lesion count and features: the tool suggests treatment.</p>
<div class="calc" data-calc="akcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lesion- or field-directed therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>5-fluorouracil cream; imiquimod cream; diclofenac 3% gel; nicotinamide.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant: aggressive surveillance.</li><li>Albinism: very high risk from childhood.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["20 AKs on bald scalp", "Field therapy (5-FU or PDT)"],["Tender indurated lesion on ear", "Biopsy — exclude SCC"],["Kidney transplant, many AKs", "Dermatology, field therapy, nicotinamide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SCC, treatment reactions, pigment change.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual skin check; more often if immunosuppressed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scaly lesion on sun-exposed skin", [F.s("High-risk features?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Biopsy / refer (SCC?)")], ["No", F.e("Cryotherapy or field therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Freezing an SCC", "Inadequate treatment", "Biopsy atypical"],["Stopping 5-FU at reaction", "Incomplete", "Warn in advance"],["No sun advice", "New lesions", "Prevention"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "AK progresses to?", "SCC.")}
${qa("Intern/MO", "Single lesion treatment?", "Cryotherapy.")}
${qa("Specialist", "Chemoprevention in high risk?", "Nicotinamide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">de Berker D, et al. BAD guidelines for actinic keratosis (2017) (recalled, not searched). <a href="https://onlinelibrary.wiley.com/doi/10.1111/bjd.15107" target="_blank" rel="noopener">BJD</a></li>
<li id="ref-2">European consensus-based guideline on AK (EDF/EADO) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=actinic+keratosis+european+guideline" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Chen AC, et al. Nicotinamide for skin-cancer chemoprevention (NEJM 2015) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa1506197" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk, treatments", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "akcalc"]], "qc")}
` }
]
});
