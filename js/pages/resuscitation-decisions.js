/* Resuscitation (CPR/DNACPR) decisions — NEW (batch N-135, 16 Dec 2026). Related: arrest-adult, palliative-care, last-days-of-life, brain-death, older-people-health, death-certification. Sources (search summaries): BMA, Resuscitation Council UK and RCN joint guidance Decisions relating to CPR (3rd edition 2016; sections on when CPR will not succeed with/without capacity), GMC response (presumption in favour of CPR where no decision recorded), Scottish integrated adult DNACPR policy (DNACPR does not mean do not treat), MDU (discuss and record reasons), CQC (review at intervals, policy and training), Resuscitation Council UK ReSPECT. Marked: Bhutan policy context, disagreement handling (expert/local). No image used. */
registerPage({
id: "resuscitation-decisions",
title: "Resuscitation decisions (CPR and DNACPR)",
subtitle: "CPR rarely works in people dying of advanced illness and can make death traumatic. Decide early, talk honestly with the patient and family, record the decision and reasons — and remember that 'do not attempt CPR' never means 'do not treat'.",
age: "Adults", specs: ["medicine","pall"],
keywords: ["DNACPR","DNR","do not resuscitate","CPR decision","resuscitation status","ReSPECT","code status"],
related: ["arrest-adult","palliative-care","last-days-of-life","brain-death","older-people-health","death-certification"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Without a recorded decision, the presumption is to attempt CPR (joint guidance).${r(1)} DNACPR decisions should be discussed, documented with reasons, reviewed — and <b>do not mean 'do not treat'</b> (summaries).${r(1)}</p>
<div class="glance">
<div><h4>Default</h4><p>CPR.</p></div>
<div><h4>Decide</h4><p>Early.</p></div>
<div><h4>Discuss</h4><p>Patient/family.</p></div>
<div><h4>Record</h4><p>Reasons.</p></div>
<div><h4>Not</h4><p>Do not treat.</p></div>
<div><h4>Review</h4><p>Regularly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan hospitals do not use a national DNACPR form; decisions are recorded in notes by the senior doctor ${LB.loc()}. Families usually expect to be consulted; many prefer death at home ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "When CPR is unlikely to succeed", html: `
<p>Advanced cancer, end-stage organ failure, multi-organ failure, frailty ${LB.exp()}.</p>
` },

{ id: "patho", title: "Outcomes", html: `
<p>Survival after in-hospital CPR in advanced illness is very low ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Family demands", html: `
<p>Clinicians are not obliged to give treatment that will not work; explain and offer second opinion ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Discussion", html: `
<ul><li>Explain illness, likely outcome of CPR, what care continues (MDU via summary).</li></ul>
` },

{ id: "ddx", title: "Distinguish", html: `
${tbl(["Decision", "Meaning"], [["DNACPR", "No CPR if heart stops"],["Ceiling of care", "e.g. ward-based, no ICU"],["Comfort care", "Symptom focus"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Documentation", html: `
<p>Who decided, who was involved, reasons, review date (summaries).</p>
` },

{ id: "staging", title: "CPR decision tool", html: `
<p>Tick the situation: the tool guides the decision and documentation (joint guidance).</p>
<div class="calc" data-calc="cprdecision"></div>
` },

{ id: "manage", title: "Process", html: `
<ul><li>Senior decision; discuss; document; communicate on transfer; review (summaries).</li></ul>
` },

{ id: "drugs", title: "Treatment continues", html: `
<p>Antibiotics, fluids, oxygen, ${dr("morphine")} for symptoms as appropriate.</p>
` },

{ id: "populations", title: "Capacity", html: `
<p>Respect a capacitous refusal; act in best interests if capacity lacking ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Metastatic cancer, frail, family wants 'everything'", "Explain CPR futility; continue care"],
["Patient refuses CPR", "Record DNACPR"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Late decisions, no discussion, DNACPR confused with no treatment ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review on improvement or deterioration (CQC via summary).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CPR decision", [F.s("Would CPR work? What does the patient want?"), F.a, F.e("Discuss and decide"), F.a, F.e("Document, communicate, review")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["DNACPR = no antibiotics", "Undertreatment", "Treat"],
["Undocumented decisions", "CPR given", "Record"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Default without decision?", "Attempt CPR (joint guidance).")}
${qa("Intern/MO", "Does DNACPR stop other treatment?", "No.")}
${qa("Specialist", "Patient refuses CPR with capacity?", "Respect and record.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BMA, Resuscitation Council UK, RCN. Decisions relating to cardiopulmonary resuscitation (3rd ed, 2016); GMC; Scottish DNACPR policy; MDU; CQC; ReSPECT — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Joint guidance", "<span class='warn'>Search summaries</span>", "Principles"],
["Bhutan practice", "<span class='warn'>Local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cprdecision"]], "qc")}
` }
]
});
