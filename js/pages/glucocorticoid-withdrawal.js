/* Stopping long-term steroids: adrenal insufficiency and withdrawal syndrome — NEW (batch N-372, 22 Dec 2026). Related: adrenal-insufficiency, adrenal-function-tests, cushing-syndrome, polymyalgia-rheumatica, steroid-induced-hyperglycaemia, asthma-adult, ra-adult, copd-adult, perioperative-care, hypopituitarism. Sources (search summaries): ESE/Endocrine Society joint guideline on glucocorticoid-induced adrenal insufficiency 2024 (Eur J Endocrinol 190:G25; JCEM; endocrine.org — risk thresholds, taper when controlled, GWS, no routine testing, optional morning cortisol, stress dosing, no fludrocortisone); University of Birmingham news 2024. Equivalences, cortisol cut-offs, sick-day rules, non-oral routes recalled, marked. Calculator: gcwcalc. */
registerPage({
id: "glucocorticoid-withdrawal",
title: "Stopping long-term steroids: adrenal insufficiency and withdrawal syndrome",
subtitle: "ESE/Endocrine Society joint guideline 2024 (via search summary): risk of glucocorticoid-induced adrenal insufficiency with therapy ≥ 3–4 weeks above about 15–25 mg hydrocortisone-equivalent daily; taper only when the disease is controlled; recognise glucocorticoid withdrawal syndrome during taper — if severe, temporarily return to the last tolerated dose and slow the taper; no routine dynamic testing during taper — continue gradual taper with clinical monitoring or check morning cortisol (low evidence); give stress-dose cover to recent/current users who have not been tested; no fludrocortisone. Recalled: prednisolone 5 mg ≈ hydrocortisone 20 mg; taper to physiological dose (prednisolone 4–5 mg) then slowly; morning cortisol (before dose, 24 h off prednisolone) > 300–350 nmol/L likely recovered, < 100–150 suggests AI; sick-day rules — double dose, injection if vomiting; steroid card; inhaled/topical/intra-articular steroids can also suppress;",
age: "Adults (and children) on long-term glucocorticoids", specs: ["endo","medicine","rheum"],
keywords: ["stopping steroids","steroid taper","glucocorticoid withdrawal","adrenal suppression","glucocorticoid-induced adrenal insufficiency","steroid sick day rules","morning cortisol test","steroid emergency card","prednisolone taper","steroid withdrawal syndrome"],
related: ["adrenal-insufficiency","adrenal-function-tests","cushing-syndrome","polymyalgia-rheumatica","steroid-induced-hyperglycaemia","asthma-adult","ra-adult","copd-adult","perioperative-care","hypopituitarism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anyone who has taken more than about prednisolone 5 mg (hydrocortisone 15–25 mg) daily for more than 3–4 weeks may have a suppressed adrenal gland, so steroids must be tapered — not stopped suddenly — once the disease is controlled; reduce quickly to about prednisolone 5 mg, then slowly, watch for withdrawal symptoms (fatigue, aches, low mood) and adrenal insufficiency, check a morning cortisol if unsure, and give sick-day rules, a steroid card and extra steroid cover for illness or surgery.${r(1,2)}</p>
<div class="glance">
<div><h4>At risk</h4><p>&gt; 5 mg pred, &gt; 3–4 wk.</p></div>
<div><h4>Never</h4><p>Stop suddenly.</p></div>
<div><h4>Taper</h4><p>To 5 mg, then slow.</p></div>
<div><h4>Test</h4><p>Morning cortisol.</p></div>
<div><h4>Illness</h4><p>Stress dose.</p></div>
<div><h4>Carry</h4><p>Steroid card.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long-term prednisolone is common for asthma, COPD, rheumatic and skin disease, and steroids are sometimes bought without prescription; ask about steroid use in every unexplained collapse, hypotension or hyponatraemia, and give injectable hydrocortisone at the first facility ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–3% of adults take long-term oral steroids; adrenal suppression is common and adrenal crisis preventable (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Exogenous glucocorticoid suppresses CRH/ACTH → adrenal atrophy; recovery takes weeks to months.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether and when to test morning cortisol during taper.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Adrenal insufficiency: fatigue, nausea, weight loss, dizziness, hypotension, hyponatraemia, hypoglycaemia; crisis with illness.</li><li>Withdrawal syndrome: aches, joint pain, low mood, fatigue with normal cortisol.</li><li>Disease flare (distinguish from both).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Flare of underlying disease, depression, hypothyroidism, infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Morning (8–9 am) serum cortisol before dose (hydrocortisone stopped 24 h; prednisolone 24–48 h; dexamethasone longer).</li><li>Short Synacthen test if cortisol equivocal.</li><li>U&amp;E, glucose.</li></ul>
` },

{ id: "staging", title: "Taper tool", html: `
<p>Enter dose and duration: the tool suggests a plan.</p>
<div class="calc" data-calc="gcwcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Taper only when disease controlled; faster at high doses, slower near physiological dose.${r(1,2)}</li><li>Near 4–5 mg prednisolone: reduce by 1 mg every 2–4 weeks, or switch to hydrocortisone 15–20 mg daily in divided doses.</li><li>Withdrawal syndrome: return to last tolerated dose, slow taper, reassure.</li><li>Sick-day rules: double daily dose with fever/illness; IM hydrocortisone 100 mg if vomiting; stress dosing for surgery.</li><li>Steroid emergency card; educate family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("hydrocortisone_iv")} 100 mg for crisis/surgery; no fludrocortisone.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>High-dose inhaled, topical, intra-articular or injected steroids, and CYP3A4 inhibitors (ritonavir) can also suppress.</li><li>Children: growth monitoring; same principles.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On prednisolone 10 mg for 6 months, wants to stop", "Taper to 5 mg, then 1 mg every 2–4 weeks"],["Vomiting, hypotension, recently stopped steroids", "Adrenal crisis — hydrocortisone 100 mg IV"],["Aches at 3 mg, cortisol 400", "Withdrawal syndrome — slow taper"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, death, disease flare, prolonged withdrawal symptoms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 4–8 weeks during taper; morning cortisol at physiological dose if needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stopping long-term steroids", [F.s("Disease controlled? Taper to ~5 mg"), F.a, F.d("Symptoms during taper?"), F.b([["Yes", F.e("Cortisol; slow taper or replace")], ["No", F.e("Continue slow taper; sick-day rules")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping abruptly", "Adrenal crisis", "Taper"],["No sick-day advice", "Crisis with illness", "Teach rules, card"],["Checking cortisol after morning dose", "False high", "Test before dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prednisolone dose equal to hydrocortisone 20 mg?", "About 5 mg.")}
${qa("Intern/MO", "Emergency treatment of adrenal crisis?", "Hydrocortisone 100 mg IV/IM.")}
${qa("Specialist", "Management of withdrawal syndrome?", "Return to last tolerated dose, slow taper.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESE/Endocrine Society guideline on glucocorticoid-induced adrenal insufficiency 2024 (via search summary). <a href="https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency" target="_blank" rel="noopener">Endocrine Society</a></li>
<li id="ref-2">Joint guideline, Eur J Endocrinol 2024 (via search summary). <a href="https://academic.oup.com/ejendo/article/190/5/G25/7663654" target="_blank" rel="noopener">EJE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk thresholds, taper, testing, stress dosing", "<span class='warn'>Search summary</span>", "ESE/ES 2024"],["Equivalence, cortisol cut-offs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gcwcalc"]], "qc")}
` }
]
});
