/* Upper tract urothelial carcinoma (UTUC) — NEW (batch N-329, 22 Dec 2026). Related: haematuria-adult, bladder-cancer, bladder-kidney-cancer, lynch-syndrome, hydronephrosis-adult, stones-adult, herbal-traditional-medicine, ckd-adult, tobacco-dependence, genitourinary-trauma. Sources (search summaries): EAU Guidelines on Upper Urinary Tract Urothelial Carcinoma (uroweb 2025 with 2026 limited update — stage main prognostic factor, grade surrogate; multifocality alone not for stratification; hydronephrosis weighed; follow-up after kidney-sparing management); EAU 2020 PDF; assessment of EAU high-risk criteria (PMC12605949 — limited accuracy; 32% of low-risk were pT3–4). Epidemiology, risk factors, investigations, kidney-sparing vs RNU, single instillation, POUT, Lynch screening, bladder recurrence recalled, marked. Calculator: utuccalc. */
registerPage({
id: "upper-tract-urothelial-carcinoma",
title: "Upper tract urothelial carcinoma (UTUC)",
subtitle: "Urothelial cancer of the renal pelvis and ureter: 5–10% of urothelial cancers (recalled). Recalled risk factors: smoking, aristolochic acid (herbal \"Balkan\" nephropathy), Lynch syndrome (the commonest extracolonic cancer site after endometrium), cyclophosphamide. Recalled presentation: visible haematuria, flank pain, hydronephrosis. Recalled investigations: CT urography, urine cytology, ureteroscopy with biopsy. EAU guideline (2025, 2026 limited update; via search summary): Stage is the main prognostic factor and grade its best surrogate; Multifocality alone should not be used for risk stratification; hydronephrosis is weighed with other high-risk factors; Preoperative high-risk criteria can under-stage tumours; Recalled treatment: Low-risk: kidney-sparing endoscopic ablation; High-risk: radical nephroureterectomy with bladder cuff, plus a single postoperative intravesical chemotherapy instillation (mitomycin); Adjuvant platinum chemotherapy for pT2–4 or N+ (POUT trial); Screen for Lynch syndrome (age < 60, personal or family history); Cystoscopic surveillance for bladder recurrence (22–47%);",
age: "Older adults (70s)", specs: ["uro","onc"],
keywords: ["upper tract urothelial carcinoma","renal pelvis cancer","ureteric cancer","visible haematuria flank pain","CT urography filling defect","ureteroscopy biopsy","nephroureterectomy bladder cuff","kidney sparing ureteroscopic ablation","Lynch syndrome urothelial","aristolochic acid nephropathy","intravesical chemotherapy after nephroureterectomy","POUT adjuvant chemotherapy"],
related: ["haematuria-adult","bladder-cancer","bladder-kidney-cancer","lynch-syndrome","hydronephrosis-adult","stones-adult","herbal-traditional-medicine","ckd-adult","tobacco-dependence","genitourinary-trauma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Visible haematuria with a filling defect in the renal pelvis or ureter on CT urography suggests upper tract urothelial carcinoma — confirm with ureteroscopy and biopsy, stratify risk (grade, size, invasion, hydronephrosis), offer kidney-sparing endoscopic treatment for low-risk disease or nephroureterectomy with a single bladder instillation for high-risk disease, add platinum chemotherapy for advanced pathology, screen for Lynch syndrome, and survey the bladder.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Haematuria.</p></div>
<div><h4>Image</h4><p>CT urography.</p></div>
<div><h4>Confirm</h4><p>Ureteroscopy.</p></div>
<div><h4>Low-risk</h4><p>Kidney-sparing.</p></div>
<div><h4>High-risk</h4><p>RNU + instil.</p></div>
<div><h4>Genetics</h4><p>Lynch screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT urography is available at JDWNRH; ureteroscopy and nephroureterectomy may need referral; ask about herbal remedies (aristolochic acid) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~2 per 100 000/year; 60% invasive at diagnosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Field cancerisation of urothelium; mismatch repair deficiency in Lynch.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Risk-stratification criteria accuracy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Haematuria, flank pain, mass, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stones, blood clot, RCC, papillary necrosis, TB.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT urography, cytology, ureteroscopy + biopsy, cystoscopy, renal function.</li></ul>
` },

{ id: "staging", title: "UTUC tool", html: `
<p>Enter details: the tool stratifies risk.</p>
<div class="calc" data-calc="utuccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-adapted surgery; adjuvant therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Mitomycin C (instillation); gemcitabine-platinum (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Solitary kidney/CKD: kidney-sparing even if higher risk.</li><li>Lynch: genetic counselling, colon screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Low-grade 1 cm, solitary kidney", "Endoscopic ablation, close surveillance"],["High-grade with hydronephrosis", "RNU + bladder cuff"],["pT3 after RNU", "Adjuvant platinum chemotherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bladder recurrence, CKD after nephrectomy, metastasis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cystoscopy and CT urography per risk (EAU schedule).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Upper tract filling defect", [F.s("Ureteroscopy + biopsy"), F.a, F.d("Low-risk?"), F.b([["Yes", F.e("Kidney-sparing")], ["No", F.e("RNU + instillation ± chemo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming clot/stone", "Missed cancer", "CT urography"],["No bladder surveillance", "Missed recurrence", "Cystoscopy"],["No Lynch question", "Missed family risk", "Ask history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key symptom?", "Visible haematuria.")}
${qa("Intern/MO", "Imaging test?", "CT urography.")}
${qa("Specialist", "Hereditary link?", "Lynch syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU UTUC guideline (via search summary). <a href="https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">EAU UTUC risk stratification (via search summary). <a href="https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma/chapter/risk-stratification" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">Assessing EAU high-risk criteria (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12605949/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk stratification", "<span class='warn'>Search summary</span>", "EAU"],["Treatment, Lynch", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "utuccalc"]], "qc")}
` }
]
});
