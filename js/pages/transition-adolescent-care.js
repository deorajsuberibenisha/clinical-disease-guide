/* Transition from paediatric to adult health care — NEW (batch N-266, 22 Dec 2026). Related: adolescent-health, dm-child, type-1-diabetes-adult, epilepsy-child, achd-adult, cystic-fibrosis, sickle-cell-disease, ibd-child, jia-child, cerebral-palsy. Sources (search summary): NICE NG43 (2016) recommendations — planning immediately if entering close to transfer; transfer not based on rigid age threshold; plan tailored to capabilities, needs and hopes; annual review meeting; help young people take part (peer support); NICE QS140 — start planning by school year 9 (13–14 years); coordinated transition plan. Got Transition Six Core Elements, readiness tools (TRAQ), skills checklist, HEEADSSS and outcomes data recalled, marked. Calculator: transitioncalc. */
registerPage({
id: "transition-adolescent-care",
title: "Transition from paediatric to adult health care",
subtitle: "Young people with long-term conditions (type 1 diabetes, epilepsy, congenital heart disease, cystic fibrosis, sickle cell disease, IBD, JIA, CKD, cerebral palsy, intellectual disability) are at high risk of poor outcomes around transfer: lost follow-up, worse disease control, more admissions, and even graft loss or death. Transition is a planned, purposeful process; transfer is a single event. NICE NG43 / QS140: Start planning by age 13–14 (school year 9), or immediately if the young person enters services close to transfer; Transfer should not be based on a rigid age threshold; it should happen at a time of relative stability; Base it on developmental readiness, capabilities, needs and hopes; Give the young person a named worker to coordinate; Review the plan at least annually; Involve young people (peer support) and parents or carers as the young person wishes; Meet an adult practitioner before transfer (joint or transition clinics); Adult services should follow up anyone who misses a first appointment; Got Transition Six Core Elements (recalled): transition policy, tracking and monitoring, readiness assessment, transition planning, transfer of care (with a medical summary), transfer completion and ongoing care. Skills to build progressively: knowing their diagnosis and medicines; ordering repeat prescriptions; booking appointments; seeing the clinician alone for part of each consultation (from about 12–14); self-management (insulin adjustment, emergency plans); understanding confidentiality; sexual and reproductive health (teratogenic drugs such as valproate and methotrexate); alcohol, drugs, smoking, driving; education and employment; mental health (screen with HEEADSSS). Readiness tools: e.g. TRAQ (Transition Readiness Assessment Questionnaire). Special issues: capacity and decision-making at 16–18 (supported decision-making, legal frameworks); conditions with no adult equivalent services (complex disability); adherence dips (normal adolescent risk-taking).",
age: "Adolescents and young adults (12–25 years)", specs: ["paeds","medicine"],
keywords: ["transition to adult care","paediatric to adult transfer","NICE NG43 transition","start transition age 13-14","named worker transition","transition readiness TRAQ","Six Core Elements Got Transition","young people long-term conditions","joint transition clinic","seen alone adolescent consultation","missed appointment after transfer","self-management skills adolescents"],
related: ["adolescent-health","dm-child","type-1-diabetes-adult","epilepsy-child","achd-adult","cystic-fibrosis","sickle-cell-disease","ibd-child","jia-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start transition planning by age 13–14 (immediately if late entry), with a named worker, annual review, and readiness assessment; build self-management skills (seeing the clinician alone, knowing medicines, ordering prescriptions); transfer at a time of stability (not a rigid age) after meeting the adult team; adult services must follow up missed first appointments.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Start</h4><p>13–14 years.</p></div>
<div><h4>Worker</h4><p>Named.</p></div>
<div><h4>Review</h4><p>Annually.</p></div>
<div><h4>Skills</h4><p>Seen alone.</p></div>
<div><h4>Transfer</h4><p>When stable.</p></div>
<div><h4>DNA</h4><p>Follow up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with type 1 diabetes, epilepsy, thalassaemia or heart disease often move from paediatric to adult clinics at JDWNRH or regional hospitals at 15–18 without a formal plan — a written summary, a named contact and a joint first visit reduce loss to follow-up, especially when students move for college ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A high-risk handover ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Adolescent brain development, risk-taking, shifting responsibility from parent to young person.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age of transfer (16–19); model (joint clinic vs young adult clinic).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Warning signs: missed appointments, worsening control, risk behaviour.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — care process.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Readiness questionnaire; mental health screen.</li></ul>
` },

{ id: "staging", title: "Transition readiness tool", html: `
<p>Tick skills achieved: the tool scores readiness and gaps.</p>
<div class="calc" data-calc="transitioncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Plan, educate, coordinate, transfer, follow up.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review teratogens (valproate — pregnancy prevention), adherence aids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Intellectual disability: carers, capacity, social care.</li><li>Rare diseases: adult expertise may be lacking — shared care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["17-year-old with T1D, HbA1c rising, missed clinics", "Young adult clinic, flexible contact, psychosocial support"],["Girl with epilepsy on valproate", "Pregnancy prevention, consider switch"],["Missed first adult appointment", "Adult team contacts and re-offers"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lost follow-up, acute admissions, graft loss, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until engaged with adult team.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person with long-term condition", [F.s("Age 13–14: start planning"), F.a, F.d("Ready and stable?"), F.b([["Yes", F.e("Joint visit → transfer → confirm attendance")], ["No", F.e("Build skills, review annually")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Transfer at 18 by default", "Crisis transfer", "Plan from 13–14"],["Speaking only to parents", "No self-management", "See alone"],["Discharging non-attenders", "Lost care", "Active follow-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Start planning age (NICE)?", "By 13–14 years.")}
${qa("Intern/MO", "Transfer timing?", "When stable, not rigid age.")}
${qa("Specialist", "Readiness tool?", "TRAQ.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG43. Transition from children's to adults' services (2016) (via search summary). <a href="https://www.nice.org.uk/guidance/ng43" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE QS140. Transition quality standard (via search summary). <a href="https://www.nice.org.uk/guidance/QS140/chapter/quality-statement-2-coordinated-transition-plan" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Got Transition. Six Core Elements of Health Care Transition (recalled). <a href="https://www.gottransition.org/six-core-elements/" target="_blank" rel="noopener">Got Transition</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NICE principles, start age", "<span class='warn'>Search summary</span>", "NG43/QS140"],["Six core elements, skills, tools", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "transitioncalc"]], "qc")}
` }
]
});
