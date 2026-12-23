/* Calf pain: approach — NEW (batch N-244, 22 Dec 2026). Related: unilateral-leg-swelling, vte-adult, pad-adult, acute-limb-ischaemia, compartment-adult, nocturnal-leg-cramps, rhabdomyolysis, leptospirosis, sciatica-radiculopathy, statin-intolerance. Sources: no search run for this topic this batch — content recalled from NICE NG158 (DVT pathway), ESC 2024 peripheral arterial disease guideline (ABPI thresholds, supervised exercise), ESVS 2020 acute limb ischaemia guideline, and standard orthopaedic texts (Thompson test, compartment syndrome), marked. Calculator: calfcalc. */
registerPage({
id: "calf-pain-approach",
title: "Calf pain: approach",
subtitle: "Calf pain is common and usually musculoskeletal, but DVT and limb ischaemia must not be missed. Acute: DVT: swelling, tenderness along deep veins, risk factors. Use the 2-level Wells score, D-dimer and ultrasound; Calf muscle tear (\"tennis leg\", medial gastrocnemius): sudden pain during push-off with a sensation of being kicked, bruising; Achilles tendon rupture: positive Thompson test, palpable gap. Needs urgent orthopaedics; Ruptured Baker cyst; Cellulitis; Acute limb ischaemia: the 6 Ps (pain, pallor, pulselessness, paraesthesia, paralysis, perishingly cold). EMERGENCY vascular referral; Compartment syndrome: after trauma, fracture, crush or reperfusion; pain out of proportion and on passive stretch. Needs fasciotomy; Superficial thrombophlebitis (over 5 cm or near the saphenofemoral junction: anticoagulate); Rhabdomyolysis (dark urine, raised CK); Leptospirosis (fever, severe calf myalgia; common after floods or paddy work in South Asia); Pyomyositis; Chronic or recurrent: Intermittent claudication from PAD: reproducible exertional calf pain relieved by rest within minutes. Check ABPI (under 0.9 abnormal; over 1.3 non-compressible); Neurogenic claudication from spinal stenosis: worse standing or walking, relieved by sitting or bending forward; Nocturnal leg cramps; Statin myopathy (check CK); Venous claudication or chronic venous insufficiency; Chronic exertional compartment syndrome (athletes); Sciatica or S1 radiculopathy; Treatment depends on cause: DVT: anticoagulation; PAD: supervised exercise, smoking cessation, statin, antiplatelet; revascularise if lifestyle-limiting or critical ischaemia; Muscle tear: RICE, early mobilisation; Cramps: stretching; avoid quinine (risks);",
age: "Adults", specs: ["medicine","emerg","ortho"],
keywords: ["calf pain","swollen painful calf","DVT calf","calf muscle tear tennis leg","Achilles rupture Thompson test","acute limb ischaemia 6 Ps","compartment syndrome leg","intermittent claudication ABPI","neurogenic claudication","leptospirosis calf pain","statin myopathy CK","nocturnal leg cramps"],
related: ["unilateral-leg-swelling","vte-adult","pad-adult","acute-limb-ischaemia","compartment-adult","nocturnal-leg-cramps","rhabdomyolysis","leptospirosis","sciatica-radiculopathy","statin-intolerance"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Swollen tender calf = DVT until excluded (Wells, D-dimer, ultrasound); cold pale pulseless leg = acute ischaemia (emergency); pain out of proportion after injury = compartment syndrome; sudden "kick" during sport = muscle tear or Achilles rupture (Thompson test); exertional pain relieved by rest = claudication (ABPI); fever with calf myalgia after flood or paddy exposure = leptospirosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Swollen</h4><p>DVT.</p></div>
<div><h4>Cold, pale</h4><p>Ischaemia.</p></div>
<div><h4>Out of proportion</h4><p>Compartment.</p></div>
<div><h4>Sudden kick</h4><p>Tear/Achilles.</p></div>
<div><h4>Exertional</h4><p>ABPI.</p></div>
<div><h4>Fever</h4><p>Leptospirosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Leptospirosis occurs in southern Bhutan after monsoon flooding and paddy work — calf myalgia with fever warrants doxycycline; handheld Doppler for ABPI is available at many district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time-critical causes need quick bedside recognition ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venous thrombosis, arterial insufficiency, muscle/tendon injury, raised compartment pressure, infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ABPI thresholds in diabetes (use toe pressures).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Onset, exertion, swelling, colour, pulses, fever, trauma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DVT, tear, Achilles rupture, Baker cyst, ischaemia, compartment, claudication, cramps, leptospirosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Wells, D-dimer, ultrasound; ABPI.</li><li>CK, U&amp;E, leptospira serology/PCR.</li></ul>
` },

{ id: "staging", title: "Calf pain tool", html: `
<p>Tick features: the tool suggests cause and urgency.</p>
<div class="calc" data-calc="calfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("apixaban")}; ${dr("enoxaparin")}; ${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("atorvastatin")}; ${dr("doxycycline")} (leptospirosis); ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: PAD masked, toe pressures.</li><li>Athletes: chronic exertional compartment syndrome.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden cold white leg, AF", "Embolic ischaemia — heparin, vascular now"],["Tibial fracture, increasing pain, passive stretch pain", "Compartment syndrome — fasciotomy"],["Farmer, fever, calf pain, jaundice", "Leptospirosis — doxycycline/ceftriaxone"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PE, limb loss, contracture, renal failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Calf pain", [F.s("Pulses, colour, swelling, trauma"), F.a, F.d("Cold/pulseless or tense compartment?"), F.b([["Yes", F.e("Emergency: vascular/orthopaedics")], ["No", F.e("Wells/DVT pathway; MSK; claudication")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling every calf pain a strain", "Missed DVT", "Wells"],["Missing Achilles rupture", "Poor function", "Thompson test"],["Delaying compartment release", "Necrosis", "Early review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Thompson test?", "Achilles rupture.")}
${qa("Intern/MO", "Abnormal ABPI?", "&lt; 0.9.")}
${qa("Specialist", "6 Ps?", "Acute limb ischaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG158. Venous thromboembolic diseases (recalled). <a href="https://www.nice.org.uk/guidance/ng158" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">ESC 2024 peripheral arterial and aortic diseases guideline (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Peripheral-Artery-and-Aortic-Diseases" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">ESVS 2020 acute limb ischaemia guideline (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31899099/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Differential, tests, emergencies", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "calfcalc"]], "qc")}
` }
]
});
