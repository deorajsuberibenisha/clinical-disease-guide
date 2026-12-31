/* Prune belly syndrome (Eagle–Barrett / triad syndrome) — NEW (batch N-417, 22 Dec 2026). Related: posterior-urethral-valves, antenatal-hydronephrosis, undescended-testis-child, ckd-child, uti-child, neurogenic-bladder, vesicoureteric-reflux, cdh-child, kidney-transplant-adult, constipation-child. Sources (search summaries): MSD/Merck Manual Prune-belly syndrome (triad, anomalies 75%, diagnosis, mortality, 15–20% dialysis/transplant, orchidopexy); StatPearls NBK544248; Arlen/Nawaf/Kirsch Pediatr Health Med Ther 2019 (Dovepress — Woodard categories, no guidelines); PMC6038357 (Frontiers Pediatr 2018 vesicoamniotic shunting). Sex ratio, incidence, abdominal appearance, urinary anatomy, oligohydramnios, associations, UTI prophylaxis, circumcision, CIC/vesicostomy, nadir creatinine, fertility, constipation, binder recalled, marked. Calculator: pbscalc. */
registerPage({
id: "prune-belly-syndrome",
title: "Prune belly syndrome (Eagle–Barrett / triad syndrome)",
subtitle: "MSD Manual and reviews (via search summary): triad — cryptorchidism, urinary tract dilatation and abdominal wall muscle laxity; ~75% have other system anomalies including pulmonary hypoplasia and cardiac defects; often detected on prenatal ultrasound; postnatal VCUG and/or isotope renography; perinatal mortality 10–25%, driven by prematurity and pulmonary hypoplasia; Woodard categories — severe renal dysplasia with pulmonary compromise to mild/incomplete forms with normal renal function; renal insufficiency common, ~15–20% need dialysis or transplantation; orchidopexy (most testes intra-abdominal — laparoscopic) often combined with abdominoplasty; urinary reconstruction individualised; no best-practice guidelines; vesicoamniotic shunting cohort. Recalled: almost exclusively boys (~1 in 30,000–50,000 births), girls rarely (incomplete form); wrinkled, thin, lax abdominal wall (\"prune\"), flank bulging, poor cough; megacystis, tortuous dilated ureters, vesicoureteric reflux, prostatic hypoplasia, urethral anomalies (megalourethra, atresia); oligohydramnios → Potter sequence; associations — malrotation, constipation, scoliosis, club foot, hip dysplasia; UTI risk high — antibiotic prophylaxis (trimethoprim/cotrimoxazole, nitrofurantoin, cefalexin in infants), circumcision reduces UTI; clean intermittent catheterisation or vesicostomy for poor emptying; nadir creatinine in first year predicts long-term renal function (> 0.7 mg/dL ~ poor); infertility common (sperm retrieval/ICSI possible); constipation and respiratory infections due to weak abdominal muscles; abdominal binder in infancy.",
age: "Neonates and children (male)", specs: ["paeds","uro","neo","neph"],
keywords: ["prune belly syndrome","eagle barrett syndrome","triad syndrome","absent abdominal muscles","wrinkled abdominal wall newborn","megacystis boy","bilateral undescended testes dilated urinary tract","deficient abdominal wall musculature"],
related: ["posterior-urethral-valves","antenatal-hydronephrosis","undescended-testis-child","ckd-child","uti-child","neurogenic-bladder","vesicoureteric-reflux","cdh-child","kidney-transplant-adult","constipation-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn boy with a thin, wrinkled, floppy abdominal wall, both testes undescended and a dilated bladder and ureters (often seen before birth) has prune belly syndrome; assess breathing (lung hypoplasia) and kidney function first, start antibiotic prophylaxis, ensure the bladder empties (catheter/vesicostomy if needed), follow creatinine closely in the first year, and plan orchidopexy with abdominoplasty — about 1 in 5 will eventually need dialysis or transplant.${r(1,2)}</p>
<div class="glance">
<div><h4>Abdomen</h4><p>Lax, wrinkled.</p></div>
<div><h4>Testes</h4><p>Undescended.</p></div>
<div><h4>Urinary</h4><p>Dilated.</p></div>
<div><h4>Lungs</h4><p>Hypoplasia risk.</p></div>
<div><h4>Kidney</h4><p>Nadir creatinine.</p></div>
<div><h4>Surgery</h4><p>Orchidopexy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, antenatal megacystis should prompt delivery at JDWNRH with NICU and paediatric surgery; start ${dr("cotrimoxazole")} or ${dr("cefalexin")} prophylaxis, monitor creatinine and electrolytes, and refer for urological reconstruction and orchidopexy; long-term CKD care may need dialysis/transplant referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 30,000–50,000 live births, > 95% male (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Probably a mesodermal developmental defect (or early urethral obstruction) affecting abdominal muscle, urinary tract smooth muscle and testicular descent.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extent and timing of urinary reconstruction vary; no guidelines.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Wrinkled lax abdomen, visible bowel, flank bulging.</li><li>Bilateral intra-abdominal testes.</li><li>Large bladder, dilated ureters, reflux, poor emptying.</li><li>Respiratory distress (pulmonary hypoplasia), club foot, hip dysplasia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Posterior urethral valves", "Normal abdominal wall, valves on VCUG"],["Megacystis-microcolon syndrome", "Female, bowel dysmotility"],["Pseudo-prune belly", "Partial features"],["Neurogenic bladder", "Spinal anomaly"],["Bilateral VUR", "Normal wall, testes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal/bladder ultrasound; creatinine, electrolytes (serial).</li><li>VCUG; DMSA/MAG3 renography.</li><li>Chest X-ray, echocardiogram, hip ultrasound.</li></ul>
` },

{ id: "staging", title: "Prune belly tool", html: `
<p>Enter creatinine and age: the tool estimates renal risk and suggests care.</p>
<div class="calc" data-calc="pbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Respiratory support; avoid unnecessary instrumentation.${r(1,2)}</li><li>UTI prophylaxis (${dr("cotrimoxazole")}, ${dr("nitrofurantoin")}, ${dr("cefalexin")} in neonates); consider circumcision.</li><li>Poor drainage: CIC or vesicostomy; selective ureteric reconstruction.</li><li>Orchidopexy (6–12 months) with abdominoplasty.</li><li>CKD care; dialysis/transplant as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dose antibiotics and other drugs for renal function.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls: incomplete form, urinary tract anomalies.</li><li>Adolescents: fertility counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Neonate with lung hypoplasia", "NICU, ventilation, palliative discussion if severe"],["Recurrent febrile UTIs", "Check emptying, prophylaxis, surgery"],["Creatinine rising in infancy", "Paediatric nephrology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD, UTIs, urosepsis, respiratory infections, constipation, infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Nephrology/urology every 3–6 months; growth, BP, urine.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn: lax abdomen + undescended testes + megacystis", [F.s("Respiratory, creatinine, ultrasound"), F.a, F.d("Good drainage and stable creatinine?"), F.b([["Yes", F.e("Prophylaxis, orchidopexy + abdominoplasty")], ["No", F.e("CIC/vesicostomy, nephrology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated catheterisation without antibiotics", "Urosepsis", "Prophylaxis, aseptic technique"],["Late orchidopexy", "Fertility/cancer risk", "Plan in first year"],["Ignoring creatinine", "Missed CKD", "Serial monitoring"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Abdominal wall deficiency, undescended testes, urinary tract dilatation.")}
${qa("Intern/MO", "Main cause of early death?", "Pulmonary hypoplasia.")}
${qa("Specialist", "Combined operation?", "Orchidopexy with abdominoplasty.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Prune-belly syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-anomalies-of-the-kidney-and-urinary-tract/prune-belly-syndrome-triad-syndrome" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Prune belly syndrome: current perspectives (via search summary). <a href="https://www.dovepress.com/prune-belly-syndrome-current-perspectives-peer-reviewed-fulltext-article-PHMT" target="_blank" rel="noopener">Dovepress</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, anomalies, mortality, dialysis rate, surgery", "<span class='warn'>Search summary</span>", "MSD/reviews"],["Incidence, UTI care, nadir creatinine, fertility", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pbscalc"]], "qc")}
` }
]
});
