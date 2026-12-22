/* Oligohydramnios and polyhydramnios — NEW (batch N-144, 22 Dec 2026). Related: fetal-growth-restriction, dm-pregnancy, pretermlabour-preg, multiple-pregnancy, reduced-fetal-movements, induction-prolonged-pregnancy, antenatal-care, rhiso-preg, cervical-insufficiency. Sources (search summaries): StatPearls oligohydramnios (NBK441881), MSD Manual, PMC9900144, Dovepress 2023 review: oligohydramnios SDP &lt; 2 cm or AFI &lt; 5 cm; polyhydramnios SDP &gt; 8 cm or AFI &gt; 24–25 cm; normal SDP 2–8 cm; SDP preferred for oligohydramnios (AFI overdiagnoses); polyhydramnios ~65% idiopathic; weekly NST + SDP surveillance. SMFM severity bands and delivery timing not in search — recalled, marked. Calculator: afcheck. */
registerPage({
id: "amniotic-fluid-disorders",
title: "Oligohydramnios and polyhydramnios",
subtitle: "Too little or too much amniotic fluid on ultrasound. Low fluid points to ruptured membranes, placental insufficiency or fetal kidney problems; high fluid to diabetes, fetal anomalies or is unexplained. Both need a cause search, fetal surveillance and planned timing of birth.",
age: "Pregnant women", specs: ["obg"],
keywords: ["oligohydramnios","polyhydramnios","amniotic fluid index","AFI","deepest vertical pocket","low liquor","excess liquor","hydramnios"],
related:["fetal-growth-restriction","dm-pregnancy","pretermlabour-preg","multiple-pregnancy","reduced-fetal-movements","induction-prolonged-pregnancy","antenatal-care","rhiso-preg","cervical-insufficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Oligohydramnios: deepest pocket <b>&lt; 2 cm</b> (or AFI &lt; 5 cm). Polyhydramnios: deepest pocket <b>&gt; 8 cm</b> (or AFI ≥ 24–25 cm).${r(1,2)} Use the deepest pocket to diagnose low fluid — AFI overdiagnoses it.${r(2)}</p>
<div class="glance">
<div><h4>Normal SDP</h4><p>2–8 cm.</p></div>
<div><h4>Low</h4><p>&lt; 2 cm.</p></div>
<div><h4>High</h4><p>&gt; 8 cm.</p></div>
<div><h4>Low: ask</h4><p>Leak? Growth? Kidneys?</p></div>
<div><h4>High: ask</h4><p>Diabetes? Anomaly?</p></div>
<div><h4>Watch</h4><p>Weekly NST + SDP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ultrasound is available at district and regional hospitals; detailed anomaly scanning and fetal medicine are at JDWNRH ${LB.loc()}. Refer polyhydramnios with suspected anomaly and oligohydramnios before 34 weeks.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Measurement", html: `
<ul><li><b>Single deepest pocket (SDP/DVP)</b>: largest vertical pocket free of cord and limbs, at least 1 cm wide.${r(2)}</li><li><b>AFI</b>: sum of deepest pockets in four quadrants around the umbilicus.${r(2)}</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Fluid comes mainly from fetal urine and lung fluid and is removed by swallowing. Low fluid = less urine (kidney anomaly, placental insufficiency) or leak; high fluid = less swallowing (gut atresia, neuromuscular) or more urine (diabetes, twin-twin transfusion).${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Neither AFI nor SDP clearly improves outcomes over the other;${r(2)} SDP gives fewer false low results, AFI fewer false high results. Severity bands for polyhydramnios vary by source ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Causes", html: `
${tbl(["Oligohydramnios", "Polyhydramnios"], [["Ruptured membranes (PPROM/PROM)", "Idiopathic (~65%)"],["Placental insufficiency / growth restriction", "Maternal diabetes"],["Renal agenesis, obstructive uropathy", "Gut atresia, neuromuscular or CNS anomaly, chromosomal"],["Post-term pregnancy", "Twin-twin transfusion, fetal anaemia (alloimmunisation, parvovirus)"],["Drugs: NSAIDs, ACE inhibitors/ARBs", "Fetal hydrops"]])}
<p>Causes from reviews;${r(1,3)} specific lists compiled ${LB.exp("COMPILED")}.</p>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Fluid leak history, pooling", "Ruptured membranes"],["Small baby, abnormal Dopplers", "Growth restriction"],["Large baby, glucose high", "Diabetes"],["Breathless mother, tense uterus", "Severe polyhydramnios"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Oligohydramnios: speculum for rupture, growth scan and Dopplers, anatomy (kidneys, bladder), drug history.</li><li>Polyhydramnios: detailed anomaly scan, glucose tolerance test, red-cell antibodies, infection serology (CMV, toxoplasma, parvovirus, syphilis), MCA Doppler if anaemia suspected ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Enter method and measurement: the tool classifies and lists the work-up.</p>
<div class="calc" data-calc="afcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oligohydramnios: treat cause; surveillance (weekly NST and SDP — modified BPP);${r(1)} isolated oligohydramnios at term — delivery 36–37+6 weeks ${LB.exp("SMFM/ACOG RECALLED")}; growth restriction per FGR plan.</li><li>Polyhydramnios: find the cause; mild idiopathic — growth scans, birth at 39 weeks ${LB.exp()}; severe symptomatic — amnioreduction at fetal medicine centre; indomethacin only &lt; 32 weeks with specialist ${LB.exp()}.</li><li>Unstable lie, cord prolapse and postpartum haemorrhage risk with polyhydramnios — deliver where theatre is available.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Antenatal steroids (${dr("dexamethasone")}) if early birth likely; avoid NSAIDs and ACE inhibitors in pregnancy (cause oligohydramnios). Indomethacin for polyhydramnios is specialist-only (ductal constriction) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Twins: discordant fluid (one low, one high) in monochorionic twins = twin-twin transfusion — urgent fetal medicine referral.</li><li>Diabetes: polyhydramnios suggests poor control — review glucose.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SDP 1.5 cm at 39 weeks, normal growth", "Offer induction"],["SDP 1 cm at 24 weeks, empty bladder on scan", "Renal anomaly — fetal medicine"],["SDP 12 cm at 30 weeks, breathless", "Anomaly scan, OGTT; refer for possible amnioreduction"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Oligohydramnios: pulmonary hypoplasia (early), limb contractures, cord compression, fetal distress. Polyhydramnios: preterm labour, malpresentation, cord prolapse, abruption after membrane rupture, postpartum haemorrhage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat scans every 1–2 weeks; newborn examination (oesophageal atresia — pass a nasogastric tube if polyhydramnios and drooling).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal fluid on scan", [F.s("Confirm with SDP"), F.a, F.d("Low or high?"), F.b([["Low (&lt; 2 cm)", F.e("Rupture? Growth? Kidneys? Drugs → surveillance/delivery plan")], ["High (&gt; 8 cm)", F.e("Anomaly scan, OGTT, antibodies, infection → plan birth in hospital")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing low fluid on AFI alone", "Unneeded induction", "Use SDP"],["Missing ruptured membranes", "Infection, cord prolapse", "Speculum"],["No NG tube check at birth", "Missed oesophageal atresia", "Test if polyhydramnios"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define oligohydramnios.", "SDP &lt; 2 cm or AFI &lt; 5 cm.")}
${qa("Intern/MO", "Commonest cause of polyhydramnios?", "Idiopathic (about two-thirds); then diabetes and anomalies.")}
${qa("Specialist", "Why prefer SDP for low fluid?", "AFI overdiagnoses oligohydramnios without better outcomes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Oligohydramnios. StatPearls (NBK441881) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK441881/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Amniotic fluid assessment review (PMC9900144) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9900144" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Window to the womb: amniotic fluid and postnatal outcomes. Int J Women's Health 2023 (via search summary). <a href="https://www.dovepress.com/window-to-the-womb-amniotic-fluid-and-postnatal-outcomes-peer-reviewed-fulltext-article-IJWH" target="_blank" rel="noopener">Dovepress</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions", "<span class='warn'>Search summary</span>", "SDP/AFI"],["Delivery timing, severity bands", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "afcheck"]], "qc")}
` }
]
});
