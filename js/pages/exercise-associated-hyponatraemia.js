/* Exercise-associated hyponatraemia (EAH) — NEW (batch N-334, 22 Dec 2026). Related: hyponatraemia-adult, heat-illness, exercise-prescription, rhabdomyolysis, first-seizure-adult, altitude-adult, athletes-heart, syncope-adult, delirium-adult, sports-concussion. Sources (search summaries): Hew-Butler et al. 3rd International EAH Consensus (Carlsbad 2015; Br J Sports Med 49:1432 — 17 experts; drink to thirst; overconsumption of hypotonic fluids + non-osmotic AVP); Wilderness Medical Society 2019/2021 update (AAFP 2021 summary — limit drinking to thirst; 100 mL 3% bolus, up to 3); LITFL EAH (two boluses 10 min apart; oral hypertonic for mild); StatPearls NBK572128; PMC5334560. Settings, symptoms, avoid isotonic fluids, POC sodium recalled, marked. Calculator: eahcalc. */
registerPage({
id: "exercise-associated-hyponatraemia",
title: "Exercise-associated hyponatraemia (EAH)",
subtitle: "Sodium < 135 mmol/L during or up to 24 h after prolonged exercise (via search summary). Cause (via search summary): mainly overdrinking hypotonic fluids with non-osmotic ADH release. Prevention (2015 consensus; via search summary): drink to thirst. Treatment (via search summary): Severe/encephalopathic: 100 mL 3% saline IV bolus, repeated up to 2–3 times at 10-minute intervals; Mild: oral hypertonic fluids/salty broth, fluid restriction; Recalled: Marathons, ultra-endurance, military and trekking; Symptoms: nausea, headache, confusion, seizures, non-cardiogenic pulmonary oedema; may be euvolaemic or weight gain; Do not give IV normal saline or hypotonic fluids; Point-of-care sodium at events; Altitude trekking relevant;",
age: "Endurance athletes, trekkers, military recruits", specs: ["emerg","medicine"],
keywords: ["exercise associated hyponatraemia","marathon hyponatraemia","overdrinking water endurance","drink to thirst","3% hypertonic saline 100 mL bolus","encephalopathy after race","non osmotic ADH release","weight gain during race","point of care sodium","avoid normal saline hyponatraemia","ultra-endurance collapse","trekking water intoxication"],
related: ["hyponatraemia-adult","heat-illness","exercise-prescription","rhabdomyolysis","first-seizure-adult","altitude-adult","athletes-heart","syncope-adult","delirium-adult","sports-concussion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An endurance athlete or trekker who becomes confused, vomits, has a headache or seizes during or after prolonged exercise — often after drinking a lot and gaining weight — may have exercise-associated hyponatraemia: check sodium at the point of care, give 100 mL of 3% saline IV (repeat up to twice more) for encephalopathy, restrict fluids, and avoid normal saline; prevent by drinking to thirst.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Overdrinking.</p></div>
<div><h4>Test</h4><p>POC sodium.</p></div>
<div><h4>Severe</h4><p>100 mL 3%.</p></div>
<div><h4>Mild</h4><p>Restrict; salty oral.</p></div>
<div><h4>Avoid</h4><p>IV 0.9% / water.</p></div>
<div><h4>Prevent</h4><p>Drink to thirst.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, trekking (e.g. Snowman Trek), marathons and military training carry risk — teach drinking to thirst; carry 3% saline in event medical kits ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Asymptomatic EAH in up to ~10–15% of marathon finishers; symptomatic rare (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fluid intake exceeds losses; ADH not suppressed (pain, nausea, exercise).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Number of boluses.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bloating, nausea, headache, confusion, seizures, coma, breathlessness (pulmonary oedema).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Heat stroke, hypoglycaemia, head injury, cardiac event, HACE at altitude.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>POC sodium, glucose, temperature, weight change, CK.</li></ul>
` },

{ id: "staging", title: "EAH tool", html: `
<p>Enter details: the tool guides treatment.</p>
<div class="calc" data-calc="eahcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Severity-based hypertonic therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hypertonic_saline")} 3% 100 mL bolus; oral hypertonic fluids/broth for mild.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Altitude: overlap with HACE — descend, treat both.</li><li>Women/small athletes: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Seizure at finish line, Na 124", "3% bolus; transfer"],["Collapse, no sodium meter", "If overdrinking likely + encephalopathy, give 3% bolus"],["Mild nausea, Na 132", "Restrict fluids, salty snacks, observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cerebral oedema, death, pulmonary oedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hydration education before next event.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Confused athlete after endurance event", [F.s("POC sodium, glucose, temp"), F.a, F.d("Na < 135 + encephalopathy?"), F.b([["Yes", F.e("100 mL 3% saline, repeat")], ["No", F.e("Other cause / oral salt")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["IV normal saline", "Worsens", "3% saline"],["Encouraging more water", "Worsens", "Restrict"],["Assuming dehydration", "Wrong therapy", "Measure sodium"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause?", "Overdrinking.")}
${qa("Intern/MO", "Severe treatment?", "100 mL 3% saline.")}
${qa("Specialist", "Prevention advice?", "Drink to thirst.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAH 2015 consensus (via search summary). <a href="https://bjsm.bmj.com/content/49/22/1432.long" target="_blank" rel="noopener">BJSM</a></li>
<li id="ref-2">WMS EAH guidelines (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2021/0215/p252.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">StatPearls EAH (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK572128" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, prevention, bolus", "<span class='warn'>Search summary</span>", "Consensus"],["Symptoms, settings", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eahcalc"]], "qc")}
` }
]
});
