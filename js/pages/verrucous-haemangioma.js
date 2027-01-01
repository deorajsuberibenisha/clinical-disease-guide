/* Verrucous haemangioma (verrucous venous malformation) — NEW (batch N-452, 22 Dec 2026). Related: vascular-malformations, infantile-haemangioma, klippel-trenaunay-syndrome, pik3ca-related-overgrowth, kaposiform-haemangioendothelioma, tufted-angioma, naevus-sebaceus, epidermal-naevus-syndrome, skin-cancer, lymphoedema. Sources (search summaries): Couto et al. 2015 (PMC4375628 — somatic mosaic MAP3K3 variant; non-hereditary congenital vascular anomaly of aberrant clusters of malformed dermal venule-like channels underlying hyperkeratotic skin; MAP3K3 dysfunction probably causative); case series on diagnosis (triad of persistent hyperkeratotic plaques, expanding vascular channels on histopathology and genetic confirmation of the recurrent MAP3K3 missense variant; GLUT-1, D2-40 and Prox-1 immunohistochemistry; frequent misdiagnosis as lymphatic malformation); subcutaneous variant study (MAP3K3 variant by droplet digital polymerase chain reaction in three of six specimens); Acta Derm Venereol and facial case series (complete excision optimal; excision first for hyperkeratosis with laser for erythema; laser or topical sirolimus for superficial lesions); retrospective series of ten on oral sirolimus; PMC12423663 case with recurrence after carbon dioxide laser. The clinical evolution from flat vascular patch to warty plaque, the diagnostic value of negative GLUT-1 and D2-40, the deep extension explaining recurrence after superficial treatment, the value of pre-treatment magnetic resonance imaging, and the absence of involution recalled, marked. Calculator: vvmcalc. */
registerPage({
id: "verrucous-haemangioma",
title: "Verrucous haemangioma (verrucous venous malformation)",
subtitle: "Case series and studies (via search summary): formerly called verrucous haemangioma, this is a slow-flow venous malformation that often gets misdiagnosed as a lymphatic malformation, and diagnosis rests on a triad of the characteristic clinical presentation of persistent hyperkeratotic plaques, histopathological evidence of expanding vascular channels, and genetic confirmation of the recurrent MAP3K3 missense variant, with immunohistochemistry for GLUT-1, D2-40 and Prox-1 and molecular testing helping especially at atypical sites, and in one study of the subcutaneous variant a MAP3K3 variant was identified by droplet digital polymerase chain reaction in three of six specimens; the original 2015 study linked a somatic mosaic MAP3K3 variant to the condition, describing it as a non-hereditary congenital vascular anomaly comprised of aberrant clusters of malformed dermal venule-like channels underlying hyperkeratotic skin, and concluded that MAP3K3 dysfunction probably causes it in humans; on treatment, several studies support that complete excision is optimal, a facial case series suggests surgical excision is first recommended for hyperkeratosis while laser therapy is effective for erythema and that excision can remove subcutaneous mass and severe hyperkeratosis with laser or topical sirolimus for superficial lesions, a retrospective series of ten patients suggested that oral sirolimus may be safe and effective, treatment is difficult in large lesions and often requires a multidisciplinary approach including laser, surgery and pharmacological therapy, and recurrence after incomplete treatment is possible, with one case recurring at age 9 after carbon dioxide laser at about 8 years that left a scar; the evidence is mainly case series and small retrospective cohorts with no large comparative trials or formal guidelines. Recalled: the lesion is present at birth or appears in early childhood as a bluish-red soft patch or plaque, usually on one lower limb, that is initially smooth and is therefore mistaken for a port-wine stain or an infantile haemangioma, and then over years becomes progressively thickened, warty and hyperkeratotic, often in a linear or segmental pattern, bleeding when knocked and becoming malodorous and infected — that evolution from flat and vascular to warty and keratotic is the history that identifies it; the crucial practical point is that GLUT-1 is NEGATIVE, which separates it from infantile haemangioma, and D2-40 is negative, which separates it from lymphatic malformation, so requesting these stains on the biopsy settles a diagnosis that is otherwise repeatedly wrong; the deep component extends into subcutaneous tissue and sometimes muscle, which is why superficial treatments such as laser or shaving recur almost invariably while complete full-thickness excision with grafting does not, and why magnetic resonance imaging before treatment is worth doing; the lesion never involutes, unlike an infantile haemangioma, so waiting is not a strategy.",
age: "Newborns, children and adults", specs: ["derm","surg","paeds"],
keywords: ["verrucous haemangioma","verrucous venous malformation","map3k3","warty vascular plaque on the leg","glut-1 negative vascular lesion","lesion that never involutes","bleeding hyperkeratotic vascular plaque","recurrence after superficial laser"],
related: ["vascular-malformations","infantile-haemangioma","klippel-trenaunay-syndrome","pik3ca-related-overgrowth","kaposiform-haemangioendothelioma","tufted-angioma","naevus-sebaceus","epidermal-naevus-syndrome","skin-cancer","lymphoedema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A bluish-red patch on one leg present from birth that becomes progressively warty, hyperkeratotic and prone to bleeding is a verrucous venous malformation — GLUT-1 negative separates it from infantile haemangioma and D2-40 negative from lymphatic malformation; it extends into subcutaneous tissue, so laser or shaving recurs almost invariably and it NEVER involutes.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Usually one leg.</p></div>
<div><h4>Change</h4><p>Flat then warty.</p></div>
<div><h4>GLUT-1</h4><p>Negative.</p></div>
<div><h4>Depth</h4><p>Into the fat.</p></div>
<div><h4>Laser</h4><p>Recurs.</p></div>
<div><h4>Waiting</h4><p>Pointless.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, request GLUT-1 and D2-40 on the biopsy of any warty vascular plaque — negative for both settles a diagnosis that is otherwise repeatedly called a lymphatic malformation or a haemangioma. Image before treatment, because the lesion extends into subcutaneous tissue, and do not offer watchful waiting: this lesion never involutes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Non-hereditary congenital slow-flow venous malformation from a somatic mosaic MAP3K3 variant ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aberrant clusters of malformed dermal venule-like channels underlie hyperkeratotic skin, with extension into subcutis and sometimes muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Excision versus sirolimus; no comparative trials exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bluish-red soft patch or plaque at birth or in early childhood, usually on one lower limb, often linear or segmental.</li><li>Progressive thickening to warty hyperkeratotic plaques over years, bleeding when knocked, becoming malodorous and infected.</li><li>Deep extension into subcutaneous tissue; no involution.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infantile haemangioma", "GLUT-1 POSITIVE; involutes"],["Lymphatic malformation", "D2-40 positive; clear vesicles"],["Angiokeratoma circumscriptum", "Similar appearance; different histology"],["Epidermal naevus", "No vascular channels"],["Klippel-Trenaunay syndrome", "Limb overgrowth with capillary and venous malformation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy with histopathology and immunohistochemistry for GLUT-1, D2-40 and Prox-1.</li><li>MAP3K3 testing, including droplet digital polymerase chain reaction on tissue.</li><li>Magnetic resonance imaging before treatment to define depth.</li></ul>
` },

{ id: "staging", title: "Verrucous venous malformation tool", html: `
<p>Note the features present: the tool confirms the diagnosis and chooses the treatment.</p>
<div class="calc" data-calc="vvmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complete full-thickness excision, with grafting where needed, is the treatment most likely to be definitive.${r(1,2)}</li><li>Laser therapy helps erythema and superficial change but recurs when the deep component is left.</li><li>Oral sirolimus has been reported safe and effective in a small series; topical sirolimus for superficial lesions.</li><li>Large lesions need a multidisciplinary approach combining surgery, laser and drug treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug replaces excision for the deep component.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: the lesion may look like a port-wine stain before it thickens.</li><li>Adults: chronic bleeding, infection and odour drive the request for treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrence after laser", "The deep component was left; consider excision"],["Very large lesion", "Multidisciplinary planning; staged treatment"],["Diagnosis disputed", "GLUT-1 and D2-40 immunohistochemistry"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent bleeding, secondary infection, odour and disfigurement, scarring after incomplete treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after treatment for recurrence; lifelong if the lesion is extensive.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Warty vascular plaque on a limb since childhood", [F.s("Biopsy with GLUT-1, D2-40 and Prox-1; MAP3K3 testing; magnetic resonance imaging"), F.a, F.d("GLUT-1 and D2-40 both negative with expanded vascular channels?"), F.b([["Yes", F.e("Verrucous venous malformation: complete excision, with laser or sirolimus as adjuncts")], ["No", F.e("Infantile haemangioma or lymphatic malformation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for involution", "It never involutes", "Plan treatment"],["Superficial laser alone", "Almost invariable recurrence", "Image the depth and excise"],["Omitting immunohistochemistry", "Repeated misdiagnosis", "Request GLUT-1 and D2-40"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene is involved?", "MAP3K3, as a somatic mosaic variant.")}
${qa("Intern/MO", "Which stain separates it from infantile haemangioma?", "GLUT-1, which is negative here.")}
${qa("Specialist", "Why does laser alone recur?", "The malformation extends into subcutaneous tissue.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Somatic MAP3K3 mutation in verrucous venous malformation (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4375628" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Verrucous venous malformation: diagnosis and treatment series (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12423663/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MAP3K3 basis, diagnostic triad and immunohistochemistry, excision and laser roles, sirolimus series, recurrence report, weak evidence base", "<span class='warn'>Search summary</span>", "2015 study/case series"],["Clinical evolution from flat to warty, diagnostic value of negative stains, deep extension explaining recurrence, pre-treatment imaging, absence of involution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vvmcalc"]], "qc")}
` }
]
});
