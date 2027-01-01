/* Lipoma arborescens — NEW (batch N-425, 22 Dec 2026). Related: tenosynovial-giant-cell-tumour, synovial-chondromatosis, knee-pain-adult, acute-monoarthritis-approach, oa-adult, ra-adult, joint-aspiration-injection, lumps-lipoma-cyst, soft-tissue-sarcoma, milwaukee-shoulder. Sources (search summaries): PMC4291913 and core.ac.uk review (definition, suprapatellar pouch, MRI frond-like fat signal, STIR, gadolinium, 32-case effusion series, synovectomy, rare recurrence); PMC4348524 (knee series — early OA if synovectomy delayed, residual mass at 15 months); J Orthop Surg Res 2022 (s13018-022-02997-7 — upper-limb systematic review, arthroscopic synovectomy); PMC10978464, PMC4731382, PMC3303421, PMC4896232; Iwate Medical repository. Age/sex, primary vs secondary, symptom course, aspirate, X-ray/ultrasound, arthroscopic preference, differential recalled, marked. Calculator: lipacalc. */
registerPage({
id: "lipoma-arborescens",
title: "Lipoma arborescens",
subtitle: "Reviews and series (via search summary): chronic, slowly progressive intra-articular lesion with villous lipomatous proliferation of the synovium, usually the suprapatellar pouch of the knee; also shoulder, hip, elbow, ankle, wrist; MRI distinctive — synovial mass with frond-like architecture and fat signal on all pulse sequences; fat-suppressed/STIR shows the mass follows fat; gadolinium — mass does not enhance while effusion does; in a series of 32 cases all had an associated joint effusion, but findings are not specific and MRI is needed for confident diagnosis; may occur with inflammatory arthritis; surgical synovectomy is the primary treatment; recurrence rare/uncommon; knee series — early osteoarthritis developed when prompt synovectomy was not performed; one patient had persistent/recurrent effusions with residual mass at 15 months; upper-limb systematic review — arthroscopic synovectomy gives excellent short-term results and low recurrence. Recalled: rare, usually adults 40–70, men slightly more; may be primary (idiopathic) or secondary to osteoarthritis, rheumatoid arthritis, trauma or diabetes; presents with painless or mildly painful swelling and recurrent effusions over years, intermittent limitation, sometimes palpable doughy mass; aspirated fluid non-inflammatory (yellow, low WCC); X-ray may show soft-tissue fullness or degenerative change; ultrasound — echogenic frond-like mass moving in fluid; arthroscopic synovectomy preferred over open where feasible; partial synovectomy risks recurrence; differential — pigmented villonodular synovitis/TGCT (haemosiderin, low signal), synovial chondromatosis (calcified bodies), synovial haemangioma, rheumatoid pannus, amyloid arthropathy.",
age: "Adults (40–70)", specs: ["ortho","rheum"],
keywords: ["lipoma arborescens","villous lipomatous proliferation synovium","fatty synovial mass knee","recurrent knee effusion fatty mass","suprapatellar pouch fat frond","synovial lipomatosis","painless swollen knee years","arthroscopic synovectomy fat"],
related: ["tenosynovial-giant-cell-tumour","synovial-chondromatosis","knee-pain-adult","acute-monoarthritis-approach","oa-adult","ra-adult","joint-aspiration-injection","lumps-lipoma-cyst","soft-tissue-sarcoma","milwaukee-shoulder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A knee that has swollen repeatedly for years with little pain, where MRI shows a frond-like mass in the suprapatellar pouch that follows fat signal on every sequence and does not enhance, is lipoma arborescens; aspirated fluid is non-inflammatory, and the treatment is synovectomy (arthroscopic where possible) — done promptly, because delay is associated with early osteoarthritis; recurrence after complete synovectomy is rare.${r(1,2)}</p>
<div class="glance">
<div><h4>Joint</h4><p>Knee (pouch).</p></div>
<div><h4>MRI</h4><p>Fat fronds.</p></div>
<div><h4>Fluid</h4><p>Non-inflammatory.</p></div>
<div><h4>Course</h4><p>Years.</p></div>
<div><h4>Treat</h4><p>Synovectomy.</p></div>
<div><h4>Delay</h4><p>Early OA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a chronically swollen knee with repeated non-inflammatory aspirates should have ultrasound and, if available, MRI at JDWNRH; arthroscopic synovectomy is the treatment — refer to orthopaedics rather than repeating aspirations ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; adults, knee most often (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic synovial irritation leads to replacement of subsynovial tissue by mature fat, forming villous fatty fronds that secrete fluid and cause recurrent effusions; cartilage damage follows.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Primary vs secondary classification; timing of surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Slowly progressive, recurrent effusions, mild pain.</li><li>Doughy swelling, reduced flexion.</li><li>Usually one joint; may be bilateral.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["TGCT/PVNS", "Haemosiderin — low signal on all sequences, bloody fluid"],["Synovial chondromatosis", "Calcified loose bodies"],["Rheumatoid pannus", "Inflammatory fluid, erosions, RF/CCP"],["Synovial haemangioma", "Vascular enhancement, younger"],["Amyloid arthropathy", "Dialysis, shoulder pads"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI (fat-suppressed and contrast sequences).</li><li>Aspiration: appearance, WCC, crystals, culture.</li><li>X-ray; ultrasound.</li></ul>
` },

{ id: "staging", title: "Lipoma arborescens tool", html: `
<p>Enter synovial WCC and symptom duration: the tool supports diagnosis and timing.</p>
<div class="calc" data-calc="lipacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Arthroscopic (or open) total synovectomy.${r(1,2)}</li><li>Treat any underlying arthritis.</li><li>Physiotherapy after surgery.</li><li>Repeated aspiration alone is not definitive treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; intra-articular steroid gives only temporary relief.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Coexisting OA/RA: combined management.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Effusion recurs after synovectomy", "MRI for residual mass; consider revision"],["Multiple joints", "Check for systemic arthropathy"],["Advanced OA already", "Consider arthroplasty pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cartilage damage, early osteoarthritis, recurrence if incomplete.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 and 12 months post-surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic knee effusion", [F.s("Aspirate, MRI"), F.a, F.d("Frond-like fat-signal synovial mass?"), F.b([["Yes", F.e("Lipoma arborescens: synovectomy")], ["No", F.e("Other synovial disease work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless aspiration", "Joint damage progresses", "MRI and synovectomy"],["Confusing with PVNS", "Wrong surgery/follow-up", "Fat vs haemosiderin signal"],["Partial synovectomy", "Recurrence", "Complete synovectomy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What proliferates?", "Fatty synovial villi.")}
${qa("Intern/MO", "Key investigation?", "MRI.")}
${qa("Specialist", "Treatment?", "Arthroscopic total synovectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lipoma arborescens review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4291913/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Primary lipoma arborescens of the knee and early osteoarthritis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4348524/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRI features, synovectomy, recurrence, early OA", "<span class='warn'>Search summary</span>", "Reviews/series"],["Demographics, aspirate, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lipacalc"]], "qc")}
` }
]
});
