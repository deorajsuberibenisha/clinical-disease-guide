/* Granuloma faciale — NEW (batch N-426, 22 Dec 2026). Related: cutaneous-small-vessel-vasculitis, cutaneous-lupus, sarcoidosis, acne-rosacea, skin-cancer, cutaneous-t-cell-lymphoma, drug-induced-lupus, cutaneous-tb, urticarial-vasculitis, kidney-biopsy. Sources (search summaries): Lindhaus and Elsner 2018 systematic review, Acta Derm Venereol 10.2340/00015555-2784 (topical calcineurin inhibitors most used, dapsone, eosinophil variability, mechanical options); StatPearls NBK539832; DermNet NZ granuloma faciale (demographics, course, extrafacial lesions); PCDS clinical guidance; Dermatology Online Journal (escholarship 5ws8s2j3); Medscape summary; 1966 clinical and histopathologic review (PubMed 5920767); MDedge distribution review. Non-granulomatous nature, morphology with follicular prominence, need for biopsy, absence of systemic disease, differential list, wider treatment list recalled, marked. Calculator: gfcalc. */
registerPage({
id: "granuloma-faciale",
title: "Granuloma faciale",
subtitle: "Reviews (via search summary): chronic, mostly asymptomatic red-brown papules and plaques on the face, mainly in middle-aged white men; some lesions tender, itchy or stinging; extrafacial lesions less common, usually on sun-exposed skin; course of exacerbations and remissions, spontaneous resolution rare, recurrence after treatment common; histopathology central — dense polymorphous dermal infiltrate with a Grenz zone, eosinophils classically prominent (though a systematic review found cases with few or none), vasculitic change with infiltrate in ectatic vessel walls and endothelial swelling; treatment — topical first-line, calcineurin inhibitors (especially tacrolimus) most frequently used, potent topical steroids, sometimes with topical dapsone; intralesional corticosteroids variable, may be combined with cryotherapy; pulsed-dye laser and surgical/ablative options for resistant disease, with warning about scarring and recurrence; systemic dapsone 300 mg/day reported favourable in a few cases after 3–5 months; Lindhaus and Elsner 2018 Acta Derm Venereol systematic review the key source. Recalled: despite the name it is not granulomatous and not infectious — it is a localised chronic fibrosing vasculitis/eosinophil-rich dermatosis; typically a single or few well-demarcated red-brown to violaceous plaques with prominent follicular openings (peau d'orange) and telangiectasia, often on the nose, cheek or forehead; diagnosis needs biopsy because it mimics lupus, sarcoidosis, lymphoma and tumours; no systemic disease association; differential — discoid lupus, sarcoidosis, cutaneous lymphoma (including Jessner infiltrate), erythema elevatum diutinum (considered related), rosacea, basal cell carcinoma, lupus vulgaris, fixed drug eruption; other reported treatments — intralesional triamcinolone, cryotherapy, dermabrasion, excision, topical PUVA, clofazimine, antimalarials, methotrexate, rituximab in refractory cases.",
age: "Middle-aged adults", specs: ["derm"],
keywords: ["granuloma faciale","red brown plaque on face","peau d orange plaque nose","eosinophilic facial plaque","grenz zone biopsy","chronic facial plaque not lupus","erythema elevatum relation","facial plaque tacrolimus"],
related: ["cutaneous-small-vessel-vasculitis","cutaneous-lupus","sarcoidosis","acne-rosacea","skin-cancer","cutaneous-t-cell-lymphoma","drug-induced-lupus","cutaneous-tb","urticarial-vasculitis","kidney-biopsy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A persistent, well-defined red-brown plaque on the nose, cheek or forehead of a middle-aged adult, with prominent follicular openings and surface telangiectasia but no symptoms and no systemic illness, is often granuloma faciale — a biopsy (dense eosinophil-rich infiltrate with a Grenz zone and vessel changes) is needed because lupus, sarcoid, lymphoma and skin cancer look similar; first-line treatment is topical tacrolimus or a potent steroid, with intralesional steroid, cryotherapy, pulsed-dye laser or dapsone for resistant disease, and recurrence is common.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Face.</p></div>
<div><h4>Look</h4><p>Red-brown plaque.</p></div>
<div><h4>Biopsy</h4><p>Grenz zone.</p></div>
<div><h4>Systemic</h4><p>None.</p></div>
<div><h4>First</h4><p>Tacrolimus.</p></div>
<div><h4>Course</h4><p>Recurs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a chronic facial plaque must be biopsied before long treatment: lupus vulgaris (cutaneous TB), leishmaniasis, discoid lupus and skin cancer are all in the differential. Topical a topical calcineurin inhibitor (tacrolimus ointment) or a potent steroid can be started once histology is known ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon, benign, chronic; no link with systemic disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A localised immune-complex small-vessel vasculitis with an eosinophil-rich, later fibrosing dermal infiltrate; the epidermis is spared, leaving the clear Grenz zone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best second-line treatment; whether it is a variant of erythema elevatum diutinum.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>One or few red-brown to violaceous plaques, sharply edged.</li><li>Prominent follicular openings (peau d'orange), telangiectasia.</li><li>Usually asymptomatic; sometimes itching or stinging.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Discoid lupus", "Scarring, scale, follicular plugging, ANA"],["Sarcoidosis", "Apple-jelly on diascopy, systemic features"],["Cutaneous lymphoma/Jessner", "Biopsy, clonality"],["Basal cell carcinoma", "Pearly edge, ulceration"],["Lupus vulgaris", "TB exposure, slow spread, biopsy/culture"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (essential).</li><li>Consider ANA, chest imaging if features suggest lupus/sarcoid.</li><li>Dermoscopy supportive.</li></ul>
` },

{ id: "staging", title: "Granuloma faciale tool", html: `
<p>Enter lesion size and duration: the tool sets out the treatment ladder.</p>
<div class="calc" data-calc="gfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Topical a topical calcineurin inhibitor (tacrolimus ointment) or potent topical steroid.${r(1,2)}</li><li>Intralesional steroid ± cryotherapy.</li><li>Resistant: pulsed-dye laser, dapsone (specialist), surgery (warn about scarring).</li><li>Sun protection; explain the relapsing course.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dapsone needs G6PD screening and blood monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Darker skin: laser with caution (pigment change).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["No response to topicals after 3 months", "Intralesional steroid or laser"],["Cosmetically disfiguring", "Discuss laser/surgery and scarring risk"],["Atypical or growing lesion", "Repeat biopsy — exclude malignancy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic disfigurement, scarring or pigment change after treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 months; longer term for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic facial plaque", [F.s("Biopsy"), F.a, F.d("Grenz zone with eosinophil-rich infiltrate?"), F.b([["Yes", F.e("Granuloma faciale: topical tacrolimus/steroid")], ["No", F.e("Treat per histological diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating without biopsy", "Missed cancer or TB", "Always biopsy"],["Expecting granulomas", "Histology misread", "It is not granulomatous"],["Promising cure", "Disappointment", "Warn about recurrence"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "The face, often nose or cheek.")}
${qa("Intern/MO", "Key histology feature?", "Grenz zone with eosinophil-rich infiltrate.")}
${qa("Specialist", "First-line treatment?", "Topical tacrolimus or a potent steroid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lindhaus C, Elsner P. Treatment of granuloma faciale: systematic review (via search summary). <a href="https://medicaljournals.se/acta/content/html/10.2340/00015555-2784" target="_blank" rel="noopener">Acta Derm Venereol</a></li>
<li id="ref-2">DermNet. Granuloma faciale (via search summary). <a href="https://dermnetnz.org/vascular/granuloma-faciale.html" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, histology, treatment ladder", "<span class='warn'>Search summary</span>", "Systematic review/DermNet"],["Morphology detail, differential, wider options", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gfcalc"]], "qc")}
` }
]
});
