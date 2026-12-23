/* Inhaler devices and technique — NEW (batch N-265, 22 Dec 2026). Related: asthma-adult, asthma-child, copd-adult, preschool-wheeze, wheeze-adult, spirometry-interpretation, pulmonary-rehab, exercise-induced-bronchoconstriction, oxygen-therapy, bronchiectasis-adult. Sources: no search run for this topic this batch — content recalled from GINA 2024 (inhaler technique checks), GOLD 2025 (device selection), BTS/NICE/SIGN asthma guideline 2024, ERS/ISAM consensus on aerosol delivery (Laube 2011), WHO/Union advice on improvised bottle spacers, NICE patient decision aid on inhalers and climate change, marked. Calculator: inhalercalc. */
registerPage({
id: "inhaler-devices",
title: "Inhaler devices and technique",
subtitle: "Most patients use their inhaler incorrectly (up to 70–90% make at least one error). Poor technique is a major cause of \"uncontrolled\" asthma and COPD. Check technique at every visit before stepping up treatment. Device types: Pressurised metered-dose inhaler (pMDI): needs slow, deep inhalation (3–5 seconds) coordinated with actuation, then a breath-hold of about 10 seconds. A spacer removes the coordination problem and increases lung deposition. With a spacer: one puff at a time, then 5–6 tidal breaths or one slow deep breath. Children under 4 (and very breathless patients) need a spacer with a face mask; Dry powder inhaler (DPI, e.g. Turbuhaler, Accuhaler/Diskus, Ellipta): needs a fast, forceful, deep inhalation (peak inspiratory flow over about 30–60 L/min). Not suitable for young children or for severe acute attacks or very weak patients. Don't exhale into the device; keep it dry; Soft mist inhaler (Respimat): slow inhalation, less coordination needed; Breath-actuated MDI; Nebuliser: for those unable to use other devices. A pMDI with spacer is as effective for acute asthma in most children and adults; pMDI steps: remove cap, shake, breathe out fully away from the device, seal lips, start slow inhalation and press once, keep inhaling slowly and deeply, hold the breath for 10 seconds, wait 30–60 seconds before the next puff. Spacer care: wash monthly in mild detergent, air-dry without rinsing or wiping (reduces static); replace every 6–12 months. Home-made spacer: a 500 mL plastic bottle (WHO, for resource-limited settings). After ICS: rinse the mouth and spit (prevents thrush and dysphonia). Choosing a device: patient ability (inspiratory flow, dexterity, cognition), preference, and the same device type for all inhalers if possible. Consider environmental impact (pMDI propellants are potent greenhouse gases; DPIs have a lower carbon footprint where suitable). Check dose counters; an empty-feeling pMDI may still spray propellant without drug.",
age: "All ages", specs: ["resp","paeds"],
keywords: ["inhaler technique","metered dose inhaler steps","spacer device","dry powder inhaler inspiratory flow","Turbuhaler Accuhaler Ellipta","soft mist inhaler Respimat","nebuliser vs spacer","face mask spacer child","home made bottle spacer","rinse mouth after steroid inhaler","spacer cleaning","inhaler carbon footprint"],
related: ["asthma-adult","asthma-child","copd-adult","preschool-wheeze","wheeze-adult","spirometry-interpretation","pulmonary-rehab","exercise-induced-bronchoconstriction","oxygen-therapy","bronchiectasis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Check inhaler technique before every step-up: pMDI = slow deep breath with actuation + 10-s hold (use a spacer; mask for under-4s); DPI = fast forceful breath (not for young children or severe attacks); rinse after ICS; spacers work as well as nebulisers for most acute attacks; match device to the patient's ability.${r(1,2,3)}</p>
<div class="glance">
<div><h4>pMDI</h4><p>Slow + hold.</p></div>
<div><h4>DPI</h4><p>Fast + deep.</p></div>
<div><h4>Spacer</h4><p>Always helps.</p></div>
<div><h4>&lt; 4 years</h4><p>Mask.</p></div>
<div><h4>ICS</h4><p>Rinse mouth.</p></div>
<div><h4>Check</h4><p>Every visit.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Salbutamol and beclometasone pMDIs are the most available inhalers in Bhutan; spacers may be scarce — teach families to make a 500 mL bottle spacer, and demonstrate technique at each refill ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The cheapest way to improve control ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Particle size and inspiratory flow determine airway deposition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Breath-hold duration; tidal vs single breath with spacer.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Common errors: no exhalation, fast pMDI breath, no breath-hold, weak DPI breath.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Poor adherence, wrong diagnosis, triggers, comorbidities.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Direct observation; inspiratory flow meter (In-Check) if available.</li></ul>
` },

{ id: "staging", title: "Inhaler selection tool", html: `
<p>Enter age and abilities: the tool suggests a device and key steps.</p>
<div class="calc" data-calc="inhalercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Teach-back; same device type; review each visit.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("beclometasone")}; ${dr("tiotropium")}; ${dr("ipratropium")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults/arthritis: breath-actuated or soft mist, haleraids.</li><li>Cognitive impairment: carer-assisted spacer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Poor control, puffs pMDI while breathing fast", "Spacer + teaching before step-up"],["COPD, weak inspiratory flow on DPI", "Switch to pMDI + spacer or soft mist"],["Toddler crying during spacer use", "Calm/sleeping, mask seal, tidal breaths"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Oral thrush, dysphonia (ICS); poor control from bad technique.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Technique check every visit and refill.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Choosing a device", [F.s("Can generate fast, deep breath?"), F.a, F.d("Yes, and age ≥ 6?"), F.b([["Yes", F.e("DPI or pMDI + spacer")], ["No", F.e("pMDI + spacer (± mask)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking technique", "Unnecessary step-up", "Watch them use it"],["Multiple puffs into spacer at once", "Lower dose", "One puff at a time"],["Wiping spacer dry", "Static, less drug", "Air-dry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "pMDI breath speed?", "Slow and deep.")}
${qa("Intern/MO", "DPI breath?", "Fast and forceful.")}
${qa("Specialist", "Spacer vs nebuliser in acute asthma?", "Equally effective in most.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GINA 2024 report (recalled, not searched). <a href="https://ginasthma.org/reports/" target="_blank" rel="noopener">GINA</a></li>
<li id="ref-2">GOLD 2025 report (recalled). <a href="https://goldcopd.org/" target="_blank" rel="noopener">GOLD</a></li>
<li id="ref-3">Laube BL, et al. ERS/ISAM aerosol consensus (2011) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/21965501/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Device steps, selection", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "inhalercalc"]], "qc")}
` }
]
});
