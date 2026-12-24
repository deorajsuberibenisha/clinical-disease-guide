/* Neonatal polycythaemia — NEW (batch N-150, 22 Dec 2026, session fac334e4). Sources (search summaries): Merck Professional Perinatal polycythemia and hyperviscosity (venous Hct ≥ 65%; ruddy, poor feeding, lethargy, hypoglycaemia, jaundice, cyanosis, respiratory distress, seizures; diagnose on venous/arterial, not capillary; IV hydration; symptomatic Hct > 65–70% → partial exchange); NHS Scotland neonatal guideline 2024 (Hct ≥ 75% → partial exchange ~20 mL/kg saline; 70–74% optimise fluids and repeat in 6 h; 65–69% treat only if symptomatic; confirm capillary result); WA CAHS (incidence 0.4–5%; PET for symptomatic infants); Safer Care Victoria (Hct peaks at 2 h; no universal screening; exchange formula; PET may raise NEC risk; outcome depends on cause); Worcestershire 2025 (symptoms rare below 70%; causes — maternal diabetes, smoking, trisomies). Bhutan IMNCI: no section. Marked: blood volume figure 80–90 mL/kg (expert). */
registerPage({
id: "neonatal-polycythaemia",
title: "Neonatal Polycythaemia",
subtitle: "A plethoric, jittery or sleepy newborn with a venous haematocrit of 65% or more has thick blood. Most need only more fluid and repeat checks; a partial exchange with saline is kept for symptomatic babies or very high values.",
age: "Newborns", specs: ["neo"],
keywords: ["neonatal polycythaemia","polycythemia newborn","hyperviscosity","plethora","high haematocrit baby","partial exchange transfusion","infant of diabetic mother","delayed cord clamping","twin-to-twin transfusion"],
related: ["idm-child","neojaundice-child","hypo-child","preterm-child","nec-child","newborn-examination"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Polycythaemia = <b>venous (not capillary) haematocrit ≥ 65%</b>.${r(1)} Hct peaks at about 2 hours of age.${r(2)} Asymptomatic: liberal fluids and repeat; <b>partial exchange transfusion with 0.9% saline</b> for symptomatic babies or Hct ≥ 75%.${r(1,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>Venous Hct ≥ 65%.</p></div>
<div><h4>Confirm</h4><p>Capillary reads high.</p></div>
<div><h4>Look for</h4><p>Low glucose, jaundice.</p></div>
<div><h4>65–74%, well</h4><p>Fluids, repeat 6 h.</p></div>
<div><h4>≥ 75% or symptoms</h4><p>Partial exchange.</p></div>
<div><h4>Target</h4><p>Hct &lt; 60%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No IMNCI or STG section. Haematocrit and partial exchange are available in neonatal units at JDWNRH and regional referral hospitals; check glucose in every plethoric baby at any level ${LB.loc()}. Babies of mothers with diabetes and small-for-dates babies are the usual cases ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Mechanism", "Examples"], [["Placental transfusion", "Delayed cord clamping, twin-to-twin transfusion"],["Fetal hypoxia (↑ erythropoiesis)", "Placental insufficiency, growth restriction, maternal smoking, pre-eclampsia, maternal diabetes"],["Other", "Trisomies, Beckwith–Wiedemann, CAH, neonatal thyroid disease"]])}
<p>${r(2,4)}</p>
` },

{ id: "patho", title: "Why it matters", html: `
<p>Viscosity rises steeply above Hct 65%, slowing flow and causing hypoglycaemia, jaundice, poor perfusion and thrombosis (renal vein, brain).${r(3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["PET threshold if asymptomatic", "Scotland: ≥ 75%; others: discuss if > 70% after repeat", "≥ 75%, or > 70% persisting " + LB.exp()],["Benefit of PET", "Controversial; may raise NEC risk (Victoria)", "Only for symptoms or very high Hct"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Plethora (ruddy), poor feeding, lethargy, jitteriness, irritability.${r(1)}</li><li>Tachypnoea, cyanosis, hypoglycaemia, jaundice, seizures.${r(1)}</li><li>Many are asymptomatic.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Hypoglycaemia alone", "Normal Hct"],["Sepsis", "Temperature, CRP, cultures"],["Cyanotic heart disease", "Low SpO₂, hyperoxia test"],["Dehydration", "Weight loss, high sodium"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Venous or arterial Hct (free-flowing)", "Diagnosis — capillary overestimates"],["Glucose", "Hypoglycaemia"],["Bilirubin", "Jaundice"],["Calcium, platelets", "Hypocalcaemia, thrombocytopenia"],["Urine", "Haematuria (renal vein thrombosis)"]])}
` },

{ id: "staging", title: "Polycythaemia tool", html: `
<p>Enter the venous haematocrit, weight and symptoms: the tool advises treatment and calculates the partial-exchange volume.</p>
<div class="calc" data-calc="polycyth"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Confirm on venous blood; check glucose and treat hypoglycaemia.${r(1)}</li><li>Asymptomatic 65–74%: give fluids about a day ahead of usual volume; repeat Hct in 6 h.${r(3)}</li><li>Symptomatic (&gt; 65%) or Hct ≥ 75%: partial exchange transfusion with 0.9% saline, volume = blood volume × (observed − desired Hct) ÷ observed, usually about 20 mL/kg.${r(3,2)}</li><li>Monitor glucose, bilirubin, feeding; watch for NEC after exchange.${r(2)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [["0.9% sodium chloride", "Partial exchange fluid"],[dr("dextrose"), "Hypoglycaemia (10% 2 mL/kg) " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Infants of diabetic mothers (see idm-child); growth-restricted babies; twins (twin-to-twin transfusion).${r(4)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Ruddy 2.4 kg term baby, capillary Hct 72%", "Repeat venous; glucose; fluids"],["Venous Hct 76%, feeding well", "Partial exchange (≥ 75%)"],["Hct 68%, seizures", "Symptomatic — partial exchange; glucose, calcium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, jaundice, NEC, renal vein thrombosis, stroke; long-term outcome depends mainly on the cause.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Development follow-up if symptomatic or cause significant ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Plethoric baby", [F.s("Venous Hct + glucose"), F.a, F.b([["65–74%, well", F.e("Fluids, repeat 6 h")], ["≥ 75% or symptoms", F.e("Partial exchange (saline)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Acting on capillary Hct", "Unnecessary exchange", "Venous sample"],["Forgetting glucose", "Missed hypoglycaemia", "Check glucose"],["Exchanging every high Hct", "NEC risk", "Symptoms or ≥ 75%"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Venous haematocrit ≥ 65%.")}
${qa("Intern/MO", "Fluid for partial exchange?", "0.9% saline.")}
${qa("Specialist", "Formula?", "Blood volume × (observed − desired) ÷ observed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Perinatal polycythemia and hyperviscosity syndrome — via search summary.</li>
<li id="ref-2">Safer Care Victoria. Polycythaemia in neonates — summary.</li>
<li id="ref-3">NHS Scotland (Right Decisions) Polycythaemia guideline 2024; WA CAHS — summaries.</li>
<li id="ref-4">Worcestershire Acute NHS Trust. Polycythaemia 2025–28 — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Merck, NHS"],["Bhutan", "<span class='warn'>No section</span>", "—"],["Blood volume value", "<span class='warn'>Expert</span>", "85 mL/kg used"],["Calculator", "<span class='pass'>Tested</span>", "polycyth"]], "qc")}
` }
]
});
