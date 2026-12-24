/* Mass psychogenic illness — NEW (batch N-154, 22 Dec 2026, session fac334e4). Sources (search summaries): Jones TF, Am Fam Physician 2000 (symptoms suggesting organic illness without identifiable cause in persons with shared beliefs; mostly adolescents/children, groups under stress, females; often after environmental trigger or index case; escalates with vigorous or prolonged emergency/media response; no single diagnostic trait); Sapkota et al. Front Psychiatry 2020 (Nepal school case-control; hypnotizability and peritraumatic dissociation); Nepal case reports PMC12889253, PMC7368451 (adolescent girls; spirit narratives; support, reassurance, counselling and education of children, parents, teachers and community; culturally sensitive psychosocial interventions); Bangladesh girls' school study PMC4884863 (trigger such as smell or sound); Nepal JPAN short communication (stress triggers, isolate affected students); Wikipedia (common symptoms headache, dizziness, nausea, abdominal pain, fatigue). Bhutan STG: no section. Marked: Bhutan occurrence (not documented in sources read), ruling-out checklist (expert). */
registerPage({
id: "mass-psychogenic-illness",
title: "Mass Psychogenic Illness (Mass Hysteria) in Schools and Groups",
subtitle: "Suddenly many students in one school faint, shake, cry or complain of headache and breathlessness after a smell, a rumour or one student's collapse. Exclude real poisoning or infection quickly and calmly, separate the affected, reassure, and avoid a dramatic emergency response that spreads it.",
age: "Mainly adolescents", specs: ["psych","ph","paeds"],
keywords: ["mass psychogenic illness","mass hysteria","mass sociogenic illness","epidemic hysteria","school fainting outbreak","mass conversion disorder","spirit possession school","group fainting","outbreak no organic cause"],
related: ["somatic-symptom-adult","anxiety-adult","anxiety-depression-child","outbreak-notifiable","epilepsy-adult","ptsd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect it when symptoms <b>spread by sight or rumour</b> through a cohesive group (often adolescent girls), follow a <b>trigger</b> (smell, index case), and examinations and tests are normal.${r(1,2)} First <b>exclude real toxic exposure, CO, food poisoning or infection</b>; then separate, reassure, educate and keep the response calm.${r(1,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Adolescents, mostly girls.</p></div>
<div><h4>Trigger</h4><p>Smell, rumour, index case.</p></div>
<div><h4>Symptoms</h4><p>Faint, headache, breathless.</p></div>
<div><h4>Signs</h4><p>Normal vitals/exam.</p></div>
<div><h4>Exclude</h4><p>Gas, CO, food poisoning.</p></div>
<div><h4>Manage</h4><p>Separate, reassure, calm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section; school outbreaks are well described in neighbouring Nepal and Bangladesh, often linked to spirit beliefs and school stress.${r(3,4)} In Bhutan, involve the school principal, counsellor, health assistant and, where families wish, local religious figures; report clusters to the dzongkhag health office so that true exposures are not missed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features", html: `
<ul><li>Rapid onset and spread, often by visual contact; resolves quickly once separated.${r(5)}</li><li>Shared belief about a cause (gas, poison, spirit).${r(1)}</li><li>Recurrence when the group reassembles.${r(6)}</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Anxiety and suggestion spread through a stressed, cohesive group; symptoms are real and involuntary, not faked.${r(1,2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Label", "'Mass hysteria' vs 'mass psychogenic/sociogenic illness'", "Use 'mass psychogenic illness'; avoid 'hysteria' with families"],["School closure", "May reinforce fear vs needed for investigation", "Brief, while exposure is excluded " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Headache, dizziness, fainting, hyperventilation, tingling, nausea, abdominal pain, shaking, crying, 'possession' behaviour.${r(5,3)}</li><li>Normal vital signs (apart from fast breathing/heart rate), normal examination.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Must exclude", html: `
${tbl(["Condition", "Clue"], [["Toxic gas/pesticide/CO exposure", "Objective signs (miosis, low SpO₂, cherry red), animals affected, adults affected"],["Food poisoning", "Common meal, vomiting/diarrhoea, fever"],["Infection (meningococcus)", "Fever, rash, deterioration"],["Heat illness", "Hot weather assembly"],["Epilepsy", "Individual history, injury"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Vital signs and SpO₂ for every affected person; glucose; environmental check of the site by authorities; targeted tests only if signs are objective ${LB.exp()}.</p>
` },

{ id: "staging", title: "Outbreak assessment tool", html: `
<p>Tick features of the cluster: the tool suggests whether a toxic/infectious cause must be pursued or psychogenic illness is likely.</p>
<div class="calc" data-calc="mpi"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Rapid triage; treat anyone with objective signs; exclude exposure.${r(1)}</li><li>Separate affected students from each other and from onlookers; quiet area.${r(7)}</li><li>Calm, consistent explanation: symptoms are real, caused by stress, and will pass; no dramatic transport of all cases.${r(1)}</li><li>Educate teachers, parents, community; involve counsellors; address school stressors and cultural beliefs.${r(3,6)}</li><li>Coordinate a single public message; avoid sensational media ${LB.exp()}.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Avoid routine sedatives or injections, which reinforce the belief of illness ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Students with trauma, anxiety or dissociative tendencies may need individual follow-up.${r(2)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["20 girls faint after a smell during assembly", "Triage, check SpO₂, inspect site, separate, reassure"],["Recurrent episodes each time the class meets", "Counselling, staggered return, address stressors"],["One student has fever and rash in the cluster", "Treat as real illness — meningococcus?"]])}
` },

{ id: "complications", title: "Problems", html: `
<p>School closure, family panic, unnecessary investigations and admissions ${LB.exp()}.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>School visit, teacher and parent sessions; follow up recurrent individual cases.${r(6)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cluster of sudden symptoms", [F.s("Objective signs or exposure?"), F.a, F.b([["Yes", F.e("Treat as toxic/infectious")], ["No", F.e("Separate, reassure, educate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ambulances and sirens for all", "Escalates outbreak", "Calm triage"],["Telling students they are faking", "Distress, loss of trust", "Symptoms are real"],["Missing a real gas leak", "Harm", "Check site, objective signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical group affected?", "Adolescents, mostly girls, under stress.")}
${qa("Intern/MO", "What escalates an outbreak?", "Vigorous, prolonged emergency or media response.")}
${qa("Specialist", "Key first step?", "Exclude true toxic or infectious exposure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Jones TF. Mass psychogenic illness: role of the individual physician. Am Fam Physician 2000;62:2649 — summary.</li>
<li id="ref-2">Sapkota RP et al. Front Psychiatry 2020 — summary.</li>
<li id="ref-3">Mass conversion disorder, Dhankuta, Nepal (PMC12889253) — summary.</li>
<li id="ref-4">Mass psychogenic illness in a Bangladeshi girls' school (PMC4884863) — summary.</li>
<li id="ref-5">Wikipedia: Mass psychogenic illness — summary.</li>
<li id="ref-6">Recurrent mass hysteria in Pyuthan, Nepal (PMC7368451) — summary.</li>
<li id="ref-7">Outbreak of conversion disorder, Western Nepal (JPAN) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "AFP, Nepal studies"],["Bhutan occurrence", "<span class='warn'>Not documented</span>", "Local"],["Calculator", "<span class='pass'>Tested</span>", "mpi"]], "qc")}
` }
]
});
