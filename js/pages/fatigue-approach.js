/* Tiredness / fatigue in adults: an approach — NEW (batch N-128, 16 Dec 2026).
   Related: me-cfs, anaemia-adult, thyroid-adult, depression-adult, osa-adult, dm-adult, fibromyalgia-adult, night-sweats-approach.
   Sources read: Merck Manual Professional, Fatigue (Jan 2026 — definition; temporal categories recent < 1 month, prolonged 1–6 months, chronic
   > 6 months; distinguish weakness, exertional dyspnoea, somnolence; commonest causes by duration; contributing factors table (chronic disease,
   drugs, endocrine, infections incl. TB/HIV, mental health, ME/CFS, anaemia, cancer, deconditioning, pregnancy, undernutrition, domestic
   violence); red flags; thorough history and exam; laboratory testing low yield without clues; HIV/TB testing if risk; watchful waiting;
   graded exercise and CBT). Marked: Bhutan test panel and context (expert/local). No image used. */
registerPage({
id: "fatigue-approach",
title: "Tiredness and fatigue (approach)",
subtitle: "'Always tired' is one of the commonest OPD complaints. Most often it is sleep, stress, low mood, anaemia, diabetes, thyroid disease or medicines; sometimes it is TB, HIV or cancer. Sort it by duration, look hard for red flags, do a short set of tests, and avoid endless investigation when everything is normal.",
age: "Adults", specs: ["medicine"],
keywords: ["fatigue", "tiredness", "tired all the time", "TATT", "lack of energy", "weakness general", "lethargy", "exhaustion"],
related: ["me-cfs", "anaemia-adult", "thyroid-adult", "depression-adult", "osa-adult", "dm-adult", "fibromyalgia-adult", "night-sweats-approach"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify as recent (&lt; 1 month), prolonged (1–6 months) or chronic (&gt; 6 months) (Merck).${r(1)} Red flags: weight loss, fever/night sweats, lymphadenopathy, weakness, serious other symptoms, multisystem disease (Merck). Without clues, tests are low yield — watchful waiting is appropriate (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Duration</h4><p>Classify.</p></div>
<div><h4>Distinguish</h4><p>Weakness, sleepiness.</p></div>
<div><h4>Red flags</h4><p>Look.</p></div>
<div><h4>Tests</h4><p>Short panel.</p></div>
<div><h4>Mood</h4><p>Ask.</p></div>
<div><h4>Normal</h4><p>Watch, review.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan think of anaemia (heavy periods, worms), TB, hypothyroidism, diabetes, alcohol, and depression ${LB.loc()}. District labs can do FBC, glucose, creatinine, LFT, ESR, urinalysis; TSH at regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes by duration (Merck)", html: `${tbl(["Duration", "Commonest causes"], [["< 1 month", "Medicines, anaemia, stress/depression"],["1–6 months", "Diabetes, hypothyroidism, sleep disturbance, cancer"],["> 6 months", "ME/CFS, post-viral, mental health, medicines"]])}` },

{ id: "patho", title: "What patients mean", html: `${tbl(["Symptom", "Clue"], [["Weakness", "Neuromuscular (myasthenia)"],["Exertional breathlessness", "Heart, lung"],["Somnolence", "Sleep apnoea, reflux, pain"]])}<p>(Merck)</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [["Graded exercise in ME/CFS", "Recommended (Merck)", "NICE 2021 advises against fixed increments", "Pacing; see me-cfs " + LB.exp()]])}` },

{ id: "presentation", title: "History and examination (Merck)", html: `<ul><li>Sleep, mood, alcohol, drugs, diet, periods, weight, fever, cough, snoring, domestic violence.</li><li>Full examination including lymph nodes, thyroid, liver, spleen, joints, skin, neurology.</li></ul>` },

{ id: "ddx", title: "Red flags (Merck)", html: `${tbl(["Flag", "Think"], [["Weight loss, sweats, nodes", "TB, lymphoma, HIV"],["Muscle weakness/pain", "Myositis, myasthenia, PMR"],["New headache/visual symptoms (older)", "GCA"],["Suicidal ideation", "Depression"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["FBC, ferritin", "Anaemia"],["Glucose/HbA1c, TSH", "Endocrine"],["Creatinine, LFT, calcium", "Organ disease"],["ESR/CRP, urinalysis", "Inflammation"],["HIV, TB tests", "If risk (Merck)"]])}<p>Panel ${LB.exp()}.</p>` },

{ id: "staging", title: "Fatigue tool", html: `
<p>Enter duration and tick features: the tool gives likely causes, red flags and tests (Merck).</p>
<div class="calc" data-calc="fatiguework"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Treat cause (Merck).</li><li>No cause: sleep hygiene, activity, stress management; CBT/graded activity (Merck); review in 4–6 weeks ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `<p>Avoid 'tonics' and vitamin injections without deficiency ${LB.exp()}; treat iron deficiency with ${dr("ferrous")}, depression with ${dr("fluoxetine")} if indicated.</p>` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [["Older adults", "Depression, GCA, cancer, drugs (Merck)"],["Pregnant", "Normal; check Hb (Merck)"]])}` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Young woman, heavy periods, tired", "FBC, ferritin"],["Farmer, 3 months, weight loss, cough", "TB work-up"],["All tests normal, worried", "Review, explain"]])}` },

{ id: "complications", title: "Pitfalls", html: `<p>Missing TB, cancer, depression; over-investigating anxiety ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Re-evaluate if worsening or new signs (Merck).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Fatigue", [F.s("Duration + red flags"), F.a, F.e("History, exam, short test panel"), F.a, F.b([["Cause found", F.e("Treat")], ["Normal", F.e("Watchful waiting")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Vitamin injections", "No benefit", "Find cause"],["Not asking mood", "Missed depression", "Ask"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration categories?", "< 1, 1–6, > 6 months (Merck).")}
${qa("Intern/MO", "Are broad tests useful without clues?", "Low yield (Merck).")}
${qa("Specialist", "Name 3 red flags.", "Weight loss, night sweats, lymphadenopathy (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Fatigue. <a href="https://www.merckmanuals.com/professional/special-subjects/nonspecific-symptoms/fatigue" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Core"],["Test panel, Bhutan", "<span class='warn'>Expert/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fatiguework"]], "qc")}` }
]
});
