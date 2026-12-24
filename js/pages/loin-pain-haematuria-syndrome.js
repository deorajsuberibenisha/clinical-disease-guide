/* Loin pain haematuria syndrome (LPHS) — NEW (batch N-300, 22 Dec 2026). Related: haematuria-adult, nutcracker-syndrome, stones-adult, iga-nephropathy, alport-syndrome, chronic-pain, neuropathic-pain, opioid-use-disorder, somatic-symptom-adult, renal-cell-carcinoma. Sources (search summaries): PMC4720203 / PMC4421662 reviews (minimal criteria: haematuria + pain ≥ 6 months not attributable to nephrolithiasis after excluding non-glomerular causes; exclude UTI, stones, papillary necrosis, GN; management by pain severity, opioid need, disruption); Annear et al. Clin Kidney J 2024 (SGUL — exclude non-glomerular then glomerular; psychological basis for many; question invasive recurrent treatments); PubMed 8703718 (1996: surgery last resort, frequent recurrence); 2010 letter (no established pathway; regional MDT clinics with pain/psychiatry). Demographics, neuropathic agents, interventional options and GBM differentials recalled, marked. Calculator: lphscalc. */
registerPage({
id: "loin-pain-haematuria-syndrome",
title: "Loin pain haematuria syndrome (LPHS)",
subtitle: "Recurrent or persistent severe unilateral or bilateral loin pain with microscopic or macroscopic haematuria and no identifiable urological or renal cause, typically in young women (recalled). It is a diagnosis of exclusion (via search summary). Minimal criteria (via search summary): documented haematuria and pain for at least 6 months, not attributable to stones, after excluding non-glomerular causes (stones, infection, tumour, papillary necrosis, nutcracker syndrome, renal vascular abnormality) and then glomerular causes (IgA nephropathy, thin basement membrane disease and Alport syndrome, which can show glomerular red cells; recalled). Controversy (via search summary): a 2024 Clinical Kidney Journal review argues that many patients have a psychological or psychiatric basis, and cautions against invasive, costly, repeated procedures. Opioid dependence is common. Investigation: urinalysis and microscopy (dysmorphic red cells), urine culture, CT urography, renal ultrasound with Doppler or CT angiography (nutcracker), cystoscopy if indicated, eGFR and ACR; consider biopsy if glomerular features. Management (via search summary): Multidisciplinary pain clinic with psychology and psychiatry input; there is no established pathway; Avoid escalating opioids; use neuropathic agents (amitriptyline, gabapentin, pregabalin) and CBT (recalled); Interventional options: renal nerve blocks, radiofrequency denervation, intraureteric capsaicin (recalled); Surgery (denervation, autotransplantation, nephrectomy) only as a last resort, because pain frequently recurs;",
age: "Young adults (women 20–40)", specs: ["neph","uro"],
keywords: ["loin pain haematuria syndrome LPHS","diagnosis of exclusion flank pain haematuria","young woman chronic loin pain","thin basement membrane IgA nephropathy differential","nutcracker syndrome exclude","opioid dependence chronic flank pain","multidisciplinary pain clinic renal","renal denervation autotransplantation last resort","intraureteric capsaicin","psychological factors chronic pain","dysmorphic red cells microscopy","six-month criteria haematuria pain"],
related: ["haematuria-adult","nutcracker-syndrome","stones-adult","iga-nephropathy","alport-syndrome","chronic-pain","neuropathic-pain","opioid-use-disorder","somatic-symptom-adult","renal-cell-carcinoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe chronic loin pain with haematuria in a young woman, lasting more than 6 months, with stones, infection, tumour, nutcracker and glomerular disease excluded, may be loin pain haematuria syndrome — manage in a multidisciplinary pain service with psychological support and neuropathic agents, avoid opioid escalation, and treat denervation or autotransplantation as a last resort because pain often recurs.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Criteria</h4><p>Pain + haematuria ≥ 6 mo.</p></div>
<div><h4>Diagnosis</h4><p>Exclusion.</p></div>
<div><h4>Exclude</h4><p>Stones, nutcracker, GN.</p></div>
<div><h4>Risk</h4><p>Opioid dependence.</p></div>
<div><h4>Care</h4><p>MDT pain clinic.</p></div>
<div><h4>Surgery</h4><p>Last resort.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT urography and nephrology review at JDWNRH should precede the label; avoid repeated admissions for opioid injections — engage psychiatry and physiotherapy-based pain programmes locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, controversial syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Uncertain: glomerular bleeding, tubular obstruction, renal nerve sensitisation, central sensitisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Organic vs psychological basis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Burning/aching loin pain, radiating; haematuria; disability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stones, pyelonephritis, nutcracker, renal vein thrombosis, IgA, TBMN, Alport, factitious haematuria.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine microscopy/culture, CT urography, Doppler/CTA, eGFR, ACR, ± biopsy.</li></ul>
` },

{ id: "staging", title: "LPHS criteria tool", html: `
<p>Tick findings: the tool checks criteria and red flags.</p>
<div class="calc" data-calc="lphscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT pain management; invasive options last.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; ${dr("paracetamol")}; avoid escalating ${dr("morphine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: exclude obstruction.</li><li>Anticoagulated: haematuria needs urology work-up anyway.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Requests nephrectomy for pain", "MDT; explain recurrence risk"],["Escalating opioid use", "Opioid stewardship, addiction support"],["Dysmorphic RBCs + proteinuria", "Renal biopsy — glomerular disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Opioid dependence, depression, unnecessary surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pain clinic; renal function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic loin pain + haematuria", [F.s("Exclude stones, infection, tumour, vascular"), F.a, F.d("Glomerular features?"), F.b([["Yes", F.e("Nephrology — biopsy")], ["No", F.e("LPHS — MDT pain care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early surgery", "Recurrent pain", "Last resort"],["Missing nutcracker", "Treatable cause", "Doppler/CTA"],["Opioid escalation", "Dependence", "Neuropathic agents"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration criterion?", "≥ 6 months.")}
${qa("Intern/MO", "Key principle?", "Diagnosis of exclusion.")}
${qa("Specialist", "Why avoid surgery?", "Frequent recurrence.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LPHS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4720203/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Annear N et al. LPHS (Clin Kidney J 2024) (via search summary). <a href="https://openaccess.sgul.ac.uk/116309/1/sfae034.pdf" target="_blank" rel="noopener">SGUL</a></li>
<li id="ref-3">LPHS (1996) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/8703718/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, controversy, management", "<span class='warn'>Search summary</span>", "Reviews"],["Drugs, interventions, demographics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lphscalc"]], "qc")}
` }
]
});
