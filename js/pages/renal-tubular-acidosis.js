/* Renal tubular acidosis. NEW disease (batch N-87, 9 Dec 2026). Related: acidbase-adult, potassium-adult.
   Sources read: Bhutan STG 2024 (RTA named as a cause in electrolyte section). NEML 2025: sodium bicarbonate 500 mg tablet, 7.5%
   injection; furosemide; fludrocortisone not listed. Merck Manual Professional, Renal tubular acidosis (Oct 2026: hyperchloraemic
   normal anion gap acidosis; type 1 distal — plasma bicarbonate often < 15, hypokalaemia, urine pH > 5.5; type 2 proximal —
   bicarbonate 12–20, hypokalaemia; type 4 — bicarbonate usually > 17, hyperkalaemia, urine pH < 5.5; treatment — type 1 adults
   alkali 0.25–0.5 mEq/kg every 6 h, children up to 2 mEq/kg every 8 h; type 2 10–15 mEq/kg/day; type 4 furosemide 20–40 mg and/or
   fludrocortisone 0.05–0.2 mg daily; target bicarbonate 22–24; potassium citrate if hypokalaemia or stones; untreated RTA slows
   growth in children). Lu CL et al. Int J Med Sci 2026 (PMC13539925; distal RTA — hyperchloraemic normal anion gap acidosis with
   urine pH > 5.5; often presents with hypokalaemic paralysis, nephrolithiasis or nephrocalcinosis; Sjögren-associated; alkali and
   potassium replacement). Bot Rachisan AL et al. Children 2026 (PMC13025507; inherited distal RTA — growth retardation, bone disease,
   nephrocalcinosis, CKD, sensorineural hearing loss with ATP6V1B1). */
