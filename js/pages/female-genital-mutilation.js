/* Female genital mutilation (FGM): clinical care — NEW (batch N-327, 22 Dec 2026). Related: obstetric-fistula, perineal-tears, labour-preg, antenatal-care, female-sexual-dysfunction, dyspareunia-approach, uti-adult, child-abuse, ptsd-adult, acute-urinary-retention. Sources (search summaries): WHO guidelines on the management of health complications from FGM (2016; 9789241549646 — deinfibulation for type III obstetric and urologic complications; CBT/psychological support; sexual counselling; health education best practice; 3 guiding principles, 5 recommendations, 8 best practice statements; against medicalisation); WHO policy brief RHR 16.04; WHO 2016 news release; WHO revised guideline on prevention and clinical management (9789240107281). Definition, types, consultation approach, timing, reinfibulation, safeguarding recalled, marked. Calculator: fgmcalc. */
registerPage({
id: "female-genital-mutilation",
title: "Female genital mutilation (FGM): clinical care",
subtitle: "All procedures that partially or totally remove the external female genitalia, or injure them, for non-medical reasons (recalled WHO definition). Recalled WHO types: Type I: clitoridectomy; Type II: excision of the labia minora ± clitoris; Type III: infibulation, narrowing the vaginal opening; Type IV: other harmful procedures; WHO 2016 guideline (via search summary): Deinfibulation for type III to prevent or treat obstetric complications, recurrent UTI and urinary retention; CBT and psychological support for depression, anxiety and PTSD; Sexual counselling; Health education; No medicalisation (health workers must never perform FGM); WHO has since issued a revised guideline that includes prevention. Recalled: ask sensitively with an interpreter; document type; antenatal deinfibulation in the second trimester or in labour; never re-infibulate; follow national safeguarding duties for at-risk girls.",
age: "Girls and women from practising communities", specs: ["obg","ph","paeds"],
keywords: ["female genital mutilation","FGM types WHO","infibulation type III","deinfibulation","FGM obstetric care","recurrent UTI urinary retention FGM","FGM psychological support PTSD","sexual dysfunction FGM","safeguarding girls at risk","no reinfibulation","medicalisation of FGM","migrant women health"],
related: ["obstetric-fistula","perineal-tears","labour-preg","antenatal-care","female-sexual-dysfunction","dyspareunia-approach","uti-adult","child-abuse","ptsd-adult","acute-urinary-retention"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For girls and women affected by female genital mutilation, ask sensitively (with a trained interpreter), document the WHO type, offer deinfibulation for type III to prevent obstetric, urinary and sexual complications (ideally before or during pregnancy), provide psychological and sexual health support, never re-infibulate, and act on safeguarding duties for girls at risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Types</h4><p>I–IV.</p></div>
<div><h4>Type III</h4><p>Infibulation.</p></div>
<div><h4>Offer</h4><p>Deinfibulation.</p></div>
<div><h4>Mind</h4><p>CBT, support.</p></div>
<div><h4>Never</h4><p>Reinfibulate.</p></div>
<div><h4>Protect</h4><p>At-risk girls.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, FGM is not practised (recalled); health workers may meet affected migrant or foreign women — refer to JDWNRH obstetrics; maintain a respectful, non-judgemental approach ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Over 200 million affected worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Scarring, obstruction of urine and menstrual flow, nerve injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of antenatal deinfibulation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dysmenorrhoea, recurrent UTI, retention, dyspareunia, keloid, cysts, psychological distress.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other genital scarring (obstetric trauma, lichen sclerosus).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Sensitive examination with consent; urine culture; mental health screen.</li></ul>
` },

{ id: "staging", title: "FGM tool", html: `
<p>Enter details: the tool suggests care steps.</p>
<div class="calc" data-calc="fgmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physical, psychological, sexual, protective care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; antibiotics for UTI per culture; local anaesthetic for deinfibulation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: plan deinfibulation; birth in a unit.</li><li>Girls: safeguarding referral if at risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Type III in labour", "Intrapartum deinfibulation"],["Request to re-close after birth", "Decline; explain law/harm; support"],["Daughter at risk", "Safeguarding per national law"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstructed labour, fistula, haemorrhage, infertility, PTSD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Gynaecology, mental health, community support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Woman with FGM", [F.s("Document type; screen complications"), F.a, F.d("Type III?"), F.b([["Yes", F.e("Offer deinfibulation")], ["No", F.e("Treat symptoms; support")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Judgemental language", "Disengagement", "Respectful terms"],["No interpreter", "Poor consent", "Trained interpreter"],["Reinfibulation", "Harm, illegal", "Never"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Type III?", "Infibulation.")}
${qa("Intern/MO", "Procedure offered?", "Deinfibulation.")}
${qa("Specialist", "WHO stance on medicalisation?", "Never perform FGM.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO FGM complications guideline 2016 (via search summary). <a href="https://www.who.int/publications/i/item/9789241549646" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO FGM policy brief (via search summary). <a href="https://www.who.int/publications/i/item/WHO-RHR-16.04" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO revised FGM guideline (via search summary). <a href="https://www.who.int/publications/i/item/9789240107281" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Recommendations", "<span class='warn'>Search summary</span>", "WHO 2016"],["Types, safeguarding", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fgmcalc"]], "qc")}
` }
]
});
