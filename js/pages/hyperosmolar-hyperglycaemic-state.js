/* Hyperosmolar hyperglycaemic state (HHS) — NEW (batch N-196, 22 Dec 2026). Related: dka-adult, dm-adult, hypo-adult, sodium-adult, potassium-adult, sepsis-adult, stroke-adult, aki-adult, vte-prophylaxis, diabeticfoot-adult. Sources (search summaries): Mustafa OG, et al. Management of hyperosmolar hyperglycaemic state in adults: JBDS 2022 update (Diabet Med 2023;40:e15005; PubMed 36370077; PMC10107355; ACP Diabetes Monthly Dec 2022; MKUH; NNUH quick reference; British Library abstract): marked hypovolaemia, osmolality ≥ 320 mOsm/kg [(2×Na) + glucose + urea], glucose ≥ 30 mmol/L, without significant ketonaemia/acidosis; aims osmolality decline 3.0–8.0 mOsm/kg/h, glucose 10–15 mmol/L in first 24 h; 0.9% NaCl first-line; sodium fall ≤ 10 mmol/L/24 h; glucose fall ≤ 5 mmol/L/h; FRIII timing — start when glucose/osmolality stops falling with fluids unless ketonaemic (2015 JBDS 25980647; 2022 abstract inconsistent). FRIII 0.05 units/kg/h, ketones &lt; 3, pH &gt; 7.3, HCO3 &gt; 15, fluid 3–6 L in 12 h, potassium replacement, LMWH prophylaxis, foot protection, mortality, mixed DKA/HHS recalled, marked. Calculator: hhscalc. */
registerPage({
id: "hyperosmolar-hyperglycaemic-state",
title: "Hyperosmolar hyperglycaemic state (HHS)",
subtitle: "Hyperosmolar hyperglycaemic state is a life-threatening complication of type 2 diabetes, often the first presentation, typically in older people with infection, stroke, MI or diuretic or steroid use. It is commoner in South Asia. JBDS 2022 defines it by marked hypovolaemia, osmolality ≥ 320 mOsm/kg [2Na + glucose + urea], glucose ≥ 30 mmol/L, and no significant ketonaemia (< 3 mmol/L) or acidosis (pH > 7.3, bicarbonate > 15). Mortality (10–20%) exceeds that of DKA. Treat with IV 0.9% saline first (deficit often 100–220 mL/kg), aiming for a gradual osmolality fall of 3–8 mOsm/kg/h, glucose fall ≤ 5 mmol/L/h, and sodium fall ≤ 10 mmol/L in 24 h. Start insulin at a low fixed rate (0.05 units/kg/h) once glucose stops falling with fluids alone, or at once if ketonaemic. Give VTE prophylaxis, protect the feet, and treat the precipitant.",
age: "Older adults with type 2 diabetes (any age)", specs: ["endo","medicine","emerg"],
keywords: ["hyperosmolar hyperglycaemic state","HHS","HONK","hyperosmolar non-ketotic","serum osmolality 320","severe hyperglycaemia dehydration","type 2 diabetes emergency","JBDS HHS","mixed DKA HHS","cerebral oedema osmolality","sodium correction glucose","low-dose insulin"],
related: ["dka-adult","dm-adult","hypo-adult","sodium-adult","potassium-adult","sepsis-adult","stroke-adult","aki-adult","diabeticfoot-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Osmolality ≥ 320, glucose ≥ 30, no significant ketonaemia/acidosis;${r(1)} 0.9% saline first; osmolality fall 3–8 mOsm/kg/h;${r(1,2)} sodium fall ≤ 10 mmol/L/24 h, glucose ≤ 5 mmol/L/h.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older, T2DM.</p></div>
<div><h4>Osm</h4><p>≥ 320.</p></div>
<div><h4>Glucose</h4><p>≥ 30.</p></div>
<div><h4>Fluids</h4><p>0.9% saline.</p></div>
<div><h4>Insulin</h4><p>Low, later.</p></div>
<div><h4>Prevent</h4><p>VTE, foot ulcers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older patients with undiagnosed diabetes may present drowsy and severely dehydrated after an infection — calculate osmolality from sodium, glucose and urea at any hospital ${LB.loc()}. Give fluids first and avoid rapid glucose falls; LMWH prophylaxis unless contraindicated ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Develops over days; mortality higher than DKA, mostly from comorbidity and thrombosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Relative insulin deficiency sufficient to prevent ketosis; hyperglycaemia → osmotic diuresis → severe water and electrolyte loss → hyperosmolality.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of insulin start; fluid rate.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Polyuria, polydipsia, weakness, confusion to coma, focal neurology or seizures, severe dehydration, hypotension; precipitant features.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DKA (ketones ≥ 3), mixed DKA/HHS, stroke, sepsis, hypernatraemia from other causes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, U&E, osmolality (measured or calculated), blood ketones, VBG, FBC, CRP, CK.</li><li>Cultures, CXR, urine, ECG, troponin; CT head if focal signs.</li><li>Monitor osmolality, glucose, sodium hourly initially.</li></ul>
` },

{ id: "staging", title: "HHS tool", html: `
<p>Enter values: the tool calculates osmolality, corrected sodium and classifies.</p>
<div class="calc" data-calc="hhscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>0.9% saline: ~1 L in first hour, then 3–6 L over 12 h guided by response; caution in heart failure.${r(1)}</li><li>Insulin 0.05 units/kg/h once glucose stops falling with fluids (immediately if ketones &gt; 1–3 mmol/L).${r(1,3)}</li><li>Potassium replacement per levels.</li><li>Targets: osmolality ↓ 3–8 mOsm/kg/h; glucose 10–15 mmol/L; sodium ↓ ≤ 10 mmol/L/24 h.${r(1)}</li><li>LMWH prophylaxis; foot protection; treat precipitant.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("insulin_soluble")}; ${dr("ringer_lactate")}; ${dr("enoxaparin")}; 0.9% sodium chloride, potassium chloride (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Heart failure/CKD: smaller boluses, close review.</li><li>Children/young adults with obesity: may present with HHS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Osm 360, glucose 45, ketones 0.8", "HHS: fluids, no insulin initially"],["Sodium rising early despite falling glucose", "Expected if osmolality falling; adjust fluids"],["Ketones 4 + osm 340", "Mixed DKA/HHS — start insulin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosis, cerebral oedema/osmotic demyelination, AKI, foot ulcers, rhabdomyolysis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Diabetes education, medication review, foot care; resolution usually 72 h.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe hyperglycaemia, dehydrated", [F.s("Osmolality, ketones, VBG"), F.a, F.d("HHS?"), F.b([["Yes", F.e("0.9% saline → low-dose insulin when glucose plateaus")], ["DKA/mixed", F.e("DKA protocol")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early high-dose insulin", "Rapid osmolar shift, collapse", "Fluids first"],["No VTE prophylaxis", "Thrombosis", "LMWH"],["Ignoring feet", "Pressure ulcers", "Protect heels"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Osmolality threshold?", "≥ 320 mOsm/kg.")}
${qa("Intern/MO", "First-line fluid?", "0.9% sodium chloride.")}
${qa("Specialist", "Target osmolality fall?", "3–8 mOsm/kg/h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mustafa OG, et al. JBDS HHS 2022 update (PMC10107355) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10107355" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">JBDS HHS 2015 (PubMed 25980647) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25980647/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ACP Diabetes Monthly summary of JBDS HHS update (via search summary). <a href="https://diabetesguide.acponline.org/archives/2022/12/09/3.htm" target="_blank" rel="noopener">ACP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, targets, saline, sodium/glucose limits", "<span class='warn'>Search summary</span>", "JBDS 2022"],["Insulin dose 0.05 u/kg/h, fluid volumes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hhscalc"]], "qc")}
` }
]
});
