/* Nonketotic hyperglycinaemia — NEW (batch N-434, 22 Dec 2026). Related: neoseizure-child, inborn-errors-metabolism, developmental-epileptic-encephalopathies, floppy-infant, pyridoxine-dependent-epilepsy, epilepsy-child, devdelay-child, intellectual-disability-adult, molybdenum-cofactor-deficiency, genetic-counselling. Sources (search summaries): GeneReviews Nonketotic hyperglycinemia NBK1357 (PubMed 20301531 — suggestive findings with isolated raised plasma glycine, normal urine organic acids, CSF and plasma glycine by phenotype); MedlinePlus Genetics nonketotic hyperglycinemia, GLDC and AMT (GLDC ~80%, AMT ~20%, glycine cleavage system, autosomal recessive, severity by residual activity); Genet Med 2016 gim201674; PubMed 27362913 (genetic basis). Neonatal clinical course with hiccups, myoclonus and burst suppression, the paired CSF-to-plasma ratio thresholds and blood-staining caveat, the contraindication to valproate, sodium benzoate and NMDA-blocking treatment, prognosis and differential recalled, marked. Calculator: nkhcalc. */
registerPage({
id: "nonketotic-hyperglycinaemia",
title: "Nonketotic hyperglycinaemia",
subtitle: "GeneReviews and MedlinePlus (via search summary): about 80% of cases result from mutations in GLDC and about 20% from AMT, both encoding parts of the glycine cleavage system, so that mutations in either impair the system's ability to break down glycine; inheritance is autosomal recessive; severity tracks residual enzyme activity, with variants that completely eliminate activity causing severe disease and those preserving some activity causing the attenuated form; suggestive findings include isolated elevated plasma glycine, particularly with hyperactivity, developmental delay and/or seizures, and the urine organic acid profile is expected to be normal although small elevations of multiple acylglycine esters can occasionally be seen; GeneReviews tabulates cerebrospinal fluid and plasma glycine concentrations by phenotype; treatment details for sodium benzoate and dextromethorphan and the exact CSF-to-plasma ratio thresholds were not retrieved. Recalled: the classic neonatal presentation is a baby who feeds and behaves normally for the first hours to days and then becomes progressively lethargic, profoundly hypotonic, apnoeic and comatose within the first week, often needing ventilation, with hiccups that may have been noticed in utero and, very characteristically, erratic myoclonic jerks and a burst-suppression pattern on EEG; many survive the neonatal period once ventilation is withdrawn and breathe spontaneously again, but are left with severe intellectual disability, intractable epilepsy and spasticity; the attenuated form presents later with developmental delay, hyperactivity, chorea and treatable seizures; the diagnostic test is paired cerebrospinal fluid and plasma glycine — a raised CSF glycine with a raised CSF-to-plasma ratio (roughly above 0.08 in the classic form, against a normal of under about 0.02) is essentially diagnostic, provided the sample is not blood-stained, which falsely raises the value; plasma glycine alone is not enough, and valproate raises glycine and must be avoided as it worsens the condition; treatment is not curative — sodium benzoate conjugates glycine and lowers plasma levels, dextromethorphan or ketamine block the NMDA receptor glycine site, and seizures are treated with standard antiseizure medicines other than valproate; ketogenic diet has been tried; honest prognostic discussion and palliative planning are central, and pregnancies can be tested prenatally once variants are known; differential — hypoxic-ischaemic encephalopathy, sepsis, pyridoxine-dependent epilepsy, molybdenum cofactor deficiency, urea cycle disorders and other neonatal epileptic encephalopathies.",
age: "Newborns, infants and children", specs: ["neuro","paeds","neo"],
keywords: ["nonketotic hyperglycinaemia","glycine encephalopathy","gldc","amt","lethargic apnoeic newborn","burst suppression eeg newborn","hiccups in utero","csf glycine ratio"],
related: ["neoseizure-child","inborn-errors-metabolism","developmental-epileptic-encephalopathies","floppy-infant","pyridoxine-dependent-epilepsy","epilepsy-child","devdelay-child","intellectual-disability-adult","molybdenum-cofactor-deficiency","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A term newborn who was well for a day or two and then becomes floppy, lethargic, apnoeic and comatose, with erratic myoclonic jerks, hiccups and burst suppression on EEG, should have paired cerebrospinal fluid and plasma glycine measured — a raised CSF glycine with a raised ratio is diagnostic of nonketotic hyperglycinaemia; there is no curative treatment, sodium benzoate and NMDA-site blockers only partly help, and valproate must never be used because it worsens the disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Day 1–5.</p></div>
<div><h4>Baby</h4><p>Floppy, apnoeic.</p></div>
<div><h4>EEG</h4><p>Burst suppression.</p></div>
<div><h4>Test</h4><p>CSF:plasma glycine.</p></div>
<div><h4>Never</h4><p>Valproate.</p></div>
<div><h4>Talk</h4><p>Prognosis early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a term baby with encephalopathy and no history of birth asphyxia deserves a lumbar puncture with a paired blood sample for glycine before the picture is put down to hypoxic-ischaemic encephalopathy or sepsis. Take the CSF cleanly — a blood-stained sample invalidates the ratio. Avoid ${dr("valproate")}; discuss prognosis honestly with the family ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; autosomal recessive; severe and attenuated forms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The glycine cleavage system fails, so glycine accumulates and acts both as an inhibitory transmitter in the brainstem (causing apnoea and hypotonia) and at the NMDA receptor glycine site in the cortex (causing seizures).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of benzoate and NMDA blockade in the classic form.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Lethargy, hypotonia, apnoea and coma in the first days of life.</li><li>Erratic myoclonus, hiccups, burst suppression on EEG.</li><li>Attenuated form: delay, hyperactivity, chorea, treatable seizures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hypoxic-ischaemic encephalopathy", "Birth events, acidosis, different MRI"],["Pyridoxine-dependent epilepsy", "Seizures stop with pyridoxine"],["Molybdenum cofactor deficiency", "Low urate, raised S-sulphocysteine"],["Urea cycle disorder", "High ammonia, respiratory alkalosis"],["Sepsis or meningitis", "Positive cultures, CSF pleocytosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Paired CSF and plasma glycine with the ratio (clean, non-bloody tap).</li><li>Urine organic acids (normal); ammonia, lactate to exclude mimics.</li><li>GLDC and AMT sequencing with deletion analysis; EEG and MRI.</li></ul>
` },

{ id: "staging", title: "Nonketotic hyperglycinaemia tool", html: `
<p>Enter CSF and plasma glycine: the tool calculates the ratio and guides treatment.</p>
<div class="calc" data-calc="nkhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sodium benzoate to lower plasma glycine; monitor levels.${r(1,2)}</li><li>Dextromethorphan or ketamine at the NMDA glycine site.</li><li>Standard antiseizure medicines — never valproate.</li><li>Feeding support, honest prognostic discussion and palliative planning.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Valproate raises glycine and worsens the disease; avoid it in any unexplained neonatal encephalopathy until glycine is known.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Attenuated form: much better outlook, seizures often controllable.</li><li>Families: prenatal testing once variants are known.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ventilated newborn, diagnosis confirmed", "Discuss goals of care; many breathe again spontaneously"],["Blood-stained CSF", "Repeat the tap — the ratio is unreliable"],["Refractory seizures", "Review drugs, stop valproate, consider ketogenic diet"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intractable epilepsy, severe intellectual disability, spasticity, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly neurology, feeding and palliative review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained neonatal encephalopathy with myoclonus", [F.s("Paired CSF and plasma glycine; EEG; exclude sepsis and ammonia rise"), F.a, F.d("CSF glycine and ratio raised?"), F.b([["Yes", F.e("Nonketotic hyperglycinaemia: benzoate, NMDA blocker, avoid valproate")], ["No", F.e("Other neonatal encephalopathies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on plasma glycine alone", "Diagnosis missed", "Measure paired CSF and plasma"],["Giving valproate", "Worsens the disease", "Avoid until glycine is known"],["Assuming birth asphyxia", "No diagnosis or counselling", "Test when the history does not fit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which system fails?", "The glycine cleavage system.")}
${qa("Intern/MO", "Diagnostic test?", "Paired CSF and plasma glycine with the ratio.")}
${qa("Specialist", "Which drug is contraindicated?", "Valproate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Nonketotic hyperglycinemia (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301531/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MedlinePlus Genetics. Nonketotic hyperglycinemia (via search summary). <a href="https://medlineplus.gov/genetics/condition/nonketotic-hyperglycinemia" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and proportions, severity by residual activity, diagnostic findings", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Neonatal course, ratio thresholds and caveats, valproate contraindication, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nkhcalc"]], "qc")}
` }
]
});
