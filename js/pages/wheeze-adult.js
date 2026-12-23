/* Wheeze in adults: approach — NEW (batch N-246, 22 Dec 2026). Related: asthma-adult, copd-adult, hf-adult, anaphylaxis-adult, bronchiectasis-adult, eosinophilic-lung-disease, inducible-laryngeal-obstruction, lung-cancer-adult, foreign-body-aspiration, breathlessness-approach. Sources: no search run for this topic this batch — content recalled from GINA 2024 (asthma diagnosis and acute severity), BTS/SIGN/NICE 2024 asthma guideline (objective tests: spirometry, FeNO, PEF), GOLD 2025 (COPD diagnosis), Resuscitation Council UK anaphylaxis 2021, marked. Calculator: wheezecalc. */
registerPage({
id: "wheeze-adult",
title: "Wheeze in adults: approach",
subtitle: "Wheeze is a high-pitched, usually expiratory, musical sound from narrowed intrathoracic airways. \"All that wheezes is not asthma.\" Diffuse, variable wheeze: Asthma: episodic, triggers, diurnal variation, atopy. Confirm with spirometry reversibility (FEV₁ rise of 12% and 200 mL or more), FeNO, peak flow variability; COPD: smoker or biomass exposure, FEV₁/FVC under 0.7 after bronchodilator; Cardiac asthma (pulmonary oedema: crackles, raised JVP, BNP); Anaphylaxis (urticaria, hypotension, angioedema: IM adrenaline); Bronchiectasis, eosinophilic lung disease (EGPA, ABPA), parasitic (Löffler: South Asia), drug-induced (beta-blockers, NSAIDs, aspirin-exacerbated respiratory disease); Fixed or localised wheeze (monophonic, same site): tumour or endobronchial obstruction, foreign body, extrinsic compression. Do CXR and CT, and bronchoscopy. Stridor or inspiratory noise suggests an upper airway cause: inducible laryngeal obstruction, tracheal stenosis, goitre, laryngeal tumour. A flow-volume loop helps. Assess severity in acute wheeze (GINA/BTS): Life-threatening: SpO₂ under 92%, PEF under 33%, silent chest, exhaustion, altered consciousness, normal or high PaCO₂; Acute severe: PEF 33–50%, RR 25 or more, HR 110 or more, cannot complete sentences; Treatment: oxygen to target, nebulised salbutamol plus ipratropium, prednisolone 40–50 mg for 5 days, IV magnesium for severe asthma, and antibiotics if an infective COPD exacerbation. Treat the cause (diuretic in oedema, adrenaline in anaphylaxis). Chronic: confirm the diagnosis objectively before lifelong inhalers. Smoking and biomass cessation.",
age: "Adults", specs: ["resp","medicine","emerg"],
keywords: ["wheeze adult","all that wheezes is not asthma","asthma vs COPD","cardiac asthma","monophonic fixed wheeze tumour","stridor vs wheeze","inducible laryngeal obstruction","acute severe asthma criteria","life-threatening asthma","spirometry reversibility 12% 200 mL","FeNO","eosinophilic lung disease"],
related: ["asthma-adult","copd-adult","hf-adult","anaphylaxis-adult","bronchiectasis-adult","eosinophilic-lung-disease","inducible-laryngeal-obstruction","lung-cancer-adult","foreign-body-aspiration","breathlessness-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Not all wheeze is asthma: diffuse variable wheeze — asthma, COPD, pulmonary oedema, anaphylaxis; fixed monophonic wheeze — tumour or foreign body (CT/bronchoscopy); inspiratory noise — upper airway; assess acute severity (SpO₂, PEF, speech, silent chest) and confirm chronic diagnoses objectively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Variable</h4><p>Asthma.</p></div>
<div><h4>Smoker</h4><p>COPD.</p></div>
<div><h4>Crackles, JVP</h4><p>Cardiac.</p></div>
<div><h4>Fixed, focal</h4><p>Tumour/FB.</p></div>
<div><h4>Silent chest</h4><p>Life-threatening.</p></div>
<div><h4>Confirm</h4><p>Spirometry.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Biomass smoke exposure (wood stoves) causes COPD in non-smoking women in rural Bhutan; peak flow meters are available widely — spirometry at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pattern and context point to the cause ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Turbulent flow through narrowed airways (bronchospasm, oedema, mucus, mass).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>FeNO vs spirometry first-line for asthma diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Timing, triggers, smoking, orthopnoea, urticaria, unilateral signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma, COPD, oedema, anaphylaxis, tumour, FB, ILO, bronchiectasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PEF, SpO₂, ABG if severe, CXR.</li><li>Spirometry, FeNO, eosinophils, BNP, CT.</li></ul>
` },

{ id: "staging", title: "Wheeze tool", html: `
<p>Enter observations: the tool grades severity and suggests causes.</p>
<div class="calc" data-calc="wheezecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute bronchodilators and steroids.${r(1)}</li><li>Treat cause.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("ipratropium")}; ${dr("prednisolone")}; ${dr("magnesium_sulfate")}; ${dr("adrenaline_im")}; ${dr("furosemide")}; ${dr("budesonide_formoterol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat asthma as usual.</li><li>Older smokers: overlap and cardiac causes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Older adult, wheeze, crackles, orthopnoea", "Cardiac asthma — diuretic"],["Persistent focal wheeze, haemoptysis", "CT, bronchoscopy"],["Wheeze + urticaria after food", "Anaphylaxis — IM adrenaline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, death in acute asthma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Objective diagnosis; inhaler technique; action plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wheeze", [F.s("Severity check"), F.a, F.d("Diffuse and variable?"), F.b([["Yes", F.e("Asthma/COPD/oedema/anaphylaxis")], ["No", F.e("Fixed: CT, bronchoscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling all wheeze asthma", "Missed tumour/HF", "Objective tests"],["Missing silent chest", "Death", "Severity criteria"],["Beta-blocker in asthma", "Bronchospasm", "Review drugs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Fixed monophonic wheeze?", "Localised obstruction.")}
${qa("Intern/MO", "Life-threatening asthma signs?", "SpO₂ &lt; 92%, PEF &lt; 33%, silent chest.")}
${qa("Specialist", "Reversibility criterion?", "FEV₁ ↑ ≥ 12% and ≥ 200 mL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GINA 2024 report (recalled, not searched). <a href="https://ginasthma.org/reports/" target="_blank" rel="noopener">GINA</a></li>
<li id="ref-2">BTS/NICE/SIGN 2024 asthma guideline (recalled). <a href="https://www.nice.org.uk/guidance/ng245" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">GOLD 2025 report (recalled). <a href="https://goldcopd.org/" target="_blank" rel="noopener">GOLD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Differential, severity, diagnostics", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "wheezecalc"]], "qc")}
` }
]
});
