/* Patient safety incidents: reporting, learning and open disclosure — NEW (batch N-229, 22 Dec 2026). Related: medication-safety, surgical-safety-checklist, clinical-handover, informed-consent, early-warning-scores, isolation-precautions, breaking-bad-news, evidence-based-medicine, health-worker-burnout, general-anaesthesia. Sources (search summaries): WHO. Patient safety incident reporting and learning systems: technical report and guidance (2020; ISBN 9789240010338; WHO publications and team pages; Spanish ministry PDF copy): aims to help understanding of purpose, strengths and limitations; learning and sustained risk reduction still work in progress; lineage — 2005 draft guidelines, 2009 ICPS conceptual framework, 2016 Minimal Information Model; contents include Swiss cheese model, developing/operating systems, openness and independence of analysis, engaging patients and families; WHO webinars 2021 and July 2025; AHRQ PSNet. Adverse event rates, never events, just culture, RCA/London protocol, disclosure, duty of candour, GPSAP 2021–2030 recalled (not confirmed), marked. Calculator: psicalc. */
registerPage({
id: "patient-safety-incidents",
title: "Patient safety incidents: reporting, learning and open disclosure",
subtitle: "Unsafe care is a leading cause of harm worldwide. WHO estimates about 1 in 10 hospitalised patients experience an adverse event, and about half are preventable. Definitions: Patient safety incident: an event that could have or did harm a patient. Includes near misses (no reach), no-harm incidents and adverse events (harm); Never events: serious, wholly preventable incidents (wrong-site surgery, retained foreign object, wrong-route chemotherapy, IV potassium chloride errors); WHO incident reporting and learning systems (2020 technical report): reporting should be voluntary, confidential, non-punitive, independent, timely and analysed by experts, with feedback that leads to system change. Most errors arise from system weaknesses (the Swiss cheese model), not individual failure. Just culture: distinguish human error (console), at-risk behaviour (coach) and reckless behaviour (sanction). After an incident: Make the patient safe and treat harm; Preserve evidence (equipment, records); Report through the local system; Support staff (the \"second victim\"); Analyse using root cause analysis or a systems approach (London protocol), asking what happened and why, not who; Implement strong actions (forcing functions, standardisation) rather than weak ones (retraining, warnings), and share learning; Open disclosure and duty of candour: Tell the patient or family promptly (ideally within 24 hours of recognition) what happened; Apologise (\"sorry\" is not an admission of liability); Explain the next steps and investigation, and follow up with the findings; Document the conversation; The WHO Global Patient Safety Action Plan 2021–2030 aims to eliminate avoidable harm and promotes patient engagement and safety culture.",
age: "All", specs: ["ph","medicine"],
keywords: ["patient safety incident","adverse event","near miss","incident reporting","WHO incident reporting learning systems","never events","root cause analysis","just culture","open disclosure","duty of candour","second victim","Swiss cheese model"],
related: ["medication-safety","surgical-safety-checklist","clinical-handover","informed-consent","early-warning-scores","evidence-based-medicine","health-worker-burnout","general-anaesthesia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Report every incident and near miss in a non-punitive system; analyse systems not individuals; fix with strong actions; tell the patient honestly and apologise (open disclosure); support staff.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>~1 in 10 admissions.</p></div>
<div><h4>Report</h4><p>Near misses too.</p></div>
<div><h4>Culture</h4><p>Just, non-punitive.</p></div>
<div><h4>Analyse</h4><p>Why, not who.</p></div>
<div><h4>Disclose</h4><p>Promptly, apologise.</p></div>
<div><h4>Staff</h4><p>Second victim.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Use the Ministry of Health / hospital quality assurance incident reporting system and medicines safety (pharmacovigilance) reporting; foster a culture where staff at all levels can report without fear ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Learning from incidents prevents recurrence ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Latent conditions + active failures align (Swiss cheese).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mandatory vs voluntary reporting; legal protection for apology.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Complication of disease vs incident; known side effect vs error.</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Timeline, interviews, document review, contributory factor analysis.</p>
` },

{ id: "staging", title: "Incident tool", html: `
<p>Select severity and features: the tool lists required actions.</p>
<div class="calc" data-calc="psicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immediate safety and reporting.${r(1)}</li><li>Systems analysis.${r(2)}</li><li>Disclosure and learning.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable — see medication safety.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: involve parents.</li><li>Lack of capacity: disclose to representative.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wrong drug given, no harm", "Report, disclose, review process"],["Senior discourages reporting", "Report anyway; escalate"],["Family angry after death", "Open meeting, apology, investigation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Loss of trust, litigation (reduced by openness), staff burnout.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Share findings with patient; track actions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incident recognised", [F.s("Make safe, treat"), F.a, F.s("Report"), F.a, F.d("Harm occurred?"), F.b([["Yes", F.e("Disclose, investigate (RCA)")], ["No", F.e("Near miss — learn")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming individuals", "Underreporting", "Just culture"],["Retraining as only action", "Weak fix", "System redesign"],["Hiding errors", "Loss of trust", "Disclose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Near miss?", "Incident that did not reach the patient.")}
${qa("Intern/MO", "Does apology admit liability?", "No.")}
${qa("Specialist", "Strong vs weak actions?", "Forcing functions/standardisation vs training/warnings.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Patient safety incident reporting and learning systems (2020) (via search summary). <a href="https://www.who.int/publications/i/item/9789240010338" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Incident reporting and learning systems page (via search summary). <a href="https://www.who.int/teams/integrated-health-services/patient-safety/research/incident-reporting-and-learning-systems" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">AHRQ PSNet. WHO draft guidelines adverse event reporting (via search summary). <a href="https://psnet.ahrq.gov/issue/who-draft-guidelines-adverse-event-reporting-and-learning-systems" target="_blank" rel="noopener">PSNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO 2020 report scope, lineage, contents", "<span class='warn'>Search summary</span>", "WHO"],["Rates, never events, just culture, RCA, disclosure", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "psicalc"]], "qc")}
` }
]
});
