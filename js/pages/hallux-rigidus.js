/* Hallux rigidus (big toe arthritis) — NEW (batch N-404, 22 Dec 2026). Related: hallux-valgus, gout-adult, oa-adult, metatarsalgia, turf-toe, hallux-sesamoiditis, foot-pain-approach, ra-adult, freiberg-disease, psoriatic-arthritis. Sources (search summaries): PMC10369095 (current concepts review 2023; Coughlin–Shurnas grading), PMC9686164 (grade-based algorithm), PMC5434342, PMC5444234, PMC11642111 reviews (cheilectomy outcomes, conversion rates, arthrodesis gold standard, PVA hemiarthroplasty, evidence limits); StatPearls. Epidemiology, symptoms, X-ray features, conservative measures, differential and hallux limitus recalled, marked. Calculator: hrigcalc. */
registerPage({
id: "hallux-rigidus",
title: "Hallux rigidus (big toe arthritis)",
subtitle: "Reviews (via search summary): Coughlin and Shurnas (2003) grading — most widely adopted, combining dorsiflexion, radiographic and clinical findings (grades 0–4), though many classification systems lack proven reliability; cheilectomy — joint-sparing, useful for dorsal impingement pain in mild disease (grades 1–2); Coughlin–Shurnas series of 89 patients 97% good–excellent, 7% later arthrodesis; conversion higher in grade 3 (25% in one series); first MTP arthrodesis remains the gold standard for advanced disease; polyvinyl alcohol hemiarthroplasty implants promising; evidence does not allow definitive indications. Recalled: commonest arthritis of the foot; adults 30–60; pain and stiffness at base of big toe, worse pushing off, running, squatting, high heels; dorsal bump (osteophyte) rubbing in shoes; dorsal nerve irritation; X-ray — joint space narrowing, dorsal osteophyte; conservative — stiff-soled or rocker-bottom shoes, carbon fibre insert/Morton extension, wide toe box, NSAIDs, steroid injection (short-term), activity change; exclude gout (acute red hot joint) and inflammatory arthritis; hallux limitus earlier stage.",
age: "Adults (30–60 years), also adolescents (hallux limitus)", specs: ["ortho"],
keywords: ["hallux rigidus","big toe arthritis","stiff big toe","first mtp osteoarthritis","hallux limitus","cheilectomy","big toe bump on top","painful big toe push off","first metatarsophalangeal arthritis"],
related: ["hallux-valgus","gout-adult","oa-adult","metatarsalgia","turf-toe","hallux-sesamoiditis","foot-pain-approach","ra-adult","freiberg-disease","psoriatic-arthritis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain and stiffness at the base of the big toe, worse when pushing off, running or squatting, with a bony bump on top of the joint that rubs in shoes, is hallux rigidus — wear-and-tear arthritis of the first toe joint; confirm with a standing X-ray, exclude gout, and start with stiff-soled or rocker shoes, a wide toe box and anti-inflammatories; cheilectomy (shaving the bump) helps mild–moderate disease and fusion is the reliable answer for advanced disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Big toe base.</p></div>
<div><h4>Feel</h4><p>Pain, stiffness.</p></div>
<div><h4>Sign</h4><p>Dorsal bump.</p></div>
<div><h4>X-ray</h4><p>Narrowing, spur.</p></div>
<div><h4>First</h4><p>Stiff shoes.</p></div>
<div><h4>Surgery</h4><p>Cheilectomy/fusion.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, walking on hilly terrain loads the big toe; advise firm-soled shoes with room for the toe, ${dr("paracetamol")} or ${dr("ibuprofen")}, and refer persistent cases to orthopaedics at JDWNRH or regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 1 in 40 adults over 50 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cartilage loss and dorsal osteophyte formation at the first metatarsophalangeal joint block dorsiflexion, causing impingement pain during push-off.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No classification is fully validated; indications for joint-sparing vs fusion surgery are debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain on walking push-off, running, squatting; reduced dorsiflexion.</li><li>Tender dorsal osteophyte, shoe rubbing, numbness over dorsal toe.</li><li>Gait change (walking on outer foot), lateral foot pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gout", "Acute red hot swollen joint, urate crystals"],["Hallux valgus", "Lateral deviation, medial bunion"],["Sesamoiditis", "Plantar pain under first MT head"],["Turf toe", "Acute hyperextension injury"],["Inflammatory arthritis", "Multiple joints, morning stiffness"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight-bearing AP and lateral foot X-ray.</li><li>Urate, inflammatory markers if atypical.</li></ul>
` },

{ id: "staging", title: "Hallux rigidus tool", html: `
<p>Enter dorsiflexion and findings: the tool estimates grade and options.</p>
<div class="calc" data-calc="hrigcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Footwear: stiff or rocker-bottom sole, carbon insert, wide/deep toe box; avoid high heels.${r(1,2)}</li><li>Analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")} or topical ${dr("diclofenac")}; steroid injection for short-term relief.</li><li>Cheilectomy for grades 1–2 (some grade 3).</li><li>Arthrodesis for advanced (grades 3–4); hemiarthroplasty options.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Limit long-term NSAIDs in older adults (kidney, stomach).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: hallux limitus, often osteochondral lesion.</li><li>Athletes/dancers: activity modification.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Red hot toe joint", "Think gout first"],["Severe stiffness, no motion", "Fusion"],["Pain after cheilectomy", "Consider arthrodesis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive stiffness, lateral foot overload, surgical non-union.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review response to footwear; orthopaedic referral if persistent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful stiff big toe", [F.s("X-ray, exclude gout"), F.a, F.d("Advanced arthritis?"), F.b([["Yes", F.e("Shoes/analgesia → arthrodesis")], ["No", F.e("Shoes/analgesia → cheilectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as bunion", "Wrong surgery", "Check dorsiflexion and dorsal spur"],["Soft flexible shoes", "More pain", "Stiff sole"],["Missing gout", "Wrong treatment", "Consider urate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Joint involved?", "First metatarsophalangeal joint.")}
${qa("Intern/MO", "Key movement lost?", "Dorsiflexion.")}
${qa("Specialist", "Gold standard for advanced disease?", "First MTP arthrodesis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hallux rigidus: current concepts review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10369095" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hallux rigidus grading and treatment algorithm (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9686164" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grading, cheilectomy, arthrodesis", "<span class='warn'>Search summary</span>", "Reviews/series"],["Symptoms, conservative care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hrigcalc"]], "qc")}
` }
]
});
