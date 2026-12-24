/* Rare abdominal wall hernias (obturator, Spigelian, lumbar) — NEW (batch N-304, 22 Dec 2026). Related: hernia-adult, ventral-hernia-adult, inguinal-hernia-adult, bowel-obstruction-adult, abdominal-wall-pain, frailty, acute-abdomen-adult, mesenteric-ischaemia, perioperative-care, hiatus-hernia. Sources (search summaries): Obturator hernia — a condition seldom thought of (PubMed 21858452); Hernia 2014 10-year cohort (PubMed 24126886 — elderly thin women; CT reduced bowel resection but not mortality); IJSCR 2013 case reports (CT pelvis/thigh most useful); review mortality 13–47%, Danish registry 14% 30-day; Howship–Romberg 15–56%. Spigelian and lumbar hernia content recalled (EHS guidance, surgical texts), marked. Calculator: rherncalc. */
registerPage({
id: "rare-abdominal-hernias",
title: "Rare abdominal wall hernias (obturator, Spigelian, lumbar)",
subtitle: "Uncommon hernias that are easily missed and often present with strangulation. Obturator hernia (via search summary): Classically an elderly, thin, multiparous woman with small bowel obstruction; Howship–Romberg sign (medial thigh and knee pain on hip extension, abduction or internal rotation) in only 15–56%; CT of the pelvis and upper thigh is the key test; Highest mortality of abdominal wall hernias, about 13–47% (14% 30-day after emergency repair in a Danish registry); Delayed diagnosis is common; Recalled: Spigelian hernia: through the Spigelian aponeurosis lateral to the rectus at the arcuate line level; small neck, so incarceration risk is high; often interparietal, hidden under the external oblique. Ultrasound or CT; laparoscopic mesh repair; Lumbar hernias: superior (Grynfeltt) or inferior (Petit) triangle; congenital, after flank surgery, or traumatic. CT; mesh repair; All need surgical repair; urgent surgery for obstruction (laparoscopic or open, with bowel resection if non-viable). Have a low threshold for CT in unexplained bowel obstruction in elderly women with no previous surgery.",
age: "Adults (obturator: elderly women)", specs: ["surg"],
keywords: ["obturator hernia","Howship-Romberg sign","elderly thin woman bowel obstruction","Spigelian hernia","lumbar hernia Grynfeltt Petit","interparietal hernia","CT pelvis upper thigh hernia","Richter hernia strangulation","laparoscopic TAPP hernia repair","small bowel obstruction no previous surgery","hernia mortality elderly","incisional flank hernia"],
related: ["hernia-adult","ventral-hernia-adult","inguinal-hernia-adult","bowel-obstruction-adult","abdominal-wall-pain","frailty","acute-abdomen-adult","mesenteric-ischaemia","perioperative-care","hiatus-hernia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An elderly thin woman with small bowel obstruction and no previous surgery may have an obturator hernia (medial thigh pain on hip movement is present in only half) — get a CT of the pelvis and upper thighs early, because delay drives its very high mortality; Spigelian (lateral to the rectus, often hidden) and lumbar (flank) hernias also need imaging and repair because of strangulation risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Obturator</h4><p>Elderly thin women.</p></div>
<div><h4>Sign</h4><p>Howship–Romberg.</p></div>
<div><h4>Test</h4><p>CT pelvis/thigh.</p></div>
<div><h4>Mortality</h4><p>13–47%.</p></div>
<div><h4>Spigelian</h4><p>Lateral rectus.</p></div>
<div><h4>Lumbar</h4><p>Flank triangles.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, elderly women with bowel obstruction and no surgical scars should have CT early at JDWNRH or regional hospitals — obturator hernia is easily missed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare hernias, high morbidity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Weakness at the obturator canal, Spigelian aponeurosis or lumbar triangles; loss of protective fat.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Laparoscopic vs open emergency repair.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Obstruction, intermittent lump, thigh pain, flank bulge.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adhesional obstruction, femoral hernia, hip disease, lipoma, rectus sheath haematoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT abdomen/pelvis incl. upper thighs; ultrasound for Spigelian.</li></ul>
` },

{ id: "staging", title: "Rare hernia tool", html: `
<p>Tick findings: the tool suggests diagnosis and urgency.</p>
<div class="calc" data-calc="rherncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical repair; urgent if obstructed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("morphine")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail elderly: high mortality — early decision.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["85-year-old woman, SBO, no scars", "CT including upper thigh"],["Lateral abdominal pain, no lump", "US/CT for Spigelian"],["Flank bulge after nephrectomy", "Incisional lumbar hernia — CT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Strangulation, perforation, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-repair review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("SBO in elderly woman, no surgery", [F.s("CT abdomen/pelvis/thigh"), F.a, F.d("Obturator hernia?"), F.b([["Yes", F.e("Urgent repair")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing thigh pain to hip arthritis", "Delay", "Consider hernia"],["CT not covering thighs", "Missed", "Include upper thigh"],["Missing interparietal Spigelian", "Strangulation", "Imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Obturator hernia sign?", "Howship–Romberg.")}
${qa("Intern/MO", "Typical patient?", "Elderly thin multiparous woman.")}
${qa("Specialist", "Lumbar hernia triangles?", "Grynfeltt (superior), Petit (inferior).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Obturator hernia review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21858452/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Obturator hernia 10-year cohort (Hernia 2014) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24126886/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Obturator hernia case series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3785927/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Obturator hernia", "<span class='warn'>Search summary</span>", "Reviews"],["Spigelian, lumbar", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rherncalc"]], "qc")}
` }
]
});
