/* SAPHO syndrome — NEW (batch N-414, 22 Dec 2026). Related: chronic-nonbacterial-osteomyelitis, palmoplantar-pustulosis, acne-rosacea, hidradenitis-suppurativa, psoriasis, spondyloarthritis-adult, chest-wall-pain, spondylodiscitis, bone-tumours, thoracic-outlet-syndrome. Sources (search summaries): Rheumatol Int 2024 (PubMed 37889264 — options, biologics); 2023 systematic review (PMC10753757 — bisphosphonates, TNF paradoxical skin reactions); cohort (PMC8240170); imaging review (PMC8802951 — bull's head, CT, MRI); Rheumatology 2024 SAPHO/CNO advances (PubMed 39411288, PMC11474108 — expert opinion); PMC4340847; Front Immunol 2025. Demographics, sites, skin associations, timing, C. acnes, labs, HLA-B27, differential, biopsy, newer biologics, vascular compression recalled, marked. Calculator: saphocalc. */
registerPage({
id: "sapho-syndrome",
title: "SAPHO syndrome",
subtitle: "Reviews (via search summary): synovitis, acne, pustulosis, hyperostosis, osteitis; treatment options NSAIDs, corticosteroids, DMARDs, biologics, bisphosphonates, antibiotics — biologics for non-responders; 2023 systematic review — no single treatment addresses all symptoms; bisphosphonates most consistent improvement of bone/joint symptoms (transient flu-like reactions); TNF inhibitors — paradoxical skin reactions, no serious adverse events, moderately good long-term outcomes in a cohort; bone scintigraphy — anterior chest wall uptake (\"bull's head\" sign); CT erosions, sclerosis, hyperostosis; MRI marrow oedema; evidence low (expert opinion). Recalled: adult counterpart of CNO; onset 30–50 years, women slightly more; anterior chest wall (sternoclavicular, sternocostal, manubriosternal) pain and swelling in 65–90%; spine (spondylodiscitis, vertebral corner lesions, sacroiliitis), mandible, long bones; skin — palmoplantar pustulosis (most common), severe acne (conglobata, fulminans), hidradenitis suppurativa, psoriasis; skin and bone episodes may be years apart; Cutibacterium acnes implicated (antibiotic trials — doxycycline, azithromycin); CRP mildly raised; HLA-B27 usually negative; differential — osteomyelitis, metastases, Paget disease, spondyloarthritis, tumour; biopsy if unifocal/atypical; IL-1/IL-17/IL-23 agents and JAK inhibitors reported; thoracic outlet/subclavian vein compression from hyperostosis.",
age: "Adults 30–50 years (also adolescents)", specs: ["rheum","derm","ortho"],
keywords: ["sapho syndrome","synovitis acne pustulosis hyperostosis osteitis","anterior chest wall pain swelling","sternoclavicular hyperostosis","bulls head sign bone scan","palmoplantar pustulosis bone pain","acne arthritis osteitis","sternocostoclavicular hyperostosis"],
related: ["chronic-nonbacterial-osteomyelitis","palmoplantar-pustulosis","acne-rosacea","hidradenitis-suppurativa","psoriasis","spondyloarthritis-adult","chest-wall-pain","spondylodiscitis","bone-tumours","thoracic-outlet-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with painful swelling of the upper front chest (sternoclavicular joints) or back/spine pain, together with — now or years before — pustules on the palms and soles, severe acne or hidradenitis, has SAPHO syndrome until proven otherwise; a bone scan shows the "bull's head" pattern over the sternum; exclude infection and tumour, then treat with NSAIDs, and use bisphosphonates, methotrexate or TNF inhibitors for persistent disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Bone</h4><p>Anterior chest.</p></div>
<div><h4>Skin</h4><p>PPP, acne.</p></div>
<div><h4>Scan</h4><p>Bull's head.</p></div>
<div><h4>First</h4><p>NSAIDs.</p></div>
<div><h4>Bone</h4><p>Bisphosphonate.</p></div>
<div><h4>Biologic</h4><p>TNF inhibitor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, sternoclavicular swelling with palmoplantar pustulosis should be reviewed by medicine/rheumatology at JDWNRH; exclude TB and septic arthritis first; ${dr("ibuprofen")}, ${dr("methotrexate")} and ${dr("doxycycline")} are available; IV bisphosphonates and biologics may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, probably under-recognised; prevalence estimates around 1 in 10,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoinflammatory response (IL-1, IL-17, TNF), possibly triggered by low-grade Cutibacterium acnes, causing sterile osteitis, hyperostosis and neutrophilic skin disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best treatment unclear; bisphosphonate vs biologic preference varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Anterior chest wall pain, swelling, warmth.</li><li>Spine/sacroiliac pain, mandible pain.</li><li>Palmoplantar pustulosis, severe acne, hidradenitis, psoriasis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Septic arthritis/osteomyelitis", "Fever, positive culture"],["Bone metastases", "Known cancer, destructive lesions"],["Spondyloarthritis", "HLA-B27, sacroiliitis predominant"],["Paget disease", "Older, high ALP, enlarged bone"],["TB osteitis", "Exposure, granulomas"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP/ESR, FBC; HLA-B27.</li><li>Bone scan, CT, MRI (chest wall, spine).</li><li>Biopsy/culture if atypical.</li></ul>
` },

{ id: "staging", title: "SAPHO tool", html: `
<p>Tick features: the tool suggests likelihood and treatment step.</p>
<div class="calc" data-calc="saphocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NSAIDs first-line.${r(1,2)}</li><li>Bisphosphonates (IV pamidronate/zoledronate) for osteitis.</li><li>${dr("methotrexate")}, ${dr("sulfasalazine")}; TNF inhibitors (${dr("infliximab")}) if refractory.</li><li>Antibiotics (${dr("doxycycline")}, ${dr("azithromycin")}) in selected cases; dermatology for skin.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>TNF inhibitors may cause paradoxical psoriasis/PPP — screen for TB first.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: overlap with CNO.</li><li>Pregnancy: limit drugs; NSAIDs avoided late.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated sternal lesion", "Biopsy to exclude infection/tumour"],["Skin flares on TNF inhibitor", "Paradoxical reaction — dermatology"],["Arm swelling", "Subclavian vein compression from hyperostosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, ankylosis of chest wall, vascular compression, spinal deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Rheumatology every 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anterior chest wall pain ± skin pustulosis", [F.s("CRP, imaging (bone scan/MRI)"), F.a, F.d("Sterile osteitis with skin features?"), F.b([["Yes", F.e("SAPHO: NSAID → bisphosphonate/DMARD/TNF")], ["No", F.e("Biopsy; infection/tumour")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skin not examined", "Missed diagnosis", "Look at palms/soles"],["Labelled tumour/infection", "Unnecessary surgery", "Consider SAPHO"],["No TB screen before biologic", "TB reactivation", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does SAPHO stand for?", "Synovitis, acne, pustulosis, hyperostosis, osteitis.")}
${qa("Intern/MO", "Commonest bone site?", "Anterior chest wall.")}
${qa("Specialist", "Bone scan sign?", "Bull's head.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SAPHO syndrome: current clinical, diagnostic and treatment approaches (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37889264/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SAPHO treatment systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10753757" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment evidence, imaging signs", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, skin, C. acnes, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "saphocalc"]], "qc")}
` }
]
});
