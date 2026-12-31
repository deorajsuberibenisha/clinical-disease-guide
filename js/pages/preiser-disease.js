/* Preiser disease (avascular necrosis of the scaphoid) — NEW (batch N-420, 22 Dec 2026). Related: kienbock-disease, osteonecrosis, wrist-fractures, hand-pain-approach, sle-adult, scleroderma-ctd, oa-adult, hand-osteoarthritis, tenosynovial-giant-cell-tumour, lumps-lipoma-cyst. Sources (search summaries): PMC7007709 (definition, Herbert–Lanzetta, Kalainov, MRI, controversial treatment, cast, vascularised graft, PRC); OrthoBullets evidence 33775889; PMC11225627 (2024 review 53 publications/170 patients, algorithm, new classifications); PMC9398579; BMC Musculoskelet Disord 2022 s12891-022-05226-8 (18-patient series); PMC9875640; Kopcik & Kwinta 2024 paediatric review (EJCEM); J Orthop Sci 2006 s00776-006-1025-x. Demographics, risk factors, clinical findings, differential, specific graft types, salvage procedures, adjuncts recalled, marked. Calculator: preicalc. */
registerPage({
id: "preiser-disease",
title: "Preiser disease (avascular necrosis of the scaphoid)",
subtitle: "Reviews (via search summary): idiopathic avascular necrosis of the scaphoid described by Preiser 1910 (original cases questioned — fractures); Herbert–Lanzetta radiographic staging most used — stage I normal X-ray with MRI/bone scan change, progressing to proximal pole sclerosis, fragmentation and carpal collapse with osteoarthritis; Kalainov MRI classification — diffuse (type 1) poorer outcome than proximal pole (type 2); MRI with/without gadolinium most sensitive; MRI + CT + X-ray methods of choice; treatment controversial, no prospective trials; initial cast immobilisation; vascularised bone grafts, proximal row carpectomy; stage not associated with treatment in an 18-patient series; 2024 review (53 publications, 170 patients) updated algorithm with newer imaging classifications; paediatric review — algorithms not standardised. Recalled: rare, women ~40–50 years, dominant wrist; risk factors — steroids, SLE/scleroderma, chemotherapy, alcohol, repetitive microtrauma, vasculitis; radial-sided wrist pain, snuffbox tenderness, reduced grip/motion without fracture history; differential — occult scaphoid fracture/non-union, Kienböck (lunate), scapholunate injury, de Quervain, wrist OA, ganglion; management — early stages: immobilisation, NSAIDs, core decompression/drilling, vascularised bone graft (1,2 ICSRA, medial femoral condyle); late: excision ± four-corner fusion, proximal row carpectomy, wrist arthrodesis; bisphosphonate/hyperbaric oxygen anecdotal.",
age: "Adults (mostly 40–50 years)", specs: ["ortho","rheum"],
keywords: ["preiser disease","scaphoid avascular necrosis","idiopathic scaphoid necrosis","scaphoid osteonecrosis without fracture","radial wrist pain no fracture","snuffbox pain chronic","herbert lanzetta","kalainov classification"],
related: ["kienbock-disease","osteonecrosis","wrist-fractures","hand-pain-approach","sle-adult","scleroderma-ctd","oa-adult","hand-osteoarthritis","tenosynovial-giant-cell-tumour","lumps-lipoma-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic radial-sided wrist pain with snuffbox tenderness and reduced grip in an adult with no scaphoid fracture — especially one on steroids or with lupus/scleroderma — may be Preiser disease, avascular necrosis of the scaphoid; X-rays may be normal early, so get an MRI (diffuse vs proximal-pole involvement predicts outcome), start with immobilisation and NSAIDs, and refer to hand surgery for revascularisation (bone graft) in early stages or salvage (proximal row carpectomy, fusion) once collapsed.${r(1,2)}</p>
<div class="glance">
<div><h4>Bone</h4><p>Scaphoid.</p></div>
<div><h4>No</h4><p>Fracture.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Stage</h4><p>Herbert–Lanzetta.</p></div>
<div><h4>Early</h4><p>Cast, graft.</p></div>
<div><h4>Late</h4><p>PRC/fusion.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, persistent snuffbox pain with normal X-rays needs repeat imaging and MRI at JDWNRH; review steroid use (${dr("prednisolone")}); wrist reconstruction may need referral to a hand surgery centre ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; middle-aged women more (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The scaphoid's retrograde blood supply (dorsal carpal branch entering distally) leaves the proximal pole vulnerable; drugs, vasculitis or microtrauma cause ischaemia, necrosis, collapse and carpal arthritis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No consensus treatment; staging does not reliably guide choice.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Insidious dorsoradial wrist pain, swelling.</li><li>Snuffbox tenderness, reduced motion and grip.</li><li>No fracture history.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Occult scaphoid fracture/non-union", "Trauma, fracture line on CT"],["Kienböck disease", "Lunate changes"],["Scapholunate injury", "Widened SL gap"],["De Quervain", "Finkelstein positive"],["Wrist OA (SLAC)", "Older, radioscaphoid narrowing"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Scaphoid-series X-rays.</li><li>MRI ± gadolinium; CT for collapse/fragmentation.</li><li>Screen for SLE/vasculitis if suspected.</li></ul>
` },

{ id: "staging", title: "Preiser tool", html: `
<p>Enter Herbert–Lanzetta stage: the tool suggests management.</p>
<div class="calc" data-calc="preicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early: cast immobilisation 6–12 weeks, ${dr("ibuprofen")}.${r(1,2)}</li><li>Early failing: drilling/core decompression, vascularised bone graft.</li><li>Collapse/arthritis: excision with four-corner fusion, proximal row carpectomy or wrist arthrodesis.</li><li>Reduce steroids if possible.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>NSAIDs short-term; review steroid dose.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare; algorithms unclear — specialist.</li><li>SLE/transplant: multifocal osteonecrosis screen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal X-ray, persistent pain", "MRI"],["On long-term steroids", "Taper if possible, check other joints"],["Diffuse necrosis (Kalainov 1)", "Poorer prognosis — early specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Collapse, carpal instability, radiocarpal arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging every 3–6 months initially.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic radial wrist pain, no fracture", [F.s("X-ray, MRI"), F.a, F.d("Collapse/arthritis?"), F.b([["Yes", F.e("Salvage surgery")], ["No", F.e("Cast, NSAID, ± revascularisation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal X-ray = reassurance", "Stage I missed", "MRI"],["Ignoring steroid use", "Progression, other joints", "Review drugs"],["Missing occult fracture", "Wrong treatment", "CT/MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bone affected?", "Scaphoid.")}
${qa("Intern/MO", "Most sensitive test?", "MRI.")}
${qa("Specialist", "Staging systems?", "Herbert–Lanzetta (X-ray), Kalainov (MRI).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Preiser disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7007709" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Preiser disease: updated algorithm (2024, via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11225627" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, MRI, treatment options", "<span class='warn'>Search summary</span>", "Reviews/series"],["Demographics, risk factors, graft types", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "preicalc"]], "qc")}
` }
]
});
