/* Clinical handover (ISBAR, SBAR and I-PASS) — NEW (batch N-220, 22 Dec 2026). Related: early-warning-scores, medication-safety, resuscitation-decisions, breaking-bad-news, informed-consent, death-certification, sepsis-adult, perioperative-care, polypharmacy-deprescribing, occupational-health. Sources (search summaries): AHRQ Making Healthcare Safer IV (2025, NBK613742) — moderate-certainty evidence I-PASS improves patient safety outcomes, low-certainty for SBAR; hospitals should consider either; ten I-PASS studies (~nine implementations, two RCTs); no multisite evidence for other tools; ISBAR systematic review/meta-analysis 2025 (Frontiers Health Services 1380948; 29 studies, mostly cross-sectional, improved care quality, no RCTs); PMC12232517; PMC12367679; JICS 1751143716660982; BMC Med Educ s12909-020-02285-0; PMC5606352; White Rose "Teaching clinical handover with ISBAR" — handover often poorly performed, critical detail omitted, irrelevant included. Format components, good-practice elements, settings recalled, marked. Calculator: isbarcalc. */
registerPage({
id: "clinical-handover",
title: "Clinical handover (ISBAR, SBAR and I-PASS)",
subtitle: "Handover is the transfer of responsibility for patient care between clinicians, at shift change, transfer between wards or hospitals, referral and discharge. Communication failures at handover are a major contributor to adverse events. Unstructured handover often omits critical information and includes irrelevant detail. Structured tools improve safety. I-PASS has moderate-certainty evidence of fewer medical errors and adverse events (multisite studies including RCTs). SBAR and ISBAR have low-certainty evidence but are widely adopted, and AHRQ (2025) advises hospitals to use a structured protocol. Formats: ISBAR: Identify (yourself and the patient), Situation, Background, Assessment, Recommendation or Request (with read-back); I-PASS: Illness severity, Patient summary, Action list, Situation awareness and contingency planning (\"if-then\"), Synthesis by the receiver; Good handover: protected time and place (face to face, at the bedside where possible, minimal interruptions); written plus verbal; prioritise sick and unstable patients; include the code or ceiling-of-care status, pending results, outstanding tasks, and patients to watch; closed-loop communication (read-back, questions). Use electronic or standard templates. Senior presence at the main handovers. Include nursing and allied staff. Specific settings: phone referral (ISBAR, with a clear request); inter-hospital transfer (written summary, imaging, drugs and timings, escalation plan); discharge (summary to primary care with medication changes and follow-up).",
age: "All settings", specs: ["medicine","surg","emerg"],
keywords: ["clinical handover","handoff","ISBAR","SBAR","I-PASS","structured handover","shift handover","communication patient safety","referral communication","closed-loop communication","read-back","transfer of care"],
related: ["early-warning-scores","medication-safety","informed-consent","death-certification","sepsis-adult","perioperative-care","polypharmacy-deprescribing","occupational-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use a structured handover: I-PASS (moderate-certainty evidence of fewer errors) or ISBAR/SBAR (low certainty, widely used); face to face, prioritise unstable patients, if-then plans, read-back.${r(1,2,3)}</p>
<div class="glance">
<div><h4>I</h4><p>Identify.</p></div>
<div><h4>S</h4><p>Situation.</p></div>
<div><h4>B</h4><p>Background.</p></div>
<div><h4>A</h4><p>Assessment.</p></div>
<div><h4>R</h4><p>Recommendation.</p></div>
<div><h4>Close</h4><p>Read-back.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Phone referrals from district hospitals to regional referral hospitals and JDWNRH work best in ISBAR format with a clear request; send a written transfer summary with the patient ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Handover failures underlie many adverse events ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Information loss at transitions; cognitive load; interruptions.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Strength of evidence by tool.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — communication process.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Handover audits.</li><li>Incident review.</li></ul>
` },

{ id: "staging", title: "ISBAR tool", html: `
<p>Tick the elements you covered: the tool checks completeness.</p>
<div class="calc" data-calc="isbarcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Adopt a structured tool.${r(1)}</li><li>Protected time, bedside.</li><li>Train and audit.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Hand over time-critical drugs (insulin, antibiotics, anticoagulants, Parkinson's medicines).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Juniors at night: escalation clarity.</li><li>Language barriers: written backup.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Phone referral rejected", "Clear ISBAR with request; escalate senior-to-senior"],["Patient deteriorates after handover", "If-then plan helps"],["Rushed handover", "Prioritise sickest first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed results, delayed treatment, duplicated tests.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audit handover quality.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Handover", [F.s("Sickest patients first"), F.a, F.s("ISBAR / I-PASS per patient"), F.a, F.e("Receiver read-back, questions")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No clear request", "Inaction", "Recommendation step"],["No contingency plan", "Night confusion", "If-then"],["No read-back", "Misunderstanding", "Closed loop"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does SBAR stand for?", "Situation, Background, Assessment, Recommendation.")}
${qa("Intern/MO", "I-PASS final step?", "Synthesis by receiver.")}
${qa("Specialist", "Tool with strongest evidence?", "I-PASS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AHRQ. Making Healthcare Safer IV: structured handoffs (2025) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK613742/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">ISBAR handover systematic review (Front Health Serv 2025) (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/frhs.2025.1380948/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-3">Teaching clinical handover with ISBAR (via search summary). <a href="https://eprints.whiterose.ac.uk/200807/1/Teaching%20clinical%20handover%20with%20ISBAR.pdf" target="_blank" rel="noopener">White Rose</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["I-PASS vs SBAR evidence, ISBAR review", "<span class='warn'>Search summary</span>", "AHRQ/review"],["Format components, good practice", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "isbarcalc"]], "qc")}
` }
]
});
