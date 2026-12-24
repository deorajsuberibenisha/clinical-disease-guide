/* Chronic kidney disease in pregnancy — NEW (batch N-319, 22 Dec 2026). Related: ckd-adult, preeclampsia-preg, aki-pregnancy, lupus-pregnancy, kidney-transplant-adult, dialysis-adult, postpartum-hypertension, fetal-growth-restriction, prescribing-pregnancy, vte-pregnancy. Sources (search summaries): Wiles K et al. Clinical practice guideline on pregnancy and renal disease (UK Renal Association; BMC Nephrology 2019;20:401 — CKD ~3%; risks; aspirin safe; 3-month preconception interval; pre-pregnancy counselling); NICE hypertension in pregnancy (aspirin 75 mg from 12 weeks for high risk incl CKD — summary); UK Kidney Association patient information; GMEC SCN guideline (ACEi/ARB malformations). BP targets, drug switches, LMWH, PlGF, dialysis intensity, post-transplant interval recalled, marked. Calculator: ckdpcalc. */
registerPage({
id: "ckd-pregnancy",
title: "Chronic kidney disease in pregnancy",
subtitle: "CKD affects about 3% of pregnancies in high-income countries and raises the risks of pre-eclampsia, fetal growth restriction, preterm birth and loss of kidney function (via search summary; UK Renal Association 2019). Recalled: risk rises with CKD stage, proteinuria and hypertension. Management (via search summary): Pre-pregnancy counselling, with a 3-month interval to switch to pregnancy-safe drugs and stabilise kidney function; Low-dose aspirin (75 mg) from 12 weeks; ACE inhibitors and ARBs are linked to fetal malformation and renal dysfunction; Recalled: Switch ACE inhibitors and ARBs before or at conception; stop mycophenolate 6 weeks before; Target BP about 135/85 with labetalol or nifedipine; LMWH if nephrotic; Distinguish pre-eclampsia from CKD flare (sFlt-1/PlGF); Dialysis: intensified to over 20 hours a week; transplant: wait 1 year after transplant;",
age: "Women of reproductive age", specs: ["obg","neph"],
keywords: ["chronic kidney disease pregnancy","pre-pregnancy counselling kidney","aspirin 75 mg preeclampsia CKD","stop ACE inhibitor pregnancy","proteinuria pregnancy baseline","dialysis pregnancy intensified","kidney transplant pregnancy","lupus nephritis pregnancy","labetalol nifedipine target BP","PlGF superimposed preeclampsia","mycophenolate teratogenic","nephrotic pregnancy thromboprophylaxis"],
related: ["ckd-adult","preeclampsia-preg","aki-pregnancy","lupus-pregnancy","kidney-transplant-adult","dialysis-adult","postpartum-hypertension","fetal-growth-restriction","prescribing-pregnancy","vte-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Women with CKD who may become pregnant need pre-pregnancy counselling: switch ACE inhibitors/ARBs and mycophenolate, plan when kidney function and BP are stable, start aspirin 75 mg from 12 weeks, keep BP about 135/85 with labetalol or nifedipine, give LMWH if nephrotic, and use joint renal-obstetric care with growth scans and PlGF to separate pre-eclampsia from CKD progression.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Plan</h4><p>Preconception.</p></div>
<div><h4>Stop</h4><p>ACEi/ARB, MMF.</p></div>
<div><h4>Start</h4><p>Aspirin 75 mg.</p></div>
<div><h4>BP</h4><p>~135/85.</p></div>
<div><h4>Nephrotic</h4><p>LMWH.</p></div>
<div><h4>Care</h4><p>Joint clinic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pregnant women with CKD should be co-managed by JDWNRH nephrology and obstetrics; aspirin, labetalol and nifedipine are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Outcomes are good with planning in early CKD ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Limited renal reserve with gestational hyperfiltration; placental dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BP targets; eGFR thresholds for counselling.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rising creatinine, proteinuria, hypertension, oedema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-eclampsia, lupus flare, AKI, UTI.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline creatinine, uPCR, BP, PlGF, growth scans, urine culture.</li></ul>
` },

{ id: "staging", title: "CKD pregnancy tool", html: `
<p>Enter values: the tool estimates risk and plan.</p>
<div class="calc" data-calc="ckdpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Planning, aspirin, BP, monitoring.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("labetalol")}; ${dr("nifedipine")}; ${dr("methyldopa")}; ${dr("enoxaparin")}; ${dr("epoetin")}; ${dr("iron_sucrose")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis: intensified dialysis.</li><li>Transplant: stable graft ≥ 1 year; tacrolimus/azathioprine OK.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unplanned pregnancy on ramipril", "Switch now; reassure, scan"],["Creatinine rising at 30 weeks", "PlGF; consider delivery"],["Lupus nephritis flare", "Hydroxychloroquine, azathioprine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pre-eclampsia, preterm, FGR, loss of kidney function.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postpartum renal review; contraception.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Woman with CKD planning pregnancy", [F.s("Counsel; switch drugs; stabilise"), F.a, F.d("Pregnant?"), F.b([["Yes", F.e("Aspirin, BP, joint care")], ["No", F.e("Contraception until ready")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Continuing ACEi", "Fetal harm", "Switch"],["No aspirin", "More pre-eclampsia", "Prescribe"],["Mycophenolate", "Teratogenic", "Stop 6 weeks before"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main obstetric risk?", "Pre-eclampsia.")}
${qa("Intern/MO", "Aspirin dose?", "75 mg from 12 weeks.")}
${qa("Specialist", "Drug to stop pre-conception?", "Mycophenolate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">UK Renal Association pregnancy and renal disease guideline (via search summary). <a href="https://link.springer.com/article/10.1186/s12882-019-1560-2" target="_blank" rel="noopener">BMC Nephrol</a></li>
<li id="ref-2">Pregnancy and CKD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6822421/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UK Kidney Association patient information (via search summary). <a href="https://www.ukkidney.org/rare-renal/patient/pregnancy-and-chronic-kidney-disease" target="_blank" rel="noopener">UKKA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risks, aspirin, planning", "<span class='warn'>Search summary</span>", "UKRA 2019"],["BP target, dialysis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ckdpcalc"]], "qc")}
` }
]
});
