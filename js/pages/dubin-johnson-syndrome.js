/* Dubin–Johnson and Rotor syndromes — NEW (batch N-405, 22 Dec 2026). Related: jaundice-adult-approach, gilbert-syndrome, crigler-najjar-syndrome, cholestasis-pregnancy, abnormal-lfts, neonatal-cholestasis, contraception-adult, genetic-counselling, dili-adult, neojaundice-child. Sources (search summaries): StatPearls Dubin–Johnson syndrome (NBK536994); GeneReviews Rotor syndrome (NBK114805 — SLCO1B1/1B3, drug uptake implications); PMC9486497, PMC9459587, PMC9781201 (liver pigment vs normal, coproporphyrin patterns, BSP clearance); PubMed 31544333 (ABCC2 genetics); MedlinePlus; Cleveland Clinic. Benign course, bilirubin range, pregnancy/OCP worsening, imaging findings and reassurance recalled, marked. Calculator: djscalc. */
registerPage({
id: "dubin-johnson-syndrome",
title: "Dubin–Johnson and Rotor syndromes",
subtitle: "StatPearls NBK536994, GeneReviews Rotor (NBK114805) and reviews (via search summary): Dubin–Johnson — ABCC2 (MRP2) variants; Rotor — SLCO1B1 and SLCO1B3; both autosomal recessive with similar conjugated jaundice; Dubin–Johnson liver dark/black pigmented, Rotor histologically normal; urinary coproporphyrin — Dubin–Johnson total normal but ratio inverted (isomer I 3–4 times isomer III, over 80%), Rotor total raised 2–5-fold with about 65% isomer I; bromsulphthalein — secondary rise at 90 min in Dubin–Johnson, slow clearance in Rotor; no adverse drug effects documented in Rotor but absent OATP1B1/1B3 may affect uptake and toxicity of many drugs (e.g. statins, methotrexate). Recalled: benign, no treatment needed; mild fluctuating conjugated hyperbilirubinaemia (usually 34–85 µmol/L) with normal liver enzymes and ALP; jaundice may worsen with illness, pregnancy or oral contraceptives (Dubin–Johnson); gallbladder may not opacify on oral cholecystography; HIDA — delayed/absent gallbladder in DJ; main importance is avoiding unnecessary investigations (biopsy, ERCP) and reassurance.",
age: "Adolescents and young adults (may present any age, including neonates)", specs: ["gi","medicine"],
keywords: ["dubin johnson syndrome","rotor syndrome","conjugated hyperbilirubinaemia benign","black liver","abcc2","mrp2","urinary coproporphyrin","isolated conjugated bilirubin normal liver enzymes","inherited conjugated jaundice"],
related: ["jaundice-adult-approach","gilbert-syndrome","crigler-najjar-syndrome","cholestasis-pregnancy","abnormal-lfts","neonatal-cholestasis","contraception-adult","genetic-counselling","dili-adult","neojaundice-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mild, fluctuating jaundice with raised conjugated (direct) bilirubin but completely normal liver enzymes, ALP and imaging in a well young person suggests an inherited excretion defect — Dubin–Johnson (ABCC2; black liver, inverted urinary coproporphyrin ratio) or Rotor syndrome (SLCO1B1/1B3; normal liver, high total coproporphyrin); both are harmless and need only explanation and avoidance of needless tests, though Dubin–Johnson jaundice may rise in pregnancy or with oral contraceptives.${r(1,2)}</p>
<div class="glance">
<div><h4>Bilirubin</h4><p>Conjugated.</p></div>
<div><h4>Enzymes</h4><p>Normal.</p></div>
<div><h4>DJ</h4><p>Black liver.</p></div>
<div><h4>Rotor</h4><p>Normal liver.</p></div>
<div><h4>Urine</h4><p>Coproporphyrin.</p></div>
<div><h4>Treat</h4><p>Reassure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a well young adult with mild direct hyperbilirubinaemia and normal enzymes and ultrasound should be reassured after hepatitis B/C screening; repeated invasive tests are not needed; specialised urine porphyrin tests may need sending abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Dubin–Johnson is more frequent in some populations (e.g. Iranian Jews); both rare (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dubin–Johnson: defective canalicular export of conjugated bilirubin (MRP2). Rotor: defective hepatic reuptake of conjugated bilirubin from blood (OATP1B1/1B3).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drug-interaction significance in Rotor is theoretical.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Intermittent mild jaundice; usually asymptomatic.</li><li>Occasional vague abdominal discomfort, fatigue.</li><li>Worse with illness, pregnancy, oestrogens (DJ).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Biliary obstruction", "Raised ALP/GGT, dilated ducts"],["Hepatitis", "Raised transaminases"],["Drug-induced cholestasis", "Drug history, enzymes"],["Intrahepatic cholestasis of pregnancy", "Itch, bile acids"],["Gilbert syndrome", "Unconjugated bilirubin"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fractionated bilirubin, liver enzymes, ALP, GGT, ultrasound.</li><li>Urinary coproporphyrin total and isomer I fraction; genetic testing.</li><li>Biopsy rarely needed (black pigment in DJ).</li></ul>
` },

{ id: "staging", title: "Conjugated jaundice tool", html: `
<p>Enter values: the tool suggests whether an inherited syndrome is likely.</p>
<div class="calc" data-calc="djscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance and explanation; no treatment required.${r(1,2)}</li><li>Document diagnosis to avoid repeated work-ups.</li><li>Dubin–Johnson: monitor during pregnancy; non-oestrogen contraception if jaundice worsens.</li><li>Rotor: review drugs dependent on OATP1B transport.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Consider dose/toxicity of statins and methotrexate in Rotor syndrome.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: jaundice may increase; exclude cholestasis of pregnancy.</li><li>Neonates: rare presentation with cholestasis — exclude biliary atresia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated ultrasounds for direct bilirubin 50", "Consider DJ/Rotor; urine coproporphyrins"],["Jaundice rises on combined pill", "Switch to progestogen-only/non-hormonal"],["Laparoscopy finds black liver", "Dubin–Johnson — benign"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>None significant; anxiety from over-investigation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not routinely required.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Isolated conjugated hyperbilirubinaemia", [F.s("Enzymes, ALP, GGT, ultrasound normal?"), F.a, F.d("All normal?"), F.b([["Yes", F.e("Urine coproporphyrins → DJ/Rotor, reassure")], ["No", F.e("Cholestasis/hepatitis work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ERCP/biopsy for benign syndrome", "Procedure risk", "Think inherited cause"],["Not fractionating bilirubin", "Wrong pathway", "Split bilirubin"],["Ignoring pregnancy changes", "Confusion with ICP", "Check bile acids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene in Dubin–Johnson?", "ABCC2 (MRP2).")}
${qa("Intern/MO", "Liver appearance in DJ vs Rotor?", "Black in DJ, normal in Rotor.")}
${qa("Specialist", "Urine coproporphyrin in DJ?", "Normal total with > 80% isomer I.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Dubin–Johnson syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK536994/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">GeneReviews. Rotor syndrome (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK114805" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes, liver appearance, coproporphyrins", "<span class='warn'>Search summary</span>", "StatPearls/GeneReviews"],["Benign course, pregnancy/OCP effect", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "djscalc"]], "qc")}
` }
]
});
