/* Hyperekplexia (startle disease) — NEW (batch N-433, 22 Dec 2026). Related: neoseizure-child, floppy-infant, epilepsy-child, apnoea-child, cerebral-palsy, tetanus-adult, spasticity-management, devdelay-child, genetic-counselling, dystonia. Sources (search summaries): hyperekplexia reviews and series (PMC7174104, PMC5288664, PMC7745309, PMC3895786, PMC1757896 — GLRA1 as major gene with GLRB and SLC6A5, about 40% genetically unexplained, clonazepam first line and most effective, 85.7% good response in a GLRA1 series, treatment of choice for hypertonia and apnoeic episodes though stiffness may persist, other antiepileptic drugs used, no large trials); hyperekplexia: treatment of a severe phenotype and review of the literature (Can J Neurol Sci — sedation at 0.1 mg/kg/day, stabilisation on two benzodiazepines at lower doses); Neurol Sci 10.1007/s10072-021-05493-8. Glycinergic mechanism, the newborn picture with nose-tap startle and life-threatening tonic apnoea, misdiagnosis as seizures or tetanus, the Vigevano manoeuvre, later gait and fall pattern, normal EEG during attacks, differential and practical management recalled, marked. Calculator: hypercalc2. */
registerPage({
id: "hyperekplexia",
title: "Hyperekplexia (startle disease)",
subtitle: "Reviews and case series (via search summary): GLRA1 is the major pathogenic gene of hereditary hyperekplexia, but variants in GLRB and SLC6A5 also cause it, and about 40% of patients have no genetic finding; clonazepam is treated as first line and described as the main and most effective treatment, with a GLRA1 case series finding 60 of 70 cases (85.7%) showed a good response; clonazepam is the treatment of choice for hypertonia and apnoeic episodes, though it may not influence the degree of stiffness significantly; a severe-phenotype case report found that escalating to 0.1 mg/kg/day left the infant too sedated to feed, and the patient was stabilised on a combination of two benzodiazepines at lower doses; antiepileptic drugs including carbamazepine, phenytoin, valproate and vigabatrin have also been used; given the rarity of the condition there are no large trials addressing its most effective management. Recalled: a disorder of glycinergic inhibition in the brainstem and spinal cord, so the normal startle reflex is not damped; the classic newborn presents with generalised stiffness from birth that disappears in sleep, an exaggerated startle to noise, touch (especially tapping the tip of the nose, which reliably provokes it) or sudden movement, and — the dangerous feature — prolonged tonic spasms during which the baby cannot breathe, causing apnoea, cyanosis and occasionally sudden death; the babies are often misdiagnosed as having neonatal seizures or tetanus and treated with antiseizure drugs that do not help; the key bedside manoeuvre is the Vigevano manoeuvre — flexing the head and legs towards the trunk, which breaks a prolonged spasm and can be life-saving, and every parent should be taught it before discharge; other features — hypnagogic myoclonus, hesitant gait and frequent falls \"like a felled tree\" without loss of consciousness in older children and adults, hernias from raised intra-abdominal pressure, and congenital hip dislocation; EEG during an attack is normal, which distinguishes it from epilepsy; stiffness usually improves in the first year, leaving excessive startle and falls; differential — neonatal seizures, tetanus, stiff person syndrome, startle epilepsy, hereditary startle from brainstem lesions, drug withdrawal; management — clonazepam as first line, careful dosing to avoid sedation and feeding difficulty, teaching the Vigevano manoeuvre, apnoea monitoring at home in the first months, physiotherapy, and genetic counselling.",
age: "Newborns, children and adults", specs: ["neuro","paeds","neo"],
keywords: ["hyperekplexia","startle disease","stiff newborn","exaggerated startle baby","nose tap startle","apnoea with stiffness newborn","vigevano manoeuvre","glra1"],
related: ["neoseizure-child","floppy-infant","epilepsy-child","apnoea-child","cerebral-palsy","tetanus-adult","spasticity-management","devdelay-child","genetic-counselling","dystonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn who is stiff while awake but relaxes in sleep, startles violently when the tip of the nose is tapped, and goes into prolonged tonic spasms during which breathing stops has hyperekplexia, not neonatal seizures — the EEG is normal in an attack; clonazepam is first-line treatment, and every parent must be taught the Vigevano manoeuvre, flexing the head and legs towards the trunk, which breaks a spasm and can prevent death from apnoea.${r(1,2)}</p>
<div class="glance">
<div><h4>Awake</h4><p>Stiff.</p></div>
<div><h4>Asleep</h4><p>Relaxed.</p></div>
<div><h4>Test</h4><p>Tap the nose.</p></div>
<div><h4>Danger</h4><p>Apnoeic spasm.</p></div>
<div><h4>Drug</h4><p>Clonazepam.</p></div>
<div><h4>Rescue</h4><p>Vigevano manoeuvre.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a stiff newborn with spasms is often treated as tetanus or neonatal seizures — tap the nose and watch, and check whether the stiffness disappears in sleep. Teach the parents the Vigevano manoeuvre before discharge and show them how to position the baby. Clonazepam is the treatment; if unavailable, ${dr("diazepam")} may be used under specialist advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; GLRA1 commonest, about 40% genetically unexplained ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Glycine receptor or transporter defects reduce inhibitory glycinergic signalling in the brainstem and spinal cord, so startle responses are not damped and spread into sustained tonic contraction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best drug after clonazepam; no large trials exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Generalised stiffness when awake, resolving in sleep.</li><li>Exaggerated startle to noise, touch or a tap on the nose.</li><li>Prolonged tonic spasms with apnoea and cyanosis; later, falls without loss of consciousness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Neonatal seizures", "EEG abnormal during events"],["Tetanus", "Trismus, wound, no sleep relaxation, no nose-tap response"],["Startle epilepsy", "EEG discharges; usually in damaged brains"],["Stiff person syndrome", "Adults, GAD antibodies"],["Drug withdrawal in the newborn", "Maternal history, other signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical nose-tap test; observation of stiffness in sleep.</li><li>EEG during an episode (normal).</li><li>GLRA1, GLRB and SLC6A5 testing; apnoea monitoring.</li></ul>
` },

{ id: "staging", title: "Hyperekplexia tool", html: `
<p>Enter age and weight: the tool sets out drug treatment and the rescue manoeuvre.</p>
<div class="calc" data-calc="hypercalc2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Clonazepam first line; increase slowly to avoid sedation and feeding difficulty.${r(1,2)}</li><li>Teach the Vigevano manoeuvre to all carers before discharge.</li><li>Home apnoea monitoring in the first months; resuscitation training.</li><li>Physiotherapy; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Where clonazepam alone causes sedation, lower doses of two benzodiazepines have been used.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: highest risk of death from apnoeic spasms.</li><li>Older children and adults: falls "like a felled tree" — head protection and gait therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Prolonged spasm with apnoea", "Vigevano manoeuvre at once; support breathing"],["Too sedated to feed", "Reduce the dose; consider a combination at lower doses"],["Recurrent falls in an adult", "Review drug dose; physiotherapy and protection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Apnoea and sudden death in infancy, injuries from falls, hernias, hip dislocation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly in early infancy, then 6-monthly; stiffness usually improves after the first year.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stiff newborn with exaggerated startle", [F.s("Tap the nose; observe during sleep; EEG in an episode"), F.a, F.d("Startle provoked, stiffness absent in sleep, EEG normal?"), F.b([["Yes", F.e("Hyperekplexia: clonazepam, Vigevano manoeuvre, gene testing")], ["No", F.e("Treat as neonatal seizures, tetanus or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as epilepsy", "No benefit, diagnosis delayed", "EEG is normal during attacks"],["Not teaching the manoeuvre", "Avoidable death", "Teach every carer before discharge"],["Pushing the clonazepam dose", "Sedation and poor feeding", "Titrate slowly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which neurotransmitter system?", "Glycinergic inhibition.")}
${qa("Intern/MO", "Bedside test?", "Tapping the tip of the nose provokes startle.")}
${qa("Specialist", "Rescue manoeuvre?", "The Vigevano manoeuvre — flexing the head and legs towards the trunk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hyperekplexia review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7174104" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hyperekplexia: treatment of a severe phenotype and review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5288664" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes, clonazepam response rates, dosing caution, other drugs", "<span class='warn'>Search summary</span>", "Reviews/series"],["Newborn picture, nose-tap sign, Vigevano manoeuvre, EEG, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hypercalc2"]], "qc")}
` }
]
});
