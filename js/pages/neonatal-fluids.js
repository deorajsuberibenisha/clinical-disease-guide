/* Neonatal fluid and electrolyte management — NEW (batch N-258, 22 Dec 2026). Related: neonatal-hypernatraemic-dehydration, neonatal-hypoglycaemia, preterm-child, neoshock-child, asphyxia-child, neosepsis-child, nec-child, neotherm-child, neojaundice-child, neonatal-transport. Sources: no search run for this topic this batch — content recalled from NICE NG29 IV fluid therapy in children and young people (neonatal section 2015/2020), ESPGHAN/ESPEN/ESPR/CSPEN 2018 paediatric parenteral nutrition guidelines (fluid and electrolytes), SIFT trial (Dorling, NEJM 2019), and standard neonatal formularies, marked. Calculator: neofluidcalc. */
registerPage({
id: "neonatal-fluids",
title: "Neonatal fluid and electrolyte management",
subtitle: "Newborns have high body water and transition from fetal to extrauterine fluid balance. Physiological weight loss: up to about 7–10% in term babies (nadir days 3–5, regain birthweight by about day 10–14), and 10–15% in preterm babies. Typical IV maintenance (NICE NG29, 10% dextrose; adjust for gestation, humidity, phototherapy, radiant warmer, illness): Day 1: 40–60 mL/kg/day (term about 50–60; preterm 60–80); Day 2: 60–80; Day 3: 80–100; Day 4: 100–120; Days 5–28: 120–150 (up to 150–180 in preterm babies); Electrolytes: add sodium (2–3 mmol/kg/day) and potassium (1–2 mmol/kg/day) after diuresis begins (usually from day 2–3) and once serum sodium starts falling; calcium in preterm babies. Restrict fluids (to about 70–80% of maintenance) in HIE or meningitis (risk of SIADH), heart failure, renal failure. Increase for phototherapy (older units) and radiant warmers. Monitoring: weight daily, urine output (normal over 1–2 mL/kg/h after day 1), plasma sodium, glucose, creatinine, fluid balance. Sodium: Hyponatraemia early is usually from water excess (maternal fluids, SIADH): restrict fluids. Late (preterm): sodium loss; supplement; Hypernatraemia: in the first week, from insensible water loss (preterm babies under radiant heaters); hypernatraemic dehydration in breastfed term babies with weight loss over 10% (see that page). Correct slowly (no more than 10–12 mmol/L per day); Boluses: 0.9% sodium chloride 10 mL/kg for hypovolaemia or shock (reassess). Enteral feeding: advance as tolerated (by 15–30 mL/kg/day in preterm babies; SIFT trial); reduce IV fluids accordingly.",
age: "Newborns", specs: ["neo"],
keywords: ["neonatal fluids","neonatal maintenance fluid volumes","day 1 fluids 60 mL/kg","10% dextrose neonate","neonatal sodium potassium requirements","physiological weight loss newborn","neonatal hyponatraemia","neonatal hypernatraemia","insensible water loss preterm","fluid restriction HIE","NICE NG29 neonatal","neonatal urine output"],
related: ["neonatal-hypernatraemic-dehydration","neonatal-hypoglycaemia","preterm-child","neoshock-child","asphyxia-child","neosepsis-child","nec-child","neotherm-child","neojaundice-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start 10% dextrose ~60 mL/kg/day on day 1 (term), increasing ~20 mL/kg/day to 120–150 by day 5; add sodium and potassium once diuresis starts (day 2–3); restrict in HIE/meningitis; weigh daily, check sodium, glucose and urine output; correct sodium slowly; reduce IV fluid as feeds increase.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Day 1</h4><p>~60 mL/kg.</p></div>
<div><h4>Day 5+</h4><p>120–150.</p></div>
<div><h4>Fluid</h4><p>10% dextrose.</p></div>
<div><h4>Na/K</h4><p>From day 2–3.</p></div>
<div><h4>HIE</h4><p>Restrict.</p></div>
<div><h4>Monitor</h4><p>Weight, Na.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Use burettes or syringe pumps for neonatal IV fluids in district hospitals — volume errors are a common harm; 10% dextrose and 0.18% saline/10% dextrose mixes should follow the national neonatal guideline ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Small volumes, big consequences ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Postnatal diuresis, insensible losses (skin immaturity), immature renal concentrating ability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Day-1 volumes by gestation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Weight change, oedema, dehydration, electrolyte disturbance.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SIADH, renal failure, sepsis, NEC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight, U&amp;E, glucose, urine output.</li></ul>
` },

{ id: "staging", title: "Neonatal fluid tool", html: `
<p>Enter weight and day of life: the tool calculates hourly rate.</p>
<div class="calc" data-calc="neofluidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Maintenance by day; adjust.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")} 10%; sodium chloride; potassium chloride; ${dr("calcium_gluconate")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Extreme preterm: humidity, higher losses.</li><li>HIE: restrict, watch glucose.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 2, Na 128, weight up", "Water excess — restrict"],["24 weeks, Na 152 day 3", "Insensible loss — increase water, humidity"],["Term HIE, cooled", "Restrict to ~40–60 mL/kg/day"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypo/hypernatraemia, fluid overload, PDA, BPD, NEC.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily review until full feeds.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn needing IV fluids", [F.s("Weight, day, gestation"), F.a, F.d("HIE/meningitis/renal failure?"), F.b([["Yes", F.e("Restricted volume")], ["No", F.e("Standard daily increase")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sodium on day 1", "Hypernatraemia/overload", "Wait for diuresis"],["Ignoring IV drug/flush volumes", "Overload", "Count total fluids"],["Rapid sodium correction", "Brain injury", "≤ 10–12 mmol/L/day"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal weight loss term?", "Up to ~7–10%.")}
${qa("Intern/MO", "Day 1 term fluids?", "~60 mL/kg/day 10% dextrose.")}
${qa("Specialist", "Early hyponatraemia cause?", "Water excess.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG29. IV fluid therapy in children and young people (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng29" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">ESPGHAN/ESPEN/ESPR/CSPEN guidelines on paediatric parenteral nutrition: fluid and electrolytes (2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29908890/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Dorling J, et al. SIFT trial (NEJM 2019) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa1816654" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Volumes, electrolytes, monitoring", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "neofluidcalc"]], "qc")}
` }
]
});
