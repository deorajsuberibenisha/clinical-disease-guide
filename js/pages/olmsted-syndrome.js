/* Olmsted syndrome — NEW (batch N-444, 22 Dec 2026). Related: palmoplantar-keratoderma, ichthyosis, darier-disease, hailey-hailey-disease, nail-disorders, skin-cancer, genetic-counselling, erythroderma, vitiligo, hearing-loss. Sources (search summaries): PMC6990762 and PMC6990711 (2020 case series of three patients from two unrelated families improving on erlotinib with 12-month durability at doses lower than oncological ones and mild to moderate adverse effects; proposed TRPV3 gain-of-function driving EGFR transactivation); PMC9249568 and PMC11802424 with Front Med 2025 10.3389/fmed.2025.1512673 (single-patient reports of pain relief and lesion resolution at 75 mg daily, one with concurrent acitretin); PubMed 31895432 (four children with refractory disease improving on sirolimus and/or erlotinib, with keratoderma improving after sirolimus was stopped and erlotinib increased). The defining combination of mutilating keratoderma with periorificial plaques, the dominance of pain and itch, associated alopecia, nail, tongue and corneal features, the squamous carcinoma risk, the genes and mechanism, and the limits of conventional treatment recalled, marked. Calculator: olmstedcalc. */
registerPage({
id: "olmsted-syndrome",
title: "Olmsted syndrome",
subtitle: "Case series and reports (via search summary): research on treatment centres on EGFR and mTOR inhibitors, with most evidence from small case series and reports; a 2020 case series of three patients from two unrelated families reported improvement in palmoplantar keratoderma with erlotinib sustained for 12 months, at doses lower than those used in oncology and with only mild to moderate adverse effects, the authors proposing that TRPV3 gain-of-function signalling drives EGFR transactivation which erlotinib blocks; later single-patient reports, including a 2022 case report and a 2025 report on a patient with the p.L655P TRPV3 variant, describe similar pain relief and lesion resolution at 75 mg daily, although the 2025 patient also received acitretin so that report does not isolate the effect; a case series of four children with treatment-refractory disease reported substantial clinical and symptomatic improvement after oral sirolimus and/or erlotinib, with two receiving sirolimus first and the keratoderma improving once sirolimus was stopped and erlotinib increased, so sirolimus's specific role remains unclear; the evidence is limited to small uncontrolled series with no randomised trials, erlotinib is described as promising but unproven, and the results do not address long-term dosing or safety in children. Recalled: the clinical picture that defines the condition is the combination of two things that rarely occur together — a thick, progressive, mutilating palmoplantar keratoderma that constricts digits and can lead to autoamputation, and sharply marginated hyperkeratotic plaques around the mouth, anus and genitals, appearing in infancy or early childhood; the third feature that dominates daily life is severe intractable pain and itch of the palms and soles, often out of proportion to what is visible, which makes walking and using the hands impossible and is the main reason children are brought for help; associated features include alopecia of the scalp and eyebrows, nail dystrophy, leukokeratosis of the tongue, corneal changes and, importantly, squamous cell carcinoma arising in long-standing keratotic plaques, so any ulcerating or rapidly changing area needs biopsy; the gene is TRPV3 in most, with MBTPS2 and PERP in some, and the mechanism is a gain-of-function calcium channel that drives keratinocyte proliferation and sensitises sensory nerves, which explains both the keratoderma and the pain; conventional treatment — emollients, keratolytics, topical and oral retinoids, paring and surgical release of constriction bands — helps but does not control the disease, and the real change has been the targeted drugs, so a child with disabling disease deserves referral to a centre that can consider them.",
age: "Infants, children and adults", specs: ["derm","paeds"],
keywords: ["olmsted syndrome","trpv3","mutilating palmoplantar keratoderma","periorificial keratotic plaques","intractable palmoplantar pain","pseudoainhum autoamputation","erlotinib keratoderma","squamous cell carcinoma in keratoderma"],
related: ["palmoplantar-keratoderma","ichthyosis","darier-disease","hailey-hailey-disease","nail-disorders","skin-cancer","genetic-counselling","erythroderma","vitiligo","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with thick progressive palmoplantar keratoderma that constricts the digits, sharply marginated hyperkeratotic plaques around the mouth, anus and genitals, and severe intractable pain and itch of the palms and soles has Olmsted syndrome; the usual gene is TRPV3, emollients and retinoids help but do not control it, and EGFR inhibition with erlotinib has produced sustained improvement in small series.${r(1,2)}</p>
<div class="glance">
<div><h4>Palms</h4><p>Thick, constricting.</p></div>
<div><h4>Around</h4><p>Mouth, anus.</p></div>
<div><h4>Worst</h4><p>Pain and itch.</p></div>
<div><h4>Gene</h4><p>TRPV3.</p></div>
<div><h4>Watch</h4><p>Ulcer for cancer.</p></div>
<div><h4>New</h4><p>Erlotinib.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the immediate work is pain control, careful paring, thick emollients and prevention of constriction bands, with surgical release before a digit is lost. Biopsy any ulcerating or rapidly changing keratotic area — squamous cell carcinoma arises in long-standing plaques. Refer a child with disabling disease to a centre that can consider targeted drugs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare keratinisation disorder; TRPV3 in most ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A gain-of-function TRPV3 calcium channel drives keratinocyte proliferation and sensitises sensory nerves, producing both the keratoderma and the disproportionate pain and itch.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The place of sirolimus alongside erlotinib.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Mutilating palmoplantar keratoderma with constriction bands and risk of autoamputation.</li><li>Sharply marginated periorificial hyperkeratotic plaques.</li><li>Severe pain and itch; alopecia, nail dystrophy, leukokeratosis of the tongue, corneal changes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mal de Meleda", "Transgredient keratoderma without periorificial plaques"],["Vohwinkel syndrome", "Honeycomb keratoderma with starfish keratoses"],["Papillon-Lefevre syndrome", "Periodontitis with early tooth loss"],["Pityriasis rubra pilaris", "Islands of sparing, orange hue"],["Acrodermatitis enteropathica", "Zinc deficiency; responds to zinc"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; TRPV3 sequencing, with MBTPS2 and PERP if negative.</li><li>Biopsy of any ulcerated or changing plaque for squamous cell carcinoma.</li><li>Ophthalmology and audiology review.</li></ul>
` },

{ id: "staging", title: "Olmsted syndrome tool", html: `
<p>Enter age and pain score, and note features: the tool grades severity and sets treatment steps.</p>
<div class="calc" data-calc="olmstedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emollients, keratolytics, paring and careful wound care; topical and oral retinoids.${r(1,2)}</li><li>Surgical release of constriction bands before a digit is lost.</li><li>Active pain and itch management, which dominates quality of life.</li><li>Refer for consideration of EGFR inhibition with erlotinib at low dose, or sirolimus, in disabling disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Erlotinib evidence is small and uncontrolled; long-term dosing and safety in children are not established.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: focus on emollients, pain and preventing contracture.</li><li>Adults: surveillance for squamous cell carcinoma in long-standing plaques.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Constriction band forming", "Refer for surgical release before autoamputation"],["Ulcerating plaque", "Biopsy — squamous cell carcinoma arises in these lesions"],["Pain out of proportion to the rash", "Expected here; treat the pain in its own right"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Digital loss, contracture, infection, squamous cell carcinoma, immobility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-6-monthly with skin, pain, function and cancer surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with thick palmoplantar keratoderma and severe pain", [F.s("Examine for periorificial plaques, constriction bands, alopecia"), F.a, F.d("Periorificial plaques with mutilating keratoderma?"), F.b([["Yes", F.e("Olmsted syndrome: TRPV3 testing, pain control, band release, consider targeted therapy")], ["No", F.e("Other palmoplantar keratodermas")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating the skin and ignoring pain", "Disability persists", "Treat pain as a primary problem"],["Missing a constriction band", "Digital loss", "Examine digits at every visit"],["Assuming all keratotic change is benign", "Carcinoma missed", "Biopsy ulcerating lesions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene is commonest?", "TRPV3.")}
${qa("Intern/MO", "Which two skin findings define it?", "Mutilating palmoplantar keratoderma with periorificial hyperkeratotic plaques.")}
${qa("Specialist", "Which targeted drug has the best evidence?", "Erlotinib, in small uncontrolled series.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Erlotinib in TRPV3-associated Olmsted syndrome (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6990762" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Sirolimus and erlotinib in refractory Olmsted syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31895432" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Erlotinib and sirolimus evidence, doses, durability, limits of the evidence", "<span class='warn'>Search summary</span>", "Case series"],["Clinical combination, pain dominance, associated features, carcinoma risk, mechanism", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "olmstedcalc"]], "qc")}
` }
]
});
