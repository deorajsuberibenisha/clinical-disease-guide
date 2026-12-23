/* Hand osteoarthritis — NEW (batch N-255, 22 Dec 2026). Related: oa-adult, hand-pain-approach, psoriatic-arthritis, gout-adult, cppd-pseudogout, carpal-tunnel-adult, hand-elbow-tendinopathy, wilson-haemochromatosis, chronic-pain, joint-aspiration-injection. Sources: no search run for this topic this batch — content recalled from EULAR 2018 recommendations for hand OA management (Kloppenburg, ARD 2019), ACR 2019 OA guideline, NICE NG226 (2022), HERO trial (Kingsbury 2018), HOPE trial (Kroon, Lancet 2019), marked. Calculator: handoacalc. */
registerPage({
id: "hand-osteoarthritis",
title: "Hand osteoarthritis",
subtitle: "Hand osteoarthritis is very common in women over 50. It affects the DIP joints (Heberden's nodes), PIP joints (Bouchard's nodes) and the thumb base (first carpometacarpal: pain on pinch and grip, \"squaring\", adduction deformity). Typical: pain on use, short morning stiffness (under 30 minutes), bony enlargement, deformity. MCP and wrist involvement are unusual: think haemochromatosis (2nd and 3rd MCP, hook osteophytes), CPPD, RA or psoriatic arthritis. Erosive hand OA: abrupt inflammatory onset, central erosions (\"gull-wing\") on X-ray, more pain and disability. Diagnosis is clinical (EULAR). X-ray if atypical. Check CRP, RF/anti-CCP, ferritin and transferrin saturation if the pattern is atypical. Management (EULAR 2018, ACR 2019, NICE NG226): Education, joint protection, exercise (strength and range of motion), and assistive devices; Thumb base orthosis (splint) for CMC OA (long-term use); Topical NSAID first-line pharmacological treatment; Oral NSAID short courses at the lowest dose with gastroprotection; paracetamol has limited benefit; Intra-articular corticosteroid for a painful inflamed interphalangeal joint, or for thumb base flares (not routinely); Hydroxychloroquine, methotrexate and biologics are NOT effective (HERO trial). Conventional or biologic DMARDs are not recommended. Low-dose prednisolone gave short-term benefit in inflammatory hand OA (HOPE trial); Chondroitin may help (EULAR); strong opioids are not recommended; Surgery (trapeziectomy, interphalangeal arthrodesis or arthroplasty) for structural problems when conservative care fails;",
age: "Adults over 40, especially women", specs: ["rheum","ortho"],
keywords: ["hand osteoarthritis","Heberden nodes","Bouchard nodes","thumb base osteoarthritis CMC","erosive hand osteoarthritis gull wing","thumb splint orthosis","topical NSAID hand","hydroxychloroquine not effective HERO","trapeziectomy","haemochromatosis MCP arthropathy","EULAR 2018 hand OA","prednisolone HOPE trial"],
related: ["oa-adult","hand-pain-approach","psoriatic-arthritis","gout-adult","cppd-pseudogout","carpal-tunnel-adult","hand-elbow-tendinopathy","wilson-haemochromatosis","chronic-pain","joint-aspiration-injection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Older woman with bony DIP/PIP swellings and thumb-base pain on pinch: hand OA; MCP/wrist involvement suggests something else (haemochromatosis, CPPD, RA); educate, exercise, thumb splint, topical NSAID first, short oral NSAID, injections for flares; DMARDs and hydroxychloroquine do not work; surgery for refractory thumb-base OA.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Joints</h4><p>DIP, PIP, CMC1.</p></div>
<div><h4>MCP?</h4><p>Think again.</p></div>
<div><h4>Splint</h4><p>Thumb base.</p></div>
<div><h4>Drug</h4><p>Topical NSAID.</p></div>
<div><h4>Not</h4><p>HCQ/DMARD.</p></div>
<div><h4>Refractory</h4><p>Trapeziectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hand OA is common in farmers and weavers in Bhutan — practical joint protection (thicker tool handles, splints for weaving) and topical diclofenac are the mainstays ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common and disabling, often undertreated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cartilage loss, osteophytes, synovitis (erosive form).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of steroid injections and chondroitin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Use-related pain, nodes, thumb-base squaring.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>RA, psoriatic arthritis, gout, CPPD, haemochromatosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; X-ray if atypical; CRP, RF/CCP, iron studies if suspicious.</li></ul>
` },

{ id: "staging", title: "Hand OA tool", html: `
<p>Tick findings: the tool checks pattern and suggests management.</p>
<div class="calc" data-calc="handoacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Non-drug first; topical NSAID.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diclofenac")} gel; ${dr("ibuprofen")} short courses; ${dr("paracetamol")} (limited); intra-articular triamcinolone.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly with CKD: topical only.</li><li>Manual workers: occupational therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["2nd/3rd MCP hook osteophytes", "Check ferritin, transferrin saturation"],["Sudden red swollen PIPs, erosions", "Erosive OA — NSAID, short steroid"],["Thumb base pain, failed splint and injection", "Trapeziectomy referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Deformity, loss of grip, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; function-focused.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hand joint pain", [F.s("Pattern: DIP/PIP/CMC1?"), F.a, F.d("Atypical (MCP, wrist, high CRP)?"), F.b([["Yes", F.e("Look for RA/PsA/haemochromatosis/CPPD")], ["No", F.e("Hand OA care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting hydroxychloroquine", "No benefit", "Evidence"],["Missing haemochromatosis", "Organ damage", "MCP pattern"],["No splint for CMC OA", "Pain", "Orthosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Heberden's nodes?", "DIP osteophytes.")}
${qa("Intern/MO", "First drug?", "Topical NSAID.")}
${qa("Specialist", "MCP 2–3 OA?", "Haemochromatosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kloppenburg M, et al. EULAR hand OA recommendations 2018 (recalled, not searched). <a href="https://ard.bmj.com/content/78/1/16" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-2">NICE NG226. Osteoarthritis in over 16s (recalled). <a href="https://www.nice.org.uk/guidance/ng226" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Kroon FPB, et al. HOPE trial (Lancet 2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31522851/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pattern, management, trials", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "handoacalc"]], "qc")}
` }
]
});
