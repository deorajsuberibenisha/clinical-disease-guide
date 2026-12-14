/* Intravenous fluid therapy in adults and children — NEW (batch N-110, 14 Dec 2026).
   Related: shock-adult, sepsis-adult, sepsis-child, sodium-adult, potassium-adult, aki-adult, dka-adult, ge-child, burns-adult, nutrition-adult.
   Sources read: NICE CG174 Intravenous fluid therapy in adults in hospital (5 Rs; resuscitation 500 mL crystalloid Na 130–154 over < 15 min;
   maintenance 25–30 mL/kg/day water, ~1 mmol/kg/day Na, K, Cl, 50–100 g/day glucose; 20–25 mL/kg/day for older/frail, renal or cardiac
   failure, malnourished/refeeding risk; obese → ideal body weight; daily review; fluid mismanagement as critical incidents). NICE NG29 IV fluid
   therapy in children (Holliday–Segar; 10 mL/kg bolus over < 10 min glucose-free crystalloid Na 131–154; isotonic maintenance; restrict to
   50–80% if ADH risk; term neonates day-based volumes; hyponatraemia/hypernatraemia actions). Bhutan STG (Ringer's lactate as fluid of
   choice in some sections). NEML 2025: 0.9% saline, dextrose-saline, KCl injection, Ringer's lactate (check). Marked: example regimens,
   KCl concentration limits (expert). No image used. */
