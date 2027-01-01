/* Molybdenum cofactor deficiency — NEW (batch N-434, 22 Dec 2026). Related: neoseizure-child, xanthinuria, inborn-errors-metabolism, nonketotic-hyperglycinaemia, developmental-epileptic-encephalopathies, microcephaly-macrocephaly, epilepsy-child, devdelay-child, congenital-cataract, genetic-counselling. Sources (search summaries): Increased survival in patients with molybdenum cofactor deficiency type A treated with cyclic pyranopterin monophosphate, J Inherit Metab Dis 2025 (PMC11936520 — higher survival, oral feeding and walking in some, better outcomes when started within 14 days, generally well tolerated); Early neonatal fosdenopterin treatment for MoCD type A, 2025 (PMC12112480 — prenatal diagnosis, early delivery, residual injury); NICE evidence documents for fosdenopterin (pre-treatment brain damage; urinary S-sulphocysteine reduction); FDA approval reporting. Cofactor biochemistry and the three genetic types, the sulphite mechanism, the neonatal presentation and its misdiagnosis, the low urate and fresh-urine sulphite dipstick clues, distinction from isolated sulphite oxidase deficiency, MRI evolution and management recalled, marked. Calculator: mocdcalc. */
registerPage({
id: "molybdenum-cofactor-deficiency",
title: "Molybdenum cofactor deficiency",
subtitle: "Studies and regulatory reviews (via search summary): a 2025 study compared treated type A patients (fosdenopterin or recombinant cyclic pyranopterin monophosphate) with untreated patients and found the treated group had higher survival, with some able to feed orally and achieve milestones including walking; starting treatment within 14 days of birth appeared to give better outcomes than starting later, and treatment was generally well tolerated; a 2025 case report of a prenatally diagnosed infant described early delivery and immediate fosdenopterin controlling seizures and halting progression, but with residual injury suggesting that prenatal intervention is needed to optimise outcomes; in three studies fosdenopterin treatment was associated with a marked reduction in urinary S-sulphocysteine, a toxic substance associated with neurological damage; a UK clinical expert noted that brain damage can occur before treatment, so long-term symptoms may occur regardless of treatment. Recalled: an autosomal recessive defect in the synthesis of the molybdenum cofactor needed by sulphite oxidase, xanthine dehydrogenase and aldehyde oxidase; type A (MOCS1) is the form treatable with fosdenopterin, while type B (MOCS2) and type C (GPHN) have no replacement therapy; the damage comes from sulphite, which accumulates because sulphite oxidase cannot work; the classic newborn presents within the first days with intractable seizures, feeding difficulty, exaggerated startle, high-pitched cry and progressive encephalopathy, often initially called hypoxic-ischaemic encephalopathy, and later develops severe spasticity, microcephaly, profound developmental impairment and dislocated lenses (ectopia lentis) in survivors; the cheap bedside clues are a very low or undetectable serum urate (because xanthine dehydrogenase also fails) and a positive urine sulphite dipstick, which must be done on fresh urine at the cot side because sulphite degrades quickly — a low urate in an encephalopathic newborn should prompt this test immediately; confirmation is raised urinary S-sulphocysteine, xanthine and hypoxanthine with low urate, then MOCS1, MOCS2 or GPHN sequencing; isolated sulphite oxidase deficiency (SUOX) looks identical but has a normal urate; MRI shows early diffuse oedema then cystic white matter change and severe atrophy; treatment — fosdenopterin as early as possible in type A, which is why rapid diagnosis matters, with supportive seizure management, feeding support, spasticity care and palliative planning in untreatable forms; prenatal diagnosis and planned early delivery with immediate treatment give the best reported outcomes.",
age: "Newborns and infants", specs: ["neo","neuro","paeds"],
keywords: ["molybdenum cofactor deficiency","sulphite oxidase deficiency","fosdenopterin","low uric acid newborn seizures","urine sulphite test","s-sulphocysteine","intractable neonatal seizures","ectopia lentis infant"],
related: ["neoseizure-child","xanthinuria","inborn-errors-metabolism","nonketotic-hyperglycinaemia","developmental-epileptic-encephalopathies","microcephaly-macrocephaly","epilepsy-child","devdelay-child","congenital-cataract","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with intractable seizures, exaggerated startle and encephalopathy that is being treated as birth asphyxia should have a serum urate measured: a very low or undetectable urate points to molybdenum cofactor deficiency, and a sulphite dipstick on fresh urine at the cot side supports it within minutes; type A can be treated with fosdenopterin, and since outcomes are far better when treatment starts within the first two weeks — best of all after prenatal diagnosis — speed of diagnosis is everything.${r(1,2)}</p>
<div class="glance">
<div><h4>Newborn</h4><p>Fits, startles.</p></div>
<div><h4>Urate</h4><p>Very low.</p></div>
<div><h4>Urine</h4><p>Sulphite positive.</p></div>
<div><h4>Type A</h4><p>Treatable.</p></div>
<div><h4>Timing</h4><p>Within 14 days.</p></div>
<div><h4>Eyes</h4><p>Lens dislocation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, add serum urate to the first blood tests of any encephalopathic newborn with seizures — it costs little and an undetectable result changes the diagnosis completely. Fosdenopterin is not available locally, so confirmation and treatment need urgent referral; meanwhile treat seizures, support feeding, and counsel the family honestly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; types A, B and C, with only type A treatable (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Without the molybdenum cofactor, sulphite oxidase cannot detoxify sulphite, which destroys neurons; xanthine dehydrogenase also fails, which is why urate is very low.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How much injury treatment can prevent once it has begun.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Intractable seizures from the first days; feeding difficulty, high-pitched cry.</li><li>Exaggerated startle, progressive encephalopathy, later severe spasticity and microcephaly.</li><li>Dislocated lenses in survivors.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hypoxic-ischaemic encephalopathy", "Birth events; normal urate"],["Isolated sulphite oxidase deficiency", "Identical picture but normal urate"],["Nonketotic hyperglycinaemia", "Raised CSF glycine and ratio"],["Pyridoxine-dependent epilepsy", "Seizures respond to pyridoxine"],["Neonatal sepsis", "Positive cultures, responds to antibiotics"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum urate (very low); fresh urine sulphite dipstick at the cot side.</li><li>Urinary S-sulphocysteine, xanthine and hypoxanthine.</li><li>MOCS1, MOCS2 and GPHN sequencing; MRI and EEG.</li></ul>
` },

{ id: "staging", title: "Molybdenum cofactor deficiency tool", html: `
<p>Enter urate and age in days: the tool guides urgent testing and treatment.</p>
<div class="calc" data-calc="mocdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fosdenopterin as early as possible in type A — days matter.${r(1,2)}</li><li>Seizure treatment; trial pyridoxine while awaiting results.</li><li>Feeding support, spasticity care, ophthalmology review.</li><li>Palliative planning in type B and C; prenatal diagnosis for future pregnancies.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Only type A has replacement therapy; diagnosis must therefore specify the gene.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Prenatally diagnosed pregnancies: plan delivery and immediate treatment.</li><li>Siblings: test at birth.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Encephalopathic newborn, no birth asphyxia", "Check urate and urine sulphite at once"],["Sulphite dipstick negative but suspicion high", "Repeat on fresh urine — sulphite degrades quickly"],["Type B or C confirmed", "Supportive and palliative care; counselling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Refractory epilepsy, profound disability, lens dislocation, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent in infancy; then multidisciplinary review with ophthalmology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with intractable seizures and encephalopathy", [F.s("Serum urate; fresh urine sulphite dipstick"), F.a, F.d("Urate very low with positive sulphite?"), F.b([["Yes", F.e("Molybdenum cofactor deficiency: urgent genotype; fosdenopterin if type A")], ["No", F.e("Other neonatal encephalopathies; consider isolated sulphite oxidase deficiency")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not measuring urate", "Treatable disease missed", "Add it to first-line tests"],["Sending urine to the laboratory later", "False negative", "Dipstick fresh urine at the cot side"],["Assuming all forms are treatable", "False expectations", "Only type A responds to fosdenopterin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which simple blood test is the clue?", "Serum urate — very low.")}
${qa("Intern/MO", "Which toxin causes the damage?", "Sulphite.")}
${qa("Specialist", "Which type is treatable and with what?", "Type A (MOCS1), with fosdenopterin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Increased survival in MoCD type A treated with cyclic pyranopterin monophosphate (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11936520/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Early neonatal fosdenopterin treatment for MoCD type A (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12112480/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fosdenopterin survival and timing data, S-sulphocysteine, pre-treatment damage", "<span class='warn'>Search summary</span>", "2025 studies/NICE"],["Biochemistry and types, presentation, urate and sulphite clues, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mocdcalc"]], "qc")}
` }
]
});
