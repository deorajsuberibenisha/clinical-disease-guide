/* Melorheostosis — NEW (batch N-419, 22 Dec 2026). Related: osteopetrosis, fibrous-dysplasia, paget-disease-bone, osteoid-osteoma, bone-tumours, bone-metastases, morphoea, complex-regional-pain-syndrome, chronic-pain, limping-child. Sources (search summaries): JBMR Plus 2024 review (PMC11701705 — MAP2K1 87%, no known treatment); Kang et al. Nat Commun 2018 (PubMed 29643386, PMC5895796 — MAP2K1, BMP2, MEK1 inhibition); Calcif Tissue Int 2019 review of melorheostosis and osteopoikilosis (s00223-019-00543-y — candle wax, Mayo series symptoms); MedlinePlus Genetics (~half of cases); OUCI review. Prevalence, sclerotome distribution, onset, soft tissue changes, imaging, differential, biopsy, NSAIDs, bisphosphonates, surgery, nerve entrapment recalled, marked. Calculator: melcalc. */
registerPage({
id: "melorheostosis",
title: "Melorheostosis",
subtitle: "Reviews (via search summary): somatic activating MAP2K1 mutations in ~87% of classical cases (about half of all cases); mutations affect BMP2-mediated osteoblast function — MEK1 inhibition proposed; MAP2K1 cases more often show classic \"dripping candle wax\" radiographs; Mayo series (n = 24) — pain 83%, limb deformity 54%, limited movement 46%, numbness 38%, weakness 25%; no known curative treatment; denosumab case report. Recalled: rare (~1 in 1,000,000); sclerosing bone dysplasia following a sclerotome, usually one limb (lower > upper), may affect adjacent bones; onset childhood/adolescence, slowly progressive; overlying soft tissue changes — skin thickening, scleroderma-like plaques, vascular malformations, contractures, leg length discrepancy; X-ray — flowing cortical hyperostosis; bone scan intense uptake; CT/MRI; differential — osteoma, osteopetrosis, osteopoikilosis (LEMD3 — Buschke–Ollendorff with overlap), Paget, sclerotic metastases, fibrous dysplasia, osteoid osteoma; biopsy if atypical; management — analgesia, NSAIDs, physiotherapy, bisphosphonates (pamidronate/zoledronate) reported with variable pain relief, orthoses, surgery for contracture release, limb lengthening, excision of hyperostosis (recurrence), amputation rarely; nerve entrapment.",
age: "Children and adults", specs: ["ortho","rheum","rehab"],
keywords: ["melorheostosis","dripping candle wax bone","flowing hyperostosis","sclerosing bone dysplasia","leri disease","limb bone sclerosis pain","map2k1 bone","sclerotome bone disease"],
related: ["osteopetrosis","fibrous-dysplasia","paget-disease-bone","osteoid-osteoma","bone-tumours","bone-metastases","morphoea","complex-regional-pain-syndrome","chronic-pain","limping-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain, stiffness or deformity of one limb with X-rays showing thick, wavy cortical bone that looks like wax dripping down a candle is melorheostosis — a rare, non-cancerous sclerosing bone disorder (usually a somatic MAP2K1 variant) following one sclerotome; exclude tumours and other sclerosing conditions, treat pain with NSAIDs and physiotherapy (bisphosphonates help some), watch for contractures, leg-length difference and nerve entrapment, and reserve surgery for function-limiting deformity.${r(1,2)}</p>
<div class="glance">
<div><h4>X-ray</h4><p>Candle wax.</p></div>
<div><h4>Site</h4><p>One limb.</p></div>
<div><h4>Gene</h4><p>MAP2K1.</p></div>
<div><h4>Main</h4><p>Pain 83%.</p></div>
<div><h4>Treat</h4><p>Symptomatic.</p></div>
<div><h4>Watch</h4><p>Contractures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, unusual sclerotic limb bone lesions on X-ray should be reviewed by orthopaedics/radiology at JDWNRH to exclude tumour or infection; manage pain with ${dr("ibuprofen")} and physiotherapy; bisphosphonates are specialist-guided ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; no sex predilection (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mosaic gain-of-function variants (MAP2K1, also KRAS, SMAD3) in bone-forming cells along a sclerotome cause excess endosteal/periosteal bone and soft tissue fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of bisphosphonates/denosumab — only case reports.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain, stiffness, deformity of one limb.</li><li>Skin thickening, contractures, leg length discrepancy.</li><li>Numbness/weakness (nerve compression).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Osteopoikilosis", "Small round symmetric spots, asymptomatic"],["Osteopetrosis", "Generalised dense bones"],["Sclerotic metastases", "Older, primary cancer"],["Paget disease", "Older, ALP high, bone expansion"],["Osteoid osteoma", "Night pain relieved by NSAID, nidus"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray; CT/MRI (soft tissue).</li><li>Bone scan; ALP, calcium.</li><li>Biopsy if atypical; genetic testing of lesional tissue.</li></ul>
` },

{ id: "staging", title: "Melorheostosis tool", html: `
<p>Enter pain score: the tool suggests management.</p>
<div class="calc" data-calc="melcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")}; ${dr("gabapentin")} for neuropathic pain.${r(1,2)}</li><li>Physiotherapy, stretching, orthoses.</li><li>Bisphosphonates (specialist) for refractory pain.</li><li>Surgery: contracture release, limb lengthening, decompression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Bisphosphonates need calcium/vitamin D and dental review.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: progressive deformity, leg-length monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental lesion, asymptomatic", "Reassure, no treatment"],["Progressive contracture", "Physio, orthoses, surgery"],["Refractory pain", "Pain team, bisphosphonate trial"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, deformity, leg-length discrepancy, nerve entrapment, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly or symptom-guided.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Flowing cortical hyperostosis on X-ray", [F.s("Exclude tumour/infection"), F.a, F.d("Symptomatic?"), F.b([["Yes", F.e("Analgesia, physio, ± bisphosphonate/surgery")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing as malignancy", "Unnecessary treatment", "Typical pattern, specialist review"],["Ignoring soft tissue", "Contractures progress", "Early physiotherapy"],["Repeated excision", "Recurrence", "Surgery for function only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic X-ray sign?", "Dripping candle wax.")}
${qa("Intern/MO", "Commonest symptom?", "Pain.")}
${qa("Specialist", "Gene?", "Somatic MAP2K1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Unraveling melorheostosis (JBMR Plus 2024, via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11701705" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Somatic activating mutations in MAP2K1 cause melorheostosis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29643386/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, symptoms, no cure", "<span class='warn'>Search summary</span>", "Reviews"],["Distribution, differential, bisphosphonates, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "melcalc"]], "qc")}
` }
]
});
