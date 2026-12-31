/* Dissecting cellulitis of the scalp — NEW (batch N-407, 22 Dec 2026). Related: hidradenitis-suppurativa, pilonidal-sinus, folliculitis, acne-rosacea, hair-loss, frontal-fibrosing-alopecia, skin-abscess-adult, fungal-skin, spondyloarthritis-adult, skin-cancer. Sources (search summaries): Dermatol Ther 2023 systematic review (s13555-023-01018-7 / PMC10613185 — disease description, treatment algorithm, case-based evidence); meta-analysis 2020 (s40268-020-00335-y — tetrad, isotretinoin efficacy 0.9); PMC7937584 (relapse after isotretinoin); retrospective 40-patient series (antibiotics, relapse after stopping); case reports (adalimumab/infliximab); Dermatology Online Journal. Demographics, morphology, cultures, complications, isotretinoin dosing, intralesional steroid, laser, surgery and arthritis association recalled, marked. Calculator: dcscalc. */
registerPage({
id: "dissecting-cellulitis-scalp",
title: "Dissecting cellulitis of the scalp",
subtitle: "Systematic review 2023 and meta-analysis 2020 (via search summary): chronic inflammatory scalp disease with abscesses, nodules, interconnecting sinus tracts and scarring alopecia; part of the follicular occlusion tetrad with hidradenitis suppurativa, acne conglobata and pilonidal sinus; most treatment data from case reports/series; isotretinoin pooled efficacy 0.9 (95% CI 0.81–0.97) but relapse common; oral antibiotics (doxycycline, rifampicin combinations) improve but relapse after stopping in all of a 40-patient series; adalimumab/infliximab case series — resolution and regrowth, relapse within weeks of stopping. Recalled: mostly young men of African descent (but any ethnicity); boggy, fluctuant, painful nodules on vertex and occiput, pus discharge, pain; cultures usually sterile or commensal (not primary infection); complications — permanent scarring alopecia, keloids, squamous cell carcinoma in long-standing disease, rarely osteomyelitis; isotretinoin 0.5–1 mg/kg/day for at least 4–6 months then maintenance; intralesional triamcinolone; incision and drainage gives short-term relief only; laser hair removal (Nd:YAG/diode) reduces relapse; surgical excision with grafting for refractory disease; screen for hidradenitis and arthritis (spondyloarthropathy association).",
age: "Young adults (18–40), mostly men", specs: ["derm"],
keywords: ["dissecting cellulitis","perifolliculitis capitis abscedens et suffodiens","scalp abscesses","boggy scalp nodules","follicular occlusion tetrad","scarring alopecia scalp sinus","recurrent scalp boils","scalp sinus tracts"],
related: ["hidradenitis-suppurativa","pilonidal-sinus","folliculitis","acne-rosacea","hair-loss","frontal-fibrosing-alopecia","skin-abscess-adult","fungal-skin","spondyloarthritis-adult","skin-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent painful, boggy, pus-filled nodules on the crown and back of the scalp that connect under the skin and leave bald scarred patches, usually in young men, are dissecting cellulitis — a follicular occlusion disease related to hidradenitis, not a simple infection; repeated drainage and antibiotics only give short relief, so start doxycycline as a bridge and refer early for isotretinoin, TNF inhibitors (adalimumab) or laser/surgery to prevent permanent hair loss.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Vertex, occiput.</p></div>
<div><h4>Lesions</h4><p>Boggy nodules, sinuses.</p></div>
<div><h4>Family</h4><p>Follicular occlusion.</p></div>
<div><h4>First</h4><p>Doxycycline.</p></div>
<div><h4>Best</h4><p>Isotretinoin, TNFi.</p></div>
<div><h4>Risk</h4><p>Scarring alopecia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young men with recurrent scalp "boils" should be referred to dermatology at JDWNRH rather than repeated incision; start ${dr("doxycycline")}; isotretinoin and biologics need specialist prescription ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; frequently misdiagnosed as bacterial abscesses or kerion (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Follicular hyperkeratosis and occlusion lead to rupture, neutrophilic inflammation, abscesses and sinus tracts, then fibrosis destroying follicles.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice between isotretinoin and TNF inhibitors as first systemic agent varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painful fluctuant nodules, interconnected; pressing one expresses pus from another.</li><li>Patchy alopecia over nodules, later scarring.</li><li>Associated hidradenitis, acne conglobata, pilonidal disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Kerion (tinea capitis)", "Children, fungal culture positive"],["Bacterial abscess/folliculitis", "Single, responds to antibiotics"],["Folliculitis decalvans", "Tufted hairs, S. aureus, pustules"],["Acne keloidalis nuchae", "Nape papules, keloidal"],["Cutaneous TB", "Chronic sinus, AFB"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; bacterial and fungal cultures to exclude infection.</li><li>Biopsy if unclear or non-healing (exclude SCC); ultrasound/MRI for sinus mapping.</li></ul>
` },

{ id: "staging", title: "DCS tool", html: `
<p>Enter findings: the tool suggests severity and treatment step.</p>
<div class="calc" data-calc="dcscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Bridge: ${dr("doxycycline")} 100 mg twice daily; rifampicin-clindamycin combinations in some.${r(1,2)}</li><li>Isotretinoin 0.5–1 mg/kg/day ≥ 4–6 months (specialist).</li><li>Refractory: adalimumab/${dr("infliximab")}; intralesional steroid for single nodules.</li><li>Laser hair removal; excision with grafting for end-stage disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Isotretinoin: teratogenic — pregnancy prevention, lipids, liver tests, mood.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women of childbearing age: isotretinoin pregnancy programme.</li><li>TB screening before TNF inhibitors (important in Bhutan).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third incision and drainage this year", "Refer for systemic therapy"],["Relapse after isotretinoin", "Maintenance, TNFi, laser"],["Long-standing non-healing ulcer", "Biopsy for SCC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scarring alopecia, keloids, SCC, osteomyelitis, psychological impact.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dermatology every 1–3 months during systemic therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent boggy scalp nodules", [F.s("Exclude kerion/abscess; doxycycline"), F.a, F.d("Controlled?"), F.b([["Yes", F.e("Maintain, monitor")], ["No", F.e("Isotretinoin → TNFi → laser/surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated I&D only", "Scarring progresses", "Systemic therapy"],["Stopping antibiotics and expecting cure", "Relapse", "Plan long-term"],["Missing hidradenitis", "Undertreated", "Examine axillae/groin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Follicular occlusion tetrad?", "Hidradenitis, acne conglobata, dissecting cellulitis, pilonidal sinus.")}
${qa("Intern/MO", "First oral bridging antibiotic?", "Doxycycline.")}
${qa("Specialist", "Most effective systemic drug in pooled data?", "Isotretinoin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dissecting cellulitis of the scalp: systematic review (via search summary). <a href="https://link.springer.com/10.1007/s13555-023-01018-7" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Treatment of dissecting cellulitis: meta-analysis (via search summary). <a href="https://link.springer.com/10.1007/s40268-020-00335-y" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, tetrad, isotretinoin, antibiotics, TNFi", "<span class='warn'>Search summary</span>", "Systematic review/meta-analysis"],["Demographics, dosing, laser, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dcscalc"]], "qc")}
` }
]
});
