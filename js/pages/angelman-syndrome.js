/* Angelman syndrome — NEW (batch N-169, 22 Dec 2026). Related: prader-willi-syndrome, devdelay-child, epilepsy-child, cerebral-palsy, adhd-autism-child, sleep-problems-child, fragile-x-syndrome, constipation-child. Sources (search summaries): GeneReviews Angelman syndrome (NBK1144): diagnosis by consensus clinical criteria and/or molecular test showing deficient maternal UBE3A; 4 mechanisms (deletion, UPD, imprinting defect, UBE3A variant) with different recurrence risks; methylation detects deletion, UPD, imprinting defect; then UBE3A sequencing. HEE Genomics Education: severe learning disability, seizures with characteristic EEG, ataxic gait, happy excitable demeanour. Duis et al. standards of care consensus (Angelman Syndrome Foundation 2025 PDF): seizures frequent; ketogenic/LGIT diet, sleep assessment, constipation, early intervention. Natural history: 71% deletion, 11% UBE3A; ~90% seizures; molecular testing positive 80–90%. Valproate/clobazam/levetiracetam choices, avoidance of carbamazepine, AAC, antisense trials recalled, marked. Calculator: ascheck. */
registerPage({
id: "angelman-syndrome",
title: "Angelman syndrome",
subtitle: "Angelman syndrome is caused by loss of the maternal UBE3A gene on chromosome 15q11–q13. It causes severe developmental delay with minimal speech, an ataxic gait, a happy, excitable manner with frequent laughter, seizures (about 90%) with a typical EEG, microcephaly and sleep problems. DNA methylation testing is the first test. Management covers seizures, sleep, feeding, communication and mobility. Recurrence risk depends on the genetic mechanism.",
age: "Children (lifelong)", specs: ["paeds","neuro"],
keywords: ["Angelman syndrome","UBE3A","15q11-q13 deletion","happy puppet","ataxia laughter seizures","methylation test 15q","imprinting disorder","severe speech impairment"],
related: ["prader-willi-syndrome","devdelay-child","epilepsy-child","adhd-autism-child","sleep-problems-child","fragile-x-syndrome","constipation-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Loss of maternal UBE3A;${r(1)} severe delay, absent speech, ataxia, happy demeanour, seizures (~90%);${r(2,3)} methylation testing first, then UBE3A sequencing.${r(1)}</p>
<div class="glance">
<div><h4>Speech</h4><p>Minimal/absent.</p></div>
<div><h4>Gait</h4><p>Ataxic, jerky.</p></div>
<div><h4>Behaviour</h4><p>Happy, laughter.</p></div>
<div><h4>Seizures</h4><p>~90%.</p></div>
<div><h4>Test</h4><p>Methylation.</p></div>
<div><h4>Sleep</h4><p>Major problem.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Genetic testing is sent abroad via JDWNRH; EEG is available there ${LB.loc()}. Families need early intervention, communication aids and seizure plans; link with community-based rehabilitation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence about 1 in 12 000–20 000; Prader–Willi syndrome involves the same region (paternal loss) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Normal at birth; delay evident by 6–12 months; microcephaly by 2 years.</li><li>Severe intellectual disability; receptive skills better than expressive.</li><li>Ataxia, tremor, hand-flapping, fascination with water.</li><li>Seizures from 1–3 years; characteristic EEG.${r(3)}</li><li>Sleep disturbance, feeding problems, constipation, scoliosis, strabismus; hypopigmentation with deletions.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment evidence is limited and consensus-based.${r(3)}</p>
` },

{ id: "presentation", title: "Genetic mechanisms", html: `
${tbl(["Mechanism", "Share", "Recurrence"], [["Maternal 15q11–q13 deletion", "~70%", "Low (&lt; 1%)"],["Paternal UPD", "~2–7%", "Low"],["Imprinting defect", "~3–5%", "Up to 50% if IC deletion"],["UBE3A pathogenic variant", "~11%", "Up to 50% if mother carries"]])}
<p>${LB.exp()}${r(1)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Rett syndrome, Pitt–Hopkins, Mowat–Wilson, cerebral palsy, autism, mitochondrial disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DNA methylation analysis of 15q11 (detects ~80%).${r(1)}</li><li>If normal: UBE3A sequencing; microarray to size deletion.</li><li>EEG; genetic counselling for recurrence.</li></ul>
` },

{ id: "staging", title: "Angelman features checklist", html: `
<p>Tick features: the tool suggests testing order.</p>
<div class="calc" data-calc="ascheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Seizures: broad-spectrum antiseizure drugs (levetiracetam, valproate, clobazam); avoid carbamazepine/vigabatrin which can worsen ${LB.exp()}; ketogenic/LGIT diet.${r(3)}</li><li>Sleep: hygiene, melatonin.${r(3)}</li><li>Communication (AAC), physio, OT, feeding support, constipation care.</li><li>Scoliosis and eye surveillance.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("levetiracetam")}; ${dr("valproate")}; clobazam (plain text); melatonin (plain text); ${dr("lactulose")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: seizures may improve; sleep, obesity, scoliosis, mobility decline.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Toddler with delay, laughter, ataxia", "Methylation test"],["Methylation normal, strong suspicion", "UBE3A sequencing"],["Non-convulsive status (more drowsy, ataxic)", "EEG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Status epilepticus, injury, aspiration, scoliosis, obesity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology, developmental, ophthalmology, orthopaedics; family support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe delay + seizures + happy demeanour", [F.s("Methylation 15q11"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("Deletion/UPD/IC — counsel")], ["No", F.e("UBE3A sequencing; consider Rett etc.")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as cerebral palsy", "Missed diagnosis, counselling", "Test"],["Carbamazepine for seizures", "Worse seizures", "Broad-spectrum ASM"],["Assuming no understanding", "Neglect of communication", "AAC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene involved?", "Maternal UBE3A.")}
${qa("Intern/MO", "First genetic test?", "DNA methylation analysis of 15q11–q13.")}
${qa("Specialist", "Which mechanism carries high recurrence?", "Maternal UBE3A variant or imprinting centre deletion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Angelman syndrome (NBK1144) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1144/" target="_blank" rel="noopener">GeneReviews</a></li>
<li id="ref-2">HEE Genomics Education. Angelman syndrome (via search summary). <a href="https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/angelman-syndrome/" target="_blank" rel="noopener">HEE</a></li>
<li id="ref-3">Duis J, et al. Standards of care for Angelman syndrome (via search summary). <a href="https://angelman.org/wp-content/uploads/2025/01/standards-of-care-for-angelman-syndrome.pdf" target="_blank" rel="noopener">ASF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanisms, testing, features, care", "<span class='warn'>Search summary</span>", "GeneReviews/consensus"],["Drug avoidances, mechanism %", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ascheck"]], "qc")}
` }
]
});
