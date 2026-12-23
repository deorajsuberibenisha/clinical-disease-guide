/* Hand and wrist pain: approach — NEW (batch N-243, 22 Dec 2026). Related: carpal-tunnel-adult, hand-elbow-tendinopathy, oa-adult, ra-adult, psoriatic-arthritis, raynaud-phenomenon, hand-injuries, sciatica-radiculopathy, neuropathy-adult, gout-adult. Sources: no search run for this topic — content recalled from standard references (EULAR 2018 hand OA recommendations; EULAR early arthritis; AAOS carpal tunnel guideline 2016; scaphoid fracture management), marked. Calculator: handcalc. */
registerPage({
id: "hand-pain-approach",
title: "Hand and wrist pain: approach",
subtitle: "Hand pain is common. Localise it and decide whether it is joint, tendon, nerve or vascular. Joint: Osteoarthritis: DIP (Heberden nodes), PIP (Bouchard nodes) and thumb base (CMC), age over 50, worse with use, brief stiffness; Rheumatoid arthritis: MCP, PIP and wrist, symmetric, swelling, morning stiffness over 30–60 minutes. Positive squeeze test. Refer early; Psoriatic arthritis: DIP, dactylitis, nails; Gout, CPPD (wrist); Septic arthritis; Tendon: De Quervain tenosynovitis: radial wrist, Finkelstein test; new mothers; Trigger finger: catching or locking; diabetes; Flexor tenosynovitis: Kanavel signs, an emergency; Ganglion: dorsal wrist lump; Nerve: Carpal tunnel syndrome: thumb, index and middle fingers, worse at night, shaking relieves it; Tinel and Phalen tests; pregnancy, diabetes, hypothyroidism; Ulnar neuropathy: little and ring fingers; Cervical radiculopathy (neck pain, dermatomal); Peripheral neuropathy (glove distribution); Vascular: Raynaud phenomenon (white, blue, red; secondary in systemic sclerosis or SLE), digital ischaemia. Other: trauma or fracture (scaphoid: anatomical snuffbox tenderness; immobilise and image even if the X-ray is normal), Dupuytren contracture (painless nodules and cords), complex regional pain syndrome (after injury: burning, swelling, colour change), infection (paronychia, felon, bite wounds). Investigations by pattern: X-ray, CRP and ESR, RF and anti-CCP, urate, glucose, TFT, nerve conduction studies (carpal tunnel before surgery), ultrasound. Treatment: splints (night wrist splint for carpal tunnel, thumb spica for de Quervain or CMC OA), NSAIDs (topical for OA), steroid injection, hand therapy, surgery (carpal tunnel release, trigger finger release), early DMARD for RA.",
age: "Adults", specs: ["ortho","rheum","medicine"],
keywords: ["hand pain","wrist pain","hand osteoarthritis Heberden","rheumatoid hand MCP squeeze test","de Quervain Finkelstein","trigger finger","carpal tunnel Tinel Phalen","scaphoid fracture snuffbox","flexor tenosynovitis Kanavel","Raynaud phenomenon","Dupuytren contracture","complex regional pain syndrome"],
related: ["carpal-tunnel-adult","hand-elbow-tendinopathy","oa-adult","ra-adult","psoriatic-arthritis","raynaud-phenomenon","hand-injuries","sciatica-radiculopathy","neuropathy-adult","gout-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Localise: joints (OA at DIP/PIP/thumb base; RA at MCP/PIP/wrist — refer early), tendons (de Quervain, trigger finger, flexor sheath infection — emergency), nerves (carpal tunnel — night pain in thumb to middle finger), vessels (Raynaud); snuffbox tenderness after a fall = scaphoid until proven otherwise.${r(1,2,3)}</p>
<div class="glance">
<div><h4>DIP/CMC</h4><p>OA.</p></div>
<div><h4>MCP</h4><p>RA.</p></div>
<div><h4>Radial wrist</h4><p>De Quervain.</p></div>
<div><h4>Night tingling</h4><p>Carpal tunnel.</p></div>
<div><h4>Snuffbox</h4><p>Scaphoid.</p></div>
<div><h4>Kanavel</h4><p>Emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hand OA and carpal tunnel are common in farmers and weavers; splints and steroid injection are available at district hospitals; nerve conduction studies and hand surgery mainly at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Anatomical localisation drives diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Degeneration, synovitis, tendon sheath narrowing, nerve compression, vasospasm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid injection vs surgery timing.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Site, stiffness, swelling, numbness, locking, colour change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>OA, RA, PsA, gout, tendinopathy, CTS, ulnar neuropathy, Raynaud, fracture, CRPS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray, CRP, RF/anti-CCP.</li><li>NCS, ultrasound.</li></ul>
` },

{ id: "staging", title: "Hand pain tool", html: `
<p>Tick features: the tool suggests the likely structure and management.</p>
<div class="calc" data-calc="handcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Splint, NSAID, injection, therapy.${r(1,3)}</li><li>Early DMARD for RA.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("paracetamol")}; ${dr("prednisolone")}; ${dr("nifedipine")} (Raynaud); ${dr("methotrexate")} (RA, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: carpal tunnel, de Quervain.</li><li>Diabetes: trigger finger, cheiroarthropathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fall on hand, snuffbox tender, X-ray normal", "Immobilise, MRI/repeat imaging"],["Swollen finger, pain on passive extension, fever", "Flexor tenosynovitis — surgery"],["Night tingling thumb–middle finger", "Carpal tunnel — night splint"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Avascular necrosis (scaphoid), deformity, stiffness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hand therapy; review splint at 6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hand pain", [F.s("Trauma? Infection?"), F.a, F.d("Joint, tendon, nerve or vascular?"), F.b([["Joint", F.e("OA vs RA work-up")], ["Other", F.e("Tendon/nerve/vascular tests")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing scaphoid fracture", "Avascular necrosis", "Treat clinically"],["Calling MCP synovitis OA", "Delayed RA treatment", "Squeeze test"],["Delaying flexor sheath infection", "Tendon loss", "Kanavel signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Heberden nodes?", "DIP osteoarthritis.")}
${qa("Intern/MO", "Finkelstein test?", "De Quervain tenosynovitis.")}
${qa("Specialist", "Kanavel signs indicate?", "Flexor tenosynovitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EULAR 2018 hand osteoarthritis recommendations (recalled, not searched). <a href="https://ard.bmj.com/content/78/1/16" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-2">EULAR early arthritis recommendations (recalled). <a href="https://ard.bmj.com/content/76/6/948" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-3">AAOS carpal tunnel syndrome guideline (recalled). <a href="https://www.aaos.org/quality/quality-programs/upper-extremity-programs/carpal-tunnel-syndrome/" target="_blank" rel="noopener">AAOS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Localisation, signs, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "handcalc"]], "qc")}
` }
]
});
