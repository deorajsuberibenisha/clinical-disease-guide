/* Cardiac tamponade — NEW (batch N-198, 22 Dec 2026). Related: pericarditis-adult, constrictive-pericarditis, thoracic-trauma, aortic-aneurysm-dissection, shock-adult, tb-adult, arrest-adult, oncology-emergencies, ckd-adult, myocarditis. Sources (search summaries): Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis (Eur Heart J 2025;46(40), doi 10.1093/eurheartj/ehaf192; ESC 365; official slide set; Pocket Guidelines topics incl. tamponade, constrictive pericarditis, echocardiography; diagnostic pericardiocentesis when indicated; EHJ-ACVC commentary on approach algorithm and scoring for definite tamponade; Rev Esp Cardiol 2025 insights). 2015 ESC pericardial guideline (PERICA PDF; triage score for pericardiocentesis), ESC 365 presentation on effusion and tamponade imaging. Beck triad, pulsus paradoxus, echo signs, fluids as bridge, avoid PPV, surgical drainage in dissection/trauma, TB aetiology, recurrence/window recalled, marked. Calculator: tampcheck. */
registerPage({
id: "cardiac-tamponade",
title: "Cardiac tamponade",
subtitle: "Cardiac tamponade is life-threatening compression of the heart by pericardial fluid, blood, pus or gas. It can be acute, as in trauma, aortic dissection or post-procedure haemopericardium, or subacute, as in malignancy, tuberculosis, uraemia, hypothyroidism or viral or idiopathic pericarditis. Signs include Beck's triad (hypotension, raised JVP, muffled heart sounds), tachycardia, pulsus paradoxus > 10 mmHg, electrical alternans and low-voltage ECG. Diagnosis is clinical, supported by echocardiography: circumferential effusion, right atrial and right ventricular diastolic collapse, a plethoric IVC and exaggerated respiratory variation of mitral inflow. ESC 2025 (myocarditis and pericarditis guideline) uses a structured score for definite tamponade. Treat with urgent pericardiocentesis (echo-guided) or surgical drainage for haemopericardium from dissection, trauma or free-wall rupture. Give fluids as a bridge, avoid positive-pressure ventilation and diuretics, and find the cause (TB is common in high-burden countries).",
age: "All ages", specs: ["cardio","emerg","medicine"],
keywords: ["cardiac tamponade","pericardial tamponade","pericardial effusion","Beck triad","pulsus paradoxus","pericardiocentesis","electrical alternans","haemopericardium","tuberculous pericardial effusion","malignant pericardial effusion","RV diastolic collapse","obstructive shock"],
related: ["pericarditis-adult","constrictive-pericarditis","aortic-aneurysm-dissection","shock-adult","tb-adult","arrest-adult","oncology-emergencies","ckd-adult","myocarditis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ESC 2025 myocarditis and pericarditis guideline covers tamponade, constriction and echo assessment;${r(1,2)} a structured approach defines definite tamponade;${r(3)} diagnostic pericardiocentesis when indicated.${r(2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Beck triad.</p></div>
<div><h4>Pulsus</h4><p>&gt; 10 mmHg.</p></div>
<div><h4>Echo</h4><p>RA/RV collapse.</p></div>
<div><h4>Treat</h4><p>Drain.</p></div>
<div><h4>Bridge</h4><p>Fluids.</p></div>
<div><h4>Avoid</h4><p>Diuretics, PPV.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tuberculous pericardial effusion is a leading cause in Bhutan; bedside echo (POCUS) is available in most district hospitals ${LB.loc()}. Echo-guided pericardiocentesis is done at JDWNRH and regional referral hospitals; in extremis, a trained doctor can do subxiphoid drainage before transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Tempo matters: rapid accumulation of 100–200 mL can cause tamponade, while slow effusions may exceed 1 L ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rising intrapericardial pressure limits diastolic filling; ventricular interdependence exaggerates inspiratory fall in LV output (pulsus paradoxus); stroke volume and BP fall.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Scoring/triage for pericardiocentesis; timing in subacute effusion.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dyspnoea, chest discomfort, tachycardia, hypotension, raised JVP (Kussmaul may be absent), muffled heart sounds, pulsus paradoxus, shock; cause features (fever, weight loss, cancer, trauma).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tension pneumothorax, massive PE, RV infarction, constrictive pericarditis, severe heart failure, aortic dissection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo/POCUS: effusion size, RA/RV collapse, IVC plethora, respiratory variation.</li><li>ECG: low voltage, electrical alternans; CXR: globular heart.</li><li>Pericardial fluid: cell count, protein, LDH, ADA, Gram/AFB/Xpert, culture, cytology.</li><li>FBC, U&E, CRP, TSH, HIV.</li></ul>
` },

{ id: "staging", title: "Tamponade check", html: `
<p>Tick findings: the tool estimates likelihood and urgency.</p>
<div class="calc" data-calc="tampcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent echo-guided pericardiocentesis for tamponade; leave drain until &lt; 25–50 mL/day.</li><li>Surgical drainage: aortic dissection, trauma, free-wall rupture, clotted/loculated effusion.</li><li>IV fluid bolus as bridge; avoid diuretics and vasodilators; caution intubation (PPV may precipitate collapse).</li><li>Treat cause: TB (antituberculous therapy), malignancy (window/sclerosis), uraemia (dialysis).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("prednisolone")}; ${dr("colchicine")}; ${dr("ibuprofen")}; ${dr("noradrenaline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-cardiac surgery: localised effusions; surgical re-exploration.</li><li>Children: post-op, viral, purulent; specialist drainage.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Large effusion, BP normal, no collapse", "Monitor; find cause; drain if TB/purulent/suspected malignancy"],["Tamponade with type A dissection", "Surgery, avoid needle drainage if possible"],["Arrest with PEA and effusion", "Immediate pericardiocentesis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstructive shock, cardiac arrest, recurrence, constriction (TB, purulent).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat echo; monitor for re-accumulation and constriction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotension + raised JVP", [F.s("POCUS"), F.a, F.d("Effusion with collapse?"), F.b([["Yes", F.e("Pericardiocentesis / surgery")], ["No", F.e("Other causes of shock")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diuretics for raised JVP", "Collapse", "Fluids, drain"],["Intubating before drainage", "Arrest", "Drain first if possible"],["Not testing fluid for TB", "Missed cause", "ADA, Xpert"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Beck's triad?", "Hypotension, raised JVP, muffled heart sounds.")}
${qa("Intern/MO", "ECG sign?", "Electrical alternans.")}
${qa("Specialist", "When surgical not needle drainage?", "Aortic dissection, trauma, free-wall rupture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2025 ESC Guidelines for myocarditis and pericarditis (ESC 365) (via search summary). <a href="https://esc365.escardio.org/journal/92128" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC Pocket Guidelines: Myocarditis and Pericarditis (via search summary). <a href="https://www.escardio.org/guidelines/clinical-practice-guidelines/pocket-guidelines/pericardial-diseases/" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">Insights into the 2025 ESC guidelines (Rev Esp Cardiol) (via search summary). <a href="https://www.revespcardiol.org/index.php/en-insights-into-the-2025-esc-guidelines-fo-articulo-S1885585725003226" target="_blank" rel="noopener">Rev Esp Cardiol</a></li>
<li id="ref-4">2015 ESC pericardial diseases guideline (via search summary). <a href="https://escardio.org/static-file/Escardio/Guidelines/publications/PERICAguidelines-pericardial-FT.pdf" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2025 guideline scope, tamponade scoring, pericardiocentesis", "<span class='warn'>Search summary</span>", "ESC 2025"],["Clinical/echo signs, management details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tampcheck"]], "qc")}
` }
]
});
