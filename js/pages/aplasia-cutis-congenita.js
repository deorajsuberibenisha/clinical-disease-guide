/* Aplasia cutis congenita — NEW (batch N-419, 22 Dec 2026). Related: neonatal-rashes, birthmarks, trisomy-13-18, epidermolysis-bullosa, neural-tube-defects, thyroid-pregnancy, wounds, hair-loss, genetic-counselling, cerebral-venous-thrombosis. Sources (search summaries): Frieden 1986 clinical review and classification (PubMed 3514708); Clinical management review (PubMed 21187755 — conservative vs surgery, early surgery large/exposed); StatPearls NBK535403; PMC8845208 (Frieden classification limits); J Perinatol 2017 (Springer jp.2017.142); DermNet NZ; J Med Case Rep 2021 (no consensus); Kim et al. Arch Otolaryngol 2001 (sagittal sinus haemorrhage case — title only). Incidence, scalp distribution, membranous/hair collar sign, skull defects, associations including methimazole, healing, large-defect risks, dressings, imaging recalled, marked. Calculator: acccalc. */
registerPage({
id: "aplasia-cutis-congenita",
title: "Aplasia cutis congenita",
subtitle: "Reviews (via search summary): Frieden 1986 classification — 9 groups by number/location of lesions and associated anomalies; Group 1 = scalp ACC without multiple anomalies; some patients cannot be classified; conservative treatment — dressings until complete re-epithelialisation; surgery (excision, grafts, flaps, tissue expansion) alternative; larger lesions or those exposing vital structures need early surgery, with conservative protection of exposed structures initially; case report of scalp ACC presenting with sagittal sinus haemorrhage; no consensus on management. Recalled: ~1 in 10,000 births; most (~70–85%) solitary scalp vertex defects near midline, < 2 cm, either ulcerated/crusted or healed membranous scar (\"membranous ACC\" — glistening, with \"hair collar sign\" suggesting neural tube remnant/encephalocele — imaging); underlying skull defect in ~15–30% of larger lesions; associations — Adams–Oliver (limb defects, cutis marmorata), trisomy 13 (Patau), epidermolysis bullosa (Bart syndrome), fetus papyraceus (truncal symmetric), methimazole exposure (carbimazole in pregnancy), Setleis; small lesions heal in weeks leaving hairless atrophic scar (alopecia — later excision); large defects (> 4 cm, skull defect, exposed dura/sinus) — risk of sagittal sinus haemorrhage, thrombosis, meningitis — mortality historically ~20%; keep moist (paraffin/silver dressings), avoid desiccation, topical antibiotic if infected; imaging (ultrasound/CT/MRI) for large/membranous/hair collar lesions; Bhutan context — differentiate from birth trauma/scalp electrode injury.",
age: "Neonates", specs: ["derm","neo","paeds","nsurg"],
keywords: ["aplasia cutis congenita","absent skin at birth","scalp defect newborn","congenital scalp ulcer","hair collar sign","membranous aplasia cutis","bald patch scalp since birth","adams oliver syndrome"],
related: ["neonatal-rashes","birthmarks","trisomy-13-18","epidermolysis-bullosa","neural-tube-defects","thyroid-pregnancy","wounds","hair-loss","genetic-counselling","cerebral-venous-thrombosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with a punched-out raw, crusted or shiny membrane-covered patch of absent skin, usually on the scalp crown, has aplasia cutis congenita; most small lesions heal by themselves with gentle moist dressings, leaving a bald scar, but large defects (over about 4 cm), an underlying skull defect, exposed dura or a ring of dark hair around the lesion ("hair collar") need imaging and urgent neurosurgical/plastic review because of bleeding from the sagittal sinus, infection and an underlying neural tube defect; check for associated limb defects, trisomy 13 and maternal carbimazole exposure.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Scalp vertex.</p></div>
<div><h4>Small</h4><p>Moist dressing.</p></div>
<div><h4>Large</h4><p>&gt; 4 cm: surgery.</p></div>
<div><h4>Danger</h4><p>Sinus bleed.</p></div>
<div><h4>Sign</h4><p>Hair collar.</p></div>
<div><h4>Check</h4><p>Limbs, drugs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, small scalp ACC can be managed at district level with gentle cleaning and non-adherent moist dressings; refer large defects, exposed dura or bone defects urgently to JDWNRH (neurosurgery/paediatric surgery); ask about maternal ${dr("carbimazole")} use ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000 births; mostly isolated scalp lesions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Heterogeneous: genetic (Adams–Oliver), vascular disruption, intrauterine infection, teratogens (methimazole), amniotic adhesions, incomplete neural tube closure (membranous type).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Conservative vs early surgical closure of large defects.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Well-demarcated ulcer, erosion or atrophic membranous scar.</li><li>Solitary vertex (most); multiple or limb/trunk in syndromes.</li><li>Hair collar sign; underlying skull defect palpable.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Scalp electrode/forceps injury", "Delivery history, irregular"],["Epidermolysis bullosa", "Blisters elsewhere"],["Neonatal herpes", "Vesicles, unwell"],["Encephalocele", "Pulsatile, transilluminates"],["Naevus sebaceus", "Yellow-orange hairless plaque"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Small isolated: clinical only.</li><li>Large/hair collar/membranous: ultrasound/CT/MRI for skull and neural tube defect.</li><li>Genetics if multiple anomalies.</li></ul>
` },

{ id: "staging", title: "Aplasia cutis tool", html: `
<p>Enter lesion size: the tool suggests management.</p>
<div class="calc" data-calc="acccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Small: clean, moist non-adherent dressing until healed.${r(1,2)}</li><li>Infected: topical ${dr("mupirocin")}.</li><li>Large/exposed dura or sinus: neurosurgical/plastic surgery — flaps/grafts; avoid desiccation.</li><li>Later: excision of alopecic scar if desired.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid adherent dressings; ${dr("silver_sulfadiazine")} sometimes used for large defects (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Syndromic: genetics, limb and cardiac review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bleeding from scalp defect", "Pressure, urgent neurosurgery — sagittal sinus"],["Large defect with skull gap", "Keep moist, transfer, imaging"],["Fever in neonate with ACC", "Sepsis/meningitis work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, sinus thrombosis, infection/meningitis, scarring alopecia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly until healed; plastic surgery later for scar.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with absent skin patch", [F.s("Size, skull defect, hair collar"), F.a, F.d("Large/exposed/hair collar?"), F.b([["Yes", F.e("Imaging, neurosurgery/plastics")], ["No", F.e("Moist dressing, heals")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Letting large defect dry", "Sinus haemorrhage", "Moist dressing"],["Ignoring hair collar", "Missed encephalocele", "Imaging"],["Blaming birth trauma", "Missed associations", "Look at limbs, history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Scalp vertex.")}
${qa("Intern/MO", "Dangerous complication of large defects?", "Sagittal sinus haemorrhage.")}
${qa("Specialist", "Drug association?", "Methimazole/carbimazole in pregnancy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Frieden IJ. Aplasia cutis congenita: clinical review and classification (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/3514708/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Aplasia cutis congenita: clinical management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21187755/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, conservative vs surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Size thresholds, associations, risks", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "acccalc"]], "qc")}
` }
]
});
