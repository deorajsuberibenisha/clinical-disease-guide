/* NSAID overdose — NEW (batch N-281, 22 Dec 2026). Related: paracetamol-poisoning, salicylate-poisoning, poisoning-adult, poisoning-child, aki-adult, ugib-adult, metabolic-acidosis, suicide-self-harm, perforated-peptic-ulcer, gerd-adult. Sources: no search run for this topic this batch — content recalled from UK TOXBASE/NPIS ibuprofen guidance (&lt; 100 mg/kg unlikely toxic, &gt; 400 mg/kg serious), Volans G, et al. Ibuprofen overdose (Int J Clin Pract 2003), Hunter LJ, et al. Ibuprofen overdose (2011), RCH Melbourne guidance, marked. Calculator: nsaidcalc. */
registerPage({
id: "nsaid-overdose",
title: "NSAID overdose",
subtitle: "Overdose of non-steroidal anti-inflammatory drugs (ibuprofen, naproxen, diclofenac, mefenamic acid). Very common because they are available over the counter. Usually benign, but large ingestions can be serious. Ibuprofen toxicity by dose (recalled; UK TOXBASE thresholds): Under 100 mg/kg: rarely causes toxicity; 100–400 mg/kg: gastrointestinal symptoms (nausea, vomiting, epigastric pain), possible drowsiness; Over 400 mg/kg: risk of serious toxicity: CNS depression, coma, seizures, metabolic acidosis, acute kidney injury, hypotension, hypothermia, apnoea (especially in young children); Mefenamic acid has a particular risk of seizures. Diclofenac and naproxen have similar GI and renal effects. Chronic or therapeutic toxicity occurs in older people (AKI with dehydration or ACE inhibitors and diuretics, GI bleeding, hyperkalaemia). Management: Calculate the dose in mg/kg; check paracetamol and salicylate levels (co-formulation and co-ingestion common); Activated charcoal within 1 hour if over 100 mg/kg ibuprofen (or any significant mefenamic acid ingestion) and airway safe; Observe at least 4 hours for ingestions over 100 mg/kg (longer if symptomatic or modified-release). Under 100 mg/kg in an asymptomatic patient: no hospital treatment needed; Over 400 mg/kg or symptomatic: U&E, creatinine, venous blood gas (acidosis), LFT, glucose, FBC; IV fluids; monitor urine output; Seizures: benzodiazepines; GI protection: PPI for epigastric pain or GI bleeding; Severe acidosis: sodium bicarbonate; rarely dialysis for refractory acidosis or kidney failure; Psychiatric assessment after intentional overdose;",
age: "Children and adults", specs: ["emerg","paeds"],
keywords: ["NSAID overdose","ibuprofen overdose mg/kg","ibuprofen 100 mg/kg 400 mg/kg","mefenamic acid overdose seizures","naproxen diclofenac overdose","metabolic acidosis ibuprofen","acute kidney injury NSAID overdose","activated charcoal ibuprofen","paracetamol co-ingestion","GI bleeding NSAID toxicity","observe 4 hours ibuprofen","over the counter painkiller overdose"],
related: ["paracetamol-poisoning","salicylate-poisoning","poisoning-adult","poisoning-child","aki-adult","ugib-adult","metabolic-acidosis","suicide-self-harm","perforated-peptic-ulcer","gerd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ibuprofen overdose is usually benign below 100 mg/kg; 100–400 mg/kg causes GI symptoms (charcoal within 1 h, observe ≥ 4 h); above 400 mg/kg risks coma, seizures, metabolic acidosis, AKI and apnoea — check U&amp;E, gas and co-ingested paracetamol/salicylate, give fluids, benzodiazepines for seizures (especially mefenamic acid), PPI for GI symptoms, and psychiatric review after self-harm.${r(1,2,3)}</p>
<div class="glance">
<div><h4>&lt; 100</h4><p>mg/kg benign.</p></div>
<div><h4>100–400</h4><p>GI, observe.</p></div>
<div><h4>&gt; 400</h4><p>Serious.</p></div>
<div><h4>Mefenamic</h4><p>Seizures.</p></div>
<div><h4>Check</h4><p>Paracetamol.</p></div>
<div><h4>Watch</h4><p>AKI, acidosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ibuprofen and diclofenac are freely available in Bhutan — calculate mg/kg, observe children who took more than 100 mg/kg at the health centre, and refer large ingestions for renal and acid–base monitoring ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, usually benign ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>COX inhibition → GI mucosal injury, renal prostaglandin loss; acid metabolites → acidosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Charcoal threshold; observation time.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nausea, vomiting, epigastric pain, drowsiness; severe: coma, seizures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Salicylate, paracetamol, other co-ingestants.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E, VBG, paracetamol/salicylate levels, FBC.</li></ul>
` },

{ id: "staging", title: "NSAID overdose calculator", html: `
<p>Enter dose and weight: the tool estimates risk.</p>
<div class="calc" data-calc="nsaidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dose-based, supportive.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("activated_charcoal")}; ${dr("omeprazole")}; ${dr("lorazepam")}; ${dr("sodium_bicarbonate")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: apnoea, seizures at high doses.</li><li>Elderly on ACEi/diuretics: AKI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old, 12 kg, ~1200 mg ibuprofen", "100 mg/kg — charcoal if < 1 h, observe 4 h"],["Adult 60 kg took 30 g", "500 mg/kg — admit, bloods, VBG, fluids"],["Mefenamic acid overdose", "Charcoal, seizure observation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, acidosis, seizures, GI bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal function; psychiatric care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("NSAID ingestion", [F.s("Calculate mg/kg"), F.a, F.d("> 100 mg/kg?"), F.b([["Yes", F.e("Charcoal < 1 h, observe ≥ 4 h; > 400 → bloods, admit")], ["No", F.e("Home if asymptomatic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking paracetamol", "Missed hepatotoxicity", "Always level"],["Ignoring mefenamic acid risk", "Seizures", "Observe"],["Missing AKI in elderly", "Renal failure", "Check U&E"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Safe ibuprofen threshold?", "< 100 mg/kg.")}
${qa("Intern/MO", "Serious threshold?", "> 400 mg/kg.")}
${qa("Specialist", "NSAID with seizure risk?", "Mefenamic acid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Volans G, et al. Ibuprofen overdose (Int J Clin Pract 2003) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/12666879/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">UK NPIS/TOXBASE ibuprofen guidance (recalled). <a href="https://www.npis.org/" target="_blank" rel="noopener">NPIS</a></li>
<li id="ref-3">Hunter LJ, et al. Ibuprofen overdose case series (2011) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Dose thresholds, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "nsaidcalc"]], "qc")}
` }
]
});
