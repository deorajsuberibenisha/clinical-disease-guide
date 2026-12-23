/* Bladder cancer (urothelial carcinoma) — NEW (batch N-179, 22 Dec 2026). Related: bladder-kidney-cancer, haematuria-adult, tobacco-dependence, schistosomiasis, uti-adult, renal-cell-carcinoma, occupational-health, immune-checkpoint-inhibitor-toxicity, stoma-care. Sources (search summaries): EAU Guidelines on NMIBC (Ta, T1, CIS) 2021 (PubMed 34511303) and uroweb 2024–2026 chapters: diagnosis by cystoscopy plus histology from TURB (papillary) or multiple biopsies (CIS); risk stratification by progression probability (5-year &lt; 1% to &gt; 40%); 2021 EAU scoring model (non-BCG cohort; progression lower with BCG); high risk — full-dose BCG 1–3 years (induction + maintenance at 3, 6, 12, 18, 24, 30, 36 months); very high risk — offer immediate radical cystectomy, BCG if refuse/unfit; cystectomy for BCG-unresponsive; 2026 adds sasanlimab/durvalumab with BCG and de-intensification. EAU 2013 (PubMed 23827737). Smoking 50%, single immediate post-TURBT chemotherapy instillation for low risk, haematuria referral criteria, MIBC neoadjuvant cisplatin, trimodality therapy, upper tract imaging recalled, marked. Calculator: blcacheck. */
registerPage({
id: "bladder-cancer",
title: "Bladder cancer (urothelial carcinoma)",
subtitle: "Bladder cancer is mostly urothelial carcinoma. It typically presents with painless visible haematuria in an older smoker. Other risk factors are occupational aromatic amines, schistosomiasis (squamous type), cyclophosphamide and pelvic radiotherapy. Diagnose with cystoscopy and TURBT. About 75% are non-muscle-invasive (Ta, T1, CIS), managed by EAU risk group with intravesical chemotherapy or BCG and cystoscopic surveillance. Muscle-invasive disease needs neoadjuvant chemotherapy with radical cystectomy, or bladder-preserving chemoradiotherapy.",
age: "Adults over 60, men 3–4:1", specs: ["onc","uro"],
keywords: ["bladder cancer","urothelial carcinoma","transitional cell carcinoma","painless haematuria","cystoscopy","TURBT","BCG intravesical","non-muscle-invasive bladder cancer","NMIBC","muscle-invasive","radical cystectomy","carcinoma in situ bladder"],
related: ["bladder-kidney-cancer","haematuria-adult","tobacco-dependence","schistosomiasis","uti-adult","renal-cell-carcinoma","occupational-health","immune-checkpoint-inhibitor-toxicity","stoma-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cystoscopy + TURB histology diagnoses;${r(1)} EAU risk groups guide intravesical therapy;${r(2)} high-risk NMIBC: BCG 1–3 years; very high risk: offer cystectomy.${r(2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Painless haematuria.</p></div>
<div><h4>Risk</h4><p>Smoking.</p></div>
<div><h4>Test</h4><p>Cystoscopy.</p></div>
<div><h4>NMIBC</h4><p>TURBT ± BCG.</p></div>
<div><h4>MIBC</h4><p>Cystectomy.</p></div>
<div><h4>Follow</h4><p>Surveillance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any adult with painless visible haematuria needs urine culture, ultrasound and urology referral for cystoscopy — do not repeatedly treat as UTI ${LB.loc()}. BCG for intravesical use may need procurement planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Recurrence is common in NMIBC; lifelong surveillance needed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Carcinogens excreted in urine (tobacco, aromatic amines) damage urothelium; field change explains multifocality.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Progression risk with BCG lower than 2021 model figures; new 2026 checkpoint combinations.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless visible haematuria (commonest), irritative voiding symptoms (CIS), recurrent UTI, flank pain (ureteric obstruction), pelvic pain/bone pain (advanced).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>UTI, stones, prostate disease, upper tract urothelial cancer, RCC, glomerular haematuria.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis, culture, cytology, renal function.</li><li>Flexible cystoscopy; CT urogram for upper tracts.</li><li>TURBT with detrusor muscle in specimen; staging CT for MIBC.${r(1)}</li></ul>
` },

{ id: "staging", title: "Bladder cancer tool", html: `
<p>Tick findings: the tool gives a simplified risk group and plan.</p>
<div class="calc" data-calc="blcacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All NMIBC: complete TURBT; low risk — single immediate post-op chemotherapy instillation ${LB.exp()}.</li><li>Intermediate: intravesical chemotherapy or BCG (1 year).</li><li>High: BCG induction + maintenance 1–3 years.${r(2)}</li><li>Very high/BCG-unresponsive: radical cystectomy.${r(2)}</li><li>MIBC: neoadjuvant cisplatin chemotherapy + radical cystectomy, or trimodality bladder preservation; metastatic — chemotherapy, enfortumab + pembrolizumab ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>BCG intravesical, mitomycin (specialist, plain text); stop smoking (see tobacco dependence chapter).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Schistosomiasis-endemic origin: squamous carcinoma.</li><li>Post-cyclophosphamide/pelvic radiotherapy: lower threshold.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Smoker, 65, single episode visible haematuria, now clear", "Still refer for cystoscopy"],["BCG cystitis with fever", "Possible BCG sepsis — anti-TB drugs"],["High-grade T1 recurring after BCG", "Radical cystectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, progression, BCG cystitis/sepsis, urinary diversion problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cystoscopy schedule by risk (e.g. 3 months then regular), upper tract imaging.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painless visible haematuria", [F.s("Culture, ultrasound, cystoscopy"), F.a, F.d("Tumour?"), F.b([["NMIBC", F.e("TURBT → risk group → instillation/BCG")], ["MIBC", F.e("Staging → chemo + cystectomy / trimodality")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics for haematuria", "Delayed cancer", "Cystoscopy"],["No muscle in TURBT specimen", "Under-staging", "Re-resection"],["Ignoring smoking", "Recurrence", "Cessation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Smoking.")}
${qa("Intern/MO", "Diagnostic test?", "Cystoscopy with TURBT.")}
${qa("Specialist", "High-risk NMIBC therapy?", "BCG induction + maintenance 1–3 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU Guidelines on NMIBC (Ta, T1, CIS) 2021 (PubMed 34511303) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34511303/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EAU NMIBC guideline: predicting recurrence and progression (via search summary). <a href="https://uroweb.org/guidelines/non-muscle-invasive-bladder-cancer/chapter/predicting-disease-recurrence-and-progression" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">EAU Non-muscle-invasive bladder cancer guideline (via search summary). <a href="https://uroweb.org/guidelines/non-muscle-invasive-bladder-cancer" target="_blank" rel="noopener">EAU</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, risk groups, BCG, cystectomy", "<span class='warn'>Search summary</span>", "EAU"],["Risk factors, MIBC pathway", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "blcacheck"]], "qc")}
` }
]
});
