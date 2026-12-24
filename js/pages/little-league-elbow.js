/* Little League elbow (medial epicondyle apophysitis) — NEW (batch N-346, 22 Dec 2026). Related: elbow-injuries, hand-elbow-tendinopathy, ulnar-neuropathy-cubital, osteochondritis-dissecans, pulled-elbow, iselin-disease, osgood-schlatter, calcaneal-apophysitis, shoulder-adult, sinding-larsen-johansson. Sources (search summaries): StatPearls medial epicondyle apophysitis (NBK570592 — throwing overuse; 57% of Little League contenders with radiographic displacement; bilateral radiographs; rest; recurrence → stop for season; surgery rare if widely displaced avulsion); Lurie Children's; Lifespan young throwing athlete (7–14 days immobilisation for severe; hinged brace); Temple Health (rest and ice 4–6 weeks); review PMC11299331 (USA Baseball 2018, Little League 2023 pitch counts); AAPM&R. Symptoms, throwing programme, mechanics, OCD differential recalled, marked. Calculator: lleblowcalc. */
registerPage({
id: "little-league-elbow",
title: "Little League elbow (medial epicondyle apophysitis)",
subtitle: "An overuse traction injury of the medial epicondyle apophysis in young throwers (baseball, cricket bowling, javelin) (via search summary). Via search summary: X-ray both elbows to look for widening or avulsion; Rest from throwing; if symptoms recur, stop for the season; Avulsion: brief immobilisation, hinged brace; surgery if widely displaced; Pitch-count guidelines exist (USA Baseball 2018, Little League 2023); Recalled: Medial elbow pain on throwing, loss of velocity, flexion contracture; Rest 4–6 weeks, then a graded throwing programme; Fix throwing mechanics; No year-round single-sport throwing; avoid curveballs at young ages; Elbow OCD (capitellum) is a lateral differential;",
age: "Children 9–14 (throwing sports)", specs: ["paeds","ortho"],
keywords: ["little league elbow","medial epicondyle apophysitis","throwing elbow pain child","pitch count","cricket bowling elbow child","javelin elbow","medial epicondyle avulsion","bilateral elbow X-ray","rest from throwing","interval throwing programme","valgus overload elbow","capitellum OCD differential"],
related: ["elbow-injuries","hand-elbow-tendinopathy","ulnar-neuropathy-cubital","osteochondritis-dissecans","pulled-elbow","iselin-disease","osgood-schlatter","calcaneal-apophysitis","shoulder-adult","sinding-larsen-johansson"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain on the inner elbow when throwing — in a young pitcher, cricket bowler or javelin thrower — is Little League elbow: X-ray both elbows, stop throwing for about 4–6 weeks (with ice and analgesia), then return through a graded throwing programme with corrected mechanics and pitch-count limits; refer a displaced avulsion fracture, locking, or lateral elbow pain (capitellar OCD).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Medial elbow.</p></div>
<div><h4>Who</h4><p>Young throwers.</p></div>
<div><h4>X-ray</h4><p>Both elbows.</p></div>
<div><h4>Rest</h4><p>4–6 weeks.</p></div>
<div><h4>Return</h4><p>Graded throwing.</p></div>
<div><h4>Prevent</h4><p>Pitch counts.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young cricket bowlers and khuru (dart) throwers can develop medial elbow apophysitis — limit spells and teach technique ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in youth baseball (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Valgus traction on medial epicondyle apophysis by flexor-pronator mass and UCL.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Rest duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Medial tenderness, swelling, flexion contracture, reduced velocity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Avulsion fracture, UCL injury, capitellar OCD, ulnar neuritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bilateral elbow X-rays; MRI if uncertain.</li></ul>
` },

{ id: "staging", title: "Little League elbow tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="lleblowcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rest, rehab, return-to-throw progression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Year-round single-sport throwers: highest risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute pop, displaced fragment", "Orthopaedics; surgery if widely displaced"],["Lateral pain, locking", "Capitellar OCD — MRI"],["Ulnar tingling", "Ulnar neuritis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Avulsion, non-union, growth disturbance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–6 weeks; before return.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Medial elbow pain young thrower", [F.s("Bilateral X-ray"), F.a, F.d("Displaced avulsion?"), F.b([["No", F.e("Rest 4–6 weeks → graded throwing")], ["Yes", F.e("Orthopaedic referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single-side X-ray", "Missed widening", "Both elbows"],["Early return", "Recurrence", "Graded programme"],["Ignoring lateral pain", "Missed OCD", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Structure?", "Medial epicondyle apophysis.")}
${qa("Intern/MO", "Imaging?", "Bilateral X-rays.")}
${qa("Specialist", "Prevention?", "Pitch counts, mechanics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls medial epicondyle apophysitis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK570592/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Youth throwing review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11299331/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Lurie Children's Little League elbow (via search summary). <a href="https://www.luriechildrens.org/en/specialties-conditions/little-league-elbow-medial-epicondylar-apophysitis/" target="_blank" rel="noopener">Lurie</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, rest", "<span class='warn'>Search summary</span>", "StatPearls"],["Programme, mechanics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lleblowcalc"]], "qc")}
` }
]
});
