/* Acute cholangitis — NEW (batch N-208, 22 Dec 2026). Related: gallstones-adult, pancreatitis-adult, sepsis-adult, biliary-tract-cancer, pancreatic-cancer, liverabscess-adult, jaundice-adult-approach, primary-sclerosing-cholangitis, abnormal-lfts, worms-child. Sources (search summaries): Kiriyama S, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (J Hepatobiliary Pancreat Sci 2018;25:17–30; PubMed 29032610; CORE; Amsterdam UMC; Scribd jhbp-512; TG13 Springer s00534-012-0537-3): TG13 criteria retained as TG18 standard; diagnosis requires systemic inflammation + cholestasis + imaging. MDCalc TG18 summary: grade I — initial treatment usually sufficient, drainage if no response within 24 h; grade II — early (within 48 h) endoscopic or percutaneous drainage; grade III — organ support, emergent drainage once haemodynamically stable; antibiotics, fluids, electrolytes, analgesia for all; blood and bile cultures for grades II–III; antibiotic choice by severity, setting, local susceptibility. JAMA Surgery 2025 article on drainage timing; PMC9367232 table (no universal definition of early vs urgent). Specific diagnostic thresholds, grade II/III criteria, causes, antibiotic regimens, cholecystectomy recalled, marked. Calculator: tg18calc. */
registerPage({
id: "acute-cholangitis",
title: "Acute cholangitis",
subtitle: "Acute cholangitis is bacterial infection of an obstructed biliary tree, a potentially fatal emergency. Causes are common bile duct stones (most often), benign or malignant strictures (cholangiocarcinoma, pancreatic cancer), blocked stents, post-ERCP infection, and parasites (Ascaris, liver flukes). Charcot's triad (fever with rigors, jaundice, RUQ pain) is specific but insensitive. Reynolds' pentad (adding shock and confusion) signals severe disease. Tokyo Guidelines 2018 (TG18) diagnosis needs: A, systemic inflammation (fever > 38 °C or rigors, or abnormal WBC/CRP); B, cholestasis (bilirubin ≥ 34 µmol/L or abnormal LFTs); C, imaging (biliary dilatation or a cause such as stone or stricture). Suspect with A plus B or C; definite needs A, B and C. Severity: grade III (severe) has organ dysfunction (cardiovascular, neurological, respiratory, renal, hepatic, haematological). Grade II (moderate) has any two of: WBC > 12 or < 4, fever ≥ 39 °C, age ≥ 75, bilirubin ≥ 85 µmol/L, albumin below 0.7 × the lower limit. Grade I is neither. All patients need blood cultures, IV fluids and antibiotics (e.g. piperacillin–tazobactam or ceftriaxone plus metronidazole, by local resistance). Biliary drainage, preferably by ERCP: emergent for grade III once stabilised, early (within 48 hours) for grade II, and for grade I if there is no response within 24 hours. Plan cholecystectomy after stone cholangitis.",
age: "Adults", specs: ["gi","surg","emerg"],
keywords: ["acute cholangitis","ascending cholangitis","Charcot triad","Reynolds pentad","Tokyo guidelines 2018","TG18 severity grading","biliary drainage ERCP","choledocholithiasis infection","obstructive jaundice fever","biliary sepsis","piperacillin tazobactam cholangitis","blocked biliary stent"],
related: ["gallstones-adult","pancreatitis-adult","sepsis-adult","biliary-tract-cancer","pancreatic-cancer","liverabscess-adult","jaundice-adult-approach","primary-sclerosing-cholangitis","abnormal-lfts","worms-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">TG18 diagnosis: systemic inflammation + cholestasis + imaging;${r(1)} grade III emergent drainage once stable, grade II within 48 h, grade I if no response in 24 h;${r(2)} antibiotics, fluids and cultures for all.${r(2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Fever, jaundice, pain.</p></div>
<div><h4>Diagnose</h4><p>TG18 A+B+C.</p></div>
<div><h4>Grade</h4><p>I–III.</p></div>
<div><h4>Treat</h4><p>Antibiotics, fluids.</p></div>
<div><h4>Drain</h4><p>ERCP.</p></div>
<div><h4>Later</h4><p>Cholecystectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ERCP is available at JDWNRH; elsewhere, resuscitate, start ceftriaxone + metronidazole and transfer early — percutaneous drainage may be the option if ERCP is not possible ${LB.loc()}. Biliary ascariasis occurs in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mortality fell from &gt; 50% to &lt; 10% with drainage and antibiotics ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obstruction raises biliary pressure → bacterial translocation into blood (cholangiovenous reflux) → sepsis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition of early vs urgent drainage.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever/rigors, jaundice, RUQ pain; elderly may present with confusion or shock only.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acute cholecystitis, liver abscess, pancreatitis, hepatitis, pneumonia, sepsis from other source.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, LFT, bilirubin, U&E, lactate, coagulation, blood cultures.</li><li>Ultrasound; CT/MRCP if unclear.</li></ul>
` },

{ id: "staging", title: "TG18 tool", html: `
<p>Enter findings: the tool applies TG18 diagnosis and grading.</p>
<div class="calc" data-calc="tg18calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sepsis bundle: cultures, IV fluids, antibiotics within 1 h if septic.${r(2)}</li><li>Antibiotics: piperacillin–tazobactam or ceftriaxone + metronidazole (local guide), 4–7 days after source control.</li><li>Drainage per grade (ERCP preferred; PTBD if not possible).${r(2)}</li><li>Correct coagulopathy (vitamin K).</li><li>Cholecystectomy same admission for gallstones if fit.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("piptazo")}; ${dr("ceftriaxone")}; ${dr("metronidazole")}; ${dr("meropenem")}; ${dr("vitamin_k")}; ${dr("paracetamol")}; ${dr("noradrenaline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: atypical, higher risk.</li><li>Biliary stent: blocked stent — replacement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shock, jaundice, confusion", "Grade III — resuscitate, emergent ERCP"],["Fever, bilirubin 90, age 80", "Grade II — ERCP within 48 h"],["Grade I not improving at 24 h", "Drainage"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Septic shock, liver abscess, pancreatitis (post-ERCP), death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cholecystectomy; stent changes; cancer work-up if stricture.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + jaundice", [F.s("TG18 criteria, cultures, antibiotics"), F.a, F.d("Grade?"), F.b([["III", F.e("Organ support, emergent drainage")], ["II / I", F.e("Drain &lt; 48 h / if no response 24 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics without drainage", "Ongoing sepsis", "Drain per grade"],["Waiting for Charcot triad", "Missed cases", "Use TG18"],["Missing elderly atypical cases", "Delay", "LFTs in septic elderly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Charcot triad?", "Fever, jaundice, RUQ pain.")}
${qa("Intern/MO", "Grade II drainage timing?", "Within 48 h.")}
${qa("Specialist", "TG18 definite diagnosis?", "Systemic inflammation + cholestasis + imaging.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kiriyama S, et al. Tokyo Guidelines 2018 acute cholangitis (PubMed 29032610) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29032610/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MDCalc. Tokyo Guidelines for acute cholangitis 2018 (via search summary). <a href="https://www.mdcalc.com/tokyo-guidelines-acute-cholangitis-2018" target="_blank" rel="noopener">MDCalc</a></li>
<li id="ref-3">Biliary drainage timing table (PMC9367232) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9367232/table/T3" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["TG18 diagnosis components, drainage timing by grade, cultures", "<span class='warn'>Search summary</span>", "TG18/MDCalc"],["Thresholds, grade criteria, antibiotics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tg18calc"]], "qc")}
` }
]
});
