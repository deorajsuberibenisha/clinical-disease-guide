/* Darier disease (keratosis follicularis) — NEW (batch N-402, 22 Dec 2026). Related: eczema, acne-rosacea, keratosis-pilaris, nail-disorders, seb-napkin-dermatitis, dermatitis-herpetiformis, bipolar-adult, depression-adult, pyoderma-gangrenosum, genetic-counselling. Sources (search summaries): Hanna et al. 2021 treatment review (PMC9125141 — retinoids most effective, adverse effects, topical/physical options); PMC12023721 (pathogenesis, Th17 inflammation, biologics); Acta Derm Venereol 2021 (Bachar-Wikström); NORD rarediseases.org (summer worsening, remission/relapse); Clin Cosmet Investig Dermatol 2024 (CCID.S647799). Onset, distribution, nail/oral/palmar signs, triggers, infection/eczema herpeticum risk, neuropsychiatric associations, acitretin precautions and segmental form recalled, marked. Calculator: dariercalc. */
registerPage({
id: "darier-disease",
title: "Darier disease (keratosis follicularis)",
subtitle: "Reviews (via search summary): rare autosomal dominant genodermatosis from ATP2A2 variants (SERCA2 calcium pump); greasy, rough, crusted brown/yellow papules and plaques; histology — suprabasal acantholysis with dyskeratosis (corps ronds and grains); worse in summer/heat; remissions and relapses; no cure; first-line — trigger avoidance, antiseptics, emollients, topical anti-inflammatories; systemic retinoids most effective for widespread disease but limited by adverse effects; topical retinoids, steroids, vitamin D analogues, calcineurin inhibitors, 5-FU, laser, PDT, excision; chronic inflammation — Th17-targeting biologics considered for severe disease. Recalled: onset at puberty (10–20 years); seborrhoeic distribution — chest, back, scalp, forehead, flexures; malodour; nail signs — red and white longitudinal streaks with V-shaped notches; palmar pits; oral cobblestone papules; triggers — heat, sweat, sunlight (UVB), friction, lithium; bacterial superinfection and eczema herpeticum (Kaposi varicelliform eruption) risk — urgent aciclovir; neuropsychiatric associations (depression, bipolar disorder, epilepsy); acitretin teratogenic — contraception; segmental (mosaic) form.",
age: "Onset at puberty (10–20 years), lifelong", specs: ["derm"],
keywords: ["darier disease","keratosis follicularis","darier white disease","atp2a2","greasy crusted papules chest back","nail red white streaks v notch","smelly skin rash summer","acantholytic dyskeratosis","eczema herpeticum darier"],
related: ["eczema","acne-rosacea","keratosis-pilaris","nail-disorders","seb-napkin-dermatitis","dermatitis-herpetiformis","bipolar-adult","depression-adult","pyoderma-gangrenosum","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Greasy, rough, smelly, brownish crusted bumps on the chest, back, scalp, forehead and skin folds beginning around puberty, worse in summer heat and sweat, with red-and-white streaked nails with V-shaped notches and pits on the palms, point to Darier disease — an inherited skin disorder with no cure; avoid heat and friction, use emollients and antiseptics, topical or oral retinoids for flares, treat infections promptly, and urgently give aciclovir for sudden painful punched-out erosions (eczema herpeticum).${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Puberty.</p></div>
<div><h4>Skin</h4><p>Greasy papules.</p></div>
<div><h4>Nails</h4><p>Red-white streaks.</p></div>
<div><h4>Trigger</h4><p>Heat, sweat.</p></div>
<div><h4>Treat</h4><p>Retinoids.</p></div>
<div><h4>Danger</h4><p>Eczema herpeticum.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Darier disease may be mistaken for acne or fungal infection; refer to dermatology at JDWNRH for diagnosis (biopsy); advise cool clothing and antiseptic washes; treat infections with ${dr("cloxacillin")} or ${dr("cefalexin")} and herpes with ${dr("aciclovir")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 30,000–100,000; variable severity within families (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective SERCA2 disturbs calcium signalling in keratinocytes, weakening desmosome adhesion (acantholysis) and causing abnormal keratinisation (dyskeratosis).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for most treatments is limited to case series; biologics are experimental.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Skin-coloured to brown greasy keratotic papules in seborrhoeic areas; flexural vegetating plaques, malodour.</li><li>Nails: longitudinal red and white bands, V-shaped notching, subungual hyperkeratosis.</li><li>Palmar pits, acrokeratosis-like papules on hands; oral cobblestone papules.</li><li>Itch, recurrent infections; mood disorders.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Seborrhoeic dermatitis", "No papules/nail changes"],["Hailey–Hailey disease", "Flexural erosions, no nail bands"],["Grover disease", "Older men, transient truncal papules"],["Acne", "Comedones, pustules"],["Confluent and reticulated papillomatosis", "Responds to minocycline"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy: suprabasal acantholysis, corps ronds and grains.</li><li>Swabs for bacteria/HSV in flares.</li><li>ATP2A2 testing if needed.</li></ul>
` },

{ id: "staging", title: "Darier tool", html: `
<p>Tick the findings: the tool suggests diagnosis and treatment steps.</p>
<div class="calc" data-calc="dariercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid heat, sweating, friction, sunburn; light cotton clothing; sunscreen.${r(1,2)}</li><li>Emollients, antiseptic washes; topical retinoids, steroids, calcineurin inhibitors.</li><li>Oral acitretin/isotretinoin for widespread disease (teratogenic — contraception, lipid and liver monitoring).</li><li>Treat bacterial infection; urgent ${dr("aciclovir")} for eczema herpeticum.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid lithium where possible (may trigger flares).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women of childbearing age: strict contraception with retinoids.</li><li>Patients with mood disorders: psychiatric support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden painful erosions with fever", "Eczema herpeticum — IV/oral aciclovir urgently"],["Summer flare with odour", "Antiseptic washes, cooling, treat infection"],["Young woman wants oral retinoid", "Pregnancy prevention programme"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary bacterial and herpes infection, social distress, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dermatology review; retinoid monitoring; mental health check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Greasy papules from puberty", [F.s("Nails, palms, biopsy"), F.a, F.d("Darier confirmed?"), F.b([["Yes", F.e("Trigger avoidance, topicals, retinoids")], ["No", F.e("Other dermatoses")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing nail signs", "Missed diagnosis", "Always examine nails"],["Delaying aciclovir in flare", "Severe herpes", "Swab and treat early"],["Retinoid without contraception", "Birth defects", "Pregnancy prevention"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "ATP2A2 (SERCA2).")}
${qa("Intern/MO", "Characteristic nail sign?", "Red and white longitudinal bands with V-shaped notches.")}
${qa("Specialist", "Most effective systemic therapy?", "Oral retinoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hanna N et al. Therapeutic options for Darier disease: comprehensive review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9125141/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NORD. Keratosis follicularis (via search summary). <a href="https://rarediseases.org/rare-diseases/keratosis-follicularis/" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, histology, triggers, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Nail/oral signs, infection risk, psychiatric links", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dariercalc"]], "qc")}
` }
]
});
