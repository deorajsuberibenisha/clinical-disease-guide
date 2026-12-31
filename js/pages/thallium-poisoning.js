/* Thallium poisoning — NEW (batch N-405, 22 Dec 2026). Related: poisoning-adult, poisoning-child, lead-poisoning, hair-loss, neuropathy-adult, arsenic-poisoning, gbs-adult, pesticide-poisoning, aki-adult, dialysis-adult. Sources (search summaries): StatPearls Thallium toxicity (sequence, Mees' lines, ICP-MS 24-h urine, Prussian blue first line, stopping threshold, extracorporeal removal); Patient.info Thallium poisoning; BMJ 1993;306:1527 (urine > 200 µg/L toxic, Prussian blue 250 mg/kg/day); PubMed 6338655 (1983 review — potassium, alopecia timing); Curr Res Toxicol 2024 (confirmation in blood/urine/hair); PMC6219226. Sources of exposure, neurological/autonomic features, hair microscopy, charcoal, analgesia and forensic aspects recalled, marked. Calculator: tlcalc. */
registerPage({
id: "thallium-poisoning",
title: "Thallium poisoning",
subtitle: "StatPearls, Patient.info, BMJ 1993 and reviews (via search summary): classic acute sequence — vomiting (GI symptoms), then painful peripheral neuropathy, alopecia later (about 2–3 weeks); Mees' lines about 1 month (also arsenic, renal failure); 24-hour urine by ICP-MS is standard; spot urine faster but false positives, blood may be falsely negative; reference about 0–5 ng/mL, toxicity often above 200 µg/L in urine; Prussian blue first-line antidote (250 mg/kg/day in 3–4 divided doses), preferred over chelators such as penicillamine (may redistribute to CNS); stop when urine thallium below about 100 µg/L (weak evidence); haemodialysis or charcoal haemoperfusion helpful within 48 h; older literature favoured potassium. Recalled: sources — rodenticides (banned in many countries), contaminated food/drink in deliberate poisoning, industrial exposure; tasteless and odourless; ascending painful \"burning feet\" sensory neuropathy, autonomic features (tachycardia, hypertension), cranial neuropathies, encephalopathy, coma; hair microscopy (dark tapered bulbs); activated charcoal early; multiple-dose activated charcoal; supportive care, analgesia (gabapentin); involve police/public health when deliberate.",
age: "Any age (accidental or deliberate)", specs: ["emerg","medicine","neuro"],
keywords: ["thallium poisoning","thallium","alopecia neuropathy poisoning","painful feet hair loss poisoning","rat poison thallium","prussian blue","mees lines","heavy metal poisoning hair loss","unexplained alopecia neuropathy"],
related: ["poisoning-adult","poisoning-child","lead-poisoning","hair-loss","neuropathy-adult","arsenic-poisoning","gbs-adult","pesticide-poisoning","aki-adult","dialysis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Vomiting or abdominal pain followed within days by severely painful, burning feet and legs (ascending neuropathy), then hair falling out after 2–3 weeks, strongly suggests thallium poisoning — often a deliberate or rodenticide poisoning; send a 24-hour urine thallium, give activated charcoal early and Prussian blue as the antidote, consider haemodialysis in the first 48 hours, provide supportive and pain care, and involve the poison centre and authorities.${r(1,2)}</p>
<div class="glance">
<div><h4>Early</h4><p>GI upset.</p></div>
<div><h4>Then</h4><p>Painful neuropathy.</p></div>
<div><h4>Later</h4><p>Alopecia.</p></div>
<div><h4>Test</h4><p>24-h urine.</p></div>
<div><h4>Antidote</h4><p>Prussian blue.</p></div>
<div><h4>Remove</h4><p>Dialysis &lt; 48 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider heavy-metal poisoning (thallium, arsenic, lead) in clusters of unexplained neuropathy with hair loss; give ${dr("activated_charcoal")} early, contact the JDWNRH emergency/poison advice team, and send urine samples abroad for analysis; report suspected deliberate poisoning to police ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare now; most cases are criminal or accidental ingestion of old rodenticides (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thallium mimics potassium, entering cells via Na/K-ATPase and disrupting mitochondrial function and keratin (disulfide bonds), damaging nerves, hair follicles, heart and kidneys; enterohepatic recycling prolongs exposure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Older sources favoured potassium loading, now superseded by Prussian blue.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Days 1–2: nausea, vomiting, abdominal pain, constipation or diarrhoea.</li><li>Days 2–5: painful ascending sensory neuropathy, weakness, autonomic (tachycardia, hypertension), confusion.</li><li>Weeks 2–3: alopecia (scalp, lateral eyebrows), Mees' lines at ~1 month.</li><li>Severe: coma, arrhythmias, respiratory failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Guillain–Barré syndrome", "Areflexia, CSF protein, no alopecia"],["Arsenic poisoning", "Skin pigmentation, keratosis, urine arsenic"],["Lead poisoning", "Anaemia, basophilic stippling, motor neuropathy"],["Acute porphyria", "Urine porphobilinogen"],["Vasculitic neuropathy", "Rash, raised markers"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>24-hour urine thallium (ICP-MS); blood and hair levels.</li><li>Electrolytes, renal and liver function, ECG; nerve conduction studies.</li><li>Hair microscopy (tapered dark roots).</li></ul>
` },

{ id: "staging", title: "Thallium tool", html: `
<p>Enter urine level and findings: the tool suggests treatment.</p>
<div class="calc" data-calc="tlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activated charcoal early (${dr("activated_charcoal")}); multiple doses help interrupt recycling.${r(1,2)}</li><li>Prussian blue 250 mg/kg/day orally in 3–4 divided doses until urine thallium < ~100 µg/L.</li><li>Haemodialysis or haemoperfusion within 48 h in severe cases.</li><li>Supportive: fluids, laxatives, cardiac monitoring, analgesia (${dr("gabapentin")}), rehabilitation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid penicillamine/dithiocarb (redistribution to brain); Prussian blue causes constipation and blue stools.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: thallium crosses placenta — treat promptly.</li><li>Children: accidental ingestion — same principles.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Family members with neuropathy and hair loss", "Suspect deliberate poisoning — urine thallium, police"],["Labelled GBS but severe pain and hair loss", "Check heavy metals"],["Prussian blue not available", "Multiple-dose charcoal, dialysis, poison centre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent neuropathy, cognitive deficits, optic neuropathy, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology and rehabilitation; repeat urine levels.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("GI upset → painful neuropathy ± alopecia", [F.s("24-h urine thallium, charcoal"), F.a, F.d("Thallium raised?"), F.b([["Yes", F.e("Prussian blue ± dialysis, supportive")], ["No", F.e("Other neuropathy causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing GBS without considering toxins", "Missed poisoning", "Ask about hair loss, others affected"],["Waiting for alopecia", "Delay", "Test urine early"],["Chelators like penicillamine", "CNS redistribution", "Prussian blue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "GI upset, painful neuropathy, alopecia.")}
${qa("Intern/MO", "Antidote?", "Prussian blue.")}
${qa("Specialist", "Best diagnostic sample?", "24-hour urine thallium by ICP-MS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Thallium toxicity (via search summary). <a href="https://www.statpearls.com/point-of-care/351" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Thallium poisoning review, Curr Res Toxicol 2024 (via search summary). <a href="https://doaj.org/article/7585927f69d043c685606bdb8fef7211" target="_blank" rel="noopener">DOAJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sequence, diagnosis, Prussian blue, dialysis", "<span class='warn'>Search summary</span>", "StatPearls/BMJ/reviews"],["Sources, autonomic features, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tlcalc"]], "qc")}
` }
]
});
