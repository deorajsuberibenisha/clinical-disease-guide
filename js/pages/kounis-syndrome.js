/* Kounis syndrome (allergic acute coronary syndrome) — NEW (batch N-315, 22 Dec 2026). Related: anaphylaxis-adult, acs-adult, perioperative-anaphylaxis, inoca-minoca, angina-adult, takotsubo-cardiomyopathy, penicillin-allergy, ecg-interpretation, food-allergy, anaphylaxis-child. Sources (search summaries): Kounis syndrome systematic review 2025 (PMC11941540 — types; subtype-tailored management: revascularisation, antiplatelets, allergy treatment); case series 2025 (PMC11818091 — epinephrine may worsen coronary supply); comprehensive report (PMC8781167); Curr Treat Options Allergy 2023. Triggers, nitrates/CCB, beta-blocker caution (Wikipedia-level), opioid choice, tryptase recalled, marked. Calculator: kouniscalc. */
registerPage({
id: "kounis-syndrome",
title: "Kounis syndrome (allergic acute coronary syndrome)",
subtitle: "An acute coronary syndrome triggered by mast-cell activation during an allergic or anaphylactic reaction (drugs, contrast, insect stings, foods) (recalled triggers). Types (via search summary): Type I: vasospasm in normal coronaries; Type II: plaque rupture/thrombosis in pre-existing CAD; Type III: stent thrombosis with eosinophil/mast-cell infiltration; Management (via search summary): tailored to type, combining treatment of the allergy with revascularisation and antiplatelets. Adrenaline remains essential for anaphylaxis but can worsen ischaemia, so use it carefully (IM, avoid IV boluses). Recalled: use nitrates and calcium-channel blockers for vasospasm if BP allows; avoid beta-blockers (unopposed alpha spasm, weaker evidence); opioids may release histamine (prefer fentanyl); measure tryptase; follow ACS pathway for type II/III. Evidence is mostly case reports.",
age: "Adults", specs: ["cardio","emerg"],
keywords: ["Kounis syndrome","allergic acute coronary syndrome","anaphylaxis chest pain ST elevation","coronary vasospasm allergy","mast cell activation myocardial infarction","stent thrombosis allergic","contrast reaction ACS","bee sting myocardial infarction","adrenaline caution ischaemia","tryptase troponin","avoid beta-blockers allergic angina","nitrates calcium channel blocker spasm"],
related: ["anaphylaxis-adult","acs-adult","perioperative-anaphylaxis","inoca-minoca","angina-adult","takotsubo-cardiomyopathy","penicillin-allergy","ecg-interpretation","food-allergy","anaphylaxis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chest pain, ischaemic ECG changes or rising troponin during an allergic reaction suggests Kounis syndrome — treat anaphylaxis (IM adrenaline is still needed, but avoid IV boluses), treat vasospasm with nitrates if blood pressure allows, follow the ACS pathway with angiography for suspected thrombosis or stent thrombosis, avoid beta-blockers, and measure tryptase.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Allergy.</p></div>
<div><h4>Type I</h4><p>Spasm.</p></div>
<div><h4>Type II</h4><p>Plaque/thrombus.</p></div>
<div><h4>Type III</h4><p>Stent thrombosis.</p></div>
<div><h4>Adrenaline</h4><p>IM, careful.</p></div>
<div><h4>Avoid</h4><p>Beta-blockers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bee/hornet stings and drug reactions are common triggers; ECG and troponin at district hospitals; angiography at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably under-recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Histamine, leukotrienes, tryptase → spasm, plaque erosion, platelet activation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adrenaline dosing; beta-blocker avoidance evidence.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Urticaria, hypotension, bronchospasm with chest pain, ECG changes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Takotsubo, adrenaline-induced ischaemia, primary ACS, myocarditis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG serial, troponin, tryptase (1–2 h), echo, angiography.</li></ul>
` },

{ id: "staging", title: "Kounis tool", html: `
<p>Enter details: the tool types and guides.</p>
<div class="calc" data-calc="kouniscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Allergy + coronary treatment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("hydrocortisone_iv")}; ${dr("cetirizine")}; ${dr("gtn")}; ${dr("aspirin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Stent patients: type III — urgent angiography.</li><li>Perioperative: anaesthetic agents, antibiotics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ST elevation after IV antibiotic", "Treat anaphylaxis + cath lab"],["Hypotension + spasm", "Fluids, IM adrenaline; nitrates once BP OK"],["Stented patient + sting", "Type III — antiplatelets, angiography"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>MI, arrhythmia, cardiac arrest.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Allergy testing; avoid trigger; adrenaline auto-injector.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Allergy + chest pain/ECG change", [F.s("Treat anaphylaxis; ECG, troponin, tryptase"), F.a, F.d("Known CAD/stent or STEMI?"), F.b([["Yes", F.e("ACS pathway (type II/III)")], ["No", F.e("Type I: vasodilators, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["IV adrenaline bolus", "Worse ischaemia", "IM route"],["Beta-blocker", "Worse spasm", "Avoid"],["Missing allergy", "Recurrence", "Ask about triggers"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "ACS triggered by allergy.")}
${qa("Intern/MO", "Type with normal coronaries?", "Type I.")}
${qa("Specialist", "Drug class to avoid?", "Beta-blockers.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kounis syndrome systematic review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11941540/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Kounis case series (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11818091/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Allergy-associated MI report (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8781167/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, management, adrenaline", "<span class='warn'>Search summary</span>", "Reviews"],["Beta-blocker, opioid", "<span class='warn'>Recalled</span>", "Weak evidence"],["Calculator", "<span class='pass'>Tested</span>", "kouniscalc"]], "qc")}
` }
]
});
