/* Cutaneous squamous cell carcinoma — NEW (batch N-377, 22 Dec 2026). Related: skin-cancer, actinic-keratosis, albinism, kidney-transplant-adult, photodermatoses, wounds, lip-disorders, oral-lesions, radiation-therapy-toxicity, immune-checkpoint-inhibitor-toxicity. Sources (search summaries): European consensus-based interdisciplinary guideline for invasive cSCC, update 2023 (EADO/EDF/ESTRO; Eur J Cancer 2023 — surgery with margin control, RT if inoperable, adjuvant RT evidence, cemiplimab first-line systemic, cetuximab second-line); 2026 update record (adjuvant cemiplimab via tumour board). Risk factors, appearance, high-risk features, margins, follow-up recalled, marked. Calculator: csccalc. */
registerPage({
id: "cutaneous-scc",
title: "Cutaneous squamous cell carcinoma",
subtitle: "EADO/EDF/ESTRO guideline 2023 (via search summary): first-line treatment is surgical excision with postoperative margin assessment or micrographically controlled (Mohs) surgery; re-excise positive margins when feasible; radiotherapy for patients unsuitable for surgery; adjuvant radiotherapy has not shown clear benefit after clear margins even with high-risk features; anti-PD-1 (cemiplimab) is first-line systemic therapy for locally advanced or metastatic disease not curable by surgery or radiotherapy, cetuximab combinations second-line. Recalled: second commonest skin cancer; sun-exposed skin of older fair-skinned people, outdoor workers, high altitude UV; also chronic wounds/burn scars (Marjolin ulcer), immunosuppression (transplant — 65–250× risk), HPV, arsenic, xeroderma pigmentosum, albinism; scaly, crusted, tender, growing nodule or non-healing ulcer; precursors — actinic keratosis, Bowen disease; high-risk — > 2 cm, depth > 6 mm, poor differentiation, perineural invasion, ear/lip, immunosuppression, recurrence; margins about 4–6 mm (wider for high risk); examine regional nodes; sun protection; yearly skin checks;",
age: "Older adults; transplant recipients; people with albinism", specs: ["derm","onc","surg"],
keywords: ["cutaneous squamous cell carcinoma","skin SCC","cSCC","squamous skin cancer","Marjolin ulcer","Bowen disease","keratoacanthoma","non-healing ulcer cancer","Mohs surgery","cemiplimab","albinism skin cancer","transplant skin cancer"],
related: ["skin-cancer","actinic-keratosis","albinism","kidney-transplant-adult","photodermatoses","wounds","lip-disorders","oral-lesions","radiation-therapy-toxicity","immune-checkpoint-inhibitor-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A scaly, crusted, tender lump or a sore that will not heal on sun-exposed skin (face, ears, lips, hands) — or in an old burn scar or chronic ulcer — in an older person, someone with albinism or an organ-transplant recipient may be squamous cell carcinoma; biopsy it, remove it completely with a margin of normal skin (Mohs surgery for difficult sites), check the nearby lymph nodes, use radiotherapy if surgery is not possible, and refer advanced cases for immunotherapy, plus lifelong sun protection and skin checks.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Scaly, growing, sore.</p></div>
<div><h4>Where</h4><p>Sun skin, scars.</p></div>
<div><h4>Risk</h4><p>Transplant, albinism.</p></div>
<div><h4>Treat</h4><p>Excision + margin.</p></div>
<div><h4>Inoperable</h4><p>Radiotherapy.</p></div>
<div><h4>Advanced</h4><p>Cemiplimab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude UV exposure, farming outdoors and people with albinism raise risk; biopsy any non-healing ulcer in a burn scar, provide sunscreen and hats to people with albinism, and refer to dermatology/surgery at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising incidence; metastasis in about 2–5% overall, higher in high-risk tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>UV-induced keratinocyte mutations (TP53); immunosuppression and chronic inflammation promote growth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of adjuvant radiotherapy and adjuvant immunotherapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Keratotic nodule, plaque or ulcer; tender; rapid growth.</li><li>Lip, ear, scalp, hand; Marjolin ulcer in scars.</li><li>Palpable regional nodes in advanced disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Basal cell carcinoma, keratoacanthoma, actinic keratosis, amelanotic melanoma, wart, pyoderma, cutaneous TB.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy (incisional/excisional) with histology for depth, differentiation, perineural invasion.</li><li>Node ultrasound/FNA if palpable; CT/MRI for advanced or perineural spread.</li></ul>
` },

{ id: "staging", title: "cSCC tool", html: `
<p>Enter features: the tool estimates risk and suggests management.</p>
<div class="calc" data-calc="csccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Excision with margin assessment (≈ 4–6 mm; wider for high risk) or Mohs.${r(1,2)}</li><li>Re-excise involved margins.</li><li>Radiotherapy if inoperable or after incomplete excision.</li><li>Nodal disease: lymph node dissection ± RT.</li><li>Advanced: cemiplimab (MDT).</li><li>Transplant: reduce immunosuppression (consider mTOR inhibitor).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cemiplimab (specialist); sunscreen; treat precursor lesions (5-fluorouracil, cryotherapy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Albinism: start skin checks in childhood; sun protection.</li><li>Transplant recipients: 6–12-monthly skin checks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcer in 20-year-old burn scar", "Biopsy — Marjolin ulcer"],["Ear SCC 2.5 cm with perineural invasion", "Wide excision/Mohs, MDT, consider RT"],["Frail 90-year-old with cheek SCC", "Radiotherapy or simple excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local destruction, recurrence, nodal and distant metastasis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months for 2 years (high risk), then yearly; self-examination.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspicious skin lesion", [F.s("Biopsy"), F.a, F.d("cSCC high-risk?"), F.b([["Yes", F.e("Wide excision/Mohs, nodes, MDT")], ["No", F.e("Standard excision")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating non-healing ulcer with dressings for months", "Delayed cancer diagnosis", "Biopsy at 4–6 weeks"],["No node exam", "Missed spread", "Examine nodes"],["Cryotherapy for invasive SCC", "Recurrence", "Excision"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Precursor lesion?", "Actinic keratosis.")}
${qa("Intern/MO", "First-line treatment?", "Surgical excision with margin control.")}
${qa("Specialist", "Systemic first-line for advanced cSCC?", "Cemiplimab (anti-PD-1).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">European guideline for invasive cSCC, 2023 update (via search summary). <a href="https://dspace.library.uu.nl/handle/1874/460083" target="_blank" rel="noopener">Utrecht</a></li>
<li id="ref-2">cSCC guideline abstract (via search summary). <a href="https://melanoma.org.au/?p=19257" target="_blank" rel="noopener">Melanoma Inst.</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery, RT, systemic therapy", "<span class='warn'>Search summary</span>", "EADO 2023"],["Margins, risk features, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csccalc"]], "qc")}
` }
]
});
