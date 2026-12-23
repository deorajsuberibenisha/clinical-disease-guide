/* Raised PSA: interpretation and next steps — NEW (batch N-240, 22 Dec 2026). Related: prostate-cancer-adult, bph-adult, prostatitis, tumour-markers, acute-urinary-retention, haematospermia, cord-compression-adult, urinalysis-interpretation, cancer-screening-adult, ed-adult. Sources (search summaries): AUA/SUO Early detection of prostate cancer guideline (2023; 2026 update PDF): repeat newly elevated PSA before secondary biomarker, imaging or biopsy (expert opinion); abnormal MRI defined as PI-RADS 3–5 (some use 4–5); avoid fixed PSA thresholds alone — consider symptoms, age, race, family history, PSA kinetics, DRE; GIRFT Urology (2024): urine test to exclude infection when PSA raised; repeat only if other probable causes (UTI, recent catheterisation); MR-PROPER (PubMed 41318235): PSA density thresholds for PI-RADS 3 (0.10 recommended, 0.20 studied); age-reference standards recommended in many countries. Specific thresholds, 5-ARI effect, testing timing, screening ages, emergencies recalled, marked. Calculator: psacalc. */
registerPage({
id: "raised-psa-approach",
title: "Raised PSA: interpretation and next steps",
subtitle: "PSA (prostate-specific antigen) rises with prostate cancer and also with benign prostatic hyperplasia, prostatitis, UTI, urinary retention, catheterisation, instrumentation, recent ejaculation or vigorous cycling, and age. 5-alpha-reductase inhibitors (finasteride, dutasteride) halve PSA: double the value for interpretation. Thresholds: commonly at least 3 ng/mL (age-specific: 50–69 years ≥ 3, 70 and over ≥ 5 in some guidance). Any PSA over 10 raises concern; over 20 suggests advanced disease. A rising PSA or an abnormal DRE (hard, nodular) needs referral regardless of value. Before acting: Exclude infection (urine dipstick or culture). Treat UTI or prostatitis and recheck PSA after about 6 weeks; Avoid testing within 48 hours of ejaculation or vigorous exercise, and for weeks after a biopsy or catheter; Repeat a borderline newly raised PSA before imaging or biopsy (AUA/SUO); Pathway (EAU, AUA, NICE): pre-biopsy multiparametric MRI. PI-RADS 4–5: targeted plus systematic biopsy; PI-RADS 3: biopsy guided by PSA density (around 0.10–0.20 ng/mL/mL thresholds); PI-RADS 1–2 with low PSA density: may avoid biopsy, with PSA surveillance; Shared decision-making for screening: PSA screening (age 50–69, earlier at 45 for Black men, family history or BRCA2) reduces prostate cancer mortality modestly but risks overdiagnosis. In older men with limited life expectancy (over 10 years needed for benefit), consider not investigating asymptomatic modest rises. Bone pain, very high PSA or cord compression symptoms: urgent oncology, ADT, MRI spine.",
age: "Adult men", specs: ["uro","onc","medicine"],
keywords: ["raised PSA","PSA interpretation","PSA threshold 3 ng/mL","age-specific PSA","PSA and UTI prostatitis","repeat PSA","prostate MRI before biopsy","PI-RADS","PSA density","finasteride halves PSA","PSA screening shared decision","prostate cancer referral"],
related: ["prostate-cancer-adult","bph-adult","tumour-markers","acute-urinary-retention","haematospermia","cord-compression-adult","urinalysis-interpretation","ed-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A raised PSA is not cancer: exclude UTI/prostatitis, retention and recent ejaculation or instrumentation; double PSA on finasteride; repeat if borderline; MRI before biopsy (PI-RADS 4–5 biopsy; PI-RADS 3 by PSA density); abnormal DRE needs referral at any PSA; discuss life expectancy and preferences.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Exclude</h4><p>UTI, retention.</p></div>
<div><h4>5-ARI</h4><p>Double PSA.</p></div>
<div><h4>Repeat</h4><p>If borderline.</p></div>
<div><h4>MRI</h4><p>Before biopsy.</p></div>
<div><h4>DRE</h4><p>Abnormal → refer.</p></div>
<div><h4>&gt; 20</h4><p>Advanced likely.</p></div>
</div>
${box("bt", "Bhutan note", `<p>PSA testing is available at JDWNRH and regional hospitals; prostate MRI and biopsy are limited — refer via urology at JDWNRH; population PSA screening is not part of the national programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Balance detection of significant cancer against overdiagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PSA leaks into blood when prostate architecture is disrupted.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine repeat testing; age thresholds; PSA density cut-off.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; LUTS often from BPH; bone pain in advanced disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>BPH, prostatitis, UTI, retention, instrumentation, cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis, repeat PSA, DRE, creatinine.</li><li>mpMRI, biopsy; bone scan/PSMA PET for staging.</li></ul>
` },

{ id: "staging", title: "PSA tool", html: `
<p>Enter values: the tool adjusts, calculates density and suggests next step.</p>
<div class="calc" data-calc="psacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MRI-first pathway.${r(1)}</li><li>Shared decisions.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("finasteride")} (halves PSA); ${dr("tamsulosin")} (no PSA effect).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Family history/BRCA2: earlier testing.</li><li>Elderly/frail: consider not investigating.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PSA 8 with dysuria", "Treat UTI, recheck in 6 weeks"],["PSA 2.5 on finasteride", "Equivalent ~5 — evaluate"],["PSA 150 + back pain", "Urgent MRI spine, oncology, ADT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Biopsy sepsis, overdiagnosis, anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>PSA surveillance if MRI negative.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised PSA", [F.s("Exclude UTI, repeat, DRE"), F.a, F.d("Still raised or abnormal DRE?"), F.b([["Yes", F.e("MRI → biopsy by PI-RADS")], ["No", F.e("Surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy during UTI", "Sepsis, false result", "Treat first"],["Ignoring finasteride", "Missed cancer", "Double PSA"],["Testing frail elderly", "Overtreatment", "Life expectancy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Benign causes?", "BPH, prostatitis, UTI, retention.")}
${qa("Intern/MO", "Finasteride effect?", "Halves PSA.")}
${qa("Specialist", "Next test before biopsy?", "mpMRI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AUA/SUO. Early detection of prostate cancer guideline (via search summary). <a href="https://auanet.org/documents/Guidelines/PDF/2023%20Guidelines/EDPC%20Unabridged%20FINAL%20090523%20%2814%29.pdf" target="_blank" rel="noopener">AUA</a></li>
<li id="ref-2">GIRFT Urology. Suspected prostate cancer (2024) (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/media/34hc4rvb/girft-urology-towards-better-diagnosis-management-of-suspected-prostate-cancer-final-v1-april-2024.pdf" target="_blank" rel="noopener">GIRFT</a></li>
<li id="ref-3">MR-PROPER PSA density study (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41318235/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Repeat PSA, urine test, PI-RADS, density", "<span class='warn'>Search summary</span>", "AUA/GIRFT"],["Thresholds, 5-ARI, screening ages", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "psacalc"]], "qc")}
` }
]
});
