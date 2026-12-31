/* Thin basement membrane nephropathy (heterozygous COL4A3/COL4A4) — NEW (batch N-424, 22 Dec 2026). Related: alport-syndrome, haematuria-adult, haematuria-child, iga-nephropathy, loin-pain-haematuria-syndrome, proteinuria-approach, ckd-adult, htn-adult, genetic-counselling, dent-disease. Sources (search summaries): Savige et al. 2022 review (PMC9458992 — ESKF 14–30%, bias, hearing/eye uncommon, other causes); NHS Genomics Education Alport and TBMN (lifetime ESKD up to 20%, proteinuria signal, higher risk if genomic finding, TBMN vs heterozygosity); PMC10577321; Heterozygous COL4A3/COL4A4 — hidden part of iceberg; Melbourne repository; systematic review (PMC7769542 — high global CKD risk); PMC6224634, PMC4377753, PMC9901899; TBMN review 2003 (PubMed 12969134 — benign course, specific mutations). Prevalence, clinical pattern, GBM thickness, nomenclature, differential, follow-up schedule, RAAS thresholds, family screening, donation caution recalled, marked. Calculator: tbmncalc. */
registerPage({
id: "thin-basement-membrane-nephropathy",
title: "Thin basement membrane nephropathy (heterozygous COL4A3/COL4A4)",
subtitle: "Reviews and expert guidance (via search summary): ESKF estimated 14–30% with heterozygous pathogenic COL4A3/COL4A4 variants (hospital-based, biased to severe); hearing loss and eye defects uncommon; UK genomics — lifetime ESKD risk up to 20%, usually later life (vs > 90% X-linked males); systematic review — high global risk of severe CKD over long follow-up (ascertainment bias possible); older view — minimal proteinuria, normal function, benign course with family history of haematuria; proteinuria signals progression; risk higher when found on genomic testing for renal disease; other causes of damage — secondary FSGS, IgA nephropathy, hypertension, diabetes, obesity, smoking, nephrotoxins; TBMN on EM not synonymous with heterozygosity, management similar; specific variants associated with risk. Recalled: common (~1% of population); persistent isolated glomerular (dysmorphic) microscopic haematuria, episodic macroscopic haematuria with infections; family history of haematuria (autosomal dominant); renal biopsy EM — GBM thickness < 250 nm (adult); now often termed \"autosomal dominant Alport spectrum\"; differential — IgA nephropathy (synpharyngitic haematuria, mesangial IgA), X-linked Alport (males — hearing loss, lenticonus, progressive), urological causes (stones, tumour — investigate visible haematuria/age > 40), loin pain haematuria; follow-up — annual BP, urine ACR, eGFR; ACE inhibitor/ARB if proteinuria (ACR > 30 mg/mmol or lower thresholds) or hypertension; avoid nephrotoxins; family screening (urinalysis); kidney donation caution for affected relatives.",
age: "Children and adults", specs: ["neph","paeds","medicine"],
keywords: ["thin basement membrane nephropathy","thin basement membrane disease","benign familial haematuria","persistent microscopic haematuria family","col4a3 col4a4 heterozygous","autosomal dominant alport","isolated glomerular haematuria","microscopic haematuria normal kidney function"],
related: ["alport-syndrome","haematuria-adult","haematuria-child","iga-nephropathy","loin-pain-haematuria-syndrome","proteinuria-approach","ckd-adult","htn-adult","genetic-counselling","dent-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent microscopic (dysmorphic) haematuria with normal kidney function, little or no protein and often a family history of blood in the urine suggests thin basement membrane nephropathy (heterozygous COL4A3/COL4A4 — autosomal dominant Alport spectrum); exclude urological causes in older patients and look for IgA nephropathy or X-linked Alport, then monitor blood pressure, urine albumin and eGFR at least yearly for life, start an ACE inhibitor/ARB if protein or hypertension appears, and screen relatives — long-term kidney failure risk is real (up to ~20%).${r(1,2)}</p>
<div class="glance">
<div><h4>Urine</h4><p>Microscopic blood.</p></div>
<div><h4>Family</h4><p>Often positive.</p></div>
<div><h4>Gene</h4><p>COL4A3/4.</p></div>
<div><h4>Watch</h4><p>Proteinuria.</p></div>
<div><h4>Risk</h4><p>ESKD ≤ 20%.</p></div>
<div><h4>Treat</h4><p>ACEi/ARB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, persistent microscopic haematuria found on dipstick should be confirmed on microscopy and followed with yearly BP, urine ACR and creatinine; start ${dr("enalapril")} or ${dr("losartan")} if proteinuria or hypertension develops; refer to nephrology at JDWNRH if protein rises or eGFR falls ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common (~1% of people) inherited cause of haematuria (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>One faulty COL4A3 or COL4A4 allele produces a thin, fragile glomerular basement membrane that leaks red cells; over decades some develop podocyte injury, FSGS and CKD.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benign vs significant long-term risk (selection bias).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Persistent microscopic haematuria; episodic visible haematuria.</li><li>Usually normal BP and function initially.</li><li>Family members with haematuria.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["IgA nephropathy", "Visible haematuria with infections, mesangial IgA"],["X-linked Alport", "Males progressive, hearing loss, lenticonus"],["Urological cause", "Non-glomerular RBCs, age &gt; 40, smoker"],["Loin pain haematuria", "Severe loin pain"],["Post-infectious GN", "Recent infection, low C3"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine microscopy (dysmorphic RBCs), ACR, eGFR, BP.</li><li>Family urinalysis; genetic testing (COL4A3/4/5).</li><li>Biopsy if proteinuria/declining function; urology if visible haematuria/age &gt; 40.</li></ul>
` },

{ id: "staging", title: "TBMN tool", html: `
<p>Enter ACR and eGFR: the tool stratifies risk.</p>
<div class="calc" data-calc="tbmncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Annual BP, ACR, eGFR.${r(1,2)}</li><li>Proteinuria/hypertension: ${dr("enalapril")} or ${dr("losartan")}.</li><li>Avoid nephrotoxins (NSAIDs), smoking; healthy weight.</li><li>Genetic counselling; caution as living donor.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid regular NSAIDs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: monitor BP and protein.</li><li>Children: annual urine and BP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Relative wants to donate kidney", "Genetic test; caution if carrier"],["New proteinuria", "RAAS blockade, nephrology, biopsy"],["Visible haematuria in 55-year-old smoker", "Urology to exclude cancer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Proteinuria, hypertension, CKD/ESKD (minority).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent microscopic haematuria", [F.s("Microscopy, ACR, eGFR, BP"), F.a, F.d("Glomerular, normal function, family history?"), F.b([["Yes", F.e("TBMN likely: yearly monitoring")], ["No", F.e("Urology/other GN work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it benign and discharging", "Missed progression", "Yearly checks"],["Skipping urology in older patients", "Missed cancer", "Age/risk-based work-up"],["Not screening family", "Missed relatives", "Family urinalysis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main sign?", "Persistent microscopic haematuria.")}
${qa("Intern/MO", "Marker of progression?", "Proteinuria.")}
${qa("Specialist", "Genes?", "Heterozygous COL4A3/COL4A4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Heterozygous COL4A3/COL4A4 variants and kidney outcomes review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9458992" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NHS Genomics Education. Alport syndrome and TBMN (via search summary). <a href="https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/alport-syndrome-and-thin-basement-membrane-nephropathy/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ESKD risk, proteinuria signal, other causes", "<span class='warn'>Search summary</span>", "Reviews"],["Prevalence, EM thickness, follow-up schedule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbmncalc"]], "qc")}
` }
]
});
