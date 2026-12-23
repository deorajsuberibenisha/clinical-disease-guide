/* Hospital discharge planning — NEW (batch N-237, 22 Dec 2026). Related: clinical-handover, polypharmacy-deprescribing, older-people-health, frailty, advance-care-planning, informed-consent, medication-safety, safe-transfer, falls-older-adults, hf-adult. Sources (search summaries): NICE NG27 Transition between inpatient hospital settings and community or care home settings for adults with social care needs (2015; recommendations, full guideline, resources): start assessment and discharge planning on admission for complex needs; use existing community care plan; single practitioner coordinating discharge with named replacement; share updates incl. medicines with hospital and community MDTs; agree discharge planning protocols; NICE QS136 quality statement 4 (copy of agreed discharge plan before leaving). Discharge summary contents, medicines reconciliation detail, readiness criteria, readmission risk measures, self-discharge, 7–14-day follow-up recalled, marked. Calculator: dccalc. */
registerPage({
id: "hospital-discharge-planning",
title: "Hospital discharge planning",
subtitle: "Unsafe discharge causes readmission, medication errors and harm. Plan from admission (NICE NG27 for people with social care needs). Core elements: Start planning on admission, with an expected date of discharge; A single named discharge coordinator, with cover for absence; Use the existing community care plan; A multidisciplinary assessment: medical stability, function (physiotherapy and OT), cognition, nutrition, home environment, carers, equipment, social care, and transport; Medicines reconciliation: compare pre-admission, inpatient and discharge medicines. Document every change with its reason, plus durations (antibiotics, steroids), anticoagulant and insulin plans, and stopped medicines. Counsel the patient or carer, check inhaler and insulin technique, and supply enough medicine. Discharge summary, sent to primary care on the day of discharge, including: Diagnosis and key findings; Procedures; Medication changes; Pending results and who is responsible; Follow-up appointments; Clear actions for the GP; Red-flag advice; Code status / advance care plan; Give the patient a copy of their discharge plan (QS136). Use teach-back for key information. Readiness criteria: clinically stable for 24 hours (vital signs, oral intake, mobility at baseline or supported), cognition assessed, social support in place, and the patient or carer understands the plan. High readmission risk (older age, multimorbidity, polypharmacy, heart failure, COPD, frailty, previous admissions, living alone, cognitive impairment): early follow-up (within 7–14 days), phone call within 48–72 hours, community nursing, pharmacy review. Self-discharge (against medical advice): assess capacity, explain risks, offer alternatives and medicines, document, and leave the door open.",
age: "Adults", specs: ["medicine","surg","rehab"],
keywords: ["hospital discharge planning","discharge summary","medicines reconciliation","expected date of discharge","discharge coordinator","NICE NG27","readmission risk","teach-back","follow-up after discharge","discharge against medical advice","transition of care","discharge checklist"],
related: ["clinical-handover","polypharmacy-deprescribing","older-people-health","frailty","informed-consent","medication-safety","safe-transfer","falls-older-adults","hf-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Plan discharge from admission with an expected date and one coordinator; reconcile medicines and explain every change; send a same-day summary with pending results and actions; give the patient a copy and use teach-back; early follow-up for high-risk patients.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Start</h4><p>On admission.</p></div>
<div><h4>Coordinator</h4><p>One named.</p></div>
<div><h4>Medicines</h4><p>Reconcile.</p></div>
<div><h4>Summary</h4><p>Same day.</p></div>
<div><h4>Patient</h4><p>Copy + teach-back.</p></div>
<div><h4>High risk</h4><p>Follow-up 7–14 d.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many patients travel long distances to referral hospitals in Bhutan; send a written discharge summary with the patient for their BHU/district hospital, supply sufficient medicines, and coordinate follow-up through the health assistant ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe transitions reduce readmissions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Information loss at transitions causes errors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Follow-up timing.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Functional and cognitive assessment before discharge.</li></ul>
` },

{ id: "staging", title: "Discharge readiness tool", html: `
<p>Tick items: the tool checks readiness and risk.</p>
<div class="calc" data-calc="dccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT discharge plan.${r(1,2)}</li><li>Medicines reconciliation and summary.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Reconcile all; supply adequate quantities.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/frail: social care, falls risk.</li><li>Cognitive impairment: involve carers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient wants to leave against advice", "Capacity, risks, medicines, document"],["Pending biopsy result", "Name responsible clinician in summary"],["Lives alone, new walking frame", "OT home visit, community support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Readmission, medication errors, falls.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Phone call 48–72 h; clinic 7–14 days for high risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Admission", [F.s("EDD + coordinator"), F.a, F.d("Ready (stable, safe, understood)?"), F.b([["Yes", F.e("Reconcile, summary, follow-up")], ["No", F.e("Address barriers")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No reason for medication change", "GP confusion, errors", "Document"],["Pending results unassigned", "Missed diagnoses", "Name owner"],["Late summary", "No continuity", "Same day"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When to start planning?", "On admission.")}
${qa("Intern/MO", "Key discharge summary items?", "Diagnosis, med changes, pending results, follow-up, actions.")}
${qa("Specialist", "NICE NG27 coordinator?", "Single named practitioner.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG27. Transition between inpatient hospital and community settings (via search summary). <a href="https://www.nice.org.uk/guidance/ng27/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE QS136. Discharge plans (via search summary). <a href="https://www.nice.org.uk/guidance/qs136/chapter/Quality-statement-4-Discharge-plans" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG27 full guideline (via search summary). <a href="https://nice.org.uk/guidance/ng27/evidence/full-guideline-pdf-2185185565" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Early planning, coordinator, plan copy", "<span class='warn'>Search summary</span>", "NICE"],["Summary contents, readiness, readmission", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dccalc"]], "qc")}
` }
]
});
