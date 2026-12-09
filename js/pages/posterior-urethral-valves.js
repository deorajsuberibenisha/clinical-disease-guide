/* Posterior urethral valves (PUV). NEW disease (batch N-85, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). Merck Manual Professional, Urethral anomalies (Oct 2026: often diagnosed on routine
   prenatal ultrasound — severe bilateral hydroureteronephrosis or oligohydramnios; severe obstruction reduces amniotic fluid —
   lung hypoplasia, pulmonary hypertension, respiratory failure; severe cases perinatal death; postnatal suspicion often from
   abnormal stream — confirm by urgent VCUG; sequelae: hesitancy, poor stream, UTI, overflow incontinence, myogenic bladder
   dysfunction, VUR, upper tract damage, renal insufficiency; surgery, usually endoscopic valve ablation, at diagnosis to prevent
   renal deterioration; temporary vesicostomy if ablation not feasible; occasionally with patent urachus). Merck VUR (Oct 2026):
   secondary VUR from posterior urethral valves. */
registerPage({
id: "posterior-urethral-valves",
title: "Posterior Urethral Valves",
subtitle: "Flaps of tissue in the urethra of some baby boys block urine leaving the bladder. The back-pressure swells both kidneys and can damage them before birth — often seen on a pregnancy scan as two swollen kidneys and little amniotic fluid. After birth, a boy with a weak dribbling stream, a palpable bladder or a urine infection needs an urgent bladder X-ray (VCUG). The valves are cut through a scope, but the kidneys and bladder need lifelong follow-up.",
age: "Boys; antenatal, newborn, infancy", specs: ["paeds", "neo", "surg", "neph"],
keywords: ["posterior urethral valves", "PUV", "bladder outlet obstruction boy", "antenatal hydronephrosis", "bilateral hydronephrosis", "oligohydramnios", "poor urinary stream infant", "VCUG", "valve ablation", "vesicostomy", "valve bladder"],
related: ["vesicoureteric-reflux", "uti-child", "ckd-child", "aki-child", "antenatal-care"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby boy with bilateral hydronephrosis, a thick distended bladder or a weak stream has posterior urethral valves until an urgent VCUG says otherwise. Ablation is done at diagnosis to protect the kidneys (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Boys only.</p></div>
<div><h4>Antenatal</h4><p>Bilateral hydroureteronephrosis, oligohydramnios (Merck).</p></div>
<div><h4>After birth</h4><p>Poor stream, UTI, retention (Merck).</p></div>
<div><h4>Test</h4><p>Urgent VCUG (Merck).</p></div>
<div><h4>Treat</h4><p>Endoscopic ablation or vesicostomy (Merck).</p></div>
<div><h4>Long term</h4><p>Bladder dysfunction, kidney failure risk (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Antenatal scans in Bhutan increasingly detect hydronephrosis — a male fetus with bilateral hydronephrosis and reduced liquor should be delivered where a paediatrician is available and referred to the national referral hospital for ultrasound and VCUG. Before transfer, check creatinine and electrolytes, treat any UTI, and discuss urgent bladder drainage with the receiving surgeon.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["What", "Obstructing urethral membranes in boys"],
["Severity", "Range from perinatal death (lung hypoplasia) to mild stream problems"],
["Associated", "VUR, patent urachus (occasionally)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("PUV", [F.s("Valves block urethra"), F.a, F.e("High bladder pressure, thick bladder"), F.a, F.e("Reflux and back-pressure on both kidneys"), F.a, F.b([["Fetus", F.e("Low amniotic fluid → small lungs")], ["Child", F.e("UTI, CKD, bladder dysfunction")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Timing of surgery", "At diagnosis, to prevent renal deterioration", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Time", "Features (Merck)"], [
["Antenatal", "Bilateral hydroureteronephrosis, oligohydramnios"],
["Newborn", "Respiratory distress (lung hypoplasia) in severe cases"],
["Infancy/childhood", "Hesitancy, weak stream, UTI, overflow incontinence"],
["Late", "Renal insufficiency"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bilateral PUJ obstruction", "Normal bladder"],
["High-grade primary VUR", "Normal urethra on VCUG"],
["Neurogenic bladder", "Spinal anomaly"],
["Prune belly syndrome", "Lax abdominal wall, undescended testes"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Ultrasound kidneys and bladder", "Hydronephrosis, thick bladder"],
["VCUG", "Confirms — urgent (Merck)"],
["Creatinine, electrolytes", "Renal function"],
["Urine culture", "Infection"]])}
` },

{ id: "staging", title: "PUV suspicion helper", html: `
<p>Tick the findings; the tool says how urgent the VCUG and referral are (Merck).</p>
<div class="calc" data-calc="puvcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Urgent VCUG to confirm (Merck).${r(1)}</li>
<li><b>Endoscopic valve ablation</b> at diagnosis; temporary <b>vesicostomy</b> if ablation not feasible (Merck).</li>
<li>Treat UTI promptly (see UTI-child page).</li>
<li>Monitor kidney function, blood pressure, growth; manage bladder dysfunction lifelong (Merck sequelae).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Antibiotics for UTI", "See UTI-child", ""],
["Anticholinergic (oxybutynin)", "High bladder pressure (Merck VUR page)", "NEML 2.5 mg (DH); specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Antenatal detection", "Delivery with paediatric support"],
["Older boys", "Wetting, poor stream may be first sign"],
["CKD", "Nephrology follow-up (ckd-child)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Male fetus, bilateral hydronephrosis, low liquor", "Plan delivery at referral hospital"],
["2-week-old boy, febrile UTI, palpable bladder", "Antibiotics, urgent VCUG, surgical referral"],
["5-year-old after ablation, daytime wetting", "Valve bladder — urodynamics, nephrology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Lung hypoplasia", "Severe antenatal cases"],
["Renal insufficiency", "Upper tract damage"],
["Bladder dysfunction, incontinence", "Myogenic, overflow"],
["VUR, UTI", ""]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Lifelong: creatinine, blood pressure, urine, bladder function; transition to adult urology/nephrology.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Posterior urethral valves on VCUG", src: "images/puv-vcug.jpg", mod: "Voiding cystourethrogram", ctx: "Bladder outlet obstruction", loc: "Bladder and posterior urethra", find: "Large irregular bladder above a dilated posterior urethra that narrows abruptly", interp: "A dilated posterior urethra above the valve on VCUG confirms the diagnosis (Merck: diagnosis by VCUG)", by: "Tomograph (German Wikipedia)", page: "https://commons.wikimedia.org/wiki/File:Urethralklappe.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy: bilateral hydronephrosis or poor stream", [F.e("Ultrasound + creatinine"), F.a, F.e("Urgent VCUG"), F.a, F.d("Valves?"), F.a, F.b([["Yes", F.e("Ablation (or vesicostomy)")], ["No", F.ok("Other cause")]]), F.a, F.e("Lifelong kidney and bladder follow-up")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring weak stream in a baby boy", "Kidney damage", "Watch him void"],
["Discharge after ablation without follow-up", "Silent CKD", "Lifelong review"],
["Treating repeated UTIs without imaging", "Missed obstruction", "Ultrasound + VCUG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which sex?", "Boys.")}
${qa("Intern/MO", "Confirming test?", "Urgent VCUG (Merck).")}
${qa("Specialist", "If endoscopic ablation not possible?", "Temporary vesicostomy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Urethral anomalies (posterior urethral valves). Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-anomalies-of-the-kidney-and-urinary-tract/urethral-anomalies" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Oct 2026"],
["Incidence, CKD rates", "<span class='unv'>Not read</span>", "Not in source"],
["Calculator", "<span class='pass'>Tested</span>", "puvcheck"]], "qc")}` }
]
});
