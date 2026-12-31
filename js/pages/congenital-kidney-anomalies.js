/* Congenital kidney anomalies (solitary, horseshoe, ectopic, duplex) — NEW (batch N-384, 22 Dec 2026). Related: antenatal-hydronephrosis, vesicoureteric-reflux, uti-child, posterior-urethral-valves, htn-child, ckd-child, proteinuria-approach, renal-cyst-incidental, hydronephrosis-adult, pkd-adult. Sources (search summaries): Pediatric Nephrology 2024 solitary kidney cohort (s00467-024-06360-2 — agenesis vs MCDK, follow-up); clinical management review of solitary functioning kidney (PMC8317823 — yearly BP/ACR, ABPM, puberty, 40% associated anomalies); MSD/Merck Manual kidney anomalies; Amboss CAKUT. MCDK involution, VUR rates, horseshoe and duplex specifics, syndromes, sports, pregnancy recalled, marked. Calculator: cakutcalc. */
registerPage({
id: "congenital-kidney-anomalies",
title: "Congenital kidney anomalies (solitary, horseshoe, ectopic, duplex)",
subtitle: "Pediatric Nephrology cohort 2024, clinical management review and manuals (via search summary): CAKUT is the leading cause of kidney failure in children (up to 50%); solitary functioning kidney — about 40% have other urinary tract anomalies; kidney injury more frequent in unilateral agenesis than unilateral MCDK; yearly blood pressure and urine albumin–creatinine ratio, consider ambulatory BP (masked hypertension common); risk rises in puberty — long-term follow-up; worse prognosis with additional CAKUT or absent compensatory hypertrophy; horseshoe — fusion of lower poles, hydronephrosis common, MR urogram/renogram if obstruction suspected; duplex and ectopic kidneys common, often incidental; presentations — UTIs, hypertension, proteinuria. Recalled: MCDK usually involutes; contralateral VUR (~20%) — MCUG only if hydronephrosis/UTI; compensatory length above expected; horseshoe — stones, PUJ obstruction, Wilms tumour slightly higher, trauma vulnerability; ectopic (pelvic) — VUR, obstruction; duplex — upper pole ureterocele/obstruction or ectopic ureter (continuous dribbling in girls), lower pole VUR; associated syndromes (VACTERL, Turner — horseshoe); avoid nephrotoxins, NSAIDs; contact sports usually allowed; pregnancy counselling;",
age: "Children and adults", specs: ["neph","paeds","uro"],
keywords: ["solitary kidney","single kidney","renal agenesis","horseshoe kidney","ectopic kidney","pelvic kidney","duplex kidney","duplex collecting system","ureterocele","ectopic ureter","multicystic dysplastic kidney","MCDK","CAKUT","congenital kidney anomaly"],
related: ["antenatal-hydronephrosis","vesicoureteric-reflux","uti-child","posterior-urethral-valves","htn-child","ckd-child","proteinuria-approach","renal-cyst-incidental","hydronephrosis-adult","pkd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Many children and adults have a kidney that is single, fused (horseshoe), in the wrong place (pelvic) or with two drainage systems (duplex) — usually found on an antenatal or incidental ultrasound; most do well, but a single kidney needs lifelong yearly blood pressure and urine protein checks, and horseshoe, pelvic and duplex kidneys are prone to blockage, reflux, infections and stones — image when there is hydronephrosis or UTI, and avoid kidney-harming drugs.${r(1,2)}</p>
<div class="glance">
<div><h4>Single kidney</h4><p>Yearly BP, ACR.</p></div>
<div><h4>Horseshoe</h4><p>Stones, obstruction.</p></div>
<div><h4>Pelvic</h4><p>Reflux, blockage.</p></div>
<div><h4>Duplex</h4><p>Ureterocele, VUR.</p></div>
<div><h4>MCDK</h4><p>Involutes.</p></div>
<div><h4>Avoid</h4><p>NSAIDs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, antenatal and incidental ultrasound increasingly finds these anomalies; record them in the child's health book, check blood pressure and urine dipstick (protein) yearly at the BHU or hospital, and refer to paediatrics/urology at JDWNRH if there is hydronephrosis, recurrent UTI or high blood pressure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CAKUT affects about 1 in 500 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disordered ureteric bud–metanephric interaction (genes such as PAX2, HNF1B); reduced nephron number leads to hyperfiltration injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine MCUG for contralateral reflux; frequency of follow-up.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually asymptomatic.</li><li>UTIs, hypertension, proteinuria, abdominal mass (MCDK).</li><li>Constant dribbling in girl (ectopic ureter).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Small kidney from scarring, nephrectomy, PKD, hydronephrosis from PUJ obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound (size, hydronephrosis, compensatory growth).</li><li>Creatinine/eGFR, urine ACR, BP (ABPM if available).</li><li>DMSA/MAG3 for function/drainage; MCUG if reflux suspected.</li></ul>
` },

{ id: "staging", title: "Kidney anomaly tool", html: `
<p>Enter details: the tool suggests follow-up.</p>
<div class="calc" data-calc="cakutcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Single kidney: yearly BP and ACR; eGFR periodically; treat hypertension/proteinuria (ACE inhibitor).${r(1,2)}</li><li>Obstruction or symptomatic reflux: urology (pyeloplasty, ureterocele incision).</li><li>UTI: prompt treatment; prophylaxis selectively.</li><li>Avoid NSAIDs and nephrotoxins; healthy weight, low salt.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("nitrofurantoin")} for prophylaxis when indicated; avoid ${dr("ibuprofen")} long term.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: monitor BP, proteinuria, UTIs.</li><li>Sports: usually allowed; discuss guards for contact sports.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental horseshoe kidney, adult", "BP, creatinine, urine"],["Girl wet all day despite normal voiding", "Ectopic ureter — imaging"],["Single kidney, BP rising", "ABPM, ACR, ACE inhibitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD, hypertension, stones, UTIs, obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Single kidney: yearly lifelong; others per findings.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Kidney anomaly on ultrasound", [F.s("Type, hydronephrosis, function"), F.a, F.d("Obstruction/UTI/HTN?"), F.b([["Yes", F.e("Nephrology/urology")], ["No", F.e("Yearly BP and urine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No follow-up of single kidney", "Missed CKD", "Yearly BP, ACR"],["Treating dribbling as behaviour", "Missed ectopic ureter", "Imaging"],["Regular NSAIDs", "Kidney injury", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Horseshoe kidney fuses at?", "Lower poles.")}
${qa("Intern/MO", "Yearly checks in single kidney?", "Blood pressure and urine albumin–creatinine.")}
${qa("Specialist", "Duplex upper pole association?", "Ureterocele or ectopic ureter (obstruction).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Solitary functioning kidney management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8317823/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual — Kidney anomalies (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-anomalies-of-the-kidney-and-urinary-tract/kidney-anomalies" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Solitary kidney follow-up, CAKUT burden", "<span class='warn'>Search summary</span>", "Reviews"],["Duplex, horseshoe specifics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cakutcalc"]], "qc")}
` }
]
});
