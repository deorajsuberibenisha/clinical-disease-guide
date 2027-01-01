/* Camurati–Engelmann disease (progressive diaphyseal dysplasia) — NEW (batch N-427, 22 Dec 2026). Related: osteopetrosis, rickets-child, melorheostosis, fibrous-dysplasia, hypophosphatasia, duchenne-muscular-dystrophy, limping-child, hearing-loss, raised-icp-adult, pachydermoperiostosis. Sources (search summaries): GeneReviews Camurati–Engelmann disease NBK1156 (features, TGFB1 > 90% detection, Ribbing disease same disorder, pain management, corticosteroid/losartan blood-pressure note); Van Hul et al. Calcif Tissue Int 2019 s00223-019-00532-1 (corticosteroids relieve pain and weakness; type I receptor targeting preclinical); MedlinePlus Genetics; University of Antwerp repository; PubMed 15894597, 15326622, 30721323. Inheritance and expressivity, body habitus, skull base complications, radiographic detail, bone scan, differential, steroid regimen and cautions recalled, marked. Calculator: cedcalc. */
registerPage({
id: "camurati-engelmann-disease",
title: "Camurati–Engelmann disease (progressive diaphyseal dysplasia)",
subtitle: "GeneReviews and reviews (via search summary): characterised by hyperostosis of the long bones and skull, proximal muscle weakness, limb pain, a wide-based waddling gait and joint contractures; bone pain ranges from mild to severe and increases with stress, activity or cold weather; Camurati–Engelmann disease and Ribbing disease are both caused by pathogenic variants in TGFB1 and are phenotypic variations of the same disorder; TGFB1 sequence analysis finds a pathogenic variant in more than 90% of probands; treatment options are mostly limited to corticosteroids, which may relieve pain and improve muscle weakness and fatigue; GeneReviews — pain managed with analgesics, non-pharmacological methods and occasionally surgery, with adjustment of corticosteroids or losartan as needed for blood pressure (not evidence that losartan treats the bone disease); preclinical work shows targeting the type I receptor improves the high bone turnover. Recalled: autosomal dominant, variable expression and penetrance; onset usually in childhood or adolescence; classic picture — thin child with little subcutaneous fat, long limbs, poor muscle bulk, leg pain, difficulty running and a waddling gait, sometimes delayed puberty; skull base involvement can cause headache, hearing loss, visual loss, facial palsy and raised intracranial pressure; X-ray is diagnostic — symmetrical fusiform thickening of the cortex of the diaphyses of long bones (both periosteal and endosteal) sparing the metaphyses and epiphyses, often with skull base sclerosis; bone scan shows increased diaphyseal uptake; differential — Ribbing disease (later onset, tibial, fewer systemic features), osteopetrosis (fractures, marrow failure), craniodiaphyseal dysplasia, hyperphosphatasia, Erdheim–Chester disease, chronic recurrent multifocal osteomyelitis, secondary hypertrophic osteoarthropathy; management — prednisolone in low alternate-day doses often relieves pain markedly (watch growth suppression, osteoporosis, adrenal suppression), NSAIDs, physiotherapy, calcium and vitamin D, hearing and vision monitoring, rarely surgical decompression of cranial nerves; losartan has been tried on the basis of TGF-beta signalling with mixed reports.",
age: "Children and adolescents (lifelong)", specs: ["ortho","paeds","rheum"],
keywords: ["camurati engelmann","progressive diaphyseal dysplasia","waddling gait leg pain thin child","thick long bone cortex x-ray","tgfb1 bone disease","ribbing disease","hyperostosis diaphysis","bone pain worse in cold"],
related: ["osteopetrosis","rickets-child","melorheostosis","fibrous-dysplasia","hypophosphatasia","duchenne-muscular-dystrophy","limping-child","hearing-loss","raised-icp-adult","pachydermoperiostosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A thin child or teenager with aching legs, weak thigh muscles, a wide waddling gait and X-rays showing symmetrical thickening of the cortex along the shafts (but not the ends) of the long bones has Camurati–Engelmann disease, caused by an activating TGFB1 variant; skull base thickening can threaten hearing, vision and the facial nerve, and low-dose alternate-day prednisolone often relieves pain and weakness strikingly, alongside analgesia, physiotherapy and regular eye and ear checks.${r(1,2)}</p>
<div class="glance">
<div><h4>Bones</h4><p>Thick shafts.</p></div>
<div><h4>Gait</h4><p>Waddling.</p></div>
<div><h4>Gene</h4><p>TGFB1.</p></div>
<div><h4>Skull</h4><p>Nerve risk.</p></div>
<div><h4>Relief</h4><p>Low-dose steroid.</p></div>
<div><h4>Cold</h4><p>Worsens pain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with chronic leg pain and a waddling gait should have plain X-rays of the femur and tibia — the diaphyseal cortical thickening is diagnostic and needs no expensive test. Low-dose alternate-day ${dr("prednisolone")} under paediatric supervision often helps; genetic confirmation needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant bone dysplasia; same disorder as Ribbing disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>TGFB1 variants release excess active transforming growth factor beta, increasing periosteal and endosteal bone formation along the diaphyses and at the skull base.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid dosing; whether losartan helps the bone disease.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Limb pain, worse with activity and cold.</li><li>Proximal weakness, waddling gait, contractures.</li><li>Thin build; headache, hearing or visual loss if skull base involved.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Osteopetrosis", "Fractures, marrow failure, dense metaphyses"],["Chronic recurrent multifocal osteomyelitis", "Metaphyseal lesions, relapses, MRI"],["Hypophosphatasia", "Low alkaline phosphatase, teeth lost early"],["Erdheim–Chester disease", "Adults, BRAF, organ infiltration"],["Muscular dystrophy", "Normal X-rays, high CK"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-rays of long bones and skull (diagnostic).</li><li>Alkaline phosphatase, calcium, phosphate, CK, ESR.</li><li>TGFB1 genetic testing; audiometry and visual fields.</li></ul>
` },

{ id: "staging", title: "Camurati–Engelmann tool", html: `
<p>Enter age, pain score and whether cranial symptoms are present: the tool sets out the next steps.</p>
<div class="calc" data-calc="cedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low-dose alternate-day ${dr("prednisolone")} for pain and weakness.${r(1,2)}</li><li>Analgesia (${dr("paracetamol")}, NSAIDs), physiotherapy, warmth.</li><li>Calcium and ${dr("cholecalciferol")}; monitor growth and bone density.</li><li>Audiology, ophthalmology; surgery rarely for nerve compression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term steroids: watch growth, bone density and adrenal suppression.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth monitoring, school support.</li><li>Family members: examine and consider testing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hearing or vision loss", "Urgent imaging of skull base, specialist referral"],["Steroid side effects", "Lowest effective alternate-day dose"],["Diagnosis uncertain", "TGFB1 testing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, disability, cranial neuropathy, steroid effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly: pain, gait, growth, hearing, vision.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with leg pain and waddling gait", [F.s("Long bone X-rays"), F.a, F.d("Symmetrical diaphyseal cortical thickening?"), F.b([["Yes", F.e("Camurati–Engelmann: TGFB1 test, steroid trial")], ["No", F.e("Consider myopathy, CRMO, other dysplasia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as growing pains", "Years of untreated pain", "X-ray persistent bone pain"],["Missing skull base disease", "Deafness, blindness", "Audiometry and visual fields"],["High-dose daily steroids", "Growth failure", "Low alternate-day dosing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which part of the bone?", "The diaphysis (shaft).")}
${qa("Intern/MO", "Which treatment relieves pain?", "Low-dose corticosteroid.")}
${qa("Specialist", "Gene?", "TGFB1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Camurati–Engelmann disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1156/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Van Hul W et al. Camurati–Engelmann disease review (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s00223-019-00532-1.pdf" target="_blank" rel="noopener">Calcif Tissue Int</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, TGFB1, corticosteroids, Ribbing overlap", "<span class='warn'>Search summary</span>", "GeneReviews/review"],["Radiology detail, skull base, steroid cautions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cedcalc"]], "qc")}
` }
]
});
