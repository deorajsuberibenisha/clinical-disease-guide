/* Acute kidney injury after snakebite — NEW (batch N-373, 22 Dec 2026). Related: snakebite-adult, aki-adult, aki-child, dialysis-adult, dic-adult, rhabdomyolysis, ttp-hus, potassium-adult, ckd-adult, scorpion-sting. Sources (search summaries): Russell's viper AKI cohorts, Myanmar (PMC6732752, PMC5424437, BMC Nephrol 2017 s12882-017-0510-0 — 71% AKI, 49% dialysis, 19% death; 20WBCT incoagulable associated with AKI); Asia Pac J Med Toxicol 2024 (VICC, TMA, rhabdomyolysis in Russell's viper bite); PMC7467597 review (limited evidence). Mechanisms, monitoring, dialysis indications, recovery recalled, marked. Calculator: sbakicalc. */
registerPage({
id: "snakebite-aki",
title: "Acute kidney injury after snakebite",
subtitle: "AKI is common after haemotoxic or myotoxic viper bites (Russell's viper, saw-scaled viper, hump-nosed pit viper); Myanmar cohorts — about 71% of 686 Russell's viper cases had AKI (more in older patients), about half needed dialysis and about 19% died in one series; incoagulable 20-minute whole blood clotting test (20WBCT) is associated with AKI; some oliguric patients recovered after peritoneal dialysis; evidence limited by retrospective designs and varied AKI definitions (reviews; via search summary). Recalled: mechanisms — venom-induced consumption coagulopathy, thrombotic microangiopathy, rhabdomyolysis, haemolysis, hypotension, direct nephrotoxicity; give antivenom promptly per national protocol (20WBCT every 6 h); monitor urine output hourly, creatinine and potassium daily for at least 3–5 days; avoid NSAIDs and IM injections; fluids carefully; dialysis for hyperkalaemia, acidosis, fluid overload, uraemia; recovery usually in 2–6 weeks but CKD can follow; antivenom does not reverse established AKI;",
age: "All ages bitten by vipers", specs: ["emerg","neph","medicine"],
keywords: ["snakebite kidney injury","snake bite AKI","Russell's viper AKI","viper bite renal failure","20 minute whole blood clotting test","venom induced consumption coagulopathy","snakebite dialysis","haemotoxic snakebite","snake bite oliguria","snake venom nephropathy"],
related: ["snakebite-adult","aki-adult","aki-child","dialysis-adult","dic-adult","rhabdomyolysis","ttp-hus","potassium-adult","ckd-adult","scorpion-sting"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Viper bites (especially Russell's viper, saw-scaled viper and hump-nosed pit viper) often damage the kidneys through bleeding disorders, clotting in small vessels, muscle breakdown and low blood pressure; give antivenom early when the 20-minute whole blood clotting test shows the blood does not clot, then measure urine output every hour and creatinine and potassium every day for several days, avoid NSAIDs and IM injections, and start dialysis (peritoneal dialysis works where haemodialysis is not available) for high potassium, acidosis, fluid overload or no urine.${r(1,2)}</p>
<div class="glance">
<div><h4>Snakes</h4><p>Vipers.</p></div>
<div><h4>Test</h4><p>20WBCT.</p></div>
<div><h4>Give</h4><p>Antivenom early.</p></div>
<div><h4>Watch</h4><p>Urine hourly.</p></div>
<div><h4>Bloods</h4><p>Creatinine, K daily.</p></div>
<div><h4>Dialysis</h4><p>K, acidosis, overload.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pit vipers and some Russell's viper bites occur in southern districts; polyvalent ASV is available at hospitals — refer any bitten patient with non-clotting blood, falling urine output or rising creatinine to a dialysis centre (JDWNRH, regional referral hospitals) early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Snakebite AKI is a major cause of community AKI in South and Southeast Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venom-induced consumption coagulopathy, thrombotic microangiopathy, rhabdomyolysis, haemolysis, shock and direct tubular toxicity → acute tubular necrosis, rarely cortical necrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How much antivenom prevents AKI; definitions of AKI in studies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Oliguria, dark (cola) urine, haematuria, swelling.</li><li>Bleeding gums, bleeding from bite site, hypotension.</li><li>Muscle pain (myotoxic), jaundice/haemolysis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-renal from vomiting/shock, NSAID injury, sepsis, contrast or drug toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>20WBCT on arrival and every 6 h until clotting normal.</li><li>Creatinine, urea, potassium, bicarbonate daily (3–5 days); urine dipstick and output.</li><li>FBC, smear (schistocytes), LDH, CK, coagulation if available.</li></ul>
` },

{ id: "staging", title: "Snakebite AKI tool", html: `
<p>Enter results: the tool grades AKI and suggests next steps.</p>
<div class="calc" data-calc="sbakicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antivenom per national protocol for systemic envenoming (incoagulable blood, bleeding, shock, AKI).${r(1,2)}</li><li>Urinary catheter; hourly output; correct hypovolaemia then avoid overload.</li><li>Treat hyperkalaemia (calcium gluconate, insulin–glucose, salbutamol).</li><li>Dialysis: K &gt; 6.5 refractory, pH &lt; 7.15, pulmonary oedema, uraemia, anuria &gt; 24 h.</li><li>Avoid NSAIDs, aminoglycosides, IM injections.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("asv")}; ${dr("calcium_gluconate")}; ${dr("insulin_glucose")}; ${dr("salbutamol")} nebulised; ${dr("furosemide")} only if fluid overloaded.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: higher AKI risk.</li><li>Children: weight-based fluids; PD effective.</li><li>Pregnancy: bleeding and fetal loss risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clotting normal but urine falls on day 2", "Check creatinine; AKI can be delayed"],["K 7.2, no haemodialysis", "Medical K treatment, start PD"],["Anuria 3 weeks", "Consider cortical necrosis — biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperkalaemia, pulmonary oedema, death, CKD, cortical necrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine at 3 months; BP, proteinuria; CKD follow-up if not recovered.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Viper bite", [F.s("20WBCT, urine output, creatinine"), F.a, F.d("AKI or non-clotting blood?"), F.b([["Yes", F.e("Antivenom, fluids, dialysis if needed")], ["No", F.e("Observe 24 h, repeat tests")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging at 12 h", "Delayed AKI missed", "Monitor ≥ 24 h, creatinine daily"],["Giving NSAIDs for pain", "Worse AKI", "Paracetamol"],["Late referral for dialysis", "Death from hyperkalaemia", "Refer early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bedside test for coagulopathy?", "20-minute whole blood clotting test.")}
${qa("Intern/MO", "Dialysis option without a haemodialysis unit?", "Peritoneal dialysis.")}
${qa("Specialist", "Mechanisms of snakebite AKI?", "VICC, TMA, rhabdomyolysis, shock, direct toxicity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Russell's viper AKI cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6732752/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Snakebite AKI review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7467597/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AKI rates, 20WBCT link, PD", "<span class='warn'>Search summary</span>", "Cohorts"],["Dialysis indications, monitoring", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sbakicalc"]], "qc")}
` }
]
});
