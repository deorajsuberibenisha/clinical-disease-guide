/* Idiopathic granulomatous mastitis (IGM) — NEW (batch N-321, 22 Dec 2026). Related: breast-abscess, mastitis-preg, benign-breast, breast-cancer-adult, tb-adult, erythema-nodosum, sarcoidosis, phyllodes-tumour, breast-pain-approach, breastfeeding. Sources (search summaries): IGM Turkish Delphi consensus 2025 (Breast Care, Karger — observation first-line for type 1 and pregnancy/lactation); clinician interview study (PMC11461993 — steroids common, variable; MTX for refractory); MTX + low-dose prednisolone vs high-dose steroid cohort 2025 (PMC12705711 — longer remission, fewer recurrences); steroid vs MTX RCT protocol (PMC12558474); reviews (PMC12377798, PMC9974032 — histology, exclusion, autoimmune; CNGM Corynebacterium; TB excluded case); meta-analysis (no consensus). Demographics, presentation, abscess drainage, antibiotics, surgery caution recalled, marked. Calculator: igmcalc. */
registerPage({
id: "idiopathic-granulomatous-mastitis",
title: "Idiopathic granulomatous mastitis (IGM)",
subtitle: "A benign chronic inflammatory breast disease of parous women of reproductive age, often within a few years of breastfeeding (recalled). Recalled: painful mass, abscesses, sinuses and skin changes mimicking cancer; more common in women from the Middle East, South Asia and Hispanic backgrounds. Diagnosis (via search summary): histology is required (core biopsy: lobulocentric non-caseating granulomas), and it is a diagnosis of exclusion. Exclude TB, which can be the cause, and systemic autoimmune disease. Cystic neutrophilic granulomatous mastitis is linked to Corynebacterium. Management (via search summary; no consensus): Observation for mild disease and in pregnancy or lactation (Turkish consensus 2025); Corticosteroids are common, with variable regimens; Methotrexate-based therapy prolongs remission and lowers recurrence versus high-dose steroids (2025 cohort); Recalled: drain abscesses; doxycycline or clarithromycin if Corynebacterium; avoid wide excision early (non-healing wounds); intralesional or topical steroids.",
age: "Women (25–45, parous)", specs: ["surg","rheum"],
keywords: ["idiopathic granulomatous mastitis","granulomatous lobular mastitis","breast mass mimicking cancer","recurrent breast abscess sinus","lobulocentric granulomas biopsy","Corynebacterium kroppenstedtii","exclude breast tuberculosis","steroids granulomatous mastitis","methotrexate mastitis","erythema nodosum breast","observation granulomatous","cystic neutrophilic granulomatous mastitis"],
related: ["breast-abscess","mastitis-preg","benign-breast","breast-cancer-adult","tb-adult","erythema-nodosum","sarcoidosis","phyllodes-tumour","breast-pain-approach","breastfeeding"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, inflamed breast mass with abscesses or sinuses in a parous woman a few years after breastfeeding — mimicking cancer — may be idiopathic granulomatous mastitis: confirm with core biopsy (exclude cancer, TB and Corynebacterium infection), drain abscesses, observe mild disease, and use corticosteroids or methotrexate for persistent or severe disease, avoiding early wide excision.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Parous women.</p></div>
<div><h4>Mimics</h4><p>Cancer.</p></div>
<div><h4>Biopsy</h4><p>Core.</p></div>
<div><h4>Exclude</h4><p>TB.</p></div>
<div><h4>Mild</h4><p>Observe.</p></div>
<div><h4>Severe</h4><p>Steroid/MTX.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB mastitis must be excluded (GeneXpert on aspirate/biopsy); core biopsy at JDWNRH; avoid repeated incision and drainage without diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but increasingly recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Possibly autoimmune response to extravasated secretions; Corynebacterium in some.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid vs MTX first; role of surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mass, pain, erythema, abscess, sinus, nipple retraction, erythema nodosum, arthralgia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Breast cancer (inflammatory), TB, bacterial abscess, duct ectasia, sarcoid.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US, core biopsy (histology, AFB, culture, GeneXpert), Gram/culture, prolactin.</li></ul>
` },

{ id: "staging", title: "IGM tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="igmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observation → steroid/MTX; drain abscesses.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methotrexate")}; ${dr("doxycycline")} (Corynebacterium).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/lactation: observation.</li><li>TB contact: AFB, GeneXpert.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mass + skin thickening, 30-year-old", "Core biopsy — cancer vs IGM"],["Recurrent abscess, many I&Ds", "Biopsy; consider IGM"],["Relapse on steroid taper", "Add methotrexate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sinuses, scarring, recurrence, deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinic + US until resolution (months).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Inflamed breast mass", [F.s("US + core biopsy, AFB"), F.a, F.d("IGM confirmed?"), F.b([["Yes", F.e("Observe/steroid/MTX; drain abscess")], ["No", F.e("Cancer/TB/abscess pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Wide excision early", "Non-healing sinuses", "Medical first"],["Missing TB", "Steroids harmful", "AFB/Xpert"],["Missing cancer", "Delay", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mimics?", "Breast cancer.")}
${qa("Intern/MO", "Must exclude?", "TB.")}
${qa("Specialist", "Steroid-sparing agent?", "Methotrexate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IGM consensus 2025 (via search summary). <a href="https://karger.com/brc/article/doi/10.1159/000544967/922639/Idiopathic-Granulomatous-Mastitis-A-Consensus" target="_blank" rel="noopener">Breast Care</a></li>
<li id="ref-2">IGM clinician interviews (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11461993/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MTX vs high-dose steroid in IGM (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12705711/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "Consensus/reviews"],["Demographics, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "igmcalc"]], "qc")}
` }
]
});
