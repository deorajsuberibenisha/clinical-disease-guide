/* Catatonia — NEW (batch N-143, 22 Dec 2026). Related: psychosis-adult, bipolar-adult, depression-adult, autoimmune-encephalitis, neuroleptic-malignant-syndrome, delirium-adult, adhd-autism-child. Sources (search summaries): Rogers JP et al. Catatonia: demographic, clinical and laboratory associations / BAP consensus guidelines on catatonia (J Psychopharmacol 2023) and Rogers JP et al. Clin Med 2023 summary: validated scale (Bush-Francis, Northoff); lorazepam challenge 1–2 mg, reassess ~5 min (IV) when diagnosis uncertain; lorazepam preferred benzodiazepine; bilateral ECT ≥ 2/week; malignant catatonia → ECT if partial/no lorazepam response within 48–72 h; NHS Scotland catatonia guideline. Marked: lorazepam maintenance doses, antipsychotic caution (expert). Calculator: bfcrs. */
registerPage({
id: "catatonia",
title: "Catatonia",
subtitle: "A treatable syndrome of mutism, immobility, staring, posturing, rigidity and withdrawal, seen in mood disorders, schizophrenia, autism and medical illness (encephalitis, metabolic). A lorazepam challenge confirms and treats it; ECT is used if lorazepam fails, urgently in malignant catatonia.",
age: "Adolescents and adults", specs: ["psych","neuro"],
keywords: ["catatonia","Bush-Francis","lorazepam challenge","stupor","mutism","malignant catatonia","posturing"],
related:["psychosis-adult","bipolar-adult","depression-adult","autoimmune-encephalitis","neuroleptic-malignant-syndrome","delirium-adult","adhd-autism-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use a validated scale (Bush-Francis); give a <b>lorazepam challenge</b> when the diagnosis is uncertain; lorazepam is the preferred benzodiazepine; ECT for non-response, urgently in malignant catatonia.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Mutism, stupor.</p></div>
<div><h4>Scale</h4><p>Bush-Francis.</p></div>
<div><h4>Lorazepam</h4><p>Test + treat.</p></div>
<div><h4>Medical</h4><p>Exclude causes.</p></div>
<div><h4>Avoid</h4><p>Antipsychotics early.</p></div>
<div><h4>ECT</h4><p>If no response.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lorazepam injection may be limited; IV/IM diazepam is sometimes substituted ${LB.loc()}. ECT is not routinely available in Bhutan — discuss referral early for malignant or refractory catatonia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Psychiatric", "Depression, bipolar, schizophrenia, autism"],["Neurological", "Autoimmune (NMDA) encephalitis, epilepsy (non-convulsive status), stroke"],["Medical/metabolic", "Hyponatraemia, hepatic, SLE, infections"],["Drugs", "Antipsychotics, benzodiazepine withdrawal"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Thought to involve GABA-A hypofunction and dopamine/glutamate imbalance — hence benzodiazepine response.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>UK BAP 2023 is the main consensus;${r(1)} antipsychotics may worsen catatonia or trigger NMS — use cautiously once improving ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Immobility/stupor, mutism, staring, posturing, catalepsy, waxy flexibility.</li><li>Negativism, echolalia/echopraxia, refusal to eat or drink, grimacing.</li><li>Malignant: fever, autonomic instability, rigidity — overlaps NMS.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Fever, rigidity, high CK after antipsychotic", "NMS"],["Fluctuating attention, disorientation", "Delirium"],["Subtle twitching, EEG changes", "Non-convulsive status"],["Young woman, psychosis, seizures, dyskinesia", "NMDA encephalitis"],["Locked-in eye movements only", "Brainstem stroke"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, U&amp;E, glucose, LFT, CK, TSH, calcium; urine drug screen.</li><li>EEG; MRI and LP if neurological cause suspected (autoimmune antibodies).</li><li>Monitor hydration, nutrition, VTE risk.</li></ul>
` },

{ id: "staging", title: "Bush-Francis screen", html: `
<p>Tick signs: the tool counts the 14 screening items (≥ 2 positive = catatonia likely) (BFCRS).</p>
<div class="calc" data-calc="bfcrs"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lorazepam challenge 1–2 mg IV (or IM/oral), reassess (IV ~5 min; longer for other routes); partial or full improvement supports diagnosis.${r(2)}</li><li>Then regular lorazepam, titrated (often 1–2 mg 6–8-hourly, higher if needed) ${LB.exp()}.</li><li>Treat cause; fluids, nutrition, VTE prophylaxis, pressure care.</li><li>ECT (bilateral, ≥ 2/week) if inadequate response; malignant catatonia → ECT if partial/no response within 48–72 h.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("lorazepam")} first-line; ${dr("diazepam")} if lorazepam unavailable ${LB.exp()}; stop antipsychotics if NMS suspected (${dr("haloperidol")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Autism: catatonia can present as regression in movement and speech.</li><li>Children/adolescents: consider autoimmune encephalitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman with depression, mute, not eating 2 days", "Lorazepam challenge; IV fluids"],["Catatonic patient with fever 39.5 °C, BP swings", "Malignant catatonia/NMS — stop antipsychotics, ICU, lorazepam, ECT referral"],["Partial response to lorazepam 8 mg/day", "Increase dose; plan ECT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, malnutrition, VTE, pressure ulcers, aspiration, contractures, death (malignant).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat BFCRS to monitor; slow benzodiazepine taper after resolution and treatment of cause ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected catatonia", [F.s("BFCRS; medical work-up"), F.a, F.e("Lorazepam challenge"), F.a, F.d("Response?"), F.b([["Yes", F.e("Regular lorazepam; treat cause")], ["No/malignant", F.e("ECT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving haloperidol to a 'stuporous psychotic' patient", "NMS, worsening", "Think catatonia; lorazepam"],["Missing medical cause", "Encephalitis missed", "EEG, MRI, LP"],["Neglecting fluids/VTE", "Complications", "Supportive bundle"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Scale?", "Bush-Francis Catatonia Rating Scale.")}
${qa("Intern/MO", "Diagnostic test?", "Lorazepam challenge 1–2 mg.")}
${qa("Specialist", "Malignant catatonia not responding in 48–72 h?", "ECT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rogers JP et al. British Association for Psychopharmacology consensus guidelines on catatonia. J Psychopharmacol 2023 (via search summary). <a href="https://discovery.ucl.ac.uk/10168158/6/02698811231158232.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-2">Rogers JP et al. Diagnosis and treatment of catatonia. Clin Med 2023 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10101189/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BAP 2023", "<span class='warn'>Search summary</span>", "Challenge, ECT"],["Doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bfcrs"]], "qc")}
` }
]
});
