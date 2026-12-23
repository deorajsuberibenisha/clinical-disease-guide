/* EEG: indications and interpretation for clinicians — NEW (batch N-247, 22 Dec 2026). Related: epilepsy-adult, first-seizure-adult, epilepsy-child, childhood-absence-epilepsy, juvenile-myoclonic-epilepsy, infspasm-child, viral-encephalitis, hepatic-encephalopathy, syncope-adult, autoimmune-encephalitis. Sources: no search run for this topic this batch — content recalled from NICE NG217 epilepsies (2022: EEG to support not exclude diagnosis; not for probable syncope), ILAE 2017 classification and EEG practice guidance, ACNS terminology (periodic discharges, triphasic waves), standard neurophysiology texts (interictal yield 30–50%, ~1% healthy discharges), marked. Calculator: eegcalc. */
registerPage({
id: "eeg-interpretation",
title: "EEG: indications and interpretation for clinicians",
subtitle: "EEG records cortical electrical activity. Uses: Support an epilepsy diagnosis and classify the syndrome (focal vs generalised). It is not used to rule epilepsy in or out alone; Non-convulsive status epilepticus (unexplained reduced consciousness); Encephalopathy and encephalitis; Prognosis after cardiac arrest; Brain death (adjunct in some countries); Key facts: A routine interictal EEG shows epileptiform discharges in only 30–50% of people with epilepsy (yield rises with sleep deprivation, repeat recordings and recording within 24–48 hours of a seizure); About 1% of healthy people have epileptiform discharges: do not diagnose epilepsy on EEG alone; Do not request EEG for syncope or after a single typical provoked event (NICE). Benign variants are often over-read; Patterns: Generalised 3 Hz spike-wave: absence epilepsy; Generalised polyspike-wave: juvenile myoclonic epilepsy; Focal sharp waves (temporal): focal epilepsy; Centrotemporal spikes: self-limited childhood epilepsy; Hypsarrhythmia: infantile spasms; Periodic lateralised discharges: acute structural lesion, HSV encephalitis; Triphasic waves: metabolic (hepatic, uraemic) encephalopathy; Diffuse slowing: encephalopathy, sedation; Burst suppression or isoelectric: severe injury or anaesthesia; Ictal patterns in non-convulsive status; Video-EEG telemetry distinguishes epileptic seizures from functional (dissociative) seizures (no EEG change during an event with apparent loss of awareness) and is used for presurgical evaluation. A normal EEG does not exclude epilepsy: diagnosis is clinical (eyewitness history, video).",
age: "All ages", specs: ["neuro","paeds"],
keywords: ["EEG interpretation","electroencephalogram","interictal epileptiform discharges","EEG sensitivity epilepsy","normal EEG does not exclude epilepsy","3 Hz spike wave absence","hypsarrhythmia","periodic lateralised discharges HSV","triphasic waves hepatic encephalopathy","non-convulsive status epilepticus EEG","video EEG telemetry functional seizures","sleep deprived EEG"],
related: ["epilepsy-adult","first-seizure-adult","epilepsy-child","childhood-absence-epilepsy","juvenile-myoclonic-epilepsy","infspasm-child","viral-encephalitis","hepatic-encephalopathy","syncope-adult","autoimmune-encephalitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">EEG supports but never alone makes or excludes an epilepsy diagnosis (interictal yield 30–50%; ~1% of healthy people have discharges); best within 24–48 h of a seizure or sleep-deprived; urgent EEG for unexplained reduced consciousness (non-convulsive status); patterns help classify syndromes and encephalopathy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Normal EEG</h4><p>Doesn't exclude.</p></div>
<div><h4>Abnormal alone</h4><p>Doesn't diagnose.</p></div>
<div><h4>3 Hz</h4><p>Absence.</p></div>
<div><h4>Coma</h4><p>Exclude NCSE.</p></div>
<div><h4>Triphasic</h4><p>Metabolic.</p></div>
<div><h4>Video-EEG</h4><p>Functional seizures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>EEG is available at JDWNRH — prioritise children with suspected epilepsy syndromes and patients with unexplained reduced consciousness; many diagnoses can be made clinically with an eyewitness smartphone video ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A test that is often over-requested and over-read ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Summated postsynaptic potentials of cortical neurons.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine EEG after a first seizure.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Event description, triggers, age.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Syncope, functional seizures, migraine, TIA, sleep disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Routine, sleep-deprived, ambulatory, video-EEG.</li><li>MRI brain.</li></ul>
` },

{ id: "staging", title: "EEG tool", html: `
<p>Tick features: the tool advises on indication and interpretation.</p>
<div class="calc" data-calc="eegcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Clinical diagnosis guides treatment.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("lamotrigine")}; ${dr("lorazepam")} (NCSE).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: syndrome classification.</li><li>ICU: continuous EEG.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Syncope history, EEG 'non-specific sharp'", "Do not diagnose epilepsy"],["ICU, GCS 7, no cause", "Urgent EEG — NCSE"],["Events with closed eyes, normal video-EEG", "Functional seizures"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misdiagnosis from over-reading.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per diagnosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Request EEG?", [F.s("Clinical suspicion of epilepsy?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("EEG to support/classify")], ["No", F.e("No EEG (e.g. syncope)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["EEG for syncope", "False positive", "Clinical diagnosis"],["Excluding epilepsy on normal EEG", "Missed epilepsy", "History, video"],["Missing NCSE", "Brain injury", "EEG in unexplained coma"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal EEG excludes epilepsy?", "No.")}
${qa("Intern/MO", "3 Hz spike-wave?", "Absence epilepsy.")}
${qa("Specialist", "Triphasic waves?", "Metabolic encephalopathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG217. Epilepsies in children, young people and adults (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng217" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">ILAE classification of seizures and epilepsies 2017 (recalled). <a href="https://www.ilae.org/guidelines/definition-and-classification" target="_blank" rel="noopener">ILAE</a></li>
<li id="ref-3">ACNS standardised critical care EEG terminology 2021 (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/33475321/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, patterns, yield", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "eegcalc"]], "qc")}
` }
]
});
