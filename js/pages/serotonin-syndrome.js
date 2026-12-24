/* Serotonin syndrome — NEW (batch N-133, 16 Dec 2026). Related: antipsychotic-overdose, drug-interactions, heat-illness, depression-adult, rhabdomyolysis, datura-poisoning. Sources read: Merck Manual Professional, Serotonin syndrome (May 2025 — usually drug related; commonest SSRI + tramadol; complications acidosis, rhabdomyolysis, seizures, AKI, DIC; drug table incl. SSRIs, SNRIs, TCAs, MAOIs/linezolid, stimulants, MDMA, triptans, tramadol, fentanyl, pethidine, dextromethorphan, ondansetron, metoclopramide, lithium, St John's wort; onset within 24 h, usually 6 h; mental, autonomic, neuromuscular hyperactivity, lower-limb predominant; Hunter criteria ~85% sensitive > 95% specific; differential infection, withdrawal, sympathomimetic, anticholinergic; NMS distinction; stop drugs, benzodiazepines, observe; ICU, cooling, paralysis; short-acting autonomic drugs; cyproheptadine low-quality evidence). Marked: cyproheptadine dose, chlorpromazine, Bhutan drug context (expert/local). No image used. */
registerPage({
id: "serotonin-syndrome",
title: "Serotonin syndrome",
subtitle: "Too much serotonin — most often from combining an antidepressant with tramadol — causes agitation, sweating, shivering, tremor, jerky clonus and fever within hours. Recognise the clonus, stop the drugs, sedate with a benzodiazepine, and cool aggressively if severe.",
age: "All ages", specs: ["emerg","psych","medicine"],
keywords: ["serotonin syndrome","serotonin toxicity","Hunter criteria","clonus","SSRI tramadol","cyproheptadine","serotonergic"],
related: ["antipsychotic-overdose","drug-interactions","heat-illness","depression-adult","rhabdomyolysis","datura-poisoning"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest cause: <b>SSRI + tramadol</b>; onset within 24 h, usually 6 h (Merck).${r(1)} Diagnose by <b>Hunter criteria</b> — clonus, tremor with hyperreflexia (Merck). Stop serotonergic drugs, benzodiazepines, cooling; ICU and paralysis if severe; cyproheptadine has weak evidence (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Cause</h4><p>SSRI + tramadol.</p></div>
<div><h4>Key sign</h4><p>Clonus.</p></div>
<div><h4>Onset</h4><p>< 24 h.</p></div>
<div><h4>Stop</h4><p>All serotonergic.</p></div>
<div><h4>Sedate</h4><p>Benzodiazepine.</p></div>
<div><h4>Severe</h4><p>Cool, ICU.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tramadol is widely used (and misused) in Bhutan, and fluoxetine/amitriptyline are common antidepressants — avoid the combination ${LB.loc()}. Ondansetron and metoclopramide add risk ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (Merck)", html: `
${tbl(["Group", "Signs"], [["Mental", "Agitation, startle, delirium"],["Autonomic", "Tachycardia, fever, sweating, diarrhoea"],["Neuromuscular", "Tremor, clonus, hyperreflexia, rigidity (legs > arms)"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Excess CNS serotonergic activity (Merck).</p>
` },

{ id: "conflicts", title: "Cyproheptadine", html: `
<p>Low-quality evidence (Merck); supportive care is the core.</p>
` },

{ id: "presentation", title: "Hunter criteria (Merck)", html: `
<ul><li>Serotonergic drug plus: spontaneous clonus; or inducible/ocular clonus with agitation or sweating; or tremor with hyperreflexia; or hypertonia, temperature &gt; 38 °C and ocular/inducible clonus.</li></ul>
` },

{ id: "ddx", title: "Differential (Merck)", html: `
${tbl(["Condition", "Clue"], [["NMS", "Antipsychotic, slow onset, reduced reflexes"],["Anticholinergic", "Dry skin, no clonus"],["Sympathomimetic", "Stimulant use"],["Infection, withdrawal", "History"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>CK, creatinine, electrolytes, blood gas, clotting in severe cases ${LB.exp()}.</p>
` },

{ id: "staging", title: "Hunter criteria tool", html: `
<p>Tick drugs and signs: the tool applies Hunter criteria and gives the plan (Merck).</p>
<div class="calc" data-calc="hunterss"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Stop serotonergic drugs.</li><li>${dr("diazepam")} or ${dr("lorazepam")} for agitation.</li><li>Cooling; ICU, intubation and paralysis for severe hyperthermia.</li><li>Cyproheptadine if persisting (not on NEML) ${LB.loc()}.</li></ul>
` },

{ id: "drugs", title: "Culprit drugs (Merck)", html: `
${tbl(["Class", "Examples"], [["Antidepressants", dr("fluoxetine") + ", " + dr("amitriptyline")],["Opioids", dr("tramadol") + ", pethidine, fentanyl"],["Antiemetics", dr("ondansetron") + ", " + dr("metoclopramide")],["Others", "Linezolid, lithium, MDMA, dextromethorphan"]])}
` },

{ id: "populations", title: "Older adults", html: `
<p>Polypharmacy increases risk (see drug-interactions).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["On fluoxetine, given tramadol, now tremor and ankle clonus", "Serotonin syndrome — stop, benzodiazepine"],
["Temperature 41 °C, rigid", "ICU, paralysis"]])}
` },

{ id: "complications", title: "Complications (Merck)", html: `
<p>Acidosis, rhabdomyolysis, seizures, AKI, DIC.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Restart antidepressant cautiously; avoid future combinations ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Agitation + clonus on serotonergic drugs", [F.s("Hunter criteria"), F.a, F.e("Stop drugs, benzodiazepine"), F.a, F.e("Severe: cool, ICU")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Antipyretics for the fever", "Muscle heat", "Cool, sedate"],
["Missing clonus", "Missed diagnosis", "Check ankles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest combination?", "SSRI + tramadol (Merck).")}
${qa("Intern/MO", "Best diagnostic criteria?", "Hunter (Merck).")}
${qa("Specialist", "How to tell from NMS?", "Rapid onset, hyperreflexia, serotonergic drug (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Serotonin syndrome. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/heat-illness/serotonin-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Cyproheptadine dose", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hunterss"]], "qc")}
` }
]
});
