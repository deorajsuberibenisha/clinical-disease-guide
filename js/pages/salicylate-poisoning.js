/* Salicylate (aspirin) poisoning — NEW (batch N-163, 22 Dec 2026). Related: poisoning-adult, poisoning-child, acidbase-adult, aki-adult, paracetamol-poisoning, tricyclic-overdose, potassium-adult. Sources (search summaries): Position paper on urine alkalinisation (AACT/EAPCCT 2004, PubMed 15083932): IV bicarbonate to urine pH ≥ 7.5; first-line for moderate salicylate poisoning not meeting dialysis criteria. RCH Melbourne salicylate guideline: bicarbonate infusion up to 1 mmol/kg/h, urine pH &gt; 7.5; hypokalaemia prevents alkalinisation — replace K; catheter; dialysis if &gt; 7.2 mmol/L (100 mg/dL), rising &gt; 4.4 despite alkalinisation, renal failure, pulmonary oedema; intubation apnoea may cause arrest — preload bicarbonate, senior help. Calgary CPT pearl (EXTRIP 6.5–7.2 mmol/L, CNS features, seizures, pulmonary oedema). PCH WA, CHOP. Toxic doses (&gt; 150 mg/kg moderate, &gt; 300 severe), repeat levels 2–4 hourly, charcoal recalled, marked. Calculator: salcalc. */
registerPage({
id: "salicylate-poisoning",
title: "Salicylate (aspirin) poisoning",
subtitle: "Aspirin and other salicylates in overdose cause vomiting, ringing in the ears, fast breathing, mixed respiratory alkalosis and metabolic acidosis, and in severe cases confusion, seizures, pulmonary oedema and death. Treat with fluids, glucose, potassium and urinary alkalinisation with IV sodium bicarbonate. Arrange haemodialysis for severe cases. Intubation is dangerous unless ventilation is matched.",
age: "Adults and children", specs: ["emerg","medicine","picu"],
keywords: ["salicylate poisoning","aspirin overdose","salicylism","tinnitus overdose","urinary alkalinisation","methyl salicylate","oil of wintergreen","salicylate level","haemodialysis poisoning"],
related: ["poisoning-adult","poisoning-child","acidbase-adult","aki-adult","paracetamol-poisoning","tricyclic-overdose","potassium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Urinary alkalinisation (urine pH ≥ 7.5) with IV bicarbonate and potassium;${r(1,2)} haemodialysis for level &gt; 7.2 mmol/L, CNS features, renal failure or pulmonary oedema;${r(2,3)} intubation can precipitate arrest.${r(2)}</p>
<div class="glance">
<div><h4>Early</h4><p>Vomiting, tinnitus.</p></div>
<div><h4>Gas</h4><p>Resp alk + met acid.</p></div>
<div><h4>Level</h4><p>Repeat 2–4 h.</p></div>
<div><h4>Bicarb</h4><p>Urine pH ≥ 7.5.</p></div>
<div><h4>K⁺</h4><p>Replace.</p></div>
<div><h4>Dialysis</h4><p>Severe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Salicylate levels are not widely available; use clinical features and blood gas, and discuss with JDWNRH ${LB.loc()}. Haemodialysis is available at JDWNRH and regional referral hospitals ${LB.loc()}. Topical methyl salicylate balms (pain rubs) are very toxic if swallowed by children.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ingestions &gt; 150 mg/kg are potentially toxic, &gt; 300 mg/kg severe, &gt; 500 mg/kg potentially fatal ${LB.exp()}. Chronic toxicity in elderly is often missed (confusion, tachypnoea).</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Direct respiratory centre stimulation (respiratory alkalosis), uncoupling of oxidative phosphorylation (metabolic acidosis, hyperthermia, hypoglycaemia in brain), non-cardiogenic pulmonary oedema; acidaemia drives salicylate into the brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dialysis thresholds: 6.5–7.2 mmol/L (EXTRIP) and lower with renal impairment;${r(2,3)} urine pH target 7.5 vs 7–8.${r(1,2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Nausea, vomiting, tinnitus, deafness, sweating, tachypnoea, dehydration.</li><li>Severe: confusion, agitation, seizures, hyperthermia, pulmonary oedema, coma.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>DKA, sepsis, toxic alcohols, metformin acidosis, iron poisoning, encephalitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Salicylate level at ≥ 4 h and repeat every 2–4 h until falling; paracetamol level.</li><li>Blood gas, U&amp;E, K, glucose, lactate, INR; urine pH hourly.</li></ul>
` },

{ id: "staging", title: "Salicylate tool", html: `
<p>Enter weight, dose, level and features: the tool estimates severity and treatment.</p>
<div class="calc" data-calc="salcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activated charcoal if within 1–2 h (consider later for enteric-coated/large ingestion) ${LB.exp()}.</li><li>IV fluids to correct dehydration; glucose if confused (CNS hypoglycaemia).</li><li>Sodium bicarbonate: bolus 1–2 mmol/kg then infusion, titrate to urine pH ≥ 7.5, keep blood pH ≤ 7.55; replace potassium.${r(1,2)}</li><li>Haemodialysis per criteria.${r(2,3)}</li><li>If intubation needed: senior help, bicarbonate preload, high minute ventilation.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("sodium_bicarbonate")}; ${dr("kcl")}; ${dr("dextrose")}; ${dr("activated_charcoal")}; ${dr("diazepam")} for seizures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: oil of wintergreen (methyl salicylate) — 1 teaspoon can be fatal.</li><li>Elderly chronic toxicity: lower dialysis threshold; mortality higher.</li><li>Pregnancy: fetus at risk; treat aggressively.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Level 5.5, urine pH 6.5, K 3.1", "Replace K, continue bicarbonate"],["Confused, level 4.0, chronic use, CKD", "Dialysis"],["Needs intubation", "Bicarbonate preload, hyperventilate, dialysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary/cerebral oedema, seizures, AKI, hypoglycaemia, coagulopathy, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Continue until level falling and symptoms resolved; psychiatric assessment if intentional.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Salicylate ingestion", [F.s("Level ≥ 4 h, gas, K, glucose"), F.a, F.d("Dialysis criteria?"), F.b([["Yes", F.e("Haemodialysis + bicarbonate meanwhile")], ["No", F.e("Fluids, K, bicarbonate to urine pH ≥ 7.5; repeat levels")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single level", "Delayed absorption missed", "Repeat 2–4 h"],["Alkalinising without K", "Fails", "Replace K"],["Routine intubation with normal settings", "Acidosis, arrest", "Match hyperventilation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic blood gas?", "Mixed respiratory alkalosis and metabolic acidosis.")}
${qa("Intern/MO", "Urine pH target?", "≥ 7.5.")}
${qa("Specialist", "Dialysis level?", "&gt; 7.2 mmol/L (lower with renal impairment/chronic).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Proudfoot AT, et al. Position paper on urine alkalinization. 2004 (PubMed 15083932) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15083932/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Royal Children's Hospital Melbourne. Salicylate poisoning (via search summary). <a href="https://www.rch.org.au/clinicalguide/guideline_index/salicylates_posioning" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-3">University of Calgary CPT pearl. Salicylate poisoning (via search summary). <a href="https://cumming.ucalgary.ca/sites/default/files/teams/127/CPT%20Pearl%20Salicylate%20Poisoning.pdf" target="_blank" rel="noopener">Calgary</a></li>
<li id="ref-4">Perth Children's Hospital. Poisoning — salicylates (via search summary). <a href="https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Poisoning-Salicylates" target="_blank" rel="noopener">PCH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Alkalinisation, dialysis, intubation", "<span class='warn'>Search summary</span>", "Position paper/RCH"],["Toxic doses, charcoal", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "salcalc"]], "qc")}
` }
]
});
