/* Benign vocal fold lesions (nodules, polyps, cysts, Reinke oedema) — NEW (batch N-301, 22 Dec 2026). Related: hoarseness-laryngeal, laryngopharyngeal-reflux, laryngeal-cancer, vocal-fold-paralysis, laryngeal-dystonia, inducible-laryngeal-obstruction, tobacco-dependence, thyroid-adult, speech-language-delay, laryngotracheal-stenosis. Sources: no search run this batch — recalled from AAO-HNS Clinical Practice Guideline: Hoarseness (Dysphonia) Update (Stachler RJ et al. 2018 — laryngoscopy if > 4 weeks or red flags; voice therapy; no routine antibiotics/steroids/empirical PPI), ENT UK voice guidance, phonosurgery literature, marked. Calculator: vflcalc. */
registerPage({
id: "vocal-fold-nodules-polyps",
title: "Benign vocal fold lesions (nodules, polyps, cysts, Reinke oedema)",
subtitle: "Common causes of persistent hoarseness from phonotrauma (recalled; AAO-HNS clinical practice guideline on hoarseness 2018). Vocal fold nodules: bilateral symmetrical lesions at the junction of the anterior and middle thirds. Seen in voice overuse: teachers, singers, children (\"screamer's nodules\"), more often women; Polyps: usually unilateral, often haemorrhagic, after acute voice abuse. Risk factors: smoking, anticoagulants; Cysts: unilateral, submucosal; Reinke oedema: bilateral diffuse oedema, strongly linked to smoking; a low-pitched voice in women; Laryngopharyngeal reflux and hypothyroidism contribute; Assessment: hoarseness lasting more than 4 weeks (sooner if red flags) needs laryngoscopy, with videostroboscopy to define lesions. Red flags: smoker or heavy drinker, stridor, haemoptysis, dysphagia, neck mass, weight loss, or after neck or chest surgery (cancer, vocal fold paralysis). Management: Voice therapy by a speech and language therapist (vocal hygiene, technique) is first line, especially for nodules, which usually resolve; Hydration; stop smoking; treat reflux only if symptoms or signs (empirical PPI not recommended for hoarseness alone); voice rest after haemorrhage; Phonomicrosurgery for polyps, cysts, Reinke oedema or nodules that fail therapy, with pre- and post-operative voice therapy; Do not give antibiotics or steroids routinely for hoarseness;",
age: "Adults and children", specs: ["ent"],
keywords: ["vocal fold nodules","vocal cord polyp","Reinke oedema smoking","vocal fold cyst","hoarseness persistent laryngoscopy","phonotrauma teacher singer","screamer's nodules children","videostroboscopy","voice therapy speech language therapist","phonomicrosurgery","AAO-HNS hoarseness guideline","laryngopharyngeal reflux voice"],
related: ["hoarseness-laryngeal","laryngopharyngeal-reflux","laryngeal-cancer","vocal-fold-paralysis","laryngeal-dystonia","inducible-laryngeal-obstruction","tobacco-dependence","thyroid-adult","speech-language-delay","laryngotracheal-stenosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hoarseness lasting more than 4 weeks (or any hoarseness with red flags such as smoking, stridor or a neck mass) needs laryngoscopy — benign phonotraumatic lesions (bilateral nodules, unilateral polyps or cysts, smoking-related Reinke oedema) are managed first with voice therapy, vocal hygiene and stopping smoking, with phonomicrosurgery for persistent polyps, cysts or oedema; avoid routine antibiotics, steroids or empirical PPIs.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Nodules</h4><p>Bilateral, overuse.</p></div>
<div><h4>Polyps</h4><p>Unilateral.</p></div>
<div><h4>Reinke</h4><p>Smoking.</p></div>
<div><h4>Scope</h4><p>&gt; 4 weeks.</p></div>
<div><h4>First</h4><p>Voice therapy.</p></div>
<div><h4>Surgery</h4><p>Phonomicrosurgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, teachers and monks who chant extensively are at risk of phonotrauma; laryngoscopy is available at JDWNRH and regional ENT units — speech therapy is limited, so teach vocal hygiene in clinic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most common benign laryngeal lesions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive shear stress on lamina propria → oedema, fibrosis, haemorrhage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery threshold for nodules.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hoarse, breathy voice, vocal fatigue, reduced range.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Laryngeal cancer, vocal fold paralysis, papillomatosis, spasmodic dysphonia, muscle tension dysphonia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Flexible laryngoscopy, stroboscopy, TSH if indicated.</li></ul>
` },

{ id: "staging", title: "Voice lesion tool", html: `
<p>Tick findings: the tool suggests urgency and management.</p>
<div class="calc" data-calc="vflcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Voice therapy, risk factor control, surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No routine drugs; ${dr("omeprazole")} only if reflux evident.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: nodules usually improve at puberty; therapy.</li><li>Professional voice users: early specialist review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Smoker, 6 weeks hoarse", "Urgent laryngoscopy (cancer)"],["Singer, sudden voice loss after performance", "Haemorrhage — voice rest, scope"],["Teacher with nodules", "Voice therapy, amplification"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Occupational disability; scarring after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat stroboscopy after therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hoarseness", [F.s("Red flags?"), F.a, F.d("> 4 weeks or red flag?"), F.b([["Yes", F.e("Laryngoscopy")], ["No", F.e("Vocal hygiene, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics", "No benefit", "Scope"],["Empirical PPI without signs", "Delay", "Guideline"],["Surgery before voice therapy", "Recurrence", "Therapy first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nodules site?", "Junction of anterior and middle thirds.")}
${qa("Intern/MO", "When to scope?", "> 4 weeks or red flags.")}
${qa("Specialist", "Reinke oedema risk?", "Smoking.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stachler RJ et al. AAO-HNS Hoarseness guideline update (2018) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/29494321/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ENT UK. Voice guidance (recalled). <a href="https://www.entuk.org/" target="_blank" rel="noopener">ENT UK</a></li>
<li id="ref-3">Phonomicrosurgery literature (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "vflcalc"]], "qc")}
` }
]
});
