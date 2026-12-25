/* Rhabdomyolysis — NEW (batch N-100, 14 Dec 2026).
   Related: aki-adult, compartment-adult, heat-illness, potassium-adult, snakebite-adult, alcohol-adult, statusep-child, myositis-adult,
   periodic-paralysis, dic-adult, pyomyositis.
   Sources read: Bhutan STG 2024 — no rhabdomyolysis section (grep 0). Merck Manual Professional, Rhabdomyolysis (nephrology): pathophysiology
   (release of CK, myoglobin, potassium, phosphate; myoglobinuria > 250 mcg/mL), causes (trauma/crush, electric shock, seizures, compartment
   syndrome, drugs incl. statins/antipsychotics/alcohol/cocaine/amphetamines, infections, exertion and heat, electrolyte disorders,
   genetic myopathies), classic triad in < 10%, CK > 5 × ULN for diagnosis, dipstick blood without RBCs, AKI 15–55% (more likely with
   dehydration, sepsis, CK > 15,000), DIC, treatment supportive with IV fluids, fasciotomy for compartment syndrome, stop statins, treat
   electrolytes, dialysis for AKI, FFP for DIC; differential (myositis, NMS, serotonin syndrome, malignant hyperthermia, hypothyroidism).
   Marked: fluid rates and urine targets, bicarbonate/mannitol view, calcium handling (expert); Bhutan causes (local). No image used. */
