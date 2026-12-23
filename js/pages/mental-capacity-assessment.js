/* Mental capacity assessment — NEW (batch N-248, 22 Dec 2026). Related: informed-consent, delirium-adult, dementia-adult, advance-care-planning, elder-abuse, intellectual-disability-adult, alcohol-adult, psychosis-adult, breaking-bad-news, palliative-sedation. Sources (search summaries): NHS England (2025) how to undertake the 2-stage test: stage 1 impairment of, or disturbance in, the functioning of the mind or brain, permanent or temporary; functional stage — understand, retain, use or weigh, communicate; unable if cannot do 1 or more; communication by any means; NHS.uk Mental Capacity Act pages; SCIE MCA directory. Five principles, best interests, LPA/advance decisions, deprivation of liberty, documentation recalled from MCA 2005 Code of Practice, marked; Bhutan practice note recalled. Calculator: capacitycalc. */
registerPage({
id: "mental-capacity-assessment",
title: "Mental capacity assessment",
subtitle: "Capacity is decision-specific and time-specific. Adults are presumed to have capacity unless shown otherwise. Principles (Mental Capacity Act 2005, England and Wales; similar in many jurisdictions): Presume capacity; Give all practicable help before concluding a person lacks capacity: interpreter, hearing aids, simple language, the best time of day, treating delirium; An unwise decision does not mean a lack of capacity; Decisions for those lacking capacity must be in their best interests; Use the least restrictive option; Two-stage test: Stage 1 (diagnostic): is there an impairment of, or disturbance in, the functioning of the mind or brain (temporary or permanent)? Examples: dementia, delirium, intoxication, learning disability, brain injury, severe mental illness, unconsciousness; Stage 2 (functional): because of that impairment, is the person unable to do one or more of the following? Understand the relevant information (nature, purpose, risks, benefits, alternatives, consequences of refusing). Retain it long enough to decide. Use or weigh it. Communicate the decision by any means (speech, sign, gesture, writing); If capacity is lacking: Can the decision wait until capacity returns (delirium, intoxication)?; Check for a valid advance decision to refuse treatment, or a lasting power of attorney or court-appointed deputy; Otherwise decide in best interests: consult family and carers, consider the person's past wishes, values and beliefs, involve an independent advocate if unbefriended; In an emergency, give life-saving treatment in best interests (doctrine of necessity); Restraint only if necessary, proportionate and the least restrictive; deprivation of liberty requires legal safeguards; Documentation: the specific decision, the impairment, which functional element failed, the steps taken to support, who was consulted, and the best-interests reasoning. Local law varies: follow Bhutanese law and institutional policy (consent from next of kin is widely used in Bhutan).",
age: "Adults", specs: ["medicine","psych","emerg"],
keywords: ["mental capacity assessment","Mental Capacity Act 2005","two-stage test capacity","understand retain weigh communicate","capacity decision specific","unwise decision capacity","best interests decision","advance decision to refuse treatment","lasting power of attorney","delirium capacity","refusing treatment capacity","deprivation of liberty"],
related: ["informed-consent","delirium-adult","dementia-adult","elder-abuse","intellectual-disability-adult","alcohol-adult","psychosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Presume capacity; it is decision- and time-specific; help the person decide first; lacks capacity only if an impairment of mind/brain causes inability to understand, retain, use/weigh, or communicate; unwise ≠ incapable; if lacking — wait if possible, check advance decisions/attorney, otherwise best interests, least restrictive; document each step.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Presume</h4><p>Capacity.</p></div>
<div><h4>Specific</h4><p>Decision, time.</p></div>
<div><h4>Stage 1</h4><p>Impairment.</p></div>
<div><h4>Stage 2</h4><p>U-R-W-C.</p></div>
<div><h4>Unwise</h4><p>≠ incapable.</p></div>
<div><h4>Lacking</h4><p>Best interests.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan does not have an MCA-equivalent statute; next-of-kin consent and family involvement are customary — still assess and document the patient's own capacity, involve them as far as possible, and follow hospital consent policy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A core clinical-legal skill ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cognitive or psychiatric impairment affecting decision-making abilities.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Jurisdictions differ on substitute decision-makers.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, fluctuating attention, psychosis, intoxication, severe depression.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Communication barriers (language, hearing) vs true incapacity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cognitive screen (4AT for delirium).</li><li>Treat reversible causes.</li></ul>
` },

{ id: "staging", title: "Capacity tool", html: `
<p>Work through the test: the tool gives the conclusion and documentation prompts.</p>
<div class="calc" data-calc="capacitycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Support, assess, decide, document.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific; treat delirium causes; avoid sedation before assessment where possible.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Learning disability: easy-read information.</li><li>Fluctuating capacity: assess at best time.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Delirious, refusing antibiotics for sepsis", "Lacks capacity — best interests, treat"],["Capacitous man refuses amputation", "Respect refusal; document"],["Drunk, head injury, wants to leave", "Lacks capacity now — keep safely, least restrictive"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unlawful treatment, or failure to treat.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess when capacity may return.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Decision needed", [F.s("Impairment of mind/brain?"), F.a, F.d("Unable to understand, retain, weigh or communicate?"), F.b([["Yes", F.e("Lacks capacity — best interests")], ["No", F.e("Has capacity — respect decision")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Global 'lacks capacity'", "Unlawful", "Decision-specific"],["Equating disagreement with incapacity", "Overrides autonomy", "Unwise ≠ incapable"],["No documentation", "Legal risk", "Record each step"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Functional elements?", "Understand, retain, use/weigh, communicate.")}
${qa("Intern/MO", "Unwise decision?", "Does not mean lack of capacity.")}
${qa("Specialist", "Lacks capacity, no LPA?", "Best interests, consult family, advocate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS England. How to undertake the 2-stage test (2025) (via search summary). <a href="https://www.england.nhs.uk/wp-content/uploads/2025/05/PRN01699-app-1-how-to-undertake-the-2-stage-test.pdf" target="_blank" rel="noopener">NHS England</a></li>
<li id="ref-2">NHS. Mental Capacity Act (via search summary). <a href="https://www.nhs.uk/social-care-and-support/making-decisions-for-someone-else/mental-capacity-act/" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-3">SCIE. Mental Capacity Act directory (via search summary). <a href="https://www.scie.org.uk/mca-directory/detail/mental-capacity-act/" target="_blank" rel="noopener">SCIE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Two-stage test, functional elements", "<span class='warn'>Search summary</span>", "NHS England"],["Principles, best interests, Bhutan note", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "capacitycalc"]], "qc")}
` }
]
});
