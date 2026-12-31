/* Chronic hypertension in pregnancy — NEW (batch N-368, 22 Dec 2026). Related: preeclampsia-preg, htn-adult, antenatal-care, hellp-syndrome, fetal-growth-restriction, stillbirth, induction-prolonged-pregnancy, aki-pregnancy, heart-disease-pregnancy, contraception-adult. Sources (search summaries): CHAP trial, Tita et al NEJM 2022 (PubMed 35363951 — < 140/90 target, composite RR 0.82, SGA unchanged, labetalol/nifedipine); NHLBI 2022 news; PMC11062801, PMC10214639 (ACOG/SMFM change to treat at 140/90). Definitions, drug changes, aspirin, calcium, delivery timing, NICE target recalled, marked. Calculator: chtnpcalc. */
registerPage({
id: "chronic-hypertension-pregnancy",
title: "Chronic hypertension in pregnancy",
subtitle: "CHAP trial (NEJM 2022, via search summary): treating mild chronic hypertension to < 140/90 reduced the composite of severe pre-eclampsia, preterm birth < 35 weeks, abruption and fetal death (adjusted RR 0.82) without increasing small-for-gestational-age babies; labetalol or nifedipine preferred; US societies now treat at ≥ 140/90. Recalled: Chronic = BP ≥ 140/90 before pregnancy or before 20 weeks; Stop ACE inhibitors, ARBs and diuretics before or as soon as pregnancy is confirmed; Methyldopa is an alternative; Aspirin 75–150 mg nightly from 12 weeks to 36 weeks; Calcium if dietary intake low; Watch for superimposed pre-eclampsia; Deliver around 37–39 weeks depending on control; NICE target 135/85;",
age: "Pregnant women", specs: ["obg","medicine"],
keywords: ["chronic hypertension pregnancy","pre-existing hypertension pregnancy","CHAP trial","labetalol pregnancy","nifedipine pregnancy","methyldopa","ACE inhibitor pregnancy","aspirin pre-eclampsia prevention","superimposed pre-eclampsia","BP target pregnancy","preconception hypertension"],
related: ["preeclampsia-preg","htn-adult","antenatal-care","hellp-syndrome","fetal-growth-restriction","stillbirth","induction-prolonged-pregnancy","aki-pregnancy","heart-disease-pregnancy","contraception-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A woman with high blood pressure before pregnancy or before 20 weeks has chronic hypertension and a high risk of pre-eclampsia, growth restriction, abruption and stillbirth; switch ACE inhibitors, ARBs and diuretics to labetalol, nifedipine or methyldopa, treat to keep BP below 140/90 (the CHAP trial showed fewer severe complications), start low-dose aspirin from 12 weeks, check for protein and symptoms at every visit, scan for fetal growth and plan birth by 37–39 weeks.${r(1,2)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 140/90 &lt; 20 wk.</p></div>
<div><h4>Stop</h4><p>ACEi, ARB, diuretic.</p></div>
<div><h4>Use</h4><p>Labetalol/nifedipine.</p></div>
<div><h4>Target</h4><p>&lt; 140/90.</p></div>
<div><h4>Aspirin</h4><p>From 12 weeks.</p></div>
<div><h4>Watch</h4><p>Pre-eclampsia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, labetalol, nifedipine and methyldopa are on the essential medicines list and aspirin is given to high-risk women at ANC; women on enalapril or amlodipine for hypertension should be counselled to plan pregnancy and switch early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects 1–5% of pregnancies, rising with maternal age and obesity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BP often falls in the second trimester and rises in the third; placental dysfunction risk is higher.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment target: US &lt; 140/90 (CHAP); NICE about 135/85.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually symptom-free; check for secondary causes in young women (kidney disease, coarctation, hyperaldosteronism).</li><li>Superimposed pre-eclampsia: new proteinuria, rising BP, headache, visual change, abnormal labs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gestational hypertension (after 20 weeks), pre-eclampsia, white-coat hypertension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline: creatinine, electrolytes, LFT, FBC, urine protein:creatinine ratio, ECG.</li><li>Fetal growth scans every 4 weeks from 28 weeks (or per local guide).</li><li>Home BP monitoring where possible.</li></ul>
` },

{ id: "staging", title: "BP plan tool", html: `
<p>Enter BP and details: the tool suggests treatment.</p>
<div class="calc" data-calc="chtnpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Preconception: switch medicines, folic acid, BP control.${r(1,2)}</li><li>Antenatal: labetalol, nifedipine (modified release) or methyldopa; target &lt; 140/90 (avoid diastolic &lt; 80 per NICE).</li><li>Aspirin 75–150 mg nightly from 12 weeks until 36 weeks; calcium 1–1.5 g daily if low intake.</li><li>Severe BP ≥ 160/110: treat within 15–60 minutes; assess for pre-eclampsia.</li><li>Birth: 37–39 weeks if well controlled, earlier if complications.</li><li>Postpartum: enalapril/amlodipine are fine with breastfeeding; avoid methyldopa (depression).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("labetalol")}, ${dr("nifedipine")}, ${dr("methyldopa")}; ${dr("aspirin")}; ${dr("calcium_carbonate")}; postpartum ${dr("enalapril")} or ${dr("amlodipine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chronic kidney disease or diabetes: higher pre-eclampsia risk; specialist care.</li><li>Asthma: avoid labetalol — use nifedipine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On enalapril, 8 weeks pregnant", "Switch to labetalol/nifedipine now; reassure"],["BP 150/95 at 24 weeks, no protein", "Start or increase treatment; target < 140/90"],["New proteinuria at 32 weeks", "Superimposed pre-eclampsia — admit"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Superimposed pre-eclampsia, FGR, abruption, stillbirth, stroke, preterm birth.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP review within 1–2 weeks postpartum; long-term cardiovascular risk management.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypertension before 20 weeks", [F.s("Stop ACEi/ARB; baseline labs"), F.a, F.d("BP ≥ 140/90?"), F.b([["Yes", F.e("Labetalol/nifedipine; aspirin")], ["No", F.e("Monitor; aspirin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Continuing ACE inhibitor", "Fetal kidney damage", "Switch early"],["Waiting for 160/110 to treat", "More severe complications", "Treat at 140/90"],["Methyldopa postpartum", "Depression", "Switch after birth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of chronic hypertension in pregnancy?", "BP ≥ 140/90 before 20 weeks or before pregnancy.")}
${qa("Intern/MO", "Which antihypertensives to stop?", "ACE inhibitors, ARBs, diuretics.")}
${qa("Specialist", "CHAP trial target?", "< 140/90.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CHAP trial, NEJM 2022 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35363951/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Guidance after CHAP (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11062801/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment threshold, drugs", "<span class='warn'>Search summary</span>", "CHAP, ACOG"],["Aspirin, NICE target, delivery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chtnpcalc"]], "qc")}
` }
]
});
