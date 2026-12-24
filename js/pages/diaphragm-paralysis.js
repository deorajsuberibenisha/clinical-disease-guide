/* Diaphragm paralysis and weakness — NEW (batch N-310, 22 Dec 2026). Related: breathlessness-approach, mnd-adult, gbs-adult, neuromuscular-child, obesity-hypoventilation-syndrome, osa-adult, winged-scapula, lung-cancer-adult, cdh-child, palliative-breathlessness. Sources (search summaries): Diaphragm imaging reviews (PMC8958460, PMC5871962 — fluoroscopy ~90% sensitive, poor specificity; CXR 66.6% sensitive; ultrasound bedside; upright/supine spirometry useful; positional dyspnoea, dyspnoea on submersion); CCJM review (bilateral delay ~2 years; orthopnoea, sleep disturbance, somnolence, headache; unilateral no treatment; bilateral nocturnal NIV; phrenic stimulation); Radiopaedia. Causes, supine VC threshold, plication recalled, marked. Calculator: diaphcalc. */
registerPage({
id: "diaphragm-paralysis",
title: "Diaphragm paralysis and weakness",
subtitle: "Unilateral paralysis is common, often incidental and usually needs no treatment. Bilateral paralysis is rarer, serious and often missed (average diagnostic delay about 2 years, via search summary). Causes (recalled): phrenic nerve injury (cardiac or neck surgery, interscalene block, tumour), neuralgic amyotrophy, cervical spine disease, MND, GBS, myopathy, idiopathic. Features (via search summary): Unilateral: often asymptomatic or exertional dyspnoea; positional dyspnoea; dyspnoea when submerged in water; Bilateral: orthopnoea, sleep disturbance, daytime somnolence, morning headache; Tests (via search summary): CXR shows an elevated hemidiaphragm but misses many cases (sensitivity about 67%); Fluoroscopic sniff test: about 90% sensitive but poorly specific; Bedside ultrasound: excursion and thickening fraction; Upright vs supine spirometry: recalled, a supine fall in VC over 25–30% suggests bilateral weakness; Management (via search summary): unilateral usually needs no treatment without comorbidity. Bilateral may need nocturnal NIV; phrenic pacing in selected cases. Recalled: plication for symptomatic unilateral; treat the cause.",
age: "Adults (any age)", specs: ["resp","neuro"],
keywords: ["diaphragm paralysis","elevated hemidiaphragm chest X-ray","phrenic nerve injury cardiac surgery","bilateral diaphragm weakness orthopnoea","sniff test fluoroscopy","diaphragm ultrasound thickening fraction","supine vital capacity fall","dyspnoea on bending or in water","nocturnal hypoventilation NIV","diaphragm plication","neuralgic amyotrophy phrenic","interscalene block phrenic palsy"],
related: ["breathlessness-approach","mnd-adult","gbs-adult","neuromuscular-child","obesity-hypoventilation-syndrome","osa-adult","winged-scapula","lung-cancer-adult","cdh-child","palliative-breathlessness"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An elevated hemidiaphragm on X-ray, or unexplained orthopnoea, should prompt assessment of diaphragm function — ultrasound or sniff test, and upright vs supine spirometry (a large supine fall suggests bilateral weakness) — then find the cause (phrenic nerve injury, neuromuscular disease); unilateral paralysis usually needs no treatment, while bilateral weakness needs a sleep study and often nocturnal NIV.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Unilateral</h4><p>Often incidental.</p></div>
<div><h4>Bilateral</h4><p>Orthopnoea.</p></div>
<div><h4>Clue</h4><p>Dyspnoea in water.</p></div>
<div><h4>Test</h4><p>US/sniff test.</p></div>
<div><h4>Spirometry</h4><p>Supine fall.</p></div>
<div><h4>Rx</h4><p>NIV if bilateral.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bedside diaphragm ultrasound and upright/supine spirometry can be done at JDWNRH; NIV for bilateral paralysis can be arranged locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised cause of breathlessness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of diaphragm contraction → paradoxical motion; supine abdominal contents push up.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best diagnostic test.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, orthopnoea, paradoxical abdominal movement, hypoventilation symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Subpulmonic effusion, eventration, lung collapse, hepatomegaly, phrenic tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR, ultrasound, sniff test, spirometry upright/supine, MIP/SNIP, nerve conduction, CT neck/chest, blood gas.</li></ul>
` },

{ id: "staging", title: "Diaphragm tool", html: `
<p>Enter spirometry: the tool interprets.</p>
<div class="calc" data-calc="diaphcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; NIV; plication.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment; treat cause.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: birth-related phrenic injury.</li><li>After cardiac surgery: often recovers within months.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Orthopnoea, clear lungs, normal echo", "Supine spirometry"],["Raised hemidiaphragm post-CABG", "Observe recovery"],["MND with VC falling", "NIV discussion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypercapnic respiratory failure, atelectasis, pneumonia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Spirometry, symptoms, sleep study for bilateral.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Elevated hemidiaphragm or orthopnoea", [F.s("US/sniff test + supine spirometry"), F.a, F.d("Bilateral?"), F.b([["Yes", F.e("Sleep study; NIV; neuro work-up")], ["No", F.e("Find cause; usually observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing orthopnoea only to heart", "Missed bilateral paralysis", "Supine spirometry"],["Relying on CXR", "Misses bilateral", "Functional test"],["Ignoring hypoventilation", "Respiratory failure", "Blood gas/sleep study"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bilateral symptom?", "Orthopnoea.")}
${qa("Intern/MO", "Imaging test?", "Sniff test or ultrasound.")}
${qa("Specialist", "Supine VC fall threshold?", "> 25–30% (recalled).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Diaphragm imaging review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8958460/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Diaphragm ultrasound/spirometry review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5871962/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Diaphragmatic paralysis (CCJM) (via search summary). <a href="https://www.ccjm.org/content/70/1/66.full.pdf" target="_blank" rel="noopener">CCJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, management", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, thresholds", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "diaphcalc"]], "qc")}
` }
]
});
