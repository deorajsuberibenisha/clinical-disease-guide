/* Pregnancy at advanced maternal age (35 years and over) — NEW (batch N-278, 22 Dec 2026). Related: prenatal-screening, preconception-care, antenatal-care, preeclampsia-preg, dm-pregnancy, stillbirth, induction-prolonged-pregnancy, multiple-pregnancy, miscarriage-preg, vte-pregnancy. Sources: no search run for this topic this batch — content recalled from RCOG Scientific Impact Paper 34 Induction of labour at term in older mothers (2013), Walker KF, et al. 35/39 trial (NEJM 2016), ACOG Obstetric Care Consensus 11 Pregnancy at age 35 years or older (2022), NICE NG133 hypertension in pregnancy (age ≥ 40 moderate risk factor), NICE NG201, marked. Calculator: amacalc. */
registerPage({
id: "advanced-maternal-age",
title: "Pregnancy at advanced maternal age (35 years and over)",
subtitle: "Pregnancy in women aged 35 or more at delivery; risks increase further at 40 and above, and particularly at 45 and above. Increasingly common worldwide as childbearing is delayed; often with assisted reproduction. Increased risks: Fertility: reduced ovarian reserve; longer time to conceive; assisted reproduction (IVF), with higher rates of multiple pregnancy; Early pregnancy: miscarriage (about 20% at 35–39, 40% or more over 40), ectopic pregnancy, chromosomal anomalies (trisomy 21 risk at term about 1 in 350 at 35, 1 in 100 at 40, 1 in 30 at 45); Maternal: gestational diabetes, pre-eclampsia, pre-existing hypertension, obesity, thromboembolism, placenta praevia, caesarean and operative birth, PPH, maternal death (higher with comorbidities); Fetal and neonatal: preterm birth, fetal growth restriction, stillbirth (risk at 40 weeks in women over 40 similar to that at 41–42 weeks in younger women); Care: Preconception: folic acid (400 micrograms; 5 mg if obesity or diabetes), optimise chronic diseases (BP, diabetes, thyroid), review medicines, weight, smoking and alcohol; discuss fertility timing (refer for assessment after 6 months of trying at 35 or over); Antenatal: offer prenatal screening and diagnostic options; early dating scan; aspirin 75–150 mg from 12 weeks if there is an additional moderate pre-eclampsia risk factor (age 40 or more is a moderate factor in NICE); early OGTT if other risk factors; VTE risk assessment (age over 35 is a risk factor); consider serial growth scans in the third trimester; Timing of birth: RCOG Scientific Impact Paper 34 suggests offering induction of labour at 39 weeks to women aged 40 or more (reduces stillbirth without increasing caesarean, based on the 35/39 trial); Postnatal: contraception, VTE prophylaxis per risk, mental health;",
age: "Pregnant women aged 35 and over", specs: ["obg"],
keywords: ["advanced maternal age pregnancy","pregnancy over 35","pregnancy over 40","age related fertility decline","miscarriage risk maternal age","trisomy 21 risk maternal age","pre-eclampsia aspirin maternal age 40","stillbirth risk older mothers","induction of labour 39 weeks age 40","35/39 trial","preconception care older women","IVF multiple pregnancy"],
related: ["prenatal-screening","preconception-care","antenatal-care","preeclampsia-preg","dm-pregnancy","stillbirth","induction-prolonged-pregnancy","multiple-pregnancy","miscarriage-preg","vte-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Women aged ≥ 35 (especially ≥ 40) have higher risks of infertility, miscarriage, aneuploidy, GDM, pre-eclampsia, placenta praevia, VTE, caesarean and stillbirth — optimise health preconception, offer prenatal screening/diagnosis to all, consider aspirin from 12 weeks with additional risk factors, assess VTE risk, consider third-trimester growth scans, and offer induction at 39 weeks for women ≥ 40.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Age</h4><p>≥ 35 / ≥ 40.</p></div>
<div><h4>Early</h4><p>Miscarriage, T21.</p></div>
<div><h4>Maternal</h4><p>PET, GDM.</p></div>
<div><h4>Late</h4><p>Stillbirth.</p></div>
<div><h4>Aspirin</h4><p>If extra risk.</p></div>
<div><h4>≥ 40</h4><p>IOL 39 wk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older multiparous women in Bhutan, sometimes with grand multiparity and limited spacing, may also have hypertension or diabetes — screen early, advise delivery at a hospital, consider aspirin and plan birth timing; offer family planning after delivery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Higher-risk group needing proactive care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oocyte ageing (aneuploidy), vascular ageing, comorbidities.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine IOL at 39 weeks; growth scan surveillance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often uncomplicated; complications as above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>N/A.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Screening options, OGTT, BP, growth scans as indicated.</li></ul>
` },

{ id: "staging", title: "Maternal age risk tool", html: `
<p>Enter age and factors: the tool lists risks and actions.</p>
<div class="calc" data-calc="amacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Preconception, antenatal surveillance, timing of birth.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("folic_acid")}; ${dr("aspirin")} (pre-eclampsia prophylaxis if indicated); ${dr("enoxaparin")} (VTE risk).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>IVF/egg donation: higher pre-eclampsia risk.</li><li>Age ≥ 45: very high risk; specialist care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["42-year-old primigravida, IVF", "Screening options, aspirin, growth scans, IOL 39 wk"],["37-year-old trying 7 months", "Fertility assessment"],["40-year-old with chronic hypertension", "Aspirin, BP control, specialist ANC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>As listed; maternal morbidity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postnatal contraception, BP and glucose follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant at ≥ 35", [F.s("Screening, risk assessment"), F.a, F.d("Age ≥ 40?"), F.b([["Yes", F.e("Aspirin if extra risk, growth scans, IOL 39 wk")], ["No", F.e("Standard care + individual risk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Offering screening only to older women", "Missed others", "Offer to all"],["Ignoring VTE risk", "PE", "Risk score"],["Not planning birth timing", "Stillbirth", "Discuss IOL"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Age ≥ 35 at delivery.")}
${qa("Intern/MO", "NICE: age ≥ 40 is what pre-eclampsia factor?", "Moderate risk factor.")}
${qa("Specialist", "Trial supporting IOL at 39 weeks?", "35/39 trial.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Walker KF, et al. 35/39 trial: induction at 39 weeks in women aged ≥ 35 (NEJM 2016) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/26934254/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACOG Obstetric Care Consensus 11: Pregnancy at age 35 or older (2022) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/36356261/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">RCOG Scientific Impact Paper 34: Induction of labour in older mothers (2013) (recalled). <a href="https://www.rcog.org.uk/guidance/" target="_blank" rel="noopener">RCOG</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risks, care, IOL timing", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "amacalc"]], "qc")}
` }
]
});
