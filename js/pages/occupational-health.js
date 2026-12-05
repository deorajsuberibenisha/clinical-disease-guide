/* Occupational health in primary care — occupational history, lung dust disease (silicosis), noise, prevention hierarchy. NEW page (batch N-25, 4 Dec 2026).
   Sources read 4 Dec 2026 (via web-fetch agent, HTTP 200, paraphrased): WHO/ILO joint news release 17 Sep 2021 (2016 data: ~1.9 million work-related deaths;
   81% NCDs — COPD ~450,000, stroke ~400,000, IHD ~350,000; injuries ~19% (~360,000); long working hours ~750,000 deaths; workplace particulate matter, gases
   and fumes ~450,000; excess burden in South-East Asia and Western Pacific, men, >54 y; prevention specific to each risk; PPE a last resort). Merck Manual
   Professional 'Overview of environmental and occupational pulmonary diseases' (last updated May 2026: dusts/chemicals/gases/fumes → asthma, RADS, toxic
   inhalation, byssinosis, pneumoconioses, hypersensitivity pneumonitis, asbestos pleural disease; ~15% of COPD attributable to occupation; take an
   occupational and environmental history in all patients — industry, tasks, past/current exposures, temporal relation of symptoms to work; control
   hierarchy elimination → substitution → engineering → administrative → PPE; respirators least preferred, need fit testing; surveillance spirometry/
   imaging). Merck 'Silicosis' (May 2026: respirable crystalline silica — mining, quarrying, stone cutting, construction, sandblasting, glass, foundry,
   gemstone, ceramics, engineered stone; chronic (decades), accelerated (5–10 y), acute silicoproteinosis; complications TB, COPD, lung cancer (Group 1
   carcinogen), rheumatic disease; annual TST/IGRA for exposed workers, treat latent TB; CXR upper-zone nodules, PMF; remove from exposure, supportive,
   vaccines, stop smoking; no specific therapy). Merck 'Hearing loss' (Oct 2026: noise >85 dB → gradual loss starting at 4 kHz; protection for >85 dB;
   90 dB/8 h maximum without protection (US standard); noise section partly from tool summary — marked).
   Bhutan context (stone quarrying, road construction, hydropower tunnelling, agriculture/pesticides) is local knowledge — LB.loc. Needlestick/pesticide/
   musculoskeletal content not read — marked; see assault-medicolegal for HIV PEP and poisoning-adult for organophosphates. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "occupational-health",
title: "Occupational Health — Work-Related Disease",
subtitle: "Ask every patient what work they do: dust (silica), fumes, noise, chemicals, long hours and injuries cause almost 2 million deaths a year — remove the exposure, screen silica workers for TB",
age: "Adult", specs: ["ph", "resp", "medicine"],
keywords: ["occupational health", "occupational history", "work-related disease", "silicosis", "stone crusher", "quarry workers", "pneumoconiosis", "occupational asthma", "noise-induced hearing loss", "hierarchy of controls", "PPE", "respirator", "long working hours", "pesticide exposure", "needlestick injury", "workplace injury"],
related: ["copd-adult", "asthma-adult", "ild-adult", "tb-adult", "lung-cancer-adult", "hearing-loss", "poisoning-adult", "assault-medicolegal", "lbp-adult", "carpal-tunnel-adult", "heat-illness", "stroke-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Work-related diseases and injuries caused about 1.9 million deaths in 2016 — mostly COPD, stroke and heart disease, then injuries. Long working hours and workplace dust, gases and fumes were the biggest risks ${r(1)}.</p>
<div class="glance">
<div><h4>Ask</h4><p>Job, tasks, exposures now and before, symptoms better away from work? ${r(2)}</p></div>
<div><h4>Silica</h4><p>Quarrying, stone cutting, tunnelling, construction → silicosis, TB, lung cancer ${r(3)}.</p></div>
<div><h4>Noise</h4><p>Over 85 dB damages hearing (first at 4 kHz) — protection needed ${r(4)}.</p></div>
<div><h4>Prevent</h4><p>Eliminate → substitute → engineer → administrative → PPE (last) ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stone quarrying and crushing, road and hydropower tunnel construction, and agriculture with pesticides are major exposures in Bhutan ${LB.loc()}. Silica-exposed workers with cough or weight loss need TB screening ${r(3)} ${P("tb-adult", "TB")}.</p>`)}
` },

{ id: "overview", title: "Main work-related conditions", html: `
${tbl(["Exposure", "Disease"], [
["Crystalline silica (quarry, stone, tunnel, sandblasting, glass, foundry, ceramics)", "Silicosis; TB; lung cancer; COPD; rheumatic disease " + r(3)],
["Dusts, gases, fumes", "COPD (~15% occupational), occupational asthma, RADS, hypersensitivity pneumonitis " + r(2)],
["Asbestos", "Pleural plaques, asbestosis, mesothelioma " + r(2)],
["Noise", "Noise-induced hearing loss " + r(4) + " " + P("hearing-loss", "Hearing loss")],
["Long working hours", "Stroke, ischaemic heart disease " + r(1)],
["Pesticides", "Organophosphate poisoning " + LB.exp("NOT IN SOURCES") + " " + P("poisoning-adult", "Poisoning")],
["Sharps (health workers)", "HIV/hepatitis exposure " + LB.exp("NOT IN SOURCES") + " " + P("assault-medicolegal", "PEP")]
])}
` },

{ id: "patho", title: "Silicosis", html: `${F.chart("Silica", [F.s("Respirable crystalline silica inhaled"), F.a, F.s("Macrophage injury → fibrotic nodules (upper zones)"), F.a, F.b([["Chronic", F.s("Decades after exposure")], ["Accelerated", F.s("5–10 years of high exposure")], ["Acute", F.s("Weeks–years after intense exposure")]]), F.a, F.e("Progressive massive fibrosis, TB, lung cancer")])} <p>${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Respirators", "Least preferred control; need fit testing; limited protection for silica " + r(2) + " " + r(3)],
["Noise limits", "Protection above 85 dB; US maximum 90 dB for 8 h without protection " + r(4)],
["Silica worker TB screening", "Annual TST or IGRA; treat latent TB " + r(3)]
])}
` },

{ id: "presentation", title: "Occupational history", html: `
<ul>
<li>What is your job? What exactly do you do? What did you do before? ${r(2)}</li>
<li>Exposure to dust, fumes, chemicals, noise, vibration, heat; for how long; protection used? ${r(2)} ${r(3)}</li>
<li>Are symptoms better on days off or holidays? Do co-workers have similar symptoms? ${r(2)} ${LB.exp("CO-WORKER QUESTION")}</li>
</ul>
<h3>The typical patient</h3>
<p>A 42-year-old has worked 15 years at a stone-crushing unit without a mask; he has cough, breathlessness and weight loss. CXR: upper-zone nodules. → Silicosis with possible TB: sputum TB tests, stop exposure, smoking cessation, vaccines, notify/occupational advice ${r(3)} ${P("tb-adult", "TB")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Presentation", "Think of"], [
["Upper-zone nodules + cough", "Silicosis vs TB (often both) " + r(3)],
["Asthma that improves on weekends", "Occupational asthma " + r(2) + " " + P("asthma-adult", "Asthma")],
["Breathlessness in a non-smoker", "Occupational COPD, ILD " + r(2) + " " + P("ild-adult", "ILD")],
["Bilateral high-frequency hearing loss", "Noise-induced " + r(4)]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Chest x-ray (ILO grading) or CT for dust disease; spirometry ${r(2)} ${r(3)}.</li>
<li>TB screening (TST/IGRA; sputum if symptomatic) in silica workers ${r(3)}.</li>
<li>Audiometry for noise exposure (notch at 4 kHz) ${r(4)}.</li>
<li>Peak-flow diary at and away from work for suspected occupational asthma ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Work exposure check", html: `<div class="calc" data-calc="occcheck"></div>` },

{ id: "manage", title: "Management and prevention", html: `
<h3>Patient ${r(3)}</h3>
<ul><li>Remove or reduce exposure; stop smoking; vaccines (pneumococcal, influenza, COVID-19); treat airway obstruction and infections; latent TB treatment in silicosis.</li></ul>
<h3>Workplace — hierarchy of controls ${r(2)}</h3>
<ol><li>Elimination of the hazard.</li><li>Substitution with safer materials.</li><li>Engineering: enclosure, wet cutting/dust suppression, ventilation.</li><li>Administrative: fewer people exposed, shorter exposure.</li><li>PPE (respirators, ear protection) — last resort, fitted properly.</li></ol>
<h3>Surveillance ${r(2)} ${r(3)}</h3><ul><li>Spirometry, chest imaging, annual TB screening for silica workers; audiometry for noise-exposed workers ${r(4)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Treat the resulting disease: ${P("copd-adult", "COPD")}, ${P("asthma-adult", "Asthma")}, ${P("tb-adult", "TB")} (incl. latent TB in silicosis ${r(3)}); vaccines per schedule ${r(3)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Migrant/informal workers:</b> often no protection or surveillance ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Men &gt;54:</b> highest work-related death burden ${r(1)}.</li>
<li><b>Health workers:</b> sharps, TB, violence ${LB.exp("NOT IN SOURCES")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Worker can't afford to leave a dusty job", "Reduce exposure (wet methods, fitted respirator), surveillance, TB screening " + r(2) + " " + r(3)],
["Several quarry workers with TB", "Outbreak/occupational cluster — report, screen co-workers " + P("outbreak-notifiable", "Outbreaks")],
["Farmer collapses after spraying", "Organophosphate poisoning " + P("poisoning-adult", "Poisoning")]
])}
` },

{ id: "complications", title: "Burden", html: `<p>COPD, stroke, heart disease, injuries, silicosis with TB and lung cancer, hearing loss; deaths concentrated in South-East Asia and Western Pacific ${r(1)} ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Exposed workers: periodic spirometry, chest imaging and TB screening (silica), audiometry (noise) ${r(2)} ${r(3)} ${r(4)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Any adult patient", [F.s("Ask job + exposures"), F.a, F.d("Hazardous exposure?"), F.a, F.b([["Yes", F.s("Link symptoms to work; tests (CXR, spirometry, TB, audiometry)")], ["No", F.s("Routine care")]]), F.a, F.e("Reduce exposure (hierarchy of controls) + surveillance")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No occupational history", "Cause missed, exposure continues", "Ask every patient " + r(2)],
["Masks as the only control", "Limited protection", "Engineering controls first " + r(2)],
["Treating silicosis without TB screening", "Missed TB", "TST/IGRA, sputum " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main TB-related risk in silicosis?", "Greatly increased risk of TB — screen annually and treat latent TB.")}
${qa("Intern/MO", "Order of the hierarchy of controls?", "Elimination, substitution, engineering, administrative, PPE.")}
${qa("Registrar", "Which occupational risk factor caused the most deaths (WHO/ILO 2016)?", "Long working hours (~750,000).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO/ILO. Almost 2 million people die from work-related causes each year. News release, 17 Sep 2021. <a href="https://www.who.int/news/item/17-09-2021-who-ilo-almost-2-million-people-die-from-work-related-causes-each-year" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Merck Manual Professional. Overview of environmental and occupational pulmonary diseases. Last updated May 2026.</li>
<li id="ref-3">Merck Manual Professional. Silicosis. Last updated May 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/environmental-pulmonary-diseases/silicosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Merck Manual Professional. Hearing loss (noise). Last updated Oct 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO/ILO release; Merck occupational lung + silicosis", "<span class='pass'>Read</span>", "Via web-fetch agent"], ["Noise thresholds", "<span class='unv'>Partly summary</span>", "Merck hearing loss"], ["Pesticide, sharps, MSK, Bhutan law", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
