/* Interstitial lung disease (incl. idiopathic pulmonary fibrosis, hypersensitivity pneumonitis) — adults. NEW page (batch N-16, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: NICE CG163 Idiopathic pulmonary fibrosis in adults (2013, updated 2017; recommendations 1.1–1.6: features — age >45,
   persistent exertional breathlessness, persistent cough, bilateral inspiratory crackles, clubbing, normal or restrictive spirometry; assess with history,
   bloods to exclude CTD/occupational/drug causes, spirometry + gas transfer, CXR and HRCT; MDT diagnosis; lung function at diagnosis, 6 and 12 months;
   do not use 6MWD for prognosis; pulmonary rehab assessment at diagnosis and every 6–12 months; best supportive care; ambulatory/LTOT assessment; opioids/
   benzodiazepines for breathlessness at rest; opioids for debilitating cough; nintedanib FVC >80% (TA864), pirfenidone/nintedanib FVC 50–80% (TA504/TA379);
   do NOT use ambrisentan, azathioprine, bosentan, co-trimoxazole, mycophenolate, prednisolone, sildenafil or warfarin to modify IPF; NAC benefit uncertain;
   discuss transplant 3–6 months after diagnosis; do not routinely offer mechanical ventilation/NIV for life-threatening respiratory failure in IPF).
   Merck Manual Professional (Jun 2025): ILD overview (prevalence ~75/100 000 Europe/US; causes — rheumatic disease, occupational exposures, drugs; sarcoidosis
   etc.); IPF (men:women 2:1, >50 y, smoking, MUC5B; Velcro crackles, clubbing ~50%; HRCT subpleural reticulation, honeycombing, traction bronchiectasis;
   significant ground-glass/nodules/mosaic suggest alternative; DLCO reduced; median survival ~3–5 y; antifibrotics need LFT monitoring; acute
   exacerbations); hypersensitivity pneumonitis (antigen avoidance; acute — high-dose prednisone 1–2 weeks then taper; chronic — low-dose maintenance,
   steroid-sparing MMF/azathioprine; nintedanib for progressive fibrosis). NEML 2025: prednisolone, omeprazole, morphine, oxygen; no antifibrotic found.
   Bhutan exposure notes (hay/grain, birds, biomass, stone dust) are local context — marked. Covers remaining-list item 'Interstitial lung disease (adult)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ild-adult",
title: "Interstitial Lung Disease — Adults",
subtitle: "Slowly worsening breathlessness, dry cough and fine 'Velcro' crackles: find the cause (connective tissue disease, drugs, birds/hay/dust, sarcoidosis) before labelling idiopathic pulmonary fibrosis; HRCT, oxygen, rehabilitation, avoid futile steroids in IPF",
age: "Adult", specs: ["resp", "medicine", "rheum"],
keywords: ["interstitial lung disease", "ILD", "idiopathic pulmonary fibrosis", "IPF", "pulmonary fibrosis", "usual interstitial pneumonia", "UIP", "honeycombing", "velcro crackles", "hypersensitivity pneumonitis", "extrinsic allergic alveolitis", "farmer's lung", "bird fancier's lung", "nintedanib", "pirfenidone", "silicosis", "CTD-ILD", "sarcoidosis"],
related: ["copd-adult", "pulmonary-hypertension", "ra-adult", "sle-adult", "tb-adult", "hf-adult", "bronchiectasis-adult", "lung-cancer-adult", "palliative-care", "gerd-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ILD is a group of disorders that inflame and scar the lung interstitium. Causes include rheumatic disease, occupational/environmental exposure and drugs; idiopathic pulmonary fibrosis (IPF) is the commonest idiopathic form ${r(2)} ${r(3)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Age &gt;45, persistent exertional breathlessness, persistent cough, bilateral inspiratory crackles, clubbing, normal or restrictive spirometry ${r(1)}.</p></div>
<div><h4>Investigate</h4><p>History of exposures/drugs/CTD, bloods, spirometry + gas transfer, CXR, HRCT ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Remove the cause; oxygen; pulmonary rehabilitation; antifibrotics for IPF (specialist); steroids for hypersensitivity pneumonitis — not to modify IPF ${r(1)} ${r(4)}.</p></div>
<div><h4>Prognosis</h4><p>IPF median survival ~3–5 years; plan early, include palliative care ${r(3)} ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask about hay/grain dust and mouldy fodder (farmer's lung), pigeons/poultry, indoor biomass smoke and stone-cutting/quarry dust ${LB.loc()}. TB and heart failure are common mimics. No antifibrotic was found on the NEML 2025; HRCT and specialist ILD review need referral ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Group", "Examples"], [
["Connective tissue disease", "Rheumatoid arthritis, systemic sclerosis, myositis, SLE, Sjögren " + r(2) + " " + P("ra-adult", "RA") + " " + P("sle-adult", "SLE")],
["Exposure", "Hypersensitivity pneumonitis (birds, mouldy hay), silica, asbestos, coal " + r(2) + " " + r(4)],
["Drugs/radiation", "e.g. methotrexate, amiodarone, nitrofurantoin, bleomycin, radiotherapy " + r(2) + " " + LB.exp("DRUG EXAMPLES STANDARD")],
["Granulomatous", "Sarcoidosis " + r(2)],
["Idiopathic interstitial pneumonias", "IPF (UIP pattern) — commonest; others " + r(3)]
])}
<p>ILD prevalence ~75/100 000 in Europe/US; older age is a risk factor ${r(2)}. IPF affects men:women 2:1, usually &gt;50 years; smoking is the strongest association ${r(3)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Fibrosis", [F.s("Repeated alveolar epithelial injury (smoking, genes, exposures)"), F.a, F.s("Abnormal fibroblast proliferation, collagen"), F.a, F.s("Stiff lungs, poor gas transfer"), F.a, F.e("Hypoxia → pulmonary hypertension, respiratory failure")])} <p>${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Source", "Position"], [
["Steroids in IPF", "NICE CG163", "Do not use prednisolone/azathioprine/warfarin/sildenafil etc. to modify IPF " + r(1)],
["Steroids in HP", "Merck 2025", "Glucocorticoids for acute/subacute; maintenance in chronic " + r(4)],
["Antifibrotic eligibility", "NICE TAs", "Nintedanib FVC &gt;80%; pirfenidone or nintedanib FVC 50–80% " + r(1)],
["N-acetylcysteine", "NICE", "Benefit uncertain " + r(1)]
])}
<p>So the cause matters: a steroid course that helps hypersensitivity pneumonitis is harmful as IPF therapy.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Progressive exertional breathlessness and dry cough over months–years ${r(3)}.</li>
<li>Fine bibasal inspiratory 'Velcro' crackles; clubbing in about half with IPF ${r(3)}.</li>
<li>Late: hypoxia at rest, signs of pulmonary hypertension/right heart failure ${r(3)} ${P("pulmonary-hypertension", "PH")}.</li>
<li>Clues: joint/skin/muscle features (CTD), exposure with symptoms hours after contact (HP), drug history ${r(2)} ${r(4)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 64-year-old ex-smoker has 18 months of breathlessness and dry cough; treated twice for 'bronchitis'. Bibasal Velcro crackles and clubbing; spirometry restrictive. HRCT: subpleural reticulation with honeycombing. No CTD, birds or drug cause → probable IPF: MDT review, rehab, oxygen assessment, discuss antifibrotics and prognosis ${r(1)} ${r(3)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Heart failure", "Orthopnoea, oedema, BNP, echo " + P("hf-adult", "Heart failure")],
["COPD", "Obstructive spirometry, smoke exposure " + P("copd-adult", "COPD")],
["Tuberculosis / post-TB fibrosis", "Upper-zone, cavities, sputum " + P("tb-adult", "TB")],
["Bronchiectasis", "Daily purulent sputum " + P("bronchiectasis-adult", "Bronchiectasis")],
["Lung cancer / lymphangitis", "Weight loss, haemoptysis " + P("lung-cancer-adult", "Lung cancer")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Spirometry and gas transfer (restrictive pattern, low DLCO); oxygen saturation at rest and on walking ${r(1)} ${r(3)}.</li>
<li>Chest X-ray: reticular opacities, lower/peripheral zones ${r(3)}.</li>
<li>HRCT: subpleural reticulation, honeycombing and traction bronchiectasis suggest UIP; marked ground-glass, nodules or mosaic attenuation suggest another diagnosis (e.g. HP) ${r(3)}.</li>
<li>Bloods to exclude alternatives: CTD serology, others as indicated ${r(1)}.</li>
<li>MDT diagnosis; bronchoalveolar lavage/biopsy only if a confident diagnosis cannot be made ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "ILD cause and treatment pathway", html: `<div class="calc" data-calc="ildpath"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All ILD ${r(1)} ${r(3)}</h3>
<ul>
<li>Stop smoking; remove exposures and causative drugs.</li>
<li>Assess for pulmonary rehabilitation at diagnosis and every 6–12 months.</li>
<li>Assess for ambulatory and long-term oxygen; reassess before discharge after admission.</li>
<li>Treat comorbidities (reflux, PH, depression); vaccinations ${LB.exp("VACCINES STANDARD")}.</li>
</ul>
<h3>IPF ${r(1)}</h3>
<ul>
<li>Antifibrotics (specialist): nintedanib (FVC &gt;80% or 50–80%) or pirfenidone (FVC 50–80%); monitor liver tests ${r(3)}.</li>
<li>Do <b>not</b> use prednisolone, azathioprine, mycophenolate, co-trimoxazole, warfarin, sildenafil, bosentan or ambrisentan to modify disease.</li>
<li>Cough: treat reflux/post-nasal drip; opioids if debilitating. Breathlessness at rest: opioids and/or benzodiazepines, palliative care.</li>
<li>Discuss transplant and ventilation outcomes 3–6 months after diagnosis; do not routinely offer mechanical ventilation/NIV for life-threatening respiratory failure.</li>
</ul>
<h3>Hypersensitivity pneumonitis ${r(4)}</h3>
<ul>
<li>Antigen identification and avoidance is the key long-term treatment.</li>
<li>Acute/subacute: high-dose prednisone 1–2 weeks then taper over weeks; chronic: low-dose maintenance, steroid-sparing agents (mycophenolate, azathioprine) by specialist; nintedanib if progressive fibrosis.</li>
</ul>
<h3>CTD-ILD</h3><ul><li>Specialist immunosuppression with rheumatology ${LB.exp("STANDARD")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Oxygen", "Hypoxia " + r(1), "Listed"],
[dr("prednisolone"), "Hypersensitivity pneumonitis, CTD-ILD — not IPF " + r(4) + " " + r(1), "Listed"],
[dr("morphine"), "Debilitating cough / breathlessness at rest " + r(1), "Listed"],
[dr("omeprazole"), "Reflux comorbidity " + r(1), "Listed"],
["Nintedanib", "IPF, progressive fibrosis (specialist) " + r(1) + " " + r(4), "Not found"],
["Pirfenidone", "IPF (specialist) " + r(1), "Not found"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>RA/SLE/scleroderma:</b> screen for ILD if breathless; co-manage ${P("ra-adult", "RA")}.</li><li><b>Pregnancy:</b> significant ILD with hypoxia/PH needs specialist pre-pregnancy counselling ${LB.exp("STANDARD")}.</li><li><b>Altitude residents:</b> hypoxia worse at altitude ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sudden worsening in known IPF", "Look for infection, PE, pneumothorax, heart failure; acute exacerbation carries high mortality " + r(3)],
["Pigeon keeper with breathlessness worse at home", "Suspect HP — remove birds, HRCT, steroids " + r(4)],
["Breathless at rest, end-stage IPF", "Oxygen, opioids, palliative care; not routine ventilation " + r(1) + " " + P("palliative-care", "Palliative care")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Respiratory failure, pulmonary hypertension, acute exacerbation, infection, pneumothorax, VTE, lung cancer ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lung function at diagnosis, 6 and 12 months (sooner if deteriorating); do not use 6-minute walk distance at diagnosis for prognosis ${r(1)}.</li><li>Each visit: oxygen, rehab, smoking, exacerbations, transplant suitability, psychosocial and palliative needs, comorbidities ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Exertional breathlessness + crackles", [F.s("Spirometry, gas transfer, CXR, SpO2 on walking"), F.a, F.s("HRCT + exposure/drug/CTD history and bloods"), F.a, F.b([["Cause found", F.s("Remove exposure/drug; HP → steroids; CTD → rheumatology")], ["No cause, UIP", F.s("Probable IPF → MDT, antifibrotic, no steroids")]]), F.a, F.e("Oxygen, rehab, palliative planning")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics for 'bronchitis' with crackles", "Delayed ILD diagnosis", "Think ILD with Velcro crackles/clubbing " + r(1)],
["Prednisolone for IPF", "No benefit, harm", "NICE: do not use " + r(1)],
["Missing exposure history", "HP progresses", "Ask about birds, hay, moulds, dust " + r(4)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic auscultatory sign of IPF?", "Fine bibasal inspiratory 'Velcro' crackles.")}
${qa("Intern/MO", "Key imaging test?", "High-resolution CT of the thorax.")}
${qa("Registrar", "Should prednisolone be used to slow IPF?", "No — NICE advises against it.")}
${qa("Specialist", "Main long-term treatment of hypersensitivity pneumonitis?", "Antigen avoidance.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Idiopathic pulmonary fibrosis in adults: diagnosis and management (CG163). 2013, updated 2017. <a href="https://www.nice.org.uk/guidance/cg163" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional. Overview of interstitial lung disease. Jun 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/overview-of-interstitial-lung-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Idiopathic pulmonary fibrosis. Jun 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/idiopathic-pulmonary-fibrosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Merck Manual Professional. Hypersensitivity pneumonitis. Jun 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/hypersensitivity-pneumonitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE CG163", "<span class='pass'>Read</span>", "Recommendations 1.1–1.6"], ["Merck ILD/IPF/HP", "<span class='pass'>Read</span>", "Jun 2025"], ["Drug-cause examples, vaccines", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
