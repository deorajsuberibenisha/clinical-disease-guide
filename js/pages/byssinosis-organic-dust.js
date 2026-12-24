/* Byssinosis and organic dust lung disease — NEW (batch N-293, 22 Dec 2026). Related: occupational-asthma, hypersensitivity-pneumonitis, pneumoconiosis-silicosis, copd-adult, asthma-adult, occupational-health, ild-adult, spirometry-interpretation, tobacco-dependence, fever-approach. Sources (search summaries): StatPearls NBK519549 Byssinosis (cotton/jute dust; misdiagnosis as COPD/asthma; Schilling grading; WHO spirometry modification; cross-shift FEV1 fall; CXR/CT; bronchodilators no substitute for prevention; short steroid course; smoking cessation; early removal allows FEV1 recovery; OSHA 1978 standard); CDC/NIOSH documents. Schilling grade details, ODTS features and surveillance practice recalled, marked. Calculator: byssinosiscalc. */
registerPage({
id: "byssinosis-organic-dust",
title: "Byssinosis and organic dust lung disease",
subtitle: "Byssinosis is an occupational airway disease caused by inhaling cotton, flax, hemp, jute or sisal dust in poorly ventilated workplaces. It is often misdiagnosed as asthma or COPD (via search summary). Clinical: \"Monday chest tightness\" that improves through the working week (Schilling grade 1, recalled). Later, symptoms occur on other days too, then a fixed obstruction resembling COPD. Schilling grades (recalled): Grade 0: no symptoms; Grade ½: occasional tightness on the first day of the working week; Grade 1: tightness every first working day; Grade 2: tightness on the first and other working days; Grade 3: grade 2 plus permanent incapacity; WHO proposed adding spirometry (via search summary). Diagnosis: occupational history plus a fall in FEV1 across the work shift. CXR excludes other disease; CT if uncertain. Related organic dust conditions (recalled): Organic dust toxic syndrome (ODTS): flu-like fever, myalgia and cough 4–12 h after heavy exposure to mouldy grain, hay, silage or pig confinement. Self-limiting; normal or near-normal imaging; Hypersensitivity pneumonitis (farmer's lung): separate chapter; Occupational asthma; Management (via search summary): Bronchodilators relieve the obstruction but are no substitute for prevention; Short steroid course for severe symptoms; Stopping smoking is vital; Early diagnosis and removal from exposure allow FEV1 recovery; with progression the change becomes permanent; Prevention: dust control (ventilation, wet processes), exposure limits (OSHA 1978 cotton dust standard), respirators, health surveillance with pre-shift and post-shift spirometry.",
age: "Working-age adults (textile, jute, farm workers)", specs: ["resp","ph"],
keywords: ["byssinosis cotton dust","Monday chest tightness","Schilling grade byssinosis","jute flax hemp textile workers","cross-shift FEV1 fall","organic dust toxic syndrome ODTS","mouldy hay grain fever","occupational lung disease textile","dust control ventilation respirator","smoking cessation occupational COPD","health surveillance spirometry workers","OSHA cotton dust standard"],
related: ["occupational-asthma","hypersensitivity-pneumonitis","pneumoconiosis-silicosis","copd-adult","asthma-adult","occupational-health","ild-adult","spirometry-interpretation","tobacco-dependence","fever-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chest tightness on the first day back at work in a cotton, jute or flax worker is byssinosis — confirm with a cross-shift FEV1 fall, grade with Schilling, stop smoking, use bronchodilators (short steroids if severe), and above all reduce or remove exposure early, before obstruction becomes permanent; flu-like fever hours after mouldy hay or grain dust is organic dust toxic syndrome.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Monday tightness.</p></div>
<div><h4>Test</h4><p>Cross-shift FEV1.</p></div>
<div><h4>Grade</h4><p>Schilling.</p></div>
<div><h4>Treat</h4><p>Bronchodilator.</p></div>
<div><h4>Key</h4><p>Remove exposure.</p></div>
<div><h4>ODTS</h4><p>Fever after hay.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Exposure in Bhutan is mainly agricultural (threshing, stored grain, hay) and small-scale weaving and carpet work — ask about occupation in chronic cough, and advise masks and ventilation; the occupational health programme can support workplace assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable occupational disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endotoxin and plant-derived agents cause airway inflammation and bronchoconstriction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Grading systems; role of endotoxin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tightness, cough, dyspnoea; later chronic obstruction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Occupational asthma, COPD, hypersensitivity pneumonitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pre/post-shift spirometry, CXR, CT if uncertain, serial PEF.</li></ul>
` },

{ id: "staging", title: "Byssinosis grading tool", html: `
<p>Enter FEV1 and symptoms: the tool grades and advises.</p>
<div class="calc" data-calc="byssinosiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exposure control, bronchodilators, smoking cessation.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("tiotropium")}; ${dr("prednisolone")} (short course); ${dr("paracetamol")} (ODTS).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Smokers: accelerated decline.</li><li>Young workers: early surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Weaver with Monday tightness", "Cross-shift spirometry; exposure control"],["Fever after clearing mouldy grain", "ODTS — supportive; exclude pneumonia, HP"],["Fixed obstruction, 20 years in mill", "COPD-type care, compensation advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic airflow obstruction, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual spirometry in exposed workers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Work-related chest tightness", [F.s("Occupational history"), F.a, F.d("Cross-shift FEV1 fall?"), F.b([["Yes", F.e("Byssinosis/occupational asthma — reduce exposure")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No occupational history", "Missed", "Always ask"],["Inhalers only", "Progression", "Exposure control"],["Ignoring smoking", "Faster decline", "Cessation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic symptom?", "Monday chest tightness.")}
${qa("Intern/MO", "Diagnostic test?", "Cross-shift FEV1 fall.")}
${qa("Specialist", "Grading system?", "Schilling.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Byssinosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK519549/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">CDC/NIOSH. Cotton dust documents (via search summary). <a href="https://stacks.cdc.gov/view/cdc/183765" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, grading, management", "<span class='warn'>Search summary</span>", "StatPearls"],["ODTS, grade detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "byssinosiscalc"]], "qc")}
` }
]
});
