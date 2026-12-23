/* Climate change and health — NEW (batch N-224, 22 Dec 2026). Related: heat-illness, dengue-adult, malaria-adult, ge-adult, sam-child, household-air-pollution, spotted-fever-rickettsioses, healthcare-waste-management, mass-casualty-triage, ptsd-adult. Sources (search summaries): WHO Climate change and health fact sheet (current); WHO health topic climate change; WHO Fast facts on climate change and health; WHO Did you know: climate action by health ministers; WHO Europe and AFRO climate change pages; WHO climate-resilient health systems activity; WHO Compendium on health and environment; WHO 2010 fact sheet N°266 (superseded): unequivocal health impacts though scale hard to estimate; increased mortality from heat, malnutrition and disease, pressure on health systems; diarrhoeal diseases, malnutrition, malaria and dengue highly climate-sensitive; greatest impacts in low-income countries; resilient health systems protect populations; infrastructure may be damaged/overwhelmed; impacts determined by vulnerability, resilience and pace of adaptation. 250,000 deaths figure, 4–5% emissions, mitigation, low-carbon care, Bhutan context recalled (not confirmed in results), marked. Calculator: cchcalc. */
registerPage({
id: "climate-change-health",
title: "Climate change and health",
subtitle: "WHO calls climate change the greatest health threat facing humanity, and its health effects are unequivocal. The greatest burden falls on low-income countries, mountain communities, children, older people, outdoor workers, and those with chronic disease. Pathways: Direct: extreme heat (heat stroke, cardiovascular and renal deaths, preterm birth), floods, landslides, storms, wildfires and drought; Ecosystem-mediated: shifting vector-borne disease (dengue, malaria and scrub typhus spreading to higher altitudes), water- and food-borne diarrhoea, crop failure and undernutrition, and air pollution (wildfire smoke, ozone, pollen); Socially mediated: displacement, conflict, mental health effects (eco-anxiety, post-disaster PTSD), loss of livelihoods; WHO has estimated about 250,000 additional deaths a year between 2030 and 2050 from heat, malnutrition, malaria and diarrhoea alone. Health care itself contributes about 4–5% of global greenhouse emissions. Responses: Adaptation through climate-resilient health systems (WHO framework): vulnerability assessment, early warning (heat-health action plans, dengue surveillance), resilient facilities (flood-safe sites, solar power, water security), disaster preparedness, and a trained workforce; Mitigation and co-benefits: active travel, plant-rich diets, clean household energy, reduced fossil fuel air pollution; Low-carbon health care: reduce waste, inhalers (dry powder over pMDI where appropriate), anaesthetic gases (avoid desflurane and nitrous oxide), telemedicine, energy efficiency; Bhutan is carbon-negative, but it faces glacial lake outburst floods (GLOFs), monsoon landslides, and dengue reaching new districts. At the clinic level: heat advice for vulnerable patients (hydration, medicines review for diuretics and anticholinergics), vector control, and prepared emergency plans.",
age: "All ages (public health)", specs: ["ph","medicine"],
keywords: ["climate change health","global warming health effects","heatwave","climate-resilient health systems","vector-borne disease climate","dengue altitude","GLOF","disaster preparedness","health care carbon footprint","eco-anxiety","planetary health","low-carbon healthcare"],
related: ["heat-illness","dengue-adult","malaria-adult","ge-adult","sam-child","household-air-pollution","spotted-fever-rickettsioses","healthcare-waste-management","mass-casualty-triage","ptsd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Climate change worsens heat illness, vector-borne and diarrhoeal disease, undernutrition, disasters and mental health — health systems must adapt (resilience, early warning) and reduce their own emissions.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Heat</h4><p>Deaths, AKI, preterm.</p></div>
<div><h4>Vectors</h4><p>Dengue uphill.</p></div>
<div><h4>Water</h4><p>Diarrhoea, floods.</p></div>
<div><h4>Food</h4><p>Undernutrition.</p></div>
<div><h4>Adapt</h4><p>Resilient systems.</p></div>
<div><h4>Mitigate</h4><p>Low-carbon care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's hazards include glacial lake outburst floods, monsoon landslides cutting off health facilities, and dengue spreading from southern districts to higher altitudes — include these in facility disaster plans ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Climate is a determinant of health ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Heat strain, vector range expansion, water contamination, food insecurity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Projected mortality estimates vary widely.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Heat illness, infections, malnutrition, injuries, mental distress.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — population topic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Surveillance data, heat-health warnings.</li><li>Facility vulnerability assessment.</li></ul>
` },

{ id: "staging", title: "Climate-health tool", html: `
<p>Tick risks: the tool lists patient and facility actions.</p>
<div class="calc" data-calc="cchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Patient-level heat and vector advice.</li><li>Facility resilience.${r(3)}</li><li>Low-carbon practice.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Heat-risk medicines review: ${dr("furosemide")}, ${dr("amitriptyline")}, antipsychotics; ${dr("salbutamol")} dry powder options.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people, infants, pregnant women: heat.</li><li>Outdoor workers: shade, water, rest.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Heatwave, elderly on diuretic", "Review dose, hydration plan"],["Landslide blocks road to BHU", "Pre-positioned stock, referral plan"],["Dengue cases in new district", "Alert, vector control"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Health system disruption, outbreaks, excess mortality.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual facility preparedness review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Climate hazard", [F.s("Identify vulnerable patients"), F.a, F.d("Facility at risk?"), F.b([["Yes", F.e("Resilience/preparedness plan")], ["No", F.e("Surveillance, education")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring heat in medication review", "AKI, falls", "Review"],["No disaster plan", "Service collapse", "Plan, drill"],["Overlooking health-care emissions", "Adds to harm", "Green practice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three pathways?", "Direct, ecosystem-mediated, socially mediated.")}
${qa("Intern/MO", "Heat-risk drugs?", "Diuretics, anticholinergics, antipsychotics.")}
${qa("Specialist", "Low-carbon anaesthesia?", "Avoid desflurane and nitrous oxide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Climate change and health fact sheet (via search summary). <a href="https://www.who.int/News-Room/Fact-Sheets/Detail/Climate-Change-And-Health" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Fast facts on climate change and health (via search summary). <a href="https://www.who.int/publications/m/item/fast-facts-on-climate-change-and-health" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO. Climate-resilient health systems (via search summary). <a href="https://www.who.int/activities/supporting-countries-to-protect-human-health-from-climate-change/climate-resilient-health-systems/3" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Health impacts, LMIC burden, resilience", "<span class='warn'>Search summary</span>", "WHO"],["250,000 deaths, emissions share, mitigation, Bhutan hazards", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cchcalc"]], "qc")}
` }
]
});
