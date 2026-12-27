/* Hyponatraemia in children — NEW (batch N-136, 16 Dec 2026). Related: sodium-adult, iv-fluid-therapy, meningitis-child, pneumonia-child, nephrotic-child, dka-child. Sources (search summaries): NICE NG29 Intravenous fluid therapy in children and young people in hospital — algorithm 6 (hyponatraemia < 135 developing during IV fluids; asymptomatic — review fluid status, switch hypotonic to isotonic; symptoms headache, nausea, vomiting, confusion, irritability, lethargy, reduced consciousness, convulsions, coma, apnoea; restrict to 50–80% maintenance or insensible losses 300–400 mL/m²/day + urine output when raised ADH risk; isotonic maintenance 131–154 mmol/L; electrolytes and glucose at start and ≥ 24-hourly); 2020 surveillance (isotonic reduces hyponatraemia). Marked: 3% saline dose, correction limits, monitoring frequency (expert). No image used. */
registerPage({
id: "hyponatraemia-child",
title: "Low sodium in children",
subtitle: "Hyponatraemia in children is often caused in hospital by giving hypotonic IV fluids to sick children whose ADH is high (pneumonia, meningitis, surgery, vomiting). It can cause seizures and brain swelling. Use isotonic fluids, restrict volumes when ADH is high, check sodium daily, and treat seizures with hypertonic saline.",
age: "Children", specs: ["paeds","picu"],
keywords: ["hyponatraemia child","low sodium child","hospital-acquired hyponatraemia","hypotonic fluids","3% saline child","SIADH child"],
related: ["sodium-adult","iv-fluid-therapy","meningitis-child","nephrotic-child","dka-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">If hyponatraemia develops on IV fluids, <b>switch hypotonic to isotonic</b> fluid and restrict to 50–80% maintenance when ADH is likely raised (NICE NG29).${r(1)} Symptoms range from headache and vomiting to seizures, coma and apnoea (NICE).${r(1)}</p>
<div class="glance">
<div><h4>< 135</h4><p>Hyponatraemia.</p></div>
<div><h4>Fluid</h4><p>Isotonic.</p></div>
<div><h4>ADH</h4><p>Restrict.</p></div>
<div><h4>Seizure</h4><p>3% saline.</p></div>
<div><h4>Check</h4><p>Daily Na.</p></div>
<div><h4>Correct</h4><p>Slowly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>0.9% saline with 5% dextrose is available in district hospitals; 0.18% saline should not be used for maintenance in children ${LB.loc()}. Prepare 3% saline from 0.9% + concentrated NaCl if needed ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Excess ADH", "Pneumonia, meningitis, post-op, pain"],["Losses", "Diarrhoea, vomiting"],["Oedema", "Nephrotic, heart failure"],["Iatrogenic", "Hypotonic fluids (NICE)"]])}<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Brain swelling", html: `
<p>Children's brains swell more easily ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Fluid type", html: `
<p>Isotonic maintenance reduces hyponatraemia (NICE surveillance).</p>
` },

{ id: "presentation", title: "Symptoms (NICE)", html: `
<ul><li>Headache, nausea, vomiting, confusion, irritability, lethargy → seizures, coma, apnoea.</li></ul>
` },

{ id: "ddx", title: "Pseudo-hyponatraemia", html: `
<p>Hyperglycaemia (DKA), hyperlipidaemia ${LB.exp()}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Sodium, glucose, urine sodium/osmolality, fluid balance ${LB.exp()}.</p>
` },

{ id: "staging", title: "Child sodium tool", html: `
<p>Enter sodium and weight and tick features: the tool advises (NICE; expert doses).</p>
<div class="calc" data-calc="hyponachild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Isotonic fluids; restrict if ADH (NICE).</li><li>${dr("hypertonic_saline")} 3% 2 mL/kg for seizures ${LB.exp()} (some protocols, such as Perth and Evelina, give 3 mL/kg over 10–20 min).</li><li>Correct ≤ 8–10 mmol/L/24 h in chronic ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Fluids", html: `
${tbl(["Fluid", "Use"], [["0.9% saline ± 5% glucose", "Maintenance (NICE)"],[dr("hypertonic_saline"), "Severe symptoms"]])}
` },

{ id: "populations", title: "Neonates", html: `
<p>NICE NG29 covers term neonates; specific neonatal fluid rules ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Child with pneumonia on 0.18% saline, Na 126, vomiting", "Stop, isotonic, restrict, review"],
["Seizure with Na 119", "3% saline bolus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cerebral oedema, seizures; osmotic demyelination with fast correction ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily sodium while on IV fluids (NICE).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Na < 135 in a child", [F.s("Symptoms?"), F.a, F.b([["Seizure/coma", F.e("3% saline")], ["No", F.e("Isotonic, restrict if ADH")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Hypotonic maintenance fluids", "Iatrogenic hyponatraemia", "Isotonic"],
["Rapid correction of chronic", "Demyelination", "Limit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Na < 135 (NICE).")}
${qa("Intern/MO", "First step on hypotonic fluids?", "Switch to isotonic (NICE).")}
${qa("Specialist", "Seizure treatment?", "3% saline 2 mL/kg (some protocols 3 mL/kg).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG29. Intravenous fluid therapy in children and young people in hospital — algorithm 6 (via search summary). <a href="https://www.nice.org.uk/guidance/ng29" target="_blank" rel="noopener">nice.org.uk</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE NG29", "<span class='warn'>Search summary</span>", "Algorithm"],
["3% saline dose, correction", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hyponachild"]], "qc")}
` }
]
});
