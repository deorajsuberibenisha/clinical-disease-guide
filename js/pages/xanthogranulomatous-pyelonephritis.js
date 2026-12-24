/* Xanthogranulomatous pyelonephritis — NEW (batch N-295, 22 Dec 2026). Related: stones-adult, uti-adult, bladder-kidney-cancer, renal-cell-carcinoma, hydronephrosis-adult, sepsis-adult, fever-unknown-origin, aki-adult, ckd-adult, haematuria-adult. Sources (search summaries): PMC8434833 (XGP rare chronic granulomatous; staghorn stones commonest association; inflammation not complete obstruction; nephrectomy commonest treatment, laparoscopic growing); PMC10961261 Ir Med J 2023 (11 patients, urolithiasis 100%, staghorn 91%); PMC6312122 (bear paw sign); MDPI Diagnostics 2023 CT staging; Radiol Med review (focal XGP mimics RCC; concomitant RCC in 2/6); PMC6206370 (biopsy focal lesions); Urology Annals 2022 (fever, perinephric involvement predict poor outcome). Organisms and demographics recalled, marked. Calculator: xgpcalc. */
registerPage({
id: "xanthogranulomatous-pyelonephritis",
title: "Xanthogranulomatous pyelonephritis",
subtitle: "A rare chronic granulomatous destructive renal infection in which lipid-laden macrophages (xanthoma cells) replace renal parenchyma. It is strongly associated with staghorn calculi, present in up to 91–100% of cases in some series (via search summary), and with chronic obstruction and recurrent UTI. It is more common in middle-aged women and people with diabetes. Organisms are usually Proteus and E. coli (recalled). Destruction results mainly from chronic inflammation and macrophage infiltration rather than complete obstruction (via search summary). Clinical: flank pain, recurrent fever, malaise, weight loss, flank mass, pyuria, anaemia and raised inflammatory markers. It may form a fistula (renocutaneous, renocolic), perinephric abscess or psoas abscess. Imaging: contrast CT is the main modality. The \"bear paw\" sign (dilated calyces filled with low-density debris around a central stone in an enlarged non-functioning kidney), perinephric fat stranding, abscess or fistula (via search summary). DMSA shows a non-functioning kidney. Focal XGP mimics renal cell carcinoma, and concomitant RCC has been reported; biopsy focal lesions to avoid unnecessary total nephrectomy. Definitive diagnosis is histological. Management: Antibiotics guided by culture; Drain abscesses or obstruction (nephrostomy) to optimise; Nephrectomy (open or increasingly laparoscopic) for diffuse disease; nephron-sparing surgery for focal disease; Fever and perinephric involvement on CT predict poor outcome (via search summary); Prevention: early treatment of staghorn stones;",
age: "Adults (women, diabetes); rarely children", specs: ["uro","id"],
keywords: ["xanthogranulomatous pyelonephritis","XGP staghorn calculus","bear paw sign CT kidney","non-functioning kidney chronic infection","Proteus E. coli recurrent UTI","lipid-laden macrophages xanthoma cells","renal cell carcinoma mimic","nephrectomy laparoscopic XGP","perinephric abscess psoas abscess","renocutaneous fistula","diabetes women flank mass","nephrostomy drainage"],
related: ["stones-adult","uti-adult","bladder-kidney-cancer","renal-cell-carcinoma","hydronephrosis-adult","sepsis-adult","fever-unknown-origin","aki-adult","ckd-adult","haematuria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A diabetic woman with a staghorn stone, recurrent UTIs, flank pain, weight loss and an enlarged non-functioning kidney with a "bear paw" CT appearance has xanthogranulomatous pyelonephritis until proven otherwise — give culture-directed antibiotics, drain abscesses or obstruction, and plan nephrectomy (nephron-sparing or biopsy for focal disease, which can mimic or coexist with renal cancer).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Stone</h4><p>Staghorn.</p></div>
<div><h4>CT</h4><p>Bear paw.</p></div>
<div><h4>Kidney</h4><p>Non-functioning.</p></div>
<div><h4>Mimic</h4><p>RCC.</p></div>
<div><h4>Treat</h4><p>Nephrectomy.</p></div>
<div><h4>Poor</h4><p>Fever, perinephric.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Neglected staghorn stones are a risk factor in Bhutan where stone surgery may be delayed — patients with chronic flank pain, weight loss and recurrent UTI need CT at JDWNRH; urology can perform nephrectomy locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, destructive renal infection ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic obstruction + infection → macrophage-driven granulomatous destruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Laparoscopic vs open; role of partial nephrectomy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Flank pain, fever, weight loss, mass, fistula.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>RCC, renal TB, malakoplakia, renal abscess, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine culture, FBC, CRP, creatinine, CT, DMSA, biopsy if focal.</li></ul>
` },

{ id: "staging", title: "XGP assessment tool", html: `
<p>Tick features: the tool estimates likelihood and plan.</p>
<div class="calc" data-calc="xgpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics, drainage, nephrectomy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")}; ${dr("cefuroxime")}; ${dr("meropenem")}; per culture.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: optimise glucose pre-surgery.</li><li>Children: focal forms more common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Staghorn + non-functioning kidney + fever", "Antibiotics, nephrostomy/drain, then nephrectomy"],["Focal renal mass with inflammation", "Biopsy — XGP vs RCC"],["Discharging flank sinus", "Renocutaneous fistula — surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Abscess, fistula, sepsis, contralateral stone disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Contralateral kidney and stone prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Staghorn + recurrent UTI + flank pain", [F.s("Contrast CT"), F.a, F.d("Enlarged non-functioning kidney/bear paw?"), F.b([["Yes", F.e("XGP — antibiotics, drain, nephrectomy")], ["No", F.e("Stone/infection management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics only", "Progression", "Image"],["Assuming RCC", "Wrong surgery", "Consider XGP"],["Ignoring staghorn stones", "XGP risk", "Treat early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated stone?", "Staghorn calculus.")}
${qa("Intern/MO", "CT sign?", "Bear paw.")}
${qa("Specialist", "Usual treatment?", "Nephrectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">XGP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8434833/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">XGP 12-year series (Ir Med J 2023) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10961261/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">XGP imaging review (Radiol Med) (via search summary). <a href="https://link.springer.com/article/10.1007/s11547-020-01315-7" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Stones, CT, RCC mimic, surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Organisms, demographics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "xgpcalc"]], "qc")}
` }
]
});
