/* MERS (Middle East respiratory syndrome coronavirus) — NEW (batch N-394, 22 Dec 2026). Related: covid-19, avian-influenza, influenza, ards-adult, isolation-precautions, fever-returned-traveller, travel-medicine, pneumonia-adult, ebola-vhf, psittacosis. Sources (search summaries): WHO MERS-CoV fact sheet; WHO Disease Outbreak News 2025-DON591 (19 cases, 4 deaths, CFR ~37%, France travel cases, health-worker contact assessment, PPE) and 2025-DON560 (cases without camel contact); WHO MERS outbreak toolbox (case definitions, exposure criteria); UKHSA MERS-CoV diagnosis and management of cases and contacts (14-day exposure window). Incubation, clinical features, risk groups, outbreaks, sampling, supportive care, precautions and pilgrim advice recalled, marked. Calculator: merscalc. */
registerPage({
id: "mers",
title: "MERS (Middle East respiratory syndrome coronavirus)",
subtitle: "WHO fact sheet, outbreak toolbox and Disease Outbreak News December 2025; UKHSA guidance (via search summary): in 2025, 19 cases with 4 deaths reported to WHO (CFR about 37% among confirmed cases — overestimates true mortality), plus travel cases in France after Arabian Peninsula travel; exposure window 14 days before onset — contact with dromedary camels or camel products (raw milk), healthcare settings, contact with a case; some recent cases had no camel contact; WHO case definitions — febrile respiratory illness with pneumonia/ARDS plus link to a confirmed case or residence/travel in affected countries with inconclusive testing; laboratory-confirmed infection regardless of symptoms; IPC — early identification, isolation, correct PPE, assessing health-worker contacts. Recalled: incubation about 5 days (2–14); fever, cough, breathlessness, sometimes diarrhoea; severe in older people, diabetes, kidney disease, immunosuppression; hospital outbreaks (Saudi Arabia 2014, South Korea 2015); diagnosis — RT-PCR of lower respiratory samples (sputum, tracheal aspirate) plus nasopharyngeal; no specific antiviral or vaccine; supportive care, ARDS ventilation; avoid routine steroids; airborne + contact precautions for aerosol-generating procedures, single room/negative pressure; notify immediately; Hajj/Umrah pilgrims — advice to avoid camels and raw camel milk.",
age: "Adults (travellers, pilgrims, camel workers, health workers); children rarely severe", specs: ["id","resp","emerg","ph"],
keywords: ["mers","middle east respiratory syndrome","mers-cov","camel flu","coronavirus from camels","hajj pneumonia","umrah respiratory illness","saudi travel pneumonia","camel milk infection"],
related: ["covid-19","avian-influenza","influenza","ards-adult","isolation-precautions","fever-returned-traveller","travel-medicine","pneumonia-adult","ebola-vhf","psittacosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A person with fever and cough or pneumonia within 14 days of being in the Arabian Peninsula (for example after Hajj or Umrah or work in the Gulf), especially with camel contact, raw camel milk, hospital visits there or contact with a case, needs to be isolated straight away and tested for MERS by PCR (deep respiratory samples) — there is no specific treatment or vaccine, so care is supportive, infection control protects staff, and public health must be told immediately.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Arabian Peninsula.</p></div>
<div><h4>Window</h4><p>14 days.</p></div>
<div><h4>Source</h4><p>Camels, hospitals.</p></div>
<div><h4>Do</h4><p>Isolate, PPE.</p></div>
<div><h4>Test</h4><p>PCR (sputum).</p></div>
<div><h4>Notify</h4><p>Immediately.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many workers and pilgrims travel to the Gulf; ask about travel in every febrile respiratory illness at the triage desk, isolate suspected cases with masks and PPE, inform the Royal Centre for Disease Control (RCDC) and the district health officer at once, and send samples through RCDC per national IHR procedures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>More than 2,600 cases since 2012, most in Saudi Arabia; sporadic exported cases (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MERS-CoV (a betacoronavirus) binds DPP4 receptors in the lower airway; dromedary camels are the main reservoir; human spread is limited mainly to close and healthcare contacts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The reported case fatality (about 35–37%) is based on confirmed cases only and probably overestimates true mortality.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever, cough, breathlessness; myalgia, sore throat, diarrhoea or vomiting.</li><li>Rapid progression to pneumonia, ARDS, kidney injury, shock in high-risk people.</li><li>Mild or no symptoms in some (often contacts found by screening).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["COVID-19", "Widespread, test both"],["Influenza / avian influenza", "Season, poultry contact"],["Bacterial pneumonia", "Lobar, responds to antibiotics"],["Legionnaires' disease", "Hotel/water exposure, urinary antigen"],["Meningococcal disease after Hajj", "Rash, meningism"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>RT-PCR on lower respiratory samples (sputum, tracheal aspirate, BAL) plus nasopharyngeal/throat swabs; repeat if negative and suspicion high.</li><li>Chest X-ray/CT; blood count (lymphopenia), kidney and liver tests.</li><li>Test for other pathogens (COVID-19, influenza, bacteria).</li></ul>
` },

{ id: "staging", title: "MERS tool", html: `
<p>Enter days since return and findings: the tool decides whether to isolate and test.</p>
<div class="calc" data-calc="merscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Isolate in a single room (negative pressure for aerosol-generating procedures); contact, droplet and airborne precautions — gown, gloves, eye protection, N95/FFP respirator.${r(1,2)}</li><li>Notify public health immediately; list contacts (household, health workers).</li><li>Supportive care: oxygen, fluids, lung-protective ventilation for ARDS, kidney support.</li><li>Empirical antibiotics for community pneumonia (e.g. ${dr("ceftriaxone")} plus ${dr("azithromycin")}) until other causes excluded; avoid routine steroids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No licensed antiviral or vaccine; investigational agents only in trials.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults, diabetes, chronic kidney/lung disease, immunosuppression: higher mortality.</li><li>Health workers: monitor 14 days after exposure.</li><li>Pilgrims: avoid camels, raw camel milk and undercooked camel meat; hand hygiene.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Returned pilgrim with pneumonia in a crowded ward", "Isolate now, PPE, notify"],["First PCR negative, high suspicion", "Repeat on lower respiratory sample"],["Contact develops fever", "Isolate and test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ARDS, acute kidney injury, multi-organ failure, death; hospital outbreaks.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Contacts monitored for 14 days after last exposure; discharge after clinical recovery and negative PCR per public health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + respiratory illness after Arabian Peninsula travel", [F.s("Exposure within 14 days?"), F.a, F.d("Yes, with pneumonia or contact?"), F.b([["Yes", F.e("Isolate, PPE, PCR, notify")], ["No", F.e("Usual pneumonia care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No travel history at triage", "Hospital outbreak", "Ask travel in all febrile respiratory patients"],["Only upper-airway swab", "False negative", "Lower respiratory sample"],["Nebulising without PPE", "Staff infection", "Airborne precautions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Animal reservoir?", "Dromedary camels.")}
${qa("Intern/MO", "Exposure window?", "14 days before symptom onset.")}
${qa("Specialist", "Best diagnostic sample?", "Lower respiratory tract sample for RT-PCR.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Middle East respiratory syndrome coronavirus — fact sheet and Disease Outbreak News 2025 (via search summary). <a href="https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON591" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">UKHSA. MERS-CoV: diagnosis and management of cases and contacts (via search summary). <a href="https://www.gov.uk/guidance/mers-cov-diagnosis-and-management-of-cases-and-contacts" target="_blank" rel="noopener">GOV.UK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2025 case data, exposure window, case definitions, IPC", "<span class='warn'>Search summary</span>", "WHO/UKHSA"],["Incubation, clinical, sampling, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "merscalc"]], "qc")}
` }
]
});
