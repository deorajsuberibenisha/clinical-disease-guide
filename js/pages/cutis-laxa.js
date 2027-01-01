/* Cutis laxa — NEW (batch N-430, 22 Dec 2026). Related: pseudoxanthoma-elasticum, marfan-ehlers-danlos, aortic-aneurysm-dissection, copd-adult, hernia-adult, hypermobility-spectrum-disorder, amyloidosis, myeloma-adult, genetic-counselling, loeys-dietz-syndrome. Sources (search summaries): MedlinePlus Genetics cutis laxa (inherited vs acquired, ~20% acquired, ELN dominant, recessive gene list, acquired triggers); GeneReviews FBLN5-related cutis laxa NBK5201 (emphysema, arterial involvement, cardiorespiratory failure commonest cause of death) and ATP6V0A2-related cutis laxa (PubMed 20301755 — symptomatic management list); Cutis laxa: a review, J Am Acad Dermatol 2012 (PubMed 22387031); PMC2986595, PMC3137780, PMC pmid/36849736 (acquired work-up, EFEMP2 aneurysms); Cleveland Clinic. Skin and facial appearance and contrast with Ehlers–Danlos, internal elastic tissue complications, acquired associations and drugs, biopsy with elastic stains, surveillance and surgical caveats recalled, marked. Calculator: clcalc. */
registerPage({
id: "cutis-laxa",
title: "Cutis laxa",
subtitle: "Reviews and GeneReviews (via search summary): most cases are inherited and usually appear in infancy or childhood, while about 20% are acquired, appear later in life and relate to destruction of normal elastic fibres, possibly after infection, skin inflammation (such as eczema or urticaria) or as a side effect of certain medications; autosomal dominant cutis laxa, the commonest form, is primarily caused by ELN variants; autosomal recessive forms arise from FBLN5, EFEMP2, LTBP4, ATP6V0A2, PYCR1 or ALDH18A1; FBLN5-related disease may be dominant or recessive and features cutis laxa, pulmonary emphysema and arterial involvement such as peripheral pulmonary artery stenosis and supravalvar aortic stenosis; in FBLN5-related disease cardiorespiratory failure from pulmonary emphysema is the commonest cause of death; ATP6V0A2-related cutis laxa features generalised cutis laxa, generalised connective tissue disorder findings, developmental delay and varied neurological findings, managed symptomatically — standard treatment for congenital hip dislocation, inguinal hernia, high myopia and seizures, with early intervention for developmental delay and surveillance for seizures and eye problems; in acquired cases review the history, comorbidities and medications and consider genetic analysis; diaphragmatic changes and arterial aneurysms seem more predominant in EFEMP2-related disease. Recalled: the skin is loose, inelastic and hangs in folds, and unlike Ehlers–Danlos it does not spring back when pulled and is not fragile or hyperextensible in the same way — the face looks prematurely aged with a hooked nose, long upper lip, everted lower eyelids and sagging cheeks from early childhood; internal elastic tissue is affected too, hence emphysema (sometimes in non-smoking children), bronchiectasis, aortic root dilatation and aneurysm, arterial tortuosity and stenosis, diverticula of the gut and bladder, hernias, rectal and uterine prolapse; acquired cutis laxa may follow a febrile illness or urticarial eruption and is associated with monoclonal gammopathy, multiple myeloma, lymphoma, amyloidosis, complement deficiency, penicillamine and isoniazid; investigations — skin biopsy with elastic stains (fragmented, sparse elastic fibres), echocardiogram and CT angiography of the aorta, lung function and CT chest, serum protein electrophoresis and light chains in acquired cases, gene panel; management — no treatment restores elastin, so care is surveillance and symptom control: no smoking (critical), pulmonary and cardiac review, hernia and prolapse repair (high recurrence), cosmetic/reconstructive surgery which may relapse, treat any underlying plasma cell disorder, genetic counselling.",
age: "Newborns to older adults", specs: ["derm","resp","cardio"],
keywords: ["cutis laxa","loose sagging skin","prematurely aged face child","skin hangs in folds","elastin elastic fibre disorder","emphysema in a child","acquired cutis laxa myeloma","eln fbln5"],
related: ["pseudoxanthoma-elasticum","marfan-ehlers-danlos","aortic-aneurysm-dissection","copd-adult","hernia-adult","hypermobility-spectrum-disorder","amyloidosis","myeloma-adult","genetic-counselling","loeys-dietz-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Skin that hangs in loose folds and does not spring back when pulled, giving a prematurely aged face from early childhood, is cutis laxa — a disorder of elastic fibres that also affects lung, artery, gut and bladder, so emphysema in a non-smoker, aortic dilatation, hernias and prolapse are part of the disease; most cases are inherited (ELN dominant, several recessive genes), but about a fifth are acquired and then demand a search for myeloma, lymphoma, amyloid or a drug cause, and since nothing restores elastin the work is surveillance, strict avoidance of smoking and surgery where needed.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Loose, sagging.</p></div>
<div><h4>Test</h4><p>Does not recoil.</p></div>
<div><h4>Lungs</h4><p>Emphysema.</p></div>
<div><h4>Aorta</h4><p>Dilates.</p></div>
<div><h4>Acquired</h4><p>Look for myeloma.</p></div>
<div><h4>Rule</h4><p>Never smoke.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child or adult with loose hanging skin needs an echocardiogram and lung function assessment at JDWNRH, not just a dermatology opinion. In adult-onset cases send serum protein electrophoresis and review drugs (isoniazid, penicillamine). The strongest advice to give is never to smoke and to avoid indoor smoke ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; about 80% inherited, 20% acquired ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Elastic fibres are sparse, fragmented or poorly assembled, so skin and the elastic tissue of lung, arteries and hollow organs lose recoil.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals; benefit of surgery given recurrence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Loose, inelastic skin in folds; aged facial appearance.</li><li>Emphysema, bronchiectasis, recurrent chest infection.</li><li>Aortic dilatation, arterial tortuosity, hernias, diverticula, prolapse.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Ehlers–Danlos syndromes", "Hyperextensible skin that recoils, fragile, joint hypermobility"],["Pseudoxanthoma elasticum", "Yellow papules on neck, angioid streaks"],["Ageing/solar elastosis", "Sun-exposed sites only, older adults"],["Geroderma osteodysplastica", "Sagging skin with osteoporosis, GORAB"],["Acquired (myeloma-associated)", "Adult onset, paraprotein"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy with elastic stains.</li><li>Echocardiogram and CT angiography; lung function and chest CT.</li><li>Serum protein electrophoresis and light chains if acquired; gene panel.</li></ul>
` },

{ id: "staging", title: "Cutis laxa tool", html: `
<p>Enter age of onset and note systemic features: the tool separates inherited from acquired and lists surveillance.</p>
<div class="calc" data-calc="clcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Absolute avoidance of smoking and smoke exposure.${r(1,2)}</li><li>Cardiac and respiratory surveillance; treat infections promptly.</li><li>Repair hernias and prolapse (expect recurrence); cosmetic surgery may relapse.</li><li>Treat any underlying plasma cell or lymphoid disorder; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review penicillamine and isoniazid in acquired cases.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with ATP6V0A2 disease: developmental, eye and seizure care.</li><li>Pregnancy: cardiovascular assessment beforehand.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Breathless child, never smoked", "Lung function and CT — emphysema"],["Adult-onset loose skin", "Screen for paraprotein and amyloid"],["Recurrent hernia", "Mesh repair, counsel on recurrence"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiorespiratory failure, aortic aneurysm and rupture, recurrent hernia, psychosocial effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual cardiac and respiratory review; lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Loose, non-recoiling skin", [F.s("Biopsy with elastic stains; echo, lung function"), F.a, F.d("Onset in adulthood?"), F.b([["Yes", F.e("Acquired: screen for myeloma, amyloid, drugs")], ["No", F.e("Inherited: gene panel, organ surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Confusing with Ehlers–Danlos", "Wrong surveillance", "Skin does not recoil in cutis laxa"],["Skin-only assessment", "Missed aortic or lung disease", "Echo and lung function"],["Missing a paraprotein", "Untreated myeloma", "Electrophoresis in adult onset"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is abnormal?", "Elastic fibres.")}
${qa("Intern/MO", "Commonest dominant gene?", "ELN.")}
${qa("Specialist", "What must be excluded in acquired cases?", "Monoclonal gammopathy, myeloma, lymphoma and amyloidosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Cutis laxa (via search summary). <a href="https://medlineplus.gov/genetics/condition/cutis-laxa" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">GeneReviews. FBLN5-related cutis laxa (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK5201/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Inherited vs acquired proportions, genes, ATP6V0A2 management", "<span class='warn'>Search summary</span>", "MedlinePlus/GeneReviews"],["Clinical appearance, systemic complications, acquired work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "clcalc"]], "qc")}
` }
]
});
