/* Recurrent pregnancy loss (recurrent miscarriage) — NEW (batch N-167, 22 Dec 2026). Related: miscarriage-preg, antiphospholipid-syndrome, thyroid-pregnancy, dm-pregnancy, infertility-adult, fibroids-adult, antenatal-care, preconception-care, vte-pregnancy, pcos-adult. Sources (search summaries): ESHRE guideline RPL update 2022 (PubMed 36873081; PMC9982362): RPL after ≥ 2 losses including after ART; 11 updated recommendations on investigations/treatments, new adenomyosis recommendation; TPO antibodies relevant; does not cover isolated miscarriage. Comparison table: ESHRE 2 losses vs RCOG 2011 3 losses (&lt; 24 weeks). DGGG/OEGGG/SGGG 2022 guideline. APS testing (lupus anticoagulant, aCL, anti-β2GPI ×2, 12 weeks apart), pelvic ultrasound/3D, TSH/TPO, pregnancy tissue genetics, aspirin + LMWH for APS, PRISM vaginal progesterone 400 mg bd with bleeding and prior loss, lifestyle, supportive care recalled, marked. Calculator: rplcheck. */
registerPage({
id: "recurrent-miscarriage",
title: "Recurrent pregnancy loss (recurrent miscarriage)",
subtitle: "Losing two or more pregnancies is devastating, and couples deserve a structured, compassionate assessment. Check for antiphospholipid syndrome, uterine anomalies and thyroid disease, and karyotype the pregnancy tissue where possible. Treat what is found; low-dose aspirin plus heparin helps antiphospholipid syndrome. Many couples have no cause found, and most still go on to have a live birth with supportive care.",
age: "Women of reproductive age, couples", specs: ["obg"],
keywords: ["recurrent pregnancy loss","recurrent miscarriage","RPL","habitual abortion","two miscarriages","three miscarriages","antiphospholipid miscarriage","progesterone miscarriage","uterine septum","karyotype miscarriage"],
related: ["miscarriage-preg","antiphospholipid-syndrome","thyroid-pregnancy","dm-pregnancy","infertility-adult","fibroids-adult","antenatal-care","preconception-care","vte-pregnancy","pcos-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ESHRE: RPL after two or more losses;${r(1,2)} test for APS, thyroid function/TPO, uterine anomalies ${LB.exp()}; supportive care for unexplained RPL.${r(1)}</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 2 losses (ESHRE).</p></div>
<div><h4>Test</h4><p>APS, TSH, ultrasound.</p></div>
<div><h4>APS</h4><p>Aspirin + LMWH.</p></div>
<div><h4>Uterus</h4><p>Septum resection.</p></div>
<div><h4>Unexplained</h4><p>~50%.</p></div>
<div><h4>Support</h4><p>Early scans, care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Antiphospholipid antibodies and karyotyping are sent through JDWNRH to referral laboratories; TSH and ultrasound are available at regional hospitals ${LB.loc()}. Enoxaparin and aspirin are on the essential list ${LB.loc()}. Address stigma — losses are rarely caused by the woman's actions.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–2% of couples experience RPL ${LB.exp()}; the chance of a live birth remains good even after several losses, decreasing with maternal age and number of losses.</p>
` },

{ id: "patho", title: "Causes", html: `
<p>Antiphospholipid syndrome, embryonic chromosomal abnormality (increases with maternal age), parental balanced translocation (uncommon), uterine anomalies (septate uterus), thyroid disease, poorly controlled diabetes, obesity, smoking, alcohol.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition (2 vs 3 losses) and role of progesterone, parental karyotyping and thrombophilia testing differ between ESHRE, RCOG and others.${r(1,3)}</p>
` },

{ id: "presentation", title: "History", html: `
<ul><li>Number and gestation of losses, scans showing fetal heart, previous live births, bleeding pattern.</li><li>Thrombosis history, autoimmune features, menstrual pattern, medications, lifestyle.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sporadic losses by chance, ectopic pregnancy, molar pregnancy, second-trimester loss from cervical insufficiency (different pathway).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>APS: lupus anticoagulant, anticardiolipin, anti-β2-glycoprotein I — repeat after 12 weeks if positive.</li><li>TSH and TPO antibodies; HbA1c if diabetic risk.</li><li>Pelvic ultrasound (3D if available) for uterine anomaly.</li><li>Genetic analysis of pregnancy tissue where possible; parental karyotype selectively ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "RPL work-up tool", html: `
<p>Enter losses and findings: the tool suggests tests and treatment.</p>
<div class="calc" data-calc="rplcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>APS: low-dose aspirin from conception plus prophylactic LMWH from positive pregnancy test ${LB.exp()}.</li><li>Septate uterus: hysteroscopic assessment/resection by specialist.</li><li>Subclinical/overt hypothyroidism: levothyroxine per thyroid guideline.</li><li>Previous loss with bleeding in early pregnancy: vaginal progesterone 400 mg twice daily (PRISM-based guidance) ${LB.exp()}.</li><li>Lifestyle: stop smoking, limit alcohol and caffeine, healthy weight, folic acid.</li><li>Supportive care: early pregnancy unit, early scans, psychological support.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("aspirin_acs")} low dose (75–150 mg), ${dr("enoxaparin")} prophylactic dose for APS; ${dr("thyroxine")}; ${dr("folic_acid")}; vaginal progesterone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Age &gt; 35: higher aneuploidy risk; counsel on outcomes.</li><li>Second-trimester loss: assess cervical insufficiency (cerclage), infection.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Three losses, lupus anticoagulant positive twice", "Aspirin + LMWH next pregnancy"],["Two losses, all tests normal", "Reassure (good prognosis), supportive care"],["Bleeding at 7 weeks after previous losses", "Vaginal progesterone, early pregnancy care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, anxiety, relationship stress; APS also causes pre-eclampsia, growth restriction, thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Early pregnancy unit contact at next pregnancy; serial scans; psychological support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Two or more losses", [F.s("History; APS, TSH/TPO, ultrasound, tissue genetics"), F.a, F.d("Cause found?"), F.b([["Yes", F.e("Treat: APS aspirin+LMWH, septum, thyroid")], ["No", F.e("Supportive care; progesterone if bleeding; lifestyle")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for third loss", "Delayed care", "Assess after two"],["Single APS test", "Over/under-diagnosis", "Repeat at 12 weeks"],["Unproven immunotherapy", "Harm, cost", "Evidence-based care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ESHRE definition of RPL?", "Two or more pregnancy losses.")}
${qa("Intern/MO", "Treatment for APS-related RPL?", "Low-dose aspirin plus prophylactic heparin (LMWH).")}
${qa("Specialist", "Commonest cause of sporadic loss?", "Embryonic chromosomal abnormality.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESHRE Guideline Group on RPL. Recurrent pregnancy loss: an update in 2022 (PubMed 36873081) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36873081/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESHRE RPL guideline 2022 (PMC9982362) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9982362" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Comparison of RPL guidelines (PMC10298962) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10298962/table/jcm-12-04074-t001" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, scope, TPO", "<span class='warn'>Search summary</span>", "ESHRE 2022"],["APS regimen, progesterone, investigations", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rplcheck"]], "qc")}
` }
]
});
