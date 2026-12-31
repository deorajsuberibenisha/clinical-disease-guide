/* Gorham–Stout disease (vanishing bone disease) — NEW (batch N-415, 22 Dec 2026). Related: chylothorax, bone-tumours, lymphangioleiomyomatosis, chylous-ascites, osteoporosis-adult, myeloma-adult, hyperparathyroidism, fracture-adult, bone-metastases, chronic-nonbacterial-osteomyelitis. Sources (search summaries): PMC12401702 (lymphatic/vascular proliferation, no consensus); Lymphology (Arizona library — bisphosphonates + IFN-α2b first-line); PMC8788153 (bisphosphonates anti-osteoclastic; radiotherapy localised, interferon extensive); PMC4123459 (chylothorax options, no modality arrests disease); PMC7446191 (2020 sirolimus case and review); BMC Musculoskelet Disord 2020 (s12891-020-03540-7 — paediatric series, delayed diagnosis); EyeWiki; PMC1183435. Demographics, sites, presentation, radiographic signs, histology markers, exclusion, thoracic/spinal complications, labs, differential, supportive care recalled, marked. Calculator: gsdcalc. */
registerPage({
id: "gorham-stout-disease",
title: "Gorham–Stout disease (vanishing bone disease)",
subtitle: "Reviews and case series (via search summary): rare lymphatic and vascular proliferation causing progressive bone loss; therapies — surgery, radiotherapy, drugs — none curative, no consensus; bisphosphonates and interferon-α2b most used (combination suggested first-line medical therapy based on published cases); bisphosphonates act anti-osteoclastic; radiotherapy for localised lesions, interferon for extensive; sirolimus emerging — stabilises or reduces symptoms and improves quality of life; chylothorax options — pleurectomy, pleurodesis, thoracic duct ligation, radiotherapy, interferon, bleomycin; delayed diagnosis may lead to fatal complications (paediatric series). Recalled: children and young adults, no sex/inheritance pattern; sites — shoulder girdle, pelvis, skull, jaw, ribs, spine; presentation — pain, swelling, pathological fracture, sudden onset after minor trauma; X-ray — progressive osteolysis, tapering (\"sucked candy\") bone ends, no periosteal reaction or sclerosis; MRI; biopsy — thin-walled lymphatic/vascular channels replacing bone (D2-40/podoplanin positive); diagnosis of exclusion (infection, tumour, metabolic); chylothorax/pericardial effusion from thoracic involvement → mortality; spinal involvement → neurological deficit, CSF leak; ALP normal or mildly raised; differential — generalised lymphatic anomaly, kaposiform lymphangiomatosis, osteolytic metastases, myeloma, hyperparathyroidism, infection, Langerhans cell histiocytosis; supportive — vitamin D, fracture fixation/reconstruction (bone grafts often resorb), MCT diet/octreotide for chylothorax.",
age: "Children and young adults (< 40 years)", specs: ["ortho","onc","paeds","resp"],
keywords: ["gorham stout disease","gorham disease","vanishing bone disease","phantom bone disease","massive osteolysis","disappearing bone","lymphatic malformation bone","chylothorax bone lysis","sucked candy bone"],
related: ["chylothorax","bone-tumours","lymphangioleiomyomatosis","chylous-ascites","osteoporosis-adult","myeloma-adult","hyperparathyroidism","fracture-adult","bone-metastases","chronic-nonbacterial-osteomyelitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Progressive "melting away" of bone in a child or young adult — pain, swelling or a fracture after minor trauma, with X-rays showing bone that gradually disappears and tapers, without new bone formation — suggests Gorham–Stout disease, a lymphatic malformation of bone; biopsy and exclude tumour, infection and metabolic causes; watch closely for chylothorax (life-threatening with rib/spine involvement); treat with bisphosphonates, interferon or sirolimus, plus radiotherapy for localised disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Bone</h4><p>Vanishing.</p></div>
<div><h4>Who</h4><p>Young.</p></div>
<div><h4>X-ray</h4><p>Tapered ends.</p></div>
<div><h4>Danger</h4><p>Chylothorax.</p></div>
<div><h4>Drugs</h4><p>Sirolimus, BP.</p></div>
<div><h4>Local</h4><p>Radiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, unexplained progressive bone loss in a young patient needs biopsy and multidisciplinary review at JDWNRH; chylothorax should be drained and managed with a medium-chain fat diet and ${dr("octreotide")}; ${dr("alendronate")} can be started, while sirolimus/interferon require specialist referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Around 300 cases reported (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proliferating lymphatic vessels within bone (VEGF-C driven) stimulate osteoclast activity and replace bone with fibrous and vascular tissue without repair.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of first-line drug (bisphosphonate/interferon vs sirolimus).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain, swelling, weakness; pathological fracture.</li><li>Jaw/skull: facial deformity, CSF leak.</li><li>Thoracic: dyspnoea from chylothorax.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Metastases/myeloma", "Older, paraprotein"],["Hyperparathyroidism", "High calcium, PTH"],["Osteomyelitis", "Fever, inflammation"],["Langerhans cell histiocytosis", "CD1a cells"],["Generalised lymphatic anomaly", "Multifocal, cortex preserved"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray, CT, MRI; bone scan.</li><li>Biopsy (D2-40 lymphatic endothelium).</li><li>Calcium, PTH, ALP, protein electrophoresis; chest imaging.</li></ul>
` },

{ id: "staging", title: "Gorham–Stout tool", html: `
<p>Tick features: the tool assesses likelihood and suggests treatment.</p>
<div class="calc" data-calc="gsdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Bisphosphonate (${dr("alendronate")}/IV zoledronate) ± interferon-α2b.${r(1,2)}</li><li>Sirolimus for progressive/extensive disease.</li><li>Radiotherapy (40–45 Gy) for localised lesions.</li><li>Chylothorax: drainage, MCT diet, ${dr("octreotide")}, pleurodesis, duct ligation.</li><li>Orthopaedic stabilisation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sirolimus: mouth ulcers, infection, lipid rise — level monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher risk of thoracic complications.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rib lysis + pleural effusion", "Tap: chyle? urgent treatment"],["Graft resorbed", "Medical control first"],["Spinal lysis", "Stabilisation, neurology review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chylothorax, respiratory failure, paralysis, CSF leak, meningitis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging every 3–6 months during active disease.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive osteolysis in young patient", [F.s("Imaging, labs, biopsy"), F.a, F.d("Lymphatic channels, no tumour/infection?"), F.b([["Yes", F.e("GSD: bisphosphonate/sirolimus ± RT")], ["No", F.e("Treat other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Bone graft alone", "Graft resorbs", "Control disease medically"],["Ignoring breathlessness", "Fatal chylothorax", "Chest imaging"],["No biopsy", "Missed malignancy", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nickname?", "Vanishing bone disease.")}
${qa("Intern/MO", "Life-threatening complication?", "Chylothorax.")}
${qa("Specialist", "Emerging drug?", "Sirolimus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gorham–Stout disease treated with sirolimus: case and review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7446191/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Gorham–Stout disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4123459" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatments, chylothorax options, sirolimus", "<span class='warn'>Search summary</span>", "Reviews/series"],["Sites, radiology, histology, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gsdcalc"]], "qc")}
` }
]
});
