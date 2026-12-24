/* Iselin disease (fifth metatarsal apophysitis) — NEW (batch N-346, 22 Dec 2026). Related: calcaneal-apophysitis, osgood-schlatter, sinding-larsen-johansson, kohler-disease, accessory-navicular-syndrome, foot-fractures, peroneal-tendon-disorders, stress-fractures, leg-pain-child, little-league-elbow. Sources (search summaries): LITFL Iselin disease (traction apophysitis 5th MT tuberosity; differentials avulsion, Jones, stress fracture, os vesalianum); AAFP 1999 proximal fifth metatarsal fractures (fractures perpendicular; apophysis parallel; Torg classification); Radiopaedia (enlarged/fragmented apophysis); PMC4025211 (self-limiting; conservative; non-union if inadequately managed — excision/fixation); Orthobullets; Forrester 2017 systematic review (under-recognised); Sylvester & Hennrikus 2015. Ages, signs, regimen recalled, marked. Calculator: iselincalc. */
registerPage({
id: "iselin-disease",
title: "Iselin disease (fifth metatarsal apophysitis)",
subtitle: "A traction apophysitis of the fifth metatarsal tuberosity (peroneus brevis insertion) in active children, typically 8–14 (via search summary). Via search summary: Self-limiting and resolves with growth; The normal apophysis lies parallel to the shaft; avulsion fractures run transverse; Inadequate management can cause non-union (rarely needing excision or fixation); Probably under-recognised; Recalled: Lateral foot pain with running, jumping and cutting; tender prominent tuberosity; Pain on resisted eversion; Treatment: activity modification, ice, NSAIDs, boot for 2–4 weeks if severe, peroneal stretching and strengthening; Differentials: os vesalianum, Jones fracture;",
age: "Children 8–14 (girls ~10, boys ~12)", specs: ["paeds","ortho"],
keywords: ["Iselin disease","fifth metatarsal apophysitis","lateral foot pain child","peroneus brevis traction","apophysis orientation X-ray","avulsion fracture fifth metatarsal","Jones fracture differential","os vesalianum","walking boot child","growth plate foot","active child foot pain","self-limiting apophysitis"],
related: ["calcaneal-apophysitis","osgood-schlatter","sinding-larsen-johansson","kohler-disease","accessory-navicular-syndrome","foot-fractures","peroneal-tendon-disorders","stress-fractures","leg-pain-child","little-league-elbow"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain and tenderness over the bony bump on the outside of the midfoot in an active 8–14-year-old, worse with running, jumping and side-stepping, is Iselin disease: X-ray to distinguish it from a fracture (the apophysis runs along the bone, fractures run across), modify activity, give ice and analgesia, use a walking boot for 2–4 weeks if severe, then peroneal strengthening — it resolves with growth.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>5th MT base.</p></div>
<div><h4>Who</h4><p>8–14 sporty.</p></div>
<div><h4>X-ray</h4><p>Parallel line.</p></div>
<div><h4>Fracture</h4><p>Transverse line.</p></div>
<div><h4>Treat</h4><p>Activity modify.</p></div>
<div><h4>Severe</h4><p>Boot 2–4 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children playing football or basketball in flat shoes may develop this — reassure and use a boot only if needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably under-recognised (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive peroneus brevis traction on the apophysis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for immobilisation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lateral midfoot pain, prominence, limp, pain on eversion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Avulsion fracture, Jones fracture, os vesalianum, peroneal tendinopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Foot X-ray (oblique).</li></ul>
` },

{ id: "staging", title: "Iselin tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="iselincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents near maturity: non-union possible if neglected.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Transverse lucent line", "Fracture — Torg-based care"],["Acute inversion injury", "Avulsion fracture"],["Persisting after maturity", "Non-union — orthopaedics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Non-union (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lateral midfoot pain child", [F.s("X-ray orientation"), F.a, F.d("Transverse line?"), F.b([["No", F.e("Iselin — activity modify")], ["Yes", F.e("Fracture care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling apophysis a fracture", "Over-treatment", "Check orientation"],["Missing Jones fracture", "Non-union", "Location matters"],["No rest", "Persistence", "Modify activity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tendon?", "Peroneus brevis.")}
${qa("Intern/MO", "Apophysis orientation?", "Parallel to shaft.")}
${qa("Specialist", "Complication?", "Non-union.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Iselin disease case/review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4025211/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AAFP proximal fifth metatarsal fractures (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/1999/0501/p2576.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">LITFL Iselin disease (via search summary). <a href="https://litfl.com/iselin-disease/" target="_blank" rel="noopener">LITFL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["X-ray, course", "<span class='warn'>Search summary</span>", "References"],["Ages, regimen", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "iselincalc"]], "qc")}
` }
]
});
