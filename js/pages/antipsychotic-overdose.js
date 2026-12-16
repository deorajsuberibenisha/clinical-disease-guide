/* Antipsychotic overdose and acute adverse reactions (dystonia, NMS, QT) — NEW (batch N-127, 16 Dec 2026).
   Related: psychosis-adult, bipolar-adult, dystonia, poisoning-adult, datura-poisoning, beta-blocker-ccb-overdose.
   Sources read: Merck Manual Professional, Symptoms and treatment of specific poisons — antipsychotics 1st generation (sedation, seizures,
   excitement, coma, dystonia, hypotension, tachycardia, VT/torsades, anticholinergic effects, hyperthermia, agranulocytosis, hypothermia;
   diphenhydramine or benztropine for dystonia; noradrenaline for refractory hypotension; serum alkalinisation for ventricular arrhythmias)
   and 2nd generation (CNS depression esp. olanzapine, miosis, anticholinergic, hypotension, dystonia, occasional QT prolongation, rare
   marrow suppression). Marked: NMS management, magnesium, Bhutan drug substitutions (expert/local). No image used. */
registerPage({
id: "antipsychotic-overdose",
title: "Antipsychotic overdose and acute reactions",
subtitle: "Haloperidol, chlorpromazine, olanzapine and risperidone cause three emergencies: frightening dystonic spasms after even normal doses, drowsiness and low BP in overdose, and the rare but deadly neuroleptic malignant syndrome. Most patients need only supportive care and an anticholinergic for dystonia.",
age: "All ages", specs: ["emerg", "psych"],
keywords: ["antipsychotic overdose", "haloperidol overdose", "olanzapine overdose", "acute dystonia", "oculogyric crisis", "neuroleptic malignant syndrome", "QT prolongation antipsychotic"],
related: ["psychosis-adult", "bipolar-adult", "dystonia", "poisoning-adult", "datura-poisoning", "beta-blocker-ccb-overdose"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Overdose: sedation, hypotension, tachycardia, arrhythmias (torsades), seizures, dystonia, anticholinergic effects (Merck).${r(1)} Dystonia → anticholinergic; refractory hypotension → noradrenaline; ventricular arrhythmia → alkalinisation (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Dystonia</h4><p>Anticholinergic.</p></div>
<div><h4>Coma</h4><p>Airway.</p></div>
<div><h4>BP</h4><p>Fluids → NA.</p></div>
<div><h4>QT</h4><p>Magnesium.</p></div>
<div><h4>NMS</h4><p>Stop, cool.</p></div>
<div><h4>ECG</h4><p>Always.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("haloperidol")}, ${dr("chlorpromazine")}, ${dr("olanzapine")}, ${dr("risperidone")} are on the NEML; diphenhydramine/benztropine are not — use ${dr("promethazine")} IM/IV or ${dr("trihexyphenidyl")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (Merck)", html: `${tbl(["1st generation", "2nd generation"], [["Dystonia, hypotension, VT/torsades, anticholinergic, temperature disturbance", "CNS depression (olanzapine), miosis, hypotension, QT occasionally"]])}` },

{ id: "patho", title: "Mechanism", html: `<p>D2 blockade (dystonia, NMS), alpha-blockade (hypotension), muscarinic and sodium/potassium channel effects ${LB.exp()}.</p>` },

{ id: "conflicts", title: "NMS drugs", html: `<p>Dantrolene and bromocriptine evidence is weak; supportive care is the core ${LB.exp()}.</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Dystonia: torticollis, oculogyric crisis, tongue protrusion — often within days of starting (expert).</li><li>NMS: rigidity, fever, confusion, autonomic instability, high CK ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Serotonin syndrome", "Clonus, SSRIs"],["Tetanus", "Trismus, wound"],["Anticholinergic toxidrome", "Dry, hot"],["Conversion disorder", "Diagnosis of exclusion"]])}<p>${LB.exp()}</p>` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["ECG", "QTc, QRS"],["CK, renal", "NMS"],["Glucose", "Coma"]])}` },

{ id: "staging", title: "Antipsychotic tool", html: `
<p>Choose drug, enter observations: the tool gives treatment (Merck).</p>
<div class="calc" data-calc="aptox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Dystonia: ${dr("promethazine")} or ${dr("trihexyphenidyl")} (Merck: anticholinergic).</li><li>Hypotension: fluids, ${dr("noradrenaline")} (Merck).</li><li>Torsades: ${dr("magnesium_sulfate")} ${LB.exp()}; broad QRS: ${dr("sodium_bicarbonate")} (Merck).</li><li>NMS: stop drug, cool, fluids, benzodiazepines, ICU ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("promethazine"), "Dystonia " + LB.loc()],[dr("lorazepam"), "Agitation, NMS"]])}` },

{ id: "populations", title: "Children", html: `<p>Metoclopramide and antipsychotics cause dystonia in children/young adults ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Teen with neck twist after haloperidol", "Promethazine IV"],["Olanzapine overdose, GCS 8", "Airway, supportive"],["Fever, rigidity, CK 20,000", "NMS — ICU"]])}` },

{ id: "complications", title: "Complications", html: `<p>Torsades, aspiration, rhabdomyolysis, AKI (NMS) ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Restart antipsychotics cautiously after NMS (≥ 2 weeks) ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Antipsychotic problem", [F.s("Dystonia? Overdose? NMS?"), F.a, F.b([["Dystonia", F.e("Anticholinergic")], ["Overdose", F.e("Supportive, ECG")], ["NMS", F.e("Stop, cool, ICU")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling dystonia 'hysteria'", "Untreated", "Anticholinergic"],["More haloperidol for 'agitation' in NMS", "Worse", "Stop"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Treatment of dystonia?", "Anticholinergic (Merck).")}
${qa("Intern/MO", "Refractory hypotension?", "Noradrenaline (Merck).")}
${qa("Specialist", "NMS core features?", "Rigidity, fever, confusion, autonomic instability.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Symptoms and treatment of specific poisons (antipsychotic medications). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Features, treatment"],["NMS, magnesium", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aptox"]], "qc")}` }
]
});
