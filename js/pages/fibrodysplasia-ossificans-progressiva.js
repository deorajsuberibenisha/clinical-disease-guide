/* Fibrodysplasia ossificans progressiva (FOP) — NEW (batch N-422, 22 Dec 2026). Related: heterotopic-ossification, hallux-valgus, soft-tissue-sarcoma, lumps-lipoma-cyst, difficult-airway, scoliosis, genetic-counselling, chronic-pain, falls-older-adults, ild-adult. Sources (search summaries): GeneReviews FOP (PubMed 32525643 — great toe, HO, avoid IM injections/arterial punctures, palovarotene ages); Springer 2026 article summary; DrugBank palovarotene; UNC MEDRAC Sohonos 2026 (FDA approval Aug 2023); DDDT narrative review of phase II/III trials (palovarotene efficacy, physeal closure, garetosmab); PMC6533435, PMC10378717; Preprints 2026. Incidence, inheritance, flare pattern, sparing, complications, survival, diagnosis without biopsy, prednisolone regimen, dental/immunisation/anaesthesia precautions, ICC guidelines recalled, marked. Calculator: fopcalc. */
registerPage({
id: "fibrodysplasia-ossificans-progressiva",
title: "Fibrodysplasia ossificans progressiva (FOP)",
subtitle: "GeneReviews and reviews (via search summary): ACVR1 variants (R206H classic); congenital bilateral great toe malformations (hallux valgus) with early-onset heterotopic ossification (HO) — spontaneous or trauma-triggered; anomalies of great toes, thumbs and vertebrae; supportive care — avoid intramuscular injections and arterial punctures; palovarotene FDA approved August 2023 to reduce HO (females ≥ 8, males ≥ 10 years) — reduced HO progression in trials, risk of premature physeal closure; garetosmab (anti-activin A) investigational — fewer new lesions, systemic adverse events; trials small. Recalled: ~1 in 1–2 million; most de novo autosomal dominant; flare-ups — painful soft-tissue swellings of neck/back/shoulders in first decade, often misdiagnosed as tumour (biopsy and excision worsen disease — avoid), progressing cranial to caudal, dorsal to ventral, proximal to distal; diaphragm, tongue, heart, smooth muscle spared; joint ankylosis, thoracic insufficiency (restrictive lung disease, right heart failure), jaw ankylosis (malnutrition), falls, hearing loss; median survival ~56 years — cardiorespiratory failure; diagnosis clinical (toes + soft-tissue swellings), confirm ACVR1 genetic test; X-ray/CT shows HO — no biopsy; flares — short course high-dose prednisolone within 24 h for major joints/jaw (e.g. 2 mg/kg/day for 4 days), NSAIDs/COX-2 inhibitors, ice; avoid surgery to remove HO (recurs), dental care — avoid mandibular blocks/jaw overstretching; immunisations subcutaneous not IM; fall prevention; anaesthesia — awake fibreoptic intubation; international clinical consensus guidelines (ICC on FOP).",
age: "Children and adults", specs: ["ortho","paeds","rheum"],
keywords: ["fibrodysplasia ossificans progressiva","fop","stone man disease","acvr1","big toe malformation bone in muscle","progressive heterotopic ossification","palovarotene","neck lump child turns to bone"],
related: ["heterotopic-ossification","hallux-valgus","soft-tissue-sarcoma","lumps-lipoma-cyst","difficult-airway","scoliosis","genetic-counselling","chronic-pain","falls-older-adults","ild-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with short, bent great toes (from birth) who develops painful swellings of the neck, back or shoulders that later turn hard has fibrodysplasia ossificans progressiva until proven otherwise — do NOT biopsy or excise the lumps, avoid intramuscular injections and arterial punctures, confirm with ACVR1 genetic testing, treat flares of major joints or jaw early with a short course of high-dose prednisolone, and refer to an FOP expert (palovarotene for eligible older children and adults).${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Great toes.</p></div>
<div><h4>Lumps</h4><p>Neck/back flares.</p></div>
<div><h4>Never</h4><p>Biopsy, IM.</p></div>
<div><h4>Gene</h4><p>ACVR1.</p></div>
<div><h4>Flare</h4><p>Prednisolone early.</p></div>
<div><h4>Drug</h4><p>Palovarotene.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any child with malformed great toes and new back/neck lumps should not have a biopsy or surgery; give vaccines subcutaneously, treat flares with ${dr("prednisolone")} and ${dr("ibuprofen")}, and arrange specialist and genetic referral via JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare (~1 in 1–2 million), mostly new mutations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gain-of-function ACVR1 (ALK2) responds abnormally to activin A, driving muscle and connective tissue to form cartilage then bone after inflammation or injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit–risk of palovarotene in children; role of garetosmab.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short, valgus great toes from birth.</li><li>Flares: painful soft-tissue swelling, then ossification.</li><li>Progressive joint immobility, scoliosis, restricted chest, jaw locking.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Soft-tissue sarcoma", "No toe anomaly; imaging differs"],["Aggressive fibromatosis", "No progression pattern"],["Juvenile dermatomyositis", "Rash, weakness, calcinosis"],["Progressive osseous heteroplasia", "Skin ossification, GNAS"],["Traumatic myositis ossificans", "Single site, trauma"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; X-ray of toes and lesions.</li><li>ACVR1 genetic testing.</li><li>Avoid biopsy; lung function, echo, hearing.</li></ul>
` },

{ id: "staging", title: "FOP tool", html: `
<p>Enter age: the tool gives flare and safety advice.</p>
<div class="calc" data-calc="fopcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid trauma, IM injections, biopsy, surgery on HO.${r(1,2)}</li><li>Flare of major joint/jaw: ${dr("prednisolone")} 2 mg/kg/day for 4 days (start within 24 h); NSAIDs.</li><li>Palovarotene (specialist; age limits).</li><li>Physiotherapy (gentle), fall prevention, adaptive aids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vaccines subcutaneous; dental care without stretching the jaw.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anaesthesia: awake fibreoptic intubation, experienced team.</li><li>Pregnancy: high risk; specialist care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with neck lump referred for biopsy", "Look at toes first — stop biopsy"],["Jaw flare", "Urgent prednisolone"],["Chest infection", "Early treatment — restrictive lungs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ankylosis, thoracic insufficiency, malnutrition, falls, hearing loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist review; lung function and echo periodically.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with soft-tissue lumps", [F.s("Examine great toes"), F.a, F.d("Toe malformation?"), F.b([["Yes", F.e("Suspect FOP: no biopsy, ACVR1 test")], ["No", F.e("Usual lump work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy of flare lump", "Triggers ossification", "Check toes"],["IM vaccines", "Flare at site", "Subcutaneous route"],["Excising HO", "Recurs, worse", "Avoid surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Congenital clue?", "Malformed great toes.")}
${qa("Intern/MO", "What to avoid?", "Biopsy, IM injections, arterial puncture.")}
${qa("Specialist", "Approved drug?", "Palovarotene.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Fibrodysplasia ossificans progressiva (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32525643/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Narrative review of phase II and III trials in FOP (via search summary). <a href="https://www.dovepress.com/a-narrative-review-of-phase-ii-and-iii-clinical-trials-for-the-pharmac-peer-reviewed-fulltext-article-DDDT" target="_blank" rel="noopener">Dovepress</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, toes, injection avoidance, palovarotene", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Flare pattern, prednisolone regimen, survival", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fopcalc"]], "qc")}
` }
]
});
