/* Crimean-Congo haemorrhagic fever (CCHF) — NEW (batch N-335, 22 Dec 2026). Related: ebola-vhf, dengue-adult, isolation-precautions, outbreak-notifiable, dic-adult, scrub-adult, spotted-fever-rickettsioses, leptospirosis, fever-returned-traveller, kyasanur-forest-disease. Sources (search summaries): WHO CCHF fact sheet (2025 — CFR 10–40%; Hyalomma; endemic Africa, Balkans, Middle East, Asia south of 50°N; no approved specific treatment; early intensive supportive care; IPC per Ebola/Marburg); ECDC factsheet (CFR ~30% hospitalised); UNDRR hazard profile (ticks and livestock); WHO IPC operational guide (9789240093188); WHO outbreak toolbox. Incubation, clinical phases, labs, ribavirin, regional risk groups recalled, marked. Calculator: cchfcalc. */
registerPage({
id: "crimean-congo-haemorrhagic-fever",
title: "Crimean-Congo haemorrhagic fever (CCHF)",
subtitle: "A tick-borne (Hyalomma) bunyavirus viral haemorrhagic fever, endemic in Africa, the Balkans, the Middle East and Asia south of 50°N (via search summary). Key facts (via search summary): Case fatality 10–40% (~30% in hospitalised patients); Spread by tick bite or contact with infected livestock blood; No approved specific treatment; early intensive supportive care; Infection control as for Ebola/Marburg; Recalled: Incubation 1–9 days (tick) or 5–13 days (blood contact); Sudden fever, myalgia, headache, vomiting, then bleeding (petechiae, ecchymoses, GI bleeding); Thrombocytopenia, leukopenia, raised AST/ALT and CK; Ribavirin is used in some countries (unproven); Risk groups: herders, butchers, healthcare workers (needlestick); outbreaks around Eid al-Adha slaughter in Pakistan and Afghanistan, plus cases in India (Gujarat, Rajasthan);",
age: "Any age; livestock workers, butchers, health workers", specs: ["id","emerg"],
keywords: ["Crimean-Congo haemorrhagic fever","CCHF","Hyalomma tick","viral haemorrhagic fever Asia","livestock slaughter infection","nosocomial haemorrhagic fever","thrombocytopenia bleeding fever","raised transaminases fever bleeding","ribavirin CCHF","Ebola-style infection control","Eid slaughter outbreak","needlestick transmission"],
related: ["ebola-vhf","dengue-adult","isolation-precautions","outbreak-notifiable","dic-adult","scrub-adult","spotted-fever-rickettsioses","leptospirosis","fever-returned-traveller","kyasanur-forest-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden high fever, myalgia and vomiting progressing to bruising and bleeding, with low platelets and high transaminases, in a herder, butcher, tick-bitten person or health worker exposed to a bleeding patient may be CCHF: isolate immediately with VHF precautions, notify public health, send samples to a reference laboratory, give intensive supportive care (blood products, fluids), and follow up contacts for 14 days.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Vector</h4><p>Hyalomma tick.</p></div>
<div><h4>Exposure</h4><p>Livestock blood.</p></div>
<div><h4>Signs</h4><p>Fever, bleeding.</p></div>
<div><h4>Labs</h4><p>Low platelets, high AST.</p></div>
<div><h4>Act</h4><p>Isolate, notify.</p></div>
<div><h4>Treat</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CCHF has not been commonly reported, but livestock trade and travel link to endemic areas — report any suspected VHF immediately to the Royal Centre for Disease Control ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most widespread tick-borne VHF globally (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endothelial damage, liver injury, DIC, platelet dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ribavirin benefit.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pre-haemorrhagic (fever, myalgia), haemorrhagic (petechiae, bleeding), convalescence.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dengue, leptospirosis, scrub typhus, rickettsiae, malaria, KFD, sepsis with DIC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, LFT, CK, coagulation, RT-PCR (reference lab, biosafety).</li></ul>
` },

{ id: "staging", title: "CCHF tool", html: `
<p>Enter details: the tool assesses suspicion.</p>
<div class="calc" data-calc="cchfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Isolate; supportive; notify.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Platelets, FFP, fluids; ${dr("paracetamol")} (avoid NSAIDs); ribavirin per national protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Health workers: PPE; needlestick → post-exposure monitoring.</li><li>Pregnancy: high mortality.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Butcher with fever and gum bleeding", "VHF isolation; notify"],["Needlestick from CCHF patient", "Monitor 14 days; consider ribavirin per protocol"],["Malaria test negative, bleeding", "Consider VHF"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, shock, multi-organ failure, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Contact monitoring 14 days.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + bleeding + exposure", [F.s("Isolate (VHF precautions)"), F.a, F.d("CCHF suspected?"), F.b([["Yes", F.e("Notify; PCR; supportive care")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No exposure history", "Missed case", "Ask livestock/ticks"],["Standard precautions only", "Staff infection", "VHF PPE"],["NSAIDs", "Bleeding", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Hyalomma tick.")}
${qa("Intern/MO", "Fatality?", "10–40%.")}
${qa("Specialist", "IPC standard?", "As for Ebola.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO CCHF fact sheet (via search summary). <a href="https://www.who.int/news-room/fact-sheets/detail/crimean-congo-haemorrhagic-fever" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">ECDC CCHF factsheet (via search summary). <a href="https://www.ecdc.europa.eu/en/crimean-congo-haemorrhagic-fever/facts" target="_blank" rel="noopener">ECDC</a></li>
<li id="ref-3">WHO CCHF outbreak toolbox (via search summary). <a href="https://www.who.int/emergencies/outbreak-toolkit/disease-outbreak-toolboxes/crimean-congo-hemorrhagic-fever-outbreak-toolbox" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CFR, vector, IPC", "<span class='warn'>Search summary</span>", "WHO/ECDC"],["Clinical phases, ribavirin", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cchfcalc"]], "qc")}
` }
]
});
