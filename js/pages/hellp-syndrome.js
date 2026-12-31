/* HELLP syndrome (haemolysis, elevated liver enzymes, low platelets) — NEW (batch N-367, 22 Dec 2026). Related: preeclampsia-preg, acute-fatty-liver-pregnancy, aki-pregnancy, thrombocytopenia-pregnancy, dic-adult, maternal-collapse, vte-pregnancy, haemolytic-anaemia, ttp-hus, thrombocytopenia-approach. Sources (search summaries): HELLP review PubMed 19245695 (Tennessee criteria; delivery after 34 weeks or with deterioration; steroids); StatPearls NBK560615 (Mississippi class, immediate delivery ≥ 34 weeks after stabilisation, earlier indications DIC; corticosteroid regimens); AAFP 1999. Magnesium, BP, platelet thresholds for surgery, liver rupture, postpartum onset recalled, marked. Calculator: hellpcalc. */
registerPage({
id: "hellp-syndrome",
title: "HELLP syndrome (haemolysis, elevated liver enzymes, low platelets)",
subtitle: "Tennessee criteria (via search summary): LDH > 600 U/L, AST ≥ 70 U/L and platelets < 100 ×10⁹/L, all three. Mississippi class I platelets ≤ 50, class II 50–100, class III 100–150 (highest risk in class I). Deliver after stabilisation at ≥ 34 weeks or with deterioration (DIC, liver haematoma, fetal distress); 24–34 weeks and stable: steroids then delivery (betamethasone 12 mg × 2 or dexamethasone 6 mg × 4). Recalled: Epigastric/right upper quadrant pain, nausea, malaise; BP may be only mildly raised; Magnesium sulfate and BP control as for severe pre-eclampsia; Platelets before caesarean section/regional anaesthesia; Liver rupture is rare but lethal; Can occur after birth;",
age: "Pregnant and postpartum women", specs: ["obg","emerg"],
keywords: ["HELLP","HELLP syndrome","haemolysis elevated liver enzymes low platelets","pregnancy low platelets epigastric pain","Tennessee criteria","Mississippi classification","partial HELLP","liver haematoma pregnancy","postpartum HELLP"],
related: ["preeclampsia-preg","acute-fatty-liver-pregnancy","aki-pregnancy","thrombocytopenia-pregnancy","dic-adult","maternal-collapse","vte-pregnancy","haemolytic-anaemia","ttp-hus","thrombocytopenia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HELLP is a severe form of pre-eclampsia in which red cells break down, liver enzymes rise and platelets fall; any pregnant or recently delivered woman with upper abdominal or right-sided pain, nausea or feeling unwell needs a blood pressure check, platelet count, LDH and liver tests — and confirmed HELLP means stabilising with magnesium sulfate and blood pressure control, correcting clotting, giving steroids for the baby if under 34 weeks, and planning delivery.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Epigastric pain.</p></div>
<div><h4>Labs</h4><p>LDH, AST, platelets.</p></div>
<div><h4>Seizure</h4><p>MgSO₄.</p></div>
<div><h4>BP</h4><p>Labetalol/nifedipine.</p></div>
<div><h4>≥ 34 wk</h4><p>Deliver.</p></div>
<div><h4>Postpartum</h4><p>Can start after birth.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, HELLP is managed with the national pre-eclampsia protocol (magnesium sulfate Pritchard or Zuspan regimen); refer from district hospitals to a regional referral hospital with blood bank and theatre once the mother is stable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Complicates about 10–20% of severe pre-eclampsia; 10–15% have normal blood pressure at first (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Placental endothelial injury → microangiopathic haemolysis, platelet consumption, periportal liver necrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of dexamethasone to improve maternal platelets is not supported; steroids are for fetal lungs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Right upper quadrant/epigastric pain, nausea, vomiting, malaise.</li><li>Hypertension, proteinuria (may be absent).</li><li>Bleeding, jaundice, oliguria, shoulder pain (liver capsule).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acute fatty liver of pregnancy, TTP/HUS, viral hepatitis, gallstones, gastritis, ITP.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film (schistocytes), LDH, AST/ALT, bilirubin, creatinine, glucose, coagulation, fibrinogen.</li><li>Urine protein; liver ultrasound if severe pain; CTG, fetal growth scan.</li></ul>
` },

{ id: "staging", title: "HELLP tool", html: `
<p>Enter results: the tool checks Tennessee criteria and Mississippi class.</p>
<div class="calc" data-calc="hellpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Admit to HDU/labour ward; magnesium sulfate; treat BP ≥ 160/110 urgently.${r(1,2)}</li><li>≥ 34 weeks, or DIC, liver haematoma, renal failure, abruption, fetal compromise: deliver after stabilising.</li><li>24–34 weeks and stable: corticosteroids, then deliver within 48 h.</li><li>Platelets: transfuse if &lt; 50 before caesarean (some use &lt; 20 for vaginal birth) or if bleeding; avoid regional anaesthesia if platelets &lt; 75–80 (recalled).</li><li>Monitor labs 6–12-hourly for 48 h after birth.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("magnesium_sulfate")}; ${dr("labetalol")}, ${dr("nifedipine")} or ${dr("hydralazine")}; ${dr("dexamethasone")} for fetal lungs; ${dr("oxytocin")} after birth.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum HELLP (up to 30%): usually within 48 h; same treatment.</li><li>Future pregnancies: higher risk; aspirin from 12 weeks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["30 weeks, platelets 80, stable", "Steroids, MgSO₄, deliver within 48 h"],["Severe RUQ pain, falling Hb", "Liver haematoma/rupture — USS/CT, surgeons"],["Day 1 postpartum, platelets 40", "Postpartum HELLP — MgSO₄, monitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>DIC, abruption, AKI, pulmonary oedema, liver haematoma/rupture, eclampsia, maternal and fetal death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP review at 1–2 weeks; screen for chronic hypertension and kidney disease; counsel on recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant + epigastric pain", [F.s("BP, FBC, LDH, AST"), F.a, F.d("Tennessee criteria met?"), F.b([["Yes", F.e("MgSO₄, BP, plan delivery")], ["No", F.e("Repeat labs; other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling pain as gastritis", "Missed HELLP", "Check BP, platelets"],["Normal BP reassures", "HELLP without hypertension", "Do labs anyway"],["Stopping monitoring at delivery", "Postpartum worsening", "Labs 48 h after"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does HELLP stand for?", "Haemolysis, elevated liver enzymes, low platelets.")}
${qa("Intern/MO", "Platelet level for Mississippi class I?", "≤ 50 ×10⁹/L.")}
${qa("Specialist", "Indications for immediate delivery?", "≥ 34 weeks, DIC, liver haematoma, fetal compromise.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HELLP syndrome review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19245695/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls HELLP syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK560615/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, delivery timing, steroids", "<span class='warn'>Search summary</span>", "Review, StatPearls"],["Platelet thresholds, postpartum", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hellpcalc"]], "qc")}
` }
]
});
