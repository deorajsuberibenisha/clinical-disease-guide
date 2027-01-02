/* Acute fatty liver of pregnancy (AFLP) — NEW (batch N-202, 22 Dec 2026). Related: preeclampsia-preg, cholestasis-pregnancy, acute-liver-failure-adult, aki-pregnancy, dic-adult, hyperemesis-preg, pph-preg, hepatitis-adult, fatty-acid-oxidation-disorders, multiple-pregnancy. Sources (search summaries): AFLP reviews (PMC5889153; PMC9423005; core.ac.uk 201525627; PMC7384942; PMC10939648; StatPearls point-of-care 21646; Med Sci Monit table PMC6034557; BMJ Gynaecology &amp; Obstetric Clinical Medicine 3:82): Swansea criteria internationally accepted, 15 clinical/pathological/radiological findings (often listed 14); PPV 85%, NPV 100% for microvesicular steatosis; strict use may delay diagnosis; not specific (positive in other ALF); management urgent delivery and managing ALF complications; fetal LCHAD deficiency up to 50-fold maternal liver disease (AFLP/HELLP); child should have molecular LCHAD testing; severe coagulopathy, rapid progression, high mortality. Swansea ≥ 6 cut-off, incidence, risk factors, hypoglycaemia glucose infusion, FFP/cryo/platelets, liver transplant rare, recurrence, maternal mortality now &lt; 10% recalled, marked. Calculator: swanseacalc. */
registerPage({
id: "acute-fatty-liver-pregnancy",
title: "Acute fatty liver of pregnancy (AFLP)",
subtitle: "Acute fatty liver of pregnancy is rare (about 1 in 7,000–20,000) but life-threatening: microvesicular fatty infiltration of the liver, usually in the third trimester or early postpartum. Risk factors are twins, a male fetus, low BMI and fetal LCHAD deficiency (up to 50-fold increased risk). It presents with nausea, vomiting, abdominal pain, polydipsia, malaise and jaundice, progressing to acute liver failure. Typical features are hypoglycaemia, coagulopathy (raised PT, low fibrinogen), AKI, encephalopathy, raised urate, ammonia and white cell count, and often hypertension, overlapping with HELLP. The Swansea criteria (6 or more of 14 in the absence of another cause) are the accepted diagnostic tool. Management is prompt delivery after maternal stabilisation, in a multidisciplinary HDU/ICU setting. Correct hypoglycaemia with glucose infusion and coagulopathy with FFP, cryoprecipitate and platelets. Manage AKI, encephalopathy and PPH, and refer to a liver unit if deteriorating. Test the baby (and later pregnancies) for LCHAD deficiency.",
age: "Third-trimester and postpartum women", specs: ["obg","gi","medicine"],
keywords: ["acute fatty liver of pregnancy","AFLP","Swansea criteria","LCHAD deficiency","pregnancy liver failure","hypoglycaemia pregnancy","coagulopathy pregnancy","HELLP vs AFLP","microvesicular steatosis","third trimester jaundice","fibrinogen low pregnancy","delivery liver failure"],
related: ["preeclampsia-preg","cholestasis-pregnancy","acute-liver-failure-adult","aki-pregnancy","dic-adult","hyperemesis-preg","pph-preg","hepatitis-adult","fatty-acid-oxidation-disorders","multiple-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Swansea criteria are the accepted diagnostic tool (high NPV for microvesicular steatosis);${r(1,2)} management = urgent delivery and managing liver failure;${r(3)} fetal LCHAD deficiency raises risk up to 50-fold.${r(2)}</p>
<div class="glance">
<div><h4>When</h4><p>3rd trimester.</p></div>
<div><h4>Clues</h4><p>Vomiting, jaundice.</p></div>
<div><h4>Labs</h4><p>↓ glucose, ↑ INR.</p></div>
<div><h4>Score</h4><p>Swansea ≥ 6.</p></div>
<div><h4>Treat</h4><p>Deliver.</p></div>
<div><h4>Baby</h4><p>LCHAD test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check blood glucose and coagulation in any late-pregnancy woman with vomiting or jaundice; stabilise with 10% dextrose and FFP, and refer urgently to JDWNRH for delivery and HDU care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Maternal mortality historically ~75%, now &lt; 10–20% with early delivery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fetal fatty-acid oxidation defects (LCHAD) send toxic metabolites to the mother; mitochondrial dysfunction causes microvesicular steatosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Swansea specificity; need for biopsy (rarely).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Malaise, anorexia, nausea/vomiting, epigastric/RUQ pain, polydipsia/polyuria (DI), jaundice, encephalopathy, ascites, bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HELLP/pre-eclampsia, viral hepatitis (HEV), cholestasis of pregnancy, drug-induced liver injury, TTP/HUS, sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, LFT, bilirubin, PT/INR, fibrinogen, FBC, U&E, urate, ammonia, lactate.</li><li>Ultrasound (bright liver/ascites); hepatitis serology.</li></ul>
` },

{ id: "staging", title: "Swansea tool", html: `
<p>Tick findings: the tool counts Swansea criteria.</p>
<div class="calc" data-calc="swanseacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stabilise: 10% dextrose infusion, correct coagulopathy (FFP, cryoprecipitate, platelets), BP control.</li><li>Prompt delivery (mode by obstetric factors).${r(3)}</li><li>HDU/ICU; manage AKI, encephalopathy, PPH, infection.</li><li>Liver unit referral if worsening after delivery.</li><li>Neonatal LCHAD testing; counsel future pregnancies.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")} 10%; ${dr("vitamin_k")}; ${dr("oxytocin")} after the birth; FFP and cryoprecipitate for delivery or bleeding.</p>
<p>${dr("tranexamic_acid")}: for postpartum haemorrhage only. Its label says not to give it when there is active clotting inside the vessels (DIC), which is common here, so decide with the senior team ${r(6)}.</p>
<p>High blood pressure: ${dr("hydralazine_iv", "hydralazine IV")} is the safer choice ${LB.exp()}. The labetalol label says to stop it if there is jaundice or liver injury ${r(7)}.</p>
<p>Do not give lactulose: it has not been shown to help in acute liver failure and can swell the bowel ${r(4, 5)}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Twins: higher risk.</li><li>Previous AFLP: recurrence possible, especially with LCHAD.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["34 weeks, vomiting, glucose 2.5, INR 2", "AFLP — glucose, FFP, deliver"],["HELLP vs AFLP unclear", "Same priority: stabilise and deliver"],["Postpartum worsening, encephalopathy", "Liver unit"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, DIC, PPH, AKI, pancreatitis, diabetes insipidus, fetal death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFT normalisation over weeks; genetics.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Late pregnancy vomiting/jaundice", [F.s("Glucose, INR, LFT, urate"), F.a, F.d("Swansea ≥ 6?"), F.b([["Yes", F.e("Stabilise → deliver; HDU")], ["No", F.e("Consider HELLP, hepatitis, ICP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as hyperemesis late in pregnancy", "Delay", "Check LFT/glucose"],["Not checking glucose", "Hypoglycaemic coma", "Hourly glucose"],["Delivering before correcting clotting", "Haemorrhage", "Correct first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Trimester?", "Third (or early postpartum).")}
${qa("Intern/MO", "Diagnostic criteria?", "Swansea criteria.")}
${qa("Specialist", "Fetal enzyme defect?", "LCHAD deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AFLP review (PMC5889153) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5889153" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AFLP review (PMC9423005) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9423005" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls. Acute fatty liver of pregnancy (via search summary). <a href="https://www.statpearls.com/point-of-care/21646" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-4">Pan JJ, Fontana RJ. CAQ Corner: Acute liver failure management and liver transplantation. <i>Liver Transpl</i> 2022;28(10):1664–1673. <a href="https://doi.org/10.1002/lt.26503" target="_blank" rel="noopener">doi:10.1002/lt.26503</a></li>
<li id="ref-5">Merck Manual Professional Edition. Acute liver failure. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/acute-liver-failure" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">US prescribing information: tranexamic acid injection (2024): not to be used with active intravascular clotting. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00630e54-0e84-465d-96a5-63486c87dcd9" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-7">US prescribing information: labetalol injection: stop if jaundice or liver injury. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1b96ddc9-d0c3-488a-a113-66491fd3d899" target="_blank" rel="noopener">DailyMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Swansea, delivery, LCHAD, coagulopathy", "<span class='warn'>Search summary</span>", "Reviews"],["Supportive details, cut-off", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "swanseacalc"]], "qc")}
` }
]
});
