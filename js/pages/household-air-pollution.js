/* Household air pollution and health — NEW (batch N-217, 22 Dec 2026). Related: copd-adult, pneumonia-child, lung-cancer-adult, spirometry-interpretation, cataract, tb-adult, smoke-inhalation, burns-child, asthma-adult, tobacco-dependence. Sources (search summaries): WHO household air pollution and health fact sheet (current and archived FS292); WHO AFRO air pollution page; WHO publication B09440; CCAC household air pollution fact sheet; UNDRR; ECHO reproduction of WHO fact sheet; WHO household energy guidance and tools (CHEST) and health risks pages: ~2.9 million deaths/year in 2021 including &gt; 309,000 children under five (older estimates ~4 million); stroke, IHD, COPD, lung cancer; childhood LRI risk almost doubled, 44% of under-5 pneumonia deaths; over a third of premature adult COPD deaths in LMICs; only 78% expected clean cooking access by 2030; strategies — financial support, ventilation/housing design, communication; CHEST toolkit supports WHO indoor air quality guidelines. Fuel users, cataract/TB/LBW, clinical role, LPG vs improved stoves recalled, marked. Calculator: hapcalc. */
registerPage({
id: "household-air-pollution",
title: "Household air pollution and health",
subtitle: "Household air pollution (HAP) comes from burning solid fuels (wood, crop waste, dung, charcoal, coal) and kerosene for cooking, heating and lighting in inefficient stoves or open fires, often in poorly ventilated homes. About 2.1–2.3 billion people still cook with polluting fuels, mainly in Africa and Asia. WHO estimates about 2.9 million deaths a year (2021) attributable to HAP, including over 300,000 children under 5, though estimates have varied over time. Health effects: childhood pneumonia and lower respiratory infection (risk almost doubled, about 44% of under-5 pneumonia deaths), COPD (a major cause in never-smoking women), lung cancer (especially coal), ischaemic heart disease, stroke, cataract, TB, low birthweight and stillbirth, and burns and kerosene poisoning. Women and young children bear most of the exposure. Clinical role: ask every patient with respiratory disease (and every child with pneumonia) about cooking fuel and indoor smoke (\"smoke-exposed COPD\" in non-smokers). Do spirometry in exposed adults with symptoms, treat COPD per GOLD, and counsel on exposure reduction. Interventions: transition to clean fuels (LPG, electricity/induction, biogas, solar), with \"improved\" biomass cookstoves giving smaller benefits. Also ventilation (chimneys, windows, outdoor cooking), keeping children away from the hearth, drying fuel, and policy support (subsidies, WHO CHEST toolkit, WHO indoor air quality guidelines). SDG 7 targets universal clean cooking by 2030, but only about 78% coverage is expected.",
age: "All ages", specs: ["ph","resp","paeds"],
keywords: ["household air pollution","indoor air pollution","biomass smoke","solid fuel cooking","wood smoke COPD","clean cooking","LPG","improved cookstove","childhood pneumonia smoke","kerosene","bukhari smoke","WHO household energy"],
related: ["copd-adult","pneumonia-child","lung-cancer-adult","spirometry-interpretation","cataract","tb-adult","smoke-inhalation","burns-child","asthma-adult","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">~2.9 million deaths/year (2021), including &gt; 300,000 under-5s; HAP almost doubles childhood LRI risk (44% of under-5 pneumonia deaths) and causes a third of premature COPD deaths in LMICs;${r(1,2)} clean fuels (LPG, electricity) are the main fix.</p>
<div class="glance">
<div><h4>Source</h4><p>Wood, dung, kerosene.</p></div>
<div><h4>Children</h4><p>Pneumonia.</p></div>
<div><h4>Women</h4><p>COPD.</p></div>
<div><h4>Also</h4><p>IHD, stroke, cancer.</p></div>
<div><h4>Ask</h4><p>Cooking fuel.</p></div>
<div><h4>Fix</h4><p>Clean fuel, ventilation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Wood-burning bukharis and traditional stoves remain common in rural and high-altitude homes, especially in winter — ask about indoor smoke in COPD and childhood pneumonia, and promote LPG, electric cooking (abundant hydropower) and chimney ventilation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>HAP is a leading environmental health risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PM2.5, carbon monoxide, PAHs → airway inflammation, impaired immunity, systemic inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Death estimates (2.9 vs ~4 million).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Chronic cough, breathlessness, recurrent childhood pneumonia, eye irritation, headache (CO).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tobacco-related COPD, asthma, TB, occupational lung disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Exposure history (fuel, hours, ventilation).</li><li>Spirometry; CXR; CO-oximetry if acute.</li></ul>
` },

{ id: "staging", title: "HAP tool", html: `
<p>Enter exposure: the tool estimates burden and advice.</p>
<div class="calc" data-calc="hapcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat disease (COPD, pneumonia).</li><li>Exposure reduction counselling.${r(3)}</li><li>Advocacy for clean energy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("amoxicillin")} (childhood pneumonia); inhaled therapy per GOLD.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: low birthweight risk.</li><li>Infants carried on back while cooking.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Never-smoker woman with COPD", "Biomass COPD — spirometry, GOLD treatment"],["Child with recurrent pneumonia", "Ask about indoor smoke"],["Charcoal heater in closed room, headache", "CO poisoning — oxygen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>COPD, lung cancer, CVD, cataract, burns, CO poisoning.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review exposure at chronic disease visits.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Respiratory patient", [F.s("Ask cooking/heating fuel"), F.a, F.d("Solid fuel/kerosene indoors?"), F.b([["Yes", F.e("Counsel, spirometry, treat")], ["No", F.e("Other exposures")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only asking about tobacco", "Missed cause", "Ask fuel"],["Assuming improved stove is enough", "Limited benefit", "Clean fuel"],["Ignoring CO", "Deaths", "Ventilation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main pollutant?", "PM2.5 (and CO).")}
${qa("Intern/MO", "Childhood disease most linked?", "Pneumonia.")}
${qa("Specialist", "Most effective intervention?", "Transition to clean fuels.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Household air pollution and health fact sheet (via search summary). <a href="https://www.who.int/en/news-room/fact-sheets/detail/household-air-pollution-and-health" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO AFRO. Air pollution (via search summary). <a href="https://afro.who.int/health-topics/air-pollution" target="_blank" rel="noopener">WHO AFRO</a></li>
<li id="ref-3">WHO. Household energy guidance and tools (CHEST) (via search summary). <a href="https://www.who.int/teams/environment-climate-change-and-health/air-quality-energy-and-health/sectoral-interventions/household-air-pollution/guidance-and-tools" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Deaths, pneumonia/COPD fractions, clean cooking target, interventions", "<span class='warn'>Search summary</span>", "WHO"],["Fuel user numbers, cataract/TB/LBW, clinical role", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hapcalc"]], "qc")}
` }
]
});
