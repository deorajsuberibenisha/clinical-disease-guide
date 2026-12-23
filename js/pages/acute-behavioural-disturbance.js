/* Acute agitation and rapid tranquillisation — NEW (batch N-261, 22 Dec 2026). Related: psychosis-adult, delirium-adult, alcohol-withdrawal, stimulant-toxicity, schizophrenia, neuroleptic-malignant-syndrome, mental-capacity-assessment, antipsychotic-adverse-effects, drug-induced-qt-prolongation, benzodiazepine-overdose. Sources (search summaries): NICE NG10 Violence and aggression: short-term management in mental health, health and community settings (2015; key priorities, recommendations 1.4.37–1.4.45, patient information): IM lorazepam alone or IM haloperidol + IM promethazine; avoid haloperidol + promethazine with cardiovascular disease, prolonged QT or no ECG — use lorazepam; lorazepam favoured for antipsychotic-naive; under-18s lorazepam alone; haloperidol SmPC recommends baseline ECG. Doses, oral step, monitoring intervals, restraint, ketamine use and excited delirium recalled, marked. Calculator: rtcalc. */
registerPage({
id: "acute-behavioural-disturbance",
title: "Acute agitation and rapid tranquillisation",
subtitle: "Severe agitation or violence in emergency departments and wards. It may come from psychosis, mania, intoxication or withdrawal (alcohol, stimulants), delirium, hypoglycaemia, hypoxia, head injury, sepsis, or personality or situational factors. Always look for a medical cause. Step-wise approach (NICE NG10, 2015): Prevention and de-escalation first: calm voice, space, reduce stimulation, offer choices, address needs (pain, hunger), involve trusted people. Use a safe environment and sufficient staff; Offer oral medication: lorazepam 1–2 mg, or promethazine 25–50 mg, or an oral antipsychotic (olanzapine, risperidone, haloperidol) if psychosis and the person is already on antipsychotics; Rapid tranquillisation (IM) if oral fails or is refused and the risk is high: IM lorazepam 1–2 mg (preferred if antipsychotic-naive, cardiac disease or no ECG), OR IM haloperidol 5 mg plus IM promethazine 50 mg (avoid haloperidol if there is cardiovascular disease, prolonged QT, or no ECG). Halve doses in older or frail people. Under 18s: lorazepam alone (NICE patient information); Review after 30–60 minutes; repeat once if needed; seek senior advice. Flumazenil must be available for benzodiazepines; Ketamine or IM midazolam for severe undifferentiated agitation in ED, by experienced clinicians with airway skills; Restraint: last resort, briefly, by trained staff, no prone restraint pressure on the chest or neck (positional asphyxia); Monitoring after IM medication: pulse, BP, respiratory rate, SpO₂, temperature and consciousness every 15 minutes for the first hour, then hourly until ambulatory. Watch for acute dystonia (procyclidine), respiratory depression, hypotension, NMS, arrhythmia. Excited delirium / acute behavioural disturbance with hyperthermia and acidosis is a medical emergency (risk of sudden death). Legal: assess capacity; document; use mental health or common-law emergency powers; debrief everyone.",
age: "Adolescents and adults", specs: ["psych","emerg"],
keywords: ["rapid tranquillisation","acute agitation","violence aggression NICE NG10","de-escalation","IM lorazepam","haloperidol promethazine IM","ECG before haloperidol","restraint positional asphyxia","monitoring after rapid tranquillisation","acute dystonia procyclidine","excited delirium","ketamine agitation ED"],
related: ["psychosis-adult","delirium-adult","alcohol-withdrawal","stimulant-toxicity","schizophrenia","neuroleptic-malignant-syndrome","mental-capacity-assessment","antipsychotic-adverse-effects","benzodiazepine-overdose"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclude medical causes (glucose, hypoxia, head injury, intoxication/withdrawal, delirium); de-escalate first, offer oral medication, then IM lorazepam (preferred if antipsychotic-naive, cardiac disease or no ECG) or IM haloperidol + promethazine (only with a normal ECG); monitor observations every 15 min for 1 h; avoid prone restraint; debrief.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>De-escalate.</p></div>
<div><h4>Then</h4><p>Oral offer.</p></div>
<div><h4>IM</h4><p>Lorazepam.</p></div>
<div><h4>Or</h4><p>Halo + prometh (ECG).</p></div>
<div><h4>Obs</h4><p>15-min × 1 h.</p></div>
<div><h4>Never</h4><p>Prone pressure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol withdrawal and intoxication are the commonest drivers of acute agitation in Bhutanese emergency departments — check glucose and thiamine status; the psychiatry department at JDWNRH supports districts by telephone ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safety for patient and staff, with least restriction ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dopaminergic/noradrenergic excess; disinhibition; delirium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ketamine and droperidol use in ED.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Escalating restlessness, threats, violence, hallucinations.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypoglycaemia, hypoxia, head injury, sepsis, intoxication, withdrawal, NMS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, SpO₂, temperature; ECG when safe; drug screen; bloods.</li></ul>
` },

{ id: "staging", title: "Rapid tranquillisation tool", html: `
<p>Enter age and features: the tool suggests a medication route and doses.</p>
<div class="calc" data-calc="rtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>De-escalation → oral → IM → monitor.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lorazepam")}; ${dr("haloperidol")} + ${dr("promethazine")}; ${dr("olanzapine")} (oral); ${dr("midazolam")}/${dr("ketamine")} (ED, airway-skilled).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/frail: half doses; delirium likely.</li><li>Pregnancy: lorazepam or haloperidol with caution.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Agitated man, sweaty, T 39.5 after methamphetamine", "Medical emergency — benzodiazepine, cool, ICU"],["Psychosis, no ECG, refuses oral", "IM lorazepam"],["Unconscious after IM lorazepam, RR 8", "Airway, flumazenil"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory depression, dystonia, arrhythmia, positional asphyxia, injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief patient and staff; incident report; care plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute agitation", [F.s("Medical cause? De-escalate"), F.a, F.d("Accepts oral?"), F.b([["Yes", F.e("Oral lorazepam/antipsychotic")], ["No, high risk", F.e("IM lorazepam (or halo+prometh if ECG normal)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing hypoglycaemia", "Brain injury", "Check glucose"],["Haloperidol without ECG", "Torsades", "Lorazepam instead"],["Prone restraint", "Death", "Supine/side, brief"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First step?", "De-escalation.")}
${qa("Intern/MO", "IM choice if no ECG?", "Lorazepam.")}
${qa("Specialist", "Obs frequency after IM?", "Every 15 min for 1 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG10. Violence and aggression (2015) (via search summary). <a href="https://www.nice.org.uk/guidance/ng10/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG10 key priorities (via search summary). <a href="https://www.nice.org.uk/guidance/ng10/chapter/key-priorities-for-implementation" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG10 patient information: stopping violence or aggression (via search summary). <a href="https://nice.org.uk/guidance/ng10/ifp/chapter/Stopping-violence-or-aggression" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IM options, ECG caution, under-18s", "<span class='warn'>Search summary</span>", "NICE NG10"],["Doses, monitoring, restraint, ketamine", "<span class='warn'>Recalled</span>", "Check BNF/local policy"],["Calculator", "<span class='pass'>Tested</span>", "rtcalc"]], "qc")}
` }
]
});
