/* Myxoedema coma — NEW (batch N-197, 22 Dec 2026). Related: thyroid-adult, thyroid-function-tests, thyroid-storm, adrenal-insufficiency, hypopituitarism, hypothermia-frostbite, hyponatraemia-adult, hypo-adult, sepsis-adult, delirium-adult. Sources (search summaries): Myxedema coma reviews (PMC9249995; NBK545193 StatPearls; PMC9076032; PMC8235691; PMC6166344), WikEM, EMCrit IBCC, Medscape: no clear diagnostic criteria; levothyroxine 200–400 mcg IV load (or 4 mcg/kg lean body weight) then 50–100 mcg IV daily (IBCC ~250 mcg then 100 mcg daily; 100 mcg load in AF case); hydrocortisone 100 mg IV 8-hourly before thyroid hormone; liothyronine role unsettled — WikEM 5–20 mcg IV load then 2.5–10 mcg 8-hourly in severe cases, arrhythmia caution; consider in sickest. Popoveniuc diagnostic score (≥ 60), mortality 20–40%, passive rewarming, avoid hypotonic fluids, ATA 2014 hypothyroidism guideline recalled, marked. Calculator: mxcscore. */
registerPage({
id: "myxoedema-coma",
title: "Myxoedema coma",
subtitle: "Myxoedema coma is the rare, life-threatening end of severe untreated hypothyroidism, usually in older women in winter. It is triggered by infection, cold, sedatives or opioids, stroke, surgery or stopping levothyroxine. Features are altered mental state (not always coma), hypothermia, bradycardia, hypotension, hypoventilation with CO2 retention, hyponatraemia and hypoglycaemia. There are no agreed diagnostic criteria, so diagnose clinically and treat before results return. Treatment in ICU: IV hydrocortisone first (100 mg 8-hourly) until adrenal insufficiency is excluded. Give IV levothyroxine 200–400 micrograms as a load (lower in older or cardiac patients), then 50–100 micrograms daily, adding liothyronine only in the sickest. Add ventilatory support, passive rewarming, cautious fluids, correction of sodium and glucose, and treat the trigger. Mortality remains 20–40%.",
age: "Older adults (mainly women)", specs: ["endo","medicine","emerg"],
keywords: ["myxoedema coma","myxedema coma","severe hypothyroidism","hypothyroid crisis","IV levothyroxine","hypothermia hypothyroid","hyponatraemia hypothyroidism","hypoventilation hypothyroid","liothyronine","hydrocortisone myxoedema","decompensated hypothyroidism","elderly hypothermia coma"],
related: ["thyroid-adult","thyroid-function-tests","thyroid-storm","adrenal-insufficiency","hypopituitarism","hypothermia-frostbite","hyponatraemia-adult","hypo-adult","sepsis-adult","delirium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">No agreed diagnostic criteria;${r(1)} IV levothyroxine 200–400 mcg load then 50–100 mcg daily;${r(2)} hydrocortisone 100 mg 8-hourly before thyroid hormone.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older women.</p></div>
<div><h4>Signs</h4><p>Cold, slow, drowsy.</p></div>
<div><h4>Labs</h4><p>Low Na, CO₂ ↑.</p></div>
<div><h4>First</h4><p>Hydrocortisone.</p></div>
<div><h4>Then</h4><p>IV T4.</p></div>
<div><h4>Support</h4><p>ICU, ventilate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older people in cold highland winters with untreated hypothyroidism are at risk; oral levothyroxine via nasogastric tube is the fallback if IV levothyroxine is unavailable ${LB.loc()}. Give hydrocortisone first and arrange ICU at JDWNRH or a regional referral hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~1 per million/year; mortality 20–40% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Profound hormone deficiency reduces metabolic rate, thermogenesis, cardiac output and ventilatory drive; impaired free water excretion causes hyponatraemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Load size; adding liothyronine.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion to coma, hypothermia, bradycardia, hypotension, hypoventilation, non-pitting oedema, macroglossia, delayed reflexes, ileus, pericardial effusion; thyroidectomy scar.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, environmental hypothermia, stroke, drug overdose, adrenal crisis, hypopituitarism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TSH, FT4 (central hypothyroidism: low TSH), cortisol (before hydrocortisone).</li><li>Na, glucose, ABG, CK, FBC, cultures, ECG, CXR/echo.</li></ul>
` },

{ id: "staging", title: "Myxoedema coma score", html: `
<p>Select findings: the tool gives a Popoveniuc-style diagnostic score.</p>
<div class="calc" data-calc="mxcscore"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ICU; airway, ventilation if hypercapnic.</li><li>Hydrocortisone 100 mg IV 8-hourly first.${r(3)}</li><li>Levothyroxine IV 200–400 mcg, then 50–100 mcg daily (lower if elderly/cardiac).${r(2)}</li><li>Liothyronine in sickest (caution arrhythmia).</li><li>Passive rewarming; cautious fluids; correct hyponatraemia slowly and hypoglycaemia.</li><li>Treat precipitant; empiric antibiotics if sepsis possible.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thyroxine")}; ${dr("hydrocortisone_iv")}; ${dr("ceftriaxone")}; ${dr("hypertonic_saline")}; liothyronine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cardiac disease: lower thyroxine load.</li><li>Pregnancy: rare; ICU and obstetric input.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elderly woman, T 33°C, Na 118, drowsy", "Treat as myxoedema coma now"],["No IV levothyroxine", "Oral/NG levothyroxine (absorption reduced)"],["Low TSH and low FT4", "Central — steroids essential, pituitary work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, shock, arrhythmia, seizures, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Switch to oral levothyroxine; education on adherence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypothermic, drowsy, hypothyroid?", [F.s("Cortisol, TFT, then treat"), F.a, F.d("Likely myxoedema coma?"), F.b([["Yes", F.e("Hydrocortisone → IV T4; ICU support")], ["Unsure", F.e("Treat while awaiting results")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thyroxine before steroid", "Adrenal crisis", "Hydrocortisone first"],["Active rapid rewarming", "Vasodilatory collapse", "Passive rewarming"],["Sedatives", "Worsen hypoventilation", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical sodium?", "Low.")}
${qa("Intern/MO", "First drug?", "Hydrocortisone.")}
${qa("Specialist", "IV levothyroxine load?", "200–400 mcg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Myxedema coma review (PMC9249995) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9249995" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WikEM. Myxedema coma (via search summary). <a href="https://wikem.org/wiki/Myxedema_coma" target="_blank" rel="noopener">WikEM</a></li>
<li id="ref-3">EMCrit IBCC. Myxedema coma (via search summary). <a href="https://emcrit.org/ibcc/myxedema" target="_blank" rel="noopener">EMCrit</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["No criteria, T4 load/maintenance, hydrocortisone, T3", "<span class='warn'>Search summary</span>", "Reviews/IBCC/WikEM"],["Score, mortality", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mxcscore"]], "qc")}
` }
]
});
