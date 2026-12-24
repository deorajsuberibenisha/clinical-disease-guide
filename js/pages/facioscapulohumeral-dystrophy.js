/* Facioscapulohumeral muscular dystrophy (FSHD) — NEW (batch N-313, 22 Dec 2026). Related: winged-scapula, duchenne-muscular-dystrophy, myotonic-dystrophy, neuromuscular-child, myositis-adult, limb-girdle-muscular-dystrophy, coats-disease, hearing-loss, genetic-counselling, charcot-marie-tooth. Sources (search summaries): GeneReviews FSHD (NBK1443 — management: PT exercise, AFOs, scapular fixation, eye lubrication/taping; audiometry in infants/children); FSHD genetics reviews (PMC11147721, PMC5898965 — FSHD1 95% D4Z4 1–10U; FSHD2 SMCHD1, digenic; 4qA permissive; clinically indistinguishable); AAN/AANEM evidence-based guideline (FSHD1); ENMC 2024 genetic confirmation consensus. Prevalence, exam signs, non-muscle features recalled, marked. Calculator: fshdcalc. */
registerPage({
id: "facioscapulohumeral-dystrophy",
title: "Facioscapulohumeral muscular dystrophy (FSHD)",
subtitle: "One of the commonest adult muscular dystrophies (about 1 in 8,000–20,000, recalled). Usually autosomal dominant with variable onset, often in the teens to 20s. Genetics (via search summary): FSHD1 (about 95%): D4Z4 repeat contraction to 1–10 units on chromosome 4q35; FSHD2: SMCHD1 variants in about 80%, digenic; Both need a permissive 4qA haplotype and cause toxic DUX4 expression; they cannot be told apart clinically; Features (via search summary; details recalled): characteristic, often asymmetric weakness of the face (cannot whistle or close eyes tightly, transverse smile), shoulder girdle (scapular winging, high-riding scapulae, \"Popeye\" arms), abdominal (Beevor sign) and foot dorsiflexors (foot drop). Non-muscle (recalled): retinal vasculopathy (Coats-like, mainly in large contractions/early onset) and high-frequency hearing loss; cardiac and respiratory involvement are uncommon but occur. Management (via search summary; AAN/AANEM guideline): Physiotherapy-guided aerobic exercise; Ankle-foot orthoses for foot drop; Scapular fixation in selected patients; Eye lubrication or taping for incomplete closure; Recalled: audiometry and retinal screening (especially early onset); PFTs if severe; pain management; no disease-modifying therapy yet; genetic counselling;",
age: "Teens to adults", specs: ["neuro","rehab"],
keywords: ["facioscapulohumeral muscular dystrophy","FSHD scapular winging","asymmetric facial and shoulder weakness","D4Z4 contraction 4q35","DUX4","SMCHD1 FSHD2","cannot whistle or close eyes","Beevor sign","foot drop dystrophy","retinal vasculopathy Coats FSHD","high-frequency hearing loss","scapular fixation surgery"],
related: ["winged-scapula","duchenne-muscular-dystrophy","myotonic-dystrophy","neuromuscular-child","myositis-adult","limb-girdle-muscular-dystrophy","coats-disease","hearing-loss","genetic-counselling","charcot-marie-tooth"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult with asymmetric facial weakness (can't whistle, eyes don't close tightly), scapular winging and later foot drop has FSHD until proven otherwise — confirm with D4Z4 genetic testing, screen hearing and retina (especially early onset), and manage with physiotherapy-guided exercise, ankle-foot orthoses, eye protection and selective scapular fixation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Face</h4><p>Can't whistle.</p></div>
<div><h4>Shoulder</h4><p>Winging.</p></div>
<div><h4>Pattern</h4><p>Asymmetric.</p></div>
<div><h4>Gene</h4><p>D4Z4/DUX4.</p></div>
<div><h4>Screen</h4><p>Hearing, retina.</p></div>
<div><h4>Rx</h4><p>Exercise, AFO.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, D4Z4 genetic testing requires referral abroad; diagnosis can be supported clinically and by CK/EMG at JDWNRH; physiotherapy and orthoses are available locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Slowly progressive; ~20% eventually need a wheelchair (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Epigenetic derepression of DUX4 → toxic muscle protein expression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of scapular fixation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Facial, scapular, humeral, abdominal, ankle weakness; pain; fatigue.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>LGMD, myositis, Pompe, myasthenia, mitochondrial myopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK (normal–moderate), genetic testing, EMG, muscle MRI, audiometry, retinal exam, PFT.</li></ul>
` },

{ id: "staging", title: "FSHD tool", html: `
<p>Enter findings: the tool estimates likelihood and screening.</p>
<div class="calc" data-calc="fshdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, multidisciplinary.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; no disease-modifying drug.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infantile-onset: hearing, retina, epilepsy/learning issues.</li><li>Pregnancy: generally well tolerated.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unilateral winging + facial weakness", "FSHD testing"],["Child with early severe FSHD", "Audiometry + retinal screen"],["Foot drop falls", "AFO"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, pain, hearing loss, exudative retinopathy, respiratory insufficiency (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual neuromuscular review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Facial + scapular weakness", [F.s("CK, genetic D4Z4 test"), F.a, F.d("Confirmed?"), F.b([["Yes", F.e("PT, AFO, hearing/retina screen")], ["No", F.e("FSHD2 testing or other myopathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing facial weakness", "Misdiagnosis", "Ask to whistle/bury eyelashes"],["Labelling as nerve palsy", "Delay", "Check bilateral pattern"],["No hearing screen in children", "Speech delay", "Audiometry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Scapular winging + facial weakness.")}
${qa("Intern/MO", "Gene region?", "D4Z4 on 4q35.")}
${qa("Specialist", "Toxic protein?", "DUX4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews FSHD (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1443/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">FSHD genetics review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11147721/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">FSHD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5898965/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, management", "<span class='warn'>Search summary</span>", "GeneReviews/AAN"],["Signs, non-muscle features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fshdcalc"]], "qc")}
` }
]
});
