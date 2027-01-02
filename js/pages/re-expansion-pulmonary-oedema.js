/* Re-expansion pulmonary oedema — NEW (batch N-459, 22 Dec 2026). Related: pleural-procedures, pneumothorax-adult, pleural-effusion-adult, malignant-pleural-effusion, tb-pleural-effusion, ards-adult, negative-pressure-pulmonary-oedema, transfusion-associated-circulatory-overload, sepsis-adult, acute-heart-failure. Sources (search summaries): PMC10997976 systematic review and meta-analysis 2024 (smoking history, longer symptom duration and larger pneumothorax size increase risk); PMC4178113 and PMC7993174 (chronic lung collapse as the major risk factor, though not invariably causal; onset within the first hour after re-expansion, worsening over 24 to 48 hours; mechanism of pressure-related mechanical damage to pulmonary vessels with increased permeability); a retrospective study finding pleural effusion a risk factor while symptom duration and size were not; PMC4742022 case report (mostly described after drainage of more than about 1 litre; high-flow oxygen with furosemide and hydrocortisone); another case using high-flow oxygen with continuous positive airway pressure; a 2015 review whose prevention section was not retrieved. BTS clinical statement on pleural procedures 2023 read in full 2 Jan 2027: at most 1.5 L of fluid in one attempt; clamp an effusion drain for repeated cough or chest pain; avoid clamping a bubbling drain. The framing as an operator-caused and preventable complication with the slow-drainage and stop-early rules, the surfactant and ischaemia explanation for chronicity, cough during the procedure and unilateral oedema as the distinguishing picture, the doubtful value and hazard of diuresis, and the appreciable mortality recalled, marked. Calculator: repecalc. */
registerPage({
id: "re-expansion-pulmonary-oedema",
title: "Re-expansion pulmonary oedema",
subtitle: "Systematic review and case series (via search summary): a 2024 systematic review and meta-analysis found that the presence of a smoking history, longer duration of symptoms and larger size of pneumothorax increase the risk of re-expansion pulmonary oedema following chest tube drainage, while earlier work holds that the major risk factor following treatment of spontaneous pneumothorax is chronic lung collapse, although a long-term collapsed lung does not always cause it, and one retrospective study found pleural effusion to be a risk factor while symptom duration and pneumothorax size were not significant in that cohort; typically the symptoms appear within the first hour after lung re-expansion following thoracocentesis or chest tube drainage and worsen in intensity over the next 24 to 48 hours, the proposed mechanism being that rapid re-expansion of the collapsed lung causes pressure-related mechanical damage to the pulmonary blood vessels leading to increased permeability; one case report notes that it is mostly described after drainage of more than approximately 1 litre of fluid from the pleural space, and the British Thoracic Society statement of 2023 advises no more than 1.5 litres of fluid in one attempt; reported management has included high-flow oxygen with intravenous furosemide and hydrocortisone in one case and high-flow oxygen with continuous positive airway pressure in another. Recalled: the practical lesson is that this complication is caused by the operator, not the disease, and is almost entirely preventable by draining SLOWLY and STOPPING EARLY — the rules that prevent it are to remove no more than about 1 to 1.5 litres at a single thoracocentesis, to stop as soon as the patient coughs persistently or reports chest tightness, to let a large effusion out in controlled steps with the drain clamped between them, and, when the drain is for a pneumothorax, NOT to clamp it while it bubbles, because trapped air can cause a tension pneumothorax; the reason chronicity matters is that a lung collapsed for days or weeks has lost surfactant and has ischaemic capillaries, so re-expansion injures vessels that a lung collapsed for hours tolerates, which is why the young patient with a large pneumothorax present for a week is the classic victim; the clinical picture to expect is cough and chest tightness DURING the procedure followed by breathlessness and unilateral oedema on the drained side within an hour, which is the detail that distinguishes it from everything else since oedema confined to one side is otherwise rare; the management is supportive with oxygen and positive pressure, diuretics being of doubtful value because the oedema is permeability-driven and the patient may in fact be hypovolaemic from fluid shifting into the lung, so aggressive diuresis can cause hypotension; and mortality is reported as appreciable in severe cases, which is why the prevention rules deserve the emphasis rather than the treatment.",
age: "Adults", specs: ["resp","emerg","surg"],
keywords: ["re-expansion pulmonary oedema","after chest drain or thoracocentesis","drain slowly stop early","cough during the procedure","unilateral oedema on the drained side","chronic collapse is the risk","one to one and a half litres","operator-caused and preventable"],
related: ["pleural-procedures","pneumothorax-adult","pleural-effusion-adult","malignant-pleural-effusion","tb-pleural-effusion","ards-adult","negative-pressure-pulmonary-oedema","transfusion-associated-circulatory-overload","sepsis-adult","acute-heart-failure"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">This complication is caused by the operator, not the disease. Drain SLOWLY, remove no more than about 1 to 1.5 litres at once, and STOP as soon as the patient coughs persistently or reports chest tightness. Unilateral oedema on the DRAINED side within an hour is the picture — and diuresis can cause hypotension, because fluid has shifted into the lung.${r(1,2)}</p>
<p><b>Fluid and air are different.</b> Drain for <b>fluid</b> (effusion): clamp it after 1 to 1.5 litres, or at once for repeated cough or chest pain. Drain for <b>air</b> (pneumothorax): do not clamp a bubbling drain, even after a long collapse. It can cause a tension pneumothorax.${r(3)}</p>
<div class="glance">
<div><h4>Limit</h4><p>1 to 1.5 L.</p></div>
<div><h4>Stop at</h4><p>Cough.</p></div>
<div><h4>Risk</h4><p>Long collapse.</p></div>
<div><h4>Side</h4><p>The drained one.</p></div>
<div><h4>Treat</h4><p>Oxygen, CPAP.</p></div>
<div><h4>Careful</h4><p>Diuretics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where a pneumothorax or effusion may have been present for a week or more before the patient reaches hospital, drain fluid slowly and clamp the drain at about 1 to 1.5 litres or at the first persistent cough or chest tightness. If the drain is for air, leave it open and never clamp it while it bubbles; do not start suction as a routine. Treat with oxygen and positive pressure; use ${dr("furosemide")} cautiously, since the patient may be hypovolaemic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Permeability oedema of a rapidly re-expanded lung ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rapid re-expansion mechanically damages pulmonary vessels, increasing permeability; a lung collapsed for days has lost surfactant and has ischaemic capillaries, so it tolerates this badly.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Studies disagree on whether symptom duration and pneumothorax size are significant, and large volumes have been drained without harm. The British Thoracic Society still advises no more than 1.5 litres of fluid in one attempt, because this complication can kill.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cough and chest tightness DURING the procedure, then breathlessness within the first hour, worsening over 24 to 48 hours.</li><li>Unilateral pulmonary oedema on the DRAINED side — otherwise rare.</li><li>Risk factors: chronic collapse, smoking history, longer symptom duration, larger pneumothorax, pleural effusion, drainage over about a litre.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cardiogenic pulmonary oedema", "Bilateral, cardiac history, raised venous pressure"],["Aspiration", "Witnessed event, dependent distribution"],["Pneumonia", "Fever, slower onset, consolidation"],["Drain malposition or injury", "Imaging of drain tip, haemothorax"],["Negative pressure pulmonary oedema", "Obstructed breath, bilateral, not drainage-related"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest radiograph after drainage, looking specifically at the drained side; arterial blood gas.</li><li>Record the volume drained and the rate; note any cough during the procedure.</li><li>Assess volume status before giving a diuretic.</li></ul>
` },

{ id: "staging", title: "Re-expansion oedema tool", html: `
<p>Enter collapse duration, volume drained and oxygen requirement: the tool judges risk and sets management.</p>
<div class="calc" data-calc="repecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oxygen, with continuous positive airway pressure or ventilation where oxygenation fails; the treatment is supportive.${r(1,2)}</li><li>Use ${dr("furosemide")} cautiously — the oedema is permeability-driven and the patient may be hypovolaemic, so aggressive diuresis causes hypotension.</li><li>Corticosteroids have been used in case reports but are not established.</li><li>Prevent, drain for <b>fluid</b>: no more than about 1 to 1.5 litres at once, then clamp. Let the rest out later in steps. Write down when to clamp and unclamp. Clamp at once for repeated cough or chest pain.${r(3)}</li><li>Prevent, drain for <b>air</b>: no routine suction at the start. Do not clamp a bubbling drain, even after a long collapse; only a pleural specialist may decide otherwise. If the patient coughs or the oxygen falls, give oxygen, stop any suction, keep the drain open and call a senior.${r(3)}</li><li>Before CPAP in a patient with a pneumothorax, make sure the drain is open and working. Pressure can cause a tension pneumothorax.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug treatment; prevention carries the emphasis because mortality is appreciable in severe cases.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young patients with a large pneumothorax present for days: the classic victims.</li><li>Large chronic effusions: stop early rather than draining to dryness.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient coughing while fluid drains", "Stop and clamp the drain — this is the warning"],["Cough or low oxygen after a drain for pneumothorax", "Oxygen, stop any suction, senior help. Do not clamp a bubbling drain"],["Hypotension after diuresis", "Fluid has shifted into the lung; resuscitate carefully"],["Oedema only on one side", "That confirms the diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe hypoxaemia, respiratory failure requiring ventilation, hypotension, death in severe cases.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Confirm radiographic resolution; record the drainage volume and rate for future procedures.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breathless within an hour of pleural drainage", [F.s("Chest radiograph of the drained side, blood gas, review volume drained and any cough during the procedure"), F.a, F.d("Unilateral oedema on the drained side?"), F.b([["Yes", F.e("Re-expansion oedema: oxygen and positive pressure, cautious diuresis, monitor")], ["No", F.e("Consider cardiogenic oedema, aspiration, pneumonia or drain complication")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Draining to dryness", "Causes the complication", "Stop at 1 to 1.5 litres"],["Ignoring cough", "The warning is missed", "Stop at persistent cough"],["Clamping a bubbling drain", "Tension pneumothorax", "Clamp only for fluid, never while it bubbles"],["Aggressive diuresis", "Hypotension in a hypovolaemic patient", "Assess volume first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which side is the oedema on?", "The drained side.")}
${qa("Intern/MO", "What is the drainage limit at one sitting?", "About 1 to 1.5 litres of fluid. This limit is for fluid, not for air; do not clamp a bubbling drain.")}
${qa("Specialist", "Why is diuresis hazardous?", "The oedema is permeability-driven and the patient may be hypovolaemic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Risk factors for re-expansion pulmonary oedema after chest tube drainage (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10997976/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Re-expansion pulmonary oedema: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4178113" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Asciak R, et al. British Thoracic Society clinical statement on pleural procedures. Thorax 2023;78(Suppl 3):s43–68. <a href="https://doi.org/10.1136/thorax-2022-219371" target="_blank" rel="noopener">doi</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors from the 2024 meta-analysis and conflicting retrospective data, timing and course, permeability mechanism, the approximate 1 litre figure, reported supportive management", "<span class='warn'>Search summary</span>", "Meta-analysis/case reports"],["Framing as operator-caused and preventable with slow-drainage rules, surfactant and ischaemia explanation, cough and unilateral oedema as the picture, hazard of diuresis, appreciable mortality", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "repecalc"]], "qc")}
` }
]
});
