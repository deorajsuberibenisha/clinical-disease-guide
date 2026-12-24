/* Autosomal dominant tubulointerstitial kidney disease (ADTKD) — NEW (batch N-320, 22 Dec 2026). Related: ckd-adult, gout-adult, asymptomatic-hyperuricaemia, genetic-counselling, kidney-transplant-adult, pkd-adult, monogenic-diabetes-mody, ckd-child, anaemia-of-ckd, medullary-sponge-kidney. Sources (search summaries): KDIGO consensus report on ADTKD (Eckardt KU et al., Kidney Int 2015 — gene-based classification UMOD, MUC1, REN, HNF1B); reviews (PMC9751576, PMC9923703, NDT 2023 38:271 — bland sediment; non-specific imaging; genes ~50%; SEC61A1, DNAJB11; genetic testing, avoid biopsy; nephronophthisis in children); Nature Rev Dis Primers 2019 (s41572-019-0109-9). Age of ESKD, treatments, donor testing recalled, marked. Calculator: adtkdcalc. */
registerPage({
id: "adtkd",
title: "Autosomal dominant tubulointerstitial kidney disease (ADTKD)",
subtitle: "Inherited, slowly progressive CKD with a bland urine sediment and autosomal dominant family history (via search summary). Ultrasound is non-specific. Gene subtypes (via search summary; KDIGO 2015): UMOD: hyperuricaemia with gout, sometimes in adolescence; MUC1: CKD alone; REN: childhood anaemia, hyperkalaemia, low BP; HNF1B: varied, including cysts and diabetes (MODY5, recalled); Rarer: SEC61A1, DNAJB11; Variants in the main four genes are found in only about half of probands. Diagnosis (via search summary): genetic testing; kidney biopsy should be avoided. Recalled: Kidney failure typically at 30–70 years; no specific therapy; Allopurinol or febuxostat for gout; Fludrocortisone in REN disease; Standard CKD care and transplant (living related donors must be genetically tested); Suspect in a family with CKD and gout or unexplained CKD without proteinuria or haematuria;",
age: "Adolescents and adults", specs: ["neph"],
keywords: ["autosomal dominant tubulointerstitial kidney disease","ADTKD","UMOD uromodulin gout young","MUC1 kidney disease","familial CKD bland urine","early-onset gout family kidney failure","REN renin mutation anaemia","HNF1B cysts diabetes","medullary cystic kidney disease","genetic testing kidney","living related donor genetic test","hyperuricaemia CKD family"],
related: ["ckd-adult","gout-adult","asymptomatic-hyperuricaemia","genetic-counselling","kidney-transplant-adult","pkd-adult","monogenic-diabetes-mody","ckd-child","anaemia-of-ckd","medullary-sponge-kidney"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Slowly progressive CKD with a bland urine (little protein or blood) in several generations — especially with early gout — suggests autosomal dominant tubulointerstitial kidney disease: confirm by genetic testing (UMOD, MUC1, REN, HNF1B) rather than biopsy, treat gout and CKD complications, counsel the family, and genetically test any related living donor.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Family CKD, bland urine.</p></div>
<div><h4>UMOD</h4><p>Early gout.</p></div>
<div><h4>MUC1</h4><p>CKD only.</p></div>
<div><h4>Test</h4><p>Genetics.</p></div>
<div><h4>Avoid</h4><p>Biopsy.</p></div>
<div><h4>Donor</h4><p>Gene test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, families with multiple CKD cases and young gout should be referred to JDWNRH nephrology; genetic testing requires sending abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised cause of familial CKD ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Misfolded protein accumulation in tubular cells → interstitial fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of urate lowering on progression.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Gout, CKD, nocturia, anaemia (REN), diabetes (HNF1B).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ADPKD, Alport, nephronophthisis, hypertensive nephrosclerosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Creatinine, urate, urinalysis (bland), US, genetic panel (MUC1 needs special assay).</li></ul>
` },

{ id: "staging", title: "ADTKD tool", html: `
<p>Enter features: the tool estimates likelihood.</p>
<div class="calc" data-calc="adtkdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CKD care; gout; family.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")}; ${dr("epoetin")} for anaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with CKD: nephronophthisis first.</li><li>HNF1B: glucose, magnesium, liver tests.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gout at 18, father on dialysis", "UMOD testing"],["Related donor offered", "Test donor for family variant"],["Gene panel negative", "MUC1 specific assay"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, gout, anaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Nephrology; cascade testing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Familial CKD, bland urine", [F.s("Pedigree + urate"), F.a, F.d("AD pattern?"), F.b([["Yes", F.e("Genetic testing (UMOD/MUC1/REN/HNF1B)")], ["No", F.e("Other CKD causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy for diagnosis", "Non-specific", "Genetics"],["Untested related donor", "Donor CKD", "Test"],["Labelling hypertensive CKD", "Missed family", "Pedigree"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Urine finding?", "Bland sediment.")}
${qa("Intern/MO", "UMOD clue?", "Early gout.")}
${qa("Specialist", "Diagnostic test?", "Genetic testing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADTKD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9751576/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ADTKD NDT review (via search summary). <a href="https://academic.oup.com/ndt/article/38/2/271/6370165" target="_blank" rel="noopener">NDT</a></li>
<li id="ref-3">ADTKD Nature Rev Dis Primers (via search summary). <a href="https://www.nature.com/articles/s41572-019-0109-9" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes, diagnosis", "<span class='warn'>Search summary</span>", "KDIGO/reviews"],["Treatment, donor", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "adtkdcalc"]], "qc")}
` }
]
});
