/* Tenosynovial giant cell tumour (PVNS and giant cell tumour of tendon sheath) — NEW (batch N-413, 22 Dec 2026). Related: knee-pain-adult, acute-monoarthritis-approach, hand-pain-approach, bone-tumours, soft-tissue-sarcoma, haemophilia-vwd, lumps-lipoma-cyst, synovial-chondromatosis, septic-arthritis-adult, hip-pain-adult-approach. Sources (search summaries): Curr Oncol Rep 2025 (s11912-025-01679-x — recurrence 20–50%, pexidartinib/vimseltinib, surgery first-line); OncoTargets Ther (OTT.S345878 — patient selection, hepatotoxicity); Cancer Metastasis Rev 2025 (s10555-026-10328-z — first systemic therapy); Future Oncol (fon-2020-0542 — WHO terms); PMC8763255, PMC7210448; PubMed 27267143 (diffuse TGCT concepts), 30002809. CSF1 translocation, demographics, sites, haemarthrosis, MRI/X-ray features, surgical techniques, radiotherapy, arthroplasty, malignancy rarity recalled, marked. Calculator: tgctcalc. */
registerPage({
id: "tenosynovial-giant-cell-tumour",
title: "Tenosynovial giant cell tumour (PVNS and giant cell tumour of tendon sheath)",
subtitle: "Reviews (via search summary): WHO 2013 terms — localised TGCT (formerly giant cell tumour of tendon sheath) and diffuse TGCT (formerly pigmented villonodular synovitis, PVNS); surgery main first-line; recurrence after surgery in diffuse disease ~20–50% (other source 23–72%); CSF1R inhibitors pexidartinib and vimseltinib FDA-approved — improve mobility, pain, recurrence-free survival; pexidartinib also inhibits KIT/FLT3; hepatotoxicity concern. Recalled: benign but locally aggressive; CSF1 translocation; young–middle-aged adults (20–50); localised — painless firm nodule on volar finger/hand (second commonest hand mass after ganglion); diffuse — monoarticular knee (~80%), hip, ankle; recurrent atraumatic haemarthrosis (brown/blood-stained aspirate), swelling, stiffness; MRI — low T1/T2 signal with \"blooming\" on gradient echo from haemosiderin; X-ray — erosions with preserved joint space, no calcification; treatment — complete excision (localised), arthroscopic/open total synovectomy (diffuse), combined anterior/posterior for knee; radiotherapy adjunct in selected; joint replacement for advanced arthritis; malignant TGCT very rare.",
age: "Adults 20–50 years", specs: ["ortho","onc","rheum"],
keywords: ["tenosynovial giant cell tumour","tgct","pigmented villonodular synovitis","pvns","giant cell tumour of tendon sheath","recurrent haemarthrosis knee","brown joint fluid","finger lump volar","haemosiderin blooming mri"],
related: ["knee-pain-adult","acute-monoarthritis-approach","hand-pain-approach","bone-tumours","soft-tissue-sarcoma","haemophilia-vwd","lumps-lipoma-cyst","synovial-chondromatosis","septic-arthritis-adult","hip-pain-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult with a swollen, stiff knee (or hip/ankle) and repeated unexplained bloody joint effusions, or a firm painless lump on the palm side of a finger, may have tenosynovial giant cell tumour; MRI shows low-signal tissue that "blooms" from haemosiderin; small localised tumours are cured by excision, while diffuse (PVNS) disease needs complete synovectomy and often recurs — CSF1R inhibitors (pexidartinib) are options for unresectable or recurrent disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Diffuse</h4><p>Knee PVNS.</p></div>
<div><h4>Local</h4><p>Finger nodule.</p></div>
<div><h4>Clue</h4><p>Brown effusion.</p></div>
<div><h4>MRI</h4><p>Blooming.</p></div>
<div><h4>Treat</h4><p>Synovectomy.</p></div>
<div><h4>Recurs</h4><p>20–50%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, recurrent blood-stained knee aspirates without trauma or bleeding disorder need MRI at JDWNRH; orthopaedic synovectomy can be done in-country for localised disease, while CSF1R inhibitors require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; localised form far commoner than diffuse (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A small population of neoplastic synovial cells overexpress CSF1, recruiting macrophages, giant cells and haemosiderin-laden cells that form the bulk of the tumour.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of radiotherapy and timing of systemic therapy vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Diffuse: chronic monoarticular swelling, pain, stiffness, locking, haemarthrosis.</li><li>Localised: slow-growing painless nodule (fingers) or intra-articular mass causing mechanical symptoms.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Haemophilic arthropathy", "Bleeding disorder, multiple joints"],["Synovial chondromatosis", "Calcified loose bodies"],["Rheumatoid/inflammatory arthritis", "Polyarticular, serology"],["Ganglion", "Transilluminates, cystic"],["Synovial sarcoma", "Rapid growth, calcification"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with gradient echo.</li><li>X-ray: erosions, joint space preserved.</li><li>Aspiration (brown/bloody), clotting screen; biopsy/histology.</li></ul>
` },

{ id: "staging", title: "TGCT tool", html: `
<p>Enter type and prior recurrences: the tool suggests management.</p>
<div class="calc" data-calc="tgctcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Localised: marginal excision.${r(1,2)}</li><li>Diffuse: complete arthroscopic/open synovectomy ± adjuvant radiotherapy.</li><li>Unresectable/recurrent: CSF1R inhibitor (pexidartinib — liver monitoring).</li><li>End-stage arthritis: arthroplasty.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pexidartinib: hepatotoxicity — LFT monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare; same principles.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third recurrence of knee PVNS", "MDT: systemic therapy"],["Haemarthrosis, normal clotting", "MRI for TGCT"],["Finger nodule recurs", "Re-excise with care for digital nerves"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, secondary osteoarthritis, stiffness, surgical morbidity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI at 6–12 months then yearly for diffuse type.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent haemarthrosis/joint swelling", [F.s("Clotting screen, MRI"), F.a, F.d("Blooming synovial mass?"), F.b([["Yes", F.e("TGCT: synovectomy/excision")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated aspirations only", "Progression", "MRI"],["Incomplete synovectomy", "Recurrence", "Specialist surgery"],["No LFTs on pexidartinib", "Liver injury", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Old name for diffuse TGCT?", "Pigmented villonodular synovitis.")}
${qa("Intern/MO", "Joint aspirate appearance?", "Brown or bloody.")}
${qa("Specialist", "Systemic drug class?", "CSF1R inhibitors (pexidartinib).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tenosynovial giant cell tumour review (Current Oncology Reports, via search summary). <a href="https://link.springer.com/article/10.1007/s11912-025-01679-x" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Diffuse-type TGCT treatment concepts (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27267143/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Terminology, recurrence, CSF1R inhibitors", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, MRI/X-ray features, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tgctcalc"]], "qc")}
` }
]
});
