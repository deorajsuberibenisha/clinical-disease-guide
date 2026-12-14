/* Nocturnal leg cramps (benign idiopathic and secondary muscle cramps) — NEW (batch N-106, 14 Dec 2026).
   Related: restless-legs, pad-adult, vte-adult, ckd-adult, cirrhosis-adult, thyroid-adult, antenatal-care, older-people-health, neuropathy?
   Sources read: Bhutan STG 2024 — muscle cramps only as a symptom (e.g. adrenal insufficiency; searched). Merck Manual Professional,
   Muscle cramps (benign idiopathic leg cramps at night and exercise-associated; calf plantar flexion; contributing dehydration,
   electrolyte disturbance, diuretics, pregnancy, dialysis; claudication differs; tests — glucose, renal, electrolytes incl. Ca and Mg
   if diffuse/unexplained; stretching relieves; prevention by stretching and fluids; calcium, magnesium, benzodiazepines lack proven
   efficacy; quinine not recommended because of serious adverse effects). Marked: drug list causing cramps, pregnancy advice, Bhutan
   context (expert/local). No image used. */
registerPage({
id: "nocturnal-leg-cramps",
title: "Night-time leg cramps",
subtitle: "Sudden, painful, hard tightening of the calf or foot at night is very common in older adults and pregnant women. Most are harmless and respond to stretching. Look for medicines, dehydration, electrolyte, kidney, liver and thyroid problems, and do not confuse cramps with restless legs, claudication or a clot. Quinine is no longer recommended.",
age: "Adults, especially older adults and pregnant women", specs: ["medicine", "neuro", "obg"],
keywords: ["leg cramps", "nocturnal leg cramps", "night cramps", "muscle cramps", "calf cramp", "charley horse", "quinine", "cramps in pregnancy", "cramps on diuretics", "electrolyte cramps"],
related: ["restless-legs", "pad-adult", "vte-adult", "ckd-adult", "cirrhosis-adult", "thyroid-adult", "antenatal-care", "older-people-health"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Benign night cramps: sudden painful hardening of the calf or foot, relieved by stretching (Merck).${r(1)} Exclude restless legs, claudication and DVT; check medicines (diuretics) and, if frequent or diffuse, glucose, creatinine, electrolytes, calcium and magnesium (Merck).${r(1)} Treat with <b>stretching</b>; medicines have little proven benefit and <b>quinine is not recommended</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Feel</h4><p>Hard, painful muscle.</p></div>
<div><h4>Relief</h4><p>Dorsiflex, stand.</p></div>
<div><h4>Prevent</h4><p>Stretch before bed.</p></div>
<div><h4>Check</h4><p>Diuretics, electrolytes.</p></div>
<div><h4>Not</h4><p>Restless legs, claudication.</p></div>
<div><h4>Avoid</h4><p>Quinine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 lists muscle cramps only as a symptom of other conditions ${r(2)}. ${dr("quinine")} is on the NEML for malaria — it should not be used for cramps ${r(2)}${r(1)}. Older farmers and people with diabetes or kidney disease often report night cramps; check their medicines and kidney function ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Examples (Merck)"], [
["Benign idiopathic (night)", "No cause found; increases with age"],
["Exercise-associated", "During/after exertion"],
["Fluid/electrolyte", "Dehydration, vomiting, diarrhoea, dialysis, low Na/K/Ca/Mg"],
["Medicines", "Diuretics; statins, salbutamol " + LB.exp()],
["Diseases", "Pregnancy, cirrhosis, CKD, diabetes, hypothyroidism, neuropathy " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Cramp (expert)", [F.e("Hyperexcitable motor nerve endings in shortened muscle"), F.a, F.e("Involuntary sustained contraction"), F.a, F.e("Stretch inhibits the motor neurons → relief")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Merck", "This guide"], [
["Quinine", "Widely used", "Not recommended — serious harms", "Do not use"],
["Magnesium/calcium", "Common", "No proven efficacy", "Only if deficient"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sudden, painful, visible/palpable hard muscle, usually calf with plantar flexion of foot and toes, seconds to minutes; soreness after (Merck) ${r(1)}.</li>
<li>Ask: frequency, medicines, fluids, alcohol, other symptoms (weakness, numbness).</li>
<li>Examine: pulses, calves, reflexes, wasting, fasciculations.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue", "Page"], [
["Restless legs", "Urge to move, no hard muscle, relieved by moving", "restless-legs"],
["Claudication", "Pain walking, relieved by rest; weak pulses", "pad-adult"],
["DVT", "Swollen, tender calf", "vte-adult"],
["Neuropathy", "Numbness, burning", "dm-adult"],
["Dystonia, tetany", "Sustained posture; low calcium " + LB.exp(), ""]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical benign cramps"],
["Glucose, creatinine, Na, K, Ca, Mg", "Frequent, diffuse or unexplained (Merck)"],
["TSH, LFT", "Suspected thyroid/liver disease " + LB.exp()],
["CK", "Muscle weakness or pain " + LB.exp()]])}
` },

{ id: "staging", title: "Leg cramp tool", html: `
<p>Tick features: the tool separates benign cramps from mimics and causes (Merck).</p>
<div class="calc" data-calc="legcramp"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>During cramp: pull toes upward, stand on the leg, massage (Merck) ${r(1)}.</li>
<li>Prevention: calf stretches for a few minutes before bed and 3 times daily; fluids after exercise; loose bedclothes (Merck).</li>
<li>Stop or change causative medicines if possible.</li>
<li>Correct electrolyte deficits.</li>
<li>No routine medicines; avoid ${dr("quinine")} (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Advice", "Source"], [
[dr("quinine"), "Do not use for cramps", "Merck"],
["Magnesium/calcium supplements", "Only if deficient", "Merck"],
[dr("diazepam"), "Not recommended", "Merck"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Common in late pregnancy; stretching " + LB.exp()],
["Older adults", "Common; review diuretics; fall risk at night"],
["Dialysis/cirrhosis", "Frequent; specialist management " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["70-year-old on furosemide with nightly cramps", "Check K, Mg, creatinine; review dose; stretching"],
["Patient asks for quinine", "Explain harms; stretching"],
["Cramps plus weakness and fasciculations", "Neurology referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Sleep disturbance, falls at night", LB.exp()],
["Quinine toxicity if used", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review after 4–6 weeks of stretching ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Night leg pain", [F.s("Hard painful muscle relieved by stretch?"), F.a, F.b([["Yes", F.d("Causes (drugs, electrolytes, disease)?")], ["No", F.e("Consider RLS, claudication, DVT, neuropathy")]]), F.a, F.b([["Yes", F.e("Treat cause + stretching")], ["No", F.e("Benign cramps: stretching")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing quinine", "Arrhythmia, TTP, HUS", "Stretching"],
["Calling RLS 'cramps'", "Wrong treatment", "Ask about urge to move"],
["Ignoring diuretics", "Missed cause", "Medicine review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How do you relieve a calf cramp?", "Dorsiflex the foot/stretch the calf (Merck).")}
${qa("Intern/MO", "Why avoid quinine?", "Serious adverse effects — arrhythmias, thrombocytopenia, TTP/HUS (Merck).")}
${qa("Specialist", "When to test electrolytes?", "Diffuse or unexplained cramps (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Muscle cramps. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/symptoms-of-neurologic-disorders/muscle-cramps" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "Symptom only; quinine listed for malaria"],
["Merck muscle cramps", "<span class='pass'>Read directly</span>", "Causes, tests, stretching, quinine"],
["Drug causes list, pregnancy, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "legcramp"]], "qc")}` }
]
});
