/* Urine drug screen interpretation — NEW (batch N-170, 22 Dec 2026). Related: substance-use-adult, opioid-overdose, stimulant-toxicity, cannabis-use, benzodiazepine-overdose, tricyclic-overdose, alcohol-intoxication, anticholinergic-toxidrome, poisoning-adult. Sources (search summaries): Moeller/PMC6368048 (UDT review): immunoassays presumptive, false positives/negatives, confirm by orthogonal method; example cutoffs amphetamine 500/250, cannabinoid 50/15, opiates 2000/2000 ng/mL; fentanyl, methadone, meperidine not detected by opiate immunoassay; buprenorphine not detected. NEJM pain CME methodology PDF. Veterans study (MDedge/Hospitalist): SEFRIA fentanyl immunoassay false positives 3–45% (trazodone, labetalol, haloperidol). Take medication history; disputed results need GC/MS or LC-MS/MS. Detection windows (cannabis days–weeks with chronic use, cocaine 2–4 days, amphetamine 2–3 days), common cross-reactants recalled, marked. Calculator: udscheck. */
registerPage({
id: "urine-drug-screen",
title: "Urine drug screen interpretation",
subtitle: "Urine drug screens use immunoassays, which are presumptive. They give false positives through cross-reactivity, for example with some antidepressants, antipsychotics and pseudoephedrine. They also miss many drugs: the opiate screen does not detect fentanyl, methadone, tramadol or buprenorphine, and new psychoactive substances are often missed too. Confirm any unexpected or disputed result with GC-MS or LC-MS/MS. Treat the patient's clinical state, not the screen.",
age: "Adolescents and adults", specs: ["emerg","psych","medicine"],
keywords: ["urine drug screen","UDS","drug test urine","toxicology screen","immunoassay false positive","confirmatory testing","GC-MS","LC-MS","opiate screen","fentanyl screen","detection window","cannabis urine test","amphetamine false positive"],
related: ["substance-use-adult","opioid-overdose","stimulant-toxicity","cannabis-use","benzodiazepine-overdose","tricyclic-overdose","anticholinergic-toxidrome","poisoning-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Immunoassay results are presumptive until confirmed by an orthogonal method;${r(1)} the opiate screen misses fentanyl, methadone and buprenorphine;${r(1)} cross-reacting medicines cause false positives.${r(1,3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Immunoassay.</p></div>
<div><h4>Confirm</h4><p>GC-MS / LC-MS.</p></div>
<div><h4>False +</h4><p>Cross-reactivity.</p></div>
<div><h4>False −</h4><p>Synthetics, NPS.</p></div>
<div><h4>Windows</h4><p>Days (cannabis longer).</p></div>
<div><h4>Clinical</h4><p>Treat toxidrome.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rapid urine drug strips are used at JDWNRH and in drug rehabilitation services; confirmatory testing may need referral ${LB.loc()}. Cannabis and pharmaceutical opioids/benzodiazepines (e.g. "SP", tramadol, nitrazepam) are commonly misused — check which drugs the strip covers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A urine screen detects drug or metabolite presence, not impairment or dose; positive results can follow use days earlier ${LB.exp()}.</p>
` },

{ id: "patho", title: "Screen vs confirmation", html: `
${tbl(["Feature", "Immunoassay", "GC-MS / LC-MS/MS"], [["Speed", "Minutes", "Hours–days"],["Specificity", "Moderate", "High"],["Use", "Screening, emergencies", "Confirmation, medicolegal"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cut-off values and panels vary between kits and laboratories.${r(1)}</p>
` },

{ id: "presentation", title: "Common false positives", html: `
${tbl(["Screen", "Possible cross-reactants"], [["Amphetamine", "Pseudoephedrine, bupropion, labetalol, trazodone, selegiline, ranitidine"],["Opiates", "Poppy seeds, rifampicin, quinolones"],["Benzodiazepines", "Sertraline, efavirenz"],["Cannabinoids", "Efavirenz, some NSAIDs, PPIs (rare)"],["Fentanyl", "Trazodone, labetalol, haloperidol, high-level methamphetamine"],["Tricyclics", "Carbamazepine, quetiapine, cyclobenzaprine"]])}
<p>${LB.exp()}${r(3)}</p>
` },

{ id: "ddx", title: "False negatives", html: `
<p>Fentanyl, methadone, tramadol, buprenorphine, oxycodone (variable), synthetic cannabinoids, many NPS, clonazepam/lorazepam on some assays; dilute urine.${r(1)}</p>
` },

{ id: "invest", title: "Detection windows (approximate)", html: `
<p>Amphetamine/cocaine 2–4 days; opiates 1–3 days; cannabis 3 days (single) to &gt; 30 days (heavy use); benzodiazepines days to weeks ${LB.exp()}.</p>
` },

{ id: "staging", title: "UDS interpreter", html: `
<p>Select results and context: the tool flags pitfalls.</p>
<div class="calc" data-calc="udscheck"></div>
` },

{ id: "manage", title: "Clinical use", html: `
<ul><li>Emergency: rarely changes acute management — treat toxidrome and ABC.</li><li>Addiction treatment: monitor, discuss results non-judgementally.</li><li>Unexpected/disputed result: confirm before consequences.${r(1)}</li><li>Take full medication and supplement history.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("naloxone")} for suspected opioid toxicity regardless of screen.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/newborn: consent, confirmation, meconium testing.</li><li>Adolescents: confidentiality and consent.</li><li>Workplace/legal: chain of custody, confirmation mandatory.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient on trazodone, positive amphetamine", "Likely false positive — confirm"],["Pinpoint pupils, apnoea, negative opiate screen", "Fentanyl/synthetic — give naloxone"],["Methadone programme, negative methadone", "Diversion vs assay — check specific test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Wrongful accusation, missed toxicity, damaged therapeutic relationship.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Interpret serial results with clinical history.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Urine drug screen result", [F.s("Expected with history/meds?"), F.a, F.d("Unexpected or disputed?"), F.b([["Yes", F.e("Confirm with GC-MS/LC-MS")], ["No", F.e("Interpret clinically")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Negative opiate = no opioid", "Missed fentanyl", "Clinical toxidrome"],["Acting on unconfirmed positive", "Harm to patient", "Confirm"],["No medication history", "False positives", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening method?", "Immunoassay.")}
${qa("Intern/MO", "Opioid not detected by opiate screen?", "Fentanyl (also methadone, buprenorphine).")}
${qa("Specialist", "Confirm with?", "GC-MS or LC-MS/MS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Urine drug testing review (PMC6368048) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6368048/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NEJM Pain Management CME. Urine drug testing: common laboratory methodologies (via search summary). <a href="https://pain-management-cme.nejm.org/wp-content/uploads/2023/10/urine_drug_testing_common_laboratory_methodologies.pdf" target="_blank" rel="noopener">NEJM CME</a></li>
<li id="ref-3">Assessment of false-positive fentanyl results in veterans (MDedge) (via search summary). <a href="https://mdedge.com/content/assessment-false-positive-fentanyl-results-urine-drug-screens-veterans" target="_blank" rel="noopener">MDedge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Presumptive nature, opioid gaps, fentanyl FPs", "<span class='warn'>Search summary</span>", "PMC/MDedge"],["Windows, cross-reactant list", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "udscheck"]], "qc")}
` }
]
});
