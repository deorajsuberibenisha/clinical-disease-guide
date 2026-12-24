/* Naevus of Ota (oculodermal melanocytosis) — NEW (batch N-337, 22 Dec 2026). Related: melanocytic-naevi, hyperpigmentation-approach, glaucoma, uveal-melanoma, sturge-weber-syndrome, neurocutaneous-syndromes, vitiligo, idiopathic-guttate-hypomelanosis, erythema-dyschromicum-perstans, skin-cancer. Sources (search summaries): 2023 review of 77 studies (PubMed 36124432/38889079 — 1064 nm QS Nd:YAG most used and effective; picosecond 755/785 nm series effective with minimal adverse events); Asian pigmented lesion review (PMC5108992 — complications more common in Asian skin; NOTA commoner in Asians); WebMD/Wikipedia (glaucoma with ocular involvement; sclera in two-thirds; malignant change rare). Onset, eye surveillance, differentials, associations recalled, marked. Calculator: otacalc. */
registerPage({
id: "naevus-of-ota",
title: "Naevus of Ota (oculodermal melanocytosis)",
subtitle: "Blue-grey dermal melanocytosis in the trigeminal (V1/V2) area, often involving the sclera; commoner in Asians (via search summary). Via search summary: Q-switched 1064 nm Nd:YAG laser is the most-used treatment; picosecond lasers are emerging; Asian skin has more laser complications (PIH, hypopigmentation); Ocular involvement raises glaucoma risk; malignant change is rare; Recalled: Onset at birth or puberty; usually unilateral; female predominance; Yearly eye checks (IOP, fundus) for glaucoma and uveal melanoma; Differentials: Hori naevus (bilateral, acquired), melasma, Mongolian spot, naevus of Ito; Associations: Sturge-Weber, phakomatosis pigmentovascularis; Multiple laser sessions are needed;",
age: "Infancy or adolescence onset; mostly Asian females", specs: ["derm","eye"],
keywords: ["naevus of Ota","nevus of Ota","oculodermal melanocytosis","blue grey facial patch","scleral pigmentation","dermal melanocytosis Asian","Q-switched Nd:YAG laser","picosecond laser pigment","glaucoma pigment eye","uveal melanoma risk","Hori naevus differential","naevus of Ito"],
related: ["melanocytic-naevi","hyperpigmentation-approach","glaucoma","uveal-melanoma","sturge-weber-syndrome","neurocutaneous-syndromes","vitiligo","idiopathic-guttate-hypomelanosis","erythema-dyschromicum-perstans","skin-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A blue-grey or brown patch around one eye, forehead or cheek, often with grey-blue staining of the white of the eye, in an Asian child or young woman is naevus of Ota: refer for yearly eye pressure and fundus checks (glaucoma, rare uveal melanoma) and offer Q-switched or picosecond laser (several sessions) for cosmetic treatment, warning about pigment change in darker skin.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Blue-grey patch.</p></div>
<div><h4>Site</h4><p>V1/V2 + sclera.</p></div>
<div><h4>Who</h4><p>Asian females.</p></div>
<div><h4>Eye</h4><p>Yearly IOP.</p></div>
<div><h4>Treat</h4><p>QS/pico laser.</p></div>
<div><h4>Rare</h4><p>Melanoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, naevus of Ota is seen in dermatology clinics; laser may require referral abroad; ensure yearly eye checks for glaucoma ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.2–0.6% of Asians (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arrested dermal melanocytes from neural crest migration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best laser type.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Speckled blue-grey patch, scleral/iris pigment.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hori naevus, melasma, bruise, Mongolian spot, blue naevus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ophthalmology (IOP, fundus).</li></ul>
` },

{ id: "staging", title: "Naevus of Ota tool", html: `
<p>Enter details: the tool suggests follow-up.</p>
<div class="calc" data-calc="otacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Eye surveillance; laser.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Camouflage cosmetics; laser (procedure).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: earlier laser often needs fewer sessions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New nodule in patch", "Biopsy — melanoma"],["Raised IOP", "Glaucoma care"],["Bilateral late onset", "Hori naevus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Glaucoma, melanoma (rare), laser PIH.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly eye exam.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blue-grey periocular patch", [F.s("Check sclera"), F.a, F.d("Eye involved?"), F.b([["Yes", F.e("Yearly IOP/fundus")], ["No", F.e("Laser if wanted")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No eye check", "Missed glaucoma", "Refer"],["Bleaching creams", "No effect", "Laser"],["Calling it melasma", "Wrong treatment", "Colour/onset"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Colour?", "Blue-grey.")}
${qa("Intern/MO", "Eye risk?", "Glaucoma.")}
${qa("Specialist", "Laser?", "QS 1064 nm Nd:YAG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NOTA laser review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36124432/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Pigmented lesions in Asian skin (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5108992/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Picosecond laser NOTA (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38889079/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Laser, risks", "<span class='warn'>Search summary</span>", "Reviews"],["Surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "otacalc"]], "qc")}
` }
]
});
