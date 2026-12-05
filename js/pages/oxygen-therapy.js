/* Oxygen therapy and mechanical ventilation basics — children and adults. NEW page (batch N-22, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Bhutan IMNCI 2024 §3.4 (oxygen for all sick children with severe respiratory distress; signs: unable to drink, severe
   lower chest indrawing, grunting, head nodding, apnoeic spells, stridor, RR >70, SpO2 <90%; nasal prongs or head box to keep SpO2 >90%; flows — nasal
   prongs low 0.5, moderate 0.5–1, high 1–2 L/min; head box low 3, moderate 3–5, high 5–6 L/min; preterm/LBW prongs 0.5–1 L/min, up to 2 in severe
   distress; concentrators or cylinders; central cyanosis despite high flow → urgent referral for assisted ventilation; continue until SpO2 >90% in room
   air — trial off, recheck after 30 min on first day; recovery position; let cyanosed child choose position).
   Merck Manual Professional 'Supplemental oxygen therapy' (last updated Jul 2026: assess by oximetry/ABG first; acute indications PaO2 <55 mmHg or SpO2
   ≤88%, suspected hypoxaemia with cardiorespiratory distress, severe trauma, low output with acidosis, CO poisoning; long-term oxygen for resting PaO2 ≤55
   or SpO2 ≤88%, or PaO2 56–59/SpO2 89% with cor pulmonale, pulmonary hypertension or polycythaemia; LTOT improves survival in severe hypoxaemia,
   especially ≥15 h/day; concentrators, compressed gas, liquid systems; close sources tightly).
   Merck 'Overview of mechanical ventilation' (last updated Jun 2026: noninvasive (masks) vs invasive (ETT); consider when cannot maintain oxygenation or
   ventilation or airway; RR >30, SpO2 not >90% despite noninvasive strategies incl. high-flow, pH <7.25, PaCO2 >50 (unless chronic); clinical judgement,
   do not wait for extremis; peak airway pressure = resistive + elastic + PEEP).
   Adult target ranges (e.g. 94–98%, 88–92% in CO2 retainers) are from BTS practice, NOT read — marked LB.exp. NEML: oxygen not checked as an item. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oxygen-therapy",
title: "Oxygen Therapy and Ventilation Basics",
subtitle: "Check SpO₂ in every breathless or sick patient; give oxygen for SpO₂ below 90% (children) or ≤88% (adults) or obvious distress, titrate to target, and escalate to CPAP/ventilation before exhaustion",
age: "All ages", specs: ["emerg", "resp", "paeds", "neo", "medicine"],
keywords: ["oxygen therapy", "hypoxaemia", "hypoxemia", "SpO2", "pulse oximetry", "nasal prongs", "nasal cannula", "head box", "face mask", "non-rebreather", "oxygen concentrator", "oxygen cylinder", "long-term oxygen therapy", "LTOT", "high-flow nasal oxygen", "CPAP", "non-invasive ventilation", "NIV", "BiPAP", "mechanical ventilation", "intubation criteria", "respiratory failure", "PEEP"],
related: ["pneumonia-child", "pneumonia-adult", "bronchiolitis-child", "asthma-child", "asthma-adult", "copd-adult", "ards-adult", "pards-child", "cpap-child", "rds-child", "altitude-adult", "arrest-adult", "covid-19"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Oxygen is a drug: give it to hypoxaemic patients, titrate to a target saturation, and know when it is not enough ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Child</h4><p>Oxygen if SpO₂ &lt;90% or severe respiratory distress; nasal prongs 0.5–2 L/min to keep SpO₂ &gt;90% ${r(1)}.</p></div>
<div><h4>Adult</h4><p>Acute: SpO₂ ≤88% (PaO₂ &lt;55 mmHg) or hypoxaemia with distress ${r(2)}.</p></div>
<div><h4>Escalate</h4><p>RR &gt;30, SpO₂ not &gt;90% despite high-flow/NIV, pH &lt;7.25, PaCO₂ &gt;50 → ventilation ${r(3)}.</p></div>
<div><h4>Child refer</h4><p>Central cyanosis despite high-flow oxygen → refer for assisted ventilation ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IMNCI 2024 gives the flow rates for nasal prongs and head box and the SpO₂ &gt;90% target ${r(1)}. Oxygen concentrators and cylinders are the two sources; keep a pulse oximeter at every BHU ${r(1)} ${LB.loc()}. At altitude normal SpO₂ is lower — interpret with the patient's usual value and clinical signs ${LB.exp("NOT IN SOURCE")} ${P("altitude-adult", "Altitude")}.</p>`)}
` },

{ id: "overview", title: "Delivery devices", html: `
${tbl(["Device", "Flow", "Notes"], [
["Nasal prongs (child)", "Low 0.5, moderate 0.5–1, high 1–2 L/min " + r(1), "Preferred for preterm/LBW (0.5–1, up to 2 L/min); keep nostrils clear"],
["Head box (infant)", "Low 3, moderate 3–5, high 5–6 L/min " + r(1), "Keep head inside box"],
["Nasal cannula (adult)", "1–4 L/min " + LB.exp("NOT IN SOURCE"), "Comfortable; low FiO₂"],
["Simple face mask / non-rebreather", "5–10 / 10–15 L/min " + LB.exp("NOT IN SOURCE"), "Higher FiO₂"],
["High-flow nasal oxygen, CPAP, NIV", "Specialist settings", "Noninvasive support before intubation " + r(3) + " " + P("cpap-child", "Bubble CPAP")],
["Invasive ventilation", "Via endotracheal tube", "Airway protection, failing oxygenation/ventilation " + r(3)]
])}
` },

{ id: "patho", title: "Physiology", html: `${F.chart("Two kinds of respiratory failure", [F.b([["Hypoxaemic", F.s("Low O₂: pneumonia, ARDS, oedema — responds to O₂/PEEP")], ["Ventilatory (hypercapnic)", F.s("High CO₂: COPD, asthma, weakness, sedation — needs ventilation, not just O₂")]]), F.a, F.e("Ventilator pressure = resistive + elastic + PEEP")])} <p>${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Child threshold", "IMNCI: SpO₂ &lt;90% " + r(1)],
["Adult acute threshold", "Merck: SpO₂ ≤88% or PaO₂ &lt;55 mmHg " + r(2) + "; target ranges (94–98%, 88–92% in CO₂ retainers) " + LB.exp("BTS — NOT READ")],
["When to ventilate", "Numbers guide, but clinical judgement and not waiting for extremis matter most " + r(3)]
])}
` },

{ id: "presentation", title: "Recognising hypoxaemia", html: `
<ul>
<li>Child danger signs: unable to drink, severe chest indrawing, grunting, head nodding, apnoea, stridor, RR &gt;70, SpO₂ &lt;90% ${r(1)}.</li>
<li>Adult: breathlessness, RR &gt;30, use of accessory muscles, confusion, cyanosis ${r(3)} ${LB.exp("SIGNS")}.</li>
<li>Rising CO₂: drowsiness, headache, flapping tremor — oxygen alone may worsen it in COPD ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 9-month-old with pneumonia at a BHU has RR 68, grunting and SpO₂ 86%. → Nasal prongs 1 L/min, titrate to SpO₂ &gt;90%; refer; if still cyanosed on high flow, arrange urgent transfer for assisted ventilation ${r(1)} ${P("pneumonia-child", "Pneumonia (child)")}.</p>
` },

{ id: "ddx", title: "Low SpO₂ — check first", html: `
${tbl(["Problem", "Check"], [
["Poor probe signal", "Cold hands, movement, nail polish — check waveform " + LB.exp("NOT IN SOURCE")],
["Cyanotic heart disease", "SpO₂ barely rises with oxygen " + P("chd-child", "Congenital heart disease")],
["High altitude", "Lower baseline " + P("altitude-adult", "Altitude")],
["Carbon monoxide", "SpO₂ falsely normal — give oxygen anyway " + r(2)]
])}
` },

{ id: "invest", title: "Monitoring", html: `
<ul>
<li>Pulse oximetry before and during oxygen; ABG when CO₂ retention or ventilation is considered ${r(2)} ${r(3)}.</li>
<li>Children: trial off oxygen when stable; stop if SpO₂ stays &gt;90%, recheck after 30 min on the first day off ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Oxygen flow and escalation helper", html: `<div class="calc" data-calc="o2check"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Children ${r(1)}</h3>
<ul>
<li>Oxygen for severe respiratory distress or SpO₂ &lt;90%; nasal prongs (preferred) or head box; calm the child, let a cyanosed child choose position.</li>
<li>Increase to high flow if breathing worsens or central cyanosis; refer for assisted ventilation if cyanosed despite high flow.</li>
<li>Bubble CPAP where trained staff are available ${P("cpap-child", "CPAP")}.</li>
</ul>
<h3>Adults ${r(2)} ${r(3)}</h3>
<ul>
<li>Acute hypoxaemia: oxygen titrated to oximetry; treat cause (pneumonia, asthma, COPD, heart failure).</li>
<li>Escalate to high-flow, NIV or intubation when oxygenation/ventilation fail or the airway is at risk — early, not in extremis.</li>
<li>Long-term oxygen (COPD etc.): resting PaO₂ ≤55 mmHg or SpO₂ ≤88%, or 56–59 mmHg/89% with cor pulmonale, pulmonary hypertension or polycythaemia; ≥15 h/day improves survival ${P("copd-adult", "COPD")}.</li>
<li>Safety: no smoking or flames near oxygen; close sources tightly ${r(2)} ${LB.exp("SMOKING DETAIL")}.</li>
</ul>
` },

{ id: "drugs", title: "Oxygen as a drug", html: `
${tbl(["Item", "Point"], [
["Prescription", "Device, flow, target SpO₂ " + LB.exp("NOT IN SOURCE")],
["Sources", "Concentrator (needs power) or cylinder " + r(1) + " " + r(2)],
["Weaning", "Child: off when SpO₂ &gt;90% in room air " + r(1)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Preterm/LBW:</b> nasal prongs 0.5–1 L/min (up to 2) ${r(1)}; avoid hyperoxia (ROP) ${LB.exp("NOT IN SOURCE")} ${P("rop-child", "ROP")}.</li>
<li><b>COPD with CO₂ retention:</b> controlled oxygen ${LB.exp("TARGET NOT READ")} ${P("copd-adult", "COPD")}.</li>
<li><b>Carbon monoxide poisoning:</b> oxygen indicated even if SpO₂ looks normal ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Power cut, concentrator stops", "Switch to cylinder; keep a full cylinder ready " + LB.loc()],
["COPD patient drowsy on 10 L/min mask", "Possible CO₂ narcosis — ABG, controlled oxygen, NIV " + LB.exp("NOT IN SOURCE")],
["Child still cyanosed on high-flow prongs", "Urgent transfer for assisted ventilation " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Nasal dryness/blockage, fire risk, CO₂ retention in susceptible patients, oxygen toxicity and ROP in preterms; ventilator complications (barotrauma, infection, hypotension) ${r(3)} ${LB.exp("LIST NOT FULLY IN SOURCE")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Reassess need daily; LTOT patients reviewed with oximetry ${r(2)} ${LB.exp("INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Breathless or sick patient", [F.s("Measure SpO₂"), F.a, F.d("Child &lt;90% / adult ≤88% or severe distress?"), F.a, F.b([["Yes", F.s("Oxygen, titrate to target; treat cause")], ["No", F.s("Treat cause; recheck")]]), F.a, F.d("Failing (RR &gt;30, SpO₂ not &gt;90% on high flow, pH &lt;7.25, PaCO₂ &gt;50, cyanosis)?"), F.a, F.e("CPAP/NIV/intubation — refer early")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No oximeter → oxygen guessed", "Under- or over-treatment", "Oximeter everywhere " + r(1)],
["Waiting until the patient is exhausted to ventilate", "Crash intubation", "Escalate early " + r(3)],
["Stopping child's oxygen without a room-air trial", "Rebound hypoxaemia", "Trial off, recheck at 30 min " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "IMNCI SpO₂ threshold for oxygen in children?", "Below 90%.")}
${qa("Intern/MO", "Nasal prong flow range for children (IMNCI)?", "0.5–2 L/min (low 0.5, moderate 0.5–1, high 1–2).")}
${qa("Registrar", "Criteria suggesting need for mechanical ventilation?", "RR &gt;30, SpO₂ not &gt;90% despite noninvasive oxygen/high-flow, pH &lt;7.25, PaCO₂ &gt;50 mmHg (unless chronic).")}
${qa("Specialist", "LTOT indications?", "Resting PaO₂ ≤55 mmHg or SpO₂ ≤88%, or 56–59 mmHg/89% with cor pulmonale, pulmonary hypertension or polycythaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. IMNCI 2024, §3.4 Oxygen therapy to a child with respiratory distress.</li>
<li id="ref-2">Merck Manual Professional. Supplemental oxygen therapy. Last updated Jul 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/pulmonary-rehabilitation/supplemental-oxygen-therapy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Overview of mechanical ventilation. Last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/critical-care-medicine/respiratory-failure-and-mechanical-ventilation/overview-of-mechanical-ventilation" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["IMNCI 2024 §3.4", "<span class='pass'>Read</span>", "Flows, target"], ["Merck oxygen + ventilation", "<span class='pass'>Read</span>", "2026"], ["Adult device flows, target ranges", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
