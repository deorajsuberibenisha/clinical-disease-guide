/* Erythrokeratoderma — NEW (batch N-444, 22 Dec 2026). Related: ichthyosis, palmoplantar-keratoderma, psoriasis, erythroderma, darier-disease, photodermatoses, genetic-counselling, paraneoplastic-syndromes, nail-disorders, vitiligo. Sources (search summaries): MedlinePlus Genetics erythrokeratodermia variabilis et progressiva and PMC4430428, PMC7997078, StatPearls NBK541080 (GJB3, GJB4 and occasionally GJA1 mutations, dominant de novo GJA1 without oculodentodigital dysplasia features, unidentified genes in some, usually autosomal dominant; transient figurate erythema and fixed keratotic plaques as hallmarks with erythema induced by stress and warmth and a stinging or burning sensation; enlarged porcelain-white lunulae and periorificial darkening in one cohort; spectrum from limited plaques to severe progressive symmetric disease; emollients, topical retinoids and keratolytics in mild disease, oral acitretin for extensive disease limited by long-term toxicity, reduced scaling with persistent hyperpigmentation); PubMed 21188847, 34717022, 25556823. The bedside signature of two coexisting lesion types, the confusion with urticaria and drug reaction, onset in the first year, the distinction from progressive symmetric erythrokeratoderma and from erythema gyratum repens, and contraception counselling with retinoids recalled, marked. Calculator: ekvcalc. */
registerPage({
id: "erythrokeratoderma",
title: "Erythrokeratoderma",
subtitle: "Reviews and case reports (via search summary): mutations are usually located in genes encoding either connexin 31 (GJB3) or connexin 30.3 (GJB4) and occasionally connexin 43 (GJA1), with dominant de novo GJA1 mutations causing erythrokeratodermia variabilis et progressiva without the features of oculodentodigital dysplasia, while some patients have no identified mutation in these genes and changes in other unidentified genes may also be associated; inheritance is most often autosomal dominant; transient figurate erythema and fixed keratotic plaques are the hallmarks, with erythema induced by stress and warm conditions and accompanied by a stinging or burning sensation, and lunular changes and periorificial darkening seen in one cohort in which all subjects exhibited enlarged porcelain-white lunulae; the term covers a spectrum ranging from limited hyperkeratotic plaques and erythematous patches to severe progressive symmetric erythrokeratodermia; management depends on severity, with topical management in mild forms including emollients, topical retinoids and keratolytics, while for more extensive disease oral acitretin is the main systemic option and treatment with systemic retinoids can be very effective but is limited by long-term toxicities associated with the need for chronic therapy, and one case series reported that acitretin reduced scaling while hyperpigmentation remained prominent on the flanks, shoulders and neck. Recalled: the clinical signature that makes the diagnosis at the bedside is the coexistence of two quite different kinds of lesion in the same patient — sharply bordered red patches that come and go over minutes to hours, sometimes changing shape while you watch, migrating with heat, exercise, emotion or cold, and separately fixed thick scaly plaques that stay in the same place for years, typically on the buttocks, the extensor limbs and the face; the transient erythema is what bewilders clinicians and leads to diagnoses of urticaria, drug reaction or \"stress rash\" in a child who has had a lifelong rash, and asking specifically whether red patches move and disappear within hours settles it; the condition starts in the first year of life in most, is not itchy in the way eczema is but burns or stings, and is not dangerous, which matters for counselling since families fear cancer or infection; the important practical distinction is from progressive symmetric erythrokeratodermia, which has fixed symmetrical plaques without the migratory erythema and a different prognosis, and from erythema gyratum repens, which is a rapidly moving wood-grain eruption in an adult that signals malignancy rather than a genetic disorder; treatment is ordinary good keratolytic care in most, with oral retinoids reserved for severe disease, accepting that they must be continued and carry teratogenic and skeletal risks, so contraception counselling is essential in women.",
age: "Infants, children and adults", specs: ["derm"],
keywords: ["erythrokeratoderma","erythrokeratodermia variabilis","gjb3 gjb4 connexin","migratory red patches that move in hours","fixed keratotic plaques with transient erythema","progressive symmetric erythrokeratoderma","acitretin","lifelong rash from infancy"],
related: ["ichthyosis","palmoplantar-keratoderma","psoriasis","erythroderma","darier-disease","photodermatoses","genetic-counselling","paraneoplastic-syndromes","nail-disorders","vitiligo"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient with a lifelong rash who has BOTH sharply bordered red patches that move and vanish within hours with heat, exercise or emotion AND fixed thick scaly plaques that stay for years has erythrokeratoderma; the migratory erythema is what gets misdiagnosed as urticaria or a drug reaction, the condition is harmless but lifelong, and oral acitretin is reserved for severe disease with contraception counselling.${r(1,2)}</p>
<div class="glance">
<div><h4>Two</h4><p>Lesion types.</p></div>
<div><h4>Red</h4><p>Moves in hours.</p></div>
<div><h4>Scaly</h4><p>Stays for years.</p></div>
<div><h4>Feels</h4><p>Burning, not itch.</p></div>
<div><h4>Genes</h4><p>Connexins.</p></div>
<div><h4>Severe</h4><p>Acitretin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask specifically whether the red patches move and disappear within hours — that question alone separates this from urticaria, a drug reaction or psoriasis in a child with a lifelong rash. Most patients do well with emollients and keratolytics. Reserve oral retinoids for severe disease, and counsel women of childbearing age about contraception before starting them ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; usually autosomal dominant connexin disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutant connexins form defective gap junctions in the epidermis, disturbing keratinocyte communication and differentiation and producing both vasomotor erythema and hyperkeratosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification of the variabilis and progressive symmetric forms.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Transient sharply bordered figurate erythema, migrating with heat, exercise, emotion or cold.</li><li>Fixed hyperkeratotic plaques on buttocks, extensor limbs and face.</li><li>Burning or stinging rather than true itch; onset usually in the first year; enlarged porcelain-white lunulae described.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Urticaria", "Weals last under 24 hours, no fixed plaques, responds to antihistamine"],["Psoriasis", "Silvery scale, nail pits, no migratory erythema"],["Erythema gyratum repens", "Rapid wood-grain pattern in an adult; look for cancer"],["Progressive symmetric erythrokeratoderma", "Fixed symmetrical plaques without migratory erythema"],["Netherton syndrome", "Ichthyosis linearis circumflexa, bamboo hair, atopy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; photograph the migratory lesions, as they change within hours.</li><li>GJB3, GJB4 and GJA1 sequencing where available.</li><li>Biopsy to exclude psoriasis where the picture is atypical.</li></ul>
` },

{ id: "staging", title: "Erythrokeratoderma tool", html: `
<p>Enter age and affected body surface, and note features: the tool grades severity and guides treatment.</p>
<div class="calc" data-calc="ekvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emollients, keratolytics and topical retinoids for mild or limited disease.${r(1,2)}</li><li>Oral acitretin for extensive disease, accepting that it must be continued long term.</li><li>Counsel on teratogenicity and contraception before starting a systemic retinoid.</li><li>Explain that the condition is lifelong but harmless, and not infectious.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Acitretin reduces scaling; hyperpigmentation may persist, and long-term toxicity limits chronic therapy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women of childbearing age: contraception is essential with retinoids.</li><li>Children: topical treatment first; reserve systemic retinoids for disabling disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diagnosed as chronic urticaria", "Look for the fixed plaques alongside the moving erythema"],["Rapidly moving rings in an adult", "Consider erythema gyratum repens and search for malignancy"],["Acitretin helping but pigmentation persisting", "Expected; continue and manage expectations"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic and psychological burden; retinoid toxicity with long-term use.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual, or 3-monthly with bloods while on a systemic retinoid.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lifelong rash with red patches and scaly plaques", [F.s("Ask whether the red patches move and vanish within hours"), F.a, F.d("Migratory erythema plus fixed keratotic plaques?"), F.b([["Yes", F.e("Erythrokeratoderma: emollients and keratolytics, acitretin if severe")], ["No", F.e("Psoriasis, urticaria or other keratinisation disorders")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as urticaria", "No response, years of delay", "Ask about the fixed plaques"],["Missing erythema gyratum repens in an adult", "Cancer missed", "Note age and speed of movement"],["Starting a retinoid without contraception advice", "Teratogenic harm", "Counsel first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two lesion types coexist?", "Transient migratory erythema and fixed keratotic plaques.")}
${qa("Intern/MO", "Which genes?", "GJB3 and GJB4, occasionally GJA1.")}
${qa("Specialist", "What limits acitretin?", "Long-term toxicity with the need for chronic therapy, and teratogenicity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Erythrokeratodermia variabilis et progressiva (via search summary). <a href="https://medlineplus.gov/genetics/condition/erythrokeratodermia-variabilis-et-progressiva" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Erythrokeratodermia variabilis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4430428" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, hallmark lesions and triggers, nail findings, treatment ladder and retinoid limits", "<span class='warn'>Search summary</span>", "MedlinePlus/reviews"],["Bedside signature and the key question, misdiagnoses, distinction from erythema gyratum repens", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ekvcalc"]], "qc")}
` }
]
});
