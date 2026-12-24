/* Iron poisoning — NEW (batch N-133, 16 Dec 2026). Related: poisoning-child, poisoning-adult, anaemia-preg, acute-liver-failure-adult, suicide-self-harm. Sources read: Merck Manual Professional, Iron poisoning (Apr 2025 — ≥ 20 mg/kg; elemental fractions sulfate 20%, gluconate 12%, fumarate 33%; prenatal vitamins cause most lethal child ingestions; toxicity ≤ 20 non-toxic, 20–60 mild–moderate, > 60 severe; mechanisms acidosis, coagulopathy; 5 stages; asymptomatic at 6 h → serious toxicity unlikely; shock/coma within 6 h ~10% mortality; X-ray, serum iron/bicarbonate/pH at 3–4 h, iron > 350 mcg/dL; desferrioxamine challenge obsolete; whole-bowel irrigation; lavage unhelpful; charcoal does not adsorb iron; desferrioxamine up to 15 mg/kg/h for severe, with IV fluids; evaluate siblings). Marked: IFA tablet content, Bhutan ANC context (local). No image used. */
registerPage({
id: "iron-poisoning",
title: "Iron tablet poisoning",
subtitle: "Iron–folic acid tablets given in pregnancy look like sweets to toddlers and are a leading cause of fatal childhood poisoning. Work out the elemental iron per kg: under 20 mg/kg is safe, over 60 mg/kg can kill. Vomiting and diarrhoea come first, then a deceptive quiet phase before shock and liver failure.",
age: "Mainly young children; adults in overdose", specs: ["paeds","emerg"],
keywords: ["iron poisoning","iron overdose","ferrous sulfate overdose","IFA tablet ingestion","desferrioxamine","elemental iron mg/kg"],
related: ["poisoning-child","poisoning-adult","anaemia-preg","acute-liver-failure-adult","suicide-self-harm"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Toxicity by elemental iron: ≤ 20 mg/kg non-toxic, 20–60 mild–moderate, <b>&gt; 60 mg/kg severe</b> (Merck).${r(1)} No symptoms by 6 h → serious toxicity unlikely. X-ray, iron and pH at 3–4 h; whole-bowel irrigation; IV <b>desferrioxamine</b> for severe poisoning; charcoal does not bind iron (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Calculate</h4><p>mg/kg.</p></div>
<div><h4>< 20</h4><p>Safe.</p></div>
<div><h4>> 60</h4><p>Severe.</p></div>
<div><h4>6 h</h4><p>Symptom-free?</p></div>
<div><h4>Charcoal</h4><p>No.</p></div>
<div><h4>Antidote</h4><p>Desferrioxamine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Every pregnant woman in Bhutan receives iron–folic acid tablets at ANC, so many homes with toddlers have them ${LB.loc()}. Advise safe storage at every ANC visit ${LB.loc()}. ${dr("desferrioxamine")} is stocked at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Stages (Merck)", html: `
${tbl(["Stage", "Time", "Features"], [["1", "0–6 h", "Vomiting, haematemesis, diarrhoea"],["2", "6–48 h", "Latent apparent recovery"],["3", "12–48 h", "Shock, acidosis, coagulopathy"],["4", "2–5 days", "Liver failure"],["5", "2–5 weeks", "Gastric outlet obstruction"]])}
` },

{ id: "patho", title: "Mechanism (Merck)", html: `
<p>Free iron disrupts oxidative phosphorylation → acidosis; free radicals; coagulopathy.</p>
` },

{ id: "conflicts", title: "Desferrioxamine challenge", html: `
<p>No longer recommended (Merck).</p>
` },

{ id: "presentation", title: "History", html: `
<ul><li>Product, strength, number missing, time, siblings (Merck).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gastroenteritis, other poisonings — consider iron in mixed ingestions (Merck).</p>
` },

{ id: "invest", title: "Investigations (Merck)", html: `
${tbl(["Test", "Note"], [["Abdominal X-ray", "Tablets"],["Serum iron 3–4 h", "> 350 mcg/dL toxic"],["Blood gas, anion gap", "Acidosis"],["LFT, clotting", "Later"]])}
` },

{ id: "staging", title: "Iron dose tool", html: `
<p>Enter weight, preparation and number of tablets: the tool calculates elemental iron per kg and the plan (Merck).</p>
<div class="calc" data-calc="ironcalc"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Whole-bowel irrigation if tablets on X-ray.</li><li>${dr("desferrioxamine")} IV up to 15 mg/kg/h for severe toxicity, with fluids.</li><li>Supportive care, blood products for coagulopathy ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Elemental iron (Merck)", html: `
${tbl(["Salt", "Elemental"], [["Ferrous sulfate", "20%"],["Ferrous fumarate", "33%"],["Ferrous gluconate", "12%"],["IFA tablet", "60 mg " + LB.loc()]])}
` },

{ id: "populations", title: "Adults", html: `
<p>Deliberate overdose in pregnancy — same principles; mental health review ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["2-year-old, 12 kg, swallowed 8 IFA tablets", "40 mg/kg — admit, X-ray"],
["Asymptomatic 6 h later, < 20 mg/kg", "Discharge"],
["Shock and acidosis", "Desferrioxamine"]])}
` },

{ id: "complications", title: "Complications (Merck)", html: `
<p>Shock, liver failure, coagulopathy, strictures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Watch for vomiting/obstruction weeks later (Merck).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Iron ingestion", [F.s("mg/kg elemental"), F.a, F.b([["< 20", F.e("Observe")], ["20–60", F.e("Hospital ≥ 6 h")], ["> 60 / symptoms", F.e("X-ray, WBI, desferrioxamine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Charcoal", "Ineffective", "WBI"],
["Discharge in latent phase", "Death", "Labs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Non-toxic dose?", "≤ 20 mg/kg (Merck).")}
${qa("Intern/MO", "Ferrous sulfate elemental %?", "20% (Merck).")}
${qa("Specialist", "Desferrioxamine rate?", "Up to 15 mg/kg/h (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Iron poisoning. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/iron-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["IFA content", "<span class='warn'>Local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ironcalc"]], "qc")}
` }
]
});
