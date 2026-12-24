/* Pilomatrixoma (pilomatricoma) — NEW (batch N-345, 22 Dec 2026). Related: lumps-lipoma-cyst, neck-cysts-child, dermatofibroma, steatocystoma-multiplex, myotonic-dystrophy, skin-cancer, infantile-haemangioma, neck-lump-adult, melanocytic-naevi, keloid-scars. Sources (search summaries): Pilomatrixoma comprehensive review (Am J Dermatopathol 2018; PubMed 30119102 — excision curative); paediatric head and neck review (137 patients — one of the commonest superficial head/neck masses in children; recurrence rare after complete excision); Dermatol Pract Concept 2024 (55 children; often misdiagnosed); Hopkins/UH Rainbow/Mass General (under 10; girls 2×; face and neck); PMC7644346; EyeWiki; one paediatric malignant case. Tent sign, US, syndromic associations recalled, marked. Calculator: pilocalc. */
registerPage({
id: "pilomatrixoma",
title: "Pilomatrixoma (pilomatricoma)",
subtitle: "A benign, hard, calcified hair-matrix tumour, mainly on the face, neck and arms of children under 10 (girls about twice boys) (via search summary). Via search summary: One of the commonest superficial head and neck masses in children, and often misdiagnosed; Complete excision is curative; recurrence is rare; Malignancy is exceptionally rare; Recalled: Rock-hard, irregular nodule with bluish tinge; \"Tent sign\" (skin stretched shows angulated facets); Ultrasound shows calcified echogenic foci; Multiple lesions: think myotonic dystrophy, Gardner syndrome, Turner syndrome;",
age: "Children (under 10) and young adults; second peak in older adults", specs: ["derm","paeds","surg"],
keywords: ["pilomatrixoma","pilomatricoma","calcifying epithelioma of Malherbe","hard skin lump child","face neck nodule child","tent sign","bluish hard nodule","calcified nodule ultrasound","excision curative","myotonic dystrophy multiple pilomatrixomas","hair matrix tumour","superficial head neck mass child"],
related: ["lumps-lipoma-cyst","neck-cysts-child","dermatofibroma","steatocystoma-multiplex","myotonic-dystrophy","skin-cancer","infantile-haemangioma","neck-lump-adult","melanocytic-naevi","keloid-scars"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A rock-hard, slowly growing lump under the skin of a child's face, neck or arm — sometimes bluish and showing angular edges when the skin is stretched (tent sign) — is likely a pilomatrixoma: confirm clinically or with ultrasound (calcification), refer for complete surgical excision (curative), and think of myotonic dystrophy or other syndromes if there are several.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lump</h4><p>Rock hard.</p></div>
<div><h4>Where</h4><p>Face, neck, arms.</p></div>
<div><h4>Who</h4><p>Child under 10.</p></div>
<div><h4>Sign</h4><p>Tent sign.</p></div>
<div><h4>Treat</h4><p>Excision.</p></div>
<div><h4>Multiple</h4><p>Myotonic dystrophy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a hard cheek lump in a child is often mistaken for a lymph node or cyst; ultrasound at the district hospital can show calcification before referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often misdiagnosed preoperatively (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CTNNB1 (beta-catenin) mutation; shadow cells, calcification.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age peaks.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Firm, mobile, irregular, 0.5–3 cm, skin-coloured to blue.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Epidermoid/dermoid cyst, lymph node, haemangioma, foreign body granuloma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound; histology after excision.</li></ul>
` },

{ id: "staging", title: "Pilomatrixoma tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="pilocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complete excision.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Local anaesthetic for excision; none otherwise.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple: check myotonic dystrophy (family history), Gardner syndrome.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapid growth, adult", "Exclude pilomatrix carcinoma"],["Inflamed/ruptured", "Excise when settled"],["Periorbital", "Oculoplastic excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Inflammation, ulceration; recurrence if incomplete.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op histology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hard skin nodule child", [F.s("Tent sign; ultrasound"), F.a, F.d("Calcified nodule?"), F.b([["Yes", F.e("Excise")], ["No", F.e("Other differential")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled lymph node", "Delay", "Examine hardness"],["Incomplete excision", "Recurrence", "Complete"],["Ignoring multiples", "Missed syndrome", "Ask family"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical texture?", "Rock hard.")}
${qa("Intern/MO", "Treatment?", "Excision.")}
${qa("Specialist", "Multiple lesions?", "Myotonic dystrophy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pilomatrixoma comprehensive review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30119102/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Paediatric pilomatrixoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7644346/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">BSPD pilomatricoma leaflet (via search summary). <a href="https://www.skinhealthinfo.org.uk/wp-content/uploads/2021/11/BSPD-Pilomatricoma-Nov-2021-Lay-reviewed-Oct-2021.pdf" target="_blank" rel="noopener">BSPD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Epidemiology, excision", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, syndromes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pilocalc"]], "qc")}
` }
]
});
