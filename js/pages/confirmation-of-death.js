/* Confirmation (verification) of death after cardiorespiratory arrest — NEW (batch N-226, 22 Dec 2026). Related: death-certification, brain-death, last-days-of-life, resuscitation-decisions, arrest-adult, breaking-bad-news, grief-bereavement-adult, stillbirth, organ-donation, palliative-sedation. Sources (search summaries): Academy of Medical Royal Colleges. A Code of Practice for the Diagnosis and Confirmation of Death (2008; 2025 update January 2025; AoMRC publication page; ICS resource 10 Jan 2025; FICM 2025 update summary; NACCS copy; lay summary); Patient.info death recognition and certification; Southampton eprint: observe minimum 5 minutes to establish irreversible cardiorespiratory arrest; any spontaneous return restarts a further 5 minutes; after 5 minutes absence of pupillary responses, corneal reflexes, motor response to supra-orbital pressure; 2025 update adds corneal reflex emphasis when soon after arrest; supporting evidence asystole on continuous ECG. Heart sounds/pulse/respiration items, documentation list, reportable deaths, cultural care recalled (not confirmed), marked. Calculator: deathcalc. */
registerPage({
id: "confirmation-of-death",
title: "Confirmation (verification) of death after cardiorespiratory arrest",
subtitle: "Confirmation of death after cardiorespiratory arrest is a clinical skill distinct from death certification (cause of death) and from death by neurological criteria (brain death). Ensure resuscitation is not indicated (a DNACPR decision, or CPR stopped) and that reversible causes such as hypothermia or drug intoxication do not apply. UK Academy of Medical Royal Colleges Code of Practice (2025 update): Observe for a minimum of 5 minutes to establish irreversible cardiorespiratory arrest: absence of a central pulse on palpation and of heart sounds on auscultation, and no respiratory effort or breath sounds; Supporting evidence where available: asystole on continuous ECG, absent pulsatile flow on an arterial line, absent contractile activity on echo; Any spontaneous return of cardiac, respiratory or neurological activity restarts the 5-minute observation; After 5 minutes of continued arrest, confirm absent pupillary responses to light, absent corneal reflexes, and no motor response to supra-orbital pressure; Record the time of death as the time these criteria are fulfilled; Documentation: patient identity (wristband), circumstances and who was present, examination findings, time and date of death, presence of an implanted device (pacemaker or ICD, which must be deactivated or removed before cremation), infection risk, whether the death is reportable to the coroner, police or medical examiner (sudden, unexpected, violent, suspicious, in custody, within 24 hours of admission or surgery), the name of the person informed, and your name, designation and signature. Families: compassionate communication, privacy, respect for religious and cultural rites (in Bhutan, Buddhist practices: leaving the body undisturbed, lama prayers, astrological timing), viewing, and practical information about the death certificate and funeral arrangements. Expected deaths at home may be verified by trained nurses per local policy. Neonates: specific guidance.",
age: "All ages", specs: ["medicine","emerg","pall"],
keywords: ["confirmation of death","verification of death","pronouncing death","diagnosing death","5 minutes observation","cardiorespiratory arrest death","death documentation","AoMRC code of practice 2025","pupillary corneal reflex","time of death","expected death at home","breaking news of death"],
related: ["death-certification","arrest-adult","grief-bereavement-adult","stillbirth"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Observe ≥ 5 minutes: no central pulse, heart or breath sounds (± asystole on ECG); then confirm fixed pupils, absent corneal reflexes, no response to supra-orbital pressure; time of death = when criteria met; document fully (AoMRC 2025).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Observe</h4><p>≥ 5 minutes.</p></div>
<div><h4>Circulation</h4><p>No pulse/sounds.</p></div>
<div><h4>Breathing</h4><p>None.</p></div>
<div><h4>Neuro</h4><p>Pupils, corneal, pain.</p></div>
<div><h4>Record</h4><p>Time, devices.</p></div>
<div><h4>Report?</h4><p>Unexpected/violent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Respect Buddhist practices — many families request that the body is not moved or touched for a period and that lamas perform prayers; record any pacemaker before cremation, and report unnatural deaths to the police as required by Bhutanese law ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Careful confirmation avoids error and supports families ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Irreversible loss of circulation leads to loss of brainstem function within minutes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation period (2–10 min internationally).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Absent pulse, breathing, heart sounds, brainstem reflexes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypothermia, drug intoxication, profound shock, locked-in states.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG strip if available.</li><li>Core temperature if hypothermia possible.</li></ul>
` },

{ id: "staging", title: "Death confirmation tool", html: `
<p>Tick findings: the tool checks criteria and documentation.</p>
<div class="calc" data-calc="deathcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm per code.${r(1)}</li><li>Document and report.</li><li>Support family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hypothermia: "not dead until warm and dead".</li><li>Neonates: specific criteria.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gasp at minute 3", "Restart 5-minute observation"],["Cold patient found outdoors", "Core temp — rewarm before confirming"],["Unexpected death after fall", "Report to police/coroner"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Errors in confirmation; distress from poor communication.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Death certificate; bereavement support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient apparently dead", [F.s("Resuscitation not indicated?"), F.a, F.d("No circulation/breathing for 5 min?"), F.b([["Yes", F.e("Neuro checks, time, document")], ["No", F.e("Continue observation/treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Brief check only", "Error", "Full 5 minutes"],["Missing pacemaker", "Cremation hazard", "Palpate, record"],["Not identifying reportable death", "Legal issues", "Check criteria"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Minimum observation?", "5 minutes.")}
${qa("Intern/MO", "Neurological checks?", "Pupils, corneal reflexes, supra-orbital pressure.")}
${qa("Specialist", "Return of activity?", "Restart 5-minute observation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AoMRC. Code of Practice for the diagnosis and confirmation of death (2025 update) (via search summary). <a href="https://aomrc.org.uk/publication/a-code-of-practice-for-the-diagnosis-and-confirmation-of-death" target="_blank" rel="noopener">AoMRC</a></li>
<li id="ref-2">FICM. AoMRC Code 2025 update summary (via search summary). <a href="https://ficm.ac.uk/sites/ficm/files/documents/2024-11/AoMRC%20Code%202025%20Update%20Summary.pdf" target="_blank" rel="noopener">FICM</a></li>
<li id="ref-3">Patient.info. Death recognition and certification (via search summary). <a href="https://patient.info/doctor/death-recognition-and-certification" target="_blank" rel="noopener">Patient.info</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["5-min observation, restart rule, neuro checks, ECG support", "<span class='warn'>Search summary</span>", "AoMRC 2025"],["Circulation/respiration items, documentation, cultural care", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "deathcalc"]], "qc")}
` }
]
});
