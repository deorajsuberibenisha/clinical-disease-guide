/* Synovial chondromatosis — NEW (batch N-413, 22 Dec 2026). Related: tenosynovial-giant-cell-tumour, knee-pain-adult, hip-pain-adult-approach, acute-monoarthritis-approach, oa-adult, bone-tumours, tmj-disorders, osteochondritis-dissecans, cppd-pseudogout, soft-tissue-sarcoma. Sources (search summaries): PMC12683003 (knee series — 11.1% recurrence, 5.6% reoperation, 85.1% 8-year RFS); PubMed 3192585 (1988 review, 11.5%); PubMed 8003143 (1994 knee — synovectomy lower recurrence); PubMed 9670824 (1998 clinicopathologic review — malignant potential); PMC9663268, PMC9737985, PMC4643155, PMC6200517, PMC11731664; J Med Case Rep 2022 (s13256-022-03667-2 — Milgram stage, aggressive disease). Primary/secondary, genetics, demographics, joints, symptoms, X-ray patterns, differential, open surgery, chondrosarcoma red flags recalled, marked. Calculator: synccalc. */
registerPage({
id: "synovial-chondromatosis",
title: "Synovial chondromatosis",
subtitle: "Reviews and series (via search summary): Milgram phases — I active synovitis without loose bodies, II nodular synovitis with loose bodies, III multiple loose bodies with quiescent synovium; arthroscopic loose-body removal plus synovectomy usual, good function; knee series — 11.1% symptomatic recurrence, 5.6% reoperation, recurrence-free survival 85.1% at 8 years; 1988 review recurrence 11.5% (similar after synovectomy or loose-body removal); 1994 knee comparison — synovectomy lower recurrence; malignant transformation to chondrosarcoma — \"significant potential\" in a 1998 review vs very low (~5%) or small risk in others; recurrence with poor function may suggest aggressive disease. Recalled: primary (benign synovial metaplasia/neoplasm, FN1–ACVR2A fusions) vs secondary (osteoarthritis, osteochondritis dissecans, trauma); adults 30–50, men 2:1; knee (~50–70%), hip, elbow, shoulder, TMJ; pain, swelling, stiffness, locking, crepitus, palpable loose bodies; X-ray — multiple uniform-sized calcified bodies (\"snowstorm\"/\"ring and arc\" calcification) but up to ~1/3 not calcified early; MRI/CT; differential TGCT (no calcification, haemosiderin), secondary loose bodies (variable size, OA), synovial sarcoma, lipoma arborescens; open synovectomy for hip/extensive disease; red flags for chondrosarcoma — rapid recurrence, bone destruction, pain at rest.",
age: "Adults 30–50 years", specs: ["ortho","rheum"],
keywords: ["synovial chondromatosis","synovial osteochondromatosis","loose bodies knee","multiple loose bodies joint","joint locking calcified bodies","milgram","reichel disease","snowstorm calcification joint"],
related: ["tenosynovial-giant-cell-tumour","knee-pain-adult","hip-pain-adult-approach","acute-monoarthritis-approach","oa-adult","bone-tumours","tmj-disorders","osteochondritis-dissecans","cppd-pseudogout","soft-tissue-sarcoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with a painful, swollen joint (usually the knee or hip) that locks or catches, with crepitus and sometimes palpable "pebbles", and many similar-sized calcified bodies on X-ray, probably has synovial chondromatosis — cartilage nodules forming in the synovium; MRI/CT define extent; treat with arthroscopic removal of loose bodies plus synovectomy; about 1 in 10 recur, and rapid recurrence or bone destruction should raise concern for rare chondrosarcoma.${r(1,2)}</p>
<div class="glance">
<div><h4>Joint</h4><p>Knee, hip.</p></div>
<div><h4>Symptom</h4><p>Locking.</p></div>
<div><h4>X-ray</h4><p>Many bodies.</p></div>
<div><h4>Stage</h4><p>Milgram I–III.</p></div>
<div><h4>Treat</h4><p>Removal + synovectomy.</p></div>
<div><h4>Recur</h4><p>~10%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a locking knee with multiple calcified loose bodies can be managed by arthroscopic removal and synovectomy at JDWNRH or referral centres; send tissue for histology, especially in recurrence ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; primary form usually monoarticular (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Synovial cells undergo cartilaginous metaplasia (clonal neoplasm), forming nodules that detach, calcify or ossify and are nourished by synovial fluid as loose bodies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Magnitude of malignant transformation risk disputed; synovectomy vs loose-body removal alone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain, swelling, stiffness, reduced movement.</li><li>Locking, crepitus, palpable nodules.</li><li>Secondary osteoarthritis over time.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Secondary loose bodies (OA, OCD)", "Few, variable size, arthritis"],["TGCT/PVNS", "No calcification, haemosiderin"],["Synovial sarcoma", "Soft-tissue mass, rapid"],["Chondrosarcoma", "Bone destruction"],["Lipoma arborescens", "Fat signal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray; MRI (non-calcified nodules); CT.</li><li>Histology of removed tissue.</li></ul>
` },

{ id: "staging", title: "Synovial chondromatosis tool", html: `
<p>Enter number of loose bodies and recurrences: the tool suggests stage and management.</p>
<div class="calc" data-calc="synccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Arthroscopic removal of loose bodies + synovectomy.${r(1,2)}</li><li>Open synovectomy for hip/extensive disease.</li><li>Arthroplasty for advanced secondary OA.</li><li>Biopsy for atypical/rapid recurrence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia/NSAIDs symptomatic only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>TMJ disease: maxillofacial surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrence within months", "MRI, biopsy for chondrosarcoma"],["Non-calcified bodies, normal X-ray", "MRI"],["Hip involvement", "Surgical dislocation/open synovectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, osteoarthritis, stiffness, rare chondrosarcoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical/X-ray review yearly for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Locking joint with loose bodies", [F.s("X-ray/MRI"), F.a, F.d("Multiple uniform bodies?"), F.b([["Yes", F.e("Synovial chondromatosis: removal + synovectomy")], ["No", F.e("Secondary loose bodies / other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Loose-body removal without synovectomy", "Higher recurrence", "Synovectomy"],["Normal X-ray reassures", "Non-calcified early disease", "MRI"],["No histology", "Missed malignancy", "Send tissue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical symptom?", "Locking with multiple loose bodies.")}
${qa("Intern/MO", "Staging system?", "Milgram phases.")}
${qa("Specialist", "Rare serious complication?", "Chondrosarcoma transformation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Synovial chondromatosis of the knee: outcomes series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12683003/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Primary synovial chondromatosis: clinicopathologic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/9670824/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Milgram, recurrence, malignancy, surgery", "<span class='warn'>Search summary</span>", "Series/reviews"],["Demographics, X-ray, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "synccalc"]], "qc")}
` }
]
});
