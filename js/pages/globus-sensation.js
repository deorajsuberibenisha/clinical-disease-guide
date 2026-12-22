/* Globus sensation (lump in the throat) — NEW (batch N-163, 22 Dec 2026). Related: gerd-adult, achalasia-dysphagia, hoarseness-laryngeal, anxiety-adult, thyroid-nodule, goitre, oesophageal-cancer-adult, laryngeal-cancer, eosinophilic-oesophagitis. Sources (search summaries): Merck/MSD Manual globus sensation: lump sensation unrelated to swallowing with no mass; red flags — neck/throat pain, weight loss, abrupt onset, pain/choking/dysphagia, regurgitation, muscle weakness, palpable mass, progressive worsening; main task to separate from true dysphagia; typical cases need no testing; reassurance; treat anxiety/depression. PMC review (PMC4582871): red flags also persistent hoarseness, progressive dysphagia, haemoptysis; refer heavy smokers/drinkers with worsening symptoms; barium swallow rarely alters management; most managed in primary care. Br J Hosp Med 2021 (Siau): reassurance, reflux treatment, neuromodulation, speech therapy. PPI trial duration and nasendoscopy recalled, marked. Calculator: globuscheck. */
registerPage({
id: "globus-sensation",
title: "Globus sensation (lump in the throat)",
subtitle: "Globus is a persistent feeling of a lump or tightness in the throat that is not related to swallowing, with no actual mass. It is common, harmless and often linked with reflux, stress or throat muscle tension. The key is to separate it from true difficulty swallowing and to look for red flags such as pain, weight loss, hoarseness or a neck lump, which need ENT referral.",
age: "Adults", specs: ["ent","gi","medicine"],
keywords: ["globus","globus pharyngeus","globus sensation","lump in throat","feeling something stuck in throat","throat tightness","globus hystericus"],
related: ["gerd-adult","achalasia-dysphagia","hoarseness-laryngeal","anxiety-adult","thyroid-nodule","goitre","oesophageal-cancer-adult","laryngeal-cancer","eosinophilic-oesophagitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lump sensation unrelated to swallowing, no mass;${r(1)} typical cases need no tests — reassurance;${r(1,2)} refer if red flags.${r(1,2)}</p>
<div class="glance">
<div><h4>Feels</h4><p>Lump between meals.</p></div>
<div><h4>Eating</h4><p>Often better.</p></div>
<div><h4>Red flags</h4><p>Pain, weight loss, hoarse.</p></div>
<div><h4>Tests</h4><p>Usually none.</p></div>
<div><h4>Treat</h4><p>Reassure, reflux, stress.</p></div>
<div><h4>Refer</h4><p>Any red flag.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ENT services with nasendoscopy are available at JDWNRH and regional referral hospitals ${LB.loc()}. High rates of doma (betel quid) use and smoking raise concern for head and neck cancer — check carefully for red flags ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Globus is common (many adults experience it at some time), peaks in middle age and is rarely due to cancer ${LB.exp()}.${r(2)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Possibly upper oesophageal sphincter hypertonicity, reflux-related laryngopharyngeal irritation, heightened sensation and psychological stress.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ENT practice on investigation varies;${r(2)} evidence for PPI benefit is mixed ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Persistent or intermittent lump, tightness, need to clear throat; worse between meals or when anxious; eating may relieve it.</li><li>No pain, no food sticking, normal weight.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>True dysphagia (food sticking — structural/motility), odynophagia, goitre/thyroid nodule, pharyngeal pouch, laryngopharyngeal reflux, postnasal drip, cervical osteophyte, head and neck cancer.</p>
` },

{ id: "invest", title: "Examination and tests", html: `
<ul><li>Neck examination (thyroid, nodes), oral cavity and oropharynx; flexible nasendoscopy by ENT if any doubt.</li><li>Barium swallow rarely changes management in typical globus.${r(2)}</li></ul>
` },

{ id: "staging", title: "Red-flag check", html: `
<p>Tick features: the tool separates typical globus from features needing referral.</p>
<div class="calc" data-calc="globuscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain and reassure — benign, often settles.${r(2,3)}</li><li>Reflux symptoms: lifestyle measures ± PPI trial for 8 weeks ${LB.exp()}.</li><li>Speech and language therapy (throat relaxation), treat anxiety/depression; low-dose amitriptyline in persistent cases (specialist) ${LB.exp()}.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("omeprazole")} trial if reflux; ${dr("amitriptyline")} low dose (neuromodulation) for refractory cases; avoid repeated antibiotics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Smokers and heavy drinkers (and doma chewers): lower threshold for ENT review.${r(2)}</li><li>Older adults with new onset: examine and refer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["40-year-old, lump sensation, eats normally, anxious", "Reassure, reflux advice"],["Smoker, lump + hoarseness 4 weeks", "Urgent ENT"],["Lump on one side with ear pain", "Urgent ENT (referred otalgia)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, repeated consultations; missed cancer if red flags ignored.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review in 6–8 weeks; refer if persists, worsens or red flags appear.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lump in throat", [F.s("History: swallowing? pain? weight?"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("ENT referral (nasendoscopy)")], ["No", F.e("Globus: reassure, reflux/stress measures, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling dysphagia 'globus'", "Missed cancer/achalasia", "Ask if food sticks"],["Routine barium swallow", "Low yield", "Reserve for atypical"],["Dismissing patient", "Anxiety, re-attendance", "Explain mechanism"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key difference from dysphagia?", "Globus is not related to swallowing; food passes normally.")}
${qa("Intern/MO", "Three red flags?", "Pain, weight loss, hoarseness (also neck mass, progressive dysphagia).")}
${qa("Specialist", "Refractory globus options?", "Speech therapy, neuromodulators (low-dose TCA).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Globus sensation (via search summary). <a href="https://www.msdmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/globus-sensation" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Globus pharyngeus review (PMC4582871) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4582871" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Siau K, et al. Globus. Br J Hosp Med 2021 (via search summary). <a href="https://storage.imrpress.com/IMR/hmed/application/10.12968/hmed.2021.0038.pdf" target="_blank" rel="noopener">BJHM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, red flags, management", "<span class='warn'>Search summary</span>", "MSD/PMC"],["PPI duration, TCA", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "globuscheck"]], "qc")}
` }
]
});
