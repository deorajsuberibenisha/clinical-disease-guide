/* Calcaneal apophysitis (Sever disease) — NEW (batch N-342, 22 Dec 2026). Related: foot-pain-approach, osgood-schlatter, plantar-fasciitis, achilles-tendinopathy, stress-fractures, hip-child, limping-child, bonejoint-child, posterior-tibial-tendon-dysfunction, leg-pain-child. Sources (search summaries): StatPearls Sever disease (NBK441928 — 8–15 years open apophysis; traction at Achilles insertion; clinical diagnosis; imaging if atypical/persistent 4–8 weeks to exclude infection, neoplasm, fracture; self-limited; activity modification, relative rest, footwear); Am Fam Physician/PubMed 25185924 (rest, NSAIDs, stretching, orthotics); PubMed 28722957; systematic review PMC8445662 (limited data); Cochrane apophyseal injuries. Squeeze test, heel cups, red flags recalled, marked. Calculator: severcalc. */
registerPage({
id: "calcaneal-apophysitis",
title: "Calcaneal apophysitis (Sever disease)",
subtitle: "A self-limiting traction apophysitis at the Achilles insertion in active children aged about 8–14 during growth spurts (via search summary). Via search summary: Clinical diagnosis; no imaging needed unless atypical or persisting beyond 4–8 weeks; Treatment: relative rest guided by pain, footwear, stretching, orthoses, NSAIDs; Evidence is limited; Recalled: Positive calcaneal squeeze test; often bilateral; Heel cups or raises; calf stretching; Red flags (night pain, fever, swelling, unilateral constant pain): exclude osteomyelitis, tumour or stress fracture;",
age: "Children 8–14 years (active, growth spurt)", specs: ["paeds","ortho"],
keywords: ["Sever disease","calcaneal apophysitis","heel pain child","growth plate heel","squeeze test heel","active child football heel","heel cups","calf stretching child","relative rest","traction apophysitis","osteomyelitis heel red flag","growth spurt pain"],
related: ["foot-pain-approach","osgood-schlatter","plantar-fasciitis","achilles-tendinopathy","stress-fractures","hip-child","limping-child","bonejoint-child","posterior-tibial-tendon-dysfunction","leg-pain-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Activity-related heel pain at the back or sides of the heel in a sporty 8–14-year-old, with pain when the heel is squeezed side to side, is Sever disease: reassure (it settles as the growth plate closes), reduce running and jumping according to pain, add heel cups or raises, calf stretches and supportive shoes, and image only with red flags such as night pain, fever, swelling or no improvement after 4–8 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>8–14, sporty.</p></div>
<div><h4>Test</h4><p>Heel squeeze.</p></div>
<div><h4>Imaging</h4><p>Not needed.</p></div>
<div><h4>Treat</h4><p>Relative rest.</p></div>
<div><h4>Aids</h4><p>Heel cups.</p></div>
<div><h4>Red flag</h4><p>Night pain, fever.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children playing football barefoot or in thin shoes on hard ground commonly develop Sever disease — cushioned footwear helps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest cause of heel pain in children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive traction by Achilles on the calcaneal apophysis during rapid growth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best conservative option.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Posterior heel pain with activity, limp after sport, bilateral in ~60%.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stress fracture, osteomyelitis, tumour, Achilles tendinopathy, juvenile arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None if typical; X-ray/MRI if red flags.</li></ul>
` },

{ id: "staging", title: "Sever tool", html: `
<p>Enter details: the tool checks for red flags.</p>
<div class="calc" data-calc="severcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activity modification; footwear; stretching.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")} after activity.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elite young athletes: plan load around growth.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Night pain, fever", "Exclude osteomyelitis"],["Swollen, unilateral constant", "X-ray/MRI"],["Pain > 3 months", "Review diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>None long-term.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Heel pain in active child", [F.s("Squeeze test; red flags?"), F.a, F.d("Red flags?"), F.b([["No", F.e("Sever — relative rest, heel cups")], ["Yes", F.e("Imaging, bloods")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine X-ray", "Unneeded", "Clinical diagnosis"],["Total sports ban", "Inactivity", "Pain-guided"],["Missing infection", "Harm", "Ask red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Age?", "8–14.")}
${qa("Intern/MO", "Test?", "Calcaneal squeeze.")}
${qa("Specialist", "Imaging when?", "Atypical or > 4–8 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls Sever disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK441928/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Diagnosing and treating Sever's disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25185924/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Calcaneal apophysitis treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8445662/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "StatPearls"],["Squeeze test, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "severcalc"]], "qc")}
` }
]
});
