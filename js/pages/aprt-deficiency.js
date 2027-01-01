/* Adenine phosphoribosyltransferase (APRT) deficiency — NEW (batch N-427, 22 Dec 2026). Related: stones-adult, xanthinuria, medullary-sponge-kidney, ckd-adult, kidney-transplant-adult, inborn-errors-metabolism, aki-adult, haematuria-adult, gout-adult, genetic-counselling. Sources (search summaries): GeneReviews APRT deficiency NBK100238 (diagnosis by enzyme activity or biallelic variants, stone analysis unreliable, high urine pH clue, in vivo assays); Bollée et al. CJASN 2012 (PubMed 22700886 — DHA crystal formation, ESRD 20–25%, biopsy findings); PubMed 22934314; World J Clin Urol 10.5410/wjcu.v3.i3.218; Wikipedia summary. Age of presentation including infancy, nappy staining, urine crystal appearance, allopurinol and febuxostat dosing, fluid and diet advice, pH-independence, transplant recurrence and graft loss, population frequencies recalled, marked. Calculator: aprtcalc. */
registerPage({
id: "aprt-deficiency",
title: "Adenine phosphoribosyltransferase (APRT) deficiency",
subtitle: "Reviews and GeneReviews (via search summary): rare autosomal recessive disease generating large amounts of 2,8-dihydroxyadenine (DHA), which is excreted in urine and precipitates into crystals because of its low solubility; stones are the commonest presentation and in at least 50% of affected people symptoms do not start until adulthood; without adequate treatment about 20–25% develop end-stage renal disease, usually in adult life; kidney biopsies in affected patients with CKD show diffuse tubulointerstitial DHA crystal deposits with inflammation and fibrosis; diagnosis is established by absent APRT enzyme activity in red cell lysates or biallelic pathogenic APRT variants; stone analysis alone is not reliable enough; a high urine pH with radiolucent stones is a clue, because uric acid stones form in acidic urine; in some patients with two variants in vivo assays (adenine uptake by intact erythrocytes or leukocytes) are needed; treatment details were not retrieved — allopurinol appears in the 2012 CJASN review's MeSH terms, consistent with blocking xanthine dehydrogenase, the enzyme that makes DHA. Recalled: presents at any age, including infancy with reddish-brown nappy staining, and in adults with recurrent radiolucent stones, crystalluria, renal colic, acute kidney injury or unexplained CKD; often misdiagnosed as uric acid stones; urine microscopy shows characteristic round brown crystals with a central Maltese cross under polarised light — a bedside clue; allopurinol 5–10 mg/kg/day in children, commonly 300–400 mg/day in adults (reduced in renal impairment) greatly reduces DHA; febuxostat is an alternative, reportedly more effective in some studies; high fluid intake and a low purine, low adenine diet; alkalinisation does not help (DHA solubility is pH-independent) and may even aid crystal formation; stones need urological treatment; crystals recur rapidly in a transplanted kidney if the enzyme block is not continued, causing graft loss — treatment must continue after transplantation; family screening and genetic counselling; Japanese and Icelandic populations have higher frequencies.",
age: "Any age (half present as adults)", specs: ["neph","uro","paeds"],
keywords: ["aprt deficiency","adenine phosphoribosyltransferase","2,8-dihydroxyadenine","dha crystals urine","radiolucent stones not uric acid","brown crystals maltese cross","crystal nephropathy transplant loss","reddish brown nappy stain"],
related: ["stones-adult","xanthinuria","medullary-sponge-kidney","ckd-adult","kidney-transplant-adult","inborn-errors-metabolism","aki-adult","haematuria-adult","gout-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent radiolucent kidney stones that are not uric acid — especially with an alkaline urine, round brown crystals showing a central Maltese cross on microscopy, or unexplained chronic kidney disease — point to APRT deficiency, in which adenine becomes insoluble 2,8-dihydroxyadenine; it is confirmed by absent red cell enzyme activity or biallelic APRT variants, and treated lifelong with allopurinol (or febuxostat) plus generous fluids, which must be continued after kidney transplantation or crystals destroy the graft.${r(1,2)}</p>
<div class="glance">
<div><h4>Crystal</h4><p>DHA, brown.</p></div>
<div><h4>Stones</h4><p>Radiolucent.</p></div>
<div><h4>Risk</h4><p>ESRD 20–25%.</p></div>
<div><h4>Test</h4><p>Enzyme/gene.</p></div>
<div><h4>Treat</h4><p>Allopurinol.</p></div>
<div><h4>Graft</h4><p>Keep treating.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, look at the urine under the microscope in anyone with recurrent stones: the round brown 2,8-dihydroxyadenine crystals are a bedside diagnosis. ${dr("allopurinol")} with generous fluids is available and prevents both stones and kidney failure; send stones for analysis where possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, under-diagnosed, often mistaken for uric acid stones (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Without APRT, adenine is oxidised by xanthine dehydrogenase to 2,8-dihydroxyadenine, which is almost insoluble at any pH and deposits in tubules and urine.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Allopurinol versus febuxostat; dosing in renal impairment.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Radiolucent stones, colic, haematuria, infection.</li><li>Crystalluria; reddish-brown nappy staining in infants.</li><li>Acute kidney injury or unexplained CKD.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Uric acid stones", "Acidic urine, high urate, dissolve with alkali"],["Xanthinuria", "Undetectable serum urate"],["Cystinuria", "Hexagonal crystals, positive cyanide nitroprusside"],["Primary hyperoxaluria", "Oxalate crystals, early ESRD"],["Drug crystal nephropathy", "Aciclovir, sulphonamides, indinavir"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine microscopy (round brown crystals, Maltese cross).</li><li>Stone analysis by infrared spectroscopy; urine pH.</li><li>Red cell APRT activity or APRT gene testing; creatinine.</li></ul>
` },

{ id: "staging", title: "APRT deficiency tool", html: `
<p>Enter eGFR and urine pH and note the crystals: the tool guides diagnosis and treatment.</p>
<div class="calc" data-calc="aprtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("allopurinol")} lifelong (dose reduced in renal impairment); febuxostat as an alternative.${r(1,2)}</li><li>High fluid intake; lower purine and adenine intake.</li><li>Do not alkalinise — it does not help.</li><li>Urological treatment of stones; continue treatment after transplantation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Monitor for allopurinol hypersensitivity; adjust for kidney function.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: nappy staining, weight-based dosing.</li><li>Transplant recipients: treatment must not be stopped.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Graft dysfunction after transplant", "Biopsy for DHA crystals; ensure treatment continues"],["Allopurinol intolerance", "Switch to febuxostat"],["Stones recurring on treatment", "Check adherence, fluid intake, dose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstruction, CKD and ESRD, graft loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine and urine microscopy 6–12-monthly; lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent radiolucent stones", [F.s("Urine microscopy, stone analysis, urine pH"), F.a, F.d("Brown DHA crystals or non-urate radiolucent stone?"), F.b([["Yes", F.e("APRT deficiency: enzyme/gene test, allopurinol")], ["No", F.e("Uric acid or other stone pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling them uric acid stones", "Wrong treatment, kidney failure", "Stone analysis, urine microscopy"],["Alkalinising the urine", "No benefit", "Use allopurinol and fluids"],["Stopping treatment after transplant", "Graft loss", "Lifelong therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which crystal?", "2,8-dihydroxyadenine.")}
${qa("Intern/MO", "Main treatment?", "Allopurinol with high fluid intake.")}
${qa("Specialist", "Why continue after transplant?", "Crystals recur and destroy the graft.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Adenine phosphoribosyltransferase deficiency (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK100238/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Bollée G et al. APRT deficiency (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22700886/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DHA crystals, ESRD risk, diagnosis, biopsy", "<span class='warn'>Search summary</span>", "GeneReviews/CJASN"],["Presentations, crystal appearance, dosing, transplant", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aprtcalc"]], "qc")}
` }
]
});
