/* Turf toe (first MTP joint sprain) — NEW (batch N-344, 22 Dec 2026). Related: hallux-valgus, hallux-sesamoiditis, metatarsalgia, foot-pain-approach, sprain-adult, foot-fractures, stress-fractures, gout-adult, hammer-toe, morton-neuroma. Sources (search summaries): StatPearls turf toe (NBK507810 — grade I sprain, II partial, III complete plantar plate tear); Curr Rev Musculoskelet Med 2023 updated review (PMC10587038/PubMed 37789169 — grade I RTP 3–5 days; 50–60° painless arc; grade III 10–16 weeks; grade II NWB period); PMC3438874; PMC4212353; rehab protocol review (3 phases ≤ 10 weeks non-op; 4 phases ≤ 20 weeks op); RTS systematic review (paucity of data); PubMed 33487233. Initial care, imaging, surgical indications, complications recalled, marked. Calculator: turftoecalc. */
registerPage({
id: "turf-toe",
title: "Turf toe (first MTP joint sprain)",
subtitle: "A hyperextension injury of the big toe's plantar plate and capsule (first metatarsophalangeal joint) in athletes on artificial turf or hard surfaces (via search summary). Via search summary: Grades: I = sprain (return in 3–5 days once pain-free); II = partial tear (period of non-weight-bearing); III = complete tear (10–16 weeks; often surgery); Return to play: 50–60° of painless MTP motion; Rehab is phased (up to 10 weeks non-operative, 20 weeks after surgery); Evidence is thin; Recalled: RICE, stiff-soled shoe or carbon plate, buddy or spica taping; X-ray (sesamoid position, fracture); MRI for grade II–III; Surgery for: sesamoid retraction, vertical instability, loose body, failed conservative care; Complications: hallux rigidus, persistent pain;",
age: "Adolescents and adults; football, rugby, dance", specs: ["ortho","rehab"],
keywords: ["turf toe","first MTP sprain","plantar plate tear big toe","hyperextension big toe injury","football turf injury","stiff soled shoe","taping big toe","sesamoid retraction","return to play toe","hallux rigidus after injury","grade III turf toe surgery","forefoot sports injury"],
related: ["hallux-valgus","hallux-sesamoiditis","metatarsalgia","foot-pain-approach","sprain-adult","foot-fractures","stress-fractures","gout-adult","hammer-toe","morton-neuroma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, swollen big toe joint after the toe was forced upward — on artificial turf, a hard pitch or in dance — is turf toe: grade it by severity, start ice, rest and a stiff-soled shoe or taping, X-ray to check the sesamoids, obtain an MRI for moderate or severe injuries, and refer complete tears or a retracted sesamoid for surgery; return to sport is guided by pain-free toe motion.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Hyperextension.</p></div>
<div><h4>Grade I</h4><p>3–5 days.</p></div>
<div><h4>Grade II</h4><p>NWB period.</p></div>
<div><h4>Grade III</h4><p>10–16 weeks.</p></div>
<div><h4>Support</h4><p>Stiff sole, tape.</p></div>
<div><h4>Return</h4><p>50–60° painless.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, football on hard dry pitches causes turf toe — a stiff insole or strapping is cheap and effective ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in American football and soccer (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Forced dorsiflexion tears plantar plate ± sesamoid injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Grading criteria and timelines.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, bruising, reduced push-off; vertical drawer instability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sesamoid fracture, gout, hallux rigidus, metatarsal fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (compare sides); MRI grade II–III.</li></ul>
` },

{ id: "staging", title: "Turf toe tool", html: `
<p>Enter details: the tool estimates grade and return.</p>
<div class="calc" data-calc="turftoecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Graded care; surgery for grade III instability.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("paracetamol")} short term.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults with sudden red toe: gout first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sesamoid moved proximally", "Surgery"],["Vertical instability", "Grade III — MRI"],["Red hot joint, no trauma", "Gout"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hallux rigidus, chronic pain, claw toe.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>1–2 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Big toe hyperextension injury", [F.s("X-ray; grade"), F.a, F.d("Grade III / sesamoid retraction?"), F.b([["No", F.e("Stiff sole, tape, rehab")], ["Yes", F.e("Surgical referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early return", "Chronic injury", "Painless arc"],["No X-ray", "Missed sesamoid", "Image"],["Soft shoes", "Re-injury", "Stiff sole"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Joint?", "First MTP.")}
${qa("Intern/MO", "Structure?", "Plantar plate.")}
${qa("Specialist", "Grade III return?", "10–16 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls turf toe (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK507810/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Turf toe updated review 2023 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10587038/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">First MTP sports injuries (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33487233/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grading, RTP", "<span class='warn'>Search summary</span>", "Reviews"],["Surgery indications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "turftoecalc"]], "qc")}
` }
]
});
