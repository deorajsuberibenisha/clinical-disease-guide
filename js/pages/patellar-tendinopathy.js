/* Patellar tendinopathy (jumper's knee) — NEW (batch N-342, 22 Dec 2026). Related: knee-pain-adult, patellofemoral-pain, osgood-schlatter, knee-extensor-mechanism-injuries, iliotibial-band-syndrome, achilles-tendinopathy, calcific-tendinopathy, hand-elbow-tendinopathy, relative-energy-deficiency-sport, stress-fractures. Sources (search summaries): J Athl Train 2021 review (PMC9528703 — load management + progressive tendon loading most effective); Keele CAT 2024 (progressive vs eccentric, 76 participants); 2013 systematic review (PubMed 23494258 — conflicting eccentric evidence); 2021 network meta-analysis (PMC8634001 — eccentric first-line; GTN/HA adjuncts); MDPI 2022 (isometric/isotonic short-term benefit; HSR tendon changes); Malliaras JOSPT 2015 (PubMed 26390269 — slow, frustrating rehab). Clinical pattern, VISA-P, steroid caution, imaging, differentials recalled, marked. Calculator: pattendcalc. */
registerPage({
id: "patellar-tendinopathy",
title: "Patellar tendinopathy (jumper's knee)",
subtitle: "Load-related pain at the inferior pole of the patella in jumping athletes (volleyball, basketball) (via search summary). Via search summary: Load management plus progressive tendon loading is most effective; Progressive loading beat eccentric loading in one trial; Isometrics and heavy slow resistance help; Rehab is slow; Injections only as adjuncts (GTN patch, hyaluronic acid) after several months of loading; Recalled: Pain on loading (jumping, squatting, stairs) that warms up then worsens later; Score with VISA-P; Avoid steroid injection (rupture risk); Ultrasound shows a thickened hypoechoic tendon; Differentials: Sinding-Larsen-Johansson (adolescents), patellofemoral pain, fat pad impingement;",
age: "Adolescents and young adults; jumping sports", specs: ["ortho","rehab"],
keywords: ["patellar tendinopathy","jumper's knee","inferior pole patella pain","progressive tendon loading","isometric exercise tendon","heavy slow resistance","eccentric decline squat","VISA-P","volleyball basketball knee","avoid steroid injection tendon","load management","Sinding-Larsen-Johansson"],
related: ["knee-pain-adult","patellofemoral-pain","osgood-schlatter","knee-extensor-mechanism-injuries","iliotibial-band-syndrome","achilles-tendinopathy","calcific-tendinopathy","hand-elbow-tendinopathy","relative-energy-deficiency-sport","stress-fractures"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain just below the kneecap at the tendon's top when jumping, squatting or climbing stairs — in a volleyball or basketball player — is patellar tendinopathy: reduce aggravating loads but keep moving, start isometric holds for pain, then progress to heavy slow resistance and sport-specific loading over 12 weeks or more, avoid steroid injections, and track progress with VISA-P.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Below patella.</p></div>
<div><h4>Who</h4><p>Jumpers.</p></div>
<div><h4>Start</h4><p>Isometrics.</p></div>
<div><h4>Build</h4><p>Heavy slow loading.</p></div>
<div><h4>Avoid</h4><p>Steroid injection.</p></div>
<div><h4>Time</h4><p>≥ 12 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, archery is not a jumping sport, but basketball, football and traditional dance cause jumper's knee — physiotherapy-led loading is effective without equipment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 45% of elite volleyball players (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failed healing response — collagen disorganisation, neovascularisation; not inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Eccentric vs progressive loading.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Localised inferior pole tenderness; pain with single-leg decline squat.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PFPS, fat pad, Sinding-Larsen-Johansson, Osgood-Schlatter, meniscus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ultrasound if uncertain.</li></ul>
` },

{ id: "staging", title: "Patellar tendinopathy tool", html: `
<p>Enter details: the tool suggests a loading stage.</p>
<div class="calc" data-calc="pattendcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Staged loading program.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}); NSAIDs short term only; GTN patch adjunct; no steroid injection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: consider Sinding-Larsen-Johansson.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["In-season athlete", "Isometrics, reduce jumping volume"],["No better after 6 months", "Sports physician; adjuncts"],["Sudden pop, can't extend", "Tendon rupture — urgent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronicity, rupture (rare, esp. after steroid).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>VISA-P every 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Inferior pole knee pain", [F.s("Load-related, localised?"), F.a, F.d("Pain ≥ 5/10 on loading?"), F.b([["Yes", F.e("Isometrics; reduce load")], ["No", F.e("Heavy slow resistance → sport")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Complete rest", "Tendon weakens", "Load"],["Steroid injection", "Rupture risk", "Avoid"],["Rushing return", "Relapse", "Staged"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Other name?", "Jumper's knee.")}
${qa("Intern/MO", "Main treatment?", "Progressive tendon loading.")}
${qa("Specialist", "Outcome score?", "VISA-P.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Patellar tendinopathy review 2021 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9528703/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Network meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8634001/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">JOSPT clinical diagnosis and load management (via search summary). <a href="https://www.pubmed.gov/26390269/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Loading evidence", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, steroid caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pattendcalc"]], "qc")}
` }
]
});