registerPage({
id: "iv-fluid-therapy",
title: "IV fluid therapy (adults and children)",
subtitle: "IV fluids are prescribed every day and harm patients surprisingly often — too much causes oedema and hyponatraemia, too little causes kidney injury. Think of the 5 Rs: Resuscitation, Routine maintenance, Replacement, Redistribution and Reassessment, and prescribe by weight.",
age: "Adults and children (> 28 days)", specs: ["medicine", "surg", "paeds", "emerg"],
keywords: ["IV fluids", "intravenous fluids", "fluid therapy", "maintenance fluids", "Holliday-Segar", "fluid bolus", "resuscitation fluid", "Ringer's lactate", "normal saline", "dextrose saline", "hyponatraemia fluids", "5 Rs", "fluid prescription"],
related: ["shock-adult", "sepsis-adult", "sepsis-child", "sodium-adult", "potassium-adult", "aki-adult", "dka-adult", "ge-child", "burns-adult", "nutrition-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Adults: resuscitation <b>500 mL crystalloid</b> over < 15 min; maintenance <b>25–30 mL/kg/day</b> with ~1 mmol/kg/day Na, K, Cl and 50–100 g glucose (NICE CG174).${r(1)} Children: <b>10 mL/kg</b> bolus over < 10 min; maintenance by <b>Holliday–Segar</b> using <b>isotonic</b> fluid (NICE NG29).${r(2)} Reassess daily.</p>
<div class="glance">
<div><h4>Resus adult</h4><p>500 mL.</p></div>
<div><h4>Resus child</h4><p>10 mL/kg.</p></div>
<div><h4>Maint adult</h4><p>25–30 mL/kg.</p></div>
<div><h4>Maint child</h4><p>100/50/20.</p></div>
<div><h4>Isotonic</h4><p>Children.</p></div>
<div><h4>Reassess</h4><p>Daily.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 lists 0.9% sodium chloride, dextrose 5% with 0.9% or 0.45% saline, potassium chloride 15% injection, and lipid emulsion ${r(3)}. The Bhutan STG names Ringer's lactate as fluid of choice in several sections ${r(3)}. Strong KCl must always be diluted — never given as a bolus ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The 5 Rs (NICE CG174)", html: `
${tbl(["R", "Meaning"], [
["Resuscitation", "Restore circulation — boluses"],
["Routine maintenance", "Daily needs when not eating/drinking"],
["Replacement", "Existing deficits and ongoing losses (vomiting, diarrhoea, drains)"],
["Redistribution", "Oedema, sepsis, third-space losses"],
["Reassessment", "Clinical status, U&E, fluid balance, weight"]])}
` },

{ id: "patho", title: "Fluids and compartments", html: `
${tbl(["Fluid", "Na (mmol/L)", "Use"], [
["0.9% sodium chloride", "154", "Resuscitation, replacement; hyperchloraemia in large volumes " + LB.exp()],
["Ringer's lactate (Hartmann's)", "130–131", "Resuscitation, replacement"],
["5% dextrose", "0", "Free water; never for resuscitation"],
["Dextrose 5% + 0.9% saline", "154", "Child maintenance (isotonic)"],
["Dextrose 5% + 0.45% saline", "77", "Adult maintenance with KCl " + LB.exp()]])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "NICE", "This guide"], [
["Child maintenance", "Hypotonic (0.18% saline)", "Isotonic (NG29)", "Isotonic"],
["Child bolus", "20 mL/kg", "10 mL/kg (NG29)", "10 mL/kg, reassess"],
["Adult maintenance", "3 L/day for all", "25–30 mL/kg/day (CG174)", "By weight"]])}
` },

{ id: "presentation", title: "Assessing fluid status", html: `
<ul>
<li>Hypovolaemia: SBP < 100, HR > 90, CRT > 2 s, cold peripheries, RR > 20, NEWS ≥ 5, passive leg raise response (NICE CG174) ${r(1)}.</li>
<li>Overload: oedema, crackles, raised JVP, weight gain.</li>
<li>Labs: Na, K, urea, creatinine, glucose.</li>
</ul>
` },

{ id: "ddx", title: "Situations needing different fluids", html: `
${tbl(["Situation", "Point"], [
["DKA", "See dka-adult / dka-child protocols"],
["Burns", "Parkland — see burns-adult"],
["Severe malnutrition (child)", "Different protocol — avoid standard boluses " + LB.exp()],
["Heart/renal failure", "Less fluid (CG174)"],
["Neonates", "Day-based volumes (NG29)"]])}
` },

{ id: "invest", title: "Monitoring", html: `
${tbl(["Test", "When"], [
["U&E, glucose", "Before starting and at least daily (NICE)"],
["Fluid balance chart", "All on IV fluids"],
["Weight", "Twice weekly adults; daily children (NICE)"]])}
` },

{ id: "staging", title: "IV fluid calculator", html: `
<p>Enter weight and patient group: the tool gives the bolus and maintenance volumes (NICE CG174, NG29).</p>
<div class="calc" data-calc="ivfluid"></div>
` },

{ id: "manage", title: "Prescribing", html: `
<ul>
<li>Choose the R; prescribe type, volume, rate; review within 24 h.</li>
<li>Adult maintenance example (70 kg): ~2 L/day of dextrose 5%/0.45% saline with 20 mmol KCl per litre ${LB.exp()}.</li>
<li>Child: isotonic fluid with dextrose; restrict 50–80% if ADH risk (NICE NG29) ${r(2)}.</li>
<li>Stop IV fluids as soon as oral intake is adequate.</li>
<li>KCl: max 40 mmol/L peripherally; ≤ 10 mmol/h without cardiac monitoring ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Fluids (NEML)", html: `
${tbl(["Fluid", "Use", "Note"], [
[dr("ringer_lactate"), "Resuscitation, replacement", "Na 130"],
["0.9% sodium chloride", "Resuscitation, replacement", "NEML"],
[dr("dextrose") + " 5% / 10%", "Free water, hypoglycaemia", "NEML"],
["Potassium chloride 15% injection", "Add to bags only", "Never undiluted"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older/frail, renal, cardiac", "20–25 mL/kg/day (CG174)"],
["Obese", "Ideal body weight (CG174)"],
["Children with ADH risk", "Restrict 50–80% (NG29)"],
["Term neonates", "50–60 mL/kg/day day 1, increasing (NG29)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Post-op adult, 4 L of 5% dextrose over 24 h, Na 124", "Hyponatraemia — stop hypotonic fluid; see sodium-adult"],
["Child with meningitis needs maintenance", "Isotonic, restricted 50–80%"],
["Elderly woman with heart failure, NBM", "20–25 mL/kg/day, daily weights"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Hyponatraemia (hypotonic fluids)", "NICE"],
["Fluid overload, pulmonary oedema", "NICE"],
["Hypokalaemia", "NICE"],
["Hyperchloraemic acidosis", LB.exp()]])}` },

{ id: "followup", title: "Reassessment", html: `<ul><li>Daily clinical review and U&E; stop when drinking (NICE).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Does the patient need IV fluids?", [F.s("Assess: can they drink?"), F.a, F.d("Shocked?"), F.a, F.b([["Yes", F.e("Bolus 500 mL / 10 mL/kg; reassess")], ["No", F.d("Deficit or losses?")]]), F.a, F.b([["Yes", F.e("Replacement + maintenance")], ["No", F.e("Maintenance by weight")]]), F.a, F.e("Reassess daily")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Hypotonic fluids in children", "Hyponatraemic encephalopathy", "Isotonic"],
["'3 litres a day' for everyone", "Overload in small/frail", "By weight"],
["No daily electrolytes", "Missed hypokalaemia", "U&E daily"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Holliday–Segar for 25 kg child?", "1 000 + 500 + 100 = 1 600 mL/day (NICE NG29).")}
${qa("Intern/MO", "Adult resuscitation bolus?", "500 mL crystalloid over < 15 min (NICE CG174).")}
${qa("Specialist", "When restrict child maintenance?", "Risk of raised ADH — 50–80% (NICE NG29).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Intravenous fluid therapy in adults in hospital (CG174). <a href="https://www.nice.org.uk/guidance/cg174" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">NICE. Intravenous fluid therapy in children and young people in hospital (NG29). <a href="https://www.nice.org.uk/guidance/ng29" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE CG174, NG29", "<span class='pass'>Read directly</span>", "Volumes, fluids"],
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "Fluids listed"],
["Example regimens, KCl limits", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ivfluid"]], "qc")}` }
]
});
