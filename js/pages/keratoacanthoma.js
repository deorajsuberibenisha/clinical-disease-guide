/* Keratoacanthoma — NEW (batch N-416, 22 Dec 2026). Related: cutaneous-scc, skin-cancer, actinic-keratosis, benign-skin-growths, chondrodermatitis-nodularis-helicis, oral-growths, lentigo-maligna, porokeratosis, kidney-transplant-adult, lynch-syndrome. Sources (search summaries): StatPearls NBK499931 (statpearls 23861 — growth phases, size, excision 4 mm, Mohs); MSD/Merck Manual Keratoacanthoma (SCC variant, regression, Moss 2019); Kwiek & Schwartz JAAD 2016 (PubMed 26853179 — update); PMC9769584 (2022 review — intralesional 5-FU/MTX 83–100%, no consensus); PMC11291104 (2024 epithelial crateriform tumours — IL-MTX); Tisack Br J Dermatol 2021. Demographics, sites, appearance, risk factors, variants, Muir–Torre, biopsy technique, retinoids, follow-up recalled, marked. Calculator: kacalc. */
registerPage({
id: "keratoacanthoma",
title: "Keratoacanthoma",
subtitle: "StatPearls, MSD Manual, reviews (via search summary): rapid early growth, then stable phase, then spontaneous regression; reaches 1–3 cm (sometimes > 5 cm) within 1–2 months; on border between benign and malignant — reclassified as squamous cell carcinoma keratoacanthoma type (SCC-KA), historically a variant of cutaneous SCC; standard excision treatment of choice for most solitary KAs (4 mm margins); Mohs for perineural invasion; excision gives histological confirmation and avoids scarring from involution; intralesional 5-FU and methotrexate have most data — regression 83–100% in small series; IL-MTX appropriate where excision causes functional/cosmetic defects, not all respond; other options — topical/systemic agents, laser, cryotherapy, PDT; no consensus guidelines on alternatives. Recalled: older fair-skinned adults, sun-exposed skin (face, hands, forearms, legs); dome-shaped flesh-coloured nodule with central keratin-filled crater; risk factors — UV, immunosuppression (transplant), HPV, trauma/tattoos/surgical sites, drugs (BRAF inhibitors, vemurafenib), xeroderma pigmentosum; variants — multiple (Ferguson-Smith, Grzybowski eruptive), giant, subungual (destructive, bone erosion), KA centrifugum marginatum, Muir–Torre syndrome (sebaceous + KA, colorectal cancer); biopsy must include whole lesion or deep wedge with edge (shave insufficient — cannot distinguish SCC); treat as SCC; systemic retinoids (acitretin) for multiple; follow-up for further skin cancers.",
age: "Older adults (50+), fair skin", specs: ["derm","surg","onc"],
keywords: ["keratoacanthoma","rapidly growing skin nodule","crater skin lesion keratin plug","volcano like skin lesion","scc keratoacanthoma type","self healing skin tumour","ferguson smith","muir torre","subungual keratoacanthoma"],
related: ["cutaneous-scc","skin-cancer","actinic-keratosis","benign-skin-growths","chondrodermatitis-nodularis-helicis","oral-growths","lentigo-maligna","porokeratosis","kidney-transplant-adult","lynch-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A dome-shaped skin nodule with a central keratin-filled crater that grows fast over weeks on sun-exposed skin of an older person is a keratoacanthoma — now regarded as a type of squamous cell carcinoma, because it cannot reliably be told apart from SCC; excise it with about 4 mm margins (Mohs for difficult sites) for histology; intralesional methotrexate/5-FU is an option where surgery would be disfiguring; look for multiple lesions, immunosuppression or Muir–Torre syndrome.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Crater nodule.</p></div>
<div><h4>Growth</h4><p>Weeks.</p></div>
<div><h4>Nature</h4><p>SCC type.</p></div>
<div><h4>Treat</h4><p>Excise 4 mm.</p></div>
<div><h4>Alt</h4><p>IL-MTX.</p></div>
<div><h4>Biopsy</h4><p>Not shave.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a rapidly growing crater-like nodule on the face or hands should be fully excised (not shaved or frozen) at district or referral hospitals and sent for histology; intralesional ${dr("methotrexate")} may be used by dermatology for difficult sites ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in fair-skinned populations; rarer in darker skin (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proliferation of hair follicle-derived squamous epithelium (UV, HPV, drugs) with rapid growth followed, in many, by immune-mediated regression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benign self-healing vs malignant SCC variant; observation not advised.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Firm dome nodule, central keratin plug, 1–3 cm.</li><li>Rapid growth over 2–8 weeks, then stable, possible regression.</li><li>Subungual: painful, destructive.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Invasive SCC", "Slower, infiltrative (histology needed)"],["Basal cell carcinoma", "Pearly, telangiectasia"],["Molluscum (giant)", "Umbilicated, children/HIV"],["Prurigo nodule", "Itchy, multiple"],["Merkel cell carcinoma", "Red-violet, no crater"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excisional biopsy or deep wedge including edge.</li><li>Multiple: consider Muir–Torre (sebaceous tumours, colorectal screening).</li></ul>
` },

{ id: "staging", title: "Keratoacanthoma tool", html: `
<p>Enter size and site: the tool suggests treatment.</p>
<div class="calc" data-calc="kacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical excision with ~4 mm margins.${r(1,2)}</li><li>Mohs: face, perineural invasion, recurrence.</li><li>Intralesional ${dr("methotrexate")} or 5-FU when surgery difficult.</li><li>Multiple/eruptive: oral retinoids; review immunosuppression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Intralesional methotrexate: check blood count/renal function in elderly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant recipients: aggressive SCC risk — low threshold.</li><li>BRAF inhibitor therapy: monitor skin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Large nose lesion", "Mohs or IL-MTX"],["Shave biopsy reports 'KA vs SCC'", "Complete excision"],["Multiple lesions, colorectal cancer", "Muir–Torre: genetic testing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local destruction, scarring, metastasis (rare, if true SCC).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Skin checks every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rapidly growing crateriform nodule", [F.s("Excisional biopsy"), F.a, F.d("Surgery feasible?"), F.b([["Yes", F.e("Excise 4 mm / Mohs")], ["No", F.e("Intralesional MTX/5-FU")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for regression", "Missed SCC", "Excise"],["Shave biopsy", "Cannot diagnose", "Deep/excisional"],["Cryotherapy without histology", "Recurrence", "Histology first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical appearance?", "Dome nodule with central keratin crater.")}
${qa("Intern/MO", "Current classification?", "SCC, keratoacanthoma type.")}
${qa("Specialist", "Syndrome with sebaceous tumours?", "Muir–Torre.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Keratoacanthoma (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK499931/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Keratoacanthoma: an update and review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26853179/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Growth, SCC classification, excision, IL-MTX", "<span class='warn'>Search summary</span>", "StatPearls/MSD/reviews"],["Risk factors, variants, Muir–Torre, biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kacalc"]], "qc")}
` }
]
});
