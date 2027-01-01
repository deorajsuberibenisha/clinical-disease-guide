/* Naevus sebaceus (of Jadassohn) — NEW (batch N-428, 22 Dec 2026). Related: birthmarks, aplasia-cutis-congenita, skin-cancer, melanocytic-naevi, hair-loss, xeroderma-pigmentosum, sturge-weber-syndrome, epilepsy-child, tumour-induced-osteomalacia, benign-skin-growths. Sources (search summaries): DermNet sebaceous naevus (clinical course, management); PMC4400528 and PMC7445102 (HRAS/KRAS mosaic RASopathy, 95%/5%, hotspot p.G13R, syndromic associations, centrofacial neurological risk); 18-year review of 651 patients (BCC 0.8%, trichoblastoma misdiagnosis); MDedge pediatric dermatology consult 2017 and 2018 case report (excision timing debate); eplasty nevus sebaceus of Jadassohn; NEJM Journal Watch summary; Medscape. Appearance at each age, permanence of hair loss, when to biopsy, Blaschko distribution work-up including hypophosphataemic rickets, excision technique and staged surgery recalled, marked. Calculator: nscalc. */
registerPage({
id: "naevus-sebaceus",
title: "Naevus sebaceus (of Jadassohn)",
subtitle: "Reviews (via search summary): older figures of 16% benign and 8% malignant tumours are now thought inflated; an 18-year review of 651 patients found basal cell carcinoma in only 5 (0.8%), and many earlier BCC diagnoses were probably trichoblastomas, which look similar histologically; trichoblastoma is the commonest neoplasm overall (about 7.4%) and BCC the commonest malignant one; excision timing is unresolved — one source advises delaying elective excision until adolescence while biopsying lesions that change in childhood, another states there is no definitive consensus on surgical intervention versus close observation, and a 2018 report suggests early excision may be less reasonable given the lower BCC incidence now reported; caused by postzygotic HRAS or KRAS mutations (a mosaic RASopathy), with HRAS in about 95% and KRAS in 5% of one series, and HRAS p.G13R a hotspot that may raise the risk of secondary malignancy; associated syndromes include phacomatosis pigmentokeratotica, didymosis aplasticosebacea and SCALP syndrome (sebaceus naevus, CNS malformations, aplasia cutis congenita, limbal dermoid, pigmented naevus); centrofacial lesions correlate with a higher risk of neurological abnormality including intellectual disability and seizures. Recalled: present at or soon after birth, usually on the scalp or face; appearance changes with age — in infancy a smooth, hairless, yellow-orange oval plaque (the bald patch parents notice), becoming verrucous and thickened at puberty under androgen drive, when secondary tumours may appear; the hair loss within it is permanent; diagnosis is clinical, dermoscopy helps, biopsy if a nodule, ulcer or bleeding appears; linear or extensive lesions following Blaschko lines suggest epidermal naevus syndrome — assess development, eyes, skeleton and for seizures, and consider brain imaging and vitamin D/phosphate (some cause FGF23-mediated hypophosphataemic rickets); management — reassure, photograph and review, full-thickness excision for cosmetic reasons or if a nodule develops (partial destruction such as laser or shave recurs and obscures later changes), multidisciplinary care for syndromic cases; cosmetic surgery is usually best planned with a plastic surgeon, often in stages for large scalp lesions.",
age: "Newborns, children and adolescents", specs: ["derm","paeds","surg"],
keywords: ["naevus sebaceus","nevus sebaceus","jadassohn","yellow plaque on scalp baby","bald patch scalp birth","hairless patch scalp child","epidermal naevus syndrome","verrucous scalp plaque puberty"],
related: ["birthmarks","aplasia-cutis-congenita","skin-cancer","melanocytic-naevi","hair-loss","xeroderma-pigmentosum","sturge-weber-syndrome","epilepsy-child","tumour-induced-osteomalacia","benign-skin-growths"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A smooth, hairless yellow-orange plaque on a baby's scalp or face is a naevus sebaceus — a mosaic HRAS or KRAS change that thickens and becomes warty at puberty; the old teaching of an 8% cancer risk was wrong (modern series find basal cell carcinoma in under 1%, with benign trichoblastoma the usual growth), so routine prophylactic excision is no longer required, but any nodule, ulcer or bleeding needs biopsy, and a large or linear lesion along Blaschko lines calls for assessment of development, eyes, bones and seizures.${r(1,2)}</p>
<div class="glance">
<div><h4>Birth</h4><p>Yellow plaque.</p></div>
<div><h4>Hair</h4><p>Absent for good.</p></div>
<div><h4>Puberty</h4><p>Becomes warty.</p></div>
<div><h4>Cancer</h4><p>Under 1%.</p></div>
<div><h4>Biopsy</h4><p>If a nodule.</p></div>
<div><h4>Linear</h4><p>Check syndrome.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, parents often present a baby with a bald yellow patch on the scalp fearing infection or ringworm: reassure them, photograph the lesion and review yearly. Excision is not urgent — refer to surgery if a lump develops or for cosmetic reasons later, and refer a large linear lesion for developmental and eye assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common congenital birthmark, about 0.3% of newborns (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A postzygotic HRAS or KRAS mutation in skin produces a mosaic overgrowth of sebaceous glands, hair follicles and epidermis along Blaschko lines.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether and when to excise; true malignancy rate.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infancy: smooth, hairless, yellow-orange oval plaque.</li><li>Puberty: verrucous, thickened, sometimes nodular.</li><li>Permanent hair loss within it; linear lesions in syndromic cases.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Aplasia cutis congenita", "Ulcer or scar at birth, no yellow plaque"],["Tinea capitis", "Scale, broken hairs, fungal microscopy"],["Epidermal naevus (keratinocytic)", "Brown, warty, not yellow"],["Juvenile xanthogranuloma", "Yellow nodule, appears later"],["Mastocytoma", "Urticates on rubbing"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical and dermoscopic assessment; photographs.</li><li>Biopsy if nodule, ulceration or bleeding.</li><li>If extensive/linear: development, eyes, skeleton, seizures; consider phosphate and brain imaging.</li></ul>
` },

{ id: "staging", title: "Naevus sebaceus tool", html: `
<p>Enter age and lesion size and note any change: the tool advises on monitoring versus excision.</p>
<div class="calc" data-calc="nscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; photograph and review (no routine prophylactic excision).${r(1,2)}</li><li>Full-thickness excision for a nodule or for cosmetic reasons, often staged for large scalp lesions.</li><li>Avoid laser or shave destruction — it recurs and hides later change.</li><li>Multidisciplinary care if syndromic.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No medical treatment shrinks it.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Extensive lesions: screen for rickets from FGF23 excess.</li><li>Centrofacial lesions: higher neurological risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New nodule in a teenager", "Excision biopsy"],["Large scalp lesion, cosmetic concern", "Staged excision or tissue expansion"],["Seizures with a linear facial lesion", "Brain imaging, neurology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary tumours (mostly benign), cosmetic and psychological effects, scarring after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly review, more often after puberty.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Yellow hairless scalp plaque", [F.s("Examine, photograph; assess extent"), F.a, F.d("Nodule, ulcer or bleeding?"), F.b([["Yes", F.e("Excision biopsy")], ["No", F.e("Reassure and review yearly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Quoting an 8% cancer risk", "Unnecessary surgery in children", "Modern series show under 1%"],["Laser or shave removal", "Recurs, hides change", "Full-thickness excision"],["Missing the linear form", "Syndrome overlooked", "Map along Blaschko lines"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is it usually found?", "The scalp or face, from birth.")}
${qa("Intern/MO", "Commonest secondary tumour?", "Trichoblastoma (benign).")}
${qa("Specialist", "Underlying mutation?", "Postzygotic HRAS (or KRAS).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet. Sebaceous naevus (via search summary). <a href="https://pro.dermnetnz.org/topics/sebaceous-naevus" target="_blank" rel="noopener">DermNet</a></li>
<li id="ref-2">Naevus sebaceus: mosaic RASopathy and tumour risk (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4400528" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tumour rates, trichoblastoma, HRAS/KRAS, excision debate", "<span class='warn'>Search summary</span>", "Reviews/series"],["Age-related appearance, work-up, surgical technique", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nscalc"]], "qc")}
` }
]
});
