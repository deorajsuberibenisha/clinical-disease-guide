/* Flushing: approach — NEW (batch N-236, 22 Dec 2026). Related: menopause-adult, acne-rosacea, mastocytosis, neuroendocrine-tumours, phaeochromocytoma, anaphylaxis-adult, thyroid-cancer, alcohol-adult, urticaria, hyperhidrosis. Sources (search summaries): Review of flushing (PMC5161029; PMC4159596 Table 7): benign causes (fever, hyperthermia, menopause/primary gonadal failure, emotional blushing, rosacea) vs serious (carcinoid syndrome, phaeochromocytoma, mastocytosis, NETs, anaphylaxis, medullary thyroid cancer); careful history and examination; phaeochromocytoma flushing rare, follows paroxysm, preceded by pallor; Merck/MSD Manual GI NETs and carcinoid syndrome: 24-h urine 5-HIAA first-line (normal &lt; 10 mg/day, carcinoid usually &gt; 50 mg/day), plasma 5-HIAA alternative, chromogranin A adds sensitivity; ethanol, niacin; AMBOSS carcinoid; mastocytosis — raised tryptase, urinary histamine metabolites, longer flushes with headache, dyspnoea, diarrhoea; Mayo Clinic endocrine teaching case (metanephrines, calcitonin → medullary thyroid cancer); Endokrynologia Polska review. Wet/dry distinction, drug list, tryptase threshold, treatments recalled, marked. Calculator: flushcalc. */
registerPage({
id: "flushing-approach",
title: "Flushing: approach",
subtitle: "Flushing is transient redness of the face, neck and upper chest from vasodilation. Wet flushing (with sweating) is autonomic, e.g. menopause. Dry flushing (no sweat) is from a vasodilator substance, e.g. carcinoid, drugs. Common benign causes: fever or heat, emotional blushing, menopause and hypogonadism, rosacea, alcohol (including the ALDH2-deficiency flush common in East Asians, and disulfiram-like reactions with metronidazole), hot drinks, spicy food, and drugs (niacin, calcium-channel blockers, nitrates, sildenafil, vancomycin \"red man\", opioids, GnRH analogues, tamoxifen, glucocorticoids). Serious causes (rarer): Carcinoid syndrome: dry flushing with diarrhoea, wheeze, right heart valve disease; usually liver metastases from a midgut NET. Test 24-hour urine (or plasma) 5-HIAA: normal under 10 mg/day, carcinoid usually over 50. Avoid serotonin-rich foods (banana, avocado, walnuts) and drugs beforehand. Add chromogranin A; Systemic mastocytosis and mast cell activation: flushing with urticaria pigmentosa, anaphylaxis, diarrhoea. Serum tryptase (over 20 ng/mL suggests systemic mastocytosis) and urinary histamine metabolites; Phaeochromocytoma: usually pallor during attacks, flushing after; headache, palpitations, sweating, hypertension. Plasma free or urine metanephrines; Medullary thyroid cancer: calcitonin; Anaphylaxis: acute; VIPoma, renal cell carcinoma, and polycythaemia vera (plethora); Approach: a flushing diary (triggers, duration, sweating, associated symptoms), examination (rosacea, skin lesions, thyroid, liver, heart murmurs, BP). Targeted tests only if suggestive features. Treatment: avoid triggers. Menopause: HRT, or SSRIs/SNRIs or clonidine. Rosacea: brimonidine or ivermectin cream. Carcinoid: somatostatin analogues (octreotide). Mastocytosis: H1/H2 antihistamines, mast cell stabilisers. Beta-blockers for some.",
age: "Adults", specs: ["medicine","endo","derm"],
keywords: ["flushing","wet vs dry flushing","carcinoid syndrome 5-HIAA","mastocytosis tryptase flushing","phaeochromocytoma metanephrines","menopausal hot flushes","rosacea flushing","alcohol flush ALDH2","niacin flushing","red man syndrome vancomycin","medullary thyroid cancer calcitonin","flushing diary"],
related: ["menopause-adult","acne-rosacea","mastocytosis","neuroendocrine-tumours","phaeochromocytoma","anaphylaxis-adult","thyroid-cancer","alcohol-adult","urticaria","hyperhidrosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most flushing is benign (menopause, rosacea, alcohol, drugs, heat, emotion); dry flushing with diarrhoea/wheeze → 5-HIAA (carcinoid); with urticaria/anaphylaxis → tryptase (mastocytosis); with pallor, headache, hypertension → metanephrines; keep a flushing diary.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Menopause, rosacea.</p></div>
<div><h4>Drugs</h4><p>Niacin, CCB, nitrates.</p></div>
<div><h4>Diarrhoea</h4><p>5-HIAA.</p></div>
<div><h4>Urticaria</h4><p>Tryptase.</p></div>
<div><h4>Hypertension</h4><p>Metanephrines.</p></div>
<div><h4>Diary</h4><p>Triggers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol (ara) flushing and rosacea are common; 5-HIAA, tryptase and metanephrines need referral laboratories — reserve for patients with suggestive associated features ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distinguish benign from rare serious causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autonomic (wet) or mediator-driven (dry) cutaneous vasodilation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of urine vs plasma 5-HIAA.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Episodic redness; associated diarrhoea, wheeze, urticaria, palpitations.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Menopause, rosacea, alcohol, drugs, carcinoid, mastocytosis, phaeochromocytoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diary; FSH if perimenopausal uncertain.</li><li>5-HIAA, chromogranin A, tryptase, metanephrines, calcitonin as indicated.</li></ul>
` },

{ id: "staging", title: "Flushing tool", html: `
<p>Tick features: the tool suggests likely cause and tests.</p>
<div class="calc" data-calc="flushcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Trigger avoidance; treat cause.${r(1)}</li><li>Specific therapy for carcinoid/mastocytosis.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("octreotide")} (carcinoid); ${dr("cetirizine")} (mastocytosis); ${dr("propranolol")} (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Men with hot flushes: androgen deprivation, hypogonadism.</li><li>Children: rare — consider mastocytosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dry flushing, diarrhoea, liver lesions", "5-HIAA, CgA, NET work-up"],["Flushing with hives and syncope", "Tryptase (during and baseline)"],["Flushing on amlodipine", "Switch agent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Carcinoid heart disease; anaphylaxis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review diary after trigger changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Flushing", [F.s("Diary, drugs, menopause, rosacea"), F.a, F.d("Diarrhoea, urticaria, hypertension?"), F.b([["Yes", F.e("5-HIAA / tryptase / metanephrines")], ["No", F.e("Benign — reassure, trigger avoidance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["5-HIAA after bananas", "False positive", "Diet restriction"],["Testing everyone", "False positives", "Target"],["Missing drug cause", "Ongoing symptoms", "Drug review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in women 50?", "Menopause.")}
${qa("Intern/MO", "Carcinoid screening test?", "Urine 5-HIAA.")}
${qa("Specialist", "Mastocytosis marker?", "Serum tryptase.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Flushing: differential diagnosis review (PMC5161029) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5161029" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual. GI neuroendocrine tumours and carcinoid syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/gastrointestinal-neuroendocrine-tumors-and-carcinoid-syndrome" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Mayo Clinic. A flushing disorder (teaching case) (via search summary). <a href="https://mayoclinic.org/medical-professionals/endocrinology/news/a-flushing-disorder-a-case-from-the-endocrine-teaching-clinics/MAC-20429375" target="_blank" rel="noopener">Mayo</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Benign vs serious, 5-HIAA, tryptase, metanephrines", "<span class='warn'>Search summary</span>", "Review/MSD/Mayo"],["Wet/dry, drug list, treatments", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "flushcalc"]], "qc")}
` }
]
});
