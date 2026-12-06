/* Lambert-Eaton myasthenic syndrome (LEMS) — presynaptic P/Q-type VGCC antibodies; proximal leg weakness, areflexia, dry mouth and
   autonomic symptoms; post-exercise facilitation; > 50% paraneoplastic (small cell lung cancer); CT/PET screening repeated;
   3,4-diaminopyridine (amifampridine) first; IVIG, steroids, azathioprine.
   NEW page (batch N-79, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Disorders of Neuromuscular Transmission (Feldman AM; May 2026): LEMS — autoimmune loss of P/Q-type
     VGCC on presynaptic terminals; RNS at 20–50 Hz or single stimulus before/after 10 s maximal exercise — increment up to 400%;
     > 100% diagnostic of presynaptic disorder, ≥ 60% highly suggestive; 50–60% go on to develop SCLC; botulism, drug causes
     (aminoglycosides, magnesium excess, penicillamine, checkpoint inhibitors) contrasted.
   - Ivanovski T, Miralles F. Lambert-Eaton myasthenic syndrome: early diagnosis is key. Degener Neurol Neuromuscul Dis 2019;9:27–37
     (PMC6524763): > half paraneoplastic (usually SCLC); weakness, fatigue, autonomic dysfunction, areflexia; 58% misdiagnosed first;
     P-LEMS 65% men, median age 60; median delay 11 months (3.5 P-LEMS vs 17 non-tumour); LEMS precedes SCLC in most (SCLC first in only
     6%); weakness starts proximal legs, later distal then oculobulbar (milder than MG); dry mouth commonest autonomic, then
     impotence, constipation; reflexes reduced/absent, increase after contraction — test after rest; low-frequency RNS progressive
     decrement; post-exercise increment > 100% (84–96% sensitive); 60% threshold → sensitivity 97%, specificity 99%; VGCC antibodies
     > 90%; SOX1 antibodies mark SCLC (64% P-LEMS vs 0–5% non-tumour); tumour search at once — CT thorax then FDG-PET if CT
     non-diagnostic; DELTA-P score (age, weight loss, smoking, bulbar involvement, erectile dysfunction, Karnofsky) predicts SCLC;
     repeat CT/PET after 3–6 months; SCLC found in 91% within 3 months and 96% within a year; treat cancer; 3,4-DAP first-line (RCTs,
     Cochrane); pyridostigmine weak alone; IVIG 2 g/kg over 2–5 days; prednisone ± azathioprine/mycophenolate; rituximab or plasma
     exchange if refractory. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "lambert-eaton",
title: "Lambert-Eaton myasthenic syndrome (LEMS)",
subtitle: "Weak thighs, dry mouth and absent reflexes that briefly return after exercise — a smoker with this needs a hunt for small cell lung cancer now and again in 3–6 months",
age: "Adults, median ~60 (paraneoplastic); younger in non-tumour form", specs: ["neuro", "onc", "medicine"],
keywords: ["Lambert-Eaton", "LEMS", "Eaton-Lambert", "myasthenic syndrome", "voltage-gated calcium channel antibody", "VGCC", "P/Q-type", "paraneoplastic", "small cell lung cancer", "SCLC", "SOX1", "post-exercise facilitation", "proximal weakness dry mouth", "3,4-diaminopyridine", "amifampridine", "DELTA-P"],
related: ["myasthenia-adult", "lung-cancer-adult", "botulism", "myositis-adult", "gbs-adult", "cidp"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "May 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Triad</h4><p>Proximal leg weakness, areflexia, autonomic symptoms (dry mouth) ${r(2)}.</p></div>
<div><h4>Test</h4><p>Post-exercise CMAP increment ≥ 60% (&gt; 100% diagnostic); VGCC antibodies ${r(1)} ${r(2)}.</p></div>
<div><h4>Cancer</h4><p>&gt; 50% have SCLC — CT/PET now and repeat ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Treat tumour; 3,4-diaminopyridine; IVIG/steroids if needed ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Nerve stimulation testing and VGCC antibodies need referral/abroad ${LB.loc()}. A chest CT can be done at JDWNRH — do not wait for antibodies ${r(2)} ${LB.loc()}. 3,4-diaminopyridine may need special import ${LB.exp("SUPPLY")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Mechanism", "Antibodies to presynaptic P/Q VGCC → less ACh release " + r(1)],
["Paraneoplastic", "&gt; 50%, mostly SCLC; men 65%, median 60 y " + r(2)],
["Misdiagnosis", "58% first misdiagnosed; delay median 11 months " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Fewer calcium channels → fewer acetylcholine quanta per impulse; repeated activation builds up calcium, so strength and reflexes briefly improve after exercise ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Increment threshold", "&gt; 100% classic; 60% raises sensitivity to 97% (specificity 99%) " + r(1) + " " + r(2)],
["VGCC antibody specificity", "Earlier high; recent studies lower " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Difficulty rising from chair/climbing stairs; then arms; ocular/bulbar milder than MG ${r(2)}.</li>
<li>Dry mouth, impotence, constipation — ask directly ${r(2)}.</li>
<li>Reflexes absent at rest, return after 10 s contraction ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Myasthenia gravis", "Ocular first, reflexes normal, AChR antibodies " + P("myasthenia-adult", "MG")],
["Myositis", "High CK, no autonomic " + P("myositis-adult", "Myositis")],
["Botulism", "Acute descending " + P("botulism", "Botulism")],
["CIDP/neuropathy", "Sensory loss " + P("cidp", "CIDP")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>RNS: low-rate decrement; increment after 10 s exercise or 20–50 Hz ${r(1)} ${r(2)}.</li>
<li>P/Q VGCC antibodies (&gt; 90%); SOX1 points to SCLC ${r(2)}.</li>
<li>CT chest → FDG-PET if non-diagnostic; repeat at 3–6 months ${r(2)} ${P("lung-cancer-adult", "Lung cancer")}.</li>
</ul>
` },

{ id: "staging", title: "LEMS diagnosis and tumour-search planner", html: `<div class="calc" data-calc="lemsplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat SCLC — improves LEMS ${r(2)}.</li>
<li>3,4-diaminopyridine (amifampridine) first-line symptomatic ${r(2)}.</li>
<li>Pyridostigmine only as add-on ${r(2)}.</li>
<li>${dr("ivig")} 2 g/kg over 2–5 days; ${dr("prednisolone")} ± ${dr("azathioprine")}; rituximab/plasma exchange refractory ${r(2)}.</li>
<li>Avoid aminoglycosides, magnesium excess ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["3,4-Diaminopyridine", "First-line " + r(2)],
[dr("ivig"), "Induction/maintenance " + r(2)],
[dr("prednisolone"), "Immunosuppression " + r(2)],
[dr("azathioprine"), "Steroid-sparing " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Anaesthesia:</b> neuromuscular blockers — warn anaesthetist ${LB.exp("ANAES")}.</li>
<li><b>Non-smokers, younger:</b> often non-tumour LEMS; still screen ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Smoker, 62, 'myasthenia' with dry mouth, absent knee jerks", "LEMS — CT chest now " + r(2)],
["First CT normal", "PET; repeat at 3–6 months " + r(2)],
["Ventilated after surgery, unexpected weakness", "Undiagnosed LEMS/MG " + LB.exp("ANAES")]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, respiratory weakness (rare), cancer progression ${r(2)} ${LB.exp("RESP")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Tumour screening repeated; SCLC found in 96% within a year when present ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Proximal weakness + areflexia", [F.s("RNS + exercise; VGCC"), F.a, F.d("LEMS?"), F.a, F.b([["Yes", F.s("CT chest → PET")], ["No", F.s("Other")]]), F.a, F.e("3,4-DAP; repeat screen")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it MG", "Missed cancer", "Check reflexes, autonomic " + r(2)],
["Single negative CT", "SCLC appears later", "Repeat 3–6 months " + r(2)],
["Testing reflexes only after exercise", "Misses areflexia", "Test after rest " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Antibody target?", "Presynaptic P/Q-type voltage-gated calcium channels.")}
${qa("Intern/MO", "Associated cancer?", "Small cell lung cancer.")}
${qa("Registrar", "EMG hallmark?", "Increment after brief exercise (≥ 60% suggestive, > 100% diagnostic).")}
${qa("Specialist", "First-line symptomatic drug?", "3,4-diaminopyridine (amifampridine).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Disorders of neuromuscular transmission. Feldman AM. May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ivanovski T, Miralles F. Lambert-Eaton myasthenic syndrome: early diagnosis is key. Degener Neurol Neuromuscul Dis 2019;9:27–37. <a href="https://europepmc.org/article/PMC/PMC6524763" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck NMJ disorders", "<span class='pass'>Read</span>", "May 2026"],
["Ivanovski 2019", "<span class='pass'>Read</span>", "EMG, antibodies, screening, treatment"],
["DELTA-P cut-offs, anaesthesia, supply", "<span class='warn'>Open</span>", "Marked; DELTA-P items listed without weights"]
])}` }
]
});
})();
