/* Sudden unexpected death in epilepsy (SUDEP) — NEW (batch N-382, 22 Dec 2026). Related: epilepsy-adult, epilepsy-child, first-seizure-adult, juvenile-myoclonic-epilepsy, developmental-epileptic-encephalopathies, antiseizure-drug-toxicity, epilepsy-pregnancy, statusep-child, grief-bereavement-adult, sleep-problems-child. Sources (search summaries): AAN/AES practice guideline summary — SUDEP incidence rates and risk factors (Harden et al., Neurology 2017;88:1674 — 1/1,000 adults, 1/4,500 children, GTCS frequency, counselling, nocturnal supervision Level C); AES position statement on SUDEP counselling (≥ 3 GTCS/year); AAN 2023 focused-update protocol; SCHN epilepsy clinician handbook. Mechanisms, additional risk factors, prevention measures, timing of discussion, bereavement recalled, marked. Calculator: sudepcalc. */
registerPage({
id: "sudep",
title: "Sudden unexpected death in epilepsy (SUDEP)",
subtitle: "AAN/AES 2017 practice guideline (via search summary): SUDEP affects about 1 in 1,000 adults with epilepsy per year (low confidence) and about 1 in 4,500 children; generalised tonic–clonic seizures (GTCS) are the major risk factor, risk rising with GTCS frequency (high confidence); AES — high frequency means ≥ 3 GTCS per year; clinicians should inform patients and families that seizure control reduces risk; nocturnal supervision may be advised for selected patients with frequent nocturnal GTCS (Level C; observational OR about 0.4), recognising it may be burdensome; AAN 2023 review — risk factors still sound, focused update planned. Recalled: usually unwitnessed, in bed, prone; post-ictal respiratory and cardiac dysfunction; other risks — not taking medicines, drug-resistant epilepsy, living alone, sleep-related seizures, early-onset epilepsy, alcohol, intellectual disability, Dravet syndrome; prevention — optimise antiseizure medicines, adherence support, avoid triggers, refer for epilepsy surgery/VNS assessment if drug-resistant, seizure alarms/devices, first aid (recovery position after seizure); discuss SUDEP soon after diagnosis; bereavement support;",
age: "Children and adults with epilepsy", specs: ["neuro","paeds"],
keywords: ["SUDEP","sudden unexpected death in epilepsy","epilepsy mortality","death in sleep epilepsy","nocturnal seizures risk","seizure alarm","GTCS frequency risk","epilepsy safety counselling","night supervision epilepsy","epilepsy risk discussion"],
related: ["epilepsy-adult","epilepsy-child","first-seizure-adult","juvenile-myoclonic-epilepsy","developmental-epileptic-encephalopathies","antiseizure-drug-toxicity","epilepsy-pregnancy","statusep-child","grief-bereavement-adult","sleep-problems-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">People with epilepsy have a small risk of dying suddenly, usually in their sleep after an unwitnessed convulsive seizure — about 1 in 1,000 adults each year; the biggest risk is frequent generalised tonic–clonic seizures (3 or more a year), especially at night, so discuss SUDEP openly soon after diagnosis, aim for full seizure control (take medicines every day, review drugs, refer drug-resistant epilepsy for surgery), and consider night-time supervision or alarms for those with frequent nocturnal seizures.${r(1,2)}</p>
<div class="glance">
<div><h4>Risk</h4><p>~1/1,000/yr adults.</p></div>
<div><h4>Main factor</h4><p>GTCS frequency.</p></div>
<div><h4>High</h4><p>≥ 3 GTCS/yr.</p></div>
<div><h4>Reduce</h4><p>Seizure control.</p></div>
<div><h4>Night</h4><p>Supervision/alarms.</p></div>
<div><h4>Talk</h4><p>Early, openly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, interrupted antiseizure drug supply and stopping medicines are common risks; counsel families about daily adherence, avoid running out of medicines, teach seizure first aid and the recovery position, and encourage people with nocturnal seizures not to sleep alone ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading cause of epilepsy-related death in young adults (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Post-ictal central apnoea, generalised EEG suppression, cardiac arrhythmia and airway obstruction (prone position) after a GTCS.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Who should receive nocturnal supervision; updated incidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Found dead in bed, often prone, with signs of a seizure.</li><li>No other cause at post-mortem.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Status epilepticus death, drowning, trauma, cardiac channelopathy, suicide.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Risk review: GTCS frequency, nocturnal seizures, adherence, drug levels.</li><li>Consider ECG (channelopathy) in unexplained cases.</li></ul>
` },

{ id: "staging", title: "SUDEP risk tool", html: `
<p>Enter seizure history: the tool estimates risk level and actions.</p>
<div class="calc" data-calc="sudepcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel all patients/families; document discussion.${r(1,2)}</li><li>Optimise antiseizure drugs; adherence support.</li><li>Drug-resistant (2 adequate drugs failed): epilepsy centre for surgery/VNS.</li><li>Nocturnal supervision, alarms, not sleeping alone for frequent nocturnal GTCS.</li><li>Bereavement support for families.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}, ${dr("lamotrigine")}, ${dr("valproate")} per epilepsy type; rescue ${dr("midazolam")} for prolonged seizures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dravet/DEE: highest risk.</li><li>Pregnancy: avoid stopping drugs; risk rises with poor control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young adult, monthly nocturnal GTCS, lives alone", "High risk — drug review, alarm, epilepsy centre"],["Parents ask if child could die", "Honest, balanced counselling"],["Stopped drugs due to side effects", "Switch drug; explain risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death; family grief.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review seizure frequency and SUDEP risk at each visit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Person with epilepsy", [F.s("GTCS frequency"), F.a, F.d("≥ 3/yr or nocturnal?"), F.b([["Yes", F.e("Optimise drugs, refer, supervision")], ["No", F.e("Counsel, maintain control")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Never mentioning SUDEP", "Missed motivation", "Discuss early"],["Accepting ongoing GTCS", "Higher risk", "Refer drug-resistant"],["Ignoring adherence", "Breakthrough seizures", "Support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Frequent generalised tonic–clonic seizures.")}
${qa("Intern/MO", "Adult annual incidence?", "About 1 in 1,000.")}
${qa("Specialist", "Measure for frequent nocturnal GTCS?", "Nocturnal supervision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAN/AES SUDEP guideline 2017 (via search summary). <a href="https://www.aan.com/Guidelines/home/GetGuidelineContent/852" target="_blank" rel="noopener">AAN</a></li>
<li id="ref-2">AES position statement on SUDEP counseling (via search summary). <a href="https://aesnet.org/about/position-statements/position-statement-on-sudep-counseling" target="_blank" rel="noopener">AES</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, GTCS risk, supervision", "<span class='warn'>Search summary</span>", "AAN/AES"],["Mechanisms, other risks, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sudepcalc"]], "qc")}
` }
]
});