registerPage({
id: "renal-tubular-acidosis",
title: "Renal Tubular Acidosis (RTA)",
subtitle: "The kidney tubules cannot get rid of acid or hold on to bicarbonate, so the blood becomes acidic even though the kidneys filter normally. It shows up as a 'normal anion gap' acidosis, often with low potassium (muscle weakness or even paralysis), kidney stones, poor growth in children, or — in type 4 — high potassium in diabetics. Daily alkali (bicarbonate or citrate) corrects it.",
age: "Children (inherited) and adults (acquired)", specs: ["neph", "paeds", "medicine"],
keywords: ["renal tubular acidosis", "RTA", "distal RTA", "type 1 RTA", "proximal RTA", "type 2 RTA", "type 4 RTA", "hyperchloraemic acidosis", "normal anion gap acidosis", "hypokalaemic paralysis", "nephrocalcinosis", "Fanconi", "urine pH", "hyporeninaemic hypoaldosteronism"],
related: ["acidbase-adult", "potassium-adult", "stones-adult", "sjogren-syndrome", "ckd-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A normal anion gap (hyperchloraemic) acidosis with no diarrhoea points to RTA. The potassium and urine pH tell the type: low potassium + urine pH &gt; 5.5 = distal (type 1); low potassium + bicarbonate 12–20 = proximal (type 2); high potassium = type 4 (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Type 1</h4><p>HCO₃ &lt; 15, K low, urine pH &gt; 5.5 (Merck).</p></div>
<div><h4>Type 2</h4><p>HCO₃ 12–20, K low (Merck).</p></div>
<div><h4>Type 4</h4><p>HCO₃ &gt; 17, K high, urine pH &lt; 5.5 (Merck).</p></div>
<div><h4>Clues</h4><p>Paralysis, stones, nephrocalcinosis (Lu 2026).</p></div>
<div><h4>Treat</h4><p>Alkali; target HCO₃ 22–24 (Merck).</p></div>
<div><h4>Children</h4><p>Untreated slows growth (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG lists RTA as a cause of electrolyte disturbance. NEML has sodium bicarbonate 500 mg tablets; potassium citrate and fludrocortisone are not listed and may need special procurement. Blood gas, chloride and urine pH are enough to suspect the diagnosis at a district hospital; refer for type confirmation and genetic testing in children.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["", "Type 1 (distal)", "Type 2 (proximal)", "Type 4"], [
["Plasma HCO₃ (mEq/L)", "Often &lt; 15", "12–20", "Usually &gt; 17"],
["Potassium", "Low", "Low", "High"],
["Urine pH", "&gt; 5.5", "Variable", "&lt; 5.5"],
["Source", "Merck; Lu 2026", "Merck", "Merck"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("RTA", [F.s("Tubular defect"), F.a, F.b([["Distal", F.e("Can't secrete H⁺")], ["Proximal", F.e("Bicarbonate leak")], ["Type 4", F.e("Aldosterone deficiency/resistance")]]), F.a, F.e("Normal anion gap acidosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Alkali dosing", "Merck doses only", "<span class='unv'>1 source</span> — specialist adjusts"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Type / source"], [
["Hypokalaemic paralysis", "Distal (Lu 2026)"],
["Kidney stones, nephrocalcinosis", "Distal (Lu 2026; Bot Rachisan 2026)"],
["Poor growth, bone disease", "Children (Merck; Bot Rachisan 2026)"],
["Hearing loss", "Inherited ATP6V1B1 distal RTA (Bot Rachisan 2026)"],
["Hyperkalaemia", "Type 4 (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Diarrhoea", "Also normal anion gap acidosis — history"],
["High anion gap acidosis", "DKA, lactate, renal failure — different work-up"],
["CKD", "Low eGFR"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Blood gas, electrolytes, chloride, anion gap", "Normal gap acidosis"],
["Potassium", "Low (1, 2) or high (4) (Merck)"],
["Urine pH", "&gt; 5.5 in distal (Merck; Lu 2026)"],
["Kidney ultrasound / X-ray", "Nephrocalcinosis, stones"],
["Hearing test, genetics", "Children with distal RTA (Bot Rachisan 2026)"]])}
` },

{ id: "staging", title: "RTA type finder", html: `
<p>Enter bicarbonate, potassium and urine pH; the tool suggests the likely type and alkali dose band (Merck).</p>
<div class="calc" data-calc="rtatype"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Type 1</b>: alkali — adults 0.25–0.5 mEq/kg every 6 h; children up to 2 mEq/kg every 8 h (Merck).${r(1)}</li>
<li><b>Type 2</b>: alkali 10–15 mEq/kg/day (Merck).</li>
<li><b>Type 4</b>: ${dr("furosemide")} 20–40 mg and/or fludrocortisone 0.05–0.2 mg daily (Merck).</li>
<li>Target bicarbonate 22–24 mEq/L; potassium citrate if hypokalaemia or stones (Merck).</li>
<li>Treat the cause (e.g. Sjögren, drugs) (Lu 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (Merck)", "Notes"], [
["Sodium bicarbonate", "Type 1: 0.25–0.5 mEq/kg 6-hourly (adult); type 2: 10–15 mEq/kg/day", "NEML 500 mg tab (≈ 6 mEq)"],
["Potassium citrate", "If hypokalaemia or stones", "Not on NEML"],
["Fludrocortisone", "Type 4: 0.05–0.2 mg daily", "Not on NEML"],
[dr("furosemide"), "Type 4: 20–40 mg", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Growth, hearing, nephrocalcinosis (Bot Rachisan 2026)"],
["Women with Sjögren", "Distal RTA may be first sign (Lu 2026)"],
["Diabetics with CKD", "Type 4 — hyperkalaemia"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young woman, sudden weakness, K 2.1, normal gap acidosis", "Distal RTA — replace potassium and alkali; check Sjögren (Lu 2026)"],
["Child, poor growth, nephrocalcinosis", "Distal RTA — alkali, hearing test, refer"],
["Diabetic, K 6.0, mild acidosis", "Type 4 — review drugs, furosemide/fludrocortisone"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Hypokalaemic paralysis", "Lu 2026"],
["Stones, nephrocalcinosis, CKD", "Lu 2026; Bot Rachisan 2026"],
["Growth failure, bone disease", "Merck; Bot Rachisan 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Bicarbonate and potassium regularly; growth and hearing in children; kidney imaging for stones.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Nephrocalcinosis on plain X-ray", src: "images/nephrocalcinosis-xray.jpg", mod: "Abdominal X-ray", ctx: "Nephrocalcinosis", loc: "Both kidneys", find: "Clusters of calcification throughout both renal medullae", interp: "Medullary nephrocalcinosis is a recognised complication of distal RTA (Lu 2026; Bot Rachisan 2026)", by: "Commons uploader (personal X-ray)", page: "https://commons.wikimedia.org/wiki/File:Nephrocalcinosis.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Normal anion gap acidosis, no diarrhoea", [F.d("Potassium?"), F.a, F.b([["High", F.e("Type 4")], ["Low", F.d("Urine pH > 5.5?")]]), F.a, F.b([["Yes", F.e("Type 1 distal")], ["No", F.e("Consider type 2 proximal")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing Sjögren", "Untreated cause", "Ask about dry eyes/mouth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which RTA type has high potassium?", "Type 4 (Merck).")}
${qa("Intern/MO", "Urine pH in distal RTA?", "&gt; 5.5 despite acidaemia (Merck; Lu 2026).")}
${qa("Specialist", "Inherited distal RTA with deafness — gene?", "ATP6V1B1 (Bot Rachisan 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Renal tubular acidosis. Oct 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/renal-transport-abnormalities/renal-tubular-acidosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Lu CL, Wu CC, Fang TC, Lu KC. Sjögren's disease-associated renal tubular acidosis. Int J Med Sci 2026. PMC13539925. <a href="https://europepmc.org/article/PMC/PMC13539925" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Bot Rachisan AL, et al. ATP6V1B1-associated inherited distal renal tubular acidosis in children. Children (Basel) 2026. PMC13025507. <a href="https://europepmc.org/article/PMC/PMC13025507" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "Cause list; bicarbonate on NEML"],
["Merck, Lu 2026, Bot Rachisan 2026", "<span class='pass'>Read directly</span>", ""],
["Alkali doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "rtatype"]], "qc")}` }
]
});
