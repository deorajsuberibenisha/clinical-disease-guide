/* Benzodiazepine dependence and tapering — NEW (batch N-210, 22 Dec 2026). Related: benzodiazepine-overdose, anxiety-adult, insomnia-adult, substance-use-adult, opioid-use-disorder, alcohol-withdrawal, polypharmacy-deprescribing, delirium-adult, older-people-health, depression-adult. Sources (search summaries): Joint clinical practice guideline on benzodiazepine tapering: considerations when risks outweigh benefits (ASAM with ten societies; J Gen Intern Med 17 June 2025; PMC12463801; PMC12463782 commentary; ASAM guideline page and final approved PDF 28 Feb 2025; AAFP 2026 practice guideline summary; Cleveland Clinic consult QD; drugsandalcohol.ie): covers considerations for tapering, level of care, strategies, withdrawal management, populations; mostly consensus because evidence is limited; consider tapering in adults ≥ 65; address psychiatric conditions and SUD before tapering; recommendation against discontinuing OUD medications in patients on benzodiazepines; very long-acting agents can be used when compelling reasons for more rapid taper; ASAM dose equivalents pocket guide. Taper rates (5–10% every 2–4 weeks, ≤ 25%), diazepam equivalents, CBT, flumazenil caution, inpatient criteria recalled, marked. Calculator: bzdtaper. */
registerPage({
id: "benzodiazepine-dependence",
title: "Benzodiazepine dependence and tapering",
subtitle: "Long-term benzodiazepine and Z-drug use (beyond 2–4 weeks) leads to tolerance and physiological dependence, and in some people to misuse or a sedative use disorder. Risks include falls and fractures, cognitive impairment, road accidents, and respiratory depression, especially with opioids, alcohol or gabapentinoids. The 2025 joint ASAM-led guideline: consider tapering when risks outweigh benefits (especially in adults ≥ 65). Address psychiatric and substance use disorders before or alongside tapering, and never stop methadone or buprenorphine because a patient takes benzodiazepines. Use shared decision-making and avoid abrupt discontinuation, which risks seizures, delirium and rebound anxiety or insomnia. Typical taper: reduce by 5–10% (up to 25%) of the current dose every 2–4 weeks, usually not more than 50% in the first month. Slow down if withdrawal symptoms occur, and allow pauses; tapers often take months. Switching short-acting agents (alprazolam, lorazepam) to a long-acting one such as diazepam can help. Add CBT for insomnia and anxiety, and SSRIs or other treatments for the underlying disorder. Use inpatient or monitored withdrawal for high doses, seizure history, polysubstance use or unstable illness. Flumazenil is not for routine reversal because of seizure risk.",
age: "Adults", specs: ["psych","medicine"],
keywords: ["benzodiazepine dependence","benzodiazepine taper","benzodiazepine withdrawal","diazepam equivalent","Z-drug dependence","alprazolam withdrawal","sedative use disorder","deprescribing benzodiazepines","ASAM benzodiazepine guideline","older adults benzodiazepines","withdrawal seizures","CBT insomnia"],
related: ["benzodiazepine-overdose","anxiety-adult","insomnia-adult","substance-use-adult","opioid-use-disorder","alcohol-withdrawal","polypharmacy-deprescribing","delirium-adult","older-people-health","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Taper when risks outweigh benefits (especially ≥ 65); address psychiatric/SUD first; never stop OUD medication because of benzodiazepines;${r(1,2)} gradual individualised taper, often 5–10% every 2–4 weeks.</p>
<div class="glance">
<div><h4>Risk</h4><p>Falls, overdose.</p></div>
<div><h4>Never</h4><p>Stop abruptly.</p></div>
<div><h4>Rate</h4><p>5–10% / 2–4 wk.</p></div>
<div><h4>Switch</h4><p>Diazepam.</p></div>
<div><h4>Support</h4><p>CBT.</p></div>
<div><h4>OUD</h4><p>Keep MOUD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Benzodiazepines are controlled in Bhutan but long-term diazepam/alprazolam use occurs, sometimes alongside alcohol — taper gradually with diazepam in primary care and involve psychiatry for high doses or polysubstance use ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Many long-term users can stop successfully with slow tapers ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GABA-A receptor down-regulation and adaptation → tolerance, withdrawal hyperexcitability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Taper speed; use of adjuncts.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Withdrawal: anxiety, insomnia, tremor, sweating, perceptual disturbance, seizures, delirium.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Relapse of anxiety disorder, alcohol withdrawal, hyperthyroidism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Prescription history; urine drug screen if polysubstance suspected.</li><li>Screen mood, alcohol, opioids.</li></ul>
` },

{ id: "staging", title: "Taper tool", html: `
<p>Enter dose: the tool calculates diazepam equivalent and taper.</p>
<div class="calc" data-calc="bzdtaper"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Shared decision; explain benefits of stopping.${r(1)}</li><li>Switch to diazepam if short-acting (optional); reduce 5–10% every 2–4 weeks; pause if needed.</li><li>CBT-I/CBT for anxiety; treat depression/anxiety.${r(1)}</li><li>Monitored/inpatient withdrawal for high-risk.</li><li>Naloxone if co-prescribed opioids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diazepam")}; ${dr("lorazepam")}; ${dr("naloxone")}; ${dr("propranolol")} (somatic anxiety); alprazolam, clonazepam, zopiclone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: high priority to taper.${r(1)}</li><li>Pregnancy: do not stop abruptly; specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Alprazolam 4 mg/day for years", "Switch to diazepam, slow taper, psychiatry"],["On methadone + diazepam", "Keep methadone; slow taper"],["Withdrawal seizure history", "Inpatient taper"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Withdrawal seizures, delirium, overdose (with opioids/alcohol), falls.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 2–4 weeks during taper; relapse prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Long-term benzodiazepine user", [F.s("Risks vs benefits; mental health/SUD"), F.a, F.d("High-risk withdrawal?"), F.b([["Yes", F.e("Monitored/inpatient taper")], ["No", F.e("Outpatient taper 5–10% / 2–4 wk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Abrupt stop", "Seizures", "Taper"],["Stopping methadone instead", "Overdose death", "Keep MOUD"],["Fixed fast schedule", "Failure", "Individualise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Danger of abrupt stop?", "Seizures, delirium.")}
${qa("Intern/MO", "Typical taper rate?", "5–10% every 2–4 weeks.")}
${qa("Specialist", "Patient on buprenorphine + benzo?", "Do not stop buprenorphine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Joint clinical practice guideline on benzodiazepine tapering (2025) (PMC12463801) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12463801/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ASAM. Benzodiazepine tapering guideline (via search summary). <a href="https://asam.org/quality-care/clinical-guidelines/benzodiazepine-tapering" target="_blank" rel="noopener">ASAM</a></li>
<li id="ref-3">AAFP. Benzodiazepine tapering: joint guidelines (2026) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2026/0600/practice-guidelines-benzodiazepine-tapering.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, psychiatric/SUD, MOUD, long-acting agents", "<span class='warn'>Search summary</span>", "ASAM 2025"],["Taper rates, equivalents", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bzdtaper"]], "qc")}
` }
]
});
