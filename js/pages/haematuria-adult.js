/* Haematuria in adults (visible and microscopic): an approach — NEW (batch N-114, 14 Dec 2026).
   Related: bladder-kidney-cancer, stones-adult, uti-adult, glomerular-adult, bph-adult, schistosomiasis, ckd-adult.
   Sources read: AAFP 2021 (104(6):655) Microscopic hematuria in adults: updated AUA recommendations (≥ 3 RBC/HPF; risk tiers — low: men < 40,
   women < 50, 3–10 RBC, < 10 pack-years; intermediate: men 40–59, women 50–59, 10–30 pack-years, 11–25 RBC, persistent; high: ≥ 60, > 30
   pack-years, > 25 RBC, gross haematuria; women treated for UTI repeatedly before bladder cancer; repeat after UTI treatment; anticoagulants
   evaluated the same) and AAFP 2026 on the AUA/SUFU 2025 amendment (high: cystoscopy + multiphasic CT urography; intermediate: cystoscopy +
   renal US, markers if avoiding cystoscopy; low: repeat urinalysis; other urothelial risk factors — LUTS, cyclophosphamide, aromatic amines,
   chronic catheter, pelvic radiation, family history). AUA 2025 (search summary: repeat UA within 6 months for low risk; genetic tumour
   syndromes image regardless). NICE NG12 (search summary: visible ≥ 45 unexplained/persisting after UTI → suspected cancer pathway;
   non-visible ≥ 60 with dysuria or raised WCC). Bhutan STG 2024: haematuria within UTI, stones, glomerulonephritis sections (checked).
   Marked: menstruation/exercise, Bhutan imaging access (expert/local). No image used. */
