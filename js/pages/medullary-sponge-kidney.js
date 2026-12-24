/* Medullary sponge kidney. NEW disease (batch N-96, 9 Dec 2026). Related: stones-adult, renal-tubular-acidosis, uti-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: hydrochlorothiazide listed; potassium citrate not found.
   Merck Manual Professional, Medullary sponge kidney (Apr 2025; read directly 9 Dec 2026: diffuse bilateral medullary cysts from
   abnormal pericalyceal terminal collecting ducts; cause unknown, variable genetic penetrance; most asymptomatic and undiagnosed;
   predisposes to stones (often with raised urinary calcium) and UTI — renal colic, haematuria, dysuria; benign, long-term prognosis
   excellent; obstruction may transiently reduce GFR; suspected with recurrent calculi/UTI or incidental medullary nephrocalcinosis and
   dilated contrast-filled collecting ducts; urinalysis shows incomplete distal RTA (overt acidosis rare) and reduced concentrating
   ability; CT confirms, IVU usable, ultrasound not helpful (cysts small and deep); treat only UTIs and recurrent stones — thiazide
   (eg hydrochlorothiazide 25 mg once daily), potassium citrate 30 mEq once daily, high fluid intake; low-sodium, normal-calcium,
   normal-protein diet).
   Tournebize C et al. Medullary sponge kidney: in-depth phenotyping. J Nephrol 2025 (PMC12630228, open access: pre-calyceal tubular
   dilatation, medullary cysts, recurrent nephrolithiasis, sometimes microcalculi in dilated tubules; hypercalciuria, hyperoxaluria,
   hypocitraturia with distal acidification defect; CKD considered unusual; impaired renal oxygenation on functional MRI). */
