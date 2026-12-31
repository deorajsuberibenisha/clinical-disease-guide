/* Twin-to-twin transfusion syndrome (TTTS) — NEW (batch N-397, 22 Dec 2026). Related: multiple-pregnancy, amniotic-fluid-disorders, non-immune-hydrops, pretermlabour-preg, fetal-growth-restriction, stillbirth, preterm-child, neonatal-polycythaemia, neonatal-anaemia, fetal-soft-markers. Sources (search summaries): Chmait et al. AJOG 2011, 682 cases (PubMed 21411051 — stage-based survival); PMC4002191 systematic review (laser treatment of choice II–IV, Quintero still standard); PubMed 25096484 (stage-related outcome); PMC9563921 meta-analysis; 25-year review (survival of both twins 35% → 65%). Incidence, surveillance schedule, diagnostic fluid cut-offs, stage definitions, laser window, stage I management, complications and delivery timing recalled (not confirmed in search), marked. Calculator: tttscalc. */
registerPage({
id: "twin-twin-transfusion-syndrome",
title: "Twin-to-twin transfusion syndrome (TTTS)",
subtitle: "Studies and reviews (via search summary): Quintero staging remains the most used system; fetoscopic laser ablation of placental anastomoses is treatment of choice for stages II–IV; 682-case series — survival of at least one twin about 88–93% across stages, both twins 59% in stage III vs 68–79% in stages I, II, IV; 25-year review — survival of both twins rose from 35% to 65% as laser technique evolved; meta-analysis of 4,031 fetuses comparing low and high stages. Recalled (not confirmed in search): occurs in about 10–15% of monochorionic diamniotic twins; ultrasound surveillance every 2 weeks from 16 weeks in monochorionic twins; criteria — polyhydramnios in recipient (deepest pocket ≥ 8 cm, ≥ 10 cm after 20 weeks in Europe) with oligohydramnios in donor (≤ 2 cm); Quintero I — fluid discordance only; II — donor bladder not visible; III — abnormal Doppler (absent/reversed umbilical artery end-diastolic flow, reversed ductus venosus a-wave, pulsatile umbilical vein); IV — hydrops; V — death of one or both; laser between about 16 and 26 weeks; stage I often managed expectantly with close surveillance; amnioreduction as alternative/later; complications — preterm birth, TAPS, single fetal death with co-twin brain injury, neurodevelopmental impairment; deliver around 34–36 weeks typically; distinguish from selective growth restriction and TAPS.",
age: "Pregnant women with monochorionic twins (typically 16–26 weeks)", specs: ["obg","neo"],
keywords: ["twin to twin transfusion","ttts","twin twin transfusion syndrome","monochorionic twins complications","quintero staging","stuck twin","polyhydramnios oligohydramnios twins","fetoscopic laser twins","donor recipient twin"],
related: ["multiple-pregnancy","amniotic-fluid-disorders","non-immune-hydrops","pretermlabour-preg","fetal-growth-restriction","stillbirth","preterm-child","neonatal-polycythaemia","neonatal-anaemia","fetal-soft-markers"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In identical twins sharing one placenta (monochorionic), blood can flow unevenly through shared vessels, so one twin (recipient) has too much fluid and the other (donor) too little; scan monochorionic twins every 2 weeks from 16 weeks, and if one sac has a big fluid excess and the other almost none, refer the same week to a fetal medicine centre — laser surgery to seal the shared vessels (usually 16–26 weeks) is the treatment of choice for stage II and above.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Monochorionic twins.</p></div>
<div><h4>Scan</h4><p>2-weekly from 16 wk.</p></div>
<div><h4>Sign</h4><p>Poly + oligo.</p></div>
<div><h4>Stage</h4><p>Quintero I–V.</p></div>
<div><h4>Treat</h4><p>Fetoscopic laser.</p></div>
<div><h4>Window</h4><p>~16–26 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chorionicity should be recorded at the first scan (ideally before 14 weeks) in all twin pregnancies; monochorionic twins need two-weekly scans at JDWNRH or regional referral hospitals, and suspected TTTS requires urgent referral abroad for fetal medicine and laser through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 10–15% of monochorionic diamniotic twin pregnancies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unbalanced arteriovenous anastomoses on the shared placenta transfer blood from donor to recipient: the donor becomes hypovolaemic (oliguria, oligohydramnios, growth restriction) and the recipient hypervolaemic (polyuria, polyhydramnios, cardiac strain, hydrops).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of stage I (expectant vs laser) and fluid cut-offs (US vs European) differ.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often found on routine scan; mother may notice rapid abdominal growth, breathlessness or tightness (polyhydramnios).</li><li>Recipient: deepest pocket ≥ 8 cm (≥ 10 cm after 20 weeks in some criteria), large bladder.</li><li>Donor: deepest pocket ≤ 2 cm, "stuck" against the wall, small or absent bladder.</li><li>Later: abnormal Dopplers, hydrops, fetal death; preterm labour.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Selective fetal growth restriction", "Size discordance without poly/oligo sequence"],["Twin anaemia–polycythaemia sequence (TAPS)", "MCA Doppler discordance, normal fluid"],["Discordant anomaly", "Structural defect in one twin"],["Isolated polyhydramnios", "Normal fluid in other sac"],["Dichorionic twins with discordance", "Lambda sign, separate placentas"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chorionicity at first scan (T-sign vs lambda sign).</li><li>Fluid pockets, bladders, umbilical artery, ductus venosus and umbilical vein Doppler, MCA PSV (TAPS), hydrops.</li><li>Fetal echocardiography of recipient; cervical length.</li></ul>
` },

{ id: "staging", title: "TTTS tool", html: `
<p>Enter scan findings: the tool assigns a Quintero stage and urgency.</p>
<div class="calc" data-calc="tttscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stage II–IV (and progressive stage I): fetoscopic laser ablation of anastomoses (Solomon technique) at a fetal medicine centre.${r(1,2)}</li><li>Stage I: close surveillance (weekly), laser if progressing (centre policy).</li><li>Beyond laser window: amnioreduction for symptomatic polyhydramnios; consider delivery if viable and deteriorating.</li><li>Antenatal corticosteroids (${dr("dexamethasone")}) if preterm birth likely; plan delivery about 34–36 weeks.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Corticosteroids for fetal lung maturity; tocolysis per obstetric protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Monoamniotic twins: different risks (cord entanglement).</li><li>After single fetal death: co-twin brain injury risk — MRI later.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Twins at 19 weeks: one sac 9 cm, other 1 cm, donor bladder absent", "Stage II — urgent fetal medicine referral for laser"],["Same findings at 28 weeks", "Amnioreduction/delivery planning"],["Monochorionic twins with no chorionicity recorded", "Determine and start 2-weekly scans"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fetal death, preterm birth, TAPS after laser, neurological impairment, cardiac disease in recipient, maternal mirror syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly scans after laser; neonatal follow-up for neurodevelopment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Monochorionic twins, fluid discordance", [F.s("Pockets, bladders, Doppler, hydrops"), F.a, F.d("Quintero stage ≥ II?"), F.b([["Yes", F.e("Urgent laser at fetal medicine centre")], ["No", F.e("Weekly surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not recording chorionicity", "Missed surveillance", "First-trimester chorionicity"],["Monthly scans for monochorionic twins", "Late detection", "2-weekly from 16 weeks"],["Delaying referral", "Lost laser window", "Same-week referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which twins get TTTS?", "Monochorionic twins.")}
${qa("Intern/MO", "Scan schedule?", "Every 2 weeks from 16 weeks.")}
${qa("Specialist", "Treatment of choice for stage II–IV?", "Fetoscopic laser ablation of anastomoses.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chmait RH et al. Stage-based outcomes of 682 cases of TTTS treated with laser, AJOG 2011 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21411051/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Outcome of TTTS according to Quintero stage: systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4002191" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Quintero, laser as treatment of choice, survival", "<span class='warn'>Search summary</span>", "Series/reviews"],["Surveillance, cut-offs, laser window, delivery", "<span class='warn'>Recalled</span>", "Fetal medicine review"],["Calculator", "<span class='pass'>Tested</span>", "tttscalc"]], "qc")}
` }
]
});
