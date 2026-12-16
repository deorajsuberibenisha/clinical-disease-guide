/* Malignant hyperthermia — NEW (batch N-129, 16 Dec 2026). Related: perioperative-care, rhabdomyolysis, heat-illness, antipsychotic-overdose, potassium-adult. Sources read: Merck Manual Professional, Malignant hyperthermia (May 2025 — triggers suxamethonium + volatile agents; incidence 1 in 35,000–68,000; inherited, ryanodine receptor; jaw rigidity first, tachycardia, tachypnoea, rising end-tidal CO2, temperature ≥ 40 °C; complications hyperkalaemia, acidosis, DIC (usual cause of death, > 41 °C), rhabdomyolysis; no immediate confirmatory test; stop agents, dantrolene 2.5 mg/kg every 5 min, reconsider at 10 mg/kg; rapid cooling; amiodarone/beta-blocker, avoid verapamil/diltiazem; benzodiazepines; susceptibility testing). Marked: ventilation details, cooling target, ICU duration, Bhutan dantrolene stock (expert/local). No image used. */
registerPage({
id: "malignant-hyperthermia",
title: "Malignant hyperthermia",
subtitle: "A rare inherited reaction to volatile anaesthetic gases and suxamethonium: jaw stiffness, rising CO₂, racing heart and soaring temperature during or soon after anaesthesia. It kills through hyperkalaemia, acidosis and DIC unless the triggers are stopped and dantrolene and cooling are given at once.",
age: "All ages (surgical patients)", specs: ["surg","emerg"],
keywords: ["malignant hyperthermia","MH crisis","dantrolene","suxamethonium reaction","masseter spasm","hyperthermia anaesthesia","ryanodine"],
related: ["perioperative-care","rhabdomyolysis","heat-illness","antipsychotic-overdose","potassium-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Triggered by suxamethonium and volatile agents: <b>jaw rigidity, rising end-tidal CO₂, tachycardia, hyperthermia</b> (Merck).${r(1)} Stop triggers, give <b>dantrolene 2.5 mg/kg IV every 5 min</b>, cool rapidly; DIC is the usual cause of death (Merck).${r(1)}</p>
<div class="glance">
<div><h4>First sign</h4><p>Jaw rigidity.</p></div>
<div><h4>Early</h4><p>↑ EtCO₂.</p></div>
<div><h4>Stop</h4><p>Volatiles.</p></div>
<div><h4>Give</h4><p>Dantrolene.</p></div>
<div><h4>Cool</h4><p>Fast.</p></div>
<div><h4>Family</h4><p>Inherited.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Volatile anaesthesia and suxamethonium are used in all Bhutanese operating theatres; dantrolene is expensive and kept only at a few sites — know where your nearest supply is ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (Merck)", html: `
${tbl(["Feature", "Note"], [["Masseter rigidity", "Often first"],["↑ EtCO₂, tachypnoea", "Early"],["Tachycardia, arrhythmia", ""],["Temperature ≥ 40 °C", "Later"],["Cola urine", "Myoglobin"]])}
` },

{ id: "patho", title: "Mechanism (Merck)", html: `
<p>Mutation (usually ryanodine receptor) → uncontrolled calcium release in muscle → hypermetabolism, acidosis ${r(1)}.</p>
` },

{ id: "conflicts", title: "Diagnosis", html: `
<p>No immediate confirmatory test — diagnosis is clinical (Merck).</p>
` },

{ id: "presentation", title: "Timing (Merck)", html: `
<ul><li>10 minutes to several hours after induction; may occur in recovery.</li><li>Average 3 exposures before a reaction.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sepsis", "No rigidity"],["Thyroid storm", "Thyroid history"],["NMS", "Antipsychotics (see antipsychotic-overdose)"],["Light anaesthesia", "Responds to deepening"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations (Merck)", html: `
${tbl(["Test", "Purpose"], [["Blood gas, K, Ca", "Acidosis, hyperkalaemia"],["CK, myoglobin, creatinine", "Rhabdomyolysis"],["Clotting, fibrinogen, D-dimer", "DIC"],["ECG", "Arrhythmia"]])}
` },

{ id: "staging", title: "MH crisis tool", html: `
<p>Enter weight and observations: the tool confirms features and calculates dantrolene (Merck).</p>
<div class="calc" data-calc="mhcrisis"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Stop triggers; 100% oxygen, hyperventilate ${LB.exp()}.</li><li>Dantrolene 2.5 mg/kg IV repeated.</li><li>Cooling; treat hyperkalaemia (${dr("calcium_gluconate")}, ${dr("insulin_glucose")}).</li><li>Arrhythmia: ${dr("amiodarone_iv")}; avoid verapamil/diltiazem.</li><li>${dr("midazolam")} for agitation.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [["Dantrolene", "2.5 mg/kg (Merck)"],[dr("sodium_bicarbonate"), "Acidosis " + LB.exp()],["Verapamil, diltiazem", "Avoid (Merck)"]])}
` },

{ id: "populations", title: "Families", html: `
<p>Autosomal dominant — relatives need trigger-free anaesthesia until tested (Merck).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Jaw rigid after suxamethonium, EtCO₂ rising", "MH — stop volatiles, dantrolene"],
["Temperature 41.5 °C, oozing", "DIC — products"]])}
` },

{ id: "complications", title: "Complications (Merck)", html: `
<p>Hyperkalaemia, acidosis, DIC, rhabdomyolysis, AKI, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ICU ≥ 24 h; MedicAlert; family counselling ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected MH", [F.s("Stop triggers, call help"), F.a, F.e("Dantrolene 2.5 mg/kg"), F.a, F.e("Cool, treat K, ICU")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Waiting for fever", "Late", "Watch EtCO₂"],
["Verapamil for arrhythmia", "Cardiovascular collapse", "Amiodarone"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two trigger drug groups?", "Suxamethonium, volatile agents (Merck).")}
${qa("Intern/MO", "Dantrolene dose?", "2.5 mg/kg IV every 5 min (Merck).")}
${qa("Specialist", "Usual cause of death?", "DIC (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Malignant hyperthermia. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/heat-illness/malignant-hyperthermia" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Ventilation, cooling target", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "mhcrisis"]], "qc")}
` }
]
});
