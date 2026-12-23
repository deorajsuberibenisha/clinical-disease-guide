/* Prelabour rupture of membranes (term PROM and preterm PPROM) — NEW (batch N-202, 22 Dec 2026). Related: pretermlabour-preg, labour-preg, induction-prolonged-pregnancy, amniotic-fluid-disorders, neosepsis-child, gbs-adult, fever-pregnancy, intrapartum-emergencies, preterm-child, puerperal-preg. Sources (search summaries): NICE NG25 Preterm labour and birth (recommendations; 2022 update; resources): P-PROM oral erythromycin 250 mg qds max 10 days or until established labour; do not offer co-amoxiclav as prophylaxis (GPnotebook summary); oral penicillin if erythromycin not tolerated (Frimley ICB); NHS Scotland PPROM guideline Dec 2021: erythromycin 250 mg qds 10 days if no chorioamnionitis, amoxicillin alternative; Sherwood Forest PPROM guideline. Term PROM ~8%, 60% labour in 24 h, induction vs expectant ≤ 24 h (NICE NG207/ACOG 2020), IOL at 34–37 weeks considerations (PPROMT), steroids 24–34+6, MgSO4 &lt; 30 (NICE)/32 weeks, digital exam avoidance, IGFBP-1/PAMG-1 tests, chorioamnionitis criteria, GBS prophylaxis recalled, marked. Calculator: promcalc. */
registerPage({
id: "prelabour-rupture-of-membranes",
title: "Prelabour rupture of membranes (term PROM and preterm PPROM)",
subtitle: "Prelabour rupture of membranes means the membranes rupture before labour starts. At term (PROM, about 8% of pregnancies), most women labour within 24 hours. The choice is induction now (reduces maternal infection and neonatal unit admission) or expectant management up to 24 hours. Give intrapartum GBS prophylaxis if indicated. Preterm PROM (PPROM, before 37 weeks, about 3%) causes about a third of preterm births and risks chorioamnionitis, cord prolapse, abruption and pulmonary hypoplasia when early. Diagnose by history and sterile speculum (pooling), using IGFBP-1 or PAMG-1 tests if unclear. Avoid digital examination. NICE NG25: oral erythromycin 250 mg four times daily for up to 10 days or until labour (not co-amoxiclav, which risks NEC). Give antenatal corticosteroids (24–34 weeks), magnesium sulfate for neuroprotection under 30–32 weeks, and expectant management to about 37 weeks unless infection, fetal compromise or labour. Watch for chorioamnionitis (fever, maternal or fetal tachycardia, uterine tenderness, offensive liquor).",
age: "Pregnant women", specs: ["obg","neo"],
keywords: ["prelabour rupture of membranes","PROM","preterm prelabour rupture of membranes","PPROM","erythromycin PPROM","chorioamnionitis","sterile speculum pooling","induction after PROM","antenatal corticosteroids","magnesium neuroprotection","group B streptococcus prophylaxis","leaking liquor"],
related: ["pretermlabour-preg","labour-preg","induction-prolonged-pregnancy","amniotic-fluid-disorders","neosepsis-child","gbs-adult","fever-pregnancy","intrapartum-emergencies","preterm-child","puerperal-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PPROM: erythromycin 250 mg qds up to 10 days or until labour;${r(1,2)} do not use co-amoxiclav;${r(2)} penicillin if erythromycin not tolerated.${r(3)}</p>
<div class="glance">
<div><h4>Term</h4><p>Induce or wait ≤ 24 h.</p></div>
<div><h4>Preterm</h4><p>Erythromycin.</p></div>
<div><h4>Steroids</h4><p>24–34 wk.</p></div>
<div><h4>MgSO₄</h4><p>&lt; 30–32 wk.</p></div>
<div><h4>Avoid</h4><p>Digital VE.</p></div>
<div><h4>Watch</h4><p>Chorioamnionitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Women with leaking liquor at BHUs should be referred to a hospital with obstetric and neonatal care; give the first dose of erythromycin and dexamethasone (if &lt; 35 weeks) before transfer where protocols allow ${LB.loc()}. Neonatal intensive care is at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PPROM latency often &lt; 1 week; earlier gestation → longer latency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Membrane weakening from infection/inflammation, stretch, smoking, bleeding; ascending infection risk once ruptured.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of delivery 34–37 weeks; antibiotic choice.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Gush or trickle of fluid; pooling on speculum; reduced liquor on US; infection signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Urinary incontinence, vaginal discharge, cervical mucus, forewaters leak.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Sterile speculum; IGFBP-1/PAMG-1 test if no pooling.</li><li>Maternal temperature, pulse, CRP/WBC trend, CTG; HVS/GBS swab; US liquor and presentation.</li></ul>
` },

{ id: "staging", title: "PROM tool", html: `
<p>Enter gestation and status: the tool suggests management.</p>
<div class="calc" data-calc="promcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Term PROM: offer induction now or expectant up to 24 h; IAP if GBS positive.</li><li>PPROM: erythromycin 10 days;${r(1)} steroids 24–34+6 weeks; MgSO₄ if birth imminent &lt; 30–32 weeks.</li><li>Expectant to ~37 weeks if no infection; deliver if chorioamnionitis, fetal compromise, labour.</li><li>Chorioamnionitis: IV broad-spectrum antibiotics and expedite delivery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("erythromycin")}; ${dr("amoxicillin")}; ${dr("dexamethasone")}; ${dr("magnesium_sulfate")}; ${dr("ampicillin")}; ${dr("gentamicin")}; ${dr("oxytocin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>PPROM &lt; 24 weeks: counsel on pulmonary hypoplasia; individualised.</li><li>HIV/herpes: delivery planning.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PPROM 30 weeks, febrile, fetal tachycardia", "Chorioamnionitis — antibiotics, deliver"],["Term PROM 18 h, GBS unknown", "Induce; IAP per risk"],["Co-amoxiclav prescribed", "Change to erythromycin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chorioamnionitis, neonatal sepsis, cord prolapse, abruption, preterm birth complications, pulmonary hypoplasia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neonatal team; postnatal infection review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leaking fluid in pregnancy", [F.s("Speculum, no digital VE"), F.a, F.d("Gestation?"), F.b([["≥ 37 wk", F.e("Induce or wait ≤ 24 h")], ["&lt; 37 wk", F.e("Erythromycin, steroids, MgSO₄ if indicated; monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Digital examination", "Infection, shorter latency", "Speculum only"],["Co-amoxiclav", "NEC", "Erythromycin"],["Missing early chorioamnionitis", "Sepsis", "4-hourly observations"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PPROM definition?", "Membrane rupture before labour and before 37 weeks.")}
${qa("Intern/MO", "Antibiotic in PPROM?", "Erythromycin 250 mg qds up to 10 days.")}
${qa("Specialist", "Why not co-amoxiclav?", "Linked to necrotising enterocolitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG25. Preterm labour and birth (via search summary). <a href="https://www.nice.org.uk/guidance/NG25/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">GPnotebook. Antibiotics for PPROM (via search summary). <a href="https://gpnotebook.com/pages/obstetrics/antibiotics-for-preterm-prelabour-rupture-of-membranes?switchLocale=en" target="_blank" rel="noopener">GPnotebook</a></li>
<li id="ref-3">NHS Scotland PPROM guideline 2021 (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/1953/pprom-guideline-december-2021.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Erythromycin regimen, no co-amoxiclav, alternatives", "<span class='warn'>Search summary</span>", "NICE/NHS"],["Term PROM, steroid/MgSO₄ thresholds", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "promcalc"]], "qc")}
` }
]
});
