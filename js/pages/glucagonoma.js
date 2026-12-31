/* Glucagonoma and necrolytic migratory erythema — NEW (batch N-407, 22 Dec 2026). Related: neuroendocrine-tumours, diabetes-skin-manifestations, zinc-deficiency, vte-prophylaxis, vte-adult, pancreatic-cancer, multiple-endocrine-neoplasia, anaemia-adult, generalised-pruritus, scurvy-pellagra. Sources (search summaries): Review 2025 (PMC12413680 — features, period comparison); pooled 425-case analysis (PMC7465236 — frequencies, metastases 49.2%, 31.4-month delay); MSD/Merck Manual Professional Glucagonoma (glucagon > 1000 pg/mL, confounders, CT then EUS, surgery, somatostatin analogues, PRRT, zinc/amino acid); PubMed 29435000; PMC4769757; J Gen Intern Med 2013 (s11606-013-2490-5). NME morphology/sites, histology, hypoaminoacidaemia, pseudoglucagonoma, MEN1, anticoagulation, DOTATATE and chromogranin recalled, marked. Calculator: glucacalc. */
registerPage({
id: "glucagonoma",
title: "Glucagonoma and necrolytic migratory erythema",
subtitle: "Reviews and MSD Manual (via search summary): rare, well-differentiated, slow-growing pancreatic neuroendocrine tumour; features necrolytic migratory erythema (NME), weight loss, diabetes, anaemia, venous thrombosis, diarrhoea and neuropsychiatric disturbance; pooled 425 cases — NME 82.4%, diabetes 68.5%, weight loss 60.2%, anaemia 49.6%; metastases at diagnosis 49.2%; mean delay symptoms to diagnosis 31.4 months; glucagon usually > 1000 pg/mL (normal < 200), moderate rises in renal failure, pancreatitis, stress, fasting; localise with CT then endoscopic ultrasound, MRI/PET if CT negative; surgery curative early and relieves all symptoms; unresectable — octreotide/lanreotide (relieve rash but may worsen glucose tolerance), PRRT, targeted therapy, chemotherapy; zinc and amino/fatty acid infusions used for the rash. Recalled: NME — erythematous migrating patches with central blistering, erosion and crusting, peripheral spread, in groin, perineum, buttocks, lower legs, perioral; angular cheilitis, glossitis; biopsy — superficial epidermal necrosis with pale keratinocytes; hypoaminoacidaemia; pseudoglucagonoma (NME without tumour) in cirrhosis, coeliac, pancreatitis; MEN1 association (~10%); anticoagulation prophylaxis for thrombosis risk; Ga-68 DOTATATE PET for staging; chromogranin A.",
age: "Adults (40–60 years)", specs: ["onc","derm","endo","gi"],
keywords: ["glucagonoma","necrolytic migratory erythema","nme rash","glucagon tumour","pancreatic neuroendocrine tumour rash","diabetes weight loss rash","4d syndrome","pseudoglucagonoma","perineal rash diabetes"],
related: ["neuroendocrine-tumours","diabetes-skin-manifestations","zinc-deficiency","vte-prophylaxis","vte-adult","pancreatic-cancer","multiple-endocrine-neoplasia","anaemia-adult","generalised-pruritus","scurvy-pellagra"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, migrating red rash with blisters, erosions and crusts in the groin, buttocks, legs and around the mouth, which keeps failing treatment as eczema or candida, together with new diabetes, weight loss and anaemia, suggests a glucagonoma; check fasting glucagon (usually over 1000 pg/mL), image the pancreas (CT then EUS/DOTATATE PET), give thromboprophylaxis, and refer for surgery — somatostatin analogues, nutrition, zinc and amino acids settle the rash if the tumour cannot be removed.${r(1,2)}</p>
<div class="glance">
<div><h4>Rash</h4><p>NME.</p></div>
<div><h4>Plus</h4><p>Diabetes, weight loss.</p></div>
<div><h4>Test</h4><p>Glucagon &gt; 1000.</p></div>
<div><h4>Image</h4><p>CT, EUS.</p></div>
<div><h4>Treat</h4><p>Surgery.</p></div>
<div><h4>Risk</h4><p>Thrombosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an unusual erosive perineal or leg rash with new diabetes and weight loss deserves a biopsy and abdominal CT at JDWNRH; glucagon assay, DOTATATE PET and pancreatic surgery may need referral abroad; ${dr("octreotide")} can control symptoms meanwhile ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 20 million per year; most are malignant with liver metastases at diagnosis.${r(1,2)}</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Excess glucagon drives gluconeogenesis and protein catabolism, causing hyperglycaemia, weight loss, low amino acids and epidermal necrosis; zinc and fatty acid deficiency contribute to the rash.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Relative role of amino acid vs zinc deficiency in NME is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>NME: annular, migrating, blistering, crusted plaques (intertriginous, perioral, distal legs).</li><li>Glossitis, angular cheilitis, alopecia, nail dystrophy.</li><li>Diabetes, weight loss, normocytic anaemia, diarrhoea, depression.</li><li>DVT/PE.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Intertrigo/candida", "Satellite lesions, responds to antifungal"],["Acrodermatitis enteropathica", "Low zinc, infants"],["Pellagra", "Photo-distributed, diarrhoea, dementia"],["Pemphigus foliaceus", "Antibodies"],["Pseudoglucagonoma", "Cirrhosis/coeliac, normal pancreas"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting glucagon, glucose/HbA1c, FBC, zinc, amino acids, chromogranin A.</li><li>Skin biopsy (edge of lesion).</li><li>CT pancreas, EUS, Ga-68 DOTATATE PET; screen for MEN1.</li></ul>
` },

{ id: "staging", title: "Glucagonoma tool", html: `
<p>Enter glucagon level and findings: the tool suggests probability and steps.</p>
<div class="calc" data-calc="glucacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical resection (± liver metastasis resection) — potentially curative.${r(1,2)}</li><li>${dr("octreotide")} or lanreotide; monitor glucose (may worsen).</li><li>Nutrition, ${dr("zinc")}, IV ${dr("amino_acids")} for rash; insulin as needed.</li><li>Thromboprophylaxis (${dr("enoxaparin")}); PRRT, everolimus/sunitinib, chemotherapy for advanced disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Somatostatin analogues reduce insulin secretion — adjust diabetes treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MEN1 families: screening for pancreatic NETs.</li><li>Perioperative: high VTE risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Years of 'eczema' in groin with diabetes", "Biopsy, glucagon"],["Rash flares despite octreotide", "Zinc, amino acids, check progression"],["Unresectable liver metastases", "Somatostatin analogue, PRRT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thromboembolism, cachexia, metastatic disease, dilated cardiomyopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Glucagon, imaging and chromogranin every 3–12 months; oncology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Migratory erosive rash + diabetes/weight loss", [F.s("Biopsy, glucagon"), F.a, F.d("Glucagon > 1000?"), F.b([["Yes", F.e("CT/EUS/PET → surgery")], ["No", F.e("Consider pseudoglucagonoma, zinc/pellagra")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antifungals/steroids", "Delay ~3 years", "Biopsy resistant rashes"],["Ignoring new diabetes with rash", "Missed tumour", "Link features"],["No thromboprophylaxis", "Fatal PE", "Assess VTE risk"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic rash?", "Necrolytic migratory erythema.")}
${qa("Intern/MO", "Typical glucagon level?", "Above 1000 pg/mL.")}
${qa("Specialist", "Side effect of octreotide here?", "Worsened glucose tolerance.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Glucagonoma (via search summary). <a href="https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/glucagonoma" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Glucagonoma syndrome pooled analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7465236" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, frequencies, glucagon, imaging, treatment", "<span class='warn'>Search summary</span>", "MSD/reviews"],["Rash morphology, MEN1, VTE, DOTATATE", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "glucacalc"]], "qc")}
` }
]
});
