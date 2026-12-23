/* Point-of-care ultrasound (POCUS): core emergency scans — NEW (batch N-169, 22 Dec 2026). Related: shock-adult, trauma-adult, trauma-child, pneumothorax-adult, pleural-effusion-adult, pericarditis-adult, hf-adult, ectopic-preg, vte-adult, ascites-approach, aki-adult. Sources (search summaries): ACEP Sonoguide — resource-limited settings (2025): standard applications (eFAST, cardiac, lung) useful in any acute setting; advanced applications need additional training per local resources. Review (PMC9979925/PMC9979946): high-value applications — eFAST in selected trauma, focused cardiac/lung in shock/respiratory distress, obstetric emergencies, guided procedures; competency-based, limited high-value exams; technology alone not enough. Internal medicine curriculum: lung US more accurate than CXR for consolidation, effusion, pneumothorax. Uganda/Haiti training programmes. 2026 systematic review: no consensus on evaluating training quality. Specific signs (lung point, B-lines ≥ 3, IVC collapse, DVT 2-point compression, RUSH components) recalled, marked. Calculator: pocuscheck. */
registerPage({
id: "pocus-basics",
title: "Point-of-care ultrasound (POCUS): core emergency scans",
subtitle: "Bedside ultrasound by the treating clinician answers focused yes/no questions. Is there free fluid in trauma (eFAST)? Is there a pneumothorax, pericardial effusion, poor heart function, B-lines, a full or empty IVC, a distended bladder, or early pregnancy in the uterus? Used within training limits, it speeds up diagnosis in shock and breathlessness and makes procedures safer. A negative scan does not exclude disease.",
age: "All ages", specs: ["emerg","medicine","surg","obg"],
keywords: ["POCUS","point of care ultrasound","bedside ultrasound","eFAST","FAST scan","lung ultrasound","B-lines","lung sliding","focused echo","IVC ultrasound","RUSH protocol","ultrasound guided procedure","bladder scan"],
related: ["shock-adult","trauma-adult","trauma-child","pneumothorax-adult","pleural-effusion-adult","pericarditis-adult","hf-adult","ectopic-preg","vte-adult","ascites-approach","aki-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">eFAST, focused cardiac and lung ultrasound are core applications;${r(1,2)} lung ultrasound beats CXR for effusion, consolidation and pneumothorax;${r(2)} use a limited set of exams with assessed competence.${r(2)}</p>
<div class="glance">
<div><h4>Trauma</h4><p>eFAST.</p></div>
<div><h4>Shock</h4><p>Heart, IVC, lungs, abdomen.</p></div>
<div><h4>Dyspnoea</h4><p>B-lines, sliding, effusion.</p></div>
<div><h4>Pregnancy</h4><p>Intrauterine?</p></div>
<div><h4>Procedures</h4><p>Lines, taps, blocks.</p></div>
<div><h4>Rule</h4><p>Negative ≠ excluded.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Portable ultrasound machines are available in most district hospitals; trained medical officers use FAST, obstetric and lung scans, especially where CT is far away ${LB.loc()}. Record images/findings and refer for formal imaging when unsure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>POCUS is a focused extension of examination, not a full radiology study; findings must be interpreted with the clinical picture ${LB.exp()}.</p>
` },

{ id: "patho", title: "Core scans", html: `
${tbl(["Scan", "Question", "Positive finding"], [["eFAST", "Free fluid / pneumothorax?", "Anechoic fluid in Morison's pouch, splenorenal, pelvis, pericardium; absent lung sliding"],["Focused cardiac", "Effusion? LV function? RV dilated?", "Pericardial fluid ± tamponade; poor contraction; RV &gt; LV"],["Lung", "Pneumothorax? Oedema? Effusion? Consolidation?", "No sliding/lung point; ≥ 3 B-lines per zone bilaterally; anechoic effusion; hepatisation"],["IVC", "Volume status (limited)", "Small collapsing vs plethoric"],["Early pregnancy", "Intrauterine pregnancy?", "Gestational sac with yolk sac in uterus"],["DVT", "Compressible veins?", "Non-compressible femoral/popliteal vein"],["Bladder/kidneys", "Retention? Hydronephrosis?", "Large bladder; dilated collecting system"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which applications are "core" and how competence is certified vary between societies and countries.${r(1,3)}</p>
` },

{ id: "presentation", title: "Shock protocol (RUSH idea)", html: `
<p>"Pump" (heart, effusion, RV), "tank" (IVC, free fluid, lungs, pleura), "pipes" (aorta, DVT) — a structured search for the type of shock ${LB.exp()}.</p>
` },

{ id: "ddx", title: "Pitfalls", html: `
<p>Small fluid volumes missed early; obesity, surgical emphysema, bowel gas; IVC unreliable in ventilated patients; bullae mimic pneumothorax.</p>
` },

{ id: "invest", title: "Indications by presentation", html: `
<ul><li>Undifferentiated shock, cardiac arrest (pauses only), trauma, breathlessness, abdominal pain in pregnancy, reduced urine output, painful swollen leg.</li></ul>
` },

{ id: "staging", title: "POCUS findings interpreter", html: `
<p>Tick findings: the tool suggests the likely problem and next step.</p>
<div class="calc" data-calc="pocuscheck"></div>
` },

{ id: "manage", title: "Training and governance", html: `
<ul><li>Competency-based training with logbook and supervised scans.${r(2)}</li><li>Use only applications you are trained in; document findings and image storage.</li><li>Longitudinal local training is more sustainable than short visits.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Procedures", html: `
<p>Guided central and peripheral lines, pleural and ascitic taps, nerve blocks, abscess localisation — reduce complications ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: lung US for pneumonia; avoid CT radiation.</li><li>Pregnancy: no ionising radiation; ectopic assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypotensive trauma, positive FAST", "Haemorrhage — surgery/transfer, not CT"],["Breathless, bilateral B-lines, poor LV", "Pulmonary oedema"],["Hypotension, dilated RV, DVT", "Massive PE — consider thrombolysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>False reassurance from negative scan; delay for scanning in arrest; infection from poor probe cleaning.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat scans for evolving fluid; formal imaging when uncertain.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Shock or trauma", [F.s("Focused question"), F.a, F.d("Positive finding (fluid, tamponade, PTX, RV strain)?"), F.b([["Yes", F.e("Act — drain, transfuse, decompress, thrombolyse")], ["No", F.e("Continue assessment; negative does not exclude")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Scanning beyond competence", "Wrong decisions", "Stay within training"],["Negative FAST = no injury", "Missed bowel/retroperitoneal injury", "CT/repeat"],["Long pauses in CPR to scan", "Worse outcome", "Scan during pulse checks only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does eFAST look for?", "Free fluid and pneumothorax.")}
${qa("Intern/MO", "Ultrasound sign of pneumothorax?", "Absent lung sliding (lung point confirms).")}
${qa("Specialist", "Dilated RV with hypotension suggests?", "Massive PE (or RV infarction).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACEP Sonoguide. Ultrasound in resource-limited settings (2025) (via search summary). <a href="https://www.acep.org/sonoguide/advanced/resource-limited-settings" target="_blank" rel="noopener">ACEP</a></li>
<li id="ref-2">POCUS implementation in low-resource settings (PMC9979925) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9979925" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">POCUS training programme (PMC6742845) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6742845" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core applications, training", "<span class='warn'>Search summary</span>", "ACEP/PMC"],["Specific signs, RUSH", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pocuscheck"]], "qc")}
` }
]
});
