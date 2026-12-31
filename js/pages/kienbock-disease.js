/* Kienböck disease (lunate avascular necrosis) — NEW (batch N-413, 22 Dec 2026). Related: osteonecrosis, wrist-fractures, hand-pain-approach, carpal-tunnel-adult, hand-osteoarthritis, hand-injuries, lumps-lipoma-cyst, ra-adult, hand-arm-vibration-syndrome, fracture-nonunion. Sources (search summaries): PMC10382875, PMC10070007 (modified Lichtman staging, factors, ulnar variance-guided treatment, surgeon surveys); PMC7708034 (systematic review IIIA/IIIB); PMC8836398 (negative variance not causal); PMC6685728 (radial shortening 2–3 mm); PMC4838469 (10-year series); PMC4327716, PMC5074830, PMC7355093 (IIIB carpal collapse series); Thieme J Wrist Surg. Demographics, symptoms, MRI in stage I, stage descriptions, differential, conservative care, paediatric course, salvage procedures recalled, marked. Calculator: kiencalc. */
registerPage({
id: "kienbock-disease",
title: "Kienböck disease (lunate avascular necrosis)",
subtitle: "Reviews (via search summary): staging mainly radiographic using modified Lichtman classification (I–IV; IIIA without, IIIB with carpal collapse), plus age, ulnar variance, vascularity and cartilage status; ulnar variance main factor for treatment — negative variance → radial shortening osteotomy (usually 2–3 mm to near-neutral), neutral/positive → capitate shortening osteotomy; surgeon surveys use Lichtman stage and ulnar variance; negative ulnar variance association not proven causal (meta-analyses); IIIB with carpal collapse not a contraindication to radial shortening (21-case series); systematic review of stage IIIA/IIIB management. Recalled: young adults 20–40, men, dominant wrist, manual workers; insidious dorsal central wrist pain, swelling, stiffness, weak grip; X-ray normal in stage I — MRI (low T1 signal) diagnostic; stage II sclerosis, III collapse/fragmentation, IV pancarpal arthritis; differential — scaphoid fracture/non-union, ulnar impaction (positive variance, ulnar lunate signal change), ganglion, inflammatory arthritis, Preiser disease; stage I — splint/cast 3 months, NSAIDs; children/adolescents — immobilisation often enough (remodelling); revascularisation (vascularised bone graft), proximal row carpectomy, scaphotrapeziotrapezoid/scaphocapitate fusion, total wrist fusion/denervation for advanced.",
age: "Adults 20–40 years", specs: ["ortho","rehab"],
keywords: ["kienbock disease","kienbocks","lunate avascular necrosis","lunatomalacia","central wrist pain young man","lunate collapse","lichtman staging","radial shortening osteotomy","negative ulnar variance"],
related: ["osteonecrosis","wrist-fractures","hand-pain-approach","carpal-tunnel-adult","hand-osteoarthritis","hand-injuries","lumps-lipoma-cyst","ra-adult","hand-arm-vibration-syndrome","fracture-nonunion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult (often a manual worker) with gradual pain, swelling and stiffness in the centre of the back of the wrist and weak grip, with tenderness over the lunate, may have Kienböck disease — avascular necrosis of the lunate; early X-rays can be normal, so get an MRI; stage with Lichtman, check ulnar variance, splint early disease, and refer for radial (negative variance) or capitate shortening, or salvage surgery for collapse and arthritis.${r(1,2)}</p>
<div class="glance">
<div><h4>Bone</h4><p>Lunate.</p></div>
<div><h4>Who</h4><p>20–40 years.</p></div>
<div><h4>Early</h4><p>MRI.</p></div>
<div><h4>Stage</h4><p>Lichtman.</p></div>
<div><h4>Variance</h4><p>Guides surgery.</p></div>
<div><h4>Late</h4><p>Salvage.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, persistent central wrist pain in farmers or labourers with normal X-ray should prompt MRI at JDWNRH rather than repeated "sprain" treatment; early splinting with ${dr("ibuprofen")} is possible locally; osteotomy needs orthopaedic hand expertise ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; often diagnosed late (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vulnerable single-vessel lunate blood supply, repetitive loading and venous congestion lead to necrosis, sclerosis, collapse and carpal instability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of procedure for stage IIIA/IIIB varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dorsal central wrist pain, worse with activity.</li><li>Swelling, reduced extension, weak grip.</li><li>Tenderness over lunate.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Scaphoid fracture/non-union", "Snuffbox tenderness, trauma"],["Ulnar impaction", "Positive variance, ulnar-sided pain"],["Dorsal ganglion", "Cystic, transilluminates"],["Inflammatory arthritis", "Multiple joints, serology"],["Preiser disease", "Scaphoid necrosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PA wrist X-ray (neutral rotation) for ulnar variance and stage.</li><li>MRI for early disease; CT for fragmentation.</li></ul>
` },

{ id: "staging", title: "Kienböck tool", html: `
<p>Enter age, stage and ulnar variance: the tool suggests treatment.</p>
<div class="calc" data-calc="kiencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stage I: immobilisation ~3 months, NSAIDs.${r(1,2)}</li><li>Stage II–IIIA: radial shortening (negative variance) or capitate shortening (neutral/positive); vascularised graft.</li><li>Stage IIIB: limited carpal fusion or proximal row carpectomy (radial shortening still possible).</li><li>Stage IV: proximal row carpectomy, wrist fusion or denervation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia only; no disease-modifying drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/adolescents: immobilisation, good remodelling.</li><li>Older adults: low-demand — conservative.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal X-ray, persistent pain", "MRI"],["Manual worker, stage IIIB", "Discuss fusion vs osteotomy"],["Adolescent", "Cast and observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Carpal collapse, arthritis, chronic pain, loss of grip.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray every 3–6 months during treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Central dorsal wrist pain", [F.s("X-ray; MRI if normal"), F.a, F.d("Lunate necrosis — stage?"), F.b([["I–IIIA", F.e("Splint / levelling osteotomy")], ["IIIB–IV", F.e("Salvage surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled wrist sprain", "Collapse progresses", "MRI if persistent"],["Ignoring ulnar variance", "Wrong operation", "Neutral PA view"],["Over-treating adolescents", "Unnecessary surgery", "Immobilise first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which carpal bone?", "Lunate.")}
${qa("Intern/MO", "Staging system?", "Lichtman.")}
${qa("Specialist", "Procedure for negative ulnar variance?", "Radial shortening osteotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kienböck disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10382875" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Systematic review of stage IIIA/IIIB Kienböck (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7708034" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, ulnar variance, osteotomy choice", "<span class='warn'>Search summary</span>", "Reviews"],["Demographics, MRI, salvage", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kiencalc"]], "qc")}
` }
]
});
