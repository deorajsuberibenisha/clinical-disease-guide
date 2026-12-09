/* Alport syndrome (hereditary nephritis). NEW disease (batch N-94, 9 Dec 2026). Related: ckd-child, glomerular-adult, hearing-loss, cataract.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: enalapril 5 mg, losartan 25/50 mg listed.
   Merck Manual Professional, Alport syndrome (Feb 2026, read directly 9 Dec 2026: genetically heterogeneous; nephritic syndrome —
   haematuria, proteinuria, hypertension, eventual CKD — often with sensorineural deafness, less commonly eye findings; type IV collagen
   mutation; mostly X-linked, also autosomal recessive and rarely dominant; X-linked juvenile form CKD at 20–30 years, adult form > 30;
   high-frequency hearing loss, may not be noticed in early childhood; eye — cataract (commonest), anterior lenticonus, spherophakia,
   nystagmus, retinitis pigmentosa, blindness, usually late teens; heterozygous women milder; autosomal dominant CKD typically ≥ 45 years;
   rarely polyneuropathy, thrombocytopenia; diagnosis — creatinine, urinalysis (dysmorphic RBCs, protein, casts), kidney biopsy with type IV
   collagen immunostaining or EM (lamina densa disorganisation), skin biopsy, genetic testing; nephrotic syndrome rare; treatment as CKD;
   early ACE inhibitor or ARB slows progression; transplantation successful but anti-GBM disease may occur in graft, usually males;
   genetic counselling; hearing aids).
   MedlinePlus Genetics, Alport syndrome (read directly: ~1 in 50 000 newborns; COL4A3, COL4A4, COL4A5; about two-thirds X-linked COL4A5;
   ~15% autosomal recessive; autosomal dominant 20–30%; eye abnormalities seldom lead to vision loss). */
