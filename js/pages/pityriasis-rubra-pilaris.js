/* Pityriasis rubra pilaris — NEW (batch N-403, 22 Dec 2026). Related: erythroderma, psoriasis, seb-napkin-dermatitis, keratosis-pilaris, hiv-adult, eczema, drug-eruptions, generalised-pruritus, lichen-planus, eyelid-malposition. Sources (search summaries): Am J Clin Dermatol 2017 (s40257-017-0338-1 — six Griffiths types) and 2023 (s40257-023-00836-x); StatPearls NBK482436; MSD/Merck Manual Professional (retinoids first line, short-term steroids, TNF inhibitors); PCDS PRP guidance (islands of sparing, orange keratoderma); Mount Sinai. Age distribution, cephalocaudal spread, natural history, juvenile type, nutmeg-grater papules, histology, methotrexate, HIV testing and erythroderma care recalled, marked. Calculator: prpcalc. */
registerPage({
id: "pityriasis-rubra-pilaris",
title: "Pityriasis rubra pilaris",
subtitle: "Reviews, PCDS and MSD Manual (via search summary): hallmarks — salmon-orange scaly plaques with \"islands of sparing\", follicular papules and orange waxy palmoplantar keratoderma; classic adult type most common; Griffiths classification 5 types, a sixth HIV-associated type added; oral retinoids (acitretin, isotretinoin) first line, short-term systemic steroids sometimes; biologics (IL-23: guselkumab, risankizumab, ustekinumab; IL-17: secukinumab, ixekizumab; TNF inhibitors) promising in refractory cases — evidence mainly case series. Recalled: bimodal (childhood and 50s–60s); classic adult type starts on scalp/face and spreads downward, can become erythrodermic, often resolves within about 3 years; juvenile types (circumscribed — elbows/knees); follicular keratotic papules on dorsal fingers (\"nutmeg grater\"); often misdiagnosed as psoriasis or seborrhoeic dermatitis; biopsy — alternating ortho- and parakeratosis (checkerboard); methotrexate as alternative; check HIV; erythroderma care — fluids, temperature, infection; ectropion.",
age: "Bimodal: children and adults over 50", specs: ["derm"],
keywords: ["pityriasis rubra pilaris","prp","islands of sparing","orange palms soles keratoderma","salmon orange erythroderma","follicular papules fingers","griffiths classification","red scaly rash spreading from head"],
related: ["erythroderma","psoriasis","seb-napkin-dermatitis","keratosis-pilaris","hiv-adult","eczema","drug-eruptions","generalised-pruritus","lichen-planus","eyelid-malposition"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A salmon-orange scaly rash that spreads from the scalp downwards, leaving distinct "islands" of normal skin, with rough follicular bumps on the backs of fingers and thick waxy orange palms and soles, is pityriasis rubra pilaris — often mistaken for psoriasis; confirm with biopsy, test for HIV, treat with emollients and an oral retinoid (methotrexate or biologics if refractory), and watch for erythroderma; the classic adult type often clears within about three years.${r(1,2)}</p>
<div class="glance">
<div><h4>Colour</h4><p>Salmon-orange.</p></div>
<div><h4>Sign</h4><p>Islands of sparing.</p></div>
<div><h4>Palms</h4><p>Orange keratoderma.</p></div>
<div><h4>Fingers</h4><p>Follicular papules.</p></div>
<div><h4>Treat</h4><p>Acitretin.</p></div>
<div><h4>Risk</h4><p>Erythroderma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PRP is often treated as psoriasis or eczema; refer suspected cases (orange palms, islands of sparing) to dermatology at JDWNRH for biopsy; test for HIV; erythrodermic patients need admission for fluids and skin care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 in 5,000 dermatology patients) (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unknown; IL-23/IL-17 pathway activation (explaining biologic response); familial forms linked to CARD14 variants.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Five vs six Griffiths types (HIV-associated added).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Follicular keratotic papules coalescing into orange-red plaques with islands of sparing.</li><li>Scalp scaling, facial erythema; cephalocaudal spread.</li><li>Waxy orange palmoplantar keratoderma, fissures.</li><li>Erythroderma, ectropion, nail thickening; itch or burning.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Psoriasis", "Silvery scale, nail pits, no islands of sparing"],["Seborrhoeic dermatitis", "Greasy scale, flexures, no keratoderma"],["Cutaneous T-cell lymphoma", "Atypical lymphocytes, lymph nodes"],["Drug eruption", "Recent drug"],["Keratosis pilaris", "Limited, no plaques"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (alternating ortho/parakeratosis, follicular plugging); repeat biopsies may be needed.</li><li>HIV test; baseline lipids/liver tests before retinoids.</li></ul>
` },

{ id: "staging", title: "PRP tool", html: `
<p>Tick the findings: the tool suggests likelihood and treatment.</p>
<div class="calc" data-calc="prpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emollients, keratolytics (urea, salicylic acid) for palms/soles.${r(1,2)}</li><li>Oral acitretin or isotretinoin (contraception; lipids, liver monitoring).</li><li>Alternatives: ${dr("methotrexate")}; biologics (IL-23, IL-17, TNF inhibitors) for refractory disease.</li><li>Erythroderma: admission, fluids, temperature control, infection watch.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Phototherapy may worsen PRP in some patients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: circumscribed juvenile type — topical treatment often enough.</li><li>HIV-associated: treat HIV; may be severe with acne conglobata.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Psoriasis' not responding, orange palms", "Biopsy for PRP"],["Erythrodermic older man", "Admit; exclude lymphoma, drug cause"],["Woman of childbearing age needing retinoid", "Isotretinoin with strict contraception"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Erythroderma, dehydration, infection, ectropion, painful fissures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular dermatology review; retinoid monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Orange-red scaly rash with islands of sparing", [F.s("Biopsy, HIV test"), F.a, F.d("PRP confirmed?"), F.b([["Yes", F.e("Emollients + acitretin/isotretinoin; biologic if refractory")], ["No", F.e("Psoriasis/other pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it psoriasis", "Wrong treatment", "Look for islands of sparing, orange palms"],["No HIV test", "Missed type VI", "Test"],["Retinoids without contraception", "Teratogenicity", "Pregnancy prevention"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Signature sign?", "Islands of sparing.")}
${qa("Intern/MO", "Palms and soles?", "Orange waxy keratoderma.")}
${qa("Specialist", "First-line systemic therapy?", "Oral retinoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Pityriasis rubra pilaris (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK482436" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">PCDS. Pityriasis rubra pilaris (via search summary). <a href="https://pcds.org.uk/clinical-guidance/pityriasis-rubra-pilaris" target="_blank" rel="noopener">PCDS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Hallmarks, classification, retinoids, biologics", "<span class='warn'>Search summary</span>", "Reviews/PCDS/MSD"],["Spread, natural history, histology", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "prpcalc"]], "qc")}
` }
]
});
