/* Peritoneal dialysis peritonitis — NEW (batch N-373, 22 Dec 2026). Related: dialysis-adult, ckd-adult, ckd-child, acute-abdomen-adult, sbp-adult, aki-adult, haemodialysis-vascular-access, sepsis-adult, clostridioides-difficile, ckd-electrolytes. Sources (search summaries): Li PK-T et al. ISPD peritonitis guideline recommendations 2022 update (Perit Dial Int 2022;42:110–153; Sage; NephJC summary — 2-of-3 definition, revised refractory/relapse definitions, culture-negative < 15%). Thresholds, antibiotic choices, durations, refractory 5 days, fungal management recalled from ISPD guidance, marked. Calculator: pdpcalc. */
registerPage({
id: "peritoneal-dialysis-peritonitis",
title: "Peritoneal dialysis peritonitis",
subtitle: "ISPD 2022 update (Perit Dial Int 42:110; via search summary): peritonitis defined by at least 2 of 3 criteria; updated empirical antibiotic choices and doses; revised definitions of refractory and relapsing peritonitis, catheter removal and transfer to haemodialysis; culture-negative peritonitis should be < 15% of episodes. Recalled: criteria — abdominal pain or cloudy effluent, effluent WCC > 100/µL with > 50% neutrophils (after ≥ 2 h dwell), positive culture; send effluent in blood-culture bottles; empirical intraperitoneal cover of Gram-positives (vancomycin or cefazolin) and Gram-negatives (ceftazidime, cefepime or aminoglycoside); IP preferred over IV; treat 2 weeks (3 weeks for S. aureus, Pseudomonas, enterococcus, Gram-negatives); refractory = effluent not clear after 5 days of appropriate antibiotics → remove catheter; fungal → remove catheter immediately; antifungal prophylaxis with antibiotics; exit-site care; touch contamination;",
age: "Children and adults on peritoneal dialysis", specs: ["neph","id"],
keywords: ["peritoneal dialysis peritonitis","PD peritonitis","cloudy dialysate","CAPD peritonitis","intraperitoneal antibiotics","PD catheter removal","refractory peritonitis","fungal peritonitis PD","exit site infection","ISPD peritonitis guideline"],
related: ["dialysis-adult","ckd-adult","ckd-child","acute-abdomen-adult","sbp-adult","aki-adult","haemodialysis-vascular-access","sepsis-adult","clostridioides-difficile","ckd-electrolytes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A PD patient with abdominal pain or cloudy bags has peritonitis until proven otherwise; send the effluent for cell count (more than 100 white cells/µL with over 50% neutrophils) and culture in blood-culture bottles, start intraperitoneal antibiotics at once covering Gram-positives (vancomycin or cefazolin) and Gram-negatives (ceftazidime or an aminoglycoside), add antifungal prophylaxis, and remove the catheter if the fluid is still cloudy after 5 days or if fungi grow.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Pain, cloudy bag.</p></div>
<div><h4>WCC</h4><p>&gt; 100, &gt; 50% PMN.</p></div>
<div><h4>Culture</h4><p>Blood-culture bottles.</p></div>
<div><h4>Treat</h4><p>IP antibiotics now.</p></div>
<div><h4>Day 5</h4><p>Not clear → remove.</p></div>
<div><h4>Fungi</h4><p>Remove catheter.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PD is offered through JDWNRH; patients far from the centre should keep a written plan, start empirical IP antibiotics at the nearest hospital after taking samples, and phone the dialysis unit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading cause of PD technique failure and transfer to haemodialysis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Touch contamination (skin organisms), exit-site/tunnel infection, bowel source (Gram-negatives, polymicrobial), rarely haematogenous.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice between vancomycin and cefazolin depends on local MRSA rates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cloudy effluent (may be only sign), abdominal pain, tenderness, fever.</li><li>Exit-site redness or discharge.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chemical or eosinophilic peritonitis, haemoperitoneum, chylous effluent, surgical abdomen (perforation — polymicrobial).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Effluent cell count and differential, Gram stain, culture (blood-culture bottles).</li><li>Blood culture if septic; exit-site swab.</li><li>Polymicrobial or anaerobes: CT for surgical cause.</li></ul>
` },

{ id: "staging", title: "PD peritonitis tool", html: `
<p>Enter results: the tool confirms diagnosis and plan.</p>
<div class="calc" data-calc="pdpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Empirical IP vancomycin (or cefazolin) + ceftazidime (or aminoglycoside).${r(1,2)}</li><li>Antifungal prophylaxis (nystatin or fluconazole) during antibiotics.</li><li>Adjust to culture; 2 weeks (CNS, streptococci) or 3 weeks (S. aureus, Pseudomonas, enterococci, Gram-negatives).</li><li>Refractory (not clear by day 5), fungal, relapsing, or with tunnel infection: remove catheter.</li><li>Heparin in bags if fibrin; retrain technique.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vancomycin")}; ${dr("cefazolin")}; ${dr("gentamicin")} (short course to protect residual function); ${dr("fluconazole")} prophylaxis; ${dr("heparin_ufh")} in bags.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based IP dosing; ISPD paediatric guidance.</li><li>Residual renal function: avoid prolonged aminoglycosides.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cloudy bag, WCC 800, Gram-positive cocci", "IP vancomycin; review culture"],["Still cloudy day 5", "Refractory — remove catheter"],["Candida grown", "Remove catheter, antifungal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Technique failure, transfer to HD, encapsulating peritoneal sclerosis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Effluent count day 3 and day 5; review technique; consider retraining.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("PD patient: pain or cloudy bag", [F.s("Effluent count, culture"), F.a, F.d("WCC > 100, > 50% PMN?"), F.b([["Yes", F.e("IP antibiotics; review day 5")], ["No", F.e("Look for other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for culture to treat", "Worse outcome", "Start empirically"],["Keeping catheter in fungal peritonitis", "Death, membrane loss", "Remove early"],["Culturing in plain tube", "Culture-negative", "Blood-culture bottles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Effluent WCC threshold?", "> 100/µL with > 50% neutrophils.")}
${qa("Intern/MO", "Preferred route for antibiotics?", "Intraperitoneal.")}
${qa("Specialist", "Definition of refractory peritonitis?", "Effluent not clear after 5 days of appropriate antibiotics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ISPD peritonitis guideline 2022 (via search summary). <a href="https://journals.sagepub.com/doi/10.1177/08968608221080586" target="_blank" rel="noopener">Sage</a></li>
<li id="ref-2">NephJC summary of ISPD 2022 (via search summary). <a href="https://www.nephjc.com/news/ispd2022peritonitis" target="_blank" rel="noopener">NephJC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, culture-negative target", "<span class='warn'>Search summary</span>", "ISPD 2022"],["Thresholds, antibiotics, durations", "<span class='warn'>Recalled</span>", "Check ISPD tables"],["Calculator", "<span class='pass'>Tested</span>", "pdpcalc"]], "qc")}
` }
]
});
