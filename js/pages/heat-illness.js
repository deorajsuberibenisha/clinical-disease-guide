/* Heat illness: heat cramps, heat exhaustion, heatstroke — all ages. NEW page (batch N-14, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Heatstroke (Yip & Tanen, May 2025, updated Dec 2025: hyperthermia with systemic
   inflammatory response and multi-organ dysfunction; temperature >40 °C with altered mental status; sweating may be present; CNS dysfunction hallmark
   (confusion, bizarre behaviour, ataxia early, seizures, coma); tachycardia, tachypnoea; rhabdomyolysis, liver, kidney, ARDS, DIC, hyperkalaemia,
   hypoglycaemia; distinguish from heat exhaustion by CNS dysfunction and >40 °C; mimics — sepsis, malaria, meningitis, drugs (NMS, serotonin
   syndrome, malignant catatonia), status epilepticus, stroke, thyroid storm; labs CBC, PT/PTT, electrolytes, urea, creatinine, calcium, CK, liver,
   urine; treatment: aggressive cooling to <39 °C within 30 min; cold/ice water immersion best (pond or stream in remote areas); evaporative cooling
   with tepid spray + fan; ice packs to neck/axillae/groin as adjuncts only; benzodiazepine for shivering; no antipyretics, no dantrolene; stop at
   ~39 °C; oxygen, isotonic saline, intubation if obtunded). Heat cramps/exhaustion definitions and oral rehydration are standard — marked.
   Covers remaining-list item 'Heat illness'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "heat-illness",
title: "Heat Illness & Heatstroke",
subtitle: "A hot, confused or collapsed worker, soldier, runner or elderly person in hot weather has heatstroke until proven otherwise: cool immediately — cold-water immersion or spray and fan — to below 39 °C within 30 minutes, then treat organ damage",
age: "All ages", specs: ["emerg", "medicine", "paeds"],
keywords: ["heat illness", "heatstroke", "heat stroke", "exertional heatstroke", "classic heatstroke", "heat exhaustion", "heat cramps", "hyperthermia", "cold water immersion", "evaporative cooling", "rhabdomyolysis heat", "neuroleptic malignant syndrome", "serotonin syndrome", "dehydration heat"],
related: ["sepsis-adult", "malaria-adult", "meningitis-adult", "aki-adult", "dic-adult", "statusep-child", "thyroid-adult", "poisoning-adult", "febsz-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Heatstroke = core temperature &gt;40 °C <b>with brain dysfunction</b>. It is an emergency where minutes matter: <b>cool first, transport second</b> ${r(1)} ${LB.exp("COOL FIRST — STANDARD")}.</p>
<div class="glance">
<div><h4>Recognise</h4><p>Confusion, odd behaviour, unsteadiness, seizures or coma in heat or after exertion; sweating may still be present ${r(1)}.</p></div>
<div><h4>Cool</h4><p>Cold/ice-water immersion (pond or stream if remote) or tepid spray + fan; target &lt;39 °C within 30 minutes; stop at ~39 °C ${r(1)}.</p></div>
<div><h4>Support</h4><p>Oxygen, isotonic saline, glucose and potassium checks, airway protection if obtunded ${r(1)}.</p></div>
<div><h4>Do not</h4><p>Give paracetamol/antipyretics or dantrolene; rely on ice packs alone ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Heat illness occurs in the southern foothills (Gelephu, Samtse, Samdrup Jongkhar) in summer, in road and construction workers, soldiers, athletes and the elderly ${LB.loc()}. Always consider <b>malaria, meningitis and sepsis</b> in a hot, confused patient ${r(1)} ${P("malaria-adult", "Malaria")}.</p>`)}
` },

{ id: "overview", title: "Spectrum", html: `
${tbl(["Condition", "Features"], [
["Heat cramps", "Painful muscle cramps after sweating; normal temperature and mind " + LB.exp("STANDARD")],
["Heat exhaustion", "Weakness, headache, nausea, dizziness, sweating; temp usually &lt;40 °C; <b>normal mental state</b> " + r(1) + " " + LB.exp("STANDARD")],
["Heatstroke — exertional", "Young, active, during exertion " + r(1)],
["Heatstroke — classic", "Elderly, chronically ill, children, during heat waves " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Heatstroke", [F.s("Heat gain exceeds loss"), F.a, F.s("Core &gt;40 °C → cytokine storm, gut leak"), F.a, F.e("Brain, muscle (rhabdomyolysis), liver, kidney, lung, heart failure; DIC")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where evidence differs", html: `
${tbl(["Measure", "Merck 2025", "This guide"], [
["Cooled IV fluids, cold lavage, ice packs alone", "Adjuncts without significant evidence", "Use only alongside immersion/evaporation " + r(1)],
["Antipyretics, dantrolene", "Not recommended", "Do not use " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>CNS dysfunction: confusion, bizarre behaviour, ataxia (early), delirium, seizures, coma ${r(1)}.</li>
<li>Tachycardia (even supine), fast breathing, hot skin — dry or sweaty ${r(1)}.</li>
<li>Later: dark urine (rhabdomyolysis), bleeding (DIC), jaundice, breathlessness ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 24-year-old army recruit in Gelephu collapses at midday during a run, confused and aggressive; rectal temperature 41.5 °C. <b>Exertional heatstroke</b>: immerse in cold water (or spray and fan) immediately, oxygen, IV saline, glucose; stop at 39 °C; check CK, creatinine, potassium, clotting ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Sepsis, malaria, meningitis", "Fever before heat exposure, rash, neck stiffness " + P("meningitis-adult", "Meningitis")],
["Neuroleptic malignant syndrome", "Antipsychotic, rigidity " + r(1)],
["Serotonin syndrome / stimulants", "SSRIs, amphetamines, clonus " + r(1) + " " + P("poisoning-adult", "Poisoning")],
["Thyroid storm", "Goitre, tremor " + r(1) + " " + P("thyroid-adult", "Thyroid")],
["Status epilepticus, stroke", "Seizures, focal signs " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Core (rectal) temperature — oral/tympanic are unreliable ${r(1)} ${LB.exp("STANDARD")}.</li>
<li>FBC, PT/APTT, electrolytes (potassium), urea, creatinine, calcium, CK, liver tests, glucose; urine for myoglobin ${r(1)}.</li>
<li>Malaria test, cultures if infection possible ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Heat illness helper", html: `<div class="calc" data-calc="heatcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Heatstroke ${r(1)}</h3>
<ul>
<li><b>Cool immediately</b>: cold/ice-water immersion (best); otherwise strip, spray with tepid water and fan; ice packs to neck, axillae, groin as adjuncts.</li>
<li>Target &lt;39 °C within 30 min; stop cooling at about 39 °C to avoid overshoot.</li>
<li>Shivering: benzodiazepine (${dr("diazepam")} or ${dr("lorazepam")}).</li>
<li>Oxygen; isotonic saline (guided by perfusion; avoid overload); treat hypoglycaemia and hyperkalaemia.</li>
<li>Airway protection/ventilation if obtunded or seizing.</li>
<li>Manage rhabdomyolysis/AKI, liver failure and DIC ${P("aki-adult", "AKI")} ${P("dic-adult", "DIC")}.</li>
<li>No antipyretics, no dantrolene.</li>
</ul>
<h3>Heat exhaustion and cramps ${LB.exp("STANDARD")}</h3>
<ul><li>Rest in shade, cool, oral rehydration with salt (ORS); IV saline if vomiting; observe — escalate if confusion or temperature rises.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["0.9% saline", "Fluid resuscitation " + r(1), "Listed"],
[dr("diazepam"), "Shivering/seizures " + r(1), "Listed"],
[dr("lorazepam"), "Shivering/seizures " + r(1), "Listed"],
["Oral rehydration salts", "Heat exhaustion " + LB.exp("STANDARD"), "Listed"],
["Paracetamol, dantrolene", "Not effective — do not use " + r(1), "—"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Elderly and chronically ill:</b> classic heatstroke in heat waves; diuretics, anticholinergics and antipsychotics increase risk ${r(1)} ${LB.exp("DRUG RISK STANDARD")}.</li><li><b>Children:</b> never left in closed vehicles; febrile seizure vs heat illness ${P("febsz-child", "Febrile seizures")} ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Remote road site, no ice", "Stream or water tank immersion; or wet sheets + fanning while transporting " + r(1)],
["Temperature 39.5 °C but confused", "Treat as heatstroke if exposure fits; look for infection " + r(1)],
["Cooling started, now 38.5 °C and shivering", "Stop cooling; monitor for rebound " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Seizures, brain injury, rhabdomyolysis, AKI, liver failure, ARDS, DIC, death ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Gradual return to exertion after recovery; acclimatisation, fluids, rest breaks for workers ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hot patient after heat/exertion", [F.d("Confusion/seizure/coma and core &gt;40 °C?"), F.a, F.b([["Yes", F.e("Heatstroke: immerse/spray-fan now to &lt;39 °C in 30 min; ABC, saline, labs")], ["No", F.s("Heat exhaustion: rest, cool, ORS; observe")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Transporting before cooling", "Longer hyperthermia, worse outcome", "Cool first " + LB.exp("STANDARD")],
["Giving paracetamol", "Ineffective", "Physical cooling " + r(1)],
["Assuming sweating excludes heatstroke", "Missed diagnosis", "Sweating may be present " + r(1)],
["Overcooling", "Iatrogenic hypothermia", "Stop at ~39 °C " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two defining features of heatstroke?", "Core temperature >40 °C and CNS dysfunction.")}
${qa("Intern/MO", "Best cooling method?", "Cold or ice-water immersion.")}
${qa("Registrar", "Cooling target?", "Below 39 °C within 30 minutes; stop cooling at about 39 °C.")}
${qa("Specialist", "Drugs not recommended?", "Antipyretics and dantrolene.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Heatstroke (Yip K, Tanen D, May 2025, updated Dec 2025), citing WMS heat illness guidelines (Eifling KP, et al. Wilderness Environ Med 2024;35(1 suppl):112S–127S).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck heatstroke", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Heat exhaustion/cramps, local context", "<span class='unv'>Standard / local</span>", "Marked"]], "qc")}` }
]
});
})();
