/* Pulmonary hypertension — adults. NEW page (batch N-16, 4 Dec 2026, session f75a768b).
   Sources read directly: Humbert M, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Respir J
   2023;61:2200879 (free full text, read 4 Dec 2026: haemodynamic definition — PH mPAP >20 mmHg; pre-capillary PAWP ≤15 and PVR >2 WU; isolated
   post-capillary PAWP >15, PVR ≤2; combined PAWP >15, PVR >2; exercise PH mPAP/CO slope >3; TRV >2.8 m/s may suggest PH but cannot alone
   determine it — other RV variables define echo probability; clinical groups 1 PAH (idiopathic, heritable, drugs/toxins, CTD, HIV, portal
   hypertension, CHD, schistosomiasis), 2 left heart disease, 3 lung disease/hypoxia (incl. high altitude), 4 pulmonary artery obstruction (CTEPH),
   5 unclear/multifactorial (haematological, systemic, metabolic, CKD); PAH incidence ~6/million; vasoreactivity testing → high-dose CCB only in
   responders; low/intermediate-risk PAH → initial ERA + PDE5i combination; long-term O2 if PaO2 <8 kPa; correct iron deficiency; anticoagulation not
   generally recommended in PAH; avoid pregnancy in PAH with contraceptive counselling; after PE — evaluate persistent dyspnoea for CTEPH, refer
   mismatched perfusion defects after 3 months of anticoagulation). NEML 2025: furosemide, spironolactone, warfarin, nifedipine SR, amlodipine,
   oxygen; no sildenafil/tadalafil/ERA found. Echo probability bands (TRV ≤2.8, 2.9–3.4, >3.4) and WHO functional class are standard — marked.
   Covers remaining-list item 'Pulmonary hypertension (adult)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pulmonary-hypertension",
title: "Pulmonary Hypertension — Adults",
subtitle: "Breathlessness out of proportion, fainting on effort, oedema and a loud P2: echo for raised right-sided pressures, find the cause (left heart, lung/hypoxia/altitude, clot, connective tissue, HIV, liver), treat that cause and refer suspected PAH or CTEPH",
age: "Adult", specs: ["cardio", "resp", "medicine"],
keywords: ["pulmonary hypertension", "pulmonary arterial hypertension", "PAH", "CTEPH", "chronic thromboembolic pulmonary hypertension", "cor pulmonale", "right heart failure", "tricuspid regurgitation velocity", "high altitude pulmonary hypertension", "COPD pulmonary hypertension", "sildenafil", "Eisenmenger", "mPAP 20"],
related: ["hf-adult", "copd-adult", "altitude-adult", "vte-adult", "rhd-adult", "valvular-heart-disease", "osa-adult", "ild-adult", "chd-child", "cirrhosis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">PH is a mean pulmonary artery pressure &gt;20 mmHg at right-heart catheterisation. Most cases are <b>secondary</b> — left heart disease (group 2) or lung disease/hypoxia (group 3); true PAH is rare ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Unexplained exertional breathlessness, fatigue, syncope, chest pain, ankle oedema, raised JVP, loud P2 ${r(1)} ${LB.exp("SIGNS STANDARD")}.</p></div>
<div><h4>Screen</h4><p>Echo: TRV &gt;2.8 m/s may suggest PH, with RV signs; ECG, CXR, BNP ${r(1)}.</p></div>
<div><h4>Find the group</h4><p>Left heart/valves, COPD/ILD/OSA/altitude, chronic clots (V/Q), CTD, HIV, liver disease, congenital heart disease ${r(1)}.</p></div>
<div><h4>Treat</h4><p>The cause; oxygen if PaO2 &lt;8 kPa; diuretics; refer suspected PAH/CTEPH to a PH centre ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High-altitude residence, COPD from biomass smoke, rheumatic valve disease and unrepaired congenital heart disease are important local causes ${r(1)} ${LB.loc()}. PAH drugs (sildenafil, tadalafil, bosentan) were not found on the NEML; right-heart catheterisation needs referral ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Definitions and groups", html: `
${tbl(["Haemodynamic type", "Definition (ESC/ERS 2022)"], [
["Pulmonary hypertension", "mPAP &gt;20 mmHg " + r(1)],
["Pre-capillary", "PAWP ≤15 mmHg and PVR &gt;2 WU " + r(1)],
["Isolated post-capillary", "PAWP &gt;15 mmHg, PVR ≤2 WU " + r(1)],
["Combined post- and pre-capillary", "PAWP &gt;15 mmHg, PVR &gt;2 WU " + r(1)]
])}
${tbl(["Group", "Examples"], [
["1 PAH", "Idiopathic, heritable, drugs/toxins, connective tissue disease, HIV, portal hypertension, congenital heart disease, schistosomiasis " + r(1)],
["2 Left heart disease", "HFpEF, HFrEF, valve disease " + r(1)],
["3 Lung disease / hypoxia", "COPD, ILD, sleep-disordered breathing, high altitude " + r(1)],
["4 Pulmonary artery obstruction", "CTEPH after pulmonary embolism " + r(1)],
["5 Unclear/multifactorial", "Haematological (e.g. haemolytic anaemias), systemic, metabolic, CKD " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("PH", [F.s("Raised left-sided pressure, hypoxic vasoconstriction, vessel remodelling or clot"), F.a, F.s("Rising pulmonary pressure"), F.a, F.e("Right ventricular hypertrophy → right heart failure")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "ESC/ERS 2022", "Local reality", "This guide"], [
["PAH therapy", "ERA + PDE5i initial combination (low/intermediate risk)", "Drugs not on NEML", "Refer; treat causes and supportive care " + r(1) + " " + LB.loc()],
["Diagnosis", "Right-heart catheterisation", "Not local", "Echo probability + cause search; refer " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Progressive exertional breathlessness, fatigue, exertional chest pain or syncope ${LB.exp("STANDARD")}.</li>
<li>Right heart failure: raised JVP, hepatomegaly, ascites, ankle oedema; loud P2, RV heave, TR murmur ${LB.exp("STANDARD")}.</li>
<li>Clues to cause: orthopnoea (left heart), clubbing/crackles (ILD), snoring (OSA), Raynaud/skin thickening (CTD), prior DVT/PE (CTEPH), cyanosis since childhood (Eisenmenger) ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 54-year-old yak herder from Lunana (above 4000 m) has increasing breathlessness and swollen ankles; SpO2 84%, raised JVP, loud P2. Echo: TRV 3.6 m/s, dilated RV, normal LV. <b>PH probably group 3 (high altitude/hypoxia)</b>: oxygen, diuretics, check for COPD/OSA, consider relocation to lower altitude, refer for confirmation ${r(1)} ${LB.exp("STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Heart failure (left)", "Orthopnoea, LV dysfunction " + P("hf-adult", "Heart failure")],
["COPD / ILD", "Spirometry, CT " + P("copd-adult", "COPD") + " " + P("ild-adult", "ILD")],
["Pulmonary embolism (acute)", "Sudden, D-dimer, CTPA " + P("vte-adult", "VTE")],
["Constrictive pericarditis", "Kussmaul sign, calcification " + P("pericarditis-adult", "Pericarditis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Echocardiography: TRV with RV size/function, septal flattening, IVC; probability low (TRV ≤2.8 without other signs), intermediate (2.9–3.4), high (&gt;3.4) ${r(1)} ${LB.exp("PROBABILITY BANDS STANDARD")}.</li>
<li>ECG, CXR, BNP/NT-proBNP, oxygen saturation/ABG, spirometry and diffusion ${r(1)}.</li>
<li>V/Q scan to exclude CTEPH; CT chest; HIV, liver tests, autoantibodies; sleep study if OSA suspected ${r(1)}.</li>
<li>Right-heart catheterisation at a PH centre to confirm and classify ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "PH probability and group helper", html: `<div class="calc" data-calc="phprob"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All groups ${r(1)}</h3>
<ul>
<li>Treat the cause: optimise heart failure/valve disease; treat COPD, ILD, OSA; descend from altitude where possible.</li>
<li>Long-term oxygen if PaO2 &lt;8 kPa (60 mmHg).</li>
<li>Diuretics for fluid overload (${dr("furosemide")}, ${dr("spironolactone")}); correct iron deficiency.</li>
<li>Supervised exercise; vaccinations; avoid pregnancy in PAH (contraception counselling).</li>
</ul>
<h3>Group 1 PAH (specialist) ${r(1)}</h3>
<ul>
<li>Vasoreactivity test → high-dose calcium-channel blocker only for responders.</li>
<li>Low/intermediate risk: initial combination of an endothelin-receptor antagonist + PDE5 inhibitor (e.g. ambrisentan + tadalafil); prostacyclin pathway drugs for higher risk.</li>
<li>Anticoagulation not generally recommended in PAH.</li>
</ul>
<h3>Group 4 CTEPH ${r(1)}</h3>
<ul><li>Lifelong anticoagulation; refer for pulmonary endarterectomy/balloon angioplasty/riociguat; evaluate persistent breathlessness after PE.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("furosemide"), "Fluid overload " + r(1), "Listed"],
[dr("spironolactone"), "Fluid overload " + LB.exp("STANDARD"), "Listed"],
["Oxygen", "PaO2 &lt;8 kPa " + r(1), "Listed"],
[dr("warfarin"), "CTEPH " + r(1), "Listed"],
[dr("nifedipine"), "Vasoreactive PAH only (specialist) " + r(1), "20 mg SR"],
[dr("sildenafil", "Sildenafil / tadalafil"), "PAH (specialist) " + r(1), "Not found on NEML"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy:</b> PAH carries very high maternal risk — advise against pregnancy, specialist care ${r(1)}.</li><li><b>Congenital heart disease (Eisenmenger):</b> cyanosis, polycythaemia — specialist ${P("chd-child", "Congenital heart disease")}.</li><li><b>High-altitude residents:</b> chronic mountain sickness overlap ${P("altitude-adult", "Altitude")} ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Breathless 4 months after PE", "Evaluate for CTEPH (echo, V/Q) " + r(1)],
["Young woman, syncope on stairs, normal lungs", "Suspect PAH — echo, refer urgently " + LB.exp("STANDARD")],
["COPD with oedema", "Oxygen if hypoxic, diuretics, COPD optimisation " + P("copd-adult", "COPD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Right heart failure, arrhythmia, syncope, sudden death, haemoptysis ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>PH centre follow-up with risk assessment; local monitoring of weight, oedema, oxygen ${r(1)} ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unexplained breathlessness / RV failure", [F.s("Echo (TRV + RV signs), ECG, BNP, SpO2"), F.a, F.d("Intermediate/high probability?"), F.a, F.b([["Yes", F.s("Look for left heart, lung/hypoxia/altitude, V/Q for CTEPH, CTD/HIV/liver")], ["No", F.s("Other causes of breathlessness")]]), F.a, F.e("Treat cause; O2/diuretics; refer suspected PAH/CTEPH")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing PH on TRV alone", "Over/under-diagnosis", "Use RV signs; confirm by catheter " + r(1)],
["Missing CTEPH after PE", "Treatable cause missed", "V/Q scan " + r(1)],
["Starting PAH drugs in left heart disease", "Harm", "Specialist classification first " + LB.exp("STANDARD")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Current haemodynamic definition of PH?", "Mean pulmonary artery pressure >20 mmHg.")}
${qa("Intern/MO", "Commonest causes?", "Left heart disease (group 2) and lung disease/hypoxia (group 3).")}
${qa("Registrar", "Test to exclude CTEPH?", "Ventilation/perfusion (V/Q) scan.")}
${qa("Specialist", "Initial therapy for low/intermediate-risk PAH?", "Combination of an endothelin-receptor antagonist and a PDE5 inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Humbert M, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Respir J 2023;61(1):2200879. doi:10.1183/13993003.00879-2022. <a href="https://publications.ersnet.org/content/erj/61/1/2200879" target="_blank" rel="noopener">ersnet.org (free)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["ESC/ERS 2022", "<span class='pass'>Read</span>", "Free full text"], ["Echo probability bands, signs", "<span class='unv'>Standard</span>", "Marked (table was an image)"]], "qc")}` }
]
});
})();
