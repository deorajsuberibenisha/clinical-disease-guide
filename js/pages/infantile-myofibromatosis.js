/* Infantile myofibromatosis — NEW (batch N-423, 22 Dec 2026). Related: infantile-haemangioma, rhabdomyosarcoma, langerhans-cell-histiocytosis, neonatal-rashes, soft-tissue-sarcoma, brain-tumours-child, birthmarks, genetic-counselling, juvenile-xanthogranuloma, lumps-lipoma-cyst. Sources (search summaries): Ital J Pediatr 2025 case report (PMC12239384 — forms, prognosis, 73% mortality, watchful waiting, chemotherapy toxicity); SIOPE host genome report (PMC8484085 — PDGFRB, familial AD); Fam Cancer 2020 (s10689-020-00204-2); Monarch dismech entries (forms, regression, visceral poor prognosis, treatments incl. targeted); Mol Cell Pediatr 2021 (s40348-021-00117-9 — familial case chemotherapy); prenatal disseminated case review (PMC10416477). Frequency, age, sex, lesion appearance, bone lesions, imaging/staging, histology, differential, vinblastine/methotrexate, imatinib, recurrence rate recalled, marked. Calculator: imfcalc. */
registerPage({
id: "infantile-myofibromatosis",
title: "Infantile myofibromatosis",
subtitle: "Reviews and case reports (via search summary): three forms — solitary, multicentric without visceral involvement, disseminated with visceral involvement; solitary/multicentric prognosis usually good, disseminated mortality up to 73%; visceral involvement unfavourable but watchful waiting always appropriate; spontaneous regression frequent, progression/recurrence possible — individual follow-up mandatory; solitary/non-visceral lesions regress, multifocal visceral (cardiac, GI, CNS) poor prognosis; sporadic cases post-zygotic/mosaic activating PDGFRB variants, familial autosomal dominant; chemotherapy, radiotherapy or PDGFRB-targeted drugs (for certain variants) for visceral/inaccessible life-threatening tumours; chemotherapy toxicity concerns support watchful waiting. Recalled: commonest fibrous tumour of infancy; ~60% present at birth, most by 2 years; boys more; firm rubbery purple/skin-coloured nodules in skin, subcutis, muscle (head, neck, trunk), lytic bone lesions (metaphyses, skull); imaging — ultrasound, MRI (target sign), whole-body MRI or skeletal survey to stage, echo and abdominal ultrasound for visceral disease; biopsy — biphasic myofibroblastic tumour (SMA+); differential — infantile haemangioma (GLUT1+), infantile fibrosarcoma (ETV6–NTRK3), neuroblastoma, rhabdomyosarcoma, Langerhans cell histiocytosis (bone); low-dose vinblastine/methotrexate for symptomatic disease; tyrosine kinase inhibitors (imatinib — some PDGFRB variants); surgery for solitary lesions causing problems; recurrence after excision ~7–10%.",
age: "Neonates and infants", specs: ["paeds","onc","derm","neo"],
keywords: ["infantile myofibromatosis","myofibroma infant","firm nodules newborn skin","multiple lumps baby at birth","pdgfrb","congenital fibrous tumour","lytic bone lesions infant nodules","generalised myofibromatosis"],
related: ["infantile-haemangioma","rhabdomyosarcoma","langerhans-cell-histiocytosis","neonatal-rashes","soft-tissue-sarcoma","brain-tumours-child","birthmarks","genetic-counselling","juvenile-xanthogranuloma","lumps-lipoma-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">One or more firm, rubbery, skin-coloured or purplish nodules present at birth or in early infancy — sometimes with lytic bone lesions — may be infantile myofibromatosis, the commonest fibrous tumour of infancy (often a PDGFRB variant); confirm with biopsy, stage with whole-body imaging, echo and abdominal ultrasound, and watch solitary or skin/bone-only disease because it usually regresses, while visceral (heart, gut, lung, brain) involvement needs paediatric oncology for low-dose chemotherapy or targeted therapy.${r(1,2)}</p>
<div class="glance">
<div><h4>Nodules</h4><p>Firm, at birth.</p></div>
<div><h4>Types</h4><p>Solitary/multi/visceral.</p></div>
<div><h4>Gene</h4><p>PDGFRB.</p></div>
<div><h4>Stage</h4><p>Whole-body.</p></div>
<div><h4>Most</h4><p>Regress.</p></div>
<div><h4>Visceral</h4><p>Oncology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborns with multiple firm nodules should be seen by paediatrics at JDWNRH for ultrasound, abdominal and cardiac imaging and biopsy; visceral disease or uncertain histology needs paediatric oncology referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest fibrous tumour of infancy; most present by 2 years (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Activating PDGFRB variants (somatic, mosaic or germline) drive myofibroblast proliferation; tumours often later undergo apoptosis and regress.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to treat visceral disease; chemotherapy vs targeted therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Firm nodules in skin, subcutis, muscle (head, neck, trunk).</li><li>Lytic bone lesions (often asymptomatic).</li><li>Visceral: respiratory distress, GI obstruction/bleeding, heart failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infantile haemangioma", "Appears after birth, grows, GLUT1+"],["Infantile fibrosarcoma", "Large single mass, ETV6–NTRK3"],["Neuroblastoma", "Catecholamines, adrenal mass"],["Langerhans cell histiocytosis", "Skin rash, CD1a+"],["Rhabdomyosarcoma", "Rapid growth, myogenin+"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound/MRI of lesions; biopsy.</li><li>Whole-body MRI or skeletal survey.</li><li>Echo, abdominal ultrasound; PDGFRB testing.</li></ul>
` },

{ id: "staging", title: "Myofibromatosis tool", html: `
<p>Enter number of lesions: the tool classifies and suggests care.</p>
<div class="calc" data-calc="imfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Solitary/multicentric without viscera: observation; excise if function impaired.${r(1,2)}</li><li>Visceral/life-threatening: low-dose ${dr("methotrexate")} + vinblastine; targeted TKI for some PDGFRB variants.</li><li>Genetic counselling (familial forms).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Chemotherapy only under paediatric oncology.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Familial: screen relatives; adult myofibromas possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn with respiratory distress and nodules", "Chest imaging, oncology"],["New lesions after regression", "Re-stage"],["Lesion near airway/orbit", "Early treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Organ dysfunction, recurrence, local deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical and imaging every 3–6 months until regression.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with firm nodules", [F.s("Biopsy, whole-body staging"), F.a, F.d("Visceral involvement?"), F.b([["Yes", F.e("Oncology: chemo/targeted")], ["No", F.e("Watchful waiting")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No staging", "Missed visceral disease", "Echo, abdominal US, whole-body"],["Radical surgery for regressing lesions", "Unnecessary", "Observe"],["Calling it haemangioma", "Wrong treatment", "Biopsy if firm/atypical"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest fibrous tumour of infancy?", "Infantile myofibromatosis.")}
${qa("Intern/MO", "Worst prognostic feature?", "Visceral involvement.")}
${qa("Specialist", "Gene?", "PDGFRB.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Infantile myofibromatosis case and review (Ital J Pediatr 2025, via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12239384" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">SIOPE host genome working group — infantile myofibromatosis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8484085" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Forms, prognosis, regression, PDGFRB, treatment", "<span class='warn'>Search summary</span>", "Reviews/case"],["Age, imaging, histology, chemotherapy agents", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "imfcalc"]], "qc")}
` }
]
});
