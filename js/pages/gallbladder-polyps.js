/* Gallbladder polyps — NEW (batch N-191, 22 Dec 2026). Related: gallstones-adult, biliary-tract-cancer, primary-sclerosing-cholangitis, pancreatic-cystic-lesions, jaundice-adult-approach. Sources (search summaries): Foley KG, et al. Management and follow-up of gallbladder polyps: updated joint guidelines ESGAR, EAES, EFISDS, ESGE (Eur Radiol 2022; PMC9038818; PubMed 34918177; s00330-021-08384-w); 2017 joint guideline (PMC5544788): US primary investigation, other modalities not routine; ≥ 10 mm — cholecystectomy if fit and accepts; 6–9 mm with risk factors (age &gt; 60, PSC, Asian ethnicity, sessile incl. focal wall thickening &gt; 4 mm) — cholecystectomy; 6–9 mm no risk factors, ≤ 5 mm with risk factors — US at 6 months, 1 year, 2 years, stop after 2 years without growth; ≤ 5 mm no RF — no follow-up; reaching 10 mm → cholecystectomy; growth ≥ 2 mm in 2 years — weigh size and risk factors; MDT for borderline. Cohort (PMC12463707): adenoma in only 6/68 (9%) operated per 2022 criteria. Symptomatic polyps/gallstones cholecystectomy, ≥ 15–20 mm cancer suspicion — staging/open approach, prevalence recalled, marked. Calculator: gbpcalc. */
registerPage({
id: "gallbladder-polyps",
title: "Gallbladder polyps",
subtitle: "Gallbladder polyps are found on 4–7% of abdominal ultrasounds. Most are cholesterol polyps (pseudopolyps), with a small proportion of adenomas that can become gallbladder cancer. The 2022 joint European guideline (ESGAR/EAES/EFISDS/ESGE) uses ultrasound as the primary test. It recommends cholecystectomy for polyps ≥ 10 mm, and for 6–9 mm polyps with risk factors (age > 60, PSC, Asian ethnicity, sessile polyp or focal wall thickening > 4 mm), in fit patients who accept surgery. Polyps of 6–9 mm without risk factors, or ≤ 5 mm with risk factors, are followed by ultrasound at 6 months, 1 year and 2 years. Polyps ≤ 5 mm without risk factors need no follow-up.",
age: "Adults", specs: ["gi","surg"],
keywords: ["gallbladder polyp","polypoid lesion gallbladder","cholesterol polyp","gallbladder adenoma","gallbladder cancer risk","cholecystectomy polyp 10 mm","sessile polyp","ESGAR guideline","ultrasound surveillance gallbladder","Asian ethnicity gallbladder"],
related: ["gallstones-adult","biliary-tract-cancer","primary-sclerosing-cholangitis","pancreatic-cystic-lesions","jaundice-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">≥ 10 mm → cholecystectomy;${r(1)} 6–9 mm + risk factors (age &gt; 60, PSC, Asian, sessile) → cholecystectomy;${r(1)} only ~9% of guideline-operated polyps were adenomas.${r(2)}</p>
<div class="glance">
<div><h4>Test</h4><p>Ultrasound.</p></div>
<div><h4>≥ 10 mm</h4><p>Surgery.</p></div>
<div><h4>6–9 mm</h4><p>Surgery if RF.</p></div>
<div><h4>Follow</h4><p>6 m, 1 y, 2 y.</p></div>
<div><h4>≤ 5 mm</h4><p>None if no RF.</p></div>
<div><h4>RF</h4><p>Asian ethnicity.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Asian ethnicity is a listed risk factor — Bhutanese patients with 6–9 mm polyps meet the surgical criterion if fit ${LB.loc()}. Laparoscopic cholecystectomy is available at regional and national referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Gallbladder cancer is relatively common in South Asia; most polyps are benign ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cholesterol polyps (lipid-laden macrophages), adenomyomatosis, inflammatory polyps, adenomas (pre-malignant).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size thresholds and value of surveillance; Asian cohorts may justify lower thresholds.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; biliary-type pain may coexist with gallstones.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adherent stone, sludge ball, adenomyomatosis, gallbladder carcinoma, metastasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Transabdominal ultrasound (size, number, sessile/pedunculated, wall thickening).${r(1)}</li><li>Contrast US/EUS/CT only in selected uncertain cases.</li><li>LFTs if symptomatic.</li></ul>
` },

{ id: "staging", title: "Gallbladder polyp tool", html: `
<p>Enter size and tick risk factors: the tool gives the 2022 guideline action.</p>
<div class="calc" data-calc="gbpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>≥ 10 mm: cholecystectomy if fit and accepts.${r(1)}</li><li>6–9 mm + ≥ 1 risk factor: cholecystectomy.${r(1)}</li><li>6–9 mm without RF or ≤ 5 mm with RF: US at 6 months, 1 and 2 years; stop if no growth.${r(1)}</li><li>Growth to 10 mm or ≥ 2 mm in 2 years: consider surgery.</li><li>Symptomatic polyps: cholecystectomy.</li><li>Large (&gt; 15–20 mm)/suspicious: staging; oncological approach.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No medical treatment shown to shrink polyps.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>PSC: higher malignancy risk — lower threshold for surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["7 mm sessile polyp, age 45, Bhutanese", "Risk factors present — offer cholecystectomy"],["4 mm polyp, age 35, no RF", "No follow-up"],["Polyp grew 6 → 9 mm in 1 year", "Discuss surgery (MDT)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malignant transformation (adenoma), surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per guideline schedule; stop at 2 years if stable.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gallbladder polyp on ultrasound", [F.s("Measure size; risk factors"), F.a, F.d("≥ 10 mm or 6–9 mm with RF?"), F.b([["Yes", F.e("Cholecystectomy (fit)")], ["No", F.e("US surveillance or none (≤ 5 mm, no RF)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lifelong surveillance of tiny polyps", "Waste, anxiety", "Follow guideline"],["Ignoring sessile morphology", "Missed adenoma", "Count as RF"],["Confusing stone for polyp", "Wrong plan", "Check mobility/shadow"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest polyp type?", "Cholesterol polyp.")}
${qa("Intern/MO", "Size for cholecystectomy?", "≥ 10 mm.")}
${qa("Specialist", "Risk factors in 2022 guideline?", "Age &gt; 60, PSC, Asian ethnicity, sessile polyp.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Foley KG, et al. Gallbladder polyps: updated joint ESGAR/EAES/EFISDS/ESGE guidelines (PMC9038818) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9038818/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cohort applying 2022 gallbladder polyp guideline (PMC12463707) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12463707" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Original 2017 joint guideline (PMC5544788) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5544788/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Size rules, risk factors, surveillance schedule", "<span class='warn'>Search summary</span>", "2022 joint guideline"],["Large polyp approach, prevalence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gbpcalc"]], "qc")}
` }
]
});
