/* Hypothermia and frostbite — all ages. NEW page (batch N-14, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Hypothermia (Danzl, Aug 2026: core temperature ≤35 °C; shivering then loss of shivering,
   confusion, coma; bradycardia → slow AF → VF/asystole; measure core (oesophageal/epitympanic best; rectal lags; oral/temporal unreliable);
   WMS/Revised Swiss staging table (32–35 mild/alert; 28–32 moderate/verbal; 24–28 severe/pain or unresponsive with vital signs; <24 profound/no
   vital signs); labs incl. glucose, ABG uncorrected, ECG J (Osborn) waves; look for alcohol, hypothyroidism, adrenal insufficiency, sepsis,
   trauma, toxins; remove wet clothes, insulate, horizontal gentle handling (afterdrop, VF); 0.9% saline 500 mL–2 L warmed 40–42 °C (child 20 mL/kg);
   mild with shivering → passive rewarming; active if <32 °C, unstable, endocrine, trauma, toxin; moderate → forced-air to thorax; severe <28 °C →
   core rewarming (heated humidified O2 40–45 °C, warm IV fluids, thoracic/peritoneal lavage, ECLS/ECMO); CPR for arrest, intermittent CPR on
   long transport, withhold if perfusing rhythm; one defibrillation at max energy, then defer shocks and ALS drugs until >30 °C; continue ALS to
   32 °C; K >12 mmol/L suggests futility (citing WMS 2019 and AHA 2025)); Merck — Frostbite (Aug 2026: frostnip; superficial 1st–2nd degree,
   deep 3rd–4th degree; rewarm by immersion in 37–39 °C water 15–30 min, no dry heat or rubbing; delay thawing if refreezing likely; ibuprofen;
   opioids; leave haemorrhagic blisters, aspirate/leave clear; iloprost within 48–72 h for severe; thrombolysis within 24 h for deep injury; tetanus;
   surgery delayed). NEML 2025: ibuprofen, morphine, tetanus vaccine/immunoglobulin, 0.9% saline; no iloprost. Altitude page covers mountain
   illness. Covers remaining-list item 'Hypothermia and frostbite'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hypothermia-frostbite",
title: "Hypothermia & Frostbite",
subtitle: "Cold, confused herders, trekkers, drunk people found outdoors and elderly people in unheated homes: measure core temperature, handle gently and horizontally, dry, insulate and rewarm; thaw frostbitten parts in 37–39 °C water only when they will not refreeze",
age: "All ages", specs: ["emerg", "medicine", "surg", "paeds"],
keywords: ["hypothermia", "accidental hypothermia", "frostbite", "frostnip", "cold injury", "rewarming", "afterdrop", "Osborn wave", "J wave", "hypothermic cardiac arrest", "Swiss staging", "high altitude cold", "trekker", "yak herder", "immersion rewarming", "iloprost frostbite"],
related: ["altitude-adult", "arrest-adult", "alcohol-adult", "thyroid-adult", "adrenal-insufficiency", "sepsis-adult", "trauma-adult", "burns-adult", "neotherm-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Hypothermia is a core temperature ≤35 °C. In Bhutan it affects high-altitude herders, trekkers, people intoxicated outdoors, the elderly and trauma victims. Frostbite is frozen tissue — fingers, toes, nose, ears ${r(1)} ${r(2)} ${LB.loc()}.</p>
<div class="glance">
<div><h4>Measure</h4><p>Core temperature (oesophageal/epitympanic best; rectal lags; oral unreliable); stage by temperature or consciousness ${r(1)}.</p></div>
<div><h4>Handle</h4><p>Remove wet clothes, insulate, keep horizontal, move gently (afterdrop, VF) ${r(1)}.</p></div>
<div><h4>Rewarm</h4><p>Mild + shivering: passive. &lt;32 °C or unstable: active (warm IV fluids, forced air to chest); &lt;28 °C: core rewarming ${r(1)}.</p></div>
<div><h4>Frostbite</h4><p>Immerse in 37–39 °C water 15–30 min; no fire, no rubbing; do not thaw if it may refreeze; ibuprofen, analgesia, tetanus ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>See also ${P("altitude-adult", "Altitude illness")} for treks and highland postings. Warm the IV saline (40–42 °C) and use warm blankets; iloprost and ECMO are not available locally — evacuate severe cases early ${r(1)} ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Staging (WMS / Revised Swiss)", html: `
${tbl(["Core temperature", "Class", "Clinical (revised Swiss)"], [
["32–35 °C", "Mild", "Alert, shivering " + r(1)],
["28–32 °C", "Moderate", "Responds to voice; shivering stops " + r(1)],
["24–28 °C", "Severe", "Responds to pain, or unresponsive with vital signs " + r(1)],
["&lt;24 °C", "Profound", "Unresponsive, no detectable vital signs " + r(1)]
])}
${tbl(["Frostbite degree", "Features"], [
["Frostnip", "Numb, pale, no freezing injury " + r(2)],
["1st (superficial)", "Mild oedema on rewarming " + r(2)],
["2nd (superficial)", "Clear/milky blisters " + r(2)],
["3rd (deep)", "Haemorrhagic blisters " + r(2)],
["4th (deep)", "Cyanotic tissue, necrosis, gangrene " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Hypothermia", [F.s("Heat loss exceeds production (wet, wind, alcohol, age, illness)"), F.a, F.s("Slowing of brain, heart, metabolism"), F.a, F.e("Coma, bradycardia → AF → VF/asystole")])} <p>Frostbite: ice crystals, cell injury and microvascular thrombosis on rewarming ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck/WMS/AHA 2025", "Local reality", "This guide"], [
["Severe hypothermic arrest", "ECLS/ECMO centre", "Not available", "CPR, warm fluids, thoracic lavage if skilled; evacuate " + r(1) + " " + LB.loc()],
["Severe frostbite", "Iloprost ≤48–72 h; thrombolysis ≤24 h", "Not available", "Rapid rewarming, ibuprofen, early transfer " + r(2) + " " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Shivering, clumsiness, then confusion, irritability, hallucinations, paradoxical undressing, coma; pupils may be fixed ${r(1)} ${LB.exp("PARADOXICAL UNDRESSING STANDARD")}.</li>
<li>Bradycardia, slow AF, hypotension, slow breathing; ECG J (Osborn) waves, long PR/QT/QRS ${r(1)}.</li>
<li>Frostbite: cold, hard, white, numb; on rewarming red, swollen, painful; blisters in 4–6 h ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old yak herder from Laya is found at dawn after a snowstorm, mumbling, not shivering; rectal temperature 29 °C, pulse 42. Toes white and hard. <b>Moderate hypothermia with frostbite</b>: horizontal, gentle handling, remove wet clothes, insulate, warmed saline, forced-air/thoracic warming, monitor ECG; rewarm feet in 37–39 °C water once core is stable and refreezing impossible ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Look for contributing causes", html: `
${tbl(["Condition", "Clue"], [
["Alcohol / drugs", "Common, levels " + r(1) + " " + P("alcohol-adult", "Alcohol")],
["Hypothyroidism (myxoedema)", "Failure to rewarm, TSH " + r(1) + " " + P("thyroid-adult", "Thyroid")],
["Adrenal insufficiency", "Low sodium, shock " + r(1) + " " + P("adrenal-insufficiency", "Adrenal insufficiency")],
["Sepsis, hypoglycaemia", "Glucose, cultures " + r(1)],
["Occult trauma, head injury", "Falls in the cold " + r(1) + " " + P("trauma-adult", "Trauma")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Core temperature; bedside glucose; electrolytes (potassium), creatinine, FBC, ABG (not temperature-corrected), ECG ${r(1)}.</li>
<li>Alcohol level, TSH/free T4, cortisol if the cause is unclear ${r(1)}.</li>
<li>Look for trauma; CK if rhabdomyolysis possible ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Cold injury helper", html: `<div class="calc" data-calc="coldinjury"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Hypothermia ${r(1)}</h3>
<ul>
<li>Stop heat loss: remove wet clothing, dry, insulate (including head), shelter; horizontal, gentle movement.</li>
<li>Warm 0.9% saline 500 mL–2 L (child 20 mL/kg), heated to 40–42 °C; more as needed.</li>
<li>Mild with shivering: passive rewarming, warm sweet drinks if alert.</li>
<li>&lt;32 °C, unstable, endocrine, trauma or toxin: active rewarming — forced air/heat to the thorax (not limbs first), warmed humidified oxygen.</li>
<li>&lt;28 °C: core rewarming (warm fluids, thoracic or peritoneal lavage; ECLS where available).</li>
<li>Bradycardia and hypotension are expected — treat with rewarming, not drugs.</li>
</ul>
<h3>Hypothermic cardiac arrest ${r(1)}</h3>
<ul>
<li>CPR; one shock at maximum energy; defer further shocks and ALS drugs until &gt;30 °C; continue until 32 °C unless lethal injuries.</li>
<li>Withhold compressions if there is a perfusing rhythm. K &gt;12 mmol/L suggests futility.</li>
</ul>
<h3>Frostbite ${r(2)}</h3>
<ul>
<li>Treat hypothermia first; remove jewellery; immerse in circulating 37–39 °C water for 15–30 min; no dry heat or rubbing.</li>
<li>If refreezing is likely (long walk out), keep frozen, pad and protect; thaw at the destination.</li>
<li>${dr("ibuprofen")}; opioid analgesia (${dr("morphine")}) for rewarming pain; tetanus prophylaxis.</li>
<li>Leave haemorrhagic blisters; aspirate or leave clear ones; elevate; delay surgery until demarcation.</li>
<li>Severe/deep injury: iloprost (≤48–72 h) or thrombolysis (≤24 h) at specialist centres.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["0.9% saline (warmed)", "500 mL–2 L; child 20 mL/kg " + r(1), "Listed"],
[dr("ibuprofen"), "Frostbite " + r(2), "Listed"],
[dr("morphine"), "Rewarming pain " + r(2), "Listed"],
["Tetanus prophylaxis", "Frostbite wounds " + r(2), "Listed"],
["Iloprost", "Severe frostbite " + r(2), "Not listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Newborns:</b> see ${P("neotherm-child", "Neonatal thermoregulation")}.</li><li><b>Children:</b> lose heat fast; fluid 20 mL/kg warmed ${r(1)}.</li><li><b>Elderly:</b> indoor hypothermia, often with infection or hypothyroidism ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["No vital signs, very cold, at a remote post", "CPR (intermittent if transport), rewarm, evacuate; 'not dead until warm and dead' " + r(1) + " " + LB.exp("PHRASE STANDARD")],
["Frozen feet, 2-day walk to road", "Do not thaw; protect and carry if possible " + r(2)],
["Hypothermia failing to rewarm", "Think hypothyroidism, adrenal insufficiency, sepsis " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Arrhythmias, VF with rough handling, afterdrop, rewarming collapse, pneumonia, rhabdomyolysis, AKI, pancreatitis; frostbite — gangrene, amputation, chronic cold sensitivity ${r(1)} ${r(2)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Frostbite: wound care, delayed surgical decision after weeks ${r(2)}.</li><li>Prevention: layered dry clothing, shelter, avoid alcohol in cold ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Cold patient", [F.s("Core temp; handle gently; dry and insulate"), F.a, F.d("&lt;32 °C or unstable?"), F.a, F.b([["Yes", F.e("Active/core rewarming; warm fluids; ECG; evacuate")], ["No", F.s("Passive rewarming; warm drinks")]]), F.a, F.s("Then frostbite: 37–39 °C immersion if no refreezing risk")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Rubbing or fire-warming frostbite", "Burns, more damage", "Warm water immersion " + r(2)],
["Rough handling, upright position", "VF, afterdrop, collapse", "Horizontal, gentle " + r(1)],
["Warming limbs before core", "Rewarming collapse", "Thorax first " + r(1)],
["Oral thermometer reading", "Misses hypothermia", "Core temperature " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Water temperature for frostbite rewarming?", "37–39 °C, for 15–30 minutes.")}
${qa("Intern/MO", "Below which temperature is active rewarming required?", "Below 32 °C (or any instability).")}
${qa("Registrar", "Defibrillation in hypothermic arrest?", "One shock at maximum energy; defer further shocks and drugs until >30 °C.")}
${qa("Specialist", "Treatment that reduces amputation in severe frostbite?", "Iloprost within 48–72 h (thrombolysis within 24 h for deep injury).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Hypothermia (Danzl DF, Aug 2026), citing Dow J, et al. WMS Clinical Practice Guidelines for Accidental Hypothermia: 2019 Update (Wilderness Environ Med 2019;30(4S):S47–69) and AHA 2025 special circumstances of resuscitation.</li>
<li id="ref-2">Merck Manual Professional Edition. Frostbite (Danzl DF, Aug 2026), citing WMS frostbite guidelines (McIntosh SE, et al. Wilderness Environ Med 2024;35(2):183–97).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck hypothermia + frostbite", "<span class='pass'>Read</span>", "Aug 2026"], ["WMS 2019/2024 full texts", "<span class='unv'>Abstracts only</span>", "Via Merck"]], "qc")}` }
]
});
})();
