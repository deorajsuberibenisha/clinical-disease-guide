/* Isoniazid poisoning — NEW (batch N-127, 16 Dec 2026).
   Related: tb-adult, tb-child, poisoning-adult, statusep-child, epilepsy-adult, dili-adult, suicide-self-harm.
   Sources read: Merck Manual Professional, Symptoms and treatment of specific poisons — isoniazid row (CNS stimulation, seizures, obtundation,
   coma, hepatotoxicity; pyridoxine IV mg for mg ingested or 5 g if unknown; sodium bicarbonate for acidosis). This guide's tb-adult page (INH
   with pyridoxine 25 mg prophylaxis). Marked: toxic dose thresholds, child dose, oral pyridoxine substitution, observation time (expert). No image used. */
registerPage({
id: "isoniazid-poisoning",
title: "Isoniazid (INH) poisoning",
subtitle: "Isoniazid is in almost every TB household. A deliberate or accidental overdose causes the triad of repeated seizures, coma and severe acidosis within hours. The seizures do not stop with diazepam alone — the antidote is high-dose pyridoxine, gram for gram.",
age: "All ages", specs: ["emerg", "medicine"],
keywords: ["isoniazid overdose", "INH poisoning", "isoniazid seizures", "pyridoxine antidote", "TB drug overdose", "refractory seizures poisoning"],
related: ["tb-adult", "tb-child", "poisoning-adult", "statusep-child", "epilepsy-adult", "dili-adult", "suicide-self-harm"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">INH overdose: <b>seizures, coma, acidosis</b> (Merck).${r(1)} Antidote: <b>pyridoxine IV gram for gram</b>, or 5 g if amount unknown; bicarbonate for acidosis (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Fits, coma, acidosis.</p></div>
<div><h4>Antidote</h4><p>Pyridoxine.</p></div>
<div><h4>Dose</h4><p>g for g / 5 g.</p></div>
<div><h4>Plus</h4><p>Benzodiazepine.</p></div>
<div><h4>Acidosis</h4><p>Bicarbonate.</p></div>
<div><h4>Observe</h4><p>≥ 6 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IV pyridoxine in gram quantities is rarely stocked — check hospital stores; crushed ${dr("pyridoxine")} tablets via NG tube are a fallback ${LB.loc()}. Keep TB drugs locked away from children ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (Merck)", html: `<p>CNS stimulation, seizures, obtundation, coma, hepatotoxicity ${r(1)}.</p>` },

{ id: "patho", title: "Mechanism", html: `<p>INH depletes pyridoxal-5-phosphate → GABA deficiency → seizures; lactic acidosis from seizures ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Note", html: `<p>Pyridoxine dosing is empirical; give fully ${LB.exp()}.</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Vomiting, slurred speech, then seizures within 30 min–2 h ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["TCA overdose", "Broad QRS"],["Hypoglycaemia", "Glucose"],["Epilepsy", "History"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Blood gas, lactate", "Acidosis"],["Glucose, LFT, CK", LB.exp()]])}` },

{ id: "staging", title: "INH tool", html: `
<p>Enter amount and weight, tick features: the tool gives the pyridoxine dose (Merck).</p>
<div class="calc" data-calc="inhtox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>${dr("pyridoxine")} IV gram for gram / 5 g (Merck).</li><li>${dr("diazepam")} with pyridoxine ${LB.exp()}.</li><li>${dr("sodium_bicarbonate")} for acidosis (Merck).</li><li>${dr("activated_charcoal")} if early and safe ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("pyridoxine"), "Antidote (Merck)"],[dr("diazepam"), "Adjunct"]])}` },

{ id: "populations", title: "Children", html: `<p>70 mg/kg pyridoxine up to 5 g ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Teen took a strip of mother's INH, seizing", "Pyridoxine 5 g + diazepam"],["Seizures continue after diazepam", "More pyridoxine"]])}` },

{ id: "complications", title: "Complications", html: `<p>Status epilepticus, rhabdomyolysis, aspiration, hepatitis ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Mental health review; review TB treatment supervision ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Seizures after INH", [F.s("Pyridoxine IV"), F.a, F.e("+ benzodiazepine"), F.a, F.e("Bicarbonate if acidosis")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Only diazepam", "Refractory seizures", "Pyridoxine"],["25 mg tablet dose", "Ineffective", "Grams"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Antidote?", "Pyridoxine (Merck).")}
${qa("Intern/MO", "Dose if amount unknown?", "5 g IV (Merck).")}
${qa("Specialist", "Why seizures?", "GABA depletion via pyridoxal phosphate.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Symptoms and treatment of specific poisons (isoniazid). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Antidote"],["Thresholds, child dose", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "inhtox"]], "qc")}` }
]
});
