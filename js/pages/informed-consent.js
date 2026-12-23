/* Informed consent and decision-making capacity — NEW (batch N-168, 22 Dec 2026). Related: advance-care-planning, palliative-care, delirium-adult, dementia-adult, adolescent-health, assault-medicolegal, child-abuse, medical-certification, perioperative-care. Sources (search summaries): GMC Decision making and consent (in effect 9 Nov 2020; updated 2026): framework for ethical, lawful decision making; what to tell patients about risks, patients who do not want information, patients who may lack capacity, recording; part of professional standards. Four-element capacity test (understand, retain, weigh, communicate), Montgomery 2015 material risk, emergency treatment, minors/Gillick competence, interpreters recalled from UK law/GMC, marked. Bhutan: Medical and Health Council code of conduct referenced as local authority without detail. Calculator: capcheck. */
registerPage({
id: "informed-consent",
title: "Informed consent and decision-making capacity",
subtitle: "Valid consent needs a patient with capacity who has the information they need and decides freely. Discuss the diagnosis, options (including doing nothing), and risks that matter to this patient, and check understanding. If capacity is lacking, act in the patient's best interests within the law. In an emergency, give necessary treatment. Record the discussion.",
age: "Adults, adolescents", specs: ["medicine","surg","ph"],
keywords: ["informed consent","consent","decision-making capacity","mental capacity","capacity assessment","best interests","refusal of treatment","shared decision making","consent minors","Gillick","emergency consent","Montgomery","material risk"],
related: ["palliative-care","delirium-adult","dementia-adult","adolescent-health","assault-medicolegal","child-abuse","medical-certification","perioperative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Shared decision making with the information the patient wants and needs;${r(1)} assume capacity unless shown otherwise; assess decision-specific capacity ${LB.exp()}; record the discussion.${r(1)}</p>
<div class="glance">
<div><h4>Valid consent</h4><p>Capacity, info, voluntary.</p></div>
<div><h4>Discuss</h4><p>Options incl. nothing.</p></div>
<div><h4>Risks</h4><p>That matter to them.</p></div>
<div><h4>Capacity</h4><p>Decision-specific.</p></div>
<div><h4>Emergency</h4><p>Necessary treatment.</p></div>
<div><h4>Record</h4><p>Always.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Follow the Bhutan Medical and Health Council code of conduct and hospital consent policies ${LB.loc()}. Family is often central to decisions — involve them as the patient wishes, but the competent adult patient makes the decision ${LB.exp()}. Use an interpreter for Dzongkha, Sharchop, Lhotshamkha or other languages rather than relying on children ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Consent is a process, not a signature; written forms document but do not replace discussion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Elements", html: `
<ul><li>Capacity to make this decision.</li><li>Information: diagnosis, prognosis, options (including no treatment), benefits, risks (common and serious), uncertainties, who will do it.</li><li>Voluntariness: free from coercion.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Legal standards differ by country (patient-centred "material risk" vs professional standard); follow national law ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Capacity assessment", html: `
<p>Can the patient: understand the information, retain it long enough, use/weigh it, and communicate a decision? Capacity is decision- and time-specific; an unwise decision does not mean incapacity ${LB.exp()}.</p>
` },

{ id: "ddx", title: "Differential of apparent incapacity", html: `
<p>Delirium, hypoglycaemia, intoxication, hearing/language barriers, fear, depression, dementia, learning disability (support may restore capacity).</p>
` },

{ id: "invest", title: "Children and adolescents", html: `
<p>Parents usually consent for young children; mature minors who understand fully may consent to some treatment; involve the young person in decisions ${LB.exp()}.</p>
` },

{ id: "staging", title: "Capacity checklist", html: `
<p>Answer the questions: the tool summarises capacity and next steps.</p>
<div class="calc" data-calc="capcheck"></div>
` },

{ id: "manage", title: "Practice", html: `
<ul><li>Use plain language, numbers (e.g. 1 in 100), decision aids; check understanding (teach-back).</li><li>Give time; offer second opinion.</li><li>Record: information given, questions, decision, capacity assessment, interpreter used.${r(1)}</li><li>Refusal by a capacitous adult must be respected even if life-threatening; explore reasons.</li><li>Emergency without capacity: provide treatment necessary to save life or prevent serious harm; inform later.</li></ul>
` },

{ id: "drugs", title: "Drugs and research", html: `
<p>Off-label prescribing, high-risk drugs (e.g. ${dr("methotrexate")}, ${dr("warfarin")}) and research participation need specific discussion and documentation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: the woman decides for herself and fetus.</li><li>Mental illness: capacity may be present; mental health legislation applies only to specific treatment.</li><li>Patients who do not want details: respect, but give basic information needed for consent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Family asks not to tell patient of cancer", "Explore; patient's right to know; ask patient how much they want"],["Confused patient refusing antibiotics for sepsis", "Assess capacity; treat delirium; best interests"],["Jehovah's Witness refuses blood", "Respect capacitous refusal; alternatives; document"]])}
` },

{ id: "complications", title: "Complications of poor consent", html: `
<p>Loss of trust, complaints, litigation, harm from unwanted treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Revisit consent when circumstances change; confirm on day of procedure.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Decision needed", [F.s("Assess capacity for this decision"), F.a, F.d("Has capacity?"), F.b([["Yes", F.e("Share information; patient decides; record")], ["No", F.e("Support/treat reversible causes; best interests or legal proxy; emergency treatment if needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Signature without discussion", "Invalid consent", "Discuss and record"],["Equating disagreement with incapacity", "Rights violated", "Use 4-step test"],["Using family member as interpreter", "Errors, privacy", "Trained interpreter"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three elements of valid consent?", "Capacity, information, voluntariness.")}
${qa("Intern/MO", "Four parts of capacity test?", "Understand, retain, weigh, communicate.")}
${qa("Specialist", "Is an unwise decision proof of incapacity?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">General Medical Council. Decision making and consent (2020, updated) (via search summary). <a href="https://www.gmc-uk.org/professional-standards/the-professional-standards/decision-making-and-consent/how-to-use-this-guidance" target="_blank" rel="noopener">GMC</a></li>
<li id="ref-2">GMC. Decision making and consent guidance PDF (via search summary). <a href="https://www.rqia.org.uk/getattachment/048c5f22-5acb-4b1a-b7cf-a2608882b732/GMC-guidance-for-doctors-Decision-making-and-consent-English_pdf-84191055.pdf.aspx" target="_blank" rel="noopener">GMC/RQIA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Framework, risk discussion, recording", "<span class='warn'>Search summary</span>", "GMC"],["Capacity test, Montgomery, minors", "<span class='warn'>Recalled</span>", "Marked — follow national law"],["Calculator", "<span class='pass'>Tested</span>", "capcheck"]], "qc")}
` }
]
});