registerPage({
id: "rhabdomyolysis",
title: "Rhabdomyolysis",
subtitle: "Breakdown of skeletal muscle that releases CK, myoglobin and potassium into the blood. Causes include crush injury, being found down after a fall or drinking, seizures, heat and exertion, snakebite, infections and drugs. The danger is acute kidney injury and high potassium; early generous IV fluids prevent most kidney damage.",
age: "Adults and children", specs: ["medicine", "emerg", "neph"],
keywords: ["rhabdomyolysis", "rhabdo", "creatine kinase", "CK", "CPK", "myoglobinuria", "myoglobin", "dark urine", "cola urine", "crush syndrome", "crush injury", "exertional rhabdomyolysis", "statin myopathy", "found down", "compartment syndrome"],
related: ["aki-adult", "compartment-adult", "heat-illness", "potassium-adult", "snakebite-adult", "alcohol-adult", "myositis-adult", "periodic-paralysis", "dic-adult", "pyomyositis"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnose with <b>CK &gt; 5 × upper normal</b> (often &gt; 1000 IU/L); urine dipstick positive for blood with no red cells on microscopy supports it (Merck).${r(1)} Treatment is <b>early IV fluids</b>, treatment of the cause, watching potassium, and checking for compartment syndrome (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Classic triad</h4><p>Myalgia, weakness, dark urine — in &lt; 10% (Merck).</p></div>
<div><h4>Diagnosis</h4><p>CK &gt; 5 × ULN.</p></div>
<div><h4>AKI</h4><p>15–55%; more if CK &gt; 15,000 (Merck).</p></div>
<div><h4>Killer</h4><p>Hyperkalaemia.</p></div>
<div><h4>Fluids</h4><p>Saline or Ringer's, early and generous.</p></div>
<div><h4>Look for</h4><p>Compartment syndrome → fasciotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No rhabdomyolysis section in the Bhutan STG 2024 ${r(2)}. Common causes in Bhutan are probably falls and road crashes, people found down after heavy drinking, seizures, landslide/earthquake crush injury, snakebite (Russell's viper in the south) and strenuous labour at altitude ${LB.loc()}. CK may not be available at all district hospitals: a dark urine dipstick-positive for blood with no RBCs and a rising creatinine are enough to start treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Cause group (Merck)", "Examples"], [
["Trauma / ischaemia", "Crush, prolonged immobilisation (found down), electric shock, compartment syndrome, vascular occlusion"],
["Exertion / temperature", "Extreme exercise, heat stroke, malignant hyperthermia, NMS, seizures, status epilepticus"],
["Drugs and toxins", "Statins (esp. with interacting drugs), antipsychotics, alcohol, cocaine, amphetamines, snake venom"],
["Infections", "Influenza, COVID-19, sepsis, leptospirosis " + LB.exp("leptospirosis")],
["Metabolic", "Low potassium or phosphate, hyperosmolar states, hypothyroidism, inherited myopathies (recurrent)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Muscle injury → kidney injury (Merck)", [F.e("Muscle cell damage"), F.a, F.b([["Release", F.e("CK, myoglobin, K⁺, phosphate, urate")], ["Fluid shift", F.e("Fluid into damaged muscle → hypovolaemia, compartment rise")]]), F.a, F.e("Myoglobin + low volume + acid urine → tubular toxicity and casts → AKI"), F.a, F.e("Hyperkalaemia, acidosis, low calcium, DIC")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Fluid amount", "IV fluids to prevent AKI (no fixed rate)", "Fixed high rates (e.g. 200–300 mL/h)", "Generous early fluids, titrated to urine output and overload " + LB.exp()],
["Bicarbonate / mannitol", "Not part of core treatment", "Still used", "Not routinely " + LB.exp()],
["Hypocalcaemia", "Correct electrolytes", "Calcium given for low levels", "Only if symptomatic or hyperkalaemic " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Muscle pain, tenderness, swelling, weakness; often absent — especially in the confused or intoxicated patient (Merck) ${r(1)}.</li>
<li>Red-brown "cola" urine; oliguria.</li>
<li>Features of the cause: pressure marks after a long lie, hyperthermia, seizures, snakebite fang marks, crush.</li>
<li>Tense limb with pain on passive stretch → compartment syndrome (see compartment-adult).</li>
<li>Arrhythmia from hyperkalaemia.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Haematuria (stones, glomerulonephritis)", "Red cells on microscopy"],
["Haemoglobinuria (haemolysis, G6PD)", "Pink plasma, anaemia, high LDH, normal CK"],
["Inflammatory myositis", "Gradual proximal weakness, rash (see myositis-adult)"],
["NMS, serotonin syndrome, malignant hyperthermia", "Drug history, rigidity, fever (Merck)"],
["Hypothyroid myopathy, periodic paralysis", "Slow onset; low K⁺ episodes (see periodic-paralysis)"],
["MI (raised CK)", "Troponin, ECG"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding"], [
["CK", "&gt; 5 × ULN; peaks 24–72 h " + LB.exp("timing")],
["Urine dipstick + microscopy", "Blood positive, few/no RBCs (Merck)"],
["Creatinine, urea, K⁺, phosphate, calcium, urate", "AKI, high K⁺/PO₄, low Ca"],
["Blood gas", "Metabolic acidosis"],
["ECG", "Hyperkalaemia changes"],
["Coagulation, platelets", "DIC (Merck)"],
["For the cause", "Glucose, temperature, toxicology, TSH, infection screen; recurrent → metabolic myopathy work-up"]])}
` },

{ id: "staging", title: "Rhabdomyolysis plan tool", html: `
<p>Enter CK and the basic results: the tool confirms the diagnosis and gives a fluid and monitoring plan. Fluid rates and urine targets are expert practice, not from Merck ${LB.exp()}.</p>
<div class="calc" data-calc="rhabdoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>ABC; treat hyperkalaemia first</b> (${dr("calcium_gluconate")}, ${dr("insulin_soluble")} + ${dr("dextrose")}, ${dr("salbutamol")}) — see potassium-adult.</li>
<li><b>IV fluids early</b> — 0.9% saline or Ringer's lactate; adults often 1–2 L bolus then about 200–300 mL/h, aiming for urine output 1–2 mL/kg/h (~200 mL/h) ${LB.exp("targets")}; children ~1.5× maintenance with urine output ≥ 2 mL/kg/h ${LB.exp()}. Crush injury: start before extrication if possible.</li>
<li>Reduce fluid rate in heart failure, the elderly and anuric patients; watch for overload.</li>
<li>Compartment syndrome → urgent fasciotomy (Merck) ${r(1)}.</li>
<li>Treat the cause: stop statins and other causative drugs; cool heat stroke; control seizures; antivenom for snakebite; antibiotics for infection (Merck).</li>
<li>Correct electrolytes; avoid calcium unless symptomatic/hyperkalaemic ${LB.exp()}.</li>
<li>${dr("sodium_bicarbonate")} and mannitol: not routine ${LB.exp()}.</li>
<li>AKI with oliguria, refractory hyperkalaemia, acidosis or overload → dialysis (Merck).</li>
<li>DIC → fresh frozen plasma as needed (Merck).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["0.9% saline / Ringer's lactate", "Volume and urine flow", "Titrate to urine output and overload"],
[dr("calcium_gluconate"), "Hyperkalaemia with ECG changes", "30 mL 10% IV over 10 min; repeat if the ECG has not improved " + r(3)],
[dr("insulin_soluble") + " + " + dr("dextrose"), "Shift potassium", "10 units (0.25 mL of 40 units/mL) with 25 g glucose " + r(3)],
[dr("salbutamol"), "Shift potassium", "10–20 mg nebulised"],
[dr("thiamine"), "Alcohol-related cases", "Before glucose"]])}
<p>Avoid nephrotoxins (NSAIDs such as ${dr("ibuprofen")}, aminoglycosides, contrast) during the acute phase.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Viral myositis (influenza) and exertion common; recurrent episodes → metabolic myopathy referral " + LB.exp()],
["Older adults found down", "Hypothermia, pressure sores, dehydration; careful fluids"],
["Alcohol use", "Long lie, low K⁺/PO₄, withdrawal seizures (see alcohol-adult)"],
["Snakebite (viper)", "Myotoxic envenomation; antivenom (see snakebite-adult)"],
["Disasters (landslide, earthquake)", "Mass crush injuries — fluids at the scene, dialysis planning " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man found down after drinking, CK 45,000, K⁺ 6.4, urine scanty", "Treat K⁺, fluids, catheter, check compartments, early dialysis referral"],
["Soldier/athlete after long march, CK 12,000, normal creatinine", "Oral/IV fluids, rest, repeat CK and creatinine; return to activity gradually"],
["Statin + clarithromycin, myalgia, CK 8,000", "Stop both; fluids; recheck"],
["Fluids running, now breathless and crackles", "Overload — stop fluids, furosemide trial, dialysis"],
["Third episode in a teenager after exercise", "Metabolic myopathy work-up — referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Acute kidney injury (15–55%)", "Merck"],
["Hyperkalaemia, arrhythmia, cardiac arrest", "Merck"],
["Compartment syndrome", "Merck"],
["DIC", "Merck"],
["Hypocalcaemia early, rebound hypercalcaemia in recovery", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>CK, creatinine and electrolytes every 6–12 h until CK falls and urine clears ${LB.exp()}.</li>
<li>Check kidney function after discharge in those with AKI (see aki-adult).</li>
<li>Recurrent or exertional cases without a clear cause: refer for metabolic myopathy tests.</li>
<li>Restart statins only with care and a lower-risk drug/dose.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected rhabdomyolysis", [F.s("CK, creatinine, K⁺, ECG, urine dipstick"), F.a, F.d("K⁺ ≥ 6 or ECG changes?"), F.a, F.b([["Yes", F.e("Treat hyperkalaemia now")], ["No", F.e("Proceed")]]), F.a, F.e("Early IV fluids → urine 1–2 mL/kg/h; check compartments"), F.a, F.d("Oliguric AKI / overload?"), F.a, F.e("Yes → dialysis referral")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for dark urine", "Triad in &lt; 10%", "Check CK in every long lie, crush, heat stroke"],
["Calling dipstick blood 'haematuria'", "Missed myoglobinuria", "Look at microscopy for RBCs"],
["Slow fluids in a young crush victim", "AKI", "Early generous fluids"],
["Missing compartment syndrome", "Limb loss", "Examine and re-examine limbs"],
["Continuing fluids in anuria", "Pulmonary oedema", "Dialysis instead"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What CK level is used for diagnosis?", "More than 5 times the upper limit of normal (Merck).")}
${qa("Student", "Why is the urine dipstick positive for blood?", "Myoglobin reacts with the haem test; microscopy shows no red cells (Merck).")}
${qa("Intern/MO", "Main treatment?", "Early IV fluids, treat the cause, correct potassium, fasciotomy if compartment syndrome (Merck).")}
${qa("Intern/MO", "Which CK level carries higher AKI risk?", "Above 15,000 IU/L, especially with dehydration or sepsis (Merck).")}
${qa("Specialist", "Name 3 drug classes causing rhabdomyolysis.", "Statins, antipsychotics, stimulants (cocaine/amphetamines); also alcohol (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Rhabdomyolysis. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/acute-kidney-injury/rhabdomyolysis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no rhabdomyolysis section).</li>
<li id="ref-3">UK Kidney Association. Clinical practice guideline: management of hyperkalaemia in adults, updated July 2026. <a href="https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf" target="_blank" rel="noopener">ukkidney.org (PDF)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["UKKA hyperkalaemia, July 2026", "<span class='pass'>Read directly</span>", "Calcium and insulin doses"],
["Merck rhabdomyolysis", "<span class='pass'>Read directly</span>", "Diagnosis, causes, treatment"],
["Fluid rates and targets, bicarbonate/mannitol, calcium handling, Bhutan causes", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "rhabdoplan"]], "qc")}` }
]
});
