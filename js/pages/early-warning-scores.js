/* Early warning scores and the deteriorating patient (NEWS2) — NEW (batch N-220, 22 Dec 2026). Related: sepsis-adult, shock-adult, clinical-handover, resuscitation-decisions, oxygen-therapy, copd-adult, delirium-adult, arrest-adult, fever-pregnancy, sepsis-child. Sources (search summaries): Royal College of Physicians NEWS2 final report, executive summary, chart 2 thresholds and triggers, additional guidance (2017/2020/2022); NWAS NEWS2 page; NHS Scotland NEWS2 guideline; RCN crib card; PMC9761428; Oxford OxSTaR document: aggregate 0–4 low (ward-based response); single parameter 3 low-medium (urgent ward-based response); 5–6 medium — key threshold for urgent response; ≥ 7 high — urgent or emergency response; monitoring at least hourly for 5–6 or red 3; Scale 2 for target 88–92% (hypercapnic respiratory failure) only under direction of qualified clinician, recorded on chart; single red score unusual, prompts clinician review. Parameters list, new confusion scoring, PEWS/MEOWS, failure to rescue recalled, marked. Calculator: news2calc. */
registerPage({
id: "early-warning-scores",
title: "Early warning scores and the deteriorating patient (NEWS2)",
subtitle: "Early warning scores aggregate routine observations to detect clinical deterioration early and trigger a graded response. NEWS2 (Royal College of Physicians, 2017) scores respiratory rate, SpO₂ (Scale 1, or Scale 2 for a target of 88–92% in hypercapnic respiratory failure, chosen by a clinician and documented), supplemental oxygen, systolic BP, pulse, consciousness (ACVPU, with new confusion scoring 3) and temperature. Triggers: Aggregate 0–4: low risk, ward-based response, observations at least 4–12-hourly; A single parameter scoring 3: urgent ward-based review; Aggregate 5–6: urgent response, a key threshold (also a sepsis trigger), with at least hourly observations; Aggregate ≥ 7: emergency response from a critical care outreach or rapid response team, with continuous monitoring; Paediatric scores (PEWS) and maternal scores (MEOWS/MEWS) are used in children and pregnancy. Never use adult NEWS2 in these groups. Scores support, but do not replace, clinical judgement: escalate if worried, even with a low score. Use ABCDE assessment, structured communication (SBAR), and senior or critical care escalation. Decide on treatment escalation limits and DNACPR where appropriate. Failure to rescue usually comes from incomplete observations, failure to escalate, and delayed response.",
age: "Adults (paediatric and maternal variants)", specs: ["medicine","emerg","surg"],
keywords: ["early warning score","NEWS2","national early warning score","deteriorating patient","track and trigger","rapid response team","PEWS","MEOWS","ACVPU","escalation of care","failure to rescue","SpO2 scale 2"],
related: ["sepsis-adult","shock-adult","clinical-handover","oxygen-therapy","copd-adult","delirium-adult","arrest-adult","fever-pregnancy","sepsis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NEWS2: 0–4 ward response; single 3 urgent review; 5–6 urgent response (key threshold); ≥ 7 emergency response; Scale 2 SpO₂ only for clinician-documented hypercapnic failure.${r(1,2)}</p>
<div class="glance">
<div><h4>0–4</h4><p>Ward.</p></div>
<div><h4>Single 3</h4><p>Urgent review.</p></div>
<div><h4>5–6</h4><p>Urgent response.</p></div>
<div><h4>≥ 7</h4><p>Emergency.</p></div>
<div><h4>Scale 2</h4><p>88–92% target.</p></div>
<div><h4>Worry</h4><p>Escalate anyway.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Early warning charts with clear escalation pathways help nurses and interns call seniors at night in district hospitals; adapt the response tiers to the staff available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most in-hospital arrests are preceded by hours of abnormal observations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Physiological derangement precedes collapse.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Local adaptations of triggers.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tachypnoea is the most sensitive early sign.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, haemorrhage, PE, heart failure, opioid toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Complete observation set.</li><li>Targeted tests after ABCDE.</li></ul>
` },

{ id: "staging", title: "NEWS2 tool", html: `
<p>Enter observations: the tool calculates NEWS2.</p>
<div class="calc" data-calc="news2calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ABCDE, escalate per score.${r(2)}</li><li>SBAR communication.</li><li>Ceiling-of-care decisions.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("noradrenaline")}; ${dr("ceftriaxone")}; ${dr("naloxone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: MEOWS.</li><li>Children: PEWS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["NEWS 3, nurse worried", "Review — clinical concern overrides"],["COPD, SpO₂ 89% on Scale 1", "Clinician decides Scale 2"],["NEWS 8 at 2 am", "Emergency team now"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Alarm fatigue, missed observations.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat observations per frequency.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Observations taken", [F.s("Calculate NEWS2"), F.a, F.d("Score ≥ 5 or single 3?"), F.b([["Yes", F.e("Urgent / emergency review")], ["No", F.e("Routine monitoring")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing respiratory rate", "Underscored", "Count 60 s"],["Using Scale 2 without decision", "Missed hypoxia", "Clinician documents"],["Using NEWS2 in pregnancy", "Misleading", "MEOWS"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key urgent threshold?", "Aggregate 5.")}
${qa("Intern/MO", "Emergency response threshold?", "≥ 7.")}
${qa("Specialist", "New confusion scores?", "3.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal College of Physicians. NEWS2 report (via search summary). <a href="https://www.rcp.ac.uk/media/a4ibkkbf/news2-final-report_0_0.pdf" target="_blank" rel="noopener">RCP</a></li>
<li id="ref-2">RCP. NEWS2 thresholds and triggers chart (via search summary). <a href="https://www.rcp.ac.uk/media/2acdezkd/news2-chart-2_news-thresholds-and-triggers_0.pdf" target="_blank" rel="noopener">RCP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, monitoring, Scale 2", "<span class='warn'>Search summary</span>", "RCP"],["Parameter bands in calculator", "<span class='warn'>Recalled</span>", "Marked — check official chart"],["Calculator", "<span class='pass'>Tested</span>", "news2calc"]], "qc")}
` }
]
});
