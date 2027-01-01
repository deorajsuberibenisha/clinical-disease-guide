/* Propofol-related infusion syndrome — NEW (batch N-457, 22 Dec 2026). Related: icu-sedation-analgesia, rhabdomyolysis, metabolic-acidosis, mechanical-ventilation, bradycardia-heart-block, arrhythmia-adult, aki-adult, pancreatitis-adult, sepsis-adult, raised-icp-adult. Sources (search summaries): PMC4410753 clinical update in adults; PMC4642662 structured review of experimental studies and 153 published case reports (infusion rate and duration, traumatic brain injury and fever independently associated with mortality); PMC9671386 clinical review (prolonged use beyond 48 hours of doses above 5 mg/kg per hour; risk factors of critical illness, raised catecholamines, steroid therapy, obesity, young age, carbohydrate depletion, sepsis, cerebral injury; female sex and peripheral intravenous site; immediate discontinuation with supportive management including haemodialysis, haemodynamic support and extracorporeal membrane oxygenation; early continuous haemofiltration; prevention as the best management); PMC4470532 systematic review of early disease (development below 4 mg/kg per hour); NBK541077 (consider in unexplained metabolic acidosis, electrocardiographic changes and rhabdomyolysis; hypertriglyceridaemia often absent; diagnosis of exclusion); PMC4280802. Criteria differ between sources. The lactate trend as the earliest usable warning, the Brugada-like electrocardiographic pattern, the catecholamine-refractory and catecholamine-worsened bradycardia, the mitochondrial mechanism with carbohydrate provision as prevention, and the practical dose and duration rules recalled, marked. Calculator: priscalc. */
registerPage({
id: "propofol-infusion-syndrome",
title: "Propofol-related infusion syndrome",
subtitle: "Reviews and a structured review of case reports (via search summary): the syndrome is the manifestation of propofol toxicity, a rare but potentially lethal adverse effect of a commonly used drug; one systematic review found that propofol infusion rate and duration, the presence of traumatic brain injury and fever are factors independently associated with mortality, another notes that the syndrome can develop with an infusion below 4 mg/kg per hour, and a third describes the common pattern as prolonged use beyond 48 hours of high-dose propofol above 5 mg/kg per hour, these thresholds differing between sources; other risk factors cited include critical illness, increased serum catecholamines, steroid therapy, obesity, young age and carbohydrate depletion, with sepsis and cerebral injury also listed, and it is reported to be more common in females and with a peripheral intravenous site; clinicians should consider the syndrome in cases of unexplained metabolic acidosis, electrocardiographic changes and rhabdomyolysis, typical features such as hypertriglyceridaemia are often absent, and it is an exclusion diagnosis; treatment starts with immediate discontinuation of the infusion and supportive management including haemodialysis, haemodynamic support and extracorporeal membrane oxygenation in refractory cases, one review recommending early consideration of continuous haemofiltration, and given the high mortality the best management is prevention; most evidence comes from case reports and series using different diagnostic criteria. Recalled: the clinical sequence that should be rehearsed is that an unexplained RISING LACTATE and a widening base deficit in a sedated patient whose haemodynamics are deteriorating is the earliest usable warning, appearing before the florid picture, so the lactate trend in any patient on propofol beyond about 48 hours is the single most useful monitor and should be checked daily alongside creatine kinase and triglycerides; the characteristic but late electrocardiographic change is a Brugada-like coved ST elevation in the right precordial leads, and new right bundle branch block or ST elevation in a ventilated patient on propofol should stop the infusion immediately rather than prompt a cardiology opinion first; the cruellest feature is the bradycardia, which is refractory to atropine, to pacing and to catecholamines, and rising catecholamine doses actually worsen the syndrome, so the instinct to escalate inotropes is harmful and the correct move is to stop the propofol and support with mechanical circulatory means; the mechanism to remember is impaired mitochondrial fatty acid oxidation with failure of the respiratory chain, which explains why carbohydrate depletion and high catecholamine states predispose, and why providing adequate carbohydrate calories — around 6 to 8 mg/kg per minute of glucose — is a recognised preventive measure; and the practical prevention rule is to keep the infusion below 4 mg/kg per hour, to change to an alternative sedative by 48 hours where deep sedation is still needed, and to remember that the lipid load of propofol also causes pancreatitis and hypertriglyceridaemia independently.",
age: "Children and adults", specs: ["picu","medicine","emerg"],
keywords: ["propofol-related infusion syndrome","propofol toxicity","unexplained metabolic acidosis in a sedated patient","rising lactate on propofol","brugada-like st elevation","bradycardia refractory to catecholamines","rhabdomyolysis with green urine","stop the infusion"],
related: ["icu-sedation-analgesia","rhabdomyolysis","metabolic-acidosis","mechanical-ventilation","bradycardia-heart-block","arrhythmia-adult","aki-adult","pancreatitis-adult","sepsis-adult","raised-icp-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An unexplained rising lactate and widening base deficit in a patient sedated with propofol is the earliest usable warning — check it daily beyond 48 hours. A Brugada-like coved ST elevation or new right bundle branch block means STOP the infusion now, and the bradycardia is refractory to atropine, pacing and catecholamines, which actually worsen it.${r(1,2)}</p>
<div class="glance">
<div><h4>Earliest</h4><p>Lactate climbs.</p></div>
<div><h4>ECG</h4><p>Brugada-like.</p></div>
<div><h4>Pulse</h4><p>Slow, fixed.</p></div>
<div><h4>Inotropes</h4><p>Make it worse.</p></div>
<div><h4>Act</h4><p>Stop propofol.</p></div>
<div><h4>Prevent</h4><p>Give glucose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check lactate, base deficit, creatine kinase and triglycerides daily in any patient on propofol beyond 48 hours, and keep the infusion below 4 mg/kg per hour, changing to another sedative by 48 hours where deep sedation is still needed. Provide adequate carbohydrate calories. If the electrocardiogram changes or the lactate climbs, stop the infusion at once rather than seeking an opinion first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, often fatal toxicity of a widely used sedative ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired mitochondrial fatty acid oxidation with respiratory chain failure, which is why carbohydrate depletion and high catecholamine states predispose.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dose and duration thresholds differ, and disease occurs below 4 mg/kg per hour.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Unexplained metabolic acidosis with rising lactate; rhabdomyolysis with raised creatine kinase; acute kidney injury.</li><li>Brugada-like coved ST elevation in right precordial leads, new right bundle branch block, arrhythmia; bradycardia refractory to atropine, pacing and catecholamines.</li><li>Hypertriglyceridaemia, hepatomegaly, fever, cardiovascular collapse; typical features are often absent, and the diagnosis is one of exclusion.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Septic shock", "Source of infection; lactate responds to treatment"],["Ischaemic bowel", "Abdominal findings, imaging"],["Malignant hyperthermia", "Volatile agent or suxamethonium; rigidity"],["Thiamine deficiency", "Responds to thiamine"],["Metformin-associated lactic acidosis", "Drug history and renal failure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Daily lactate, blood gas with base deficit, creatine kinase, triglycerides, potassium, creatinine and liver function in anyone on propofol beyond 48 hours.</li><li>Electrocardiogram looking for right precordial ST elevation or new right bundle branch block.</li><li>Record cumulative dose and duration; exclude sepsis, ischaemia and other causes of acidosis.</li></ul>
` },

{ id: "staging", title: "Propofol infusion tool", html: `
<p>Enter dose, duration, lactate and creatine kinase: the tool weighs the risk and says when to stop.</p>
<div class="calc" data-calc="priscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>STOP the propofol infusion immediately and change to an alternative sedative.${r(1,2)}</li><li>Do not escalate catecholamines: the bradycardia is refractory to them and rising doses worsen the syndrome. Support with mechanical circulatory means, including pacing attempts and extracorporeal membrane oxygenation in refractory cases.</li><li>Early continuous haemofiltration or haemodialysis to clear the acidosis and support the kidneys.</li><li>Treat hyperkalaemia and rhabdomyolysis; provide adequate carbohydrate calories.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sodium_bicarbonate")} and ${dr("dextrose")} are supportive; ${dr("noradrenaline")} and ${dr("dobutamine")} often fail here.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: young age is a risk factor; avoid prolonged infusion.</li><li>Traumatic brain injury and fever: independently associated with mortality.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rising lactate with no source", "Suspect the propofol; stop it"],["Bradycardia not responding", "Escalating inotropes worsens it"],["Normal triglycerides", "Does not exclude the syndrome"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Refractory cardiovascular collapse and death, acute kidney injury, hyperkalaemia, pancreatitis from the lipid load.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor until acidosis, creatine kinase and renal function normalise; document the reaction prominently.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sedated patient with unexplained acidosis", [F.s("Lactate and blood gas, creatine kinase, triglycerides, electrocardiogram; review propofol dose and duration"), F.a, F.d("Acidosis, rhabdomyolysis or right precordial ST elevation on propofol?"), F.b([["Yes", F.e("Stop propofol now; supportive care and early haemofiltration; avoid escalating catecholamines")], ["No", F.e("Seek sepsis, ischaemia or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating inotropes", "Worsens the syndrome", "Stop the propofol instead"],["Waiting for hypertriglyceridaemia", "Often absent", "Act on the acidosis"],["Prolonged high-dose sedation", "The main risk factor", "Under 4 mg/kg/h and change by 48 hours"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the earliest useful warning?", "An unexplained rising lactate.")}
${qa("Intern/MO", "What is the first treatment?", "Stop the propofol infusion.")}
${qa("Specialist", "Why do catecholamines fail?", "They worsen the mitochondrial injury and the bradycardia is refractory.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Propofol infusion syndrome in adults: a clinical update (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4410753/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Propofol infusion syndrome: structured review of 153 case reports (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4642662/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Dose and duration thresholds and their inconsistency, risk factors, diagnostic triggers and exclusion status, treatment including haemofiltration and extracorporeal support", "<span class='warn'>Search summary</span>", "Reviews/case series"],["Lactate trend as earliest warning, Brugada-like electrocardiogram, catecholamine-refractory bradycardia, mitochondrial mechanism and carbohydrate provision, practical prevention rules", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "priscalc"]], "qc")}
` }
]
});
