/* Osgood-Schlatter disease — NEW (batch N-146, 22 Dec 2026). Related: knee-pain-adult, leg-pain-child, patellofemoral-pain, limping-child, hip-child, stress-fractures, jia-child, bone-tumours. Sources (search summaries): StatPearls Osgood-Schlatter (NBK441995): pain dictates treatment; ice, NSAIDs, activity modification, relative rest, stretching; no evidence for injection or surgery. Reviews (PubMed 17224661; PMC7137138): girls ~8–12, boys ~12–15; ~90% respond to non-operative care; self-limiting with growth-plate closure; systematic review — 2 RCTs, poor–moderate quality. Rathleff et al. cohort (activity modification + strengthening improved outcomes). Physio-Pedia: pain may persist up to 2 years. Ossicle surgery in skeletally mature patients recalled, marked. Calculator: osgplan. */
registerPage({
id: "osgood-schlatter",
title: "Osgood-Schlatter disease",
subtitle: "A painful, often bony lump below the kneecap in active children during the growth spurt, from traction on the growth plate of the shin bone where the patellar tendon attaches. It settles when growth stops. Treat with activity modification, ice, simple pain relief and strengthening; injections and surgery are not recommended.",
age: "Children 8–15 years", specs: ["ortho","paeds","rehab"],
keywords: ["Osgood-Schlatter","Osgood Schlatter","tibial tuberosity apophysitis","knee pain teenager","traction apophysitis","lump below kneecap"],
related:["knee-pain-adult","leg-pain-child","patellofemoral-pain","limping-child","hip-child","stress-fractures","jia-child","bone-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Self-limiting: recovery is expected when the tibial growth plate closes.${r(1,2)} About 90% do well with activity modification, ice and exercises;${r(2)} there is no evidence for injections or surgery during growth.${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Active, growth spurt.</p></div>
<div><h4>Where</h4><p>Tibial tuberosity.</p></div>
<div><h4>Bilateral</h4><p>In up to a third.</p></div>
<div><h4>Load</h4><p>Modify, not stop.</p></div>
<div><h4>Strength</h4><p>Hip and knee.</p></div>
<div><h4>No</h4><p>Injection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Common in school football, basketball and archery-related running and jumping; physiotherapy is available at district and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Traction apophysitis of the tibial tuberosity from repetitive quadriceps pull during rapid growth.${r(1)} Bilateral in about 20–30% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Bone grows faster than the muscle–tendon unit lengthens; repeated jumping, running and kneeling stress the immature apophysis, causing micro-avulsion and new bone formation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration varies: many settle in months, but pain can persist up to 2 years;${r(4)} activity modification eases pain but may not prevent recurrence without strengthening.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Activity-related pain below the kneecap (jumping, running, stairs, kneeling).</li><li>Tender, sometimes prominent tibial tuberosity; normal knee joint, no effusion.</li><li>Girls about 8–12, boys about 12–15 years.${r(2)}</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Pain at lower pole of patella", "Sinding-Larsen-Johansson"],["Pain around/behind patella", "Patellofemoral pain"],["Night pain, swelling, systemic symptoms", "Bone tumour, infection"],["Sudden pain after jump, can't extend knee", "Tibial tubercle avulsion fracture"],["Hip/thigh pain, limp, obese", "SUFE (referred knee pain)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis.</li><li>X-ray only if atypical: unilateral with night pain, swelling, systemic features, trauma, or no improvement ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Management plan tool", html: `
<p>Enter pain and activity details: the tool gives a load and rehab plan.</p>
<div class="calc" data-calc="osgplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain: benign, self-limiting, not damaging the knee.</li><li>Activity modification — keep pain ≤ 2–3/10 during and after sport ${LB.exp()}; avoid kneeling.</li><li>Ice after activity; paracetamol or ibuprofen for flares.${r(1)}</li><li>Quadriceps and hamstring stretching; hip and knee strengthening.${r(3)}</li><li>Knee pad for kneeling; patellar strap may help some.</li><li>Surgery (ossicle excision) only for persistent pain after skeletal maturity ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ibuprofen")} or ${dr("paracetamol")} short-term. No steroid injection.${r(1)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elite young athletes: structured load management with coach.</li><li>Persistent pain after growth stops: X-ray for ossicle.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["13-year-old footballer, bilateral tender tuberosities", "Reassure, load management, exercises"],["11-year-old, unilateral pain at night, swelling", "X-ray — exclude tumour/infection"],["Sudden pain after jump, cannot straight-leg raise", "Tibial tubercle avulsion — X-ray, orthopaedics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent prominent lump, ossicle with pain in adulthood, rarely tibial tubercle avulsion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review in 6–8 weeks; most settle within 12–24 months; refer if atypical or not improving ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain below kneecap, active child", [F.s("Examine knee, hip"), F.a, F.d("Atypical (night pain, trauma, swelling)?"), F.b([["Yes", F.e("X-ray, refer")], ["No", F.e("Educate, modify load, ice, stretch, strengthen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Complete ban on sport", "Deconditioning, low mood", "Pain-guided activity"],["Steroid injection", "No benefit, tendon harm", "Avoid"],["Not examining hip", "Missed SUFE", "Check hip rotation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is the pain?", "Tibial tuberosity.")}
${qa("Intern/MO", "Mainstay of treatment?", "Activity modification, ice, stretching and strengthening.")}
${qa("Specialist", "When is surgery considered?", "Persistent pain from an ossicle after skeletal maturity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Osgood-Schlatter disease. StatPearls (NBK441995) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK441995/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Osgood-Schlatter syndrome review (PubMed 17224661) and systematic review (PMC7137138) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7137138" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Rathleff MS et al. Activity modification and knee strengthening for Osgood-Schlatter disease: prospective cohort. Orthop J Sports Med 2020 (via search summary). <a href="https://vbn.aau.dk/ws/files/330945567/2325967120911106.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-4">Physiopedia. Osgood-Schlatter disease (via search summary). <a href="https://www.physio-pedia.com/Osgood-Schlatter%27s_Disease" target="_blank" rel="noopener">link</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["StatPearls/reviews", "<span class='warn'>Search summary</span>", "Management"],["Bilateral %, surgery", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "osgplan"]], "qc")}
` }
]
});
