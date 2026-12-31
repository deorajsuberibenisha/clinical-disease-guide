/* Freiberg disease (metatarsal head osteonecrosis) — NEW (batch N-404, 22 Dec 2026). Related: metatarsalgia, stress-fractures, osteonecrosis, foot-pain-approach, hallux-rigidus, foot-fractures, limping-child, morton-neuroma, gout-adult, ra-adult. Sources (search summaries): StatPearls Freiberg disease (NBK537308 — age 11–17, 2nd MT ~68%); MSD Manual Professional (weight-bearing pain, X-ray/MRI, avoid head excision); Yoshimura et al., Cartilage 2024 (PMC10985393 — Smillie staging, CT staging, ≥6 months nonoperative for stages I–II, joint-preserving vs sacrificing); Patient.info; Seybold & Zide 2018. Aetiology, risk factors, signs, imaging evolution and conservative measures recalled, marked. Calculator: freibcalc. */
registerPage({
id: "freiberg-disease",
title: "Freiberg disease (metatarsal head osteonecrosis)",
subtitle: "StatPearls NBK537308, MSD Manual and Yoshimura 2024 review (via search summary): osteonecrosis of the lesser metatarsal head, mainly adolescent girls; peak age 11–17; second metatarsal about 68%; pain worse with weight-bearing; diagnosis by X-ray and MRI; Smillie classification (stages I–V) most used, based on operative findings — CT staging recommended; stage I fissure fracture of ischaemic epiphysis, stage II dorsal sinking of articular surface; nonoperative care first (pain relief, limit head deformation), at least 6 months for stages I–II before surgery; joint-preserving procedures early (e.g. debridement, dorsal closing wedge osteotomy), joint-sacrificing late; no consensus on surgical choice; avoid simple head excision (transfer metatarsalgia); evidence mainly small series. Recalled: repetitive microtrauma and vascular insufficiency; long second metatarsal, high heels; swelling and tenderness over metatarsal head, stiffness of MTP joint; early X-ray may be normal (MRI shows oedema); later flattening, sclerosis, loose bodies, arthritis; conservative — rest, stiff-soled shoes, metatarsal pad, short walking boot/cast, NSAIDs.",
age: "Adolescents (especially girls, 11–17 years) and young adults", specs: ["ortho","paeds"],
keywords: ["freiberg disease","freiberg infraction","second metatarsal head osteonecrosis","forefoot pain teenage girl","metatarsal head avascular necrosis","smillie classification","painful second toe joint adolescent"],
related: ["metatarsalgia","stress-fractures","osteonecrosis","foot-pain-approach","hallux-rigidus","foot-fractures","limping-child","morton-neuroma","gout-adult","ra-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenage girl with pain, swelling and stiffness at the base of the second toe, worse with walking, running or high heels, may have Freiberg disease — collapse of the second (or third) metatarsal head from loss of blood supply; X-ray may be normal early, so MRI helps; most improve with rest, stiff-soled shoes, metatarsal padding or a walking boot for several months, and surgery (joint-preserving early, joint-sacrificing late) is for persistent pain.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Teenage girls.</p></div>
<div><h4>Where</h4><p>2nd MT head.</p></div>
<div><h4>Pain</h4><p>Weight-bearing.</p></div>
<div><h4>Early X-ray</h4><p>May be normal.</p></div>
<div><h4>Treat</h4><p>Offload ≥ 6 months.</p></div>
<div><h4>Surgery</h4><p>If persistent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, adolescent girls with forefoot pain should be examined at the metatarsal heads and X-rayed; advise firm-soled shoes and padding; refer persistent cases to orthopaedics at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The fourth most common osteonecrosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive stress on a long or relatively fixed second metatarsal and vulnerable epiphyseal blood supply cause subchondral fracture, ischaemia, collapse and later arthritis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No agreed surgical algorithm; staging by X-ray vs CT differs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Forefoot pain under/at the base of 2nd toe, worse on weight-bearing.</li><li>Swelling, tenderness of metatarsal head, reduced MTP motion.</li><li>Limp; later deformity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Metatarsal stress fracture", "Shaft tenderness, periosteal reaction"],["Morton neuroma", "Web space, numbness"],["Plantar plate tear", "Toe drifting, drawer test"],["Inflammatory arthritis", "Multiple joints"],["Synovitis of MTP", "No head collapse"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight-bearing foot X-rays (flattening, sclerosis).</li><li>MRI if X-ray normal; CT for staging before surgery.</li></ul>
` },

{ id: "staging", title: "Freiberg tool", html: `
<p>Enter details: the tool suggests stage-based management.</p>
<div class="calc" data-calc="freibcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activity modification, stiff-soled shoes, metatarsal pad/orthotic, low heels.${r(1,2)}</li><li>Short walking boot or cast for 4–6 weeks in acute pain; ${dr("ibuprofen")}/${dr("paracetamol")}.</li><li>At least 6 months nonoperative for early stages.</li><li>Surgery: debridement, dorsal closing wedge osteotomy (early), interposition arthroplasty or joint replacement (late).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short NSAID courses only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dancers/athletes: activity modification essential.</li><li>Adults: may present late with arthritis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen with normal X-ray but focal MT head pain", "MRI"],["Pain persists after 6 months offloading", "CT staging, orthopaedic surgery"],["Loose bodies and stiffness", "Debridement"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Collapse, arthritis, stiffness, transfer metatarsalgia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat X-ray at 6–12 weeks; review footwear.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent forefoot pain at 2nd MT head", [F.s("X-ray ± MRI"), F.a, F.d("Freiberg?"), F.b([["Yes", F.e("Offload ≥ 6 months → surgery if persistent")], ["No", F.e("Other forefoot causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal early X-ray reassurance", "Missed diagnosis", "MRI if persistent"],["Excising metatarsal head", "Transfer metatarsalgia", "Avoid"],["Ignoring footwear", "Ongoing stress", "Stiff sole, low heel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most affected bone?", "Second metatarsal head.")}
${qa("Intern/MO", "Typical patient?", "Adolescent girl.")}
${qa("Specialist", "Classification used?", "Smillie classification.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Freiberg disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK537308/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Treatment algorithm for Freiberg disease, Cartilage 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10985393" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Epidemiology, Smillie, nonoperative period", "<span class='warn'>Search summary</span>", "StatPearls/review"],["Aetiology, signs, conservative detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "freibcalc"]], "qc")}
` }
]
});
