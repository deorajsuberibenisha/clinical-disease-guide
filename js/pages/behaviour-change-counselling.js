/* Behaviour change counselling: brief interventions and motivational interviewing — NEW (batch N-227, 22 Dec 2026). Related: tobacco-dependence, alcohol-adult, healthy-diet, exercise-prescription, obesity-adult, htn-adult, dm-adult, vaccine-hesitancy, cannabis-use, breaking-bad-news. Sources (search summaries): NICE PH49 Behaviour change: individual approaches (published 2 January 2014; recommendations; resources; evidence reviews; 2019 exceptional surveillance — not updated; Drugs and Alcohol Ireland copy): recommendation 9 covers very brief, brief, extended brief and high-intensity interventions chosen by staff background, contact and individual need; managers determine staff best placed; commissioners identify competencies; 2019 surveillance noted brief alcohol interventions (&lt; 30 min) evidence and Cochrane review; deliver alongside population, community and organisational activity. Intensity definitions, COM-B, SMART, 5As/5Rs, MI spirit and OARS recalled (not confirmed), marked. Calculator: behavcalc. */
registerPage({
id: "behaviour-change-counselling",
title: "Behaviour change counselling: brief interventions and motivational interviewing",
subtitle: "Most NCD risk factors (tobacco, alcohol, diet, inactivity, adherence) need behaviour change. NICE PH49 (Behaviour change: individual approaches, 2014) describes a stepped intensity: Very brief intervention (30 seconds to a few minutes): opportunistic advice and signposting, e.g. Ask–Advise–Act for smoking, used in every contact (\"Making Every Contact Count\"); Brief intervention (a few minutes to 30 minutes): structured discussion and goal setting; Extended brief (over 30 minutes); High-intensity programmes (over 30 minutes, multiple sessions); The choice depends on staff role, contact and individual need. Effective techniques (behaviour change techniques): Understand the person's motivation and capability (COM-B: capability, opportunity, motivation); Set SMART goals (specific, measurable, achievable, realistic, time-bound); Action and coping plans (\"if–then\" implementation intentions); Self-monitoring (pedometer, food diary, BP log), feedback, social support, rewards; Relapse prevention: lapses are normal; 5As model (USPSTF/WHO): Ask, Advise, Assess readiness, Assist, Arrange follow-up. WHO 5Rs for those not ready: Relevance, Risks, Rewards, Roadblocks, Repetition. Motivational interviewing (MI) is a collaborative, guiding style that strengthens a person's own motivation. Spirit: partnership, acceptance, compassion, evocation; Skills (OARS): open questions, affirmations, reflections, summaries; Elicit \"change talk\" (desire, ability, reasons, need, commitment); Roll with resistance (sustain talk) rather than arguing; Use importance and confidence rulers (0–10) and elicit–provide–elicit for information; Brief alcohol interventions reduce hazardous drinking (Cochrane), and very brief smoking advice increases quit attempts, especially with pharmacotherapy referral. Train staff and integrate with population measures.",
age: "Adolescents and adults", specs: ["ph","medicine","psych"],
keywords: ["behaviour change","brief intervention","very brief advice","motivational interviewing","5As","5Rs","SMART goals","COM-B","Making Every Contact Count","NICE PH49","change talk","OARS"],
related: ["tobacco-dependence","alcohol-adult","healthy-diet","obesity-adult","htn-adult","dm-adult","vaccine-hesitancy","cannabis-use"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use every contact: very brief advice (Ask–Advise–Act) for all, brief interventions with SMART goals for many, and motivational interviewing (OARS, change talk) for the ambivalent (NICE PH49).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Very brief</h4><p>&lt; few minutes.</p></div>
<div><h4>Brief</h4><p>≤ 30 minutes.</p></div>
<div><h4>Goals</h4><p>SMART.</p></div>
<div><h4>5As</h4><p>Ask→Arrange.</p></div>
<div><h4>MI</h4><p>OARS.</p></div>
<div><h4>Rulers</h4><p>Importance/confidence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doma (betel quid), tobacco, alcohol (ara), salty diet and inactivity are major NCD drivers in Bhutan — village health workers and BHU staff can deliver very brief advice at every visit, linked to the national PEN-HEARTS NCD programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Small conversations add up to large health gains ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Behaviour = capability × opportunity × motivation (COM-B).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Effectiveness of very brief vs brief interventions by behaviour.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Readiness varies: precontemplation to maintenance.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Barriers vs ambivalence vs low capability (literacy, cognition).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Screening tools (AUDIT-C, smoking status, diet/activity).</li><li>Importance/confidence rulers.</li></ul>
` },

{ id: "staging", title: "Readiness tool", html: `
<p>Enter ruler scores: the tool suggests intervention level and approach.</p>
<div class="calc" data-calc="behavcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Choose intensity.${r(1)}</li><li>Apply techniques (goals, plans, monitoring).</li><li>Follow up and support relapse.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pharmacotherapy supports behaviour change (e.g. nicotine replacement — see tobacco-dependence).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: autonomy, confidentiality.</li><li>Low literacy: pictures, teach-back.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'I'll quit when I'm ready'", "5Rs, keep door open"],["Patient angry about being lectured", "Apologise, reflect, ask permission"],["Repeated relapse", "Normalise, revise plan, more support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Confrontation increases resistance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Arrange follow-up; review goals.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Risk behaviour identified", [F.s("Ask, advise briefly"), F.a, F.d("Ready to change?"), F.b([["Yes", F.e("Assist: SMART goals, support, follow-up")], ["No", F.e("MI / 5Rs, revisit")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lecturing", "Resistance", "Ask permission, reflect"],["Vague goals", "No progress", "SMART"],["No follow-up", "Lost momentum", "Arrange"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "OARS?", "Open questions, affirmations, reflections, summaries.")}
${qa("Intern/MO", "5As?", "Ask, Advise, Assess, Assist, Arrange.")}
${qa("Specialist", "COM-B?", "Capability, Opportunity, Motivation → Behaviour.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE PH49. Behaviour change: individual approaches — recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/ph49/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE. 2019 exceptional surveillance of PH49 (via search summary). <a href="https://www.nice.org.uk/guidance/ph49/resources/2019-exceptional-surveillance-of-behaviour-change-individual-approaches-nice-guideline-ph49-6716978749/chapter/Surveillance-decision" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE. Behaviour change: individual approaches resource (via search summary). <a href="https://nice.org.uk/guidance/ph49/resources/behaviour-change-individual-approaches-1996366337989" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Intervention levels, staff choice, surveillance", "<span class='warn'>Search summary</span>", "NICE PH49"],["COM-B, SMART, 5As/5Rs, MI techniques", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "behavcalc"]], "qc")}
` }
]
});
