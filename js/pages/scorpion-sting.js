/* Scorpion sting — NEW (batch N-121, 16 Dec 2026).
   Related: insect-stings, snakebite-adult, anaphylaxis-adult, anaphylaxis-child, tetanus-adult, trauma-child.
   Sources read: Merck Manual Professional, Scorpion stings (Jan 2025): most stings cause only local pain, minimal swelling, lymphangitis,
   tenderness; venomous species — immediate pain, paraesthesia; serious symptoms more common in children (restlessness, muscle spasms, abnormal
   head/neck/eye movements, agitation, sialorrhoea, diaphoresis); adults — tachycardia, hypertension, tachypnoea, weakness, spasms,
   fasciculations; deaths in children < 6 years; diagnosis from history; treat stings as potentially dangerous until signs indicate otherwise;
   ice and oral NSAIDs for non-venomous; venomous — bed rest, benzodiazepines for spasms, IV drugs for hypertension/agitation/pain; nothing by
   mouth 8–12 h; for serious stings by scorpions not native to North America prazosin may help prevent pulmonary oedema from extreme
   hypertension; opioids for pain; species-specific antivenom; tetanus prophylaxis. Bhutan STG 2024 — no scorpion section. Marked: South Asian
   red scorpion (Hottentotta tamulus) autonomic storm and prazosin dosing (Indian practice; expert), lidocaine local infiltration (expert),
   grading (expert), local epidemiology. */
