/* Vesicoureteric reflux (VUR). NEW disease (batch N-84, 9 Dec 2026). UTI management: uti-child page.
   Sources read: Bhutan STG 2024 (no VUR section). NEML 2025: cotrimoxazole, nitrofurantoin 100 mg, oxybutynin 2.5 mg (DH).
   Merck Manual Professional, Vesicoureteral reflux (Oct 2026: prevalence ~1–2% of children; siblings 26–50%; 30–40% of infants and
   toddlers with UTI; congenital anomaly of ureterovesical junction; secondary to posterior urethral valves, obstruction, neurogenic
   bladder; no symptoms of its own — found after UTI, antenatal hydronephrosis or associated anomaly; grades I–V (International
   Reflux Study); mild I–II, moderate III, severe IV–V; ultrasound then VCUG; radionuclide cystogram or contrast voiding ultrasound
   alternatives; DMSA for scarring; ultrasound every 12 months, VCUG every 1–2 years; prophylaxis typically TMP-SMX at bedtime,
   nitrofurantoin at dinnertime or cephalexin twice daily — for severe VUR at all ages, grades III–V under 1 year, recurrent febrile
   UTI or significant bladder/bowel dysfunction; no consensus for mild–moderate; assess bladder/bowel dysfunction each visit —
   constipation prolongs VUR; mild–moderate often resolves over months–years; anticholinergics/mirabegron for high bladder
   pressure; endoscopic dextranomer/hyaluronic acid injection or ureteric reimplantation for recurrent infection, poor renal growth,
   scarring or bladder dysfunction; scarring can cause hypertension and renal dysfunction). Hassan & Abdiasis, Front Med 2026
   (PMC13824848): VUR in 1–2% of all children and about one-third imaged after a first UTI; scarring 2.8% after one febrile UTI,
   25.7% after two, 28.6% after three or more. Ali et al., Ann Med Surg 2026 (PMC13657542): reimplantation success 95–98%. */
