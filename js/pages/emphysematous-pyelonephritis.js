/* Emphysematous pyelonephritis — NEW (batch N-400, 22 Dec 2026). Related: uti-adult, renal-perinephric-abscess, dka-adult, diabetic-kidney-disease, aki-adult, sepsis-adult, diabetes-older-adults, haematuria-adult, uti-preg, kidney-transplant-adult. Sources (search summaries): Huang JJ, Tseng CC. Arch Intern Med 2000 (PubMed 10737279 — classes 1–4, PCD success 66%, mortality 18.8%); Aboumarzouk meta-analysis (mortality ~18%, PCD/medical better than emergency nephrectomy); PMC12440937, PMC6943113, StatPearls NBK599505, Frontiers Med 2025, Tzu Chi Med J 2022 (conservative shift, nephrectomy 40–50% historical mortality). Diabetes proportion, organisms, symptoms, poor prognostic factors, obstruction relief, glucose control, imaging and follow-up recalled, marked. Calculator: epncalc. */
registerPage({
id: "emphysematous-pyelonephritis",
title: "Emphysematous pyelonephritis",
subtitle: "Huang and Tseng (Arch Intern Med 2000) and reviews (via search summary): CT classification — class 1 gas in collecting system only; class 2 gas in renal parenchyma without extrarenal extension; class 3A extension to perinephric space, 3B to pararenal space; class 4 bilateral disease or solitary kidney; original series — percutaneous catheter drainage plus antibiotics successful in 66%, overall mortality 18.8%; meta-analysis (Aboumarzouk) — overall mortality about 18%, lower with percutaneous drainage or medical management than emergency nephrectomy; older nephrectomy-based management 40–50% mortality; classes 1–2 managed with antibiotics ± drainage; nephrectomy only if these fail. Recalled: about 90–95% of patients have diabetes (often poorly controlled), also urinary obstruction; organisms E. coli and Klebsiella mainly; fever, loin pain, vomiting, confusion, shock, crepitus rarely; risk factors for poor outcome — thrombocytopenia, AKI, altered consciousness, shock (Huang–Tseng); relieve obstruction (stent/nephrostomy); tight glucose control; plain X-ray may show gas but CT is diagnostic; emphysematous cystitis separate, milder; follow-up CT to confirm resolution.",
age: "Adults, mostly with diabetes (women more often)", specs: ["uro","neph","emerg","medicine"],
keywords: ["emphysematous pyelonephritis","gas in kidney","gas forming kidney infection","epn","emphysematous kidney infection","diabetic pyelonephritis gas","huang tseng classification","renal gas ct"],
related: ["uti-adult","renal-perinephric-abscess","dka-adult","diabetic-kidney-disease","aki-adult","sepsis-adult","diabetes-older-adults","haematuria-adult","uti-preg","kidney-transplant-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A diabetic patient with kidney infection who is very unwell — fever, loin pain, vomiting, confusion, shock, low platelets or kidney failure — may have gas-forming infection of the kidney (emphysematous pyelonephritis); a CT shows the gas and its spread (Huang–Tseng class 1–4), and treatment is resuscitation, IV broad-spectrum antibiotics, tight glucose control, relief of any obstruction and percutaneous drainage, with nephrectomy kept for those who fail — mortality is still about one in five.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Diabetics.</p></div>
<div><h4>Clue</h4><p>Septic UTI.</p></div>
<div><h4>Test</h4><p>CT.</p></div>
<div><h4>Classes</h4><p>1–4.</p></div>
<div><h4>Treat</h4><p>Antibiotics, drain.</p></div>
<div><h4>Mortality</h4><p>~18%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, diabetes is increasingly common and often poorly controlled; septic pyelonephritis in a diabetic should prompt early referral for CT and urology at JDWNRH or regional referral hospitals; start IV ${dr("ceftriaxone")} (or ${dr("meropenem")} if shocked) and insulin before transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, life-threatening necrotising infection; most patients have diabetes or obstruction (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gas-forming organisms (E. coli, Klebsiella) ferment high tissue glucose in poorly perfused, infected kidney tissue, producing gas, necrosis and spread beyond the kidney.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Early nephrectomy vs conservative drainage: modern evidence favours antibiotics with percutaneous drainage first.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever, loin pain, vomiting, dysuria.</li><li>Confusion, shock, hyperglycaemia or DKA.</li><li>Poor prognosis: thrombocytopenia, AKI, impaired consciousness, shock.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acute pyelonephritis", "No gas on CT"],["Renal/perinephric abscess", "Collection without gas"],["Emphysematous cystitis", "Gas in bladder wall only"],["Obstructed infected kidney", "Hydronephrosis, stone"],["Reflux of gas (catheter/instrumentation)", "History, no parenchymal gas"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Non-contrast or contrast CT abdomen (diagnostic, classifies).</li><li>Blood and urine cultures, blood count (platelets), creatinine, glucose, ketones, lactate.</li><li>Ultrasound may suggest gas (dirty shadowing) but CT is needed.</li></ul>
` },

{ id: "staging", title: "EPN tool", html: `
<p>Enter class and findings: the tool suggests management.</p>
<div class="calc" data-calc="epncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitation, IV antibiotics (${dr("ceftriaxone")}, ${dr("piptazo")} or ${dr("meropenem")} by severity and local resistance), ${dr("insulin_soluble")} for glucose control.${r(1,2)}</li><li>Relieve obstruction: ureteric stent or nephrostomy.</li><li>Class 1–2: antibiotics ± percutaneous drainage.</li><li>Class 3–4: percutaneous drainage; nephrectomy if failure or with multiple risk factors.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Adjust antibiotic doses for kidney function; continue 2–4 weeks guided by cultures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Solitary kidney or bilateral disease (class 4): nephron-sparing approach essential.</li><li>Kidney transplant recipients: urgent transplant team.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic with pyelonephritis not improving at 48 h", "CT for gas/abscess"],["Class 3B with shock and low platelets", "Drainage; consider nephrectomy if no improvement"],["Bilateral EPN", "Bilateral drainage, ICU"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Septic shock, AKI, DKA, death, loss of kidney.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat CT; renal function; diabetes optimisation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Septic pyelonephritis in diabetic", [F.s("Cultures, antibiotics, insulin, CT"), F.a, F.d("Gas in kidney?"), F.b([["Yes", F.e("Classify; drain ± relieve obstruction")], ["No", F.e("Treat as complicated pyelonephritis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No CT in non-improving diabetic UTI", "Missed EPN", "Low CT threshold"],["Ignoring obstruction", "Ongoing sepsis", "Stent/nephrostomy"],["Poor glucose control", "Worse infection", "Insulin infusion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Diabetes mellitus.")}
${qa("Intern/MO", "Diagnostic test?", "CT abdomen.")}
${qa("Specialist", "First-line invasive treatment?", "Percutaneous drainage with antibiotics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Huang JJ, Tseng CC. Emphysematous pyelonephritis: classification, management, prognosis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/10737279/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls. Emphysematous pyelonephritis (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK599505" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, drainage, mortality", "<span class='warn'>Search summary</span>", "Huang–Tseng/meta-analysis"],["Organisms, risk factors, antibiotic choice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "epncalc"]], "qc")}
` }
]
});
