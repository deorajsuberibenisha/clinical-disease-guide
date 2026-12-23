/* Late preterm and early term infants — NEW (batch N-259, 22 Dec 2026). Related: preterm-child, neonatal-hypoglycaemia, neotherm-child, neojaundice-child, transient-tachypnoea-newborn, breastfeeding, neonatal-hypernatraemic-dehydration, rds-child, pretermlabour-preg, sga-infant. Sources: no search run for this topic this batch — content recalled from AAP clinical report on late-preterm infants (Engle 2007; discharge criteria), BAPM framework for late preterm infants (2017), AAP 2022 hyperbilirubinaemia guideline (gestation-specific thresholds), ALPS trial (Gyamfi-Bannerman, NEJM 2016), WHO 2022 antenatal corticosteroid recommendations, marked. Calculator: latepretermcalc. */
registerPage({
id: "late-preterm-infant",
title: "Late preterm and early term infants",
subtitle: "Late preterm means 34+0 to 36+6 weeks; early term means 37+0 to 38+6. These babies look mature but are physiologically immature. Late preterm is about 70% of all preterm births. Compared with term babies they have higher rates of: Hypothermia; Hypoglycaemia; Feeding difficulties (weak suck, sleepy), dehydration and weight loss; Jaundice: higher, later peak (day 5–7), more kernicterus risk; use gestation-specific phototherapy thresholds; Respiratory distress (TTN, RDS, especially after elective caesarean before 39 weeks), apnoea; Sepsis; Readmission (2–3 times more often); Longer-term: neurodevelopmental and school difficulties; Care: Can usually stay with the mother (postnatal ward, transitional care) if over 2 kg and well; Temperature checks; skin-to-skin, kangaroo care, avoid early bathing; Glucose monitoring (at-risk group); Structured feeding plan: breastfeed 8–12 times a day, wake for feeds, every 3 hours or less; expressed breast milk top-ups by cup, spoon or syringe; lactation support; Daily weight (concern if loss over 8–10%); Bilirubin screening before discharge; Discharge criteria: at least 48 hours of age, stable temperature in a cot, effective feeding (assessed), weight loss under 7–10%, bilirubin plan, car seat, follow-up within 48–72 hours (AAP); Prevention: avoid non-medically indicated delivery before 39 weeks; antenatal corticosteroids at 34–36 weeks in selected cases (ALPS trial; WHO and ACOG differ: increases neonatal hypoglycaemia).",
age: "Newborns", specs: ["neo","obg"],
keywords: ["late preterm infant","34 to 36 weeks baby","early term infant","transitional care","late preterm jaundice kernicterus","late preterm feeding difficulties","late preterm hypoglycaemia hypothermia","elective caesarean before 39 weeks respiratory","discharge criteria late preterm","ALPS trial antenatal steroids late preterm","readmission newborn","kangaroo care"],
related: ["preterm-child","neonatal-hypoglycaemia","neotherm-child","neojaundice-child","transient-tachypnoea-newborn","breastfeeding","neonatal-hypernatraemic-dehydration","rds-child","pretermlabour-preg","sga-infant"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Babies born 34–36 weeks look ready but are not: watch temperature, glucose, feeding (wake 3-hourly, top-ups, daily weights), jaundice (later, higher peak — gestation-specific thresholds) and breathing; discharge only after ≥ 48 h with stable temperature, effective feeding, weight loss &lt; 7–10% and review within 48–72 h.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Weeks</h4><p>34–36+6.</p></div>
<div><h4>Warm</h4><p>Skin-to-skin.</p></div>
<div><h4>Glucose</h4><p>Monitor.</p></div>
<div><h4>Feed</h4><p>3-hourly.</p></div>
<div><h4>Jaundice</h4><p>Later peak.</p></div>
<div><h4>Discharge</h4><p>≥ 48 h + review.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Late preterm babies are often discharged early in Bhutan and readmitted with jaundice or poor feeding — ensure a feeding assessment and bilirubin check before discharge and a follow-up visit within 2–3 days, especially for families far from a hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The largest, most overlooked preterm group ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immature thermoregulation, glucose homeostasis, hepatic conjugation, suck–swallow coordination and lungs.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Late preterm antenatal steroids.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sleepy, poor feeding, jaundice, cold, tachypnoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, hypoglycaemia, congenital heart disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, bilirubin, weight; sepsis screen if unwell.</li></ul>
` },

{ id: "staging", title: "Late preterm tool", html: `
<p>Enter gestation, age and weight change: the tool checks risks and discharge readiness.</p>
<div class="calc" data-calc="latepretermcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Transitional care bundle.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_k")} at birth; usually none else.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Late preterm + SGA: higher hypoglycaemia risk.</li><li>Twins: often late preterm.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["35 weeks, day 2, sleepy, 9% weight loss", "Feeding plan, top-ups, check sodium/bilirubin"],["36 weeks, day 5, bilirubin rising", "Gestation-specific phototherapy threshold"],["Parents want discharge at 24 h", "Not ready — explain risks"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kernicterus, hypernatraemic dehydration, hypoglycaemia, readmission.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Within 48–72 h of discharge; developmental surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Born 34–36 weeks", [F.s("Well, > 2 kg?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Transitional care bundle")], ["No", F.e("Neonatal unit")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as term", "Missed problems", "Structured care"],["Term jaundice thresholds", "Kernicterus", "Gestation-specific"],["Early discharge", "Readmission", "Criteria"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Late preterm range?", "34+0 to 36+6 weeks.")}
${qa("Intern/MO", "Minimum stay?", "≥ 48 h.")}
${qa("Specialist", "ALPS trial effect?", "Less respiratory support, more hypoglycaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Engle WA, et al. AAP clinical report on late-preterm infants (2007) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/17200287/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAP 2022 hyperbilirubinaemia guideline (recalled). <a href="https://publications.aap.org/pediatrics/article/150/3/e2022058859/188726" target="_blank" rel="noopener">AAP</a></li>
<li id="ref-3">Gyamfi-Bannerman C, et al. ALPS trial (NEJM 2016) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa1516783" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risks, care, discharge", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "latepretermcalc"]], "qc")}
` }
]
});
