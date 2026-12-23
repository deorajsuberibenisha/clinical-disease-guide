/* Crush injury and crush syndrome — NEW (batch N-205, 22 Dec 2026). Related: rhabdomyolysis, aki-adult, potassium-adult, compartment-adult, trauma-adult, mass-casualty-triage, fracture-adult, tetanus-adult, electrical-injury, ckd-electrolytes. Sources (search summaries): Sever MS, Vanholder R, et al. Recommendations for management of crush victims in mass disasters (2012; ERA crush recommendations field version 2025): 1000 mL/h isotonic saline before extrication if possible; 3–6 L post-extrication until urine output/colour normalise. Faculty of Pre-Hospital Care crush consensus (RCSEd): aggressive fluids and hyperkalaemia concerns de-emphasised, individualise fluids. UK Defence Clinical Guidelines for Operations crush injury: liberal fluids advocated but limited evidence, should not delay extrication; treat confirmed hyperkalaemia by protocols; sodium bicarbonate no longer recommended. INSARAG Medical Working Group 2023 (entrapped patient with crush syndrome): fluid loading before release; uncontrolled release → rapid deterioration/death. Reviews: avoid Ringer's lactate in hyperkalaemia (PMC10837607; J Transl Med s12967-023-04416-9; PMC11452875 cardiovascular events); disaster nephrology (PubMed 24107850): dialysis. ACT Ambulance CMG 30. Mannitol controversy, compartment pressure, fasciotomy debate, CK thresholds, tetanus recalled, marked. Calculator: crushcalc. */
registerPage({
id: "crush-syndrome",
title: "Crush injury and crush syndrome",
subtitle: "Crush syndrome is the systemic result of prolonged compression of muscle (typically over 1 hour, a limb or more). Earthquakes, building collapse, landslides, road accidents and immobilisation after overdose or a fall in older people are typical causes. Release of the compression causes reperfusion with traumatic rhabdomyolysis: potassium, myoglobin, phosphate and acid enter the circulation. The results are sudden hyperkalaemic cardiac arrest at release (\"rescue death\"), hypovolaemic shock from fluid sequestration, acute kidney injury and compartment syndrome. In disaster settings, the ERA/ISN crush recommendations advise starting isotonic saline about 1 L/h before extrication if possible, then 3–6 L in the first hours titrated to urine output and colour, avoiding potassium-containing fluids. UK pre-hospital consensus (FPHC) and military guidance de-emphasise aggressive fluids and advise individualising them without delaying extrication. Monitor ECG and potassium, and treat hyperkalaemia promptly (calcium, insulin–glucose, salbutamol). Dialysis is often needed (disasters cause \"renal epidemics\"). Manage compartment syndrome by monitoring and fasciotomy for established cases. Tourniquets have a limited role. Also give tetanus prophylaxis.",
age: "All ages", specs: ["emerg","surg","neph","ortho"],
keywords: ["crush syndrome","crush injury","traumatic rhabdomyolysis","earthquake injury","entrapment","hyperkalaemia rhabdomyolysis","myoglobinuria","acute kidney injury disaster","pre-extrication fluids","compartment syndrome","disaster nephrology","landslide injury"],
related: ["rhabdomyolysis","aki-adult","potassium-adult","compartment-adult","trauma-adult","mass-casualty-triage","fracture-adult","tetanus-adult","electrical-injury","ckd-electrolytes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Isotonic saline ~1 L/h before extrication when possible, 3–6 L after, titrated;${r(1)} newer UK guidance: individualise fluids, don't delay extrication;${r(2,3)} avoid potassium-containing fluids; bicarbonate no longer routinely recommended.${r(3,4)}</p>
<div class="glance">
<div><h4>When</h4><p>Compressed &gt; 1 h.</p></div>
<div><h4>Before release</h4><p>IV saline.</p></div>
<div><h4>Danger</h4><p>Hyperkalaemia.</p></div>
<div><h4>Kidney</h4><p>AKI, dialysis.</p></div>
<div><h4>Limb</h4><p>Compartment.</p></div>
<div><h4>Avoid</h4><p>Ringer's lactate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan is earthquake-prone and landslides on highways are common; disaster plans should stock saline, calcium gluconate and ECG monitors at district hospitals ${LB.loc()}. Haemodialysis is limited to JDWNRH and a few centres — plan early transfer of crush victims with oliguria ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Crush syndrome is the second commonest cause of earthquake death after direct trauma ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure → muscle ischaemia and cell membrane damage; reperfusion releases K⁺, myoglobin, urate, phosphate; myoglobin causes tubular obstruction and oxidative injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Aggressive vs individualised fluids; bicarbonate and mannitol.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Numb, pale, swollen limb (pulses may be present); dark urine; shock; arrhythmia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Spinal cord injury (flaccid limb), haemorrhagic shock, vascular injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, potassium, CK, U&E, calcium, phosphate, blood gas, urine dipstick (blood without RBCs).</li><li>Compartment pressure if available.</li></ul>
` },

{ id: "staging", title: "Crush tool", html: `
<p>Enter values: the tool assesses risk and actions.</p>
<div class="calc" data-calc="crushcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Before release: IV/IO access, isotonic saline (~1 L/h) if possible.${r(1)}</li><li>Cardiac monitoring at release; calcium for hyperkalaemic ECG changes.</li><li>After rescue: saline titrated to urine output (~200–300 mL/h), avoid fluid overload in anuria.${r(1)}</li><li>Hyperkalaemia: calcium gluconate, insulin–glucose, salbutamol; dialysis.${r(3)}</li><li>Compartment syndrome: fasciotomy only for established cases; wound care, antibiotics, tetanus.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("calcium_gluconate")}; ${dr("insulin_glucose")}; ${dr("salbutamol")}; ${dr("sodium_bicarbonate")} (selected only); ${dr("tetanus_ig")}; ${dr("morphine")}; ${dr("ketamine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based fluids (10–15 mL/kg/h).</li><li>Older people found after long lie: same physiology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Trapped 6 h, about to be released", "IV saline, ECG monitor, calcium ready"],["Anuric with fluid overload", "Stop fluids, dialysis"],["Tense limb, pain, paraesthesia", "Compartment measurement; fasciotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiac arrest, AKI, ARDS, DIC, sepsis, amputation, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal recovery monitoring; rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Entrapped casualty", [F.s("Access, analgesia, IV saline before release"), F.a, F.d("Released — K⁺ / ECG?"), F.b([["Hyperkalaemia", F.e("Calcium, insulin–glucose, dialysis")], ["Stable", F.e("Fluids to urine output, watch compartments")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Release without monitoring", "Rescue death", "Fluids + ECG first"],["Ringer's lactate", "Adds K⁺", "Normal saline"],["Over-hydrating anuric patient", "Pulmonary oedema", "Dialysis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cause of sudden death at release?", "Hyperkalaemia.")}
${qa("Intern/MO", "Fluid before extrication?", "Isotonic saline ~1 L/h.")}
${qa("Specialist", "Why do disasters cause renal epidemics?", "Rhabdomyolysis-induced AKI in many victims.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ERA. Crush recommendations field version (via search summary). <a href="https://www.era-online.org/wp-content/uploads/2025/09/CRUSH-RECOMMENDATIONS-FIELD-VERSION.pdf" target="_blank" rel="noopener">ERA</a></li>
<li id="ref-2">Faculty of Pre-Hospital Care. Crush consensus (via search summary). <a href="https://fphc.rcsed.ac.uk/media/3930/crush-consensus-fphc_fw.pdf" target="_blank" rel="noopener">FPHC</a></li>
<li id="ref-3">UK Defence. Clinical guidelines for operations: crush injury (via search summary). <a href="https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/urgent-and-emergency-care-guidelines/crush-injury/" target="_blank" rel="noopener">MOD</a></li>
<li id="ref-4">Earthquake crush syndrome review (PMC10837607) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10837607/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-5">INSARAG. Medical management of entrapped patient with crush syndrome (2023) (via search summary). <a href="https://www.insarag.org/wp-content/uploads/2023/03/Attachment-C-MWG-The-Medical-Management-of-the-Entrapped-Patient-with-Crush-Syndrome-final-draft-March-2023.pdf" target="_blank" rel="noopener">INSARAG</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pre-extrication fluids, UK de-emphasis, bicarbonate, RL avoidance", "<span class='warn'>Search summary</span>", "ERA/FPHC/MOD"],["Urine targets, fasciotomy, mannitol", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "crushcalc"]], "qc")}
` }
]
});
