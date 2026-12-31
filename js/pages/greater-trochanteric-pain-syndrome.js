/* Greater trochanteric pain syndrome (lateral hip pain, gluteal tendinopathy) — NEW (batch N-371, 22 Dec 2026). Related: hip-pain-adult-approach, bursitis, oa-adult, lbp-adult, piriformis-syndrome, sacroiliac-joint-pain, obesity-adult, leg-length-discrepancy, menopause-adult, hipfx-adult. Sources (search summaries): Mellor et al. LEAP trial BMJ 2018 (NEJM JW summary — education + exercise vs injection vs wait-and-see; 78.5/58.3/51.9%); Rompe 2009 RCT (PubMed 19439758 — injection better at 1 month, worse at 15 months); 2024 meta-analysis (PubMed 38295551 — exercise better long-term); PMC4852446 review. Demographics, features, posture advice, imaging, surgery recalled, marked. Calculator: gtpscalc. */
registerPage({
id: "greater-trochanteric-pain-syndrome",
title: "Greater trochanteric pain syndrome (lateral hip pain, gluteal tendinopathy)",
subtitle: "LEAP trial (BMJ 2018; via search summary): in 204 people with lateral hip pain > 3 months, physiotherapist-led education plus exercise (14 sessions over 8 weeks) gave the highest global improvement (~78.5% vs 58.3% injection vs 51.9% wait-and-see) at 8 and 52 weeks, though pain at 52 weeks was similar to injection; older RCT: injection best at 1 month but worse than home training/shock wave at 15 months; 2024 meta-analysis: exercise beats injection long term. Recalled: commonest in women 40–60; pain over the side of the hip, worse lying on that side, climbing stairs, crossing legs, standing on one leg; tender trochanter; gluteus medius/minimus tendinopathy ± bursitis; avoid hip adduction postures (crossing legs, hanging on one hip); pillow between knees; ultrasound or MRI if diagnosis unclear; shock wave therapy option; surgery for full-thickness tears;",
age: "Adults (especially women in mid-life)", specs: ["ortho","rehab"],
keywords: ["greater trochanteric pain syndrome","GTPS","lateral hip pain","trochanteric bursitis","gluteal tendinopathy","gluteus medius tear","hip pain lying on side","LEAP trial","hip bursitis injection","shock wave hip"],
related: ["hip-pain-adult-approach","bursitis","oa-adult","lbp-adult","piriformis-syndrome","sacroiliac-joint-pain","obesity-adult","leg-length-discrepancy","menopause-adult","hipfx-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain on the outside of the hip that is worse lying on that side, climbing stairs, standing on one leg or crossing the legs — with tenderness over the bony point of the hip — is usually gluteal tendinopathy (greater trochanteric pain syndrome), most common in women in mid-life; a physiotherapist-led programme of education and progressive hip strengthening works best in the long run, a steroid injection gives quicker but shorter relief, and simple posture changes (no leg crossing, pillow between the knees) help.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Side of hip.</p></div>
<div><h4>Worse</h4><p>Lying on side.</p></div>
<div><h4>Who</h4><p>Women 40–60.</p></div>
<div><h4>Best</h4><p>Education + exercise.</p></div>
<div><h4>Injection</h4><p>Short relief.</p></div>
<div><h4>Avoid</h4><p>Crossing legs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, lateral hip pain in women who sit cross-legged or carry loads on one hip is common; physiotherapy units can provide graded gluteal exercise, and injections should be reserved for severe pain ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 10–25% of the population at some time; often mistaken for hip arthritis or sciatica (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression and overload of gluteus medius/minimus tendons at the trochanter (worse with hip adduction), sometimes secondary bursitis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Short-term benefit of injection versus long-term benefit of exercise.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Lateral hip pain ± down the side of the thigh (not below knee usually).</li><li>Tender greater trochanter; pain on single-leg stance &gt; 30 s, resisted abduction, FADER.</li><li>Normal hip rotation (unlike OA).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hip osteoarthritis, lumbar radiculopathy, SIJ pain, stress fracture, meralgia paraesthetica, avascular necrosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis.</li><li>X-ray pelvis/hip if OA suspected; ultrasound or MRI if diagnosis unclear or tear suspected.</li></ul>
` },

{ id: "staging", title: "GTPS tool", html: `
<p>Enter findings: the tool gives the likely diagnosis and plan.</p>
<div class="calc" data-calc="gtpscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education: avoid crossing legs, sitting in low chairs, standing on one hip; pillow between knees.${r(1,2)}</li><li>Progressive gluteal strengthening (isometric then functional) for 8–12 weeks.</li><li>Weight loss; analgesia.</li><li>Injection (steroid) for severe pain to allow exercise; shock wave therapy.</li><li>Surgery for full-thickness tears or refractory cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}, ${dr("ibuprofen")} short course; ${dr("methylprednisolone")} injection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postmenopausal women: commonest group.</li><li>Runners: training load review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lateral hip pain, can't lie on side, 6 months", "Education + exercise programme"],["Severe pain stopping exercise", "Injection then exercise"],["Weak abduction, Trendelenburg gait", "Ultrasound/MRI — tendon tear"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, sleep disturbance, tendon tear.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 8–12 weeks; refer if no progress.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lateral hip pain", [F.s("Tender trochanter? Hip rotation normal?"), F.a, F.d("GTPS pattern?"), F.b([["Yes", F.e("Education + exercise")], ["No", F.e("X-ray: OA/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it 'bursitis' and injecting only", "Recurrence", "Exercise programme"],["Stretching ITB across body", "Compresses tendon", "Avoid adduction stretches"],["Missing hip OA", "Wrong treatment", "Check rotation, X-ray"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tendons involved?", "Gluteus medius and minimus.")}
${qa("Intern/MO", "Best long-term treatment?", "Education plus exercise.")}
${qa("Specialist", "LEAP trial finding?", "Education + exercise beat injection and wait-and-see.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LEAP trial summary, NEJM Journal Watch (via search summary). <a href="https://clinician.nejm.org/nejm-jw.NA46692" target="_blank" rel="noopener">NEJM JW</a></li>
<li id="ref-2">Exercise vs injection meta-analysis 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38295551/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Exercise vs injection evidence", "<span class='warn'>Search summary</span>", "LEAP, meta-analysis"],["Features, posture advice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gtpscalc"]], "qc")}
` }
]
});
