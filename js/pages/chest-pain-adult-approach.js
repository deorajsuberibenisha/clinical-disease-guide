/* Chest pain — approach in adults — NEW (batch N-138, 22 Dec 2026). Related: acs-adult, angina-adult, aortic-aneurysm-dissection, vte-adult, pneumothorax-adult, pericarditis-adult, gerd-adult, chest-wall-pain, anxiety-adult. Sources (search summaries): 2021 AHA/ACC multisociety Guideline for the Evaluation and Diagnosis of Chest Pain (Gulati et al., Circulation 2021, PubMed 34709879) via AHA Top Things to Know, ACC Ten Points and AAFP 2023 practice guideline summary (hs-troponin preferred; repeat 1–3 h; clinical decision pathways incl. HEART; low risk &lt; 1% 30-day MACE needs no urgent testing; "atypical" discouraged; high risk → angiography). HEART score items/points from the original score (Six 2008) — marked expert. Calculator: heartscore. */
registerPage({
id: "chest-pain-adult-approach",
title: "Chest pain — approach in adults",
subtitle: "Describe pain as cardiac, possibly cardiac or non-cardiac (not \"atypical\"). Get an ECG within 10 minutes and high-sensitivity troponin; use a pathway such as HEART to decide who can safely go home.",
age: "Adults", specs: ["cardio","emerg","medicine"],
keywords: ["chest pain","acute chest pain","HEART score","troponin","rule out MI","chest pain pathway"],
related:["acs-adult","angina-adult","aortic-aneurysm-dissection","vte-adult","pneumothorax-adult","pericarditis-adult","gerd-adult","chest-wall-pain","anxiety-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rule out the killers: <b>ACS, aortic dissection, PE, tension pneumothorax, tamponade, oesophageal rupture</b>. High-sensitivity troponin repeated after 1–3 hours plus a decision pathway sorts most patients.${r(1,2)}</p>
<div class="glance">
<div><h4>ECG</h4><p>Within 10 min.</p></div>
<div><h4>Troponin</h4><p>hs, repeat 1–3 h.</p></div>
<div><h4>Pathway</h4><p>HEART.</p></div>
<div><h4>Words</h4><p>Not "atypical".</p></div>
<div><h4>Low risk</h4><p>&lt; 1% MACE.</p></div>
<div><h4>Killers</h4><p>Six to exclude.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ECG is available at district hospitals; troponin (often point-of-care, not high-sensitivity) at regional/national referral hospitals; thrombolysis is the usual reperfusion where PCI is not available — see acs-adult ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Cardiac", "ACS, stable angina, pericarditis, myocarditis, aortic stenosis"],["Vascular", "Aortic dissection, PE"],["Pulmonary", "Pneumothorax, pneumonia, pleurisy"],["GI", "GERD, oesophageal spasm/rupture, peptic ulcer, biliary"],["Musculoskeletal", "Costochondritis, rib fracture"],["Other", "Herpes zoster, panic"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Visceral pain (heart, oesophagus) is poorly localised and may radiate to arm or jaw; pleuritic and chest-wall pain is sharp and localised.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>AHA/ACC prefers high-sensitivity troponin with repeat at 1–3 h;${r(1)} where only conventional troponin exists, repeat at 3–6 h ${LB.exp()}. Pathways (HEART, EDACS, ESC 0/1 h) differ in detail ${r(2)}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Character, radiation, exertional relation, duration, associated sweating/breathlessness.</li><li>Risk factors: diabetes, smoking, hypertension, lipids, family history.</li><li>Tearing pain to back, BP difference between arms: dissection.</li><li>Pleuritic pain, leg swelling: PE.</li><li>Reproducible tenderness does not exclude ACS.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Pressure, exertional, radiating, sweating", "ACS"],["Tearing, back, pulse deficit", "Aortic dissection"],["Pleuritic, hypoxia, tachycardia", "PE"],["Better sitting forward, rub", "Pericarditis"],["Burning, after meals", "GERD"],["Vomiting then pain, surgical emphysema", "Oesophageal rupture"],["Dermatomal, then rash", "Herpes zoster"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG within 10 minutes; repeat with ongoing pain.</li><li>High-sensitivity troponin at presentation and 1–3 h.${r(2)}</li><li>Chest X-ray; D-dimer/CTPA for PE; CT aorta for dissection.</li></ul>
` },

{ id: "staging", title: "HEART score", html: `
<p>History, ECG, Age, Risk factors, Troponin: 0–3 low, 4–6 moderate, 7–10 high (original HEART score ${LB.exp("ORIGINAL SCORE")}). Use only after ACS remains possible and STEMI excluded.</p>
<div class="calc" data-calc="heartscore"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>STEMI: reperfusion now (see acs-adult).</li><li>High risk/positive troponin: admit, antiplatelets, anticoagulation, cardiology.</li><li>Low risk (&lt; 1% 30-day MACE): no urgent cardiac testing needed; outpatient follow-up.${r(1)}</li><li>Treat non-cardiac causes.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Suspected ACS: aspirin 300 mg chewed unless contraindicated; nitrate for pain if BP allows; ${dr("morphine")} only for severe pain (see acs-adult). GERD: ${dr("omeprazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women, older adults and people with diabetes more often present without classic pain — think ACS with breathlessness, fatigue or epigastric pain.</li><li>Cocaine/amphetamine use: vasospasm.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man, 55, smoker, 2 h pressure pain, normal ECG", "Serial troponin + HEART; do not discharge on one test"],["Woman, 40, tearing pain, BP 180/100 right, 130/80 left", "CT aorta; no thrombolysis"],["Young man, sharp pain worse lying, saddle ST elevation", "Pericarditis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed ACS, dissection or PE causes death; thrombolysis in dissection is catastrophic.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Low-risk discharge: safety-net advice, outpatient review, risk factor control.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute chest pain", [F.s("ECG ≤ 10 min"), F.a, F.d("STEMI?"), F.b([["Yes", F.e("Reperfusion")], ["No", F.e("hs-troponin 0 and 1–3 h + HEART; exclude dissection, PE, pneumothorax")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["One normal troponin = discharge", "Missed NSTEMI", "Serial testing"],["Calling pain 'atypical'", "False reassurance", "Cardiac / possibly / non-cardiac"],["Thrombolysing dissection", "Fatal bleeding", "Check pulses, BP both arms, CXR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ECG time target?", "Within 10 minutes.")}
${qa("Intern/MO", "When repeat hs-troponin?", "1–3 hours after the first.")}
${qa("Specialist", "Low-risk definition in the 2021 guideline?", "30-day death/MACE risk &lt; 1%; no urgent testing needed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gulati M et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain. Circulation 2021 (PubMed 34709879) — via AHA "Top things to know" and ACC "Ten points" (search summaries). <a href="https://professional.heart.org/en/science-news/2021-guideline-for-the-evaluation-and-diagnosis-of-chest-pain/top-things-to-know" target="_blank" rel="noopener">heart.org</a></li>
<li id="ref-2">AAFP 2023. Chest pain evaluation: updated guidelines from the AHA/ACC (via search summary). <a href="https://www.aafp.org/afp/2023/0200/practice-guidelines-chest-pain-evaluation" target="_blank" rel="noopener">aafp.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AHA/ACC 2021", "<span class='warn'>Search summary</span>", "Key points"],["HEART points", "<span class='warn'>Expert</span>", "Original score"],["Calculator", "<span class='pass'>Tested</span>", "heartscore"]], "qc")}
` }
]
});
