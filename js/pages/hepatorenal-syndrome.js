/* Hepatorenal syndrome (HRS-AKI) — NEW (batch N-184, 22 Dec 2026). Related: cirrhosis-adult, aki-adult, ascites-approach, sbp-adult, hepatic-encephalopathy, ugib-adult, alcoholic-hepatitis, liver-transplant-recipient, potassium-adult. Sources (search summaries): ICA 2015 consensus and AASLD guidance as summarised in reviews (PMC10038893, PMC8457138, PMC11193657, PMC5332418, PMC6886557, PMC8502008; CEG S323778; table PMC6189538): HRS-AKI criteria — cirrhosis + ascites; AKI by ICA (sCr ↑ ≥ 0.3 mg/dL in 48 h or ≥ 50% from baseline); no response after 2 consecutive days of diuretic withdrawal and albumin 1 g/kg/day (max 100 g/day); no shock; no current/recent nephrotoxins; no structural kidney injury; old 2.5 mg/dL cut-off removed; terlipressin + albumin (20–40 g/day) recommended. ICA–ADQI 2023/2024 (PMC pmid 38202206): HRS-AKI, HRS-AKD, HRS-CKD; oliguria as marker. Proteinuria &lt; 500 mg, haematuria &lt; 50 RBC/hpf, normal ultrasound, terlipressin dose (1 mg 4–6-hourly or infusion 2 mg/day), respiratory failure/ischaemia risk, noradrenaline in ICU, midodrine–octreotide inferior, TIPS, RRT bridge, transplant priority (MELD) recalled, marked. Calculator: hrscheck. */
registerPage({
id: "hepatorenal-syndrome",
title: "Hepatorenal syndrome (HRS-AKI)",
subtitle: "Hepatorenal syndrome is functional kidney failure in advanced cirrhosis with ascites, caused by splanchnic vasodilatation and intense renal vasoconstriction. The ICA criteria require cirrhosis with ascites, and AKI (creatinine rise ≥ 0.3 mg/dL [26.5 µmol/L] in 48 hours or ≥ 50% from baseline). There must be no response after stopping diuretics and giving albumin 1 g/kg/day (max 100 g) for 2 days, no shock, no recent nephrotoxins, and no structural kidney disease. Treat with terlipressin (or noradrenaline) plus albumin. Liver transplant is the definitive cure.",
age: "Adults with advanced cirrhosis", specs: ["gi","neph","medicine"],
keywords: ["hepatorenal syndrome","HRS","HRS-AKI","acute kidney injury cirrhosis","ICA criteria","terlipressin","albumin challenge","refractory ascites kidney","type 1 hepatorenal","noradrenaline albumin","cirrhosis renal failure","HRS-CKD"],
related: ["cirrhosis-adult","aki-adult","ascites-approach","sbp-adult","hepatic-encephalopathy","ugib-adult","alcoholic-hepatitis","liver-transplant-recipient","potassium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HRS-AKI: ICA criteria after 2 days of diuretic withdrawal + albumin 1 g/kg/day;${r(1)} treat with terlipressin + albumin;${r(1)} 2023 adds HRS-AKD/CKD categories.${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Cirrhosis + ascites.</p></div>
<div><h4>AKI</h4><p>Cr ↑ ≥ 0.3 / 50%.</p></div>
<div><h4>Step 1</h4><p>Stop diuretics/nephrotoxins.</p></div>
<div><h4>Step 2</h4><p>Albumin 1 g/kg × 2 d.</p></div>
<div><h4>Treat</h4><p>Terlipressin + albumin.</p></div>
<div><h4>Cure</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In any cirrhotic patient with rising creatinine: stop diuretics, NSAIDs and lactulose excess, look for infection (SBP tap) and bleeding, and give albumin ${LB.loc()}. Terlipressin availability may be limited — noradrenaline with albumin in HDU/ICU is an alternative ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>HRS-AKI carries high short-term mortality without treatment; it develops in ~20% of patients with refractory ascites within a year ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Portal hypertension → splanchnic vasodilation (NO) → effective hypovolaemia → RAAS/SNS/ADH activation → renal vasoconstriction; systemic inflammation and cardiac dysfunction contribute.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ICA–ADQI 2023 adds urine output criteria and HRS-AKD/HRS-CKD categories.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rising creatinine, oliguria, tense/refractory ascites, hyponatraemia, low BP; often triggered by SBP, GI bleeding, large-volume paracentesis without albumin, over-diuresis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-renal AKI (responds to albumin), ATN (shock, nephrotoxins; casts, FENa high), glomerulonephritis (HBV/HCV, IgA), obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial creatinine, urine output, urinalysis (protein, blood), urine sodium.</li><li>Renal ultrasound; diagnostic paracentesis; cultures.</li><li>Assess for shock, bleeding, nephrotoxins.${r(1)}</li></ul>
` },

{ id: "staging", title: "HRS tool", html: `
<p>Enter creatinine values and tick features: the tool applies ICA steps.</p>
<div class="calc" data-calc="hrscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop diuretics, NSAIDs, nephrotoxins, beta-blockers if hypotensive; treat infection/bleeding.</li><li>Albumin 1 g/kg/day (max 100 g) for 2 days.${r(1)}</li><li>If HRS-AKI: terlipressin + albumin 20–40 g/day; noradrenaline + albumin in ICU if terlipressin unavailable/contraindicated.${r(1)}</li><li>Monitor for fluid overload and terlipressin ischaemia/respiratory failure.</li><li>Liver transplant referral; RRT only as bridge.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("terlipressin")}; ${dr("albumin")}; ${dr("noradrenaline")}; antibiotics for SBP (${dr("ciprofloxacin")} prophylaxis per protocol).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Alcoholic hepatitis: high HRS risk.</li><li>Hypoxia/ischaemic heart disease: caution with terlipressin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Creatinine 90 → 160 µmol/L after diuretic increase", "Stop diuretics, albumin challenge"],["No response after 48 h albumin, BP 95/60", "HRS-AKI — terlipressin + albumin"],["Breathless on terlipressin + albumin", "Fluid overload — reduce albumin, diuretic, review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, fluid overload, terlipressin ischaemia (digital, gut, myocardial), hyponatraemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine daily; response = return to within 0.3 mg/dL of baseline; transplant assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("AKI in cirrhosis with ascites", [F.s("Stop diuretics/nephrotoxins; treat infection/bleed"), F.a, F.d("Response to albumin 1 g/kg × 2 days?"), F.b([["Yes", F.e("Pre-renal — continue care")], ["No, criteria met", F.e("HRS-AKI → terlipressin + albumin; transplant referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for creatinine &gt; 2.5 mg/dL", "Late treatment", "Use ICA dynamic criteria"],["Continuing diuretics/NSAIDs", "Worse AKI", "Stop"],["Large paracentesis without albumin", "Precipitates HRS", "8 g albumin/L removed"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is HRS?", "Functional AKI in cirrhosis with ascites.")}
${qa("Intern/MO", "Albumin challenge dose?", "1 g/kg/day (max 100 g) for 2 days.")}
${qa("Specialist", "Drug therapy?", "Terlipressin (or noradrenaline) plus albumin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hepatorenal syndrome: ICA criteria and management review (PMC10038893) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10038893" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ICA–ADQI consensus on HRS (PMC pmid 38202206) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/pmid/38202206" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">HRS-AKI diagnosis and treatment review (PMC8457138) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8457138" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICA criteria, albumin challenge, terlipressin", "<span class='warn'>Search summary</span>", "ICA/AASLD reviews"],["Doses, alternatives, adverse effects", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hrscheck"]], "qc")}
` }
]
});
