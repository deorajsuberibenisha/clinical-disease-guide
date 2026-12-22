/* Acute breathlessness — approach in adults — NEW (batch N-138, 22 Dec 2026). Related: hf-adult, vte-adult, pneumothorax-adult, asthma-adult, copd-adult, pneumonia-adult, acs-adult, anaphylaxis-adult, oxygen-therapy, anaemia-adult. Sources (search summaries): BMJ Best Practice Assessment of dyspnoea (life-threatening causes; BNP in first bloods if possible new HF); Br J Hosp Med review (causes: pulmonary oedema, PE, pneumothorax, asthma, airway obstruction, panic); PMC review (ABC first, ECG + CXR + bloods early); NHS England adult breathlessness pathway; RCEMLearning breathlessness. Marked: thresholds, Bhutan availability. Calculator: sobwork. */
registerPage({
id: "breathlessness-approach",
title: "Acute breathlessness — approach in adults",
subtitle: "Start with airway, breathing and circulation; the dangerous causes are heart failure, pulmonary embolism, pneumothorax, severe asthma/COPD, pneumonia, ACS, tamponade and airway obstruction. ECG, chest X-ray, oxygen saturation and BNP where available find most of them.",
age: "Adults", specs: ["emerg","medicine","resp"],
keywords: ["breathlessness","dyspnoea","shortness of breath","SOB","acute dyspnoea","difficulty breathing"],
related:["hf-adult","vte-adult","pneumothorax-adult","asthma-adult","copd-adult","pneumonia-adult","acs-adult","anaphylaxis-adult","oxygen-therapy","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Assess <b>airway, breathing and circulation first</b>, correct life-threatening problems, then find the cause. ECG and chest X-ray should be done early.${r(1,2)}</p>
<div class="glance">
<div><h4>ABC</h4><p>SpO₂, RR, BP.</p></div>
<div><h4>Oxygen</h4><p>Target 94–98% (88–92% COPD).</p></div>
<div><h4>ECG</h4><p>ACS, arrhythmia.</p></div>
<div><h4>CXR</h4><p>Oedema, pneumothorax.</p></div>
<div><h4>BNP</h4><p>Heart failure.</p></div>
<div><h4>PE</h4><p>Wells, D-dimer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Pulse oximetry, ECG and chest X-ray are available at district hospitals; BNP and CT pulmonary angiography mainly at referral hospitals ${LB.loc()}. At high altitude, consider high-altitude pulmonary oedema (see altitude-adult) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["System", "Acute causes"], [["Cardiac", "Acute heart failure, ACS, arrhythmia, tamponade, valve disease"],["Pulmonary", "Asthma, COPD exacerbation, pneumonia, pneumothorax, PE, ARDS"],["Airway", "Anaphylaxis, foreign body, epiglottitis"],["Other", "Anaemia, metabolic acidosis (DKA), sepsis, panic, neuromuscular weakness"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Breathlessness arises from hypoxaemia, hypercapnia, increased work of breathing, stiff lungs (oedema), or acidosis driving ventilation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BNP is advised early when new heart failure is possible (BMJ Best Practice);${r(1)} its availability varies. Point-of-care lung ultrasound helps but depends on skill ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Onset: sudden (PE, pneumothorax, anaphylaxis) vs hours–days (pneumonia, HF).</li><li>Chest pain, fever, cough, wheeze, orthopnoea, leg swelling.</li><li>Danger signs: SpO₂ &lt; 92%, RR &gt; 30, silent chest, confusion, hypotension, inability to speak.</li><li>Examine: wheeze, crackles, absent breath sounds, raised JVP, stridor.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Orthopnoea, crackles, raised JVP", "Heart failure"],["Sudden, pleuritic pain, leg swelling", "PE"],["Unilateral absent breath sounds, hyperresonance", "Pneumothorax"],["Wheeze, known asthma", "Asthma"],["Fever, focal crackles", "Pneumonia"],["Kussmaul breathing, high glucose", "DKA"],["Stridor, urticaria", "Anaphylaxis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SpO₂, ECG, chest X-ray, blood gas if severe.${r(2)}</li><li>FBC, U&amp;E, glucose, troponin, BNP (if HF possible), D-dimer only with low PE probability.</li><li>Echo, CTPA as indicated.</li></ul>
` },

{ id: "staging", title: "Triage tool", html: `
<p>Enter vital signs and features: the tool flags danger and likely causes (sources above; thresholds expert).</p>
<div class="calc" data-calc="sobwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sit up; oxygen to target 94–98% (88–92% if CO₂ retention risk) — see oxygen-therapy.</li><li>Treat the cause: nebulised bronchodilator, diuretic, decompression, antibiotics, anticoagulation.</li><li>Call for senior help early if danger signs.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("salbutamol")} nebulised for wheeze; ${dr("furosemide")} for pulmonary oedema; ${dr("adrenaline_im")} for anaphylaxis; ${dr("ceftriaxone")} for severe pneumonia per local protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: PE and peripartum cardiomyopathy.</li><li>Older adults: silent MI, HF, aspiration.</li><li>HIV: Pneumocystis pneumonia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man, 70, breathless at night, crackles, SpO₂ 88%", "Oxygen, sit up, furosemide, ECG, CXR"],["Woman, 28, sudden breathlessness after long bus journey", "Wells score; CTPA or empirical anticoagulation"],["Tall young man, sudden pain and breathlessness", "CXR for pneumothorax"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, arrest; delay in treating PE or tension pneumothorax is fatal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Depends on cause; chronic breathlessness needs spirometry, echo, Hb.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute breathlessness", [F.s("ABC, SpO₂, oxygen"), F.a, F.e("ECG, CXR, bloods (BNP, troponin)"), F.a, F.d("Cause found?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("Consider PE, echo, senior review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-flow oxygen in CO₂ retainers", "Hypercapnia", "Target 88–92%"],["Missing PE because CXR normal", "Death", "Wells score"],["Calling it anxiety too early", "Missed serious cause", "Exclude organic causes first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First step?", "Airway, breathing, circulation assessment.")}
${qa("Intern/MO", "Two early tests?", "ECG and chest X-ray.")}
${qa("Specialist", "When BNP?", "When new acute heart failure is possible.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BMJ Best Practice. Assessment of dyspnoea — diagnosis recommendations (via search summary). <a href="https://bestpractice.bmj.com/topics/en-gb/3000107/diagnosis-recommendations" target="_blank" rel="noopener">bestpractice.bmj.com</a></li>
<li id="ref-2">Review of acute breathlessness assessment (PMC8035660) and Br J Hosp Med acute breathlessness review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8035660" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NHS England. Adult breathlessness pathway (pre-diagnosis). <a href="https://www.england.nhs.uk/long-read/adult-breathlessness-pathway-pre-diagnosis-diagnostic-pathway-support-tool/" target="_blank" rel="noopener">england.nhs.uk</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Best Practice/reviews", "<span class='warn'>Search summary</span>", "Causes, tests"],["Thresholds", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sobwork"]], "qc")}
` }
]
});