registerPage({
id: "haematuria-adult",
title: "Haematuria in adults (blood in urine)",
subtitle: "Blood in the urine is a common dipstick finding and a frightening symptom. Visible blood in an adult over 45 is bladder or kidney cancer until proven otherwise. For microscopic blood, age, sex, smoking and the red cell count decide whether to repeat the test, scan or look in the bladder.",
age: "Adults", specs: ["uro", "neph", "medicine"],
keywords: ["haematuria", "hematuria", "blood in urine", "microscopic haematuria", "visible haematuria", "gross haematuria", "AUA microhematuria risk", "cystoscopy", "CT urography", "bladder cancer referral", "red urine"],
related: ["bladder-kidney-cancer", "stones-adult", "uti-adult", "glomerular-adult", "bph-adult", "schistosomiasis", "ckd-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Microhaematuria = <b>≥ 3 RBC/HPF</b> on microscopy (AUA).${r(1)} Risk-stratify (age, sex, smoking, RBC count, persistence, past gross haematuria): <b>high</b> → cystoscopy + CT urography; <b>intermediate</b> → cystoscopy + ultrasound; <b>low</b> → repeat urinalysis (AUA 2025).${r(2)} Visible haematuria ≥ 45 years → suspected cancer referral (NICE NG12).${r(3)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 3 RBC/HPF.</p></div>
<div><h4>Visible</h4><p>Scope + CT.</p></div>
<div><h4>High</h4><p>≥ 60, smoker.</p></div>
<div><h4>UTI</h4><p>Repeat after.</p></div>
<div><h4>Renal</h4><p>Protein, casts.</p></div>
<div><h4>Warfarin</h4><p>Still evaluate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG mentions haematuria within UTI, stones and glomerulonephritis sections ${r(4)}. Cystoscopy and CT urography are at JDWNRH and regional referral hospitals; ultrasound is widely available ${LB.loc()}. Tobacco (including chewed) and doma use are relevant risk histories ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "AUA risk tiers (AAFP 2021)", html: `
${tbl(["Tier", "Criteria"], [
["Low (all)", "Men < 40, women < 50; < 10 pack-years; 3–10 RBC/HPF; no risk factors"],
["Intermediate (any)", "Men 40–59, women 50–59; 10–30 pack-years; 11–25 RBC/HPF; persistent low-risk"],
["High (any)", "≥ 60; > 30 pack-years; > 25 RBC/HPF; past gross haematuria"]])}
` },

{ id: "patho", title: "Sources of blood", html: `
${tbl(["Site", "Causes"], [
["Glomerular", "IgA nephropathy, GN (see glomerular-adult)"],
["Kidney", "Cancer, stones, cysts, infection"],
["Ureter/bladder", "Urothelial cancer, stones, UTI, schistosomiasis"],
["Prostate/urethra", "BPH, prostatitis, trauma"]])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "AUA", "NICE NG12", "This guide"], [
["Microscopic age threshold", "Risk tiers", "≥ 60 + dysuria/raised WCC", "AUA tiers; NICE for urgent referral"],
["Dipstick vs microscopy", "Microscopy confirms", "Dipstick accepted", "Confirm by microscopy " + LB.exp()]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Visible vs microscopic; clots; pain (colic) or painless ${LB.exp()}.</li>
<li>Smoking pack-years, occupational chemicals, cyclophosphamide, pelvic radiation, catheter (AAFP 2026) ${r(2)}.</li>
<li>BP, oedema, proteinuria (glomerular).</li>
<li>Menstruation, recent exercise, trauma.</li>
</ul>
` },

{ id: "ddx", title: "Not true haematuria", html: `
${tbl(["Cause", "Clue"], [
["Menstrual contamination", "Timing"],
["Myoglobinuria / haemoglobinuria", "Dipstick positive, no RBCs on microscopy"],
["Red food/drugs (beetroot, rifampicin)", "Dipstick negative " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Urine microscopy, culture", "All"],
["Creatinine, urine protein:creatinine", "All (glomerular screen)"],
["Ultrasound KUB", "Intermediate risk (AUA)"],
["CT urography", "High risk, visible haematuria (AUA)"],
["Cystoscopy", "Intermediate/high risk, visible"]])}
` },

{ id: "staging", title: "Haematuria risk tool", html: `
<p>Enter type, sex, age, RBC count and pack-years: the tool gives the AUA risk tier and NICE referral triggers.</p>
<div class="calc" data-calc="haemrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat UTI then repeat urinalysis (AAFP) ${r(1)}.</li>
<li>Evaluate per risk tier (AUA 2025) ${r(2)}.</li>
<li>Glomerular features → nephrology.</li>
<li>Visible haematuria with clots/retention: catheter (three-way) and irrigation, urology ${LB.exp()}.</li>
<li>Stop smoking.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug treats haematuria itself. Treat the cause: ${dr("nitrofurantoin")} for UTI, ${dr("tamsulosin")} for distal stones ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Women with recurrent 'UTI'", "Bladder cancer can be missed (AAFP)"],
["On anticoagulants", "Evaluate the same (AAFP)"],
["Young, after exercise", "Repeat after rest " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["62-year-old smoker, painless red urine once", "Cystoscopy + CT urography; urgent referral"],
["28-year-old woman, 5 RBC/HPF, non-smoker", "Low risk — repeat within 6 months"],
["Haematuria + proteinuria + high BP", "Glomerular — nephrology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Clot retention", LB.exp()],
["Anaemia", LB.exp()],
["Delayed cancer diagnosis", "AAFP"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Negative evaluation in intermediate/high risk: repeat urinalysis in 12 months; re-evaluate if visible haematuria (AUA; interval expert).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haematuria", [F.s("Visible?"), F.a, F.b([["Yes", F.e("Cystoscopy + CT urography")], ["No", F.d("AUA risk tier?")]]), F.a, F.b([["Low", F.e("Repeat UA 6 months")], ["Intermediate/high", F.e("Cystoscopy + US/CT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics without culture", "Missed cancer", "Culture, repeat UA"],
["Blaming warfarin", "Missed cancer", "Evaluate"],
["Dipstick only", "False positives", "Microscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of microhaematuria?", "≥ 3 RBC/HPF (AUA).")}
${qa("Intern/MO", "High-risk work-up?", "Cystoscopy + CT urography (AUA 2025).")}
${qa("Specialist", "NICE threshold for visible haematuria referral?", "≥ 45 years unexplained or persisting after UTI (NICE NG12).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Family Physician 2021;104(6):655. Microscopic hematuria in adults: updated AUA recommendations. <a href="https://www.aafp.org/pubs/afp/issues/2021/1200/p655.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">AUA/SUFU. Updates to microhematuria guideline (2025), via AAFP 2026 practice guideline summary. <a href="https://www.auanet.org/guidelines-and-quality/guidelines/microhematuria" target="_blank" rel="noopener">auanet.org</a></li>
<li id="ref-3">NICE NG12. Suspected cancer: recognition and referral (via search summary). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (UTI, stones, glomerulonephritis).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AAFP 2021/2026", "<span class='pass'>Read directly</span>", "AUA tiers and work-up"],
["NICE NG12", "<span class='warn'>Search summary</span>", "Referral thresholds"],
["Menstruation/exercise, Bhutan access", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "haemrisk"]], "qc")}` }
]
});
