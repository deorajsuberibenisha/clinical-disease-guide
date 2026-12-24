/* Advance care planning — NEW (batch N-153, 22 Dec 2026, session fac334e4). Sources (search summaries): Rietjens JAC et al. Lancet Oncol 2017 EAPC international consensus (ACP enables individuals to define goals and preferences for future treatment and care, discuss with family and providers, record and review; adapt to readiness; target content as health worsens; may include appointing a healthcare representative); Sudore RL et al. J Pain Symptom Manage 2017 consensus definition (process supporting adults at any age or stage of health in understanding and sharing values, life goals and preferences, so care is consistent with them during serious and chronic illness). Bhutan STG: no section. Marked: Bhutan legal status of advance directives and DNR forms (local — verify with hospital policy), CPR outcome statements (expert). */
registerPage({
id: "advance-care-planning",
title: "Advance Care Planning and Goals of Care",
subtitle: "Before a crisis, help a seriously ill person say what matters most, who should speak for them, and what treatments they would and would not want — then write it down and share it with the family and the next doctor.",
age: "Adults", specs: ["medicine","onc"],
keywords: ["advance care planning","ACP","goals of care","advance directive","do not resuscitate","DNR","DNACPR","treatment escalation plan","surrogate decision maker","healthcare representative","ceiling of care"],
related: ["palliative-care","breaking-bad-news","palliative-sedation","dementia-adult","copd-adult","ckd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ACP is a <b>process</b>: understand the person's values and goals, discuss future treatment with them and their family, <b>record</b> the decisions and <b>review</b> them as health changes.${r(1,2)} Start when someone has a serious progressive illness; adapt to how ready they are.${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Serious progressive illness.</p></div>
<div><h4>Ask</h4><p>What matters most?</p></div>
<div><h4>Name</h4><p>Who speaks for you?</p></div>
<div><h4>Decide</h4><p>CPR, ICU, hospital.</p></div>
<div><h4>Record</h4><p>Notes + copy to family.</p></div>
<div><h4>Review</h4><p>When health changes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Check your hospital's policy on resuscitation decisions and documentation; decisions are usually made with the family, so involve the people the patient chooses ${LB.loc()}. Many families wish to bring a dying relative home; plan transport, medicines and community health worker support early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "When to start", html: `
<ul><li>Advanced cancer, heart/lung/kidney/liver failure, dementia, frailty, after a serious admission ${LB.exp()}.</li><li>'Would I be surprised if this patient died in the next year?' — if not, start ${LB.exp()}.</li></ul>
` },

{ id: "patho", title: "What it improves", html: `
<p>ACP increases discussions about future care and makes care more consistent with patients' goals.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Focus", "Conversations vs written directives (debated in Delphi)", "Both — conversation first"],["Timing", "Any age/stage (Sudore) vs targeted as illness worsens (Rietjens)", "Start in serious illness; deepen as it progresses"]])}
` },

{ id: "presentation", title: "Topics to cover", html: `
<ul><li>Understanding of illness; hopes, fears, what makes life worth living.${r(2)}</li><li>Preferred place of care and death; spiritual needs.</li><li>Representative (who decides if the patient cannot).${r(1)}</li><li>Specific treatments: CPR, ventilation, ICU, dialysis, tube feeding, antibiotics ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Related terms", html: `
${tbl(["Term", "Meaning"], [["Advance directive", "Written wishes for future treatment"],["DNACPR/DNR", "Decision not to attempt CPR"],["Treatment escalation plan", "Ceiling of care (ward/ICU)"],["Goals of care", "Current priorities for treatment"]])}
` },

{ id: "invest", title: "Capacity", html: `
<p>Check the patient can understand, retain, weigh and communicate the decision ${LB.exp()}.</p>
` },

{ id: "staging", title: "ACP checklist", html: `
<p>Tick the parts discussed: the tool lists what is still missing and how to record it.</p>
<div class="calc" data-calc="acpcheck"></div>
` },

{ id: "manage", title: "How to do it", html: `
<ol><li>Prepare: know the prognosis; invite the patient's chosen people.</li><li>Ask permission; explore understanding and values.${r(2)}</li><li>Explain likely course honestly (see breaking-bad-news).</li><li>Recommend a plan fitting their goals, including resuscitation decision ${LB.exp()}.</li><li>Record clearly, share with family and other services; review at each change.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Plan anticipatory medicines for symptoms at home (see palliative-care) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Dementia: start early while capacity remains. Lacking capacity: decide with the representative and family in the patient's best interests ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Family insists on 'everything'", "Explore fears and hopes; explain what CPR can and cannot do"],["Patient wants to die at home in the village", "Plan transport, medicines, local BHU support"],["No prior plan, patient now unconscious", "Best-interest decision with family"]])}
` },

{ id: "complications", title: "Problems", html: `
<p>Undocumented decisions, plans not shared, plans not revisited ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after admissions, new diagnoses or when the patient asks.${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Serious illness", [F.s("Values and goals"), F.a, F.s("Representative"), F.a, F.s("Treatment preferences"), F.a, F.e("Record, share, review")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting until the crisis", "Rushed decisions", "Start early"],["Only asking 'Do you want CPR?'", "Uninformed choice", "Start with goals"],["Plan stays in one file", "Not followed", "Share copies"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ACP is a document or a process?", "A process (with documents as one output).")}
${qa("Intern/MO", "Three parts of ACP (EAPC)?", "Define goals/preferences, discuss with family and providers, record and review.")}
${qa("Specialist", "When to deepen ACP content?", "As the person's health worsens.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rietjens JAC et al. Definition and recommendations for advance care planning. Lancet Oncol 2017;18:e543–51 — summary.</li>
<li id="ref-2">Sudore RL et al. Defining advance care planning for adults. J Pain Symptom Manage 2017;53:821–32 — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions", "<span class='warn'>Search summaries</span>", "Consensus papers"],["Bhutan law/policy", "<span class='warn'>Local</span>", "Verify"],["Calculator", "<span class='pass'>Tested</span>", "acpcheck"]], "qc")}
` }
]
});
