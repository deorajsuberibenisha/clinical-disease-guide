/* Inguinal hernia in children — NEW (batch N-203, 22 Dec 2026). Related: hernia-adult, hydrocele-varicocele, undescended-testis-child, testicular-torsion, acute-abdomen-child, preterm-child, abdominal-wall-child, intuss-child, differences-sex-development, neonatal-transport. Sources (search summaries): Jancelewicz T, et al. AAP clinical report on inguinal hernia management (Pediatrics 2023; MDedge/Hospitalist coverage; EurekAlert Sept 2023): moderate-quality evidence favouring deferring repair in preterm infants until after NICU discharge — lower respiratory risk without more incarceration/reoperation; pre-discharge advocates cite incarceration up to 35%, often in first week; ~40% repaired before discharge (multi-institution analysis); contralateral exploration contested. 2025 meta-analysis (PMC12435600; 10 studies, 4,253 preterm infants): early repair reduces incarceration but more respiratory complications and recurrence. 2023 cohort (PMC10172032; 149 infants): post-discharge repair lower recurrence and respiratory insufficiency. Le Bonheur management; PMC7538232; EJSUR article. Incidence, right-sided, bilateral 10%, prompt elective repair in term infants, taxis then repair 24–48 h, girls ovary/AIS, hydrocele observation to 1–2 years, laparoscopic option recalled, marked. Calculator: ihchild. */
registerPage({
id: "inguinal-hernia-child",
title: "Inguinal hernia in children",
subtitle: "Paediatric inguinal hernias are indirect, through a patent processus vaginalis. They affect 1–5% of term infants and up to 30% of extremely preterm infants, are commoner in boys and on the right, and are bilateral in 10%. They present as an intermittent groin or scrotal swelling that appears with crying or straining and reduces. Diagnosis is clinical (a smartphone photo from parents helps). Distinguish from hydrocele (transilluminates, non-reducible, communicating hydroceles fluctuate), undescended testis and lymph node. Incarceration risk is highest in infants (up to 30% under 6 months), and can cause bowel ischaemia, testicular infarction or ovarian torsion (an ovary in a girl's hernia). Repair all paediatric inguinal hernias electively and promptly once diagnosed, because they do not resolve. For preterm infants in NICU, AAP 2023 found moderate-quality evidence that deferring repair until after NICU discharge lowers respiratory complications without increasing incarceration. An incarcerated hernia needs analgesia and manual reduction (taxis), then repair within 24–48 hours. Irreducible or strangulated hernias need emergency surgery.",
age: "Infants and children", specs: ["surg","paeds","neo"],
keywords: ["inguinal hernia child","paediatric inguinal hernia","patent processus vaginalis","incarcerated hernia infant","preterm hernia repair timing","herniotomy","groin swelling child","hydrocele vs hernia","taxis reduction","contralateral exploration","laparoscopic hernia repair child","ovary in hernia"],
related: ["hernia-adult","undescended-testis-child","testicular-torsion","acute-abdomen-child","preterm-child","abdominal-wall-child","intuss-child","differences-sex-development"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Preterm infants: deferring repair until after NICU discharge reduces respiratory risk without more incarceration (AAP);${r(1)} early repair reduces incarceration but increases respiratory complications/recurrence;${r(2)} contralateral exploration contested.${r(1)}</p>
<div class="glance">
<div><h4>Type</h4><p>Indirect.</p></div>
<div><h4>Who</h4><p>Preterm boys.</p></div>
<div><h4>Sign</h4><p>Reducible lump.</p></div>
<div><h4>Repair</h4><p>Promptly.</p></div>
<div><h4>Preterm</h4><p>After NICU.</p></div>
<div><h4>Incarcerated</h4><p>Taxis → surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paediatric surgery is at JDWNRH and regional referral hospitals; refer all infant hernias promptly and teach parents the signs of incarceration (irreducible, tender, vomiting) ${LB.loc()}. Families travelling from remote areas may need earlier repair because of delayed access ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Herniotomy is one of the commonest paediatric operations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of processus vaginalis obliteration after testicular descent; wide patency → hernia, narrow → hydrocele.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing in preterm infants; contralateral exploration; open vs laparoscopic.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Groin/scrotal/labial swelling with crying, reducible; incarceration: tender, irreducible, irritable, vomiting, red skin.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hydrocele, retractile/undescended testis, lymphadenitis, torsion, femoral hernia (rare).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; US if uncertain.</li><li>Girls with bilateral hernias: consider karyotype (androgen insensitivity).</li></ul>
` },

{ id: "staging", title: "Hernia tool", html: `
<p>Enter details: the tool suggests timing and urgency.</p>
<div class="calc" data-calc="ihchild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Elective herniotomy soon after diagnosis (term infants/children).</li><li>Preterm in NICU: repair after discharge if reducible and family can monitor; earlier if incarceration episodes.${r(1,3)}</li><li>Incarcerated: analgesia/sedation, taxis; repair within 24–48 h after oedema settles.</li><li>Irreducible/strangulated: emergency surgery.</li><li>Communicating hydrocele: observe to 1–2 years.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("morphine")} (for taxis); ${dr("cefazolin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Ex-preterm: postoperative apnoea monitoring (spinal anaesthesia option).</li><li>Girls: ovary may be in sac — urgent repair if irreducible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6-week infant, irreducible tender lump, vomiting", "Emergency surgical review; taxis"],["NICU preterm with reducible hernia", "Repair after discharge (with safety-net)"],["Girl with bilateral hernias", "Check for testes/AIS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Incarceration, bowel ischaemia, testicular atrophy, recurrence, postoperative apnoea.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op review; testicular position check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Groin swelling in child", [F.s("Reducible? Transilluminates?"), F.a, F.d("Hernia?"), F.b([["Reducible", F.e("Prompt elective repair")], ["Incarcerated", F.e("Taxis → repair 24–48 h / emergency")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for resolution", "Incarceration", "Repair"],["Confusing with hydrocele", "Delay", "Examine carefully"],["Discharging after taxis without plan", "Re-incarceration", "Repair within 48 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hernia type in children?", "Indirect inguinal.")}
${qa("Intern/MO", "Highest incarceration risk age?", "Infancy (first 6 months).")}
${qa("Specialist", "Preterm NICU timing (AAP)?", "Defer until after NICU discharge (moderate evidence).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAP issues guidance on inguinal hernias (MDedge) (via search summary). <a href="https://mdedge.com/pediatrics/article/263835/gastroenterology/aap-issues-guidance-inguinal-hernias" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-2">Meta-analysis optimal timing of inguinal hernia repair in preterm infants (PMC12435600) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12435600/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Preterm hernia repair timing cohort (PMC10172032) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10172032" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Preterm deferral, incarceration figures, meta-analysis trade-offs", "<span class='warn'>Search summary</span>", "AAP/meta-analysis"],["Incidence, taxis timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ihchild"]], "qc")}
` }
]
});
