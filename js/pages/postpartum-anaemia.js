/* Postpartum anaemia — NEW (batch N-280, 22 Dec 2026). Related: anaemia-preg, pph-preg, postnatal-care, transfusion-adult, iron-studies-interpretation, anaemia-adult, caesarean-section, ppd-preg, breastfeeding, iron-deficiency-without-anaemia. Sources: no search run for this topic this batch — content recalled from British Society for Haematology guideline on iron deficiency in pregnancy (Pavord S, et al. 2019/2020: postpartum anaemia Hb &lt; 100 g/L), WHO recommendations on postnatal iron supplementation, RCOG Green-top 47 Blood transfusion in obstetrics (2015), Cochrane reviews of IV vs oral iron postpartum, marked. Calculator: ppanaemiacalc. */
registerPage({
id: "postpartum-anaemia",
title: "Postpartum anaemia",
subtitle: "Haemoglobin below 100 g/L within the first weeks after birth (BSH 2019). Common: up to 50% in low- and middle-income countries. Causes are antenatal iron deficiency plus blood loss at delivery (postpartum haemorrhage, caesarean). Effects: fatigue, breathlessness, palpitations, low mood (linked to postnatal depression), impaired breastfeeding and bonding, infection risk, slower recovery. Assessment: check Hb at 24–48 hours after PPH over 500 mL, after caesarean, or with antenatal anaemia or symptoms; ferritin (raised by inflammation early postpartum; interpret with CRP); exclude ongoing bleeding (retained products, uterine atony). Treatment (BSH 2019 guideline, recalled): Hb 70–100 g/L and stable: oral iron (e.g. 40–80 mg elemental iron once daily or on alternate days) for at least 3 months, then check Hb at 2–4 weeks (expect a rise of about 10–20 g/L) and replenish stores. Constipation and dyspepsia are common side effects; Intravenous iron (ferric carboxymaltose, ferric derisomaltose, iron sucrose): if oral iron is not tolerated or ineffective, Hb is under about 90 g/L with symptoms, or a fast rise is needed (e.g. PPH). Faster Hb rise, fewer GI effects; small hypersensitivity risk; hypophosphataemia with ferric carboxymaltose; Red cell transfusion: for ongoing bleeding, haemodynamic instability or severe symptomatic anaemia (often Hb under 70 g/L with symptoms), one unit at a time with reassessment. Avoid transfusing stable women purely for a number; consent includes alloimmunisation risk for future pregnancies; Breastfeeding is compatible with oral and IV iron; Prevention: treat antenatal anaemia; active management of the third stage (oxytocin) and tranexamic acid for PPH; delayed cord clamping benefits the baby.",
age: "Postpartum women", specs: ["obg","medicine"],
keywords: ["postpartum anaemia","postnatal anaemia","haemoglobin below 100 postpartum","iron deficiency after childbirth","intravenous iron postpartum ferric carboxymaltose","oral iron alternate days","transfusion postpartum haemorrhage","BSH 2019 iron deficiency pregnancy","fatigue after birth anaemia","postnatal depression anaemia","ferritin postpartum CRP","iron sucrose"],
related: ["anaemia-preg","pph-preg","postnatal-care","transfusion-adult","iron-studies-interpretation","anaemia-adult","caesarean-section","ppd-preg","breastfeeding","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hb &lt; 100 g/L after birth is common (antenatal iron deficiency + delivery blood loss) and causes fatigue, low mood and poor recovery — check Hb after PPH/caesarean or symptoms, exclude ongoing bleeding, give oral iron for 3 months if stable, IV iron when oral fails or rapid repletion is needed, and reserve transfusion for bleeding, instability or severe symptomatic anaemia (one unit then reassess).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>Hb &lt; 100.</p></div>
<div><h4>Check</h4><p>After PPH/CS.</p></div>
<div><h4>Oral</h4><p>3 months.</p></div>
<div><h4>IV iron</h4><p>If fails/severe.</p></div>
<div><h4>Transfuse</h4><p>Unstable.</p></div>
<div><h4>Prevent</h4><p>Treat antenatally.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, iron–folic acid is given free through MCH services; continue it for 3 months postpartum, check Hb before discharge after PPH or caesarean, and use iron sucrose at hospitals for women who cannot tolerate oral iron ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common and treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Iron deficit + blood loss; haemodilution resolves over first week.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IV iron thresholds; Hb transfusion threshold.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, pallor, tachycardia, breathlessness, low mood.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ongoing bleeding, haemolysis (HELLP), thalassaemia trait, folate/B12 deficiency, sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin + CRP, reticulocytes if unclear.</li></ul>
` },

{ id: "staging", title: "Postpartum anaemia plan", html: `
<p>Enter Hb and features: the tool suggests iron route or transfusion.</p>
<div class="calc" data-calc="ppanaemiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral → IV iron → transfusion by severity.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ferrous")} (oral); ${dr("iron_sucrose")} (IV); ${dr("folic_acid")}; ${dr("tranexamic_acid")} (PPH).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Jehovah's Witnesses: IV iron, cell salvage planning.</li><li>Thalassaemia: check ferritin before iron.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hb 82 after PPH, stable, tired", "IV iron"],["Hb 65, tachycardic, still bleeding", "Treat bleeding, transfuse"],["Hb 95, asymptomatic", "Oral iron 3 months"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, infection, poor lactation, transfusion reactions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb at 2–4 weeks; ferritin at 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postpartum Hb < 100", [F.s("Bleeding/instability?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Stop bleeding, transfuse 1 unit, reassess")], ["No", F.e("Oral iron; IV if Hb < 90 symptomatic or intolerant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Transfusing stable women", "Alloimmunisation, risk", "Iron instead"],["Missing ongoing bleeding", "Collapse", "Assess uterus/vitals"],["Stopping iron at discharge", "Persistent deficiency", "3 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Postpartum anaemia threshold?", "Hb < 100 g/L.")}
${qa("Intern/MO", "Oral iron duration?", "At least 3 months.")}
${qa("Specialist", "When IV iron?", "Oral intolerance/failure or need for rapid repletion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pavord S, et al. BSH guideline: iron deficiency in pregnancy (2020) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/31631293/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RCOG Green-top 47. Blood transfusion in obstetrics (recalled). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-3">WHO. Postnatal iron supplementation guidance (recalled). <a href="https://www.who.int/publications/i/item/9789241549585" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, treatment thresholds", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ppanaemiacalc"]], "qc")}
` }
]
});
