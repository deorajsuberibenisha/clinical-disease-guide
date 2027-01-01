/* Nephronophthisis — NEW (batch N-453, 22 Dec 2026). Related: ckd-child, joubert-syndrome, bardet-biedl-syndrome, retinitis-pigmentosa, genetic-counselling, short-stature, primary-ciliary-dyskinesia, heterotaxy, hereditary-ataxias, intellectual-disability-adult. Sources (search summaries): GeneReviews-linked resource NBK368475 and MedlinePlus (NPHP1 causing the commonest type 1); Nephrol Dial Transplant 2020 review 10.1093/ndt/gfz004 (asymptomatic or paucisymptomatic first decade with delayed diagnosis; polydipsia, polyuria, secondary enuresis, anaemia and growth retardation; anaemia from erythropoietin deficiency as a presenting finding before significant decline in function; ultrasound showing increased echogenicity or small corticomedullary cysts or remaining negative; genetic testing key with biopsy where testing is unavailable or negative; supportive care, complication management and kidney replacement therapy; median age at end-stage kidney disease 13 years in juvenile-onset disease); BMC Pediatr 2024 10.1186/s12887-024-04872-2; Dutch cohort of 40 (PubMed 29974258); NPHP1 accounting for about 20-25% in one reference table. The bland urinalysis and absence of oedema and hypertension, the screening question about drinking and nocturia, small rather than enlarged kidneys, the syndromic extrarenal features requiring eye and liver assessment, and the absence of recurrence after transplantation recalled, marked. Calculator: nphpcalc. */
registerPage({
id: "nephronophthisis",
title: "Nephronophthisis",
subtitle: "Reviews and cohort studies (via search summary): in most cases the disease remains asymptomatic or paucisymptomatic in the first decade and this often leads to delayed diagnosis, while in childhood the symptoms include polydipsia and polyuria due to the kidneys' inability to concentrate solutes, secondary enuresis, symptoms of anaemia and growth retardation, and anaemia due to erythropoietin deficiency may be a presenting finding of tubulointerstitial involvement before a significant decline in kidney function; NPHP1 changes cause type 1, the most common type, accounting for roughly 20 to 25% of cases in one reference table, and the condition is the most common genetic cause of end-stage renal disease in children and young adults; kidney ultrasound is central but can be unrevealing, since in isolated disease it may show increased echogenicity or small cortico-medullary cysts or may remain negative, genetic testing is key, and if genetic testing is unavailable or the diagnosis remains uncertain a kidney biopsy is performed in patients with a negative genetic test; management is described in general terms as supportive care, management of complications and kidney replacement therapy when necessary, and the median age at end-stage kidney disease in the juvenile-onset form is 13 years. Recalled: the clinical trap here is that this disease does the opposite of what clinicians expect from kidney disease — there is no oedema, no hypertension until very late, no haematuria and often no significant proteinuria, and the urine dipstick is typically bland, so a child with polyuria, nocturia, secondary bedwetting and a normal dipstick is reassured and sent away, which is why most are diagnosed only when they present in established renal failure; the single question that changes this is about drinking and night-time passing of urine, because the concentrating defect comes first and a child who drinks a great deal and wets the bed again after years of dryness, with anaemia out of proportion to the creatinine, has tubulointerstitial disease until proved otherwise; the kidneys are normal-sized or SMALL rather than enlarged, which separates it from polycystic kidney disease, and the cysts when present sit at the corticomedullary junction rather than throughout; the extrarenal features matter because they name the syndrome and alter surveillance — retinal dystrophy in Senior-Loken syndrome, the molar tooth sign in Joubert syndrome, liver fibrosis, skeletal dysplasia in Jeune syndrome and situs abnormalities — so every child needs an eye examination and liver assessment; and the practical message is that there is no treatment that slows it, so the work is to find it early, replace salt and water losses, treat the anaemia and the growth failure, and plan transplantation, which works well because the disease does not recur in the graft.",
age: "Children and young adults", specs: ["neph","paeds"],
keywords: ["nephronophthisis","nphp1","polyuria with secondary enuresis","bland urine dipstick with renal failure","anaemia out of proportion to creatinine","small kidneys with corticomedullary cysts","commonest genetic cause of childhood kidney failure","does not recur after transplantation"],
related: ["ckd-child","joubert-syndrome","bardet-biedl-syndrome","retinitis-pigmentosa","genetic-counselling","short-stature","primary-ciliary-dyskinesia","heterotaxy","hereditary-ataxias","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who drinks a great deal, passes urine at night and has started wetting the bed again, with anaemia out of proportion to the creatinine and a BLAND urine dipstick, has nephronophthisis until proved otherwise — there is no oedema, no haematuria and no hypertension until late, which is why most are found only in established renal failure.${r(1,2)}</p>
<div class="glance">
<div><h4>Thirst</h4><p>Marked.</p></div>
<div><h4>Nights</h4><p>Wet again.</p></div>
<div><h4>Dipstick</h4><p>Bland.</p></div>
<div><h4>Anaemia</h4><p>Out of proportion.</p></div>
<div><h4>Kidneys</h4><p>Small, not big.</p></div>
<div><h4>Graft</h4><p>Disease does not return.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about drinking and night-time urine in any child with unexplained anaemia or poor growth, and do not be reassured by a normal dipstick — this disease is bland on urinalysis. Check creatinine and do an ultrasound looking for SMALL echogenic kidneys. Examine the eyes and assess the liver, since the syndromic forms change surveillance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The commonest genetic cause of end-stage kidney disease in children and young adults ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective ciliary proteins in renal tubular cells cause tubulointerstitial fibrosis with a concentrating defect, corticomedullary cysts and progressive loss of function.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management is described only in general terms; no treatment slows progression.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Polydipsia, polyuria, nocturia and secondary enuresis from the concentrating defect; often asymptomatic through the first decade.</li><li>Anaemia from erythropoietin deficiency, sometimes before creatinine rises; growth retardation.</li><li>Normal-sized or small echogenic kidneys with corticomedullary cysts; median age at end-stage disease 13 years in the juvenile form.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Autosomal dominant polycystic kidney disease", "Large kidneys with cysts throughout; family history"],["Nephrogenic diabetes insipidus", "Polyuria without progressive renal failure"],["Chronic glomerulonephritis", "Haematuria and proteinuria; active urinary sediment"],["Reflux nephropathy", "Scarring on imaging; infection history"],["Cystinosis", "Fanconi syndrome with corneal crystals"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Creatinine with estimated glomerular filtration rate; urine dipstick, expected to be bland; early morning urine osmolality.</li><li>Kidney ultrasound for small echogenic kidneys with corticomedullary cysts, recognising it may be normal.</li><li>Genetic testing, starting with NPHP1; kidney biopsy where testing is unavailable or negative; eye examination and liver assessment for syndromic forms.</li></ul>
` },

{ id: "staging", title: "Nephronophthisis tool", html: `
<p>Enter creatinine, haemoglobin and age, and note features: the tool weighs the diagnosis and plans care.</p>
<div class="calc" data-calc="nphpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Replace salt and water losses; these children are obligate polyurics and dehydrate readily during illness.${r(1,2)}</li><li>Treat anaemia and growth failure; manage chronic kidney disease complications.</li><li>Plan kidney replacement therapy early — the median age at end-stage disease in the juvenile form is 13 years.</li><li>Transplantation works well, since the disease does not recur in the graft; counsel the family and screen siblings.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No treatment slows progression; erythropoietin and growth hormone address the complications.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with retinal dystrophy: Senior-Loken syndrome — coordinate eye care.</li><li>Children with the molar tooth sign, liver fibrosis or skeletal dysplasia: the wider ciliopathies.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal ultrasound", "Does not exclude it — test genetically"],["Child vomiting or febrile", "Salt and water losses continue; rehydrate early"],["Anaemia with near-normal creatinine", "Think tubulointerstitial disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage kidney disease, dehydration during illness, growth failure, complications of the syndromic features.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-6-monthly renal function, haemoglobin and growth review; annual eye and liver assessment in syndromic forms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with polyuria, secondary enuresis and anaemia", [F.s("Creatinine, urine dipstick and osmolality; ultrasound; NPHP1 and gene panel"), F.a, F.d("Small echogenic kidneys or a pathogenic variant with a bland urinalysis?"), F.b([["Yes", F.e("Nephronophthisis: salt and water replacement, anaemia and growth care, transplant planning")], ["No", F.e("Glomerular disease, reflux nephropathy or diabetes insipidus")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassurance from a normal dipstick", "Diagnosis delayed to renal failure", "The urine is bland in this disease"],["Expecting large kidneys", "Ultrasound misread", "The kidneys are small or normal"],["Restricting fluid", "Dangerous dehydration", "These children are obligate polyurics"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene causes the commonest type?", "NPHP1.")}
${qa("Intern/MO", "What does the urine dipstick show?", "Typically nothing — it is bland.")}
${qa("Specialist", "Does the disease recur after transplantation?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nephronophthisis review (via search summary). <a href="https://academic.oup.com/ndt/article/35/7/1195/5162973" target="_blank" rel="noopener">Nephrol Dial Transplant</a></li>
<li id="ref-2">MedlinePlus Genetics. Nephronophthisis (via search summary). <a href="https://medlineplus.gov/genetics/condition/nephronophthisis" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Silent first decade and delayed diagnosis, childhood symptoms, anaemia as a presenting feature, imaging and testing strategy, age at end-stage disease", "<span class='warn'>Search summary</span>", "2020 review"],["Bland urinalysis and absent oedema and hypertension, the screening question, small kidneys, syndromic surveillance, no recurrence in the graft", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nphpcalc"]], "qc")}
` }
]
});
