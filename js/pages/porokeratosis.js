/* Porokeratosis — NEW (batch N-407, 22 Dec 2026). Related: actinic-keratosis, skin-cancer, kidney-transplant-adult, granuloma-annulare, fungal-skin, darier-disease, grover-disease, photodermatoses, psoriasis, genetic-counselling. Sources (search summaries): StatPearls Porokeratosis (NBK459202 — transformation 7.5–10%); review PMC10034663 / PubMed 36947042 (6.9–11.6%, SCC>BCC>melanoma, p53, mevalonate pathway); case PMC10352470 (DSAP with lovastatin/cholesterol, annual surveillance); RCT NCT04359823 (n = 31, ~50% reduction both arms, off-label); PubMed 33236469; PMC7039698. Inheritance/genes, variant descriptions, lesion morphology, dermoscopy and other treatments recalled, marked. Calculator: porocalc. */
registerPage({
id: "porokeratosis",
title: "Porokeratosis",
subtitle: "Reviews, StatPearls NBK459202 and RCT (via search summary): disorder of keratinisation caused by mevalonate pathway gene variants; disseminated superficial actinic porokeratosis (DSAP) commonest; malignant transformation 6.9–11.6% (StatPearls 7.5–10%) — SCC most common, then BCC and melanoma; risk higher in chronic, large lesions, older and immunocompromised (p53 overexpression); no standard of care; topical lovastatin ± cholesterol — RCT (n = 31) severity fell ~50% in both arms at 12 weeks; off-label; annual dermatology surveillance advised. Recalled: autosomal dominant (MVK, PMVK, MVD, FDPS) with second-hit; variants — DSAP (sun-exposed legs/arms of middle-aged women), disseminated superficial porokeratosis (immunosuppression, transplant), porokeratosis of Mibelli (single large plaque, childhood), linear porokeratosis (highest cancer risk), punctate and palmoplantar forms; lesion — annular plaque with fine raised keratotic ridge (\"cornoid lamella\" histologically) and atrophic centre; dermoscopy white track; other treatments — sun protection, emollients, cryotherapy, 5-FU, imiquimod, photodynamic therapy, laser, oral retinoids for extensive disease; new eruption may follow immunosuppression or malignancy.",
age: "Adults (DSAP 30–50 years, women); children (Mibelli, linear)", specs: ["derm"],
keywords: ["porokeratosis","disseminated superficial actinic porokeratosis","dsap","porokeratosis of mibelli","linear porokeratosis","cornoid lamella","annular scaly ring legs","ring with ridge border","topical lovastatin cholesterol"],
related: ["actinic-keratosis","skin-cancer","kidney-transplant-adult","granuloma-annulare","fungal-skin","darier-disease","grover-disease","photodermatoses","psoriasis","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Multiple small brown-red rings with a fine raised scaly edge and a thinned centre on sun-exposed legs and arms (DSAP), or a single larger plaque or linear band from childhood, are porokeratosis — a genetic keratinisation disorder with a real risk of skin cancer (SCC most often), especially in linear, large or long-standing lesions and in immunosuppressed patients; treat with sun protection and topical lovastatin–cholesterol, cryotherapy or 5-FU, and keep under yearly skin review.${r(1,2)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Ring with ridge.</p></div>
<div><h4>Common</h4><p>DSAP legs.</p></div>
<div><h4>Gene</h4><p>Mevalonate.</p></div>
<div><h4>Risk</h4><p>SCC ~7–11%.</p></div>
<div><h4>Treat</h4><p>Lovastatin cream.</p></div>
<div><h4>Review</h4><p>Yearly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude UV exposure increases actinic damage; ring-like scaly lesions on legs not responding to antifungals need dermatology review; transplant recipients and immunosuppressed patients need regular skin checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>DSAP is the commonest form, typically in fair-skinned middle-aged women (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Germline variant plus somatic second hit in mevalonate pathway genes causes clonal abnormal keratinocytes forming the cornoid lamella; UV and immunosuppression trigger expression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for cholesterol in topical lovastatin preparations is unclear (similar effect in RCT).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>DSAP: many 2–10 mm annular macules with keratotic rim, legs/forearms, worse in summer.</li><li>Mibelli: single plaque up to several cm.</li><li>Linear: unilateral band along Blaschko lines.</li><li>Usually asymptomatic or mildly itchy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Tinea corporis", "Scale inner edge, KOH positive"],["Actinic keratosis", "Rough, no ridge"],["Granuloma annulare", "No scale"],["Psoriasis", "Silvery plaques, nails"],["Bowen disease", "Scaly red plaque, biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy (white peripheral track); biopsy across edge (cornoid lamella).</li><li>Biopsy any nodule or ulcer (SCC).</li></ul>
` },

{ id: "staging", title: "Porokeratosis tool", html: `
<p>Tick features: the tool estimates risk and suggests care.</p>
<div class="calc" data-calc="porocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Strict sun protection, emollients.${r(1,2)}</li><li>Topical lovastatin 2% ± cholesterol 2% twice daily (off-label).</li><li>Localised: cryotherapy, 5-FU, imiquimod, PDT, laser; excise suspicious lesions.</li><li>Extensive: oral acitretin (specialist).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical statins are well tolerated; acitretin is teratogenic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant recipients: eruptive porokeratosis — more frequent checks.</li><li>Children with linear form: lifelong surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ring lesions failing antifungals", "Dermoscopy, biopsy edge"],["Growing nodule within plaque", "Excision biopsy"],["New eruptive lesions in elderly", "Consider immunosuppression/malignancy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SCC, BCC, melanoma; cosmetic concern.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual skin examination (more often if immunosuppressed or linear).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Annular lesions with keratotic rim", [F.s("Dermoscopy/biopsy"), F.a, F.d("Porokeratosis?"), F.b([["Yes", F.e("Sun protection, lovastatin, surveillance")], ["No", F.e("Treat other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled tinea", "Ineffective treatment", "KOH/dermoscopy"],["No follow-up", "Missed SCC", "Annual review"],["Biopsy of centre only", "Misses lamella", "Sample edge"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Histological hallmark?", "Cornoid lamella.")}
${qa("Intern/MO", "Commonest variant?", "DSAP.")}
${qa("Specialist", "Variant with highest cancer risk?", "Linear porokeratosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Porokeratosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK459202/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">DSAP treated with topical lovastatin/cholesterol (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10352470/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cancer risk, mevalonate pathway, lovastatin RCT", "<span class='warn'>Search summary</span>", "StatPearls/reviews/RCT"],["Variants, morphology, other treatments", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "porocalc"]], "qc")}
` }
]
});
