/* Prescription drug misuse and dependence (benzodiazepines, Z-drugs, gabapentinoids, opioids) — NEW (batch N-161, 22 Dec 2026). Related: substance-use-adult, benzodiazepine-overdose, opioid-overdose, chronic-pain, insomnia-adult, anxiety-adult, polypharmacy-deprescribing, depression-adult, alcohol-adult. Sources (search summaries): NICE NG215 (2022) medicines associated with dependence or withdrawal symptoms: covers opioids, benzodiazepines, gabapentinoids, Z-drugs, antidepressants; dependence not itself a contraindication but matters when reducing; check risk factors (substance misuse history, opioid + benzodiazepine). NZ primary care review (Health Care HC21011) and bpac 2024: no screening tool for gabapentinoid harms; risk — young age, opioid misuse, substance use disorder, psychiatric comorbidity; tapering only intervention, no RCTs; commonest primary care scenario — higher dose/frequency than prescribed; specialist input if mental illness, severe withdrawal or OST needed. MHRA 2025 information for gabapentinoids/benzodiazepines/Z-drugs. Taper rates (10–25% every 2–4 weeks; diazepam switch), red flags recalled, marked. Calculator: taperplan. */
registerPage({
id: "prescription-drug-misuse",
title: "Prescription drug misuse and dependence (benzodiazepines, Z-drugs, gabapentinoids, opioids)",
subtitle: "Some prescribed medicines — benzodiazepines, Z-drugs, pregabalin and gabapentin, opioids such as tramadol and codeine — cause dependence and withdrawal. Misuse ranges from taking more than prescribed to buying them without prescription. Prevent it by careful prescribing, recognise it early, and manage with a planned, gradual dose reduction and support rather than abrupt stopping.",
age: "Adults and adolescents", specs: ["psych","medicine","pall"],
keywords: ["prescription drug misuse","benzodiazepine dependence","pregabalin misuse","gabapentin misuse","tramadol dependence","codeine dependence","Z-drug","tapering","drug seeking","deprescribing benzodiazepines"],
related: ["substance-use-adult","benzodiazepine-overdose","opioid-overdose","chronic-pain","insomnia-adult","anxiety-adult","polypharmacy-deprescribing","depression-adult","alcohol-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dependence is not a reason to refuse treatment but matters when reducing;${r(1)} risk factors: past substance misuse, opioid + benzodiazepine, psychiatric illness;${r(1,2)} taper gradually — no RCT-proven schedule.${r(2)}</p>
<div class="glance">
<div><h4>Drugs</h4><p>Benzos, Z, gabapentinoids, opioids.</p></div>
<div><h4>Signs</h4><p>Early refills, lost scripts.</p></div>
<div><h4>Risk</h4><p>Opioid + benzo.</p></div>
<div><h4>Plan</h4><p>Agreement, one prescriber.</p></div>
<div><h4>Taper</h4><p>Slow, flexible.</p></div>
<div><h4>Refer</h4><p>Complex cases.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Misuse of controlled medicines such as nitrazepam, tramadol, codeine cough syrups and pregabalin is reported among young people in Bhutan; the Bhutan Narcotic Control Authority (BNCA) regulates these medicines ${LB.loc()}. Drop-in centres and treatment services are run by the BNCA and civil society; refer for counselling and rehabilitation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most misuse in primary care is taking a prescribed drug at higher dose or frequency than intended.${r(3)} Diversion and illicit supply also occur.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Tolerance and physical dependence develop with regular use (weeks); psychological reinforcement (euphoria, relief of anxiety) drives misuse.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Taper speed varies (5–25% per 2–4 weeks); evidence for specific schedules is weak.${r(2)}</p>
` },

{ id: "presentation", title: "Recognition", html: `
<ul><li>Early requests, lost prescriptions, multiple prescribers, escalating dose, intoxication at visits, requests for specific drug, buying online/over the counter.</li><li>Withdrawal: anxiety, insomnia, tremor, sweats; seizures with benzodiazepines/gabapentinoids.</li></ul>
` },

{ id: "ddx", title: "Risk factors", html: `
<ul><li>Past or current substance use disorder (especially opioids), young age, psychiatric comorbidity, chronic pain, opioid + benzodiazepine/gabapentinoid combination.${r(1,2)}</li></ul>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Non-judgemental history: actual daily dose, sources, alcohol/other drugs, mental health, suicide risk.</li><li>Check prescription records; urine drug screen if agreed.</li></ul>
` },

{ id: "staging", title: "Taper planner", html: `
<p>Enter drug and current dose: the tool suggests a gradual reduction outline (individualise).</p>
<div class="calc" data-calc="taperplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Shared plan and written agreement; single prescriber; small, regular supplies.</li><li>Benzodiazepines: switch to diazepam equivalent, reduce 5–10% (or 1–2 mg) every 2–4 weeks ${LB.exp()}.</li><li>Gabapentinoids: reduce by ~10–25% every 1–2 weeks; avoid abrupt stop (seizures) ${LB.exp()}.</li><li>Opioids: slow taper; opioid agonist treatment (buprenorphine/methadone) for opioid use disorder.</li><li>CBT, sleep hygiene, treat anxiety/depression with non-dependence-forming drugs.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("diazepam")} for benzodiazepine switch-and-taper; ${dr("naloxone")} for overdose risk; avoid adding ${dr("gabapentin")} or ${dr("tramadol")} in high-risk patients; ${dr("fluoxetine")} for underlying anxiety/depression.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people: falls, confusion — prioritise deprescribing.</li><li>Pregnancy: do not stop abruptly; specialist taper; neonatal withdrawal risk.</li><li>Adolescents: involve family; school-based support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Alprazolam 6 mg/day bought illicitly", "Admit/specialist for supervised withdrawal (seizure risk)"],["Pregabalin 900 mg/day, requests early refill", "Agreement, controlled taper"],["Codeine syrup dependence in teenager", "Counselling, BNCA services, taper/opioid agonist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Overdose (especially combinations), withdrawal seizures, falls, road accidents, cognitive impairment, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 2–4 weeks during taper; slow or pause if severe symptoms; relapse is common — keep engaged.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected prescription drug misuse", [F.s("Non-judgemental assessment"), F.a, F.d("High dose / seizures risk / complex?"), F.b([["Yes", F.e("Specialist or inpatient withdrawal")], ["No", F.e("Agreement, single prescriber, gradual taper, therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping benzodiazepine abruptly", "Seizures", "Gradual taper"],["Opioid + benzodiazepine + gabapentinoid", "Fatal overdose", "Avoid combinations"],["Discharging the patient", "Illicit use", "Stay engaged"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name four dependence-forming drug classes.", "Benzodiazepines, Z-drugs, gabapentinoids, opioids.")}
${qa("Intern/MO", "Why switch to diazepam for tapering?", "Long half-life gives smoother reduction.")}
${qa("Specialist", "Is dependence a contraindication to prescribing?", "No — but planned reduction must account for it (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG215. Medicines associated with dependence or withdrawal symptoms. 2022 (via search summary). <a href="https://www.nice.org.uk/guidance/ng215" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Managing the misuse potential of gabapentinoids in primary care in New Zealand. J Prim Health Care (HC21011) (via search summary). <a href="https://publish.csiro.au/hc/HC21011" target="_blank" rel="noopener">CSIRO</a></li>
<li id="ref-3">bpac NZ. Prescription medicine misuse 2024 (via search summary). <a href="https://bpac.org.nz/2024/docs/misuse.pdf" target="_blank" rel="noopener">bpac</a></li>
<li id="ref-4">MHRA. Improving information supplied with gabapentinoids, benzodiazepines and Z-drugs (via search summary). <a href="https://assets.publishing.service.gov.uk/media/695f894044a6f04b0a5a5a82/Improving_information_supplied_with_Gabapentinoids_Benzodiazepines_Z_Drugs.pdf" target="_blank" rel="noopener">MHRA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Principles, risk factors", "<span class='warn'>Search summary</span>", "NICE/NZ"],["Taper rates, equivalents", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "taperplan"]], "qc")}
` }
]
});
