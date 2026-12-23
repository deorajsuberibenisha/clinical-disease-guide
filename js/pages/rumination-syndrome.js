/* Rumination syndrome — NEW (batch N-274, 22 Dec 2026). Related: gerd-adult, gastroparesis, nausea-vomiting-adult, vomiting-child, eating-disorders, functional-dyspepsia, anxiety-adult, achalasia-dysphagia, intellectual-disability-adult, cyclical-vomiting. Sources (search summaries): Halland M, Pandolfino J, Barba E. AGA clinical practice update on diagnosis and management of belching disorders and rumination syndrome (Clin Gastroenterol Hepatol 2018): diagnose mainly on Rome IV after appropriate work-up; post-prandial HRIM in referral centres; diaphragmatic breathing ± biofeedback first-line in all; baclofen 10 mg tds reasonable for refractory; Murray HB, et al. critical review (Am J Gastroenterol 2019): CBT-RD effective; Rome IV timeframe (3 months, onset ≥ 6 months); Frontline Gastroenterology summary (invasive tests not usually required); PPIs little evidence. Epidemiology, manometry thresholds and comorbidity management recalled, marked. Calculator: ruminationcalc. */
registerPage({
id: "rumination-syndrome",
title: "Rumination syndrome",
subtitle: "Effortless regurgitation of recently eaten food into the mouth, usually within minutes of starting a meal. The food is then re-chewed and swallowed or spat out. It is caused by an unconscious, learned contraction of the abdominal wall muscles that raises gastric pressure (not vomiting, and not primarily reflux). Who: adolescents and young adults (especially women), people with intellectual disability, and adults of any age; often with anxiety, depression, eating disorders or a past GI illness that triggered the behaviour. Frequently misdiagnosed as refractory GORD, gastroparesis or cyclic vomiting, and diagnosis is often delayed for years. Rome IV criteria (symptoms for the last 3 months, onset at least 6 months before diagnosis): Persistent or recurrent regurgitation of recently ingested food into the mouth, with re-chewing and swallowing or spitting out; Not preceded by retching; Supportive features: effortless, no nausea, often tastes of food (not sour or bitter), occurs during or soon after meals, stops when the regurgitated material becomes acidic, rarely at night. Weight loss, dental erosion, halitosis, social impact. Diagnosis: mainly clinical after an appropriate work-up (endoscopy if alarm features; exclude obstruction, achalasia, gastroparesis). Post-prandial high-resolution oesophageal impedance manometry (abdominal pressure spikes over 30 mmHg preceding retrograde flow) is available in some referral centres. Management (AGA clinical practice update 2018): Explain the mechanism clearly (validation reduces anxiety; it is a real, treatable behaviour); Diaphragmatic breathing with or without biofeedback is first-line for all: slow abdominal breathing during and after meals (e.g. 10–15 minutes), which competes with the abdominal wall contraction; Cognitive behavioural therapy for rumination (CBT-RD) with a psychologist or trained therapist; Baclofen 10 mg three times daily for refractory cases (reduces regurgitation in a crossover RCT); PPIs have little evidence (may help oesophageal symptoms); Treat comorbid anxiety, depression or eating disorders; dietitian support; nasojejunal feeding rarely for severe malnutrition; Avoid unnecessary surgery (fundoplication) and repeated tests;",
age: "Adolescents and young adults (all ages)", specs: ["gi","psych","paeds"],
keywords: ["rumination syndrome","effortless regurgitation after meals","Rome IV rumination criteria","diaphragmatic breathing rumination","CBT rumination disorder","baclofen rumination","high resolution impedance manometry postprandial","rumination misdiagnosed GORD gastroparesis","regurgitation adolescents","rumination intellectual disability","abdominal wall contraction regurgitation","functional gastroduodenal disorders"],
related: ["gerd-adult","gastroparesis","nausea-vomiting-adult","vomiting-child","eating-disorders","functional-dyspepsia","anxiety-adult","achalasia-dysphagia","intellectual-disability-adult","cyclical-vomiting"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Effortless regurgitation of food within minutes of eating, without retching or nausea, re-chewed or spat out = rumination syndrome (Rome IV); diagnose clinically after excluding obstruction/achalasia, explain the abdominal-wall mechanism, teach diaphragmatic breathing at meals (first-line for all), add CBT, baclofen 10 mg tds if refractory; avoid fundoplication and endless tests.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Key</h4><p>Effortless.</p></div>
<div><h4>When</h4><p>Minutes after meal.</p></div>
<div><h4>Not</h4><p>Retching/nausea.</p></div>
<div><h4>First</h4><p>Diaphragmatic breathing.</p></div>
<div><h4>Next</h4><p>CBT, baclofen.</p></div>
<div><h4>Avoid</h4><p>Fundoplication.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, adolescents with daily post-meal regurgitation are often treated for "gastritis" with repeated PPIs — a clear history and teaching diaphragmatic breathing at BHUs or counselling services can resolve symptoms without endoscopy in most ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Behavioural, treatable, under-recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Learned abdominal wall contraction + LOS relaxation → gastric content pushed into mouth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for manometry; CBT protocols.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Post-prandial regurgitation, re-chewing, weight loss, dental erosion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GORD, gastroparesis, achalasia, bulimia, cyclic vomiting, obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; endoscopy if alarm; HRIM in referral centres.</li></ul>
` },

{ id: "staging", title: "Rumination helper", html: `
<p>Tick features: the tool checks Rome IV and suggests treatment.</p>
<div class="calc" data-calc="ruminationcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain, breathe, CBT, baclofen.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("baclofen")} 10 mg tds (refractory); PPIs not effective for regurgitation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Intellectual disability: behavioural approaches, carers.</li><li>Eating disorders: integrated psychiatric care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen 'refractory GORD' on PPI bd, regurgitates every meal", "Rumination — breathing training"],["Planned fundoplication", "Exclude rumination first"],["Weight loss 10%", "Dietitian, CBT, consider NJ feeding"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, dental erosion, social isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Therapy sessions; weight monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-meal regurgitation", [F.s("Effortless, no retching?"), F.a, F.d("Alarm features?"), F.b([["Yes", F.e("Endoscopy/work-up")], ["No", F.e("Rumination: diaphragmatic breathing + CBT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it vomiting", "Wrong tests", "Ask about effort/retching"],["Escalating PPIs", "No benefit", "Behavioural therapy"],["Fundoplication", "Worse symptoms", "Diagnose first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature?", "Effortless regurgitation without retching.")}
${qa("Intern/MO", "First-line therapy?", "Diaphragmatic breathing.")}
${qa("Specialist", "Refractory drug?", "Baclofen 10 mg tds.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Halland M, et al. AGA clinical practice update: belching and rumination (2018) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6492032" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Murray HB, et al. Diagnosis and treatment of rumination syndrome: critical review (2019) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9380772" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls/NCBI Bookshelf. Rumination syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK576404/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, breathing, baclofen, CBT", "<span class='warn'>Search summary</span>", "AGA 2018, review 2019"],["Epidemiology, comorbidity", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ruminationcalc"]], "qc")}
` }
]
});