registerPage({
id: "scorpion-sting",
title: "Scorpion sting",
subtitle: "Most scorpion stings hurt badly but are harmless. The Indian red scorpion of the South Asian plains and foothills can cause an autonomic storm — sweating, vomiting, cold limbs, high then low blood pressure, heart failure and pulmonary oedema, worst in young children. Prazosin early saves lives; watch children for at least 6 hours.",
age: "All ages (children most at risk)", specs: ["emerg", "paeds", "medicine"],
keywords: ["scorpion sting", "scorpion bite", "red scorpion", "Hottentotta tamulus", "Mesobuthus tamulus", "scorpion envenomation", "prazosin scorpion", "autonomic storm", "scorpion pulmonary oedema", "priapism scorpion"],
related: ["insect-stings", "snakebite-adult", "anaphylaxis-child", "anaphylaxis-adult", "tetanus-adult", "trauma-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most stings cause only local pain and mild swelling (Merck).${r(1)} Venomous species cause systemic toxicity, most often in <b>children</b> — agitation, muscle spasms, sweating, salivation, tachycardia and hypertension — with deaths in children under 6 (Merck).${r(1)} Treat every sting as potentially dangerous until the absence of signs says otherwise (Merck).${r(1)} For serious stings outside North America, <b>prazosin</b> may prevent pulmonary oedema from extreme hypertension (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Most</h4><p>Local pain only.</p></div>
<div><h4>Danger</h4><p>Children < 6.</p></div>
<div><h4>Signs</h4><p>Sweating, vomiting, cold limbs.</p></div>
<div><h4>Key drug</h4><p>Prazosin.</p></div>
<div><h4>Watch</h4><p>≥ 6 h (child).</p></div>
<div><h4>Plus</h4><p>Tetanus cover.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no scorpion section ${r(2)}. Scorpions are found in the warm southern foothills (Samtse, Sarpang, Samdrup Jongkhar), close to Indian areas where the red scorpion causes serious envenoming ${LB.loc()}. Prazosin tablets are not on the NEML — check local stock; refer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Epidemiology", html: `<p>Stings occur at night, indoors and in fields, often on hands and feet ${LB.exp()}. Children have the highest venom dose per kg (Merck: serious symptoms commonest in children).${r(1)}</p>` },

{ id: "patho", title: "Mechanism", html: `<p>Buthid venoms open sodium channels in nerves, causing massive release of catecholamines and acetylcholine — an <b>autonomic storm</b>: early cholinergic (sweating, salivation, vomiting, priapism) then adrenergic (hypertension, tachycardia, myocarditis, pulmonary oedema) ${LB.exp()}. Merck describes the North American bark scorpion's neuromuscular syndrome.${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "North America (Merck)", "South Asia", "This guide"], [
["Main drug", "Benzodiazepines, antivenom", "Prazosin (expert)", "Prazosin for autonomic signs; benzodiazepine for spasms"],
["Antivenom", "Centruroides antivenom for severe", "Indian antivenom variably available", "Use if available and severe " + LB.exp()]])}
` },

{ id: "presentation", title: "Grades", html: `
${tbl(["Grade", "Features"], [
["1 — Local", "Severe burning pain, paraesthesia, little swelling (Merck)"],
["2 — Autonomic", "Sweating, salivation, vomiting, cold extremities, priapism, hypertension/tachycardia " + LB.exp()],
["3 — Cardiovascular", "Pulmonary oedema, hypotension, shock, myocarditis " + LB.exp()],
["4 — Neurological", "Agitation, abnormal eye movements, spasms, convulsions (Merck; grade expert)"]])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Snakebite", "Fang marks, swelling, coagulopathy, ptosis"],
["Centipede/insect sting", "Local; anaphylaxis possible"],
["Organophosphate poisoning", "Miosis, history of exposure"],
["Anaphylaxis", "Urticaria, wheeze, rapid onset"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["Blood pressure, pulse, SpO₂ — repeated", "All, at least 6 h (child) " + LB.exp()],
["ECG", "Grade ≥ 2 " + LB.exp()],
["Chest X-ray", "Breathlessness, crackles " + LB.exp()],
["Troponin, echo", "Myocarditis suspected " + LB.exp()],
["Glucose", "Hyperglycaemia common " + LB.exp()]])}` },

{ id: "staging", title: "Scorpion sting grade and prazosin tool", html: `
<p>Tick the signs and enter weight: the tool grades the sting and gives prazosin dosing (Merck principles; South Asian dosing expert).</p>
<div class="calc" data-calc="scorpgrade"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Local: cold pack, ${dr("paracetamol")} or ${dr("ibuprofen")}; local anaesthetic infiltration for severe pain (Merck; infiltration expert).</li>
<li>Autonomic signs: <b>prazosin</b> 30 µg/kg (adult 500 µg) orally, repeat 3-hourly according to response ${LB.exp()}; Merck notes prazosin may prevent pulmonary oedema.${r(1)}</li>
<li>Muscle spasms/agitation: ${dr("diazepam")} (Merck: benzodiazepines).</li>
<li>Pulmonary oedema: oxygen, sit up, nitrates/dobutamine as for cardiogenic oedema, ventilation if needed ${LB.exp()}.</li>
<li>Antivenom if available for severe envenoming (Merck).</li>
<li>Tetanus prophylaxis (Merck).</li>
<li>Avoid atropine (worsens adrenergic storm) and incision/tourniquet ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
["Prazosin", "30 µg/kg orally (adult 500 µg), repeat every 3 h until extremities warm/BP settles " + LB.exp(), "First-dose hypotension — lie flat"],
[dr("diazepam"), "Weight-based for spasms/seizures", "Merck"],
[dr("paracetamol"), "Standard dose", "Pain"],
["Tetanus toxoid", "Per immunisation status", "Merck"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children < 6", "Highest risk of death (Merck) — admit and observe"],
["Pregnancy", "Treat as for adults; fetal monitoring " + LB.exp()],
["Elderly, heart disease", "Pulmonary oedema risk " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child stung 1 h ago, sweating, vomiting, cold feet", "Prazosin now, admit, monitor BP"],
["Adult with pain only after 6 h", "Analgesia, discharge with advice"],
["Pink frothy sputum, crackles", "Pulmonary oedema — oxygen, refer ICU"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Pulmonary oedema, shock", "Merck; expert"],
["Myocarditis", LB.exp()],
["Seizures, stroke from hypertension", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Observe children at least 6 h and adults 4 h; discharge when symptom-free with normal vitals ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scorpion sting", [F.s("Pain relief, vitals, tetanus"), F.a, F.d("Autonomic signs?"), F.a, F.b([["Yes", F.e("Prazosin, admit, monitor; spasms → diazepam")], ["No", F.e("Observe 4–6 h; discharge")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving atropine for sweating", "Worsens storm", "Prazosin instead"],
["Early discharge of a child", "Late pulmonary oedema", "Observe ≥ 6 h"],
["Cutting the wound", "Infection", "Cold pack, analgesia"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Who is most at risk of death?", "Children under 6 (Merck).")}
${qa("Intern/MO", "Drug to prevent scorpion pulmonary oedema?", "Prazosin (Merck; South Asian practice).")}
${qa("Specialist", "Why avoid atropine?", "Unmasks/worsens adrenergic effects.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Scorpion stings (Jan 2025). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/bites-and-stings/scorpion-stings" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no scorpion section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck scorpion stings", "<span class='pass'>Read directly</span>", "Features, treatment, prazosin mention"],
["Prazosin dose", "<span class='warn'>Expert</span>", "South Asian practice"],
["Calculator", "<span class='pass'>Tested</span>", "scorpgrade"]], "qc")}` }
]
});
