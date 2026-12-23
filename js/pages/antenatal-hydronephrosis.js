/* Antenatal hydronephrosis (fetal and neonatal urinary tract dilation) — NEW (batch N-277, 22 Dec 2026). Related: vesicoureteric-reflux, posterior-urethral-valves, uti-child, hydronephrosis-adult, ckd-child, aki-child, antenatal-care, prenatal-screening, amniotic-fluid-disorders, renal-cyst-incidental. Sources (search summaries): Nguyen HT, et al. Multidisciplinary consensus on the classification of prenatal and postnatal urinary tract dilation (UTD classification system) (J Pediatr Urol 2014): stratified by gestation and pre/postnatal; P1/P2/P3 with parenchymal abnormality = P3; NICHD 2014 executive summary APRPD ≥ 4 mm second trimester, ≥ 7 mm at ≥ 32 weeks; first postnatal scan &gt; 48 h and &lt; 4 weeks unless PUV/bilateral; reimaging P1 at 1–6 months, P2 at 1–3 months; CAP controversial (Canadian Paediatric Society position: expert consensus, no strong evidence); 2022 updated recommendations exist. Causes, PUV management, MAG3/VCUG indications and pyeloplasty criteria recalled, marked. Calculator: anhcalc. */
registerPage({
id: "antenatal-hydronephrosis",
title: "Antenatal hydronephrosis (fetal and neonatal urinary tract dilation)",
subtitle: "Dilation of the fetal renal pelvis, found in about 1–4% of pregnancies on ultrasound. The commonest prenatally detected anomaly. Most cases (about 50–70%) are transient or physiological and resolve. Important causes: Pelviureteric junction (PUJ) obstruction; Vesicoureteric reflux (VUR); Vesicoureteric junction obstruction or megaureter; Duplex kidney with ureterocele or ectopic ureter; Posterior urethral valves (boys: bilateral dilation, thick bladder, oligohydramnios; an emergency); Multicystic dysplastic kidney; Antenatal thresholds (APRPD, anteroposterior renal pelvic diameter): abnormal if 4 mm or more in the second trimester (16–27 weeks), or 7 mm or more at 32 weeks or later (postnatal imaging recommended). UTD classification (2014 multidisciplinary consensus): antenatal A1 (low risk) and A2–3 (increased risk); postnatal P1 (low), P2 (intermediate), P3 (high), based on APRPD, calyceal dilation, parenchymal thickness and appearance, ureteric dilation and bladder abnormalities. Parenchymal abnormalities make it P3 regardless of APRPD. Postnatal management: First postnatal ultrasound after 48 hours (avoid the first 2 days, when dehydration underestimates dilation) and before 4 weeks. Scan within 24–48 hours if posterior urethral valves are suspected, there is bilateral severe dilation, a solitary kidney, or oligohydramnios; Suspected PUV: catheterise, urgent paediatric urology, VCUG; Follow-up scans: P1 at 1–6 months; P2 at 1–3 months; P3 at 1 month with VCUG and specialist referral. Consider VCUG (for VUR) in P2–P3, ureteric dilation or bladder abnormality; MAG3 renogram (function and drainage) for suspected obstruction at 6–8 weeks; Continuous antibiotic prophylaxis (e.g. trimethoprim or amoxicillin in neonates): controversial; consider in high-grade dilation, dilated ureters or VUR, and uncircumcised boys. Evidence is mainly expert consensus; Teach parents to seek urine testing for any fever (UTI risk); Surgery: pyeloplasty for PUJ obstruction with reduced or declining split function, worsening dilation, or symptoms;",
age: "Fetus, neonates and infants", specs: ["paeds","uro","neo"],
keywords: ["antenatal hydronephrosis","fetal urinary tract dilation UTD classification","APRPD 4 mm 7 mm","pelviureteric junction obstruction","posterior urethral valves antenatal","postnatal ultrasound after 48 hours","VCUG vesicoureteric reflux neonate","MAG3 renogram split function","continuous antibiotic prophylaxis hydronephrosis","pyeloplasty","megaureter duplex kidney ureterocele","multicystic dysplastic kidney"],
related: ["vesicoureteric-reflux","posterior-urethral-valves","uti-child","hydronephrosis-adult","ckd-child","aki-child","antenatal-care","prenatal-screening","amniotic-fluid-disorders","renal-cyst-incidental"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fetal renal pelvis dilation (APRPD ≥ 4 mm second trimester, ≥ 7 mm at ≥ 32 weeks) is common and mostly transient; grade with the UTD system, scan after 48 hours and before 4 weeks (within 48 h if posterior urethral valves, bilateral severe dilation or solitary kidney), follow P1/P2 with repeat scans, investigate P3 with VCUG and MAG3, consider antibiotic prophylaxis selectively, and teach parents to get urine tested with any fever.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>1–4%.</p></div>
<div><h4>Mostly</h4><p>Transient.</p></div>
<div><h4>Grade</h4><p>UTD.</p></div>
<div><h4>Scan</h4><p>&gt; 48 h.</p></div>
<div><h4>Emergency</h4><p>PUV.</p></div>
<div><h4>Fever</h4><p>Urine test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Antenatal scans in Bhutan increasingly detect renal pelvis dilation — record the APRPD, arrange a postnatal ultrasound after 48 hours, refer boys with bilateral dilation or thick bladder urgently to JDWNRH paediatric surgery (PUV), and teach parents to bring the baby for urine testing with any fever ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common antenatal finding ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obstruction, reflux or physiological dilation (fetal urine output high).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotic prophylaxis; VCUG indications.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic; UTI; abdominal mass; poor stream (PUV).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Transient dilation, PUJO, VUR, megaureter, duplex, PUV, MCDK.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound, VCUG, MAG3, renal function.</li></ul>
` },

{ id: "staging", title: "UTD grading helper", html: `
<p>Enter findings: the tool estimates UTD risk and follow-up.</p>
<div class="calc" data-calc="anhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-stratified imaging and follow-up.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amoxicillin")} (neonates) or trimethoprim prophylaxis selectively.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Boys with bilateral dilation: PUV until proven otherwise.</li><li>Solitary kidney: early scan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["APRPD 8 mm at 34 weeks, unilateral", "Postnatal US at 1–4 weeks"],["Boy, bilateral dilation, thick bladder, oligohydramnios", "Catheter, urgent US/VCUG — PUV"],["Postnatal APRPD 18 mm, calyceal dilation, thin cortex", "P3 — MAG3, VCUG, urology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>UTI, renal scarring, CKD (PUV, severe obstruction).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial scans until resolution.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antenatal renal pelvis dilation", [F.s("Postnatal US > 48 h"), F.a, F.d("UTD P2–P3 / PUV signs?"), F.b([["Yes", F.e("VCUG/MAG3, urology, consider prophylaxis")], ["No", F.e("P1 — repeat US 1–6 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Scanning day 1", "Underestimates dilation", "After 48 h"],["Missing PUV in boys", "Renal failure", "Bilateral dilation = urgent"],["Not teaching fever plan", "Missed UTI", "Urine test with fever"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Second-trimester APRPD threshold?", "≥ 4 mm.")}
${qa("Intern/MO", "When first postnatal scan?", "After 48 hours, before 4 weeks.")}
${qa("Specialist", "What makes UTD P3?", "Parenchymal abnormality (or bladder/ureter findings).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nguyen HT, et al. UTD classification system (J Pediatr Urol 2014) (via search summary). <a href="https://geiselmed.dartmouth.edu/radiology/wp-content/uploads/sites/47/2026/06/UTDClassificationSystem_Nguyen_2014.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-2">Canadian Paediatric Society. Urinary tract dilation position statement (via search summary). <a href="https://cps.ca/en/documents/position/urinary-tract-dilation" target="_blank" rel="noopener">CPS</a></li>
<li id="ref-3">Review of prenatal/postnatal UTD management (PMC) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5610368" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, UTD, scan timing, CAP", "<span class='warn'>Search summary</span>", "UTD 2014, CPS"],["Causes, VCUG/MAG3, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "anhcalc"]], "qc")}
` }
]
});
