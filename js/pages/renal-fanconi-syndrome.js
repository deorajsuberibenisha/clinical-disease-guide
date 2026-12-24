/* Renal Fanconi syndrome (proximal tubulopathy) — NEW (batch N-351, 22 Dec 2026). Related: renal-tubular-acidosis, phosphate-disorders, osteomalacia-adult, x-linked-hypophosphataemia, myeloma-adult, hiv-adult, wilson-haemochromatosis, ckd-adult, ftt-child, pseudohypoaldosteronism. Sources (search summaries): StatPearls Fanconi syndrome (NBK534872 — cystinosis commonest in children; tenofovir up to 2% long-term TDF; light chain proximal tubulopathy; hypophosphataemia, type 2 RTA; nonspecific histology); MedlinePlus (inherited causes; treat cause); Hall AM et al. drug-induced (core.ac.uk — tenofovir, cisplatin, ifosfamide); PMC3616759 (light chain commonest acquired cause; myeloma, amyloid); IntechOpen chapter (urinary losses). Diagnostic tests, replacement therapy, cysteamine recalled, marked. Calculator: fanconicalc. */
registerPage({
id: "renal-fanconi-syndrome",
title: "Renal Fanconi syndrome (proximal tubulopathy)",
subtitle: "Generalised proximal tubular dysfunction: urinary loss of glucose (with normal blood glucose), phosphate, bicarbonate, amino acids and urate. Causes are cystinosis in children, or drugs (tenofovir, ifosfamide, cisplatin) and light chains/myeloma in adults (via search summary). Recalled: Consequences: proximal (type 2) RTA, hypophosphataemic rickets or osteomalacia, hypokalaemia, polyuria; Diagnose with urine dipstick glucose plus normal serum glucose, low phosphate with high fractional phosphate excretion, and urine protein electrophoresis; Treat the cause (stop tenofovir disoproxil, myeloma therapy, cysteamine for cystinosis) and replace bicarbonate or citrate, phosphate, potassium and calcitriol;",
age: "Children (inherited) and adults (acquired)", specs: ["neph","paeds"],
keywords: ["Fanconi syndrome","proximal tubulopathy","normoglycaemic glycosuria","phosphaturia","proximal renal tubular acidosis","tenofovir nephrotoxicity","cystinosis","light chain proximal tubulopathy","ifosfamide","hypophosphataemic osteomalacia","aminoaciduria","cysteamine"],
related: ["renal-tubular-acidosis","phosphate-disorders","osteomalacia-adult","x-linked-hypophosphataemia","myeloma-adult","hiv-adult","wilson-haemochromatosis","ckd-adult","ftt-child","pseudohypoaldosteronism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glucose in the urine with normal blood glucose, together with low phosphate, low bicarbonate, low potassium or low urate, points to renal Fanconi syndrome: check fractional phosphate excretion, gas and urine protein electrophoresis, stop tenofovir disoproxil or other culprit drugs, look for myeloma/light chains in adults and cystinosis in children, and replace bicarbonate (citrate), phosphate, potassium and calcitriol to protect bones and growth.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Glycosuria, normal sugar.</p></div>
<div><h4>Losses</h4><p>PO4, HCO3, K.</p></div>
<div><h4>Adult</h4><p>Tenofovir, myeloma.</p></div>
<div><h4>Child</h4><p>Cystinosis.</p></div>
<div><h4>Treat</h4><p>Cause.</p></div>
<div><h4>Replace</h4><p>Bicarb, phosphate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, people on long-term tenofovir disoproxil for HIV or hepatitis B should have urine dipstick, creatinine and phosphate checked periodically; switching drugs requires specialist advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Tenofovir up to 2% long term (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proximal tubule energy failure or toxic injury → loss of solute reabsorption.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Monitoring frequency on tenofovir.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Polyuria, bone pain, fractures, rickets, weakness, growth failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Isolated RTA, diabetes, SGLT2 inhibitor glycosuria, XLH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose blood/urine, phosphate, TmP/GFR, gas, K, urate, urine PEP, free light chains; leukocyte cystine (child).</li></ul>
` },

{ id: "staging", title: "Fanconi tool", html: `
<p>Enter values: the tool checks the pattern.</p>
<div class="calc" data-calc="fanconicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause; replacement.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sodium_bicarbonate")} or citrate; ${dr("calcitriol")}; phosphate and potassium supplements; stop ${dr("tenofovir_hbv")} (switch per specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cystinosis: cysteamine, transplant centre.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Paraprotein found", "Haematology"],["On SGLT2 inhibitor", "Expected glycosuria"],["Child with rickets + polyuria", "Cystinosis work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteomalacia, rickets, CKD, growth failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Electrolytes monthly initially.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Glycosuria, normal glucose", [F.s("PO4, HCO3, K, urate"), F.a, F.d("Multiple losses?"), F.b([["Yes", F.e("Fanconi — drugs, light chains, cystinosis")], ["No", F.e("Renal glycosuria / SGLT2i")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring glycosuria", "Missed", "Check blood glucose"],["Missing tenofovir", "Progression", "Drug review"],["No myeloma screen", "Missed cancer", "Light chains"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest child cause?", "Cystinosis.")}
${qa("Intern/MO", "Drug cause?", "Tenofovir.")}
${qa("Specialist", "RTA type?", "Type 2 (proximal).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls Fanconi syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK534872/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Acquired Fanconi review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3616759/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MedlinePlus Fanconi syndrome (via search summary). <a href="https://medlineplus.gov/ency/article/000333.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, features", "<span class='warn'>Search summary</span>", "Reviews"],["Tests, replacement", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fanconicalc"]], "qc")}
` }
]
});
