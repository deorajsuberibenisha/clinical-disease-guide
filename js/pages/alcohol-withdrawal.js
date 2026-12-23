/* Alcohol withdrawal syndrome — NEW (batch N-196, 22 Dec 2026). Related: alcohol-adult, alcohol-intoxication, wernicke-encephalopathy, cirrhosis-adult, alcoholic-hepatitis, delirium-adult, hepatic-encephalopathy, refeeding-syndrome, epilepsy-adult, substance-use-adult. Sources (search summaries): ASAM Clinical Practice Guideline on Alcohol Withdrawal Management (2020; asam.org PDF): identification and diagnosis, level-of-care, ambulatory and inpatient monitoring and pharmacotherapy. Reviews (PMC6713876; PMC3242577; CCJM 2016 83:67; PMC3679958 table 5; ASCP 2013 1940-0640-8-11 table 5; Oman MOH guideline; AMBOSS): CIWA-Ar 10 items 0–67; symptom-triggered benzodiazepine for most using CIWA-Ar; sample chlordiazepoxide 50 mg if CIWA-Ar &gt; 9 hourly until &lt; 10; diazepam long half-life smoother but accumulates in elderly/liver disease; IV thiamine to prevent Wernicke; folate and electrolytes; complicated withdrawal markers — visual/tactile hallucinations, severe autonomic instability, CIWA-Ar ≥ 19; symptom-triggered evidence mixed. NICE CG100 (fixed vs symptom-triggered, Pabrinex), timeline, phenobarbital alternative, DT ICU, avoid antipsychotic monotherapy, PAWSS, outpatient criteria, acamprosate/naltrexone/disulfiram recalled, marked. Calculator: ciwacalc. */
registerPage({
id: "alcohol-withdrawal",
title: "Alcohol withdrawal syndrome",
subtitle: "Alcohol withdrawal begins 6–24 hours after the last drink in dependent drinkers. Symptoms are tremor, sweating, anxiety, tachycardia, nausea and insomnia, with withdrawal seizures at 12–48 h. Delirium tremens (confusion, hallucinations, autonomic instability) occurs at 48–96 h and can be fatal. Assess severity with CIWA-Ar (0–67). Give a benzodiazepine (chlordiazepoxide or diazepam; lorazepam in liver failure or older people), either symptom-triggered (e.g. when CIWA-Ar > 9) or as a fixed tapering regimen in high-risk patients. Treat complicated withdrawal early (hallucinations, CIWA-Ar ≥ 19, prior DTs or seizures). Give parenteral thiamine before glucose to prevent Wernicke encephalopathy, correct potassium, magnesium and phosphate, and plan relapse prevention (brief intervention, acamprosate or naltrexone, peer support).",
age: "Adults with alcohol dependence", specs: ["medicine","psych","emerg"],
keywords: ["alcohol withdrawal","delirium tremens","CIWA-Ar","withdrawal seizures","chlordiazepoxide","diazepam alcohol","lorazepam liver","thiamine Pabrinex","alcohol detoxification","symptom-triggered benzodiazepine","alcohol hallucinosis","relapse prevention acamprosate"],
related: ["alcohol-adult","wernicke-encephalopathy","cirrhosis-adult","alcoholic-hepatitis","delirium-adult","hepatic-encephalopathy","refeeding-syndrome","epilepsy-adult","substance-use-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CIWA-Ar (10 items, 0–67) guides symptom-triggered benzodiazepines;${r(1,2)} hallucinations, autonomic instability or CIWA-Ar ≥ 19 = complicated withdrawal;${r(2)} IV thiamine prevents Wernicke.${r(2,3)}</p>
<div class="glance">
<div><h4>Onset</h4><p>6–24 h.</p></div>
<div><h4>Seizures</h4><p>12–48 h.</p></div>
<div><h4>DTs</h4><p>48–96 h.</p></div>
<div><h4>Score</h4><p>CIWA-Ar.</p></div>
<div><h4>Drug</h4><p>Benzodiazepine.</p></div>
<div><h4>Always</h4><p>Thiamine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol (ara, beer, whisky) dependence is a leading cause of admissions in Bhutan; diazepam and IV thiamine are available in all hospitals ${LB.loc()}. Ask about last drink on every admission and start CIWA-Ar monitoring; link patients to the de-addiction services and community recovery groups ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 50% of dependent drinkers withdraw on stopping; DTs mortality up to 5% treated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic alcohol enhances GABA-A and inhibits NMDA; abrupt cessation → glutamatergic and noradrenergic overactivity; kindling worsens repeated episodes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Symptom-triggered vs fixed dose; phenobarbital use.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tremor, sweating, anxiety, agitation, tachycardia, hypertension, fever, nausea, insomnia; hallucinosis (visual/tactile/auditory with clear sensorium); seizures; DTs with confusion and autonomic storm.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypoglycaemia, Wernicke encephalopathy, hepatic encephalopathy, sepsis/meningitis, head injury, other drug withdrawal, thyrotoxicosis, stimulant toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, U&E, Mg, phosphate, LFT, FBC, INR, CK; blood alcohol if available.</li><li>Look for infection, head injury (CT if trauma/focal signs).</li><li>CIWA-Ar every 1–4 hours.</li></ul>
` },

{ id: "staging", title: "CIWA-Ar tool", html: `
<p>Enter the 10 item scores: the tool totals CIWA-Ar and suggests action.</p>
<div class="calc" data-calc="ciwacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Quiet environment, fluids, nutrition; treat hypoglycaemia (after thiamine).</li><li>Benzodiazepine: chlordiazepoxide/diazepam symptom-triggered (CIWA-Ar &gt; 9) or fixed taper; lorazepam if liver failure/elderly.${r(2)}</li><li>Thiamine IV high dose (e.g. Pabrinex) before glucose; oral thiamine afterwards.${r(2)}</li><li>Replace K⁺, Mg²⁺, phosphate; watch refeeding.</li><li>DTs: high-dose benzodiazepine, ICU, phenobarbital if refractory.</li><li>Relapse prevention: acamprosate or naltrexone, psychosocial support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diazepam")}; ${dr("lorazepam")}; ${dr("phenobarbital")}; ${dr("thiamine")}; ${dr("magnesium_sulfate")}; ${dr("folic_acid")}; chlordiazepoxide, acamprosate, naltrexone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cirrhosis: lorazepam/oxazepam; avoid oversedation (hepatic encephalopathy).</li><li>Pregnancy: admit; benzodiazepines short-term; thiamine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 3, confused, febrile, tachycardic", "DTs vs sepsis — benzodiazepines, ICU, infection screen"],["Seizure 24 h after last drink", "Benzodiazepine; check glucose, CT if head injury"],["Wants outpatient detox", "Only if low risk, support, no seizure/DT history"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, DTs, Wernicke-Korsakoff, aspiration, arrhythmia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Alcohol service referral; liver assessment; relapse prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dependent drinker stops drinking", [F.s("Thiamine; CIWA-Ar; electrolytes"), F.a, F.d("CIWA-Ar &gt; 9?"), F.b([["Yes", F.e("Benzodiazepine, repeat scoring")], ["≥ 19/DTs", F.e("High dose, HDU/ICU")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Glucose before thiamine", "Wernicke", "Thiamine first"],["Underdosing benzodiazepines", "DTs", "Score-guided"],["Missing head injury/sepsis", "Wrong diagnosis", "Examine, investigate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Timing of DTs?", "48–96 hours after last drink.")}
${qa("Intern/MO", "Score to guide treatment?", "CIWA-Ar.")}
${qa("Specialist", "Benzodiazepine in liver failure?", "Lorazepam (or oxazepam).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASAM Clinical Practice Guideline on Alcohol Withdrawal Management (2020) (via search summary). <a href="https://www.asam.org/docs/default-source/quality-science/the_asam_clinical_practice_guideline_on_alcohol-1.pdf" target="_blank" rel="noopener">ASAM</a></li>
<li id="ref-2">Alcohol withdrawal syndrome in medical patients (CCJM 2016) (via search summary). <a href="https://www.ccjm.org/content/83/1/67" target="_blank" rel="noopener">CCJM</a></li>
<li id="ref-3">Alcohol withdrawal review (PMC6713876) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6713876" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CIWA-Ar, symptom-triggered dosing, thiamine, complicated markers", "<span class='warn'>Search summary</span>", "ASAM/reviews"],["Timeline, phenobarbital, relapse drugs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ciwacalc"]], "qc")}
` }
]
});
