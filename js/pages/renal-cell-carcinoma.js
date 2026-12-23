/* Renal cell carcinoma (kidney cancer) — NEW (batch N-179, 22 Dec 2026). Related: bladder-kidney-cancer, haematuria-adult, von-hippel-lindau, ckd-adult, renal-vein-thrombosis, tobacco-dependence, obesity-adult, htn-adult, immune-checkpoint-inhibitor-toxicity, bladder-cancer. Sources (search summaries): EAU Guidelines on RCC: 2024 full update and 2025 limited update (PubMed 40118739; uroweb): new SBRT, adjuvant, later-line systemic, hereditary RCC chapter; partial nephrectomy for T1 and T2 with solitary kidney/CKD if feasible. Small renal mass review 2025 (PMC12539897): partial nephrectomy standard; active surveillance for selected (comorbidity, limited life expectancy); EAU/ESMO/CUA allow AS in cT1a, AUA &lt; 2 cm; imaging protocols unspecified. UroToday EAU 2025. Incidental &gt; 50%, Bosniak classification, paraneoplastic (polycythaemia, hypercalcaemia, Stauffer), IVC thrombus, IMDC factors, pembrolizumab adjuvant, IO-IO/IO-TKI first line recalled, marked. Calculator: rcccheck. */
registerPage({
id: "renal-cell-carcinoma",
title: "Renal cell carcinoma (kidney cancer)",
subtitle: "Renal cell carcinoma is the commonest kidney cancer, and most are clear-cell. More than half are now found by chance on imaging, and the classic triad of haematuria, flank pain and a mass is uncommon. Risk factors include smoking, obesity, hypertension, end-stage kidney disease and VHL syndrome. Localised small masses are treated by partial nephrectomy (or ablation/surveillance in frail patients). Metastatic disease is risk-grouped by IMDC and treated with immunotherapy-based combinations.",
age: "Adults 60–70 years, men 2:1", specs: ["onc","uro","neph"],
keywords: ["renal cell carcinoma","kidney cancer","clear cell RCC","small renal mass","partial nephrectomy","radical nephrectomy","IMDC risk","Bosniak cyst","paraneoplastic polycythaemia","von Hippel-Lindau kidney","incidental renal mass"],
related: ["bladder-kidney-cancer","haematuria-adult","von-hippel-lindau","ckd-adult","renal-vein-thrombosis","tobacco-dependence","obesity-adult","htn-adult","immune-checkpoint-inhibitor-toxicity","bladder-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Partial nephrectomy for T1 tumours where feasible;${r(1)} active surveillance for selected small masses;${r(2)} EAU 2025 adds SBRT and hereditary RCC guidance.${r(1)}</p>
<div class="glance">
<div><h4>Found</h4><p>Often incidental.</p></div>
<div><h4>Risk</h4><p>Smoking, obesity.</p></div>
<div><h4>Image</h4><p>Contrast CT.</p></div>
<div><h4>Small</h4><p>Partial nephrectomy.</p></div>
<div><h4>Frail</h4><p>Surveillance/ablation.</p></div>
<div><h4>Metastatic</h4><p>Immunotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A solid renal mass on ultrasound needs contrast CT at JDWNRH and urology review; smoking cessation and BP control are part of care ${LB.loc()}. Systemic therapy for metastatic disease usually requires referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~2–3% of adult cancers; clear-cell ~75%, papillary ~15%, chromophobe ~5% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clear-cell RCC: VHL gene loss → HIF activation → angiogenesis (target of TKIs).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Active surveillance size threshold (EAU cT1a vs AUA &lt; 2 cm).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Incidental mass; haematuria, flank pain, mass; varicocele (left, not reducing); paraneoplastic polycythaemia, hypercalcaemia, fever; metastases (lung, bone, brain).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Angiomyolipoma (fat on CT), oncocytoma, complex cyst, transitional cell carcinoma, abscess, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT abdomen and chest; Bosniak classification for cysts.</li><li>Creatinine/eGFR, FBC, calcium, LFTs.</li><li>Renal mass biopsy if it changes management (surveillance, ablation, systemic therapy).</li></ul>
` },

{ id: "staging", title: "Renal mass tool", html: `
<p>Enter size and tick features: the tool suggests approach.</p>
<div class="calc" data-calc="rcccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>T1 (≤ 7 cm): partial nephrectomy; ablation or active surveillance in frail/small (&lt; 4 cm).${r(1,2)}</li><li>Larger/complex: radical nephrectomy (± IVC thrombectomy); adjuvant pembrolizumab in high-risk ${LB.exp()}.</li><li>Metastatic: IMDC risk; immunotherapy combinations (IO + TKI or IO + IO); cytoreductive nephrectomy selected; SBRT for oligometastases.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Immunotherapy and TKIs (specialist, plain text); analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>VHL syndrome: multiple tumours, nephron-sparing, surveillance.</li><li>CKD/solitary kidney: nephron-sparing priority.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 cm incidental solid mass, age 82, frail", "Active surveillance"],["Left varicocele not reducing lying down", "Image kidney — renal tumour/vein thrombus"],["Haemoglobin 190 with renal mass", "Paraneoplastic erythropoietin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD after surgery, metastases, immune-related adverse events.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging schedule by risk; renal function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Solid renal mass", [F.s("Contrast CT chest/abdomen"), F.a, F.d("Localised?"), F.b([["Yes", F.e("Partial/radical nephrectomy, ablation or surveillance")], ["No", F.e("IMDC risk → immunotherapy combination")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Radical nephrectomy for small mass when partial feasible", "CKD", "Nephron-sparing"],["Ignoring fat-containing mass", "Unneeded surgery (AML)", "CT characterisation"],["No smoking cessation", "Recurrence, CV risk", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest RCC subtype?", "Clear-cell.")}
${qa("Intern/MO", "Standard for T1 tumour?", "Partial nephrectomy.")}
${qa("Specialist", "Gene in clear-cell RCC?", "VHL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU Guidelines on Renal Cell Carcinoma: 2025 update (PubMed 40118739) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40118739/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Management of small renal masses: literature and guidelines review (PMC12539897) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12539897/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">EAU Renal Cell Carcinoma guideline (via search summary). <a href="https://uroweb.org/guideline/renal-cell-carcinoma" target="_blank" rel="noopener">EAU</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Partial nephrectomy, surveillance, EAU 2025 changes", "<span class='warn'>Search summary</span>", "EAU/PMC"],["Subtypes, paraneoplastic, metastatic therapy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rcccheck"]], "qc")}
` }
]
});
