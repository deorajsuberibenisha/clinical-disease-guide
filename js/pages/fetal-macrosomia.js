/* Suspected fetal macrosomia (large for gestational age) — NEW (batch N-277, 22 Dec 2026). Related: dm-pregnancy, idm-child, obesity-pregnancy, intrapartum-emergencies, birth-injury, induction-prolonged-pregnancy, neonatal-hypoglycaemia, caesarean-section, pph-preg, antenatal-care. Sources: no search run for this topic this batch — content recalled from ACOG Practice Bulletin 216 Macrosomia (2020: offer CS at EFW ≥ 5000 g without diabetes, ≥ 4500 g with diabetes), Boulvain M, et al. Induction for suspected fetal macrosomia (Cochrane 2016 / Lancet 2015 DAME trial), NICE NG207 Inducing labour (2021), NICE NG3 Diabetes in pregnancy, RCOG Green-top 42 Shoulder dystocia, marked. Calculator: macrocalc. */
registerPage({
id: "fetal-macrosomia",
title: "Suspected fetal macrosomia (large for gestational age)",
subtitle: "Macrosomia: birthweight over 4000 g (some use 4500 g, with higher risk). Large for gestational age (LGA): estimated fetal weight (EFW) or abdominal circumference above the 90th centile. Risk factors: maternal diabetes (pre-existing or gestational; poorly controlled glucose causes fetal hyperinsulinism and fat deposition), maternal obesity, excess gestational weight gain, previous macrosomic baby, post-term pregnancy, multiparity, male fetus, parental size; rarely overgrowth syndromes (Beckwith–Wiedemann). Risks: Maternal: prolonged labour, operative delivery, caesarean, PPH, perineal trauma (third- and fourth-degree tears); Fetal and neonatal: shoulder dystocia (risk rises steeply above 4500 g, especially in diabetes), brachial plexus injury, fractures, birth asphyxia, neonatal hypoglycaemia, later obesity and metabolic disease; Diagnosis: symphysis–fundal height above expected, then ultrasound biometry. Ultrasound EFW has an error of about 10–15%, and both clinical and ultrasound estimates are imprecise at term. Management: Optimise glucose control in diabetes (diet, metformin, insulin); screen for gestational diabetes (OGTT) if LGA is found without known diabetes; Counsel about options and risks (shared decision-making); Induction of labour: for suspected macrosomia in women without diabetes, induction at or after 38–39 weeks reduces shoulder dystocia and fractures (Cochrane, Boulvain 2015), but may increase third- and fourth-degree tears. NICE NG207 (2021) says to discuss induction, caesarean or expectant management. In diabetes, NICE suggests delivery between 37+0 and 38+6 weeks; Elective caesarean: ACOG suggests offering it when EFW is 5000 g or more without diabetes, or 4500 g or more with diabetes (to prevent brachial plexus injury); Labour: anticipate shoulder dystocia (experienced staff, McRoberts and suprapubic pressure ready); avoid mid-cavity instrumental delivery if possible; active management of the third stage (PPH risk); Neonate: early feeding and glucose monitoring for hypoglycaemia (especially infants of diabetic mothers);",
age: "Pregnant women", specs: ["obg"],
keywords: ["fetal macrosomia","large for gestational age LGA","estimated fetal weight over 4000 g 4500 g","shoulder dystocia risk macrosomia","gestational diabetes macrosomia","induction of labour suspected macrosomia","elective caesarean 5000 g 4500 g diabetes","ultrasound estimated fetal weight error","brachial plexus injury","neonatal hypoglycaemia infant of diabetic mother","symphysis fundal height large","NICE NG207 induction"],
related: ["dm-pregnancy","idm-child","obesity-pregnancy","intrapartum-emergencies","birth-injury","induction-prolonged-pregnancy","neonatal-hypoglycaemia","caesarean-section","pph-preg","antenatal-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspected macrosomia (EFW &gt; 4000 g or &gt; 90th centile) raises risks of shoulder dystocia, brachial plexus injury, tears, caesarean and PPH; screen/treat diabetes, counsel that ultrasound estimates are imprecise, discuss induction from 38–39 weeks (reduces dystocia), offer caesarean at EFW ≥ 5000 g (≥ 4500 g with diabetes), prepare for shoulder dystocia, and monitor the baby for hypoglycaemia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 4000 g / &gt; 90th.</p></div>
<div><h4>Cause</h4><p>Diabetes, obesity.</p></div>
<div><h4>Risk</h4><p>Shoulder dystocia.</p></div>
<div><h4>Estimate</h4><p>± 15% error.</p></div>
<div><h4>Offer CS</h4><p>≥ 5000 / ≥ 4500 DM.</p></div>
<div><h4>Baby</h4><p>Glucose checks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rising gestational diabetes and obesity in Bhutan increase macrosomia; screen with OGTT per national ANC protocol, plan delivery at a hospital with obstetric and neonatal cover, and ensure staff drill shoulder dystocia manoeuvres ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common obstetric problem ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Maternal hyperglycaemia → fetal hyperinsulinaemia → growth of insulin-sensitive tissues (shoulders, abdomen).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Induction vs expectant; CS thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Large SFH, polyhydramnios in diabetes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Wrong dates, polyhydramnios, multiple pregnancy, fibroids, overgrowth syndromes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound EFW/AC, OGTT, HbA1c.</li></ul>
` },

{ id: "staging", title: "Macrosomia plan tool", html: `
<p>Enter EFW and features: the tool suggests options.</p>
<div class="calc" data-calc="macrocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Glucose control, counselling, delivery planning.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")}, ${dr("insulin_nph")} (diabetes); ${dr("oxytocin")} (induction, AMTSL).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Previous shoulder dystocia: discuss elective CS.</li><li>Obesity: EFW less accurate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["EFW 4300 g at 38 weeks, no diabetes", "Discuss induction vs expectant"],["GDM on insulin, EFW 4700 g", "Offer elective CS"],["Prolonged second stage, large baby", "Senior review; prepare for dystocia; avoid mid-cavity rotation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shoulder dystocia, BPI, tears, PPH, neonatal hypoglycaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postnatal OGTT if GDM; neonatal glucose.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected LGA", [F.s("Ultrasound EFW, OGTT"), F.a, F.d("EFW ≥ 5000 g (≥ 4500 g DM)?"), F.b([["Yes", F.e("Offer elective CS")], ["No", F.e("Discuss induction 38–39 wk vs expectant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting EFW exactly", "Over/under treatment", "Counsel on error"],["Missing GDM", "Ongoing growth", "OGTT"],["Unprepared for dystocia", "Injury", "Drills, senior staff"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Macrosomia definition?", "Birthweight > 4000 g.")}
${qa("Intern/MO", "Main fetal risk?", "Shoulder dystocia/brachial plexus injury.")}
${qa("Specialist", "ACOG CS threshold with diabetes?", "EFW ≥ 4500 g.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Practice Bulletin 216: Macrosomia (2020) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/31856124/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Boulvain M, et al. Induction for suspected macrosomia (Lancet 2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/25862517/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE NG207. Inducing labour (2021) (recalled). <a href="https://www.nice.org.uk/guidance/ng207" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, thresholds, induction", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "macrocalc"]], "qc")}
` }
]
});