registerPage({
id: "vesicoureteric-reflux",
title: "Vesicoureteric Reflux (VUR)",
subtitle: "Urine flows backwards from the bladder up the ureters toward the kidneys, because the valve where the ureter enters the bladder is too short. It causes no symptoms itself but makes kidney infections more likely, and repeated infections can scar a growing kidney. Most mild reflux disappears as children grow; the aims are to prevent febrile UTIs, treat constipation and voiding problems, and protect the kidneys.",
age: "Infants and children; siblings of affected children", specs: ["paeds", "surg"],
keywords: ["vesicoureteric reflux", "vesicoureteral reflux", "VUR", "reflux nephropathy", "renal scarring", "VCUG", "MCUG", "DMSA scan", "antenatal hydronephrosis", "febrile UTI child", "antibiotic prophylaxis UTI", "Deflux", "ureteric reimplantation", "bladder bowel dysfunction"],
related: ["uti-child", "constipation-child", "enuresis-child", "ckd-child", "htn-child", "aki-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About a third of young children imaged after a febrile UTI have reflux (Merck; Hassan 2026).${r(1)}${r(2)} Each extra febrile UTI raises the chance of kidney scarring — from 2.8% after one to 25.7% after two (Hassan 2026). Preventing the next infection is the main job.</p>
<div class="glance">
<div><h4>Common</h4><p>1–2% of children; 26–50% of siblings (Merck).</p></div>
<div><h4>Found by</h4><p>UTI work-up or antenatal hydronephrosis (Merck).</p></div>
<div><h4>Grades</h4><p>I–V; mild I–II, severe IV–V (Merck).</p></div>
<div><h4>Test</h4><p>Ultrasound, then VCUG; DMSA for scars (Merck).</p></div>
<div><h4>Prophylaxis</h4><p>Severe VUR, grade III–V &lt; 1 y, recurrent febrile UTI (Merck).</p></div>
<div><h4>Surgery</h4><p>Breakthrough UTIs, scarring (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on reflux. Cotrimoxazole and nitrofurantoin are on the NEML for prophylaxis (dose by paediatric formulary — see drug cards); oxybutynin 2.5 mg at district hospitals. VCUG and DMSA are done at the national referral hospital. In practice in Bhutan the most powerful protection is fast diagnosis and treatment of every febrile UTI in a child with reflux — teach parents to bring the child for a urine test with any unexplained fever — and treating constipation.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Cause (Merck)"], [
["Primary", "Short submucosal tunnel at ureterovesical junction (congenital)"],
["Secondary", "Posterior urethral valves, obstruction, neurogenic bladder, high bladder pressure"],
["Family", "Siblings 26–50%"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("VUR", [F.s("Short ureteric tunnel"), F.a, F.e("Urine refluxes on voiding"), F.a, F.e("Bacteria reach kidney — pyelonephritis"), F.a, F.b([["Repeated", F.e("Scarring → hypertension, CKD")], ["Growth", F.ok("Tunnel lengthens — reflux resolves")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Prophylaxis in mild–moderate VUR", "No consensus", "Individual; prompt UTI treatment"],
["Imaging after first UTI", "Ultrasound then VCUG when VUR suspected", "See UTI-child page for who to image"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Situation", "Detail (Merck)"], [
["Febrile UTI", "Infants: fever, vomiting, poor feeding"],
["Antenatal scan", "Hydronephrosis"],
["Older child", "Cystitis symptoms; voiding dysfunction"],
["Late", "Hypertension from scarring"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pelviureteric junction obstruction", "Dilated pelvis, no reflux on VCUG"],
["Posterior urethral valves", "Boys, poor stream, thick bladder"],
["Neurogenic bladder", "Spinal anomaly"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck)"], [
["Renal/bladder ultrasound", "Size, hydronephrosis, scars; yearly"],
["VCUG (MCUG)", "Diagnoses and grades reflux; repeat 1–2 yearly"],
["DMSA scan", "Scarring; new scars after febrile UTI"],
["Creatinine, BP", "Kidney function"]])}
` },

{ id: "staging", title: "VUR grade and prophylaxis helper", html: `
<p>Choose the grade and tick the features; the tool says the severity group and whether Merck advises continuous prophylaxis or surgery referral.</p>
<div class="calc" data-calc="vurplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Treat every febrile UTI promptly</b> (see UTI-child page).</li>
<li><b>Continuous prophylaxis</b>: severe VUR at any age, grades III–V under 1 year, recurrent febrile UTI, or significant bladder/bowel dysfunction — e.g. ${dr("cotrimoxazole")} at bedtime or nitrofurantoin at dinnertime (Merck).${r(1)}</li>
<li><b>Bladder and bowel dysfunction</b>: treat constipation, timed voiding (Merck).</li>
<li><b>Surgery</b>: endoscopic bulking injection or ureteric reimplantation (success 95–98%) for recurrent infections, poor kidney growth, scarring (Merck; Ali 2026).</li>
<li>Monitor: ultrasound yearly; blood pressure (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("cotrimoxazole"), "Prophylaxis at bedtime (Merck)", "Dose by weight — drug card"],
["Nitrofurantoin", "Prophylaxis at dinnertime (Merck)", "NEML 100 mg"],
["Cephalexin", "Prophylaxis twice daily (Merck)", ""],
["Oxybutynin", "High bladder pressure (Merck)", "NEML 2.5 mg (DH)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants &lt; 1 year, grade III–V", "Prophylaxis (Merck)"],
["Siblings", "26–50% affected (Merck)"],
["Toilet-trained children", "Ask about constipation, holding, wetting each visit (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-month-old, febrile UTI, VCUG grade IV", "Prophylaxis; DMSA; urology"],
["5-year-old grade II, constipated, second UTI", "Treat constipation; consider prophylaxis (recurrent)"],
["Breakthrough UTIs on prophylaxis", "Surgical referral (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Renal scarring", "2.8% after 1 febrile UTI, 25.7% after 2 (Hassan 2026)"],
["Hypertension", "Long-term (Merck)"],
["Chronic kidney disease", "Severe bilateral scarring"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Ultrasound every 12 months; VCUG every 1–2 years; BP and urine at each visit (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Primary vesicoureteric reflux on ultrasound", src: "images/vur-ultrasound.jpg", mod: "Bladder ultrasound", ctx: "Primary VUR", loc: "Bladder base and distal ureter", find: "A dilated distal ureter entering the bladder at an abnormal junction", interp: "A short tunnel at the ureterovesical junction allows reflux; ultrasound suggests it, VCUG confirms and grades it (Merck)", by: "Nevit Dilmen", page: "https://commons.wikimedia.org/wiki/File:Primary_VesicoUreteral_Reflux_(VUR).jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with VUR", [F.d("Grade IV–V, or III–V < 1 y, or recurrent febrile UTI?"), F.a, F.b([["Yes", F.e("Continuous prophylaxis")], ["No", F.e("Prompt UTI treatment; bowel/bladder care")]]), F.a, F.d("Breakthrough UTI or new scars?"), F.a, F.e("Endoscopic injection or reimplantation")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring constipation", "Prolongs VUR (Merck)", "Ask every visit"],
["Delayed UTI treatment", "Scarring", "Urine test with any fever"],
["Not checking BP", "Silent hypertension", "BP each visit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which test grades reflux?", "Voiding cystourethrogram (Merck).")}
${qa("Intern/MO", "Severe grades?", "IV and V (Merck).")}
${qa("Specialist", "Name two surgical options.", "Endoscopic bulking injection, ureteric reimplantation (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Vesicoureteral reflux. Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-renal-and-genitourinary-anomalies/vesicoureteral-reflux-vur" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Hassan I, Abdiasis AM. Recurrent and complicated urinary tract infections. Front Med 2026;13:2007051. PMC13824848. <a href="https://europepmc.org/article/PMC/PMC13824848" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Ali I, et al. Deflux injection versus ureteral reimplantation in pediatric VUR: a narrative review. Ann Med Surg 2026;88:6566–75. PMC13657542. <a href="https://europepmc.org/article/PMC/PMC13657542" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Oct 2026"],
["Prophylaxis mg/kg doses", "<span class='unv'>Not read</span>", "Sources give drugs, not doses"],
["Calculator", "<span class='pass'>Tested</span>", "vurplan"]], "qc")}` }
]
});
