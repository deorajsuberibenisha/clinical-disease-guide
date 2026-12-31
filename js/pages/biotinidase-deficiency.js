/* Biotinidase deficiency — NEW (batch N-392, 22 Dec 2026). Related: inborn-errors-metabolism, organic-acidaemias, infspasm-child, epilepsy-child, hair-loss, eczema, hearing-loss, floppy-infant, developmental-regression, metabolic-acidosis. Sources (search summaries): GeneReviews Biotinidase deficiency (NBK1322 — onset, features, 76% hearing loss, lifelong biotin for profound and partial, prevention by early treatment, rapid seizure response); NORD and MedlinePlus Genetics summaries; PMC7211084. Dose 5–10 mg/day from an uncited secondary source; mechanism, rash, lab findings, enzyme thresholds, differentials, diet and assay interference recalled, marked. Calculator: btdcalc. */
registerPage({
id: "biotinidase-deficiency",
title: "Biotinidase deficiency",
subtitle: "GeneReviews NBK1322, NORD, MedlinePlus (via search summary): untreated profound deficiency presents from about 1 week to 10 years — seizures, hypotonia, hair loss, skin rash, optic atrophy; about 76% of untreated symptomatic children have sensorineural hearing loss that usually does not recover with biotin; partial deficiency milder, symptoms during stress/illness; all with profound and partial deficiency treated with oral free biotin for life; biotin from birth prevents symptoms (newborn screening); seizures often stop within minutes to hours of biotin; standard dose 5–10 mg/day (Wikipedia, uncited). Recalled: autosomal recessive; biotinidase recycles biotin — deficiency causes multiple carboxylase deficiency; features — refractory seizures including infantile spasms, eczematous/seborrhoeic rash around eyes, nose, mouth, alopecia, conjunctivitis, candidiasis, ataxia, developmental delay, breathing problems (stridor, apnoea), metabolic acidosis, lactic acidosis, hyperammonaemia mild, organic aciduria (3-hydroxyisovalerate); diagnosis — serum biotinidase activity (profound under 10%, partial 10–30% of mean), genes; differentials — holocarboxylase synthetase deficiency (neonatal, needs higher biotin), zinc deficiency/acrodermatitis, nutritional biotin deficiency (raw egg whites, parenteral nutrition); avoid raw eggs; hearing and eye checks; biotin interferes with some lab immunoassays (thyroid, troponin).",
age: "Infants and young children (screened at birth where available)", specs: ["paeds","neo","neuro","derm"],
keywords: ["biotinidase deficiency","biotin deficiency","multiple carboxylase deficiency","seizures with alopecia and rash","baby hair loss seizures","biotin treatment seizures","newborn screening biotinidase","refractory seizures infant rash","holocarboxylase"],
related: ["inborn-errors-metabolism","organic-acidaemias","infspasm-child","epilepsy-child","hair-loss","eczema","hearing-loss","floppy-infant","developmental-regression","metabolic-acidosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with hard-to-control seizures, floppiness, patchy hair loss and a scaly rash around the eyes, nose and mouth (sometimes with breathing problems, hearing or vision loss, or lactic acidosis) may have biotinidase deficiency — a cheap, completely treatable inherited disorder; send a biotinidase level and give oral biotin (5–10 mg daily) straight away without waiting for the result: seizures often stop within hours, but hearing and vision already lost may not come back.${r(1,2)}</p>
<div class="glance">
<div><h4>Seizures</h4><p>Refractory.</p></div>
<div><h4>Skin</h4><p>Rash, alopecia.</p></div>
<div><h4>Also</h4><p>Hearing, optic atrophy.</p></div>
<div><h4>Test</h4><p>Biotinidase level.</p></div>
<div><h4>Treat</h4><p>Biotin daily, life.</p></div>
<div><h4>Response</h4><p>Hours.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborn metabolic screening is not universal; any infant with infantile spasms or refractory seizures plus rash or hair loss should be given an oral biotin trial while blood (or a dried blood spot) is sent for biotinidase activity through JDWNRH; arrange hearing and eye checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Profound deficiency about 1 in 80,000 and partial about 1 in 30,000 births in screened populations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Biotinidase releases biotin from proteins in food and recycles it in the body; without it, biotin-dependent carboxylases fail (multiple carboxylase deficiency), causing organic acid build-up, lactic acidosis and damage to brain, skin, optic and auditory nerves.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biotin dose ranges differ between sources (commonly 5–10 mg/day; higher in some protocols); partial deficiency treatment is advised by GeneReviews but some centres observe.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Seizures (myoclonic, infantile spasms), hypotonia, lethargy, developmental delay, ataxia.</li><li>Skin: periorificial eczematous rash, alopecia, conjunctivitis, candida infections.</li><li>Breathing: stridor, apnoea, hyperventilation.</li><li>Sensorineural hearing loss, optic atrophy (vision loss).</li><li>Metabolic: lactic acidosis, ketoacidosis, mild hyperammonaemia, organic aciduria.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Holocarboxylase synthetase deficiency", "Neonatal onset, normal biotinidase"],["Zinc deficiency (acrodermatitis enteropathica)", "Low zinc, diarrhoea, similar rash"],["Nutritional biotin deficiency", "Raw egg white diet, parenteral nutrition"],["Other infantile epileptic encephalopathy", "No rash/alopecia, normal biotinidase"],["Seborrhoeic/atopic dermatitis", "No neurological features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum biotinidase activity: profound under 10% of mean normal, partial 10–30%.</li><li>Blood gas, lactate, ammonia, urine organic acids (3-hydroxyisovaleric acid), acylcarnitines (C5-OH).</li><li>BTD gene testing; screen siblings.</li><li>Hearing test, eye examination; EEG and MRI as needed.</li></ul>
` },

{ id: "staging", title: "Biotinidase tool", html: `
<p>Enter enzyme activity and features: the tool classifies severity and gives treatment steps.</p>
<div class="calc" data-calc="btdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral free biotin 5–10 mg once daily for life (start immediately if suspected).${r(1,2)}</li><li>Treat acute metabolic acidosis supportively; antiseizure drugs while biotin takes effect (often not needed long term).</li><li>Hearing aids/cochlear implant, vision support, developmental therapy.</li><li>Avoid raw eggs (avidin binds biotin).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Biotin is safe; warn labs — high-dose biotin interferes with some immunoassays (thyroid tests, troponin, hormones) giving false results; stop 2–3 days before such tests if specialist agrees.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Screen-positive newborns: start biotin on confirmation; normal outcome expected.</li><li>Partial deficiency: symptoms only with illness — treat as advised.</li><li>Pregnancy in affected women: continue biotin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infantile spasms not responding, rash and hair loss", "Biotin trial today, send biotinidase"],["Seizures stopped on biotin, family wants to stop", "Explain lifelong need; symptoms return"],["Thyroid tests odd on biotin", "Assay interference — discuss with lab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent hearing loss, optic atrophy, developmental delay, spastic paraparesis (late presenters), death from metabolic crisis if untreated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly hearing and eye checks, development and adherence review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant: refractory seizures + rash/alopecia", [F.s("Send biotinidase, gas, lactate"), F.a, F.d("Biotinidase low?"), F.b([["Yes", F.e("Biotin lifelong, hearing/eye checks")], ["No", F.e("Consider holocarboxylase, other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for the result before biotin", "Ongoing brain/nerve damage", "Treat on suspicion"],["Treating rash as eczema only", "Missed diagnosis", "Ask about seizures, hair loss"],["Stopping biotin when well", "Relapse", "Lifelong therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Treatment?", "Oral biotin for life.")}
${qa("Intern/MO", "Which deficit often does not recover?", "Sensorineural hearing loss.")}
${qa("Specialist", "Profound deficiency threshold?", "Under 10% of mean normal serum activity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Biotinidase deficiency (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1322/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Biotinidase deficiency (via search summary). <a href="https://medlineplus.gov/genetics/condition/biotinidase-deficiency" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Onset, features, hearing, lifelong biotin", "<span class='warn'>Search summary</span>", "GeneReviews"],["Dose, enzyme thresholds, interference", "<span class='warn'>Recalled</span>", "Specialist review"],["Calculator", "<span class='pass'>Tested</span>", "btdcalc"]], "qc")}
` }
]
});
