/* Köhler disease (navicular osteochondrosis) — NEW (batch N-344, 22 Dec 2026). Related: limping-child, leg-pain-child, bonejoint-child, accessory-navicular-syndrome, calcaneal-apophysitis, foot-pain-approach, jia-child, osgood-schlatter, sinding-larsen-johansson, hip-child. Sources (search summaries): StatPearls Kohler disease (NBK507831 — 4–7 years; 5× males; abnormal strain; excellent prognosis, no long-term disability); Merck/MSD Manual (3–5 years boys; self-limiting; rarely > 2 years; below-knee walking cast moulded under arch for a few weeks); Patient.info (walking cast 4–6 weeks, second cast 6 weeks if persisting; exclude coalition/accessory navicular). X-ray findings, signs, infection/JIA exclusion recalled, marked. Calculator: kohlercalc. */
registerPage({
id: "kohler-disease",
title: "Köhler disease (navicular osteochondrosis)",
subtitle: "Avascular osteochondrosis of the tarsal navicular in young children, typically boys aged 3–7, causing a limp and medial midfoot pain (via search summary). Via search summary: Self-limiting, rarely lasting more than 2 years, with an excellent prognosis; Treatment: rest, analgesia, reduced weight-bearing; a below-knee walking cast for 4–6 weeks may relieve symptoms faster; If pain persists, exclude tarsal coalition or accessory navicular; Recalled: X-ray: sclerotic, flattened navicular (compare with the other side; irregular ossification can be normal); Tender, swollen medial midfoot; walks on the outer foot; Exclude infection and JIA;",
age: "Children 3–7 years (boys 4–5× girls)", specs: ["paeds","ortho"],
keywords: ["Kohler disease","navicular osteochondrosis","limp young child foot","medial midfoot pain child","avascular necrosis navicular","walking cast child","sclerotic navicular X-ray","self limiting foot pain","osteochondrosis child","boy limp foot","tarsal navicular","reduced weight bearing child"],
related: ["limping-child","leg-pain-child","bonejoint-child","accessory-navicular-syndrome","calcaneal-apophysitis","foot-pain-approach","jia-child","osgood-schlatter","sinding-larsen-johansson","hip-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young child (usually a boy aged 3–7) who limps and has a tender, sometimes swollen inner midfoot, with a flattened, dense navicular on X-ray, has Köhler disease: reassure that it heals fully, give analgesia and reduce weight-bearing, offer a below-knee walking cast for 4–6 weeks for marked pain, and look for infection, juvenile arthritis, coalition or an accessory navicular if it does not follow this course.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Boys 3–7.</p></div>
<div><h4>Sign</h4><p>Limp, medial foot.</p></div>
<div><h4>X-ray</h4><p>Dense flat navicular.</p></div>
<div><h4>Treat</h4><p>Rest, analgesia.</p></div>
<div><h4>Cast</h4><p>4–6 weeks.</p></div>
<div><h4>Outlook</h4><p>Excellent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, compare both feet on X-ray before diagnosing — irregular navicular ossification can be normal in young children ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; bilateral in ~25% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Late-ossifying navicular compressed during loading → ischaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age range; cast vs none.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Limp, medial midfoot tenderness/swelling, weight on lateral foot.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Osteomyelitis, fracture, JIA, accessory navicular, tarsal coalition.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bilateral foot X-ray; CRP/ESR if febrile.</li></ul>
` },

{ id: "staging", title: "Köhler tool", html: `
<p>Enter details: the tool checks red flags.</p>
<div class="calc" data-calc="kohlercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative; cast for symptom relief.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")} weight-based.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls (rarer): occurs younger.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, raised CRP", "Osteomyelitis pathway"],["Multiple joints, stiffness", "JIA"],["Pain > 2 years", "Reconsider diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rarely persistent symptoms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6 weeks; X-ray reossification over months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Limp, medial midfoot pain (3–7 y)", [F.s("Bilateral X-ray; fever?"), F.a, F.d("Red flags?"), F.b([["No", F.e("Köhler — rest/cast, reassure")], ["Yes", F.e("Bloods, infection workup")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single-side X-ray", "Overcall", "Compare"],["Missing infection", "Harm", "Fever, CRP"],["Over-treatment", "Unneeded surgery", "Self-limiting"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bone?", "Navicular.")}
${qa("Intern/MO", "Age/sex?", "Boys 3–7.")}
${qa("Specialist", "Cast?", "Below-knee walking cast 4–6 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls Kohler disease (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK507831" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MSD Manual Köhler (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/bone-disorders-in-children/k%C3%B6hler-bone-disease" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Patient.info Köhler (via search summary). <a href="https://patient.info/doctor/kohlers-bone-disease" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Age, cast, course", "<span class='warn'>Search summary</span>", "StatPearls/MSD"],["X-ray, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kohlercalc"]], "qc")}
` }
]
});
