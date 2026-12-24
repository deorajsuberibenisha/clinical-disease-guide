/* Complications after myocardial infarction — NEW (batch N-290, 22 Dec 2026). Related: acs-adult, cardiogenic-shock, cardiac-tamponade, left-ventricular-thrombus, ventricular-tachycardia, hf-adult, pericarditis-adult, pericardial-effusion, arrhythmia-adult, shock-adult. Sources (search summaries): Damluji AA et al. Mechanical complications of acute myocardial infarction: AHA scientific statement (Circulation 2021;144:e16; incidence 0.27% after STEMI; shock and ~50% in-hospital mortality; papillary muscle rupture — emergency MVR, repair if partial, TEER/MCS alternatives; post-MI VSD 3–5 days, < 0.3%, afterload reduction and MCS). Free wall rupture, arrhythmia, RV infarct, LV thrombus and pericarditis details recalled from ESC 2023 ACS guidelines, marked. Calculator: mimechcalc. */
registerPage({
id: "post-mi-complications",
title: "Complications after myocardial infarction",
subtitle: "Mechanical complications (AHA scientific statement 2021, via search summary). Incidence after STEMI is about 0.27% (falling with reperfusion); most patients develop cardiogenic shock, and in-hospital mortality approaches 50%. Papillary muscle rupture (acute severe MR): emergency mitral valve replacement; repair if the rupture is partial and the patient is stable; TEER or mechanical circulatory support if surgery is not possible; Ventricular septal rupture: typically 3–5 days after a transmural MI (under 0.3%). Immediate afterload reduction, temporary mechanical support, then surgical or percutaneous closure; Free wall rupture: tamponade, PEA arrest (recalled). Emergency pericardiocentesis as a bridge, then surgery; LV aneurysm and pseudoaneurysm; Other complications (recalled; ESC 2023 ACS guideline): Arrhythmias: VF/VT (early), AF, AV block (inferior MI: often transient); Heart failure and cardiogenic shock; RV infarction (avoid nitrates, give fluids); LV thrombus (anterior MI): anticoagulate for 3–6 months; Pericarditis: early (days 1–4); Dressler's syndrome (weeks later; aspirin or colchicine); Recurrent ischaemia; depression; post-MI stroke; Clues: a new murmur, sudden pulmonary oedema or hypotension, or raised JVP. Urgent echocardiography is key.",
age: "Adults", specs: ["cardio","emerg","surg"],
keywords: ["complications myocardial infarction","mechanical complications AMI","ventricular septal rupture post MI","papillary muscle rupture acute mitral regurgitation","free wall rupture tamponade","LV aneurysm pseudoaneurysm","RV infarction nitrates fluids","LV thrombus anterior MI anticoagulation","Dressler syndrome post MI pericarditis","complete heart block inferior MI","new murmur after MI echo","AHA 2021 scientific statement"],
related: ["acs-adult","cardiogenic-shock","cardiac-tamponade","left-ventricular-thrombus","ventricular-tachycardia","hf-adult","pericarditis-adult","pericardial-effusion","arrhythmia-adult","shock-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A new murmur, sudden pulmonary oedema, hypotension or PEA days after MI means a mechanical complication until proven otherwise — get urgent echo, support the circulation (afterload reduction, inotropes, mechanical support), call cardiac surgery (VSR, papillary rupture, free wall rupture), and watch for arrhythmias, heart block, RV infarction, LV thrombus and pericarditis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>New murmur.</p></div>
<div><h4>Test</h4><p>Echo now.</p></div>
<div><h4>VSR</h4><p>Day 3–5.</p></div>
<div><h4>PMR</h4><p>Acute MR.</p></div>
<div><h4>FWR</h4><p>Tamponade.</p></div>
<div><h4>Mortality</h4><p>~50%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cardiac surgery is not available in Bhutan — patients with mechanical complications need stabilisation at JDWNRH and urgent referral abroad through the medical referral board; prevention through timely reperfusion (thrombolysis where PCI is unavailable) is crucial ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Late presentation and lack of reperfusion increase risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transmural necrosis weakens myocardium days 3–5 (peak rupture risk).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery for VSR; percutaneous options.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Murmur, shock, pulmonary oedema, JVP, arrhythmia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reinfarction, PE, sepsis, aortic dissection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, ECG, troponin trend, CXR, right heart catheter if needed.</li></ul>
` },

{ id: "staging", title: "Post-MI complication tool", html: `
<p>Tick findings: the tool suggests likely complication.</p>
<div class="calc" data-calc="mimechcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Echo-guided, cause-specific.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dobutamine")}; ${dr("noradrenaline")}; ${dr("furosemide")}; ${dr("heparin_ufh")}; ${dr("aspirin")}; ${dr("colchicine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly women, late presenters: higher rupture risk.</li><li>Inferior MI: RV infarct, heart block.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 4, new pansystolic murmur, shock", "Echo: VSR or PMR — MCS, surgery"],["Inferior MI, hypotension, clear lungs", "RV infarct — fluids, avoid nitrates"],["Sudden PEA day 3", "Free wall rupture — pericardiocentesis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, multi-organ failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiac rehab, echo, secondary prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Deterioration after MI", [F.s("ECG + echo"), F.a, F.d("Mechanical lesion?"), F.b([["Yes", F.e("MCS + cardiac surgery")], ["No", F.e("Arrhythmia/ischaemia/HF management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No auscultation daily", "Missed murmur", "Examine daily"],["Nitrates in RV infarct", "Hypotension", "Right-sided ECG"],["Delayed echo", "Death", "Echo now"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Peak timing of rupture?", "Days 3–5.")}
${qa("Intern/MO", "Inferior MI + hypotension?", "RV infarct — fluids.")}
${qa("Specialist", "PMR treatment?", "Emergency mitral valve replacement.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Damluji AA et al. AHA statement on mechanical complications of AMI (2021) (via search summary). <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000000985" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-2">AHA. Top things to know (via search summary). <a href="https://professional.heart.org/en/science-news/mechanical-complications-of-acute-myocardial-infarction/commentary" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">ESC. ACS guidelines (2023) (recalled). <a href="https://www.escardio.org/" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanical complications", "<span class='warn'>Search summary</span>", "AHA 2021"],["Other complications", "<span class='warn'>Recalled</span>", "ESC 2023"],["Calculator", "<span class='pass'>Tested</span>", "mimechcalc"]], "qc")}
` }
]
});
