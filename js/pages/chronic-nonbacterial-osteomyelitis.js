/* Chronic nonbacterial osteomyelitis (CNO/CRMO) — NEW (batch N-413, 22 Dec 2026). Related: jia-child, bone-tumours, septic-arthritis-adult, palmoplantar-pustulosis, psoriasis, ibd-child, periodic-fever-child, limping-child, acute-lymphoblastic-leukaemia, osteonecrosis. Sources (search summaries): Eur J Pediatr 2025 review (s00431-024-05823-w — knowledge gaps); Children 2021 review (PMC8303960 — exclusion, WB-MRI gold standard, 30% WB imaging, 2-year delay); Belgian cohort (PMC9195463 — NSAID remission 14/30); CARRA consensus treatment plans (PMC5938153); PMC8353023, PMC8040271, PMC3656493. Age, sites, course, labs, associations, X-ray, biopsy indications, Bristol criteria, malignancy red flags, vertebral collapse, antibiotics ineffective recalled, marked. Calculator: cnocalc. */
registerPage({
id: "chronic-nonbacterial-osteomyelitis",
title: "Chronic nonbacterial osteomyelitis (CNO/CRMO)",
subtitle: "Reviews (via search summary): autoinflammatory bone disease, diagnosis of exclusion (infection, malignancy, benign bone tumours, metabolic and other autoinflammatory disorders); whole-body MRI gold standard/imaging of choice in children (only ~30% had it at diagnosis in largest cohorts); average diagnostic delay ~2 years; NSAIDs first-line (remission with NSAIDs alone in ~half of a Belgian cohort, 14/30); bisphosphonates good option for spinal involvement; TNF inhibitors useful with systemic features; CARRA consensus plans for NSAID-refractory or spinal disease — methotrexate or sulfasalazine, TNF inhibitor ± methotrexate, or bisphosphonate; no established guidelines. Recalled: peak 7–12 years, girls more; multifocal (often symmetrical) bone pain ± swelling, typically metaphyses of long bones (distal femur, tibia), clavicle (medial), pelvis, vertebrae, mandible; relapsing-remitting; fever uncommon; CRP/ESR normal or mildly raised; associated psoriasis, palmoplantar pustulosis, IBD, acne (SAPHO in adults); X-ray — lytic/sclerotic metaphyseal lesions; biopsy for unifocal or atypical lesions to exclude infection/malignancy (sterile culture, chronic inflammation); Bristol criteria (recalled) — typical clinical findings plus typical X-ray/MRI and either multifocal or normal CRP, or biopsy; red flags for malignancy — night sweats, weight loss, cytopenias, high LDH, constant night pain; vertebral collapse risk — pamidronate/zoledronate; antibiotics ineffective; physiotherapy; MRI follow-up.",
age: "Children and adolescents (peak 7–12 years); adults (SAPHO)", specs: ["paeds","rheum","ortho"],
keywords: ["chronic nonbacterial osteomyelitis","cno","crmo","chronic recurrent multifocal osteomyelitis","sterile osteomyelitis child","multifocal bone pain child","clavicle swelling child","autoinflammatory bone disease","culture negative osteomyelitis"],
related: ["jia-child","bone-tumours","septic-arthritis-adult","palmoplantar-pustulosis","psoriasis","ibd-child","periodic-fever-child","limping-child","acute-lymphoblastic-leukaemia","osteonecrosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with recurrent bone pain and swelling in several sites (often the clavicle, around the knee or ankle, pelvis or spine), little or no fever, normal or slightly raised CRP and negative cultures may have chronic nonbacterial osteomyelitis — an autoinflammatory bone disease; whole-body MRI shows multiple lesions; biopsy single or atypical lesions to exclude infection and leukaemia/tumour; treat with NSAIDs first, and bisphosphonates, methotrexate/sulfasalazine or TNF inhibitors for refractory or spinal disease — antibiotics do not help.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children 7–12.</p></div>
<div><h4>Pain</h4><p>Multifocal bone.</p></div>
<div><h4>Cultures</h4><p>Sterile.</p></div>
<div><h4>Image</h4><p>Whole-body MRI.</p></div>
<div><h4>Treat</h4><p>NSAIDs.</p></div>
<div><h4>Spine</h4><p>Bisphosphonate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child given repeated antibiotic courses for "osteomyelitis" that keeps recurring at different sites should be reviewed by paediatrics/orthopaedics at JDWNRH for CNO; exclude leukaemia (blood film) and TB; ${dr("ibuprofen")} is first-line; bisphosphonates and biologics need specialist input ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably under-diagnosed; may be as common as bacterial osteomyelitis in some series (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Imbalance of pro-inflammatory (IL-1, TNF) and anti-inflammatory (IL-10) cytokines in monocytes drives osteoclast activation and sterile bone inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No validated guidelines; diagnostic criteria and second-line choices vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Insidious bone pain, local swelling, tenderness; may limp.</li><li>Multifocal, relapsing; clavicle, metaphyses, spine, pelvis, mandible.</li><li>Skin: psoriasis, palmoplantar pustulosis; IBD symptoms.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Bacterial osteomyelitis", "Fever, high CRP, positive culture, unifocal"],["Leukaemia", "Cytopenias, night pain, high LDH"],["Ewing sarcoma/osteosarcoma", "Destructive lesion, soft-tissue mass"],["Langerhans cell histiocytosis", "Punched-out lytic lesions"],["TB osteomyelitis", "Exposure, granulomas"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, CRP/ESR, LDH, uric acid.</li><li>X-rays; whole-body MRI (STIR).</li><li>Biopsy (histology, culture, TB) for unifocal/atypical lesions.</li></ul>
` },

{ id: "staging", title: "CNO tool", html: `
<p>Enter lesion count and CRP: the tool estimates likelihood and suggests treatment.</p>
<div class="calc" data-calc="cnocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NSAIDs (${dr("ibuprofen")}) for 4–12 weeks, reassess.${r(1,2)}</li><li>Refractory: ${dr("methotrexate")} or ${dr("sulfasalazine")}; TNF inhibitor (${dr("infliximab")}).</li><li>Spinal lesions/vertebral collapse: IV bisphosphonate (pamidronate/zoledronate).</li><li>Physiotherapy; school support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>NSAIDs: gastric protection if prolonged; bisphosphonates: acute-phase reaction, check calcium/vitamin D.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: SAPHO syndrome (anterior chest wall).</li><li>Mandible involvement: differentiate from dental infection.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Single lesion, raised CRP", "Biopsy before labelling CNO"],["Vertebral lesion", "MRI spine, bisphosphonate"],["Cytopenia on NSAIDs", "Bone marrow to exclude leukaemia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vertebral fractures, kyphosis, leg-length discrepancy, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review 3-monthly; MRI at 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with recurrent bone pain, sterile", [F.s("FBC, CRP, X-ray, WB-MRI"), F.a, F.d("Multifocal typical lesions, no red flags?"), F.b([["Yes", F.e("CNO: NSAIDs")], ["No", F.e("Biopsy: exclude infection/tumour")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics", "No benefit", "Consider CNO"],["Missing leukaemia", "Delayed cancer care", "Film, LDH, biopsy"],["Ignoring spine", "Collapse", "Whole-body MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is CNO infective?", "No — sterile autoinflammatory.")}
${qa("Intern/MO", "Best imaging?", "Whole-body MRI.")}
${qa("Specialist", "Treatment for spinal lesions?", "Bisphosphonates.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chronic nonbacterial osteomyelitis in children (review, via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8303960" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CARRA consensus treatment plans for CNO (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5938153" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Exclusion, WB-MRI, NSAIDs, second-line options", "<span class='warn'>Search summary</span>", "Reviews/CARRA"],["Sites, labs, associations, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cnocalc"]], "qc")}
` }
]
});
