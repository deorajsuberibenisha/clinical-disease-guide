/* Snapping hip syndrome (coxa saltans) — NEW (batch N-313, 22 Dec 2026). Related: hip-pain-adult-approach, athletic-groin-pain, hip-child, limping-child, hip-dislocation, patellofemoral-pain, winged-scapula, scoliosis, leg-pain-child, hand-elbow-tendinopathy. Sources (search summaries): StatPearls Snapping hip syndrome (NBK448200; PubMed 28846235 — types; ~50% internal with intra-articular pathology; dynamic US, bursography, MRA; anaesthetic injection; conservative first); PMC3445103 (lengthening may cause prolonged weakness); Coxa saltans revisited (PubMed 10790668); KSSTA review (≥ 6 months conservative before surgery); PMC4961351, PMC8567760. Epidemiology, steroid injection, arthroscopy recalled, marked. Calculator: snapcalc. */
registerPage({
id: "snapping-hip-syndrome",
title: "Snapping hip syndrome (coxa saltans)",
subtitle: "An audible or palpable snap around the hip with movement, common in dancers and athletes (recalled). Types (via search summary): External (commonest): iliotibial band over the greater trochanter; Internal: iliopsoas tendon over the iliopectineal eminence or femoral head; about half also have intra-articular pathology; Intra-articular: labral tear, loose body, FAI; Diagnosis (via search summary): dynamic ultrasound shows tendon snapping. MR arthrography when an intra-articular cause is suspected. Diagnostic anaesthetic injection helps localise. Treatment (via search summary): asymptomatic snapping needs no treatment. Conservative care (activity modification, stretching, NSAIDs) for at least 6 months. Surgical lengthening or release of the iliopsoas or ITB for recalcitrant cases may cause prolonged weakness. Recalled: guided corticosteroid injection into the iliopsoas bursa or trochanteric region; arthroscopy for intra-articular causes.",
age: "Adolescents and young adults (dancers, athletes)", specs: ["ortho","rehab"],
keywords: ["snapping hip syndrome","coxa saltans","iliotibial band greater trochanter snap","iliopsoas tendon snapping","dancer hip clunk","intra-articular hip labral tear","dynamic ultrasound hip","MR arthrography hip","FAI femoroacetabular impingement","stretching hip flexors ITB","iliopsoas release","hip arthroscopy loose body"],
related: ["hip-pain-adult-approach","athletic-groin-pain","hip-child","limping-child","hip-dislocation","patellofemoral-pain","winged-scapula","scoliosis","leg-pain-child","hand-elbow-tendinopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A dancer or athlete with a hip "snap" needs classification — lateral (ITB over trochanter, visible), anterior/groin (iliopsoas, often with an intra-articular lesion), or intra-articular (labrum, loose body) — confirm with dynamic ultrasound or MR arthrography, treat painless snapping with reassurance, and give at least 6 months of stretching, activity modification and injection before considering tendon release or arthroscopy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>External (ITB).</p></div>
<div><h4>Internal</h4><p>Iliopsoas.</p></div>
<div><h4>Intra-articular</h4><p>Labrum.</p></div>
<div><h4>Test</h4><p>Dynamic US.</p></div>
<div><h4>Rx</h4><p>Stretch ≥ 6 months.</p></div>
<div><h4>Surgery</h4><p>Release if refractory.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dynamic ultrasound and physiotherapy are available at JDWNRH; MR arthrography and hip arthroscopy may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 10% of population has asymptomatic snapping (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tight tendon flicking over bony prominence; bursitis develops.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Snap, lateral or groin pain, sense of subluxation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Trochanteric pain syndrome, FAI, labral tear, hip dysplasia, hernia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray pelvis, dynamic US, MR arthrography.</li></ul>
` },

{ id: "staging", title: "Snapping hip tool", html: `
<p>Enter findings: the tool classifies.</p>
<div class="calc" data-calc="snapcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative first.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with snap: exclude hip dysplasia.</li><li>Post-hip replacement: iliopsoas impingement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painless snap in dancer", "Reassure"],["Groin snap + locking", "MR arthrogram for labrum"],["Failed 6 months rehab", "Surgical opinion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bursitis, post-release weakness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physio review at 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hip snapping", [F.s("Lateral vs anterior vs intra-articular"), F.a, F.d("Painful?"), F.b([["Yes", F.e("Rehab ≥ 6 months ± injection → surgery")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring intra-articular cause", "Persistent pain", "MR arthrogram"],["Early surgery", "Weakness", "≥ 6 months rehab"],["Treating painless snap", "Unnecessary", "Reassure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "External (ITB).")}
${qa("Intern/MO", "Imaging?", "Dynamic ultrasound.")}
${qa("Specialist", "Internal snap associated with?", "Intra-articular pathology.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls Snapping hip (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK448200/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Snapping hip review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3445103/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Coxa saltans revisited (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/10790668/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, imaging, treatment", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Epidemiology, injection", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "snapcalc"]], "qc")}
` }
]
});
