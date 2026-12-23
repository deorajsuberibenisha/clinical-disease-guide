/* Long COVID (post-COVID-19 condition) — NEW (batch N-207, 22 Dec 2026). Related: covid-19, me-cfs, pots, orthostatic-hypotension-pots, pulmonary-rehab, depression-adult, anxiety-adult, smell-loss, myocarditis, vte-adult. Sources (search summaries): NICE NG188 COVID-19 rapid guideline: managing the long-term effects of COVID-19 (identification, rationales, resources PDF, update 1 scope and consultation, information for public): acute up to 4 weeks; ongoing symptomatic 4–12 weeks; post-COVID-19 syndrome 12 weeks or longer, can be considered before 12 weeks while alternatives are assessed; "post" means acute illness ended; recognises the term "long COVID"; covers adults, children, young people with symptoms ≥ 4 weeks; self-management and supported self-management (5.1); rehabilitation and symptoms that may worsen with rehabilitation need assessment first. WHO clinical case definition (3 months, ≥ 2 months), symptom list, investigations, sit-to-stand test, PEM/pacing caution, vaccination effect recalled, marked. Calculator: lccheck. */
registerPage({
id: "long-covid",
title: "Long COVID (post-COVID-19 condition)",
subtitle: "Long COVID is the umbrella term for symptoms continuing or developing after acute SARS-CoV-2 infection. NICE NG188 defines ongoing symptomatic COVID-19 as 4–12 weeks and post-COVID-19 syndrome as 12 weeks or more, not explained by another diagnosis. The WHO definition is symptoms 3 months from onset, lasting at least 2 months. It affects a minority of infected people (less often after vaccination). Common symptoms are fatigue, post-exertional malaise (PEM), breathlessness, cognitive difficulty (\"brain fog\"), palpitations and orthostatic intolerance (POTS), chest pain, sleep disturbance, anosmia, anxiety and depression. It is a diagnosis that requires excluding other causes. Assess with a holistic history, examination, basic bloods (FBC, U&E, LFT, TFT, HbA1c, CRP, ferritin, B12/folate, vitamin D), CXR at 12 weeks if respiratory symptoms persist, ECG, lying/standing BP and a sit-to-stand oxygen test. Rule out red flags (PE, myocarditis, ACS, stroke). Management: supported self-management, energy management and pacing (avoid boom-bust; no graded exercise if PEM), and multidisciplinary rehabilitation tailored to symptoms. Treat specific problems (POTS, breathing pattern disorder, mood, sleep) and give return-to-work support. Most improve over months.",
age: "All ages", specs: ["medicine","rehab","id"],
keywords: ["long COVID","post-COVID-19 condition","post-COVID-19 syndrome","ongoing symptomatic COVID","post-exertional malaise","brain fog","pacing","COVID fatigue","POTS after COVID","NICE NG188","post-viral fatigue","COVID rehabilitation"],
related: ["covid-19","me-cfs","pots","orthostatic-hypotension-pots","pulmonary-rehab","depression-adult","anxiety-adult","smell-loss","myocarditis","vte-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NICE: ongoing symptomatic 4–12 weeks; post-COVID-19 syndrome ≥ 12 weeks; "long COVID" covers both;${r(1,2)} supported self-management; assess symptoms that may worsen with rehabilitation first.${r(1,3)}</p>
<div class="glance">
<div><h4>When</h4><p>&gt; 4–12 wk.</p></div>
<div><h4>Symptoms</h4><p>Fatigue, PEM, fog.</p></div>
<div><h4>Exclude</h4><p>PE, myocarditis.</p></div>
<div><h4>Tests</h4><p>Bloods, ECG, CXR.</p></div>
<div><h4>Manage</h4><p>Pacing.</p></div>
<div><h4>Avoid</h4><p>Graded exercise if PEM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most people with lingering symptoms can be assessed in primary care with basic bloods, ECG and lying/standing BP; physiotherapy at district hospitals can support pacing and breathing retraining ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Symptoms fluctuate and relapse; most improve gradually ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proposed: viral persistence, immune dysregulation, autoimmunity, microvascular/endothelial injury, autonomic dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Time thresholds (NICE vs WHO).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, PEM, dyspnoea, cognitive symptoms, palpitations, chest tightness, headache, sleep problems, anosmia, mood symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anaemia, thyroid disease, diabetes, PE, myocarditis, heart failure, depression, sleep apnoea, deconditioning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, U&E, LFT, TFT, HbA1c, CRP, ferritin, B12, vitamin D.</li><li>ECG; lying/standing BP; 1-min sit-to-stand SpO₂.</li><li>CXR at 12 weeks if respiratory symptoms persist.</li></ul>
` },

{ id: "staging", title: "Long COVID tool", html: `
<p>Tick features: the tool flags red flags and plan.</p>
<div class="calc" data-calc="lccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supported self-management; information and validation.${r(1)}</li><li>Energy management/pacing; avoid push-crash.</li><li>Rehabilitation tailored; check for PEM, cardiac issues, desaturation before exercise.${r(3)}</li><li>Treat POTS, breathing pattern disorder, mood, sleep; cognitive strategies.</li><li>Work/school phased return.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Symptom-directed only: ${dr("paracetamol")}; ${dr("propranolol")} (POTS, specialist); ${dr("amitriptyline")} (headache/sleep).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: school adjustments.</li><li>Post-ICU: also PICS (weakness, PTSD).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Desaturates on sit-to-stand", "Investigate (PE, ILD)"],["Crash after each gym session", "PEM — pacing, stop graded exercise"],["Chest pain with exertion", "Exclude cardiac cause"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, job loss, mental health problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review; MDT/rehab referral if not improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptoms &gt; 4 weeks after COVID", [F.s("Red flags?"), F.a, F.d("Acute/serious cause?"), F.b([["Yes", F.e("Urgent investigation")], ["No", F.e("Bloods, ECG, self-management, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Graded exercise with PEM", "Relapse", "Pacing"],["Dismissing symptoms", "Harm, distrust", "Validate"],["Missing PE/myocarditis", "Serious harm", "Red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "NICE post-COVID syndrome threshold?", "≥ 12 weeks.")}
${qa("Intern/MO", "Simple bedside test?", "1-min sit-to-stand with SpO₂.")}
${qa("Specialist", "Key caution in rehab?", "Post-exertional malaise.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG188. Managing the long-term effects of COVID-19 (via search summary). <a href="https://www.nice.org.uk/guidance/ng188" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG188 identification (via search summary). <a href="https://www.nice.org.uk/guidance/ng188/chapter/1-Identification" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG188 update final scope (via search summary). <a href="https://www.nice.org.uk/guidance/ng188/update/ng188-update-1/documents/final-scope" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NICE definitions, self-management, rehab caution", "<span class='warn'>Search summary</span>", "NICE NG188"],["WHO definition, tests, PEM/pacing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lccheck"]], "qc")}
` }
]
});
