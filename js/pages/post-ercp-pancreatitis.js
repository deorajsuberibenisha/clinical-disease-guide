/* Post-ERCP pancreatitis — NEW (batch N-457, 22 Dec 2026). Related: pancreatitis-adult, choledocholithiasis, pancreas-divisum, chronic-pancreatitis-adult, sepsis-adult, aki-adult, metabolic-acidosis, icu-sedation-analgesia, propofol-infusion-syndrome, rhabdomyolysis. Sources (search summaries): ESGE guideline on ERCP-related adverse events, Endoscopy 2020, 10.1055/a-1075-4080 (PubMed 31863440 — routine rectal diclofenac or indometacin 100 mg before ERCP without non-steroidal contraindications; prophylactic pancreatic stenting in selected high-risk patients including inadvertent guidewire insertion or pancreatic duct opacification and double-guidewire cannulation; advice against salvage pancreatic stenting after post-ERCP pancreatitis); ASGE 2023 summary (rectal indometacin 100 mg more than 30 minutes before or during the procedure, avoided in peptic ulcer or renal disease; lactated Ringer's 20 mL/kg bolus then 3 mL/kg per hour for 8 hours; wire-guided cannulation); Visc Med review (combination regimens promising in indirect analyses but unproven); editorial reporting no added benefit of stent plus rectal non-steroidal drug over the drug alone; PMC9659831 and PMC4998889 comparative analyses. ESGE hydration advice was not retrieved. The predictability of high-risk patients and the value of not doing the procedure, the procedural risk factors, the three-part diagnostic definition and the trap of asymptomatic hyperamylasaemia, the recurring practical errors, and treatment as for acute pancreatitis recalled, marked. Calculator: pepcalc. */
registerPage({
id: "post-ercp-pancreatitis",
title: "Post-ERCP pancreatitis",
subtitle: "ESGE and ASGE guidance and reviews (via search summary): the European Society of Gastrointestinal Endoscopy guideline on ERCP-related adverse events, published in Endoscopy in 2020, recommends routine rectal diclofenac or indometacin 100 mg before ERCP in patients without contraindications to non-steroidal anti-inflammatory drugs, recommends prophylactic pancreatic stenting in selected patients at high risk such as inadvertent guidewire insertion or opacification of the pancreatic duct and double-guidewire cannulation, and suggests against salvage pancreatic stenting in patients who have developed post-ERCP pancreatitis, while the retrieved material did not show its hydration recommendation; for comparison, a 2023 American Society for Gastrointestinal Endoscopy summary lists rectal indometacin 100 mg given more than 30 minutes before or during the procedure, avoiding it in peptic ulcer or renal disease, and gives hydration advice of lactated Ringer's solution as a bolus of 20 mL/kg followed by 3 mL/kg per hour for 8 hours, also listing wire-guided cannulation as a prevention strategy; evidence on combining approaches is mixed, with one review noting that combination regimens of non-steroidal drugs plus hydration or stenting appear promising in indirect analyses while definitive superiority over optimised non-steroidal prophylaxis remains unproven, and an editorial reporting that the combination of pancreatic stent and rectal non-steroidal drug was not more effective than the rectal drug alone. Recalled: the patients who develop this complication are predictable and the risk is driven more by who is on the table and what happened during the procedure than by the operator's skill — the highest-risk patient is a YOUNG WOMAN with suspected sphincter of Oddi dysfunction, a normal bilirubin and a non-dilated duct, exactly the patient in whom the ERCP is least likely to help, which is why the most effective prevention of all is not doing the procedure and using magnetic resonance cholangiopancreatography or endoscopic ultrasound instead; the procedural risks that matter are difficult cannulation with repeated attempts, pancreatic duct injection or guidewire passage, precut sphincterotomy and ampullectomy; the diagnosis requires new or worsened abdominal pain with amylase or lipase at least three times the upper limit of normal at 24 hours AND a need for hospitalisation or prolongation of stay, which matters because asymptomatic hyperamylasaemia after ERCP is common and must not be treated as pancreatitis; the practical errors seen repeatedly are giving the rectal non-steroidal drug AFTER the procedure when the patient is already in recovery rather than before or during it, forgetting it entirely in the emergency list, and using normal saline rather than lactated Ringer's solution; and the treatment once it occurs is that of acute pancreatitis generally, with aggressive fluid resuscitation, analgesia and early enteral feeding, while salvage pancreatic stenting is advised against.",
age: "Adults", specs: ["gi","surg"],
keywords: ["post-ercp pancreatitis","rectal indometacin before ercp","prophylactic pancreatic stent","lactated ringer hydration","sphincter of oddi dysfunction risk","asymptomatic hyperamylasaemia after ercp","difficult cannulation","do not do the ercp"],
related: ["pancreatitis-adult","choledocholithiasis","pancreas-divisum","chronic-pancreatitis-adult","sepsis-adult","aki-adult","metabolic-acidosis","icu-sedation-analgesia","propofol-infusion-syndrome","rhabdomyolysis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Give rectal diclofenac or indometacin 100 mg BEFORE or during every ERCP unless contraindicated — after the procedure is too late. The highest-risk patient is a young woman with suspected sphincter of Oddi dysfunction, a normal bilirubin and a non-dilated duct: the most effective prevention there is not doing the ERCP at all.${r(1,2)}</p>
<div class="glance">
<div><h4>Before</h4><p>Rectal NSAID.</p></div>
<div><h4>Fluid</h4><p>Ringer's lactate.</p></div>
<div><h4>Risk</h4><p>Young, thin duct.</p></div>
<div><h4>Best</h4><p>Avoid the ERCP.</p></div>
<div><h4>Define</h4><p>Pain plus enzymes.</p></div>
<div><h4>After</h4><p>No salvage stent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, put rectal ${dr("diclofenac")} 100 mg into the pre-procedure checklist so it is given BEFORE or during the ERCP, including on emergency lists, and use ${dr("ringer_lactate")} rather than saline. Before listing a young woman with pain, a normal bilirubin and a non-dilated duct, ask whether magnetic resonance cholangiopancreatography or endoscopic ultrasound would answer the question instead ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The commonest serious complication of ERCP, and largely preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mechanical, hydrostatic, chemical and thermal injury at the papilla causes ductal obstruction and premature intra-acinar enzyme activation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Combination prophylaxis is unproven and ESGE hydration advice was not retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>New or worsened abdominal pain after ERCP with amylase or lipase at least three times the upper limit of normal at 24 hours AND a need for hospitalisation or prolonged stay.</li><li>Asymptomatic hyperamylasaemia after ERCP is common and is NOT pancreatitis.</li><li>Severity ranges from mild to necrotising pancreatitis with organ failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Asymptomatic hyperamylasaemia", "No pain and no need for admission"],["Perforation", "Free air or retroperitoneal gas on imaging"],["Cholangitis", "Fever, rigors, rising bilirubin"],["Bleeding after sphincterotomy", "Melaena, falling haemoglobin"],["Biliary colic", "Pain without enzyme rise"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Amylase or lipase at 24 hours, interpreted together with symptoms and the need for admission.</li><li>Full blood count, urea, creatinine, calcium, liver function, C-reactive protein.</li><li>Computed tomography where severe or where perforation is suspected; ultrasound for gallstones.</li></ul>
` },

{ id: "staging", title: "Post-ERCP pancreatitis tool", html: `
<p>Enter patient and procedure details: the tool scores the risk and sets the prophylaxis.</p>
<div class="calc" data-calc="pepcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention first: rectal diclofenac or indometacin 100 mg before or during ERCP in everyone without contraindication; wire-guided cannulation.${r(1,2)}</li><li>Prophylactic pancreatic stenting in selected high-risk patients, including inadvertent pancreatic guidewire insertion or duct opacification and double-guidewire cannulation.</li><li>${dr("ringer_lactate")} 20 mL/kg bolus then 3 mL/kg per hour for 8 hours, as advised in the American guidance.</li><li>Once established, treat as acute pancreatitis with fluids, analgesia and early enteral feeding; salvage pancreatic stenting is advised against.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid ${dr("diclofenac")} in peptic ulcer or renal disease; use an alternative prophylactic strategy in those patients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young women with suspected sphincter of Oddi dysfunction: the highest-risk group and often the least likely to benefit.</li><li>Patients with renal disease or ulcer: consider stenting and hydration instead of a non-steroidal drug.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drug remembered in recovery", "Too late — build it into the pre-procedure checklist"],["Raised amylase, no pain", "Not pancreatitis; do not treat as such"],["Pancreatitis already established", "No salvage stent; treat as acute pancreatitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Necrotising pancreatitis, organ failure, prolonged stay, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor until pain and enzymes settle; audit prophylaxis compliance and cannulation technique.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient listed for ERCP", [F.s("Assess patient and procedural risk; give rectal non-steroidal drug before or during; use wire-guided cannulation and Ringer's lactate"), F.a, F.d("Pain with enzymes over three times normal at 24 hours needing admission?"), F.b([["Yes", F.e("Post-ERCP pancreatitis: treat as acute pancreatitis; no salvage stent")], ["No", F.e("Asymptomatic hyperamylasaemia: no treatment needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving the drug after the procedure", "Prophylaxis lost", "Before or during, on the checklist"],["Treating hyperamylasaemia", "Unnecessary admission", "Require pain and admission too"],["ERCP for an unlikely diagnosis", "Highest risk, least benefit", "Use magnetic resonance or endoscopic ultrasound first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which drug is given, and when?", "Rectal diclofenac or indometacin 100 mg before or during the procedure.")}
${qa("Intern/MO", "Which fluid is advised?", "Lactated Ringer's solution.")}
${qa("Specialist", "Is salvage pancreatic stenting advised?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ERCP-related adverse events: ESGE guideline (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31863440/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Post-ERCP pancreatitis: new insights (via search summary). <a href="https://karger.com/vis/article/42/3/113/946367/Post-ERCP-Pancreatitis-New-Insights-Evolving" target="_blank" rel="noopener">Visceral Medicine</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rectal non-steroidal prophylaxis and timing, stenting indications, advice against salvage stenting, hydration regimen, uncertainty about combinations", "<span class='warn'>Search summary</span>", "ESGE 2020/ASGE 2023"],["High-risk patient profile and the value of avoiding the procedure, procedural risk factors, three-part definition and hyperamylasaemia trap, recurring practical errors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pepcalc"]], "qc")}
` }
]
});
