/* Toe deformities in children (curly toe, overlapping fifth toe) — NEW (batch N-356, 22 Dec 2026). Related: hammer-toe, flat-feet, gait-variants-child, clubfoot-child, congenital-hand-differences, charcot-marie-tooth, foot-pain-approach, limping-child, cerebral-palsy, leg-pain-child. Sources (search summaries): Fifth toe deformities: overlapping and underlapping toe (Foot Ankle Spec 2013; PubMed 23439610 — often correct with walking; intervene only for persistent symptoms; no gold standard); POSNA study guide curly toe (25% spontaneous resolution historic; extensor tenotomy risk); AboutKidsHealth curly toe and overlapping 5th toe (taping recurs; often correct by 6); NHS Lanarkshire/Scotland lesser toe problems referral guidance; Royal Berkshire, South Tees, HNE Kids Health curly toes leaflets (taping not shown to help; tenotomy for persistent symptomatic). Other deformities, neuromuscular check recalled, marked. Calculator: toecalc. */
registerPage({
id: "toe-deformities-child",
title: "Toe deformities in children (curly toe, overlapping fifth toe)",
subtitle: "Curly toes (usually 3rd and 4th toes curling under the neighbouring toe) and overlapping fifth toe are common and painless (via search summary). Via search summary: Many improve with growth, often by age 6; Taping and splinting do not change the final position; Flexor tenotomy only for persistent, symptomatic curly toes after about age 5–6; Overlapping fifth toe that causes shoe problems may need soft-tissue surgery; Recalled: Other deformities: congenital hallux varus, polydactyly or syndactyly of the toes (usually cosmetic), juvenile bunion; Check for neuromuscular causes if acquired or progressive (claw toes with cavus foot);",
age: "Infants and children", specs: ["ortho","paeds"],
keywords: ["curly toe","overlapping fifth toe","underlapping toe","flexor tenotomy","toe taping","congenital toe deformity","claw toes child","cavus foot","juvenile bunion","syndactyly toes","polydactyly foot","lesser toe problems"],
related: ["hammer-toe","flat-feet","gait-variants-child","clubfoot-child","congenital-hand-differences","charcot-marie-tooth","foot-pain-approach","limping-child","cerebral-palsy","leg-pain-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Curly toes and an overlapping fifth toe are common, painless and often improve as children grow and walk: reassure, advise roomy shoes, avoid taping or splinting (they do not change the outcome), and refer for a simple flexor tenotomy or soft-tissue correction only if the toe is still causing pain, blisters, nail problems or shoe difficulty after about age 5–6 — but examine for a high-arched foot or neurological signs if toes claw progressively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>3rd/4th curl.</p></div>
<div><h4>Natural</h4><p>Often improve.</p></div>
<div><h4>Avoid</h4><p>Taping.</p></div>
<div><h4>Surgery</h4><p>&gt;5–6 y, symptoms.</p></div>
<div><h4>Op</h4><p>Flexor tenotomy.</p></div>
<div><h4>Red flag</h4><p>Cavus, neuro.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children often wear tight or hand-me-down shoes — a wider toe box relieves rubbing from curly or overlapping toes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often familial (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tight long flexor tendon (curly) or contracted extensor/capsule (overlapping fifth).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Toe curls under neighbour, nail pressure, callus, shoe-fitting issues.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Claw toes (neuromuscular), hammer toe, trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; neurological exam if acquired/progressive.</li></ul>
` },

{ id: "staging", title: "Toe deformity tool", html: `
<p>Enter details: the tool suggests observe vs refer.</p>
<div class="calc" data-calc="toecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; footwear; surgery if persistent symptoms.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cavus foot with clawing: Charcot-Marie-Tooth, spinal causes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Progressive clawing + high arch", "Neurology, spinal MRI"],["Painful callus at 7 years", "Flexor tenotomy"],["Parents request taping", "Explain no benefit"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blisters, nail deformity, rarely persistent pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Toe deformity in child", [F.s("Symptoms? progressive? neuro?"), F.a, F.d("Symptomatic after age 5–6?"), F.b([["Yes", F.e("Orthopaedic referral")], ["No", F.e("Reassure, footwear")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Taping infants", "No benefit", "Reassure"],["Early surgery", "Unneeded", "Wait for growth"],["Missing neuromuscular", "Delayed diagnosis", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Taping helps?", "No.")}
${qa("Intern/MO", "Common toes?", "3rd and 4th.")}
${qa("Specialist", "Operation?", "Flexor tenotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fifth toe deformities review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23439610/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">POSNA curly toe (via search summary). <a href="https://www.posna.org/physician-education/study-guide/curly-toe" target="_blank" rel="noopener">POSNA</a></li>
<li id="ref-3">NHS lesser toe problems in children (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/nhsl-guidelines/orthopaedics/paediatric-orthopaedic/lesser-toe-problems-in-children-information-for-referrers/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Natural history, taping", "<span class='warn'>Search summary</span>", "Reviews/NHS"],["Other deformities", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "toecalc"]], "qc")}
` }
]
});