registerPage({
id: "alport-syndrome",
title: "Alport Syndrome",
subtitle: "An inherited kidney disease caused by faulty type IV collagen — a building block of the kidney's filters, the inner ear and the eye. It starts with blood in the urine in childhood and slowly leads to kidney failure, often with hearing loss and sometimes eye changes. Boys are usually more severely affected. Starting a blood-pressure tablet (ACE inhibitor or ARB) early slows the damage.",
age: "Children and young adults; families", specs: ["neph", "paeds", "medicine"],
keywords: ["Alport syndrome", "hereditary nephritis", "haematuria deafness", "COL4A5", "type IV collagen", "anterior lenticonus", "X-linked kidney disease", "familial haematuria", "thin basement membrane"],
related: ["ckd-child", "glomerular-adult", "hearing-loss", "cataract"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Haematuria plus hearing loss, an eye abnormality, or a family history of kidney failure = think Alport syndrome (Merck).${r(1)} Confirm with kidney or skin biopsy (type IV collagen staining) or genetic testing. Start an ACE inhibitor or ARB early — it slows progression (Merck). Offer genetic counselling to the family.</p>
<div class="glance">
<div><h4>Frequency</h4><p>~1 in 50 000 births.</p></div>
<div><h4>Inheritance</h4><p>~⅔ X-linked (COL4A5).</p></div>
<div><h4>Kidney</h4><p>Haematuria → CKD.</p></div>
<div><h4>Ear</h4><p>High-tone deafness.</p></div>
<div><h4>Eye</h4><p>Lenticonus, cataract.</p></div>
<div><h4>Treat</h4><p>ACEi/ARB early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Enalapril and losartan are on the NEML 2025, so early kidney protection can be given locally once the diagnosis is made. Biopsy with collagen staining and genetic testing need referral. A child with persistent haematuria should have hearing checked and family history taken.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Form", "Detail"], [
["X-linked (COL4A5)", "About two-thirds (MedlinePlus); males: CKD at 20–30 y (juvenile) or > 30 y (adult) (Merck)"],
["Autosomal recessive (COL4A3/COL4A4)", "~15% (MedlinePlus); like X-linked disease in males (Merck)"],
["Autosomal dominant", "20–30% (MedlinePlus); CKD typically ≥ 45 y (Merck)"],
["Women with X-linked disease", "Usually milder, slower (Merck)"]])}
<p>About 1 in 50 000 newborns (MedlinePlus).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Alport", [F.s("COL4A3/4/5 variant"), F.a, F.e("Faulty type IV collagen"), F.a, F.b([["Kidney", F.e("Basement membrane splits → haematuria → CKD")], ["Ear", F.e("High-frequency deafness")], ["Eye", F.e("Lenticonus, cataract")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree on features. Percentages for each inheritance pattern are from MedlinePlus; Merck describes X-linked as most common.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Microscopic haematuria; episodes of visible haematuria", "Merck"],
["Proteinuria, hypertension, then CKD", "Merck"],
["Sensorineural hearing loss, high frequencies — may be missed in early childhood", "Merck"],
["Cataract, anterior lenticonus, retinal changes (late teens)", "Merck"],
["Rarely polyneuropathy, low platelets", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Thin basement membrane disease", "Haematuria without progression — genetics/biopsy (Merck)"],
["IgA nephropathy", "Visible haematuria with infections — see glomerular-adult"],
["Post-infectious glomerulonephritis", "Recent throat/skin infection; resolves"],
["Other causes of CKD in children", "See ckd-child"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Urinalysis and microscopy", "Dysmorphic red cells, protein, casts (Merck)"],
["Creatinine, urine protein:creatinine", "Kidney function (Merck)"],
["Audiogram", "High-frequency hearing loss (Merck)"],
["Slit-lamp eye examination", "Lenticonus, cataract (Merck)"],
["Kidney biopsy — collagen IV staining, EM", "Confirms (Merck)"],
["Skin biopsy", "Collagen IV staining (Merck)"],
["Genetic testing COL4A3/4/5", "Confirms; family testing (Merck; MedlinePlus)"]])}
` },

{ id: "staging", title: "Alport suspicion helper", html: `
<p>Tick findings; the tool shows when to suspect Alport syndrome and what to do (Merck).</p>
<div class="calc" data-calc="alportplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Early ACE inhibitor or ARB</b> slows progression (Merck).${r(1)}</li>
<li>Otherwise manage as for any chronic kidney disease — see ckd-child (Merck).</li>
<li><b>Kidney transplant</b> works well; anti-GBM disease can occur in the graft, usually in males (Merck).</li>
<li>Hearing aids; eye care (Merck).</li>
<li>Genetic counselling (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
[dr("enalapril"), "ACE inhibitor — early renin-angiotensin blockade", "Merck; NEML"],
[dr("losartan"), "ARB — alternative", "Merck; NEML"]])}
<p class="small">Doses as for CKD/hypertension in the drug monographs.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Boys with X-linked disease", "Most severe; CKD in 20s (Merck)"],
["Women with X-linked disease", "Usually milder, slower (Merck)"],
["Transplant recipients (male)", "Watch for anti-GBM disease (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Boy, 8, microscopic haematuria; uncle on dialysis", "Audiogram, eye exam, genetic test; early ACEi/ARB (Merck)"],
["Teen with haematuria and hearing aid", "Suspect Alport — biopsy or genetics"],
["Mother of affected boy, haematuria", "Carrier — monitor protein, BP, creatinine"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Chronic kidney disease, kidney failure", "Merck"],
["Deafness", "Merck"],
["Lens problems, cataract", "Merck"],
["Anti-GBM disease after transplant", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular urine protein, blood pressure and kidney function; hearing and eye checks (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Anterior lenticonus in Alport syndrome", src: "images/alport-lenticonus.jpg", mod: "Slit-lamp photograph", ctx: "Alport syndrome", loc: "Right eye, lens", find: "Through the dilated pupil the front surface of the lens bulges forward as a cone-shaped protrusion seen in the slit beam", interp: "Anterior lenticonus — an eye sign of Alport syndrome (Merck)", by: "Ammar Al-Mahmood (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Anterior_lenticonus.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent haematuria", [F.d("Hearing/eye problem or family CKD?"), F.a, F.b([["Yes", F.e("Suspect Alport: biopsy or genetics")], ["No", F.s("Usual haematuria work-up")]]), F.a, F.s("Proteinuria/BP → ACEi or ARB"), F.a, F.ok("CKD care; transplant; family counselling")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring 'benign' family haematuria", "Missed Alport", "Ask about deafness, dialysis in family"],
["Late ACEi", "Faster progression", "Start early (Merck)"],
["Not testing hearing in childhood", "Loss may be unnoticed", "Audiogram (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which protein is faulty?", "Type IV collagen (Merck).")}
${qa("Intern/MO", "Classic eye sign?", "Anterior lenticonus (Merck).")}
${qa("Specialist", "Post-transplant risk?", "Anti-GBM disease in the graft, usually males (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Alport syndrome (Feb 2026). <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/glomerular-disorders/alport-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics. Alport syndrome. <a href="https://medlineplus.gov/genetics/condition/alport-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; enalapril, losartan on NEML"],
["Merck + MedlinePlus", "<span class='pass'>Read directly</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "alportplan"]], "qc")}` }
]
});
