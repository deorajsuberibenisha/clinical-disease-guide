/* Biotin–thiamine-responsive basal ganglia disease — NEW (batch N-437, 22 Dec 2026). Related: inborn-errors-metabolism, dystonia, mitochondrial-disease, stroke-child, epilepsy-child, glut1-deficiency, nonketotic-hyperglycinaemia, developmental-epileptic-encephalopathies, devdelay-child, genetic-counselling. Sources (search summaries): GeneReviews Biotin-thiamine-responsive basal ganglia disease NBK169615 (oral biotin 5–10 mg/kg/day and thiamine up to 40 mg/kg/day to a maximum of 1500 mg daily, started as early as possible and continued lifelong, doubled and given intravenously during decompensations, partial or complete improvement within days in childhood and adult presentations, poor outcome in most infantile presentations); PMC3691666 (18-case series — crisis frequency and treatment delay influenced outcome, biotin alone insufficient, hence the renaming); PMC8281341 (largest Chinese cohort — thiamine indispensable, combination not superior to thiamine alone, lactate and oxidative phosphorylation markers, brainstem involvement in fatal cases); PubMed 24957181 (whole-blood thiamine for monitoring); PMC10478457 Kuwait series; MedlinePlus Genetics. The transporter genetics, the subacute encephalopathy presentation and triggers, the characteristic MRI and the argument for immediate empirical treatment, the differential, and the rules on never stopping treatment, raising the dose in illness and testing relatives recalled, marked. Calculator: btbgdcalc. */
registerPage({
id: "biotin-thiamine-responsive-basal-ganglia",
title: "Biotin–thiamine-responsive basal ganglia disease",
subtitle: "GeneReviews and cohort reviews (via search summary): oral biotin at 5–10 mg/kg/day and thiamine at up to 40 mg/kg/day with a maximum of 1500 mg daily are given as early in the disease course as possible and are continued lifelong, and during acute decompensations thiamine may be increased to double the regular dose and given intravenously; prompt administration of biotin and thiamine early in the disease course results in partial or complete improvement within days in the childhood and adult presentations, but most with the infantile presentation have had poor outcome; in an 18-case series the frequency of acute crises and delay in diagnosis and initiation of treatment significantly influenced the outcome, and biotin alone could not prevent the recurrence of crises in some patients, which is why the name was changed to include thiamine; the largest Chinese cohort review concluded that thiamine supplementation is indispensable and that the combination of biotin and thiamine is not superior to thiamine alone, while other reviews describe both as essential; elevated lactate in blood and cerebrospinal fluid and abnormal oxidative phosphorylation activity in muscle or skin usually correlated with infantile phenotypes and indicated poor outcome, and brainstem involvement on MRI was more common in fatal cases; whole-blood thiamine quantification has been proposed as a useful method for treatment monitoring. Recalled: an autosomal recessive disorder of the thiamine transporter 2 encoded by SLC19A3; the classic childhood presentation is a subacute encephalopathy over days, usually after a febrile illness or minor trauma, with confusion, vomiting, dysarthria, dysphagia, external ophthalmoplegia, then dystonia, rigidity, seizures and in severe cases quadriparesis and coma; the MRI is highly characteristic and is the key to the diagnosis — bilateral symmetrical swelling and signal change in the caudate nuclei and putamina, often with cortical and infratentorial involvement, which in the right clinical setting should prompt immediate empirical treatment rather than waiting for genetics; this is the crucial practical point — every child with an unexplained subacute encephalopathy and bilateral basal ganglia changes should be started on high-dose biotin and thiamine at once, because days of delay decide whether recovery is complete or disability is permanent; untreated, crises recur with stepwise deterioration and death; differential includes Leigh syndrome, Wilson disease, methylmalonic acidaemia, Japanese encephalitis and other infectious encephalitis, and thiamine deficiency itself; other practical points are that treatment must not be stopped even when the child is well, dose must rise during febrile illness or before surgery, and family members should be tested since presymptomatic treatment can prevent the first crisis.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["biotin thiamine responsive basal ganglia disease","slc19a3","thiamine transporter 2 deficiency","bilateral basal ganglia signal change child","subacute encephalopathy after fever","treatable encephalopathy","high dose biotin thiamine","caudate and putamen lesions"],
related: ["inborn-errors-metabolism","dystonia","mitochondrial-disease","stroke-child","epilepsy-child","glut1-deficiency","nonketotic-hyperglycinaemia","developmental-epileptic-encephalopathies","devdelay-child","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who becomes confused, dysarthric and dystonic over days after a fever, with bilateral symmetrical swelling of the caudate nuclei and putamina on MRI, should be started on high-dose biotin and thiamine immediately — not after genetic confirmation; improvement follows within days when treatment is early, delay converts a reversible illness into permanent disability, and treatment is lifelong with higher doses during any febrile illness.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Fever, injury.</p></div>
<div><h4>Days</h4><p>Confusion, dystonia.</p></div>
<div><h4>MRI</h4><p>Both basal ganglia.</p></div>
<div><h4>Act</h4><p>Treat at once.</p></div>
<div><h4>Dose</h4><p>High, lifelong.</p></div>
<div><h4>Illness</h4><p>Double it.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, this is one of the few treatable causes of childhood encephalopathy and both drugs are cheap and available. Any child with unexplained subacute encephalopathy and bilateral basal ganglia changes should receive high-dose biotin and ${dr("thiamine")} the same day, before genetic confirmation, which may take months. Give the family a written sick-day plan to double the dose during fever ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive thiamine transporter 2 deficiency; treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SLC19A3 encodes thiamine transporter 2; its failure starves the basal ganglia of thiamine, and high doses drive residual transport and the alternative transporter.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether biotin adds anything to thiamine.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Subacute encephalopathy over days, often after fever or minor trauma.</li><li>Confusion, vomiting, dysarthria, dysphagia, ophthalmoplegia; then dystonia, rigidity, seizures.</li><li>Recurrent crises with stepwise deterioration if untreated.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Leigh syndrome", "Brainstem lesions, lactate; poor response to vitamins"],["Wilson disease", "Low caeruloplasmin, Kayser–Fleischer rings"],["Methylmalonic acidaemia", "Acidosis, organic acids"],["Infectious encephalitis", "Fever, cerebrospinal fluid pleocytosis, serology"],["Thiamine deficiency", "Dietary history; responds to thiamine alone"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urgent MRI brain.</li><li>SLC19A3 sequencing; blood and cerebrospinal fluid lactate.</li><li>Whole-blood thiamine for monitoring where available.</li></ul>
` },

{ id: "staging", title: "Biotin–thiamine tool", html: `
<p>Enter weight and age: the tool calculates the biotin and thiamine doses and the crisis regimen.</p>
<div class="calc" data-calc="btbgdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Biotin 5–10 mg/kg/day and ${dr("thiamine")} up to 40 mg/kg/day (maximum 1500 mg/day), started immediately.${r(1,2)}</li><li>In crises, double the thiamine dose and give it intravenously.</li><li>Continue lifelong; never stop when well; raise the dose in febrile illness and before surgery.</li><li>Test siblings — presymptomatic treatment can prevent the first crisis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Thiamine appears indispensable; biotin is given with it in most protocols.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: outcomes are poor even with treatment; atypical early-onset phenotype.</li><li>Adults: a Wernicke-like presentation responds well to early treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diagnosis not yet confirmed", "Treat empirically — delay causes permanent damage"],["Crisis during an infection", "Double thiamine intravenously; treat the infection; watch swallowing"],["Family stops treatment because the child is well", "Explain crises recur; give a written plan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dystonia, quadriparesis, epilepsy, coma, death if untreated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly neurology with dose review, growth and a sick-day plan check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with subacute encephalopathy after fever", [F.s("Urgent MRI"), F.a, F.d("Bilateral caudate and putamen signal change?"), F.b([["Yes", F.e("Start high-dose biotin and thiamine now; send SLC19A3")], ["No", F.e("Encephalitis and other metabolic causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for genetics", "Permanent disability", "Treat empirically on the MRI"],["Stopping treatment when well", "Crises recur", "Lifelong therapy with sick-day rules"],["Not testing siblings", "Preventable first crisis", "Test and treat presymptomatically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SLC19A3.")}
${qa("Intern/MO", "Which imaging finding?", "Bilateral caudate and putamen signal change.")}
${qa("Specialist", "What is the thiamine dose ceiling?", "Up to 40 mg/kg/day, maximum 1500 mg daily.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Biotin-thiamine-responsive basal ganglia disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK169615/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Biotin-responsive basal ganglia disease should be renamed biotin-thiamine-responsive (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3691666/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Doses and crisis regimen, outcome by age, thiamine versus biotin, monitoring", "<span class='warn'>Search summary</span>", "GeneReviews/cohorts"],["Presentation and triggers, MRI pattern and empirical treatment argument, sick-day and sibling rules", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "btbgdcalc"]], "qc")}
` }
]
});
