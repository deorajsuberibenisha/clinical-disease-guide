/* Health care for adults with intellectual disability — NEW (batch N-227, 22 Dec 2026). Related: devdelay-child, down-child, fragile-x-syndrome, epilepsy-adult, aspiration-pneumonia, constipation-adult, informed-consent, antipsychotic-adverse-effects, pain-assessment, autism-spectrum-disorder. Sources (search summaries): King's College London news on PLOS Medicine LeDeR study (severe/profound ID median age at death 57.9 vs 65.0 mild/moderate and 81.9 general population; annual health checks, vaccination, timely pneumonia and epilepsy management); Bristol/Plymouth/Exeter 2025 epilepsy-related premature mortality in adults with ID in England (LeDeR; epilepsy primary cause in 16.2% of 9,756 deaths; younger median age 56 vs 62; epilepsy 22.2% vs 1%); PMC8220491; PMC4940652 (English cohort — over a third of deaths amenable to health care); PMC9180100 (eating/feeding problems, epilepsy, CP more common). Diagnostic overshadowing, reasonable adjustments, capacity, STOMP, health check content recalled, marked. Calculator: idhccalc. */
registerPage({
id: "intellectual-disability-adult",
title: "Health care for adults with intellectual disability",
subtitle: "Intellectual disability (ID) means significant limitations in intellectual functioning (IQ about < 70) and adaptive behaviour, starting in the developmental period. It affects about 1–2% of people. Causes include genetic syndromes (Down, fragile X), perinatal injury, CNS infection, iodine deficiency and fetal alcohol exposure. Adults with ID die much earlier than the general population: in England's LeDeR data, those with severe or profound ID died at a median age of about 58, versus 82 overall. Many deaths are avoidable, from pneumonia (aspiration), epilepsy, sepsis, constipation complications and cancers diagnosed late. Common co-morbidities: Epilepsy (about 22%, versus 1% in the general population; the primary cause in about 16% of deaths); Dysphagia and aspiration; Constipation (leading to obstruction or volvulus); GORD; Sensory impairment (vision and hearing); Obesity or underweight; Osteoporosis; Thyroid disease and early dementia in Down syndrome; Mental illness and challenging behaviour; Dental disease; Polypharmacy, including antipsychotic overuse; Key concepts: Diagnostic overshadowing: attributing symptoms or behaviour change to the disability rather than to illness or pain. Look for pain, constipation, infection, dental abscess or reflux; Reasonable adjustments: longer appointments, easy-read information, a quiet space, the carer present, desensitisation, a hospital passport, flagging on records; Capacity and consent: assume capacity, support decisions, best interests if lacking, and involve family. DNACPR must never be based on disability alone; Proactive care: Annual health check (weight, BP, vision and hearing, dental, epilepsy review, medication review, bowels, swallowing, cancer screening, vaccines, thyroid in Down syndrome); A health action plan; Screening for abuse; Positive behaviour support before medication for challenging behaviour (STOMP: stop over-medication with psychotropics); Transition from paediatric services;",
age: "Adults (transition from adolescence)", specs: ["medicine","psych","ph"],
keywords: ["intellectual disability","learning disability adults","annual health check","diagnostic overshadowing","reasonable adjustments","LeDeR","premature mortality intellectual disability","epilepsy intellectual disability","challenging behaviour","STOMP antipsychotics","hospital passport","capacity and consent"],
related: ["devdelay-child","down-child","fragile-x-syndrome","epilepsy-adult","aspiration-pneumonia","constipation-adult","informed-consent","antipsychotic-adverse-effects","pain-assessment","autism-spectrum-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adults with intellectual disability die decades earlier, often avoidably (pneumonia, epilepsy, constipation, late cancer) — beware diagnostic overshadowing, make reasonable adjustments, do annual health checks and avoid psychotropic over-medication.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gap</h4><p>~24 years earlier.</p></div>
<div><h4>Epilepsy</h4><p>~22%.</p></div>
<div><h4>Overshadowing</h4><p>Look for pain.</p></div>
<div><h4>Adjust</h4><p>Time, easy-read.</p></div>
<div><h4>Annual check</h4><p>Proactive care.</p></div>
<div><h4>STOMP</h4><p>Limit antipsychotics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Adults with intellectual disability in Bhutan are mostly cared for by families with limited specialist support — use every contact for a mini health check (weight, teeth, bowels, seizures, swallowing, medicines) and link families with disability services and the Ability Bhutan Society ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Health inequalities are large and avoidable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Varied aetiologies; communication barriers delay recognition of illness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Health check content and effectiveness.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Behaviour change may be the only sign of illness or pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain, constipation, infection, reflux, dental disease, seizures, mental illness, abuse.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Targeted to presentation; desensitise for procedures.</li><li>Annual bloods per health check (thyroid in Down syndrome).</li></ul>
` },

{ id: "staging", title: "Health check tool", html: `
<p>Tick items: the tool lists annual check actions.</p>
<div class="calc" data-calc="idhccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reasonable adjustments.${r(1)}</li><li>Treat co-morbidities proactively.${r(2)}</li><li>Behaviour support before drugs.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("lactulose")}; ${dr("senna")}; ${dr("calcium_vitd")}; review antipsychotics ${dr("risperidone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Down syndrome: thyroid, early Alzheimer's, cardiac, atlanto-axial.</li><li>Women: menstrual and contraceptive care, screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New aggression in non-verbal adult", "Look for pain, constipation, dental abscess"],["Needs blood test, very anxious", "Desensitise, topical anaesthetic, carer"],["Family asks DNACPR because of disability", "Decision must rest on clinical factors"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, SUDEP, bowel obstruction, late cancer diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual health check and health action plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Behaviour change in adult with ID", [F.s("Avoid overshadowing"), F.a, F.d("Physical cause found?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("Mental health/behaviour support")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming disability", "Missed illness", "Examine"],["Antipsychotics for behaviour", "Harm", "Behaviour support first"],["Talking only to carer", "Disempowering", "Address patient"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic overshadowing?", "Attributing symptoms to the disability.")}
${qa("Intern/MO", "Epilepsy prevalence in ID?", "About 22%.")}
${qa("Specialist", "STOMP?", "Stop over-medication with psychotropics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">King's College London. Severe intellectual disability: dying 24 years younger (via search summary). <a href="https://www.kcl.ac.uk/news/people-with-severe-intellectual-disability-are-dying-24-years-younger-than-the-general-population" target="_blank" rel="noopener">KCL</a></li>
<li id="ref-2">University of Bristol. Epilepsy and earlier deaths in intellectual disability (2025) (via search summary). <a href="https://www.bristol.ac.uk/news/2025/december/epilepsy-can-lead-to-earlier-deaths-in-people-with-intellectual-disabilities-study-shows.html" target="_blank" rel="noopener">Bristol</a></li>
<li id="ref-3">Mortality in adults with intellectual disability (PMC4940652) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4940652" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mortality gap, epilepsy figures, amenable deaths", "<span class='warn'>Search summary</span>", "LeDeR studies"],["Overshadowing, adjustments, STOMP, health check", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "idhccalc"]], "qc")}
` }
]
});
