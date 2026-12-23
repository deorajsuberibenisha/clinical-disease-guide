/* Food allergy (IgE-mediated and non-IgE) — NEW (batch N-203, 22 Dec 2026). Related: anaphylaxis-child, anaphylaxis-adult, cows-milk-allergy, eczema, urticaria, eosinophilic-oesophagitis, asthma-child, allergic-rhinitis, feeding-difficulties-child, coeliac-malabsorption. Sources (search summaries): Santos AF, et al. EAACI guidelines on the diagnosis of IgE-mediated food allergy (Allergy 2023;78:3057–3076; Southampton eprints; TUM, McMaster, UCC, Griffith, Utrecht, Florence repositories; figshare): part 1 diagnosis — allergy-focused history then sIgE, SPT, BAT if available; strongest support peanut and cashew, weaker wheat and soya; component sIgE (Ara h 2) helpful, especially pollen-sensitised; OFC reference standard, in equivocal cases, open challenges usually; periodic reassessment to detect tolerance. Prevalence, common allergens, non-IgE forms, EAACI 2021 prevention (early egg/peanut), LEAP, 2 auto-injectors, action plans, dietitian, OIT (peanut), natural history recalled, marked. Calculator: facheck. */
registerPage({
id: "food-allergy",
title: "Food allergy (IgE-mediated and non-IgE)",
subtitle: "Food allergy affects up to 6–8% of young children and 2–3% of adults. IgE-mediated reactions occur within minutes to 2 hours: urticaria, angioedema, vomiting, wheeze, and anaphylaxis. Common triggers are milk, egg, peanut, tree nuts, sesame, wheat, soy, fish and shellfish. Non-IgE forms are delayed (FPIES, proctocolitis, eosinophilic oesophagitis). EAACI 2023 diagnosis starts with an allergy-focused history, then sensitisation tests (skin prick test, specific IgE, component testing such as Ara h 2 for peanut, and BAT where available). The oral food challenge is the reference standard for equivocal cases. Testing without a suggestive history causes over-diagnosis. Management: avoid the specific allergen with dietitian support (maintain nutrition), give a written emergency plan, and prescribe two adrenaline auto-injectors when there is anaphylaxis risk (asthma, nut allergy, previous anaphylaxis). Re-assess periodically, since milk and egg allergy are often outgrown. Prevention: introduce peanut and egg early (4–6 months) in high-risk infants (LEAP). Oral immunotherapy is an option in specialist centres.",
age: "Infants to adults", specs: ["paeds","medicine","derm"],
keywords: ["food allergy","IgE-mediated food allergy","peanut allergy","egg allergy","tree nut allergy","oral food challenge","skin prick test","specific IgE","component testing Ara h 2","adrenaline auto-injector","early peanut introduction","FPIES","food allergy action plan"],
related: ["anaphylaxis-child","anaphylaxis-adult","cows-milk-allergy","eczema","urticaria","eosinophilic-oesophagitis","asthma-child","allergic-rhinitis","feeding-difficulties-child","coeliac-malabsorption"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">History first, then sIgE/SPT (BAT if available);${r(1)} component testing (Ara h 2) supports peanut diagnosis;${r(1,2)} oral food challenge is the reference standard for equivocal cases.${r(1)}</p>
<div class="glance">
<div><h4>Onset</h4><p>&lt; 2 h (IgE).</p></div>
<div><h4>Test</h4><p>SPT / sIgE.</p></div>
<div><h4>Confirm</h4><p>Food challenge.</p></div>
<div><h4>Avoid</h4><p>With dietitian.</p></div>
<div><h4>Carry</h4><p>Adrenaline.</p></div>
<div><h4>Prevent</h4><p>Early peanut/egg.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Specific IgE testing is limited; diagnosis relies on clear history and supervised reintroduction in hospital for uncertain cases ${LB.loc()}. Adrenaline auto-injectors are often unavailable — teach families to use IM adrenaline from an ampoule and syringe, and have a written plan for school ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence rising, including in Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of oral tolerance; sensitisation via inflamed skin (eczema) — dual-allergen exposure hypothesis; IgE on mast cells triggers degranulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BAT availability; challenge protocols.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Urticaria, angioedema, vomiting, abdominal pain, cough, wheeze, stridor, collapse; pollen-food syndrome (oral itch, raw fruit).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Food intolerance (lactose), food poisoning, scombroid, coeliac, eosinophilic oesophagitis, FPIES, panic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Targeted SPT/sIgE only to foods suggested by history.</li><li>Component tests (Ara h 2, Cor a 14, Ana o 3).</li><li>Oral food challenge in a facility able to treat anaphylaxis.</li></ul>
` },

{ id: "staging", title: "Food allergy tool", html: `
<p>Tick features: the tool assesses likelihood and plan.</p>
<div class="calc" data-calc="facheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Strict avoidance of confirmed allergens; label reading; dietitian.</li><li>Antihistamine for mild reactions; IM adrenaline for anaphylaxis.</li><li>Two adrenaline auto-injectors if anaphylaxis risk; written plan; school training.</li><li>Treat asthma optimally.</li><li>Reassess (tests/OFC) periodically for tolerance.${r(1)}</li><li>Oral immunotherapy in specialist centres.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("cetirizine")}; ${dr("salbutamol")}; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with severe eczema: early allergen introduction after assessment.</li><li>Adolescents: highest fatal anaphylaxis risk; carry adrenaline.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Positive peanut IgE, eats peanut without symptoms", "Tolerant — continue eating"],["Child with eczema, panel of many positive IgE", "Don't avoid foods without history"],["Asthma + peanut reaction", "Auto-injectors, asthma control"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaphylaxis, death, nutritional deficiency, anxiety, reduced quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly review; update plan and devices.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reaction after food", [F.s("Allergy-focused history"), F.a, F.d("IgE-type?"), F.b([["Yes", F.e("SPT/sIgE → OFC if equivocal; plan, adrenaline")], ["Delayed", F.e("Non-IgE pathway: elimination/reintroduction")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening panels", "False positives", "History-guided tests"],["Antihistamine for anaphylaxis", "Delay adrenaline", "IM adrenaline first"],["Unnecessary diets", "Malnutrition", "Dietitian, OFC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Onset of IgE reactions?", "Minutes to 2 hours.")}
${qa("Intern/MO", "Reference standard test?", "Oral food challenge.")}
${qa("Specialist", "Peanut component predicting true allergy?", "Ara h 2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Santos AF, et al. EAACI guidelines on diagnosis of IgE-mediated food allergy (2023) (via search summary). <a href="https://eprints.soton.ac.uk/483311/1/Allergy_2023_Santos_EAACI_guidelines_on_the_diagnosis_of_IgE_mediated_food_allergy.pdf" target="_blank" rel="noopener">Southampton</a></li>
<li id="ref-2">EAACI diagnosis guideline (McMaster record) (via search summary). <a href="https://experts.mcmaster.ca/display/publication3300523" target="_blank" rel="noopener">McMaster</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["History-first, sIgE/SPT/BAT, Ara h 2, OFC, reassessment", "<span class='warn'>Search summary</span>", "EAACI 2023"],["Prevention, auto-injectors, OIT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "facheck"]], "qc")}
` }
]
});
