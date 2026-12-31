/* Panner disease (osteochondrosis of the capitellum) — NEW (batch N-420, 22 Dec 2026). Related: osteochondritis-dissecans, little-league-elbow, elbow-injuries, pulled-elbow, hand-elbow-tendinopathy, jia-child, septic-arthritis-adult, fractures-child, limping-child, kienbock-disease. Sources (search summaries): Lateral compression injuries in the paediatric elbow (PubMed 15473676 — continuum theory, prolonged healing); Claessen et al. systematic review J Child Orthop 2015 (s11832-015-0635-2 — self-limiting, conservative, boys, 23 case reports, differences from OCD); PMC10901169, PMC4757654, PMC8576768, PMC3435938; Patient.info; Cartilage 2019 (SAGE 1947603519847735). Symptoms, activities, X-ray course, MRI, management details, differential recalled, marked. Calculator: pancalc. */
registerPage({
id: "panner-disease",
title: "Panner disease (osteochondrosis of the capitellum)",
subtitle: "Reviews (via search summary): rare osteochondrosis of the capitellum, usually dominant arm, under age 10; mostly unilateral boys in first decade; OCD of capitellum typically 10–24 years; self-limiting — majority heal without impairment; treat conservatively; healing prolonged but excellent long-term results; debate — continuum with OCD by age vs separate entities; OCD more loose bodies, longer course, more surgery; evidence only case reports (23 studies). Recalled: lateral elbow pain and stiffness, loss of extension, tenderness over capitellum, swelling, no locking; often throwing/gymnastics; X-ray — fragmentation, irregularity and lucency of entire capitellar ossific nucleus, then re-ossification over 1–2 years; MRI if unclear; management — rest from aggravating activity (throwing, weight-bearing on arms), analgesia, brief splint if very painful, gradual return; no surgery; differential — OCD (older, localised lesion, loose bodies), little league elbow (medial), fracture (lateral condyle), septic arthritis, JIA, radial head subluxation.",
age: "Children under 10 years", specs: ["ortho","paeds"],
keywords: ["panner disease","capitellum osteochondrosis","elbow pain child under 10","lateral elbow pain young athlete","capitellar fragmentation","osteochondrosis elbow","throwing elbow child lateral","gymnast elbow pain"],
related: ["osteochondritis-dissecans","little-league-elbow","elbow-injuries","pulled-elbow","hand-elbow-tendinopathy","jia-child","septic-arthritis-adult","fractures-child","limping-child","kienbock-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child under 10 (usually a boy, dominant arm) with lateral elbow pain, stiffness and loss of full straightening, whose X-ray shows a fragmented, irregular capitellum, has Panner disease — a self-limiting osteochondrosis that heals with rest from throwing and weight-bearing on the arm over months; reassure, give simple analgesia, and reserve concern (and MRI/surgery) for older children with a localised lesion or loose bodies, which suggests osteochondritis dissecans instead.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>&lt; 10 y.</p></div>
<div><h4>Pain</h4><p>Lateral elbow.</p></div>
<div><h4>X-ray</h4><p>Whole capitellum.</p></div>
<div><h4>Course</h4><p>Self-limiting.</p></div>
<div><h4>Treat</h4><p>Rest.</p></div>
<div><h4>Older</h4><p>Think OCD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young children with lateral elbow pain after archery, sports or play should have elbow X-rays; Panner disease needs only rest and ${dr("paracetamol")}; refer to orthopaedics at JDWNRH if over 10 years, locking or loose bodies ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; first decade (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive valgus/compressive loading of the radiocapitellar joint disrupts blood supply to the developing capitellar ossification centre, causing necrosis and later re-ossification.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Separate disease vs age-related continuum with OCD.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dull lateral elbow pain worse with activity.</li><li>Swelling, loss of extension, capitellar tenderness.</li><li>No mechanical locking.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Capitellar OCD", "Age &gt; 10, focal lesion, loose bodies"],["Little league elbow", "Medial epicondyle pain"],["Lateral condyle fracture", "Trauma, displacement"],["Septic arthritis", "Fever, hot joint"],["JIA", "Other joints, morning stiffness"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Elbow X-ray (compare sides).</li><li>MRI if diagnosis unclear.</li></ul>
` },

{ id: "staging", title: "Panner tool", html: `
<p>Enter age and symptoms: the tool distinguishes Panner from OCD.</p>
<div class="calc" data-calc="pancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop throwing/arm weight-bearing; ${dr("paracetamol")} or ${dr("ibuprofen")}.${r(1,2)}</li><li>Short splint if severe pain.</li><li>Gradual return when pain-free with full motion.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Simple analgesia only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young athletes: coach education, load limits.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Locking/catching", "Loose body — MRI, think OCD"],["Pain persists &gt; 6 months", "Re-image, specialist"],["Parents fear surgery", "Reassure — heals"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rare residual loss of extension; mild capitellar deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray and review every 3 months until re-ossified.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with lateral elbow pain", [F.s("Elbow X-ray"), F.a, F.d("Age &lt; 10, whole capitellum fragmented?"), F.b([["Yes", F.e("Panner: rest, analgesia")], ["No", F.e("Consider OCD/fracture: MRI, orthopaedics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Surgery for Panner", "Unnecessary", "Conservative care"],["Calling OCD Panner", "Missed unstable lesion", "Age, focal lesion"],["Allowing throwing through pain", "Prolonged course", "Rest"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bone affected?", "Capitellum.")}
${qa("Intern/MO", "Typical age?", "Under 10.")}
${qa("Specialist", "Treatment?", "Rest — self-limiting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Panner disease systematic review (J Child Orthop, via search summary). <a href="https://link.springer.com/doi/10.1007/s11832-015-0635-2" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Lateral compression injuries in the paediatric elbow (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15473676/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Age, self-limiting, conservative, OCD distinction", "<span class='warn'>Search summary</span>", "Reviews"],["X-ray course, management detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pancalc"]], "qc")}
` }
]
});
