/* Wernicke encephalopathy — NEW (batch N-186, 22 Dec 2026). Related: alcohol-adult, refeeding-syndrome, delirium-adult, hepatic-encephalopathy, hyperemesis-preg, bariatric-surgery-aftercare, malnutrition-older, eating-disorders, alcohol-intoxication, dementia-adult. Sources (search summaries): Galvin R, et al. EFNS guidelines for diagnosis, therapy and prevention of WE (Eur J Neurol 2010;17:1408–18), as reported: Caine criteria adopted — 2 of 4 (dietary deficiency, eye signs, cerebellar dysfunction, altered mental state/mild memory impairment); less sensitive with hepatic encephalopathy; CMAJ review (cmaj 186/8/E295): at least 200 mg thiamine IV/IM three times daily for 2–3 days per European guidelines; insufficient RCT evidence. StatPearls NBK470344; PMC4578911; PMC5708199 table; MSD/Merck manual; CCJM 2023 (90/1/22); PubMed 26644959: classic triad (1881); divided parenteral doses better; negative imaging should not delay treatment. Triad in ~16–20%, thiamine before glucose, continue 250 mg IM/IV daily for 3–5 days then oral, magnesium correction, anaphylaxis rare, MRI periaqueductal/mammillary signal, prophylaxis doses for at-risk drinkers, Korsakoff amnesia/confabulation recalled, marked. Calculator: wecheck. */
registerPage({
id: "wernicke-encephalopathy",
title: "Wernicke encephalopathy",
subtitle: "Wernicke encephalopathy is an acute neuropsychiatric emergency caused by thiamine (vitamin B1) deficiency. It is most often linked to alcohol use, but also follows hyperemesis, bariatric surgery, malnutrition, cancer, prolonged vomiting and refeeding. The classic triad (confusion, ophthalmoplegia or nystagmus, ataxia) appears in only about 20%. The EFNS-adopted Caine criteria need 2 of 4: dietary deficiency, eye signs, cerebellar dysfunction, and altered mental state or memory impairment. Give parenteral thiamine (at least 200 mg three times daily IV) before glucose, without waiting for imaging. Untreated, it progresses to Korsakoff syndrome or death.",
age: "Adults (any age with risk factors)", specs: ["neuro","medicine","psych","emerg"],
keywords: ["Wernicke encephalopathy","Wernicke-Korsakoff","thiamine deficiency","vitamin B1","Caine criteria","ophthalmoplegia nystagmus ataxia","alcohol confusion","Pabrinex","IV thiamine","Korsakoff syndrome","hyperemesis thiamine","bariatric thiamine"],
related: ["alcohol-adult","refeeding-syndrome","delirium-adult","hepatic-encephalopathy","hyperemesis-preg","bariatric-surgery-aftercare","eating-disorders","dementia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Caine criteria: 2 of 4 features;${r(1)} ≥ 200 mg IV thiamine three times daily;${r(1)} don't wait for imaging.${r(2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Thiamine deficiency.</p></div>
<div><h4>Triad</h4><p>Only ~20%.</p></div>
<div><h4>Criteria</h4><p>Caine 2 of 4.</p></div>
<div><h4>Treat</h4><p>IV thiamine.</p></div>
<div><h4>Before</h4><p>Glucose.</p></div>
<div><h4>Prevent</h4><p>Korsakoff.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol use disorder is common — give parenteral thiamine to any intoxicated, withdrawing, malnourished or confused drinker before glucose/IV fluids ${LB.loc()}. Women with prolonged hyperemesis also need thiamine ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autopsy studies show WE is diagnosed in life in a minority; ~80% of survivors develop Korsakoff syndrome without timely treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thiamine is a cofactor for carbohydrate metabolism; deficiency injures high-metabolism regions (mammillary bodies, thalamus, periaqueductal grey); glucose load worsens deficit.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal dose and duration (no RCT evidence); prophylaxis doses vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, apathy, drowsiness; nystagmus, lateral rectus palsy, conjugate gaze palsy; wide-based gait ataxia; hypothermia, hypotension; progression to coma. Korsakoff: anterograde amnesia, confabulation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alcohol intoxication/withdrawal, hepatic encephalopathy, hypoglycaemia, head injury/subdural, stroke (posterior circulation), CNS infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis — treat first.${r(2)}</li><li>Glucose, electrolytes incl. Mg²⁺, LFTs, blood alcohol; thiamine level (pre-treatment) if available.</li><li>MRI (T2/FLAIR medial thalamus, mammillary bodies) supports but normal does not exclude.</li></ul>
` },

{ id: "staging", title: "Caine criteria tool", html: `
<p>Tick features: the tool applies Caine criteria and gives dosing.</p>
<div class="calc" data-calc="wecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Suspected WE: thiamine ≥ 200 mg (often 500 mg) IV three times daily for 2–3 days (5 days in some protocols), then 250 mg daily IV/IM until improvement stops, then oral.${r(1,3)}</li><li>Give thiamine before or with glucose.</li><li>Correct magnesium (cofactor).</li><li>Prophylaxis in at-risk patients: parenteral or oral thiamine; refeeding precautions.</li><li>Rehabilitation; alcohol treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thiamine")}; ${dr("magnesium_sulfate")}; IV B-vitamin preparations (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hyperemesis gravidarum: thiamine before dextrose.</li><li>Bariatric surgery: vomiting → urgent thiamine.</li><li>Children/SAM: thiamine deficiency (beriberi) risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drunk man with nystagmus and unsteady gait", "IV thiamine now; don't attribute all to alcohol"],["Confused cirrhotic drinker", "Treat both HE and possible WE"],["Hyperemesis with confusion", "IV thiamine before glucose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Korsakoff syndrome, permanent ataxia, coma, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cognitive assessment; ongoing oral thiamine; alcohol services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Risk factor + confusion/eye signs/ataxia", [F.s("Caine criteria — 2 of 4?"), F.a, F.d("Suspected WE?"), F.b([["Yes", F.e("IV thiamine ≥ 200 mg tds before glucose")], ["No but at risk", F.e("Prophylactic thiamine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for full triad", "Missed most cases", "Caine criteria"],["Glucose before thiamine", "Precipitates WE", "Thiamine first"],["Oral thiamine for suspected WE", "Poor absorption", "Parenteral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Deficient vitamin?", "Thiamine (B1).")}
${qa("Intern/MO", "Caine criteria?", "2 of: dietary deficiency, eye signs, cerebellar signs, altered mental state.")}
${qa("Specialist", "Dose for suspected WE?", "≥ 200 mg IV thiamine three times daily.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sechi G/Galvin R. Wernicke encephalopathy review citing EFNS (CMAJ 2014) (via search summary). <a href="https://www.cmaj.ca/content/186/8/E295" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-2">StatPearls. Wernicke encephalopathy (NBK470344) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470344/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">MSD Manual. Wernicke encephalopathy (via search summary). <a href="https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/wernicke-encephalopathy" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Caine criteria, EFNS dose, imaging not delaying", "<span class='warn'>Search summary</span>", "EFNS via CMAJ"],["Duration, MRI findings, prophylaxis", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "wecheck"]], "qc")}
` }
]
});
