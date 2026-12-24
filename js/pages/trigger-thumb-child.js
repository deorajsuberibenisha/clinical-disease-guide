/* Trigger thumb in children — NEW (batch N-355, 22 Dec 2026). Related: hand-elbow-tendinopathy, hand-pain-approach, cerebral-palsy, dupuytren-contracture, neonatal-brachial-plexus-palsy, limping-child, clubfoot-child, devdelay-child, jia-child, bonejoint-child. Sources (search summaries): 2024 meta-analysis (J Orthop Surg Res s13018-024-04960-0 — pooled resolution 43.5%; 58.9% with ≥ 24 months; milder flexion); US natural history cohort (PubMed 33436280 — median 4.1 years to surgery; IP flexion > 30° less resolution; bilateral more surgery); PMC3095788 (2011 — majority recover by 5 years); older series 49% recovery (JBJS Br 82B5); NHS Scotland paediatric trigger thumb guidance (surgery after age 3–4); AAOS (release > 12 months with fixed contracture). Splinting, differential, surgical safety recalled, marked. Calculator: ttcalc. */
registerPage({
id: "trigger-thumb-child",
title: "Trigger thumb in children",
subtitle: "A fixed or clicking flexed thumb IP joint in a toddler from a nodule on the flexor pollicis longus (Notta node) at the A1 pulley. Not a birth injury, and painless (via search summary). Via search summary: Spontaneous resolution: 43.5% pooled, about 59% with 2 years or more of follow-up; more likely with milder flexion; Fixed IP flexion over 30° and bilateral disease lower the chance of resolution; Surgery (A1 pulley release) is usually after age 3–4, or earlier for fixed contracture; Recalled: Passive stretching or splinting is an option; Differential: congenital clasped thumb, cerebral palsy thumb-in-palm, arthrogryposis; Surgery is safe, with low recurrence;",
age: "Infants and young children (1–4 years)", specs: ["paeds","ortho"],
keywords: ["trigger thumb child","paediatric trigger thumb","Notta nodule","A1 pulley release","flexor pollicis longus","fixed flexion thumb","spontaneous resolution","clasped thumb","congenital trigger thumb","splinting thumb","toddler thumb","bilateral trigger thumb"],
related: ["hand-elbow-tendinopathy","hand-pain-approach","cerebral-palsy","dupuytren-contracture","neonatal-brachial-plexus-palsy","limping-child","clubfoot-child","devdelay-child","jia-child","bonejoint-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A toddler whose thumb tip stays bent or clicks, with a small lump at the base of the thumb, has paediatric trigger thumb — painless and not caused by injury: reassure and observe (with optional gentle stretching or splinting), because around half resolve within a few years, and refer for a simple A1 pulley release if it remains fixed — especially with more than 30° fixed flexion or both thumbs affected — usually after age 3–4.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Bent thumb tip.</p></div>
<div><h4>Lump</h4><p>Notta node.</p></div>
<div><h4>Pain</h4><p>No.</p></div>
<div><h4>Resolves</h4><p>~Half.</p></div>
<div><h4>Surgery</h4><p>&gt;3–4 y if fixed.</p></div>
<div><h4>Worse</h4><p>&gt;30°, bilateral.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, parents may fear a fracture or "nerve problem"; explaining the natural history avoids unnecessary X-rays and massage treatments ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~3 per 1,000 children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tendon nodule mismatched with tight A1 pulley.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation length.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fixed flexed IP joint, palpable nodule, occasional clicking.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Clasped thumb, CP, arthrogryposis, trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; no imaging needed.</li></ul>
` },

{ id: "staging", title: "Trigger thumb tool", html: `
<p>Enter details: the tool suggests observation or referral.</p>
<div class="calc" data-calc="ttcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe ± splint; release if persistent.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No injections in children.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Trigger fingers (not thumb) in children: consider systemic causes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fixed > 30° at age 3", "Surgical release"],["Multiple digits", "Exclude inflammatory/metabolic cause"],["Thumb-in-palm + tone changes", "Neurology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rarely, persistent IP contracture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bent thumb in toddler", [F.s("Notta node, painless"), F.a, F.d("Fixed and > 3–4 years?"), F.b([["Yes", F.e("A1 pulley release")], ["No", F.e("Observe ± splint")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["X-ray for fracture", "Unnecessary", "Clinical diagnosis"],["Steroid injection", "Not used in children", "Avoid"],["Early surgery for all", "Many resolve", "Observe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nodule name?", "Notta node.")}
${qa("Intern/MO", "Resolution rate?", "About half.")}
${qa("Specialist", "Operation?", "A1 pulley release.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric trigger thumb meta-analysis 2024 (via search summary). <a href="https://josr-online.biomedcentral.com/counter/pdf/10.1186/s13018-024-04960-0.pdf" target="_blank" rel="noopener">JOSR</a></li>
<li id="ref-2">Natural history of paediatric trigger thumb (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33436280/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NHS Scotland paediatric trigger thumb (via search summary). <a href="https://clinicalguidelines.scot.nhs.uk/media/3148/333380_1_0_paediatric-trigger-thumb_s.pdf" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Natural history, surgery", "<span class='warn'>Search summary</span>", "Meta-analysis"],["Splint, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ttcalc"]], "qc")}
` }
]
});