registerPage({
id: "medullary-sponge-kidney",
title: "Medullary Sponge Kidney",
subtitle: "A condition present from birth in which tiny tubes deep inside both kidneys are widened into small cysts, giving a 'sponge' look on scans. Most people never know they have it. When it shows itself, it is through repeated kidney stones, blood in the urine or urine infections. It is harmless to kidney function in the long run, and stones can often be reduced with plenty of fluids and simple tablets.",
age: "Any age; usually found in adults with stones", specs: ["neph", "uro", "medicine"],
keywords: ["medullary sponge kidney", "MSK", "medullary nephrocalcinosis", "recurrent kidney stones", "dilated collecting ducts", "incomplete distal RTA"],
related: ["stones-adult","renal-tubular-acidosis","uti-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent kidney stones, haematuria or urinary infections with medullary nephrocalcinosis = think medullary sponge kidney (Merck).${r(1)} CT confirms it; ultrasound is not helpful. Treatment is only for stones and infections: high fluid intake, a thiazide and potassium citrate, and a low-salt, normal-calcium diet. Prognosis is excellent (Merck); chronic kidney disease is unusual (Tournebize 2025).${r(2)}</p>
<div class="glance">
<div><h4>What</h4><p>Dilated medullary ducts.</p></div>
<div><h4>Shows as</h4><p>Stones, UTI, haematuria.</p></div>
<div><h4>Urine</h4><p>High calcium, low citrate.</p></div>
<div><h4>Test</h4><p>CT (or IVU).</p></div>
<div><h4>Prevent stones</h4><p>Fluids, thiazide, citrate.</p></div>
<div><h4>Outlook</h4><p>Excellent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Hydrochlorothiazide is on the NEML 2025; potassium citrate was not found. For anyone with repeated stones, a CT report of 'medullary nephrocalcinosis' should prompt this diagnosis — and plenty of fluids is the cheapest prevention.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Lesion", "Dilated pre-calyceal collecting ducts forming small medullary cysts, both kidneys (Merck; Tournebize 2025)"],
["Cause", "Unknown; variable genetic penetrance (Merck)"],
["Course", "Most asymptomatic, never diagnosed (Merck)"],
["Prognosis", "Benign; excellent long term (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Medullary sponge kidney", [F.s("Dilated collecting ducts (urine stasis)"), F.a, F.e("Hypercalciuria, hypocitraturia, distal acidification defect"), F.a, F.b([["Stones", F.e("Colic, haematuria")], ["Stasis", F.e("Urinary infections")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>No guideline conflict found. Merck notes thiazide and potassium citrate 'may' reduce stones — evidence is limited (Merck cites one cohort on potassium citrate).</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Renal colic from stones", "Merck"],
["Haematuria", "Merck"],
["Dysuria, recurrent UTI", "Merck"],
["Incidental medullary nephrocalcinosis on imaging", "Merck"],
["No symptoms (most)", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Primary distal renal tubular acidosis", "Overt acidosis, nephrocalcinosis — see renal-tubular-acidosis"],
["Other causes of stones", "See stones-adult"],
["Other cystic kidney disease", "Imaging pattern on CT"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["CT or IVU", "Medullary nephrocalcinosis, brush-like dilated ducts — confirms (Merck)"],
["Ultrasound", "Not helpful for diagnosis — cysts small and deep (Merck)"],
["Urinalysis, urine culture", "Infection; incomplete distal RTA, poor concentration (Merck)"],
["24-hour urine calcium, citrate, oxalate", "Stone risk (Tournebize 2025)"],
["Creatinine", "Transient fall in GFR with obstruction (Merck)"]])}
` },

{ id: "staging", title: "Sponge kidney helper", html: `
<p>Tick findings; the tool suggests when to suspect MSK and how to prevent stones (Merck).</p>
<div class="calc" data-calc="mskplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>No treatment if there are no symptoms (Merck).${r(1)}</li>
<li><b>Stones</b>: high fluid intake; ${dr("hydrochlorothiazide")} 25 mg once daily and potassium citrate 30 mEq once daily may reduce stone formation (Merck).</li>
<li>Diet: low sodium, normal calcium, normal protein (Merck).</li>
<li><b>UTI</b>: treat each infection (Merck); see uti-adult.</li>
<li>Obstructing stones: urology as for any stone — see stones-adult.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source"], [
[dr("hydrochlorothiazide"), "25 mg orally once daily", "Merck (1 source)"],
["Potassium citrate", "30 mEq orally once daily", "Merck (1 source)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Recurrent stone formers", "Main group diagnosed (Merck)"],
["Asymptomatic, incidental finding", "Reassure; no treatment (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 35, third kidney stone; CT: bilateral medullary calcification", "MSK — fluids, thiazide, citrate, diet"],
["Incidental medullary nephrocalcinosis, no symptoms", "Reassure"],
["Recurrent UTIs and haematuria, normal ultrasound", "CT — ultrasound misses MSK (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Recurrent stones, obstruction", "Merck"],
["Urinary infection", "Merck"],
["Transient fall in GFR with obstruction", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review stone episodes and urine infections; repeat urine stone-risk tests when adjusting prevention (Tournebize 2025).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Medullary sponge kidney on ultrasound", src: "images/msk-us.jpg", mod: "Renal ultrasound", ctx: "Medullary sponge kidney", loc: "Left kidney", find: "Bright (hyperechoic) medullary pyramids in a spongy pattern from nephrocalcinosis (uploader's description)", interp: "Medullary nephrocalcinosis — confirm MSK with CT (Merck)", by: "Mohamed El-Sawi and Abdul-Rahman Shahein (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Medullary_sponge_kidney.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent stones / UTI / haematuria", [F.s("CT (or IVU)"), F.a, F.d("Medullary nephrocalcinosis, dilated ducts?"), F.a, F.b([["Yes", F.e("MSK: fluids, thiazide, citrate, diet; treat UTIs")], ["No", F.ok("Other stone work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Relying on ultrasound", "MSK missed", "CT (Merck)"],
["Treating asymptomatic MSK", "No benefit", "Treat only stones/UTI (Merck)"],
["Low-calcium diet", "Not advised", "Normal calcium, low sodium (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is dilated in MSK?", "Pre-calyceal terminal collecting ducts (Merck).")}
${qa("Intern/MO", "Best test?", "CT; ultrasound is not helpful (Merck).")}
${qa("Specialist", "Typical tubular defect?", "Incomplete distal RTA with hypercalciuria and hypocitraturia (Merck; Tournebize 2025).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Medullary Sponge Kidney. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/cystic-kidney-disease/medullary-sponge-kidney" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Tournebize C, et al. Medullary sponge kidney: in-depth phenotyping for a better understanding of functional and structural abnormalities. J Nephrol 2025. <a href="https://europepmc.org/article/PMC/PMC12630228" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; HCTZ on NEML"],
["Merck + Tournebize 2025", "<span class='pass'>Read directly</span>", ""],
["HCTZ and citrate doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "mskplan"]], "qc")}` }
]
});
