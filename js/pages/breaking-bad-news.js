/* Breaking bad news — NEW (batch N-153, 22 Dec 2026, session fac334e4). Sources (search summaries): Baile WF et al. SPIKES — a six-step protocol for delivering bad news, The Oncologist 2000 (six steps: Setting, Perception, Invitation, Knowledge, Emotions/Empathy, Strategy and Summary; four objectives — gather information, give information, support the patient, collaborate on a plan; 'before you tell, ask'; warning shot lessens shock; empathic response in four steps; not every step always needed); Baile, The Oncologist 2015 (SPIKES used for treatment failure and error disclosure); Wikipedia SPIKES summary. Bhutan STG: no section. Marked: Bhutanese family/cultural practice (local), example phrases (expert). */
registerPage({
id: "breaking-bad-news",
title: "Breaking Bad News (SPIKES)",
subtitle: "A cancer diagnosis, a stillbirth, a death in the emergency room: how you tell people stays with them for life. Use a simple six-step structure, check what they know first, give a warning shot, say it plainly and respond to emotion before giving more facts.",
age: "All ages (patients and families)", specs: ["medicine","onc","obg"],
keywords: ["breaking bad news","SPIKES protocol","delivering bad news","difficult conversations","telling diagnosis","cancer diagnosis disclosure","death notification","communication skills","empathy","warning shot"],
related: ["palliative-care","palliative-sedation","advance-care-planning","stillbirth","death-certification","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SPIKES: <b>S</b>etting, <b>P</b>erception, <b>I</b>nvitation, <b>K</b>nowledge, <b>E</b>motions, <b>S</b>trategy/summary.${r(1)} 'Before you tell, ask' — find out what they already know and want to know; give a warning shot; use plain words; respond to emotion; agree a plan.${r(1)}</p>
<div class="glance">
<div><h4>S</h4><p>Private room, sit, no phone.</p></div>
<div><h4>P</h4><p>What do you know?</p></div>
<div><h4>I</h4><p>How much to know?</p></div>
<div><h4>K</h4><p>Warning shot, plain words.</p></div>
<div><h4>E</h4><p>Name the emotion, pause.</p></div>
<div><h4>S</h4><p>Plan, summary, next meeting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Many Bhutanese patients prefer family to be present and some families ask that the patient is not told; ask the patient early (with consent) whom they wish to include and how much they want to know, and use an interpreter rather than a relative for language where possible ${LB.loc()}. Respect wishes for religious rites and astrological timing of decisions where safe ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Why structure helps", html: `
<p>Bad news is frequent and stressful for clinicians, and doing it well is a learnable skill; SPIKES gives a sequence that meets the four aims of the conversation.${r(1)}</p>
` },

{ id: "patho", title: "What patients remember", html: `
<p>After bad news people retain little detail; plain language, summaries, written notes and a follow-up meeting help ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Family requests non-disclosure", "Varies by culture", "Ask the patient what they want to know " + LB.exp()],["Rigid script", "Steps used flexibly (Baile)", "Adapt"]])}
` },

{ id: "presentation", title: "Situations", html: `
<ul><li>New diagnosis of cancer or HIV; treatment failure; death or stillbirth; disability in a newborn; medical error.${r(2)}</li></ul>
` },

{ id: "ddx", title: "Common emotional reactions", html: `
${tbl(["Reaction", "Response"], [["Silence/shock", "Wait; offer to continue later"],["Crying", "Pause, tissues, acknowledge"],["Anger", "Do not argue; acknowledge feeling"],["Denial", "Gently restate; allow time"]])}
<p>${r(1)}</p>
` },

{ id: "invest", title: "Preparation", html: `
<p>Know the facts and results, who will attend, and what support (nurse, counsellor) is available ${LB.exp()}.</p>
` },

{ id: "staging", title: "SPIKES checklist", html: `
<p>Tick each step as you go: the tool shows what is still missing and suggested phrases.</p>
<div class="calc" data-calc="spikes"></div>
` },

{ id: "manage", title: "The six steps", html: `
<ol><li><b>Setting</b>: private, sit down, patient's chosen people, time protected.${r(1)}</li><li><b>Perception</b>: 'What have you been told so far?'${r(1)}</li><li><b>Invitation</b>: 'How much detail would you like?'${r(1)}</li><li><b>Knowledge</b>: warning shot ('I'm afraid the results are not good'), small chunks, no jargon, check understanding.${r(1)}</li><li><b>Emotions</b>: observe, name the emotion, find its reason, respond with empathy.${r(1)}</li><li><b>Strategy and summary</b>: options, plan, next contact, written information.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>None. Avoid routine sedatives for normal grief ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: age-appropriate honesty with parents' involvement (see palliative-child). Telephone news: only if unavoidable — advise the person not to drive ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Family says 'don't tell him he has cancer'", "Explore fears; ask the patient how much he wants to know"],["Sudden death in emergency room", "Private room, clear words 'died', allow viewing"],["Patient angry at doctors", "Acknowledge, don't defend; offer follow-up"]])}
` },

{ id: "complications", title: "Poorly delivered news", html: `
<p>Loss of trust, complicated grief, complaints ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Arrange a follow-up meeting; document what was said and who was present ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bad news", [F.s("Setting → Perception → Invitation"), F.a, F.s("Knowledge (warning shot)"), F.a, F.s("Emotions"), F.a, F.e("Strategy and summary")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Standing at the bedside in a busy ward", "No privacy", "Private room, sit"],["Using euphemisms ('passed', 'growth')", "Misunderstanding", "Plain words"],["Filling silence with facts", "Not heard", "Pause after the news"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does SPIKES stand for?", "Setting, Perception, Invitation, Knowledge, Emotions, Strategy/summary.")}
${qa("Intern/MO", "'Before you tell…'?", "Ask — find out what they know.")}
${qa("Specialist", "Four steps of an empathic response?", "Observe emotion, name it, identify cause, respond/connect.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Baile WF et al. SPIKES — a six-step protocol for delivering bad news. The Oncologist 2000;5:302–11 — summary.</li>
<li id="ref-2">Baile WF. Giving bad news. The Oncologist 2015 (PMC4524764) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SPIKES", "<span class='warn'>Search summaries</span>", "Original paper"],["Phrases, cultural notes", "<span class='warn'>Expert/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "spikes"]], "qc")}
` }
]
});
