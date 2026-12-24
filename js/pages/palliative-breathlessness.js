/* Breathlessness in advanced illness (palliative) — NEW (batch N-134, 16 Dec 2026). Related: palliative-care, copd-adult, hf-adult, lung-cancer-adult, last-days-of-life, ild-adult. Sources read: Merck Manual Professional, Symptom relief for the dying patient (comfort measures — sitting up, fan or open window, relaxation; oxygen for hypoxaemia, psychological comfort, mask may agitate; low-dose morphine for opioid-naive; double usual dose if on opioids; morphine blunts medullary response without harmful respiratory depression; benzodiazepines for anxiety). NICE NG31 (treat reversible causes; non-drug management; do not routinely start oxygen unless hypoxaemic; opioid and/or benzodiazepine). Marked: specific doses, fan evidence (expert). No image used. */
registerPage({
id: "palliative-breathlessness",
title: "Breathlessness in advanced illness",
subtitle: "Breathlessness frightens patients with cancer, COPD and heart failure at the end of life. Treat what can be reversed, then use a fan, sitting upright, calm reassurance and small doses of morphine — which ease breathlessness safely — plus a benzodiazepine for panic.",
age: "Adults", specs: ["pall","resp"],
keywords: ["palliative breathlessness","dyspnoea palliative","morphine for breathlessness","fan therapy","end of life dyspnoea"],
related: ["palliative-care","copd-adult","hf-adult","lung-cancer-adult","last-days-of-life","ild-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Treat reversible causes; use a fan and positioning; <b>do not start oxygen routinely</b> unless hypoxaemic (NICE).${r(1)} Low-dose morphine relieves breathlessness without harmful respiratory depression; benzodiazepines for anxiety (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Fan</h4><p>Face.</p></div>
<div><h4>Sit</h4><p>Upright.</p></div>
<div><h4>Oxygen</h4><p>If hypoxic.</p></div>
<div><h4>Morphine</h4><p>Low dose.</p></div>
<div><h4>Panic</h4><p>Benzodiazepine.</p></div>
<div><h4>Reverse</h4><p>If possible.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Oral morphine is available through palliative care services at JDWNRH and districts ${LB.loc()}. Families often fear morphine — explain it is safe at these doses ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Reversible causes", html: `
${tbl(["Cause", "Action"], [["Effusion", "Drain"],["Oedema", "Diuretic"],["Infection", "Antibiotic"],["Anaemia", "Transfuse"],["Bronchospasm", "Bronchodilator"]])}<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Morphine (Merck)", html: `
<p>Blunts medullary response to CO₂/O₂ changes; reduces anxiety.</p>
` },

{ id: "conflicts", title: "Oxygen", html: `
<p>Only for hypoxaemia (NICE); may comfort some (Merck).</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Severity, triggers, anxiety, SpO₂, goals ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Tachypnoea without dyspnoea", html: `
<p>Metabolic acidosis, anxiety, delirium (Merck).</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Only if they change management (NICE).</p>
` },

{ id: "staging", title: "Breathlessness tool", html: `
<p>Enter SpO₂ and opioid use: the tool gives a plan (NICE; Merck).</p>
<div class="calc" data-calc="palldyspnoea"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fan, positioning (Merck).</li><li>${dr("morphine")} low dose (Merck).</li><li>${dr("lorazepam")} or ${dr("midazolam")} for anxiety (Merck).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("morphine"), "Double usual dose if on opioids (Merck)"],[dr("furosemide"), "Heart failure"]])}
` },

{ id: "populations", title: "COPD", html: `
<p>Low-dose opioids also help refractory breathlessness ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Lung cancer, SpO₂ 95%, breathless", "Fan, morphine, no oxygen"],
["Panic attacks with breathlessness", "Lorazepam SL"]])}
` },

{ id: "complications", title: "Opioid side effects", html: `
<p>Nausea, constipation, sedation (Merck).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review daily ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breathless, advanced illness", [F.s("Reversible cause?"), F.a, F.e("Fan, position"), F.a, F.e("Morphine ± benzodiazepine")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Oxygen for everyone", "No benefit if not hypoxic", "Fan"],
["Withholding morphine", "Suffering", "Low dose safe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First non-drug measure?", "Fan, sitting up.")}
${qa("Intern/MO", "Oxygen?", "Only if hypoxaemic (NICE).")}
${qa("Specialist", "Already on morphine?", "Dose often double (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG31. Care of dying adults in the last days of life.</li>
<li id="ref-2">Merck Manual Professional Version. Symptom relief for the dying patient. <a href="https://www.merckmanuals.com/professional/special-subjects/the-dying-patient/symptom-relief-for-the-dying-patient" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE, Merck", "<span class='pass'>Read directly</span>", "Core"],
["Doses", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "palldyspnoea"]], "qc")}
` }
]
});
