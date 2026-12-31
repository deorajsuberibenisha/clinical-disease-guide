/* Niemann–Pick disease (ASMD types A/B and type C) — NEW (batch N-393, 22 Dec 2026). Related: lysosomal-storage-disorders, hepatosplenomegaly-child, splenomegaly-approach, hepatomegaly-approach, neonatal-cholestasis, hereditary-ataxias, narcolepsy, developmental-regression, inborn-errors-metabolism, organising-pneumonia. Sources (search summaries): Pineda et al. miglustat in NP-C review (PMC6094874; Orphanet J Rare Dis 2018 s13023-018-0844-0 — NPC1/NPC2, swallowing, survival); olipudase alfa reviews (PMC10361862; EMA news — first therapy for ASMD A/B, not type C); Pharmazeutische Zeitung (ASMD terminology). Type A/B/C features, vertical supranuclear gaze palsy, cataplexy, diagnostic tests, supportive care recalled, marked. Calculator: nipcalc. */
registerPage({
id: "niemann-pick-disease",
title: "Niemann–Pick disease (ASMD types A/B and type C)",
subtitle: "Reviews, EMA and journal summaries (via search summary): NP-C is a neurovisceral lysosomal disorder from NPC1 (95%) or NPC2 mutations; miglustat (inhibits glycosphingolipid synthesis) is the first approved targeted NP-C therapy — stabilises swallowing with survival benefit; acid sphingomyelinase deficiency (ASMD, types A/B and B) — olipudase alfa IV enzyme replacement treats non-CNS disease (hepatosplenomegaly, lung function, platelets; sustained ≥ 24 months); does not cross blood–brain barrier; type C is a different disease and cannot be treated with olipudase. Recalled: autosomal recessive; type A (infantile neurovisceral) — hepatosplenomegaly, failure to thrive, cherry-red spot, neurodegeneration, death by 2–3 years; type B (chronic visceral) — splenomegaly, interstitial lung disease, dyslipidaemia, thrombocytopenia, survival to adulthood; type C — neonatal jaundice/splenomegaly, then vertical supranuclear gaze palsy, ataxia, clumsiness, dysarthria, dysphagia, gelastic cataplexy, seizures, dementia, psychiatric illness in adults; diagnosis — ASM enzyme activity (A/B); NP-C — oxysterols/lysosphingolipids biomarkers, genetic testing (filipin staining historic); foam cells in marrow; supportive care, swallowing assessment, seizure and cataplexy treatment.",
age: "Infants (type A), children/adults (type B), any age from neonate to adult (type C)", specs: ["paeds","neuro","medicine"],
keywords: ["niemann pick","niemann-pick disease","acid sphingomyelinase deficiency","asmd","npc1","vertical gaze palsy child","cherry red spot hepatosplenomegaly","miglustat","olipudase alfa","gelastic cataplexy"],
related: ["lysosomal-storage-disorders","hepatosplenomegaly-child","splenomegaly-approach","hepatomegaly-approach","neonatal-cholestasis","hereditary-ataxias","narcolepsy","developmental-regression","inborn-errors-metabolism","organising-pneumonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"Niemann–Pick" covers two different diseases: acid sphingomyelinase deficiency (types A and B — big liver and spleen, lung disease, low platelets; type A also severe infant brain decline with a cherry-red spot) and Niemann–Pick type C (a cholesterol trafficking disorder — newborn jaundice or a big spleen, then clumsiness, difficulty looking up or down, slurred speech, swallowing problems, laughter-triggered collapses, seizures, dementia or psychosis); test enzyme activity for ASMD and biomarkers plus genes for type C, and refer — olipudase alfa treats ASMD body disease, miglustat slows type C.${r(1,2)}</p>
<div class="glance">
<div><h4>ASMD</h4><p>Liver, spleen, lungs.</p></div>
<div><h4>Type A</h4><p>Infant, cherry-red spot.</p></div>
<div><h4>Type C</h4><p>Vertical gaze palsy.</p></div>
<div><h4>Also</h4><p>Cataplexy, ataxia.</p></div>
<div><h4>ASMD Rx</h4><p>Olipudase alfa.</p></div>
<div><h4>NPC Rx</h4><p>Miglustat.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children or young adults with an unexplained large spleen plus neurological decline (or a big spleen with lung disease) should be referred to the paediatricians or physicians at JDWNRH; enzyme and genetic tests and the specialised therapies need referral abroad through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>ASMD about 1 in 250,000; NP-C about 1 in 100,000–120,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ASMD: lack of acid sphingomyelinase (SMPD1) causes sphingomyelin build-up in macrophages (foam cells) of liver, spleen, marrow, lungs and, in type A, neurons. NP-C: NPC1/NPC2 defects trap unesterified cholesterol and glycosphingolipids in lysosomes, especially in brain and liver.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Older classifications grouped A, B and C together; current practice separates ASMD (A/B) from NP-C because causes and treatments differ.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Type A: hepatosplenomegaly by 3 months, failure to thrive, hypotonia, cherry-red macula, regression; death in early childhood.</li><li>Type B: splenomegaly, hypersplenism, interstitial lung disease, low HDL/high triglycerides, short stature; usually normal intellect.</li><li>NP-C: neonatal cholestasis or isolated splenomegaly; vertical supranuclear gaze palsy, ataxia, dysarthria, dysphagia, gelastic cataplexy, seizures, cognitive decline; adults — psychosis, dementia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gaucher disease", "Bone crises, glucocerebrosidase low"],["Haematological malignancy", "Abnormal blood film, marrow"],["Thalassaemia/portal hypertension", "Haemoglobinopathy, liver disease"],["Wilson disease", "Low caeruloplasmin, KF rings"],["Narcolepsy", "No gaze palsy or splenomegaly"],["Early-onset psychosis", "No neurological or visceral signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ASMD: acid sphingomyelinase activity (dried blood spot or leucocytes), SMPD1 genes; lyso-sphingomyelin biomarker.</li><li>NP-C: oxysterols, lyso-sphingomyelin-509 or bile acid biomarkers; NPC1/NPC2 genes.</li><li>Abdominal ultrasound, platelets, lipids, liver tests, chest HRCT and lung function (ASMD).</li><li>Eye movement exam (saccades), swallowing study, EEG, MRI as indicated.</li></ul>
` },

{ id: "staging", title: "Niemann–Pick tool", html: `
<p>Tick the features: the tool points to ASMD or NP-C and next tests.</p>
<div class="calc" data-calc="nipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ASMD (non-CNS): olipudase alfa IV enzyme replacement — reduces spleen and liver size, improves lung function and platelets.${r(1,2)}</li><li>NP-C: miglustat to stabilise neurological disease (swallowing, ambulation); newer agents (arimoclomol, N-acetyl-L-leucine) where licensed.</li><li>Supportive: nutrition, swallowing therapy, antiseizure drugs, cataplexy treatment (e.g. clomipramine), physiotherapy, psychiatric care.</li><li>Avoid splenectomy where possible (worsens lung disease in ASMD).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Miglustat causes diarrhoea and weight loss (low-disaccharide diet helps) and tremor; olipudase alfa needs dose escalation to avoid infusion reactions and transaminase rises.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with type A: palliative care focus.</li><li>Adults with NP-C: often misdiagnosed as psychiatric illness — look for vertical gaze palsy.</li><li>Siblings: test.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teenager with clumsiness, falls when laughing, big spleen", "Check vertical saccades — NP-C work-up"],["Adult with splenomegaly and breathlessness", "ASMD enzyme test, HRCT"],["Family asks about splenectomy for low platelets", "Avoid; specialist advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, bleeding, lung disease, aspiration pneumonia, seizures, dementia, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist review every 6–12 months: spleen/liver size, lungs, platelets, lipids, neurological scales, swallowing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Splenomegaly ± neurological signs", [F.s("Blood film, liver tests, eye movements"), F.a, F.d("Neurological signs (gaze palsy, cataplexy)?"), F.b([["Yes", F.e("NP-C biomarkers + genes; miglustat")], ["No", F.e("ASM enzyme; olipudase if ASMD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing vertical eye movements", "Missed NP-C", "Check up/down saccades"],["Treating NP-C with enzyme replacement", "Ineffective", "Separate ASMD from NP-C"],["Splenectomy in ASMD", "Worse lungs", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic eye sign of NP-C?", "Vertical supranuclear gaze palsy.")}
${qa("Intern/MO", "Enzyme deficient in types A/B?", "Acid sphingomyelinase.")}
${qa("Specialist", "Approved targeted therapy for NP-C?", "Miglustat.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pineda M et al. Miglustat in Niemann–Pick disease type C (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6094874" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Olipudase alfa for ASMD (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10361862" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Miglustat, olipudase, genetics", "<span class='warn'>Search summary</span>", "Reviews/EMA"],["Type features, tests, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nipcalc"]], "qc")}
` }
]
});
