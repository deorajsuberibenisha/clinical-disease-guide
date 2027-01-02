/* Hepatic encephalopathy — NEW (batch N-183, 22 Dec 2026). Related: cirrhosis-adult, acute-liver-failure-adult, ugib-adult, sbp-adult, ascites-approach, delirium-adult, alcohol-adult, alcoholic-hepatitis, hepatorenal-syndrome, potassium-adult. Sources (search summaries): Vilstrup H, et al. AASLD/EASL Hepatic encephalopathy in chronic liver disease 2014 (AASLD PDF): classify by underlying disease, severity, time course, precipitants; identify and treat precipitants; lactulose first-line; rifaximin add-on to prevent recurrence (GRADE I, A, 1) after second episode; no routine primary prophylaxis. EASL CPG on HE (J Hepatol 2022;77:807–24). ACG HE guideline 2026 (Am J Gastroenterol 2026;121:588–618; EBGI summary; Epocrates): ammonia alone insufficient for CHE diagnosis; avoid routine ammonia testing; rifaximin add-on for breakthrough and suggested primary outpatient prophylaxis; in acute overt HE suggest rifaximin + lactulose. Precipitant list (Missouri pharmacotherapy review; PMC4618040). West Haven grading, lactulose 25 mL bid titrated to 2–3 stools, enemas, PEG alternative, avoid protein restriction, zinc, airway in grade III–IV, transplant referral, driving recalled, marked. Calculator: hecalc. */
registerPage({
id: "hepatic-encephalopathy",
title: "Hepatic encephalopathy",
subtitle: "Hepatic encephalopathy is brain dysfunction caused by liver insufficiency or portosystemic shunting. It ranges from covert or minimal HE (subtle attention deficits, which impair driving) to overt HE, graded West Haven I–IV from confusion and asterixis to coma. Most episodes are triggered by a precipitant: infection, GI bleeding, constipation, dehydration or over-diuresis, hypokalaemia, AKI, or sedatives and opioids. Treat the precipitant and give lactulose, titrated to 2–3 soft stools a day. Rifaximin is added to prevent recurrence. Ammonia alone does not diagnose or guide treatment.",
age: "Adults with cirrhosis", specs: ["gi","medicine","emerg"],
keywords: ["hepatic encephalopathy","HE","portosystemic encephalopathy","West Haven criteria","asterixis","flapping tremor","lactulose","rifaximin","covert hepatic encephalopathy","minimal hepatic encephalopathy","ammonia","cirrhosis confusion"],
related: ["cirrhosis-adult","acute-liver-failure-adult","ugib-adult","sbp-adult","ascites-approach","delirium-adult","alcohol-adult","alcoholic-hepatitis","hepatorenal-syndrome","potassium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Find and treat precipitants;${r(1)} lactulose first-line, rifaximin add-on to prevent recurrence;${r(1,2)} ammonia alone doesn't diagnose or guide care.${r(2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Asterixis.</p></div>
<div><h4>Grade</h4><p>West Haven I–IV.</p></div>
<div><h4>Trigger</h4><p>Infection, bleed, constipation.</p></div>
<div><h4>Drug</h4><p>Lactulose.</p></div>
<div><h4>Add</h4><p>Rifaximin.</p></div>
<div><h4>Avoid</h4><p>Sedatives.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol-related cirrhosis is common in Bhutan — any confused cirrhotic patient needs a search for infection (SBP tap), GI bleed, constipation and electrolyte problems ${LB.loc()}. Lactulose is listed down to district hospitals; rifaximin is not on NEML 2025 ${r(6)}. Teach families to titrate to 2–3 soft stools daily ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Overt HE affects 30–45% of people with cirrhosis; carries poor prognosis and should trigger transplant consideration ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gut-derived ammonia and other neurotoxins bypass the failing liver → astrocyte swelling, neurotransmitter change; inflammation amplifies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Rifaximin for primary prophylaxis (ACG suggests) vs not routine (AASLD/EASL 2014).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["West Haven grade", "Features"], [["Covert/minimal", "Normal exam; abnormal psychometric tests"],["I", "Trivial lack of awareness, short attention, sleep reversal"],["II", "Lethargy, disorientation to time, asterixis"],["III", "Somnolent but rousable, gross disorientation"],["IV", "Coma"]])}
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypoglycaemia, alcohol intoxication/withdrawal, Wernicke, sepsis, subdural haematoma, hyponatraemia, drugs, stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, electrolytes (K⁺, Na⁺), creatinine, FBC, CRP, cultures, diagnostic paracentesis, urine.</li><li>Look for GI bleeding; CT head if focal signs/fall/no improvement.</li><li>Ammonia: a normal level makes HE unlikely, but don't use it to grade or monitor.${r(2)}</li></ul>
` },

{ id: "staging", title: "HE tool", html: `
<p>Select grade and tick precipitants: the tool gives management.</p>
<div class="calc" data-calc="hecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat precipitant (antibiotics, stop bleeding, correct K⁺/fluids, stop sedatives/diuretics).${r(1)}</li><li>Lactulose 20–30 mL 2–4 times daily (NG/enema if needed), titrate to 2–3 soft stools/day. This is for cirrhosis. Do not use it in <a href="#/d/acute-liver-failure-adult">acute liver failure</a>: no proven benefit, and it can swell the bowel.${r(4, 5)}</li><li>Add rifaximin for recurrence (and in acute episodes per ACG).${r(2)}</li><li>Grade III–IV: airway protection, ICU.</li><li>Nutrition: do not restrict protein (1.2–1.5 g/kg/day), late-evening snack.</li><li>Transplant referral after first overt episode.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lactulose")}; ${dr("rifaximin")}; ${dr("thiamine")} (if alcohol); avoid benzodiazepines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-TIPS HE: may need shunt reduction.</li><li>Covert HE: advise on driving; lactulose may improve.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Confused cirrhotic with fever and ascites", "Paracentesis for SBP, antibiotics, lactulose"],["Recurrent HE despite lactulose", "Add rifaximin; check adherence"],["Agitated HE patient", "Avoid benzodiazepines; safety measures"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, falls, cerebral oedema (acute liver failure), malnutrition, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Adherence, stool frequency, driving advice, transplant assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Confusion in cirrhosis", [F.s("Exclude hypoglycaemia, other causes"), F.a, F.d("Precipitant?"), F.b([["Found", F.e("Treat it + lactulose")], ["Recurrent", F.e("Lactulose + rifaximin; transplant referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on ammonia", "Misdiagnosis", "Clinical diagnosis"],["Protein restriction", "Sarcopenia", "Normal protein"],["Missing SBP/bleed", "Death", "Search precipitants"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Asterixis.")}
${qa("Intern/MO", "First-line drug?", "Lactulose to 2–3 soft stools daily.")}
${qa("Specialist", "Secondary prophylaxis after recurrence?", "Add rifaximin to lactulose.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AASLD/EASL. Hepatic encephalopathy in chronic liver disease 2014 (via search summary). <a href="https://www.aasld.org/sites/default/files/2022-07/Hepatic%20Encephalopathy%20in%20Chronic%20Liver%20Disease%202014.pdf" target="_blank" rel="noopener">AASLD</a></li>
<li id="ref-2">ACG. Practical guide to hepatic encephalopathy (EBGI, 2026) (via search summary). <a href="https://gi.org/journals-publications/ebgi/sierra_duong_apr2026/" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-3">Overt hepatic encephalopathy pharmacotherapy review (via search summary). <a href="https://medicine.missouri.edu/sites/default/files/Overt%20Hepatic%20Encephalopathy%20Pharmacotherapy%20Review.pdf" target="_blank" rel="noopener">Missouri</a></li>
<li id="ref-4">Pan JJ, Fontana RJ. CAQ Corner: Acute liver failure management and liver transplantation. <i>Liver Transpl</i> 2022;28(10):1664–1673. <a href="https://doi.org/10.1002/lt.26503" target="_blank" rel="noopener">doi:10.1002/lt.26503</a></li>
<li id="ref-5">Merck Manual Professional Edition. Acute liver failure. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/acute-liver-failure" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Precipitants, lactulose, rifaximin, ammonia", "<span class='warn'>Search summary</span>", "AASLD/EASL/ACG"],["West Haven table, nutrition, doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hecalc"]], "qc")}
` }
]
});
