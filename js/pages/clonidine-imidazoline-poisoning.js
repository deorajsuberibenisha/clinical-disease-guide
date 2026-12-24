/* Clonidine and imidazoline poisoning — NEW (batch N-359, 22 Dec 2026). Related: poisoning-child, poisoning-adult, opioid-overdose, adhd, benzodiazepine-overdose, bradycardia-heart-block, htn-adult, anticholinergic-toxidrome, antihistamine-overdose, rapid-sequence-intubation. Sources (search summaries): NCBI StatPearls Clonidine toxicity (NBK459374 — somnolence, respiratory depression [commonest in children], hypotension, bradycardia, miosis; PICU for CV/CNS symptoms; discharge if asymptomatic after observation); Medscape clonidine toxicity (tetrahydrozoline similar; naloxone dosing); Austin Health clonidine guideline 2019 (miosis absence doesn't exclude; naloxone not routine); paediatric series PMC10946816 (< 5 mcg/kg no admission); Seger 2018 naloxone reversal (VUMC — woke somnolent children, no adverse events); ADC 2019 104:287; ACEP simulation case. Observation duration, atropine, vasopressors, airway, ADHD context recalled, marked. Calculator: clonicalc. */
registerPage({
id: "clonidine-imidazoline-poisoning",
title: "Clonidine and imidazoline poisoning",
subtitle: "Clonidine, guanfacine and imidazoline decongestants (tetrahydrozoline, oxymetazoline, xylometazoline) cause somnolence, respiratory depression (especially in children), bradycardia, hypotension (sometimes early hypertension) and miosis, which mimics opioid toxicity (via search summary). Disposition (via search summary): Children under 5 mcg/kg did not need admission in one series; No symptoms after several hours of observation: can go home; Any CNS or cardiovascular sign: PICU; Naloxone can wake some patients; evidence is mixed. Recalled: Observe for at least 4–6 h (longer for patches or extended release); Atropine for symptomatic bradycardia; Fluids, then vasopressors; Intubate for apnoea; ADHD children on clonidine are frequent victims;",
age: "Children (mostly toddlers) and adults", specs: ["emerg","paeds","picu"],
keywords: ["clonidine poisoning","clonidine overdose child","imidazoline decongestant","tetrahydrozoline","oxymetazoline ingestion","xylometazoline","guanfacine overdose","bradycardia miosis","respiratory depression child","naloxone clonidine","alpha-2 agonist toxicity","nasal decongestant poisoning"],
related: ["poisoning-child","poisoning-adult","opioid-overdose","adhd","benzodiazepine-overdose","bradycardia-heart-block","htn-adult","anticholinergic-toxidrome","antihistamine-overdose","rapid-sequence-intubation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A drowsy toddler with slow breathing, slow pulse, low blood pressure and pinpoint pupils may have swallowed clonidine (often a sibling's ADHD medicine) or an imidazoline nasal or eye decongestant: support the airway and breathing, give atropine for symptomatic bradycardia and fluids for hypotension, try naloxone (it wakes some children), and observe — children who ingested under about 5 mcg/kg and remain symptom-free after several hours can usually go home, while any nervous-system or cardiovascular sign needs intensive care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Opioid toxidrome.</p></div>
<div><h4>Sources</h4><p>Clonidine, decongestants.</p></div>
<div><h4>Children</h4><p>Apnoea risk.</p></div>
<div><h4>Try</h4><p>Naloxone.</p></div>
<div><h4>Brady</h4><p>Atropine.</p></div>
<div><h4>Safe</h4><p>&lt;5 mcg/kg, well.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, xylometazoline and oxymetazoline nasal drops are sold over the counter — counsel parents to store them out of children's reach, and ask about them when a child is unexpectedly drowsy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Small doses toxic to toddlers (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Central α2 and imidazoline receptor agonism reduces sympathetic outflow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of naloxone.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Onset within 1 h; transient hypertension early; hypothermia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Opioids, benzodiazepines, antihistamines, hypoglycaemia, head injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, ECG, monitoring; toxicology for co-ingestants.</li></ul>
` },

{ id: "staging", title: "Clonidine tool", html: `
<p>Enter dose and signs: the tool suggests disposition.</p>
<div class="calc" data-calc="clonicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; naloxone trial; atropine.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("naloxone")}; ${dr("atropine")}; fluids; vasopressors if refractory.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patch ingestion: remove from mouth/GI, prolonged observation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Apnoeic toddler", "Bag-mask, naloxone, intubate if needed"],["HR 50 with poor perfusion", "Atropine, fluids"],["Teen with guanfacine XR overdose", "Prolonged monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic injury; rebound hypertension on recovery (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Safe storage education; review ADHD medicine access.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clonidine/imidazoline ingestion", [F.s("Dose (mcg/kg), signs"), F.a, F.d("Any CNS/CV signs?"), F.b([["Yes", F.e("Resuscitate; naloxone; PICU")], ["No", F.e("Observe 4–6 h; home if well")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming opioid only", "Missed source", "Ask about decongestants"],["Early discharge after patch", "Delayed toxicity", "Prolonged observation"],["Relying on miosis", "May be absent", "Clinical picture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Coma, miosis, respiratory depression (plus bradycardia).")}
${qa("Intern/MO", "Antidote to try?", "Naloxone.")}
${qa("Specialist", "Low-risk dose child?", "< 5 mcg/kg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls clonidine toxicity (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK459374/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Clonidine poisoning in children (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10946816/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Naloxone reversal of clonidine toxicity (via search summary). <a href="https://www.vumc.org/poison-control/sites/default/files/Seger%202018%20-%20Naloxone%20reversal%20of%20clonidine%20toxicity.pdf" target="_blank" rel="noopener">VUMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, disposition", "<span class='warn'>Search summary</span>", "StatPearls/series"],["Atropine, observation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "clonicalc"]], "qc")}
` }
]
});
