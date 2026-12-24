/* Renal papillary necrosis — NEW (batch N-329, 22 Dec 2026). Related: haematuria-adult, uti-adult, diabetic-kidney-disease, sickle-cell-disease, nsaid-overdose, stones-adult, hydronephrosis-adult, xanthogranulomatous-pyelonephritis, genitourinary-tuberculosis, upper-tract-urothelial-carcinoma. Sources (search summaries): Renal papillary necrosis overviews (Radiopaedia POSTCARDS mnemonic; PMC5453664 — causes, ischaemia of papillae, ≥ 2 factors; flank pain, haematuria, pyuria, sloughed tissue; CT fornix streaking almost diagnostic, ring sign, lobster claw; calcification in analgesic cases; treat cause, fluids, antibiotics, stent for obstruction; diabetes/age worse prognosis); eMedicine radiology; MedlinePlus; Biomedicines 2022. NSAID cessation, CKD progression, emergency infected obstruction recalled, marked. Calculator: rpncalc. */
registerPage({
id: "renal-papillary-necrosis",
title: "Renal papillary necrosis",
subtitle: "Ischaemic necrosis of the renal medullary papillae, which have a vulnerable blood supply (via search summary). Causes (via search summary; \"POSTCARDS\"): pyelonephritis, obstruction, sickle cell disease/trait, TB, cirrhosis, analgesics or alcohol, renal vein thrombosis, diabetes, systemic vasculitis; often two or more together. Features (via search summary): flank pain, haematuria, pyuria, passed tissue, colic from a sloughed papilla. Imaging (via search summary): contrast CT/urography shows fornix contrast streaking, the \"egg-in-cup\"/ring sign and \"lobster claw\"; calcification in analgesic cases. Management (via search summary): Treat the cause, supportive care, fluids, antibiotics for infection; Stent for obstruction; Worse outcome with diabetes and older age; Recalled: stop NSAIDs; it may progress to CKD; emphysematous or obstructed infected kidney is an emergency.",
age: "Adults; diabetes, sickle cell, analgesic overuse", specs: ["neph","uro"],
keywords: ["renal papillary necrosis","POSTCARDS causes","sloughed papilla ureteric colic","analgesic nephropathy NSAID","sickle cell haematuria","diabetes pyelonephritis papillary necrosis","ring sign CT urography","egg in cup sign","lobster claw contrast","obstruction ureteric stent","haematuria flank pain pyuria","tissue passed in urine"],
related: ["haematuria-adult","uti-adult","diabetic-kidney-disease","sickle-cell-disease","nsaid-overdose","stones-adult","hydronephrosis-adult","xanthogranulomatous-pyelonephritis","genitourinary-tuberculosis","upper-tract-urothelial-carcinoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Flank pain, haematuria and pyuria — sometimes with passed tissue or colic — in a person with diabetes, sickle cell disease, analgesic overuse or pyelonephritis suggests renal papillary necrosis: image with contrast CT, treat infection, relieve obstruction (stent), stop NSAIDs and manage the underlying cause.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Causes</h4><p>POSTCARDS.</p></div>
<div><h4>Symptom</h4><p>Pain, haematuria.</p></div>
<div><h4>Clue</h4><p>Passed tissue.</p></div>
<div><h4>Imaging</h4><p>Ring sign.</p></div>
<div><h4>Treat</h4><p>Cause, stent.</p></div>
<div><h4>Stop</h4><p>NSAIDs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, diabetes and over-the-counter analgesic use are common; CT is available at JDWNRH; ureteric stenting may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often found on imaging or autopsy; underdiagnosed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Medullary hypoxia, reduced prostaglandin vasodilation, sickling, infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Imaging protocols.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Colic, fever, haematuria, AKI if bilateral/obstructed.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stones, UTUC, clot, TB, pyelonephritis alone.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis, culture, sieve urine (histology), renal function, CT urography.</li></ul>
` },

{ id: "staging", title: "RPN tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="rpncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; decompress.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")}; ${dr("gentamicin")} (care in CKD); paracetamol rather than NSAIDs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Sickle cell: hydration, haematology.</li><li>Diabetes: aggressive infection control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever + obstruction + sloughed papilla", "Urgent decompression + antibiotics"],["Chronic NSAID user with CKD", "Stop NSAIDs; nephrology"],["Bilateral necrosis, AKI", "Nephrology, stents"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstruction, urosepsis, CKD, recurrent episodes.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal function; avoid nephrotoxins.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Flank pain + haematuria + risk factor", [F.s("CT urography; culture"), F.a, F.d("Obstruction/infection?"), F.b([["Yes", F.e("Stent + antibiotics")], ["No", F.e("Treat cause; stop NSAIDs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled stone", "Missed cause", "Sieve urine"],["Continuing NSAIDs", "Progression", "Stop"],["Delayed decompression", "Sepsis", "Urgent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mnemonic?", "POSTCARDS.")}
${qa("Intern/MO", "CT sign?", "Ring (egg-in-cup) sign.")}
${qa("Specialist", "Why papillae?", "Vulnerable blood supply.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Papillary necrosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5453664/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Radiopaedia RPN mnemonic (via search summary). <a href="https://www.radiopaedia.org/articles/renal-papillary-necrosis-mnemonic?lang=us" target="_blank" rel="noopener">Radiopaedia</a></li>
<li id="ref-3">MedlinePlus papillary necrosis (via search summary). <a href="https://medlineplus.gov/ency/article/000488.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, imaging, management", "<span class='warn'>Search summary</span>", "Reviews"],["NSAID, CKD", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rpncalc"]], "qc")}
` }
]
});
