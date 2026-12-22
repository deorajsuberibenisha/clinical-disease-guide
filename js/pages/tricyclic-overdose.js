/* Tricyclic antidepressant (TCA) overdose — NEW (batch N-161, 22 Dec 2026). Related: poisoning-adult, poisoning-child, ventricular-tachycardia, benzodiazepine-overdose, serotonin-syndrome, depression-adult, chronic-pain, ecg-interpretation. Sources (search summaries): StatPearls TCA toxicity (NBK430931): bicarbonate for QRS &gt; 100 ms, seizures, haemodynamic instability; 1 mEq/kg bolus then infusion; target pH 7.50–7.55. CHOP cyclic antidepressant guideline (2026): 1 mEq/kg (max 50 mEq) repeat to narrow QRS, pH 7.45–7.55; treat seizures aggressively. UCSF hospital handbook: QRS &gt; 100 ms; R in aVR (or R/S &gt; 0.7) predicts arrhythmia/seizure; most morbidity in first 6 h; serial ECGs. OpenAnesthesia: benzodiazepines for seizures. LITFL TCA toxicity. Toxic dose (&gt; 10 mg/kg), observation 6 h, avoid flumazenil/physostigmine/class IA–IC, lipid emulsion recalled, marked. Calculator: tcacalc. */
registerPage({
id: "tricyclic-overdose",
title: "Tricyclic antidepressant (TCA) overdose",
subtitle: "Amitriptyline and other tricyclics are among the most dangerous drugs in overdose. Within hours they can cause coma, seizures, low blood pressure and broad-complex arrhythmias through sodium-channel blockade. A QRS over 100 ms, seizures or hypotension call for IV sodium bicarbonate. Most deaths happen in the first 6 hours.",
age: "Adults and children", specs: ["emerg","medicine","picu","psych"],
keywords: ["tricyclic overdose","TCA overdose","amitriptyline overdose","imipramine","nortriptyline","sodium bicarbonate","wide QRS overdose","R wave aVR","sodium channel blocker poisoning"],
related: ["poisoning-adult","poisoning-child","ventricular-tachycardia","benzodiazepine-overdose","depression-adult","chronic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">QRS &gt; 100 ms, seizures or hypotension → sodium bicarbonate 1–2 mmol/kg IV, target pH 7.45–7.55;${r(1,2)} most deaths in first 6 h.${r(3)}</p>
<div class="glance">
<div><h4>Toxic dose</h4><p>&gt; 10 mg/kg.</p></div>
<div><h4>ECG</h4><p>QRS, aVR, QTc.</p></div>
<div><h4>Bicarb</h4><p>1–2 mmol/kg.</p></div>
<div><h4>Seizures</h4><p>Benzodiazepine.</p></div>
<div><h4>BP</h4><p>Fluids, noradrenaline.</p></div>
<div><h4>Observe</h4><p>≥ 6 h ECG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Amitriptyline is widely prescribed for pain, headache and depression and is a common self-poisoning drug ${LB.loc()}. 8.4% sodium bicarbonate is stocked in emergency departments — keep it ready ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ingestion over ~10 mg/kg is potentially serious; deterioration can be sudden within 2–6 h ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Sodium-channel blockade (wide QRS, VT, hypotension), anticholinergic effects, alpha-blockade (hypotension), GABA antagonism (seizures), potassium-channel blockade (long QT).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bicarbonate bolus 1 vs 1–2 mmol/kg; pH target lower bound 7.45 vs 7.50.${r(1,2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Anticholinergic: tachycardia, dilated pupils, dry skin, urinary retention, confusion.</li><li>Severe: coma, seizures, hypotension, broad complex arrhythmia, acidosis.</li></ul>
` },

{ id: "ddx", title: "ECG", html: `
<ul><li>Sinus tachycardia, QRS &gt; 100 ms (seizure risk), &gt; 160 ms (arrhythmia risk) ${LB.exp()}.</li><li>Terminal R in aVR &gt; 3 mm or R/S &gt; 0.7.${r(3)}</li><li>Right axis deviation of terminal 40 ms, long QTc.</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial ECG (every 1–2 h first 6 h), VBG (pH, K), glucose, paracetamol level, U&amp;E.</li></ul>
` },

{ id: "staging", title: "Bicarbonate tool", html: `
<p>Enter weight, QRS and pH: the tool gives bicarbonate dosing and targets.</p>
<div class="calc" data-calc="tcacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ABC; intubate and hyperventilate if comatose (avoid respiratory acidosis).</li><li>Activated charcoal 50 g if airway protected and within 1–2 h ${LB.exp()}.</li><li>Sodium bicarbonate 1–2 mmol/kg bolus, repeat to narrow QRS; infusion; keep pH 7.45–7.55, Na &lt; 155.${r(1,2)}</li><li>Hypotension: fluids, bicarbonate, noradrenaline.</li><li>Seizures: benzodiazepines.${r(4)}</li><li>Refractory: lipid emulsion, ECMO ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("sodium_bicarbonate")}; ${dr("activated_charcoal")}; ${dr("lorazepam")}/${dr("diazepam")}; ${dr("noradrenaline")}; ${dr("magnesium_sulfate")} for torsades; ${dr("lipid_emulsion")} rescue. Avoid flumazenil, physostigmine, class IA/IC anti-arrhythmics, phenytoin.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: 1–2 tablets of some TCAs can be dangerous; admit any ingestion &gt; 5 mg/kg ${LB.exp()}.</li><li>Pregnancy: treat as non-pregnant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["QRS 130, BP 80/50", "Bicarbonate 2 mmol/kg, repeat; noradrenaline"],["VT with QRS 180", "Bicarbonate first; avoid amiodarone if possible; lidocaine second line"],["Asymptomatic at 6 h, normal ECG", "Medically fit — psych review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, rhabdomyolysis, hypernatraemia/hypokalaemia from bicarbonate, VT/VF, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Psychiatric assessment; switch to safer antidepressant; limit amitriptyline supply in at-risk patients.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TCA ingestion", [F.s("ECG, VBG, airway"), F.a, F.d("QRS &gt; 100 ms, seizures or hypotension?"), F.b([["Yes", F.e("Bicarbonate 1–2 mmol/kg, repeat; ICU")], ["No", F.e("Serial ECG ≥ 6 h; charcoal if early")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single ECG then discharge", "Late deterioration", "Serial ECGs 6 h"],["Flumazenil for coma", "Seizures", "Never in TCA"],["Amiodarone for TCA VT", "Worsens", "Bicarbonate first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why bicarbonate in TCA overdose?", "Sodium load and alkalinisation overcome sodium-channel block.")}
${qa("Intern/MO", "ECG predictor of seizures?", "QRS &gt; 100 ms.")}
${qa("Specialist", "pH target?", "7.45–7.55.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tricyclic antidepressant toxicity. StatPearls (NBK430931) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK430931/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">CHOP. Cyclic antidepressant poisoning guideline (2026) (via search summary). <a href="https://www.chop.edu/sites/default/files/2026-05/cyclic-antidepressant-poisoning.pdf" target="_blank" rel="noopener">CHOP</a></li>
<li id="ref-3">UCSF Hospital Handbook. Tricyclic antidepressant overdose (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/606" target="_blank" rel="noopener">UCSF</a></li>
<li id="ref-4">OpenAnesthesia. Tricyclic antidepressant overdose (via search summary). <a href="https://www.openanesthesia.org/keywords/tricyclic-antidepressant-overdose/" target="_blank" rel="noopener">OpenAnesthesia</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bicarbonate, aVR, timing", "<span class='warn'>Search summary</span>", "StatPearls/CHOP/UCSF"],["Toxic dose, QRS 160, lipid", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tcacalc"]], "qc")}
` }
]
});
