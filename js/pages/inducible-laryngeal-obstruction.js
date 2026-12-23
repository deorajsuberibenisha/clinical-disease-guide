/* Inducible laryngeal obstruction (vocal cord dysfunction) — NEW (batch N-201, 22 Dec 2026). Related: asthma-adult, asthma-child, hoarseness-laryngeal, anxiety-adult, gerd-adult, allergic-rhinitis, laryngomalacia, chronic-cough-adult, functional-neurological-disorder, anaphylaxis-child. Sources (search summaries): Halvorsen T, et al. Inducible laryngeal obstruction: an official joint ERS and ELS statement (Eur Respir J 2017;50:1602221; doi 10.1183/13993003.02221-2016; ERS publications; Imperial Spiral; Region H; Milan repository; BMJ Open SEM citation; PMC9487687): ILO umbrella term — inducible by external stimulus, laryngeal obstruction causing breathing problems; ERS/ELS/ACCP consensus taxonomy (2015); mimics asthma; diagnosis needs compatible features precipitated by trigger with concurrent objective verification, ideally direct laryngoscopy; self-reported symptoms poor predictors of EILO; EILO maximal during strenuous exercise vs EIB later; continuous recording helpful; describe glottic vs supraglottic and change from baseline; no validated algorithms or RCTs. Speech therapy techniques, coexisting asthma ~25–50%, triggers, IMST, botulinum, avoid unnecessary steroids/intubation recalled, marked. Calculator: ilocheck. */
registerPage({
id: "inducible-laryngeal-obstruction",
title: "Inducible laryngeal obstruction (vocal cord dysfunction)",
subtitle: "Inducible laryngeal obstruction (ILO), formerly vocal cord dysfunction or paradoxical vocal fold motion, is inappropriate narrowing of the larynx at glottic or supraglottic level in response to a trigger. Triggers include exercise (EILO, common in adolescent athletes), irritants or strong smells, reflux, postnasal drip, anxiety and stress. It causes episodic breathlessness, inspiratory noise or stridor, throat tightness, cough and voice change. It frequently mimics or coexists with asthma, so people get escalating inhaled and oral steroids, emergency visits, and even intubation. ERS/ELS 2017 says a firm diagnosis needs compatible symptoms with a trigger plus objective laryngoscopic confirmation during an episode, ideally continuous laryngoscopy during exercise (CLE) for EILO. Symptoms alone predict poorly, and EILO peaks during exercise, unlike bronchoconstriction, which peaks after. Management: explanation and reassurance, specialist speech and language therapy (breathing retraining, laryngeal control techniques) and trigger treatment. Review the asthma diagnosis and de-escalate unnecessary medication.",
age: "Adolescents and adults (women more)", specs: ["ent","resp","paeds"],
keywords: ["inducible laryngeal obstruction","vocal cord dysfunction","exercise-induced laryngeal obstruction","EILO","paradoxical vocal fold motion","inspiratory stridor exercise","asthma mimic","continuous laryngoscopy exercise","speech therapy breathing","difficult asthma","throat tightness breathlessness","laryngeal hypersensitivity"],
related: ["asthma-adult","asthma-child","hoarseness-laryngeal","anxiety-adult","gerd-adult","allergic-rhinitis","laryngomalacia","chronic-cough-adult","anaphylaxis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ILO mimics asthma;${r(1)} diagnosis needs symptoms with a trigger plus laryngoscopic confirmation during an episode;${r(1,2)} EILO peaks during exercise, bronchoconstriction later.${r(2)}</p>
<div class="glance">
<div><h4>Sx</h4><p>Inspiratory noise.</p></div>
<div><h4>Trigger</h4><p>Exercise, smells.</p></div>
<div><h4>Mimic</h4><p>Asthma.</p></div>
<div><h4>Test</h4><p>Laryngoscopy.</p></div>
<div><h4>Treat</h4><p>SLT.</p></div>
<div><h4>Stop</h4><p>Excess steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Consider ILO in "asthma" that does not respond to inhalers, especially with throat tightness and inspiratory noise; ENT nasendoscopy is available at JDWNRH and regional hospitals ${LB.loc()}. Speech therapy services are limited — teach simple breathing techniques ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in ~5–10% of adolescents with exercise breathlessness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Laryngeal hypersensitivity: adduction of vocal folds or supraglottic collapse on inspiration with triggers.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria and grading; treatment evidence limited.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden breathlessness, difficulty breathing in, stridor, throat tightness, dysphonia, rapid onset/offset, normal SpO₂ often; poor inhaler response.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma, EIB, anaphylaxis, laryngomalacia (exercise-induced), vocal cord paralysis, subglottic stenosis, panic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Laryngoscopy during symptoms or provocation (CLE).${r(2)}</li><li>Spirometry with flow-volume loop (inspiratory flattening), bronchodilator response, FeNO, challenge tests to assess coexisting asthma.</li></ul>
` },

{ id: "staging", title: "ILO check", html: `
<p>Tick features: the tool weighs ILO vs asthma.</p>
<div class="calc" data-calc="ilocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain diagnosis; reassure.</li><li>Speech and language therapy: rescue breathing, laryngeal relaxation.</li><li>Treat triggers: reflux, rhinitis, anxiety.</li><li>Optimise or de-escalate asthma treatment based on objective tests.</li><li>Refractory EILO: inspiratory muscle training, supraglottoplasty (supraglottic) in selected.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("salbutamol")} (only if coexisting asthma); intranasal steroid (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescent athletes: CLE testing.</li><li>Occupational irritant exposure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent ED visits, normal SpO₂, stridor", "Laryngoscopy; SLT"],["Oral steroids monthly, no response", "Reassess diagnosis"],["Runner's stridor at peak exercise", "CLE test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unnecessary steroids, intubations, anxiety, exercise avoidance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>SLT sessions; review medication.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breathless with inspiratory noise", [F.s("Objective asthma tests"), F.a, F.d("Laryngoscopy during episode?"), F.b([["ILO", F.e("SLT, triggers, de-escalate")], ["Asthma", F.e("Asthma care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating steroids", "Side effects", "Confirm asthma"],["Diagnosing from symptoms", "Poor predictors", "Laryngoscopy"],["Dismissing as anxiety", "Untreated", "Objective test, SLT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Old name?", "Vocal cord dysfunction.")}
${qa("Intern/MO", "Gold-standard test?", "Laryngoscopy during symptoms.")}
${qa("Specialist", "Main treatment?", "Speech and language therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Halvorsen T, et al. ERS/ELS statement on ILO (via search summary). <a href="https://publications.ersnet.org/content/erj/50/3/1602221" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-2">ERS/ELS ILO statement full text (via search summary). <a href="https://publications.ersnet.org/highwire_display/entity_view/node/541312/full" target="_blank" rel="noopener">ERJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, mimic, laryngoscopy diagnosis, EILO timing", "<span class='warn'>Search summary</span>", "ERS/ELS 2017"],["Treatment details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ilocheck"]], "qc")}
` }
]
});
