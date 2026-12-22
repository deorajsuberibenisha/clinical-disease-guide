/* Benzodiazepine and Z-drug overdose — NEW (batch N-161, 22 Dec 2026). Related: poisoning-adult, poisoning-child, opioid-overdose, alcohol-intoxication, tricyclic-overdose, prescription-drug-misuse, depression-adult, substance-use-adult, coma-adult. Sources (search summaries): CMAJ 2016 "Isolated benzodiazepine overdoses are rarely fatal": supportive care; flumazenil contraindicated in unknown/mixed overdose, benzodiazepine tolerance, seizure disorder, prolonged QRS; most intubations involve multiple sedatives; selected large pure ingestions may avoid intubation with flumazenil. Calgary CPT pearl / Utah poison control / CIUSSS antidote page: proconvulsant co-ingestion (TCA, cocaine) contraindicates; 42% of FDA flumazenil seizure cases had TCAs; flumazenil-induced seizures resist benzodiazepines (phenobarbital/propofol); re-sedation — repeat after 20–120 min; consult poison centre. StatPearls (NBK470180). Flumazenil dose (0.2 mg increments), paediatric procedural reversal, withdrawal risk recalled, marked. Calculator: bzdcheck. */
registerPage({
id: "benzodiazepine-overdose",
title: "Benzodiazepine and Z-drug overdose",
subtitle: "Overdose of a benzodiazepine (diazepam, alprazolam, clonazepam, lorazepam) or a Z-drug (zolpidem, zopiclone) alone rarely kills; it causes drowsiness and slurred speech, and occasionally coma with breathing problems. Danger comes from mixtures with alcohol, opioids or other sedatives. Supportive care is the treatment. Flumazenil is rarely appropriate and can cause seizures.",
age: "Adults and children", specs: ["emerg","medicine","psych"],
keywords: ["benzodiazepine overdose","diazepam overdose","alprazolam overdose","clonazepam overdose","zolpidem overdose","sleeping pill overdose","flumazenil","sedative overdose"],
related: ["poisoning-adult","poisoning-child","opioid-overdose","tricyclic-overdose","prescription-drug-misuse","depression-adult","substance-use-adult","coma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Isolated benzodiazepine overdose is rarely fatal — supportive care.${r(1)} Flumazenil is contraindicated in mixed/unknown overdose, dependence, seizure disorder or wide QRS.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Sedation, normal vitals.</p></div>
<div><h4>Danger</h4><p>+ alcohol/opioid.</p></div>
<div><h4>Care</h4><p>Airway, position, monitor.</p></div>
<div><h4>Check</h4><p>Glucose, ECG, paracetamol.</p></div>
<div><h4>Flumazenil</h4><p>Rarely.</p></div>
<div><h4>After</h4><p>Psychiatric review.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diazepam, alprazolam and clonazepam are the benzodiazepines most often taken in overdose; nitrazepam and diazepam misuse is reported among young people ${LB.loc()}. Flumazenil may not be stocked — supportive care is sufficient for most ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Severe respiratory depression and haemodynamic instability are rare in pure benzodiazepine overdose;${r(1)} elderly, children, lung disease and co-ingestants increase risk.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Benzodiazepines enhance GABA-A chloride channel opening; ceiling effect alone, but synergy with alcohol, opioids, barbiturates.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Some toxicologists use flumazenil in selected pure ingestions to avoid intubation;${r(1)} others avoid it almost entirely ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Drowsiness, ataxia, slurred speech, nystagmus, coma with near-normal vital signs.</li><li>Abnormal vitals (hypotension, tachycardia, wide QRS, hypoventilation) suggest co-ingestion.</li><li>Paradoxical agitation in children/elderly.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Opioid, alcohol, GHB, antipsychotic, TCA, hypoglycaemia, head injury, post-ictal state, stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, ECG (QRS/QT), paracetamol and salicylate levels, VBG, U&amp;E, CK if long lie.</li><li>Urine screen rarely changes management.</li></ul>
` },

{ id: "staging", title: "Flumazenil check", html: `
<p>Tick features: the tool checks contraindications and suggests management.</p>
<div class="calc" data-calc="bzdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway: recovery position; jaw thrust; intubate if airway not protected and not improving.</li><li>Oxygen, monitor SpO₂/ETCO₂, observe 4–6 h after ingestion (longer for long-acting drugs) ${LB.exp()}.</li><li>Activated charcoal only if co-ingestant warrants and airway protected.</li><li>Naloxone if opioid suspected.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Flumazenil (plain text): 0.2 mg IV increments, max ~1 mg; re-sedation after 20–120 min${r(2)} ${LB.exp()}. ${dr("naloxone")} for opioid co-ingestion; ${dr("phenobarbital")} for flumazenil-induced seizures.${r(2)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: small ingestions — observe; flumazenil acceptable for iatrogenic procedural oversedation in benzodiazepine-naive child.</li><li>Elderly: prolonged sedation, falls, aspiration.</li><li>Chronic users: flumazenil precipitates withdrawal seizures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Comatose, unknown tablets, QRS 120", "No flumazenil; treat as TCA (bicarbonate)"],["Benzo-naive child sedated after midazolam", "Flumazenil reasonable"],["Alprazolam + alcohol, SpO₂ 86%", "Airway support; intubate if not improving"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, pressure injury/rhabdomyolysis after long lie, hypothermia, falls.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Psychosocial assessment for every intentional overdose; review benzodiazepine prescribing; dependence → see prescription-drug-misuse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sedated after benzodiazepine", [F.s("ABC, glucose, ECG"), F.a, F.d("Abnormal vitals / wide QRS?"), F.b([["Yes", F.e("Look for co-ingestant; treat that")], ["No", F.e("Supportive care, observe, psych review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine flumazenil in mixed overdose", "Seizures, arrhythmia", "Supportive care"],["Missing paracetamol co-ingestion", "Liver failure", "Paracetamol level in all"],["Discharge without psych review", "Repeat attempt", "Assess risk"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Are isolated benzodiazepine overdoses often fatal?", "Rarely.")}
${qa("Intern/MO", "Main flumazenil risk?", "Seizures (TCA co-ingestion, dependence).")}
${qa("Specialist", "Treat flumazenil-induced seizures?", "Phenobarbital or propofol — benzodiazepines ineffective.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kang M, et al. Isolated benzodiazepine overdoses are rarely fatal. CMAJ 2016 (via search summary). <a href="https://www.cmaj.ca/content/188/17-18/e537" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-2">University of Calgary CPT pearl. Flumazenil (via search summary). <a href="https://cumming.ucalgary.ca/sites/default/files/teams/127/CPT%20Pearl%20Flumazenil.pdf" target="_blank" rel="noopener">Calgary</a></li>
<li id="ref-3">Benzodiazepine toxicity. StatPearls (NBK470180) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470180/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Flumazenil contraindications", "<span class='warn'>Search summary</span>", "CMAJ/Calgary"],["Dose, observation time", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bzdcheck"]], "qc")}
` }
]
});
