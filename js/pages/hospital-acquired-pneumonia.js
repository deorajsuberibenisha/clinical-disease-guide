/* Hospital-acquired and ventilator-associated pneumonia (HAP/VAP) — NEW (batch N-141, 22 Dec 2026). Related: pneumonia-adult, sepsis-adult, amr-stewardship, ards-adult, oxygen-therapy, perioperative-care, clostridioides-difficile. Sources (search summaries): Kalil AC et al. Management of adults with hospital-acquired and ventilator-associated pneumonia: 2016 clinical practice guidelines by IDSA/ATS. Clin Infect Dis 2016 (PMC5439659): 7 days; empirical cover S. aureus, P. aeruginosa, Gram-negatives; MRSA cover if IV antibiotics in 90 days, unit MRSA &gt; 20% or unknown, prior MRSA, septic shock/ventilation; vancomycin or linezolid; double antipseudomonal for high mortality risk; hospital-specific antibiograms. Marked: Bhutan resistance pattern, doses. Calculator: haprx. */
registerPage({
id: "hospital-acquired-pneumonia",
title: "Hospital-acquired and ventilator-associated pneumonia (HAP/VAP)",
subtitle: "Pneumonia starting 48 hours or more after admission (or after intubation for VAP). Cover Staphylococcus aureus, Pseudomonas and other Gram-negatives using the local antibiogram; add MRSA cover only with risk factors; treat for 7 days.",
age: "Adults", specs: ["id","medicine","resp"],
keywords: ["hospital-acquired pneumonia","HAP","ventilator-associated pneumonia","VAP","nosocomial pneumonia","MRSA pneumonia","pseudomonas pneumonia"],
related:["pneumonia-adult","sepsis-adult","amr-stewardship","ards-adult","oxygen-therapy","perioperative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HAP: ≥ 48 h after admission; VAP: ≥ 48 h after intubation. Empirical cover for S. aureus, Pseudomonas and Gram-negatives guided by <b>local antibiogram</b>; <b>7 days</b> treatment.${r(1)}</p>
<div class="glance">
<div><h4>≥ 48 h</h4><p>Definition.</p></div>
<div><h4>Cultures</h4><p>Before antibiotics.</p></div>
<div><h4>Antibiogram</h4><p>Local.</p></div>
<div><h4>MRSA</h4><p>If risk.</p></div>
<div><h4>7 days</h4><p>Duration.</p></div>
<div><h4>De-escalate</h4><p>By culture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carbapenem-resistant Klebsiella and Acinetobacter are reported from Bhutanese ICUs; use the JDWNRH antibiogram and the hospital AMR programme advice ${LB.loc()}. Piperacillin-tazobactam and meropenem are reserve drugs requiring justification ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Organisms", html: `
${tbl(["Organism", "Note"], [["S. aureus (incl. MRSA)", "Common"],["Pseudomonas aeruginosa", "Ventilated, structural lung disease"],["Klebsiella, E. coli, Enterobacter", "ESBL common in South Asia"],["Acinetobacter baumannii", "ICU, carbapenem resistance"],["Anaerobes", "Aspiration"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Micro-aspiration of colonised oropharyngeal secretions, bypassed defences (endotracheal tube), sedation and supine position.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IDSA/ATS: 7 days for most;${r(1)} some guidelines allow longer for non-fermenters with slow response ${LB.exp()}. MRSA prevalence thresholds (&gt; 20%) depend on local data.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>New fever, purulent secretions, rising oxygen need, new infiltrate after 48 h in hospital.</li><li>VAP: worsening oxygenation, increased secretions on ventilator.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Infiltrate, no fever", "Atelectasis, pulmonary oedema"],["Sudden hypoxia after surgery", "PE"],["Bilateral infiltrates, low P/F", "ARDS"],["Diarrhoea after antibiotics", "C. difficile"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood cultures, sputum/endotracheal aspirate culture before antibiotics.</li><li>Chest X-ray; FBC, CRP, procalcitonin (adjunct), gases.</li><li>MRSA nasal swab where available (negative helps stop MRSA cover) ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Empirical regimen tool", html: `
<p>Enter risk factors: the tool suggests empirical cover (IDSA/ATS 2016; agents adapt to local antibiogram).</p>
<div class="calc" data-calc="haprx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Start empirical antibiotics promptly; de-escalate on cultures at 48–72 h.</li><li>7 days for most.${r(1)}</li><li>Prevention: head-up 30–45°, oral care, daily sedation hold, early mobilisation ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No MRSA/low mortality risk: ${dr("piptazo")} or cefepime or ${dr("meropenem")} per antibiogram.${r(1)} MRSA risk: add ${dr("vancomycin")} or ${dr("linezolid")}.${r(1)} High mortality risk: two antipseudomonal agents (e.g. beta-lactam + ${dr("gentamicin")} or ciprofloxacin) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Renal impairment: dose adjust vancomycin, aminoglycosides, beta-lactams.</li><li>Post-stroke/dysphagia: aspiration — swallow assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 5 post-op, fever, new right lower infiltrate, stable", "Single antipseudomonal beta-lactam; cultures"],["Ventilated day 6, septic shock, IV antibiotics last month", "Double antipseudomonal + MRSA cover"],["Cultures grow ESBL Klebsiella", "Carbapenem; stop others"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Empyema, lung abscess, sepsis, resistant organisms, C. difficile.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily review of need; stop at 7 days if improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected HAP/VAP", [F.s("Cultures + CXR"), F.a, F.e("Empirical cover by risk + antibiogram"), F.a, F.e("Review at 48–72 h: de-escalate"), F.a, F.e("Stop at 7 days if improving")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics without cultures", "Can't de-escalate", "Culture first"],["14-day courses routinely", "Resistance, C. diff", "7 days"],["Ignoring local antibiogram", "Inadequate cover", "Use local data"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of HAP?", "Pneumonia ≥ 48 h after admission, not incubating at admission.")}
${qa("Intern/MO", "Standard duration?", "7 days.")}
${qa("Specialist", "MRSA cover indications?", "IV antibiotics in 90 days, unit MRSA &gt; 20%/unknown, prior MRSA, septic shock/ventilation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kalil AC et al. Management of adults with hospital-acquired and ventilator-associated pneumonia: 2016 IDSA/ATS guidelines. Clin Infect Dis 2016 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5439659" target="_blank" rel="noopener">PMC5439659</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IDSA/ATS 2016", "<span class='warn'>Search summary</span>", "Cover, duration"],["Bhutan resistance", "<span class='warn'>Local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "haprx"]], "qc")}
` }
]
});
