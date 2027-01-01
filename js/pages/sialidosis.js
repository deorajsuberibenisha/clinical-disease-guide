/* Sialidosis — NEW (batch N-437, 22 Dec 2026). Related: myoclonus, epilepsy-child, lysosomal-storage-disorders, inborn-errors-metabolism, gm1-gangliosidosis, niemann-pick-disease, hereditary-ataxias, alpha-mannosidosis, developmental-epileptic-encephalopathies, genetic-counselling. Sources (search summaries): MedlinePlus Genetics sialidosis (NEU1, residual activity in type I and near-absent in type II); PMC7465165 Diagnosis and management of type 1 sialidosis: clinical insights from long-term care of four unrelated patients; PMC11600752 and PMC4202095 (myoclonus in 100% of a series, cherry-red spot in 2 of 21 in a Chinese cohort, presentation as progressive myoclonic ataxia without the spot, diagnostic confirmation by NEU1 variants and reduced neuraminidase activity, differential for the cherry-red spot, diagnostic delay, treatment with trihexyphenidyl, clonazepam and levetiracetam); PMC8681143, PMC7434748. The classification as an oligosaccharidosis, preserved cognition in type I, the type II and congenital phenotypes, urinary oligosaccharide screening, the progressive myoclonic epilepsy differential, and the antiseizure drugs to use and to avoid recalled, marked. Calculator: sialcalc. */
registerPage({
id: "sialidosis",
title: "Sialidosis",
subtitle: "Reviews and case series (via search summary): sialidosis is caused by NEU1 mutations, NEU1 encoding neuraminidase 1, an enzyme found in lysosomes; people with type II, the infantile form, have mutations that severely reduce or eliminate enzyme activity, while those with type I have mutations that leave some functional enzyme; type I is also called cherry-red spot myoclonus syndrome, symptoms usually start in the teens or twenties, and it does not affect intelligence or life expectancy; myoclonus is the key feature and was present in 100% of patients in one case series, with ataxia, vision loss and macular cherry-red spots also typical, although cherry-red spots were rare in one Chinese cohort, occurring in 2 of 21 patients, and some present with progressive myoclonic ataxia without the spot; the cherry-red spot is present in less than 75% of cases of the infantile form; diagnosis is confirmed by pathogenic NEU1 mutations and reduced neuraminidase activity in cultured fibroblasts and leucocytes; differential diagnoses for a cherry-red spot include GM1 and GM2 gangliosidosis, Niemann–Pick disease and galactosialidosis, so a broad work-up is recommended; diagnosis is often made only after a few years from onset and clinical management might prove difficult; in one case series treatment included trihexyphenidyl, clonazepam and levetiracetam, with no guideline or disease-modifying therapy identified. Recalled: an autosomal recessive oligosaccharidosis; type I is the late-onset form presenting as a progressive myoclonic epilepsy — action and stimulus-sensitive myoclonus that is often severe enough to prevent writing, walking or eating, with generalised seizures, cerebellar ataxia and gradual visual loss, while cognition is preserved, a point worth making to patients because it sets the condition apart from the other progressive myoclonic epilepsies; type II is the severe infantile or congenital form with coarse features, dysostosis multiplex, hepatosplenomegaly, hydrops fetalis in the congenital form, developmental delay and early death; the essential practical point is that urinary oligosaccharide screening is cheap and abnormal, and should be sent for anyone with unexplained progressive myoclonus — the differential being Unverricht–Lundborg disease, Lafora disease, MERRF, neuronal ceroid lipofuscinosis and Gaucher type 3; treatment of the myoclonus is difficult and uses levetiracetam, valproate, clonazepam and piracetam, while carbamazepine, phenytoin, gabapentin and lamotrigine may worsen it and should be avoided; supportive care includes physiotherapy, adaptive equipment, low-vision support, fall prevention and treatment of the depression that commonly follows loss of independence.",
age: "Infants, adolescents and adults", specs: ["neuro","eye"],
keywords: ["sialidosis","neu1","cherry red spot myoclonus syndrome","progressive myoclonic epilepsy","action myoclonus with normal intelligence","neuraminidase deficiency","urinary oligosaccharides","mucolipidosis i"],
related: ["myoclonus","epilepsy-child","lysosomal-storage-disorders","inborn-errors-metabolism","gm1-gangliosidosis","niemann-pick-disease","hereditary-ataxias","alpha-mannosidosis","developmental-epileptic-encephalopathies","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenager or young adult with worsening action and stimulus-sensitive myoclonus, seizures and ataxia whose intelligence is untouched has type I sialidosis — the cherry-red spot is helpful when present but is absent in most series, so send urinary oligosaccharides and measure neuraminidase; treatment is symptomatic with levetiracetam, valproate and clonazepam, and carbamazepine, phenytoin, gabapentin and lamotrigine can make the myoclonus worse.${r(1,2)}</p>
<div class="glance">
<div><h4>Jerks</h4><p>Action-induced.</p></div>
<div><h4>Mind</h4><p>Preserved.</p></div>
<div><h4>Spot</h4><p>Often absent.</p></div>
<div><h4>Screen</h4><p>Urine sugars.</p></div>
<div><h4>Use</h4><p>Levetiracetam.</p></div>
<div><h4>Avoid</h4><p>Carbamazepine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, anyone with progressive myoclonus should have a urinary oligosaccharide screen sent alongside the usual epilepsy work-up — it is cheap and can end years of uncertainty. Check which antiseizure drugs the patient is on: ${dr("carbamazepine")} and phenytoin worsen myoclonus and are widely used here. Tell the patient and family that intelligence is preserved, which changes how they plan life and work ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive oligosaccharidosis; type I late-onset, type II infantile ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neuraminidase 1 deficiency leaves sialylated oligosaccharides undegraded; residual activity determines whether the phenotype is late-onset or infantile.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How often the cherry-red spot is actually present.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Type I: action and stimulus-sensitive myoclonus, seizures, ataxia, visual loss; normal intelligence.</li><li>Type II: coarse features, dysostosis, hepatosplenomegaly, delay, early death; hydrops in congenital form.</li><li>Cherry-red spot in a minority.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Unverricht–Lundborg disease", "CSTB expansion; normal urine oligosaccharides"],["Lafora disease", "Rapid dementia; skin biopsy inclusions"],["MERRF", "Ragged red fibres, mitochondrial DNA variant"],["Neuronal ceroid lipofuscinosis", "Visual failure and dementia; enzyme or gene testing"],["Gaucher disease type 3", "Glucocerebrosidase deficiency, splenomegaly"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinary oligosaccharide screen.</li><li>Neuraminidase activity in leucocytes or fibroblasts; NEU1 sequencing.</li><li>EEG, fundoscopy, MRI; visual assessment.</li></ul>
` },

{ id: "staging", title: "Sialidosis tool", html: `
<p>Enter age at onset and myoclonus severity: the tool guides testing and drug choice.</p>
<div class="calc" data-calc="sialcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("levetiracetam")} and ${dr("valproate")} for myoclonus; clonazepam and piracetam as adjuncts.${r(1,2)}</li><li>Avoid ${dr("carbamazepine")}, phenytoin, gabapentin and lamotrigine, which can worsen myoclonus.</li><li>${dr("trihexyphenidyl")} has been used in case series.</li><li>Physiotherapy, adaptive equipment, low-vision support, fall prevention, mood care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying therapy exists; the aim is function, not abolition of jerks.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Type II infants: supportive and palliative care.</li><li>Adults: depression after loss of independence is common and treatable.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Myoclonus worsening on treatment", "Review drugs — several antiseizure drugs aggravate it"],["No cherry-red spot", "Do not exclude the diagnosis; send oligosaccharides"],["Unable to feed or write", "Adaptive equipment, occupational therapy, consider combination drugs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls and fractures, status myoclonicus, visual loss, depression, dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly neurology with drug review, therapy input and mood assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive myoclonus with ataxia", [F.s("Urinary oligosaccharides; neuraminidase activity; fundoscopy"), F.a, F.d("Oligosaccharides abnormal or neuraminidase low?"), F.b([["Yes", F.e("Sialidosis: NEU1 testing; myoclonus drugs, avoid aggravating ones")], ["No", F.e("Other progressive myoclonic epilepsies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for a cherry-red spot", "Diagnosis missed", "It is absent in most series"],["Using carbamazepine or phenytoin", "Myoclonus worsens", "Choose levetiracetam or valproate"],["Assuming dementia", "Wrong prognosis given", "Intelligence is preserved in type I"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Neuraminidase 1.")}
${qa("Intern/MO", "Which screening test?", "Urinary oligosaccharides.")}
${qa("Specialist", "Which drugs should be avoided?", "Carbamazepine, phenytoin, gabapentin and lamotrigine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Diagnosis and management of type 1 sialidosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7465165/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MedlinePlus Genetics. Sialidosis (via search summary). <a href="https://medlineplus.gov/genetics/condition/sialidosis" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NEU1 genetics, type I and II features, cherry-red spot frequency, drugs used in series", "<span class='warn'>Search summary</span>", "Reviews/series"],["Oligosaccharidosis classification, urine screening, myoclonic epilepsy differential, drugs to avoid", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sialcalc"]], "qc")}
` }
]
});
