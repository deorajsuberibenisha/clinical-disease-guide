/* Succinic semialdehyde dehydrogenase deficiency — NEW (batch N-442, 22 Dec 2026). Related: inborn-errors-metabolism, organic-acidaemias, devdelay-child, epilepsy-child, intellectual-disability-adult, hereditary-ataxias, cerebral-palsy, developmental-epileptic-encephalopathies, floppy-infant, genetic-counselling. Sources (search summaries): GeneReviews Succinic semialdehyde dehydrogenase deficiency NBK1195 (PubMed 20301374 — biallelic ALDH5A1 variants with sequence analysis first and deletion/duplication analysis if needed, 4-hydroxybutyric aciduria on urine organic acids, MRI T2 hyperintensities in globus pallidi, dentate nuclei, subthalamic nuclei, subcortical white matter and brain stem, core features of infantile hypotonia, developmental delay, cognitive impairment, expressive language deficit and mild ataxia, epilepsy in about half and commoner in adults, symptomatic management with therapies, inconsistent results with vigabatrin, newborn screening not routine); Front Genet 2024 10.3389/fgene.2024.1405468; PubMed 12891657 (Pearl et al. clinical series); PubMed 35269750 (2022 molecular review of experimental therapies); NORD. The mismatch between biochemistry and phenotype, the behavioural and language-dominant presentation, the reason urine testing misses it unless specifically requested, the MRI prompt, later epilepsy and sudden death reports, and practical management priorities recalled, marked. Calculator: ssadhcalc. */
registerPage({
id: "succinic-semialdehyde-dehydrogenase",
title: "Succinic semialdehyde dehydrogenase deficiency",
subtitle: "GeneReviews and reviews (via search summary): diagnosis is confirmed by finding biallelic pathogenic ALDH5A1 variants, with sequence analysis performed first followed by gene-targeted deletion and duplication analysis if only one or no pathogenic variant is found; affected individuals typically have 4-hydroxybutyric aciduria present on urine organic acid analysis, and brain MRI often shows T2 hyperintensities in the globus pallidi, cerebellar dentate nuclei, subthalamic nuclei, subcortical white matter and brain stem; a 2024 paper argues for an integrated approach combining molecular, clinical and metabolomic data and suggests this could support newborn screening, which is not routinely done for this disorder; core features are infantile-onset hypotonia, developmental delay, cognitive impairment, expressive language deficit and mild ataxia, epilepsy is present in about half and is more common in adults, and behavioural problems are common; management is most often symptomatic, directed at the treatment of seizures and neurobehavioural disturbances, with physical and occupational therapy, sensory integration, and feeding or speech therapy, while vigabatrin, which would be expected to help by raising GABA, has shown inconsistent results in treatment of seizures; experimental approaches including enzyme replacement and gene therapy are discussed in a 2022 molecular review. Recalled: the clinically useful point is that the phenotype is not what the biochemistry suggests — accumulated gamma-hydroxybutyric acid is the same substance as the recreational drug, yet children are not sedated; instead the picture is a child with marked expressive language delay out of proportion to comprehension, hypotonia, mild ataxia and, increasingly with age, obsessive behaviour, anxiety, inattention and aggression, so most present to developmental or behavioural services rather than to metabolic clinics; the diagnosis is frequently missed because routine urine organic acid analysis may not report 4-hydroxybutyric acid unless specifically sought and because the compound is volatile and can be lost in handling, so the request should name it; the MRI pattern of symmetrical globus pallidus and dentate nucleus T2 change in a child with language delay is a strong prompt; epilepsy appears later and generalised tonic-clonic seizures and sudden unexplained death have been reported, so seizures deserve active treatment; practically, treatment is symptomatic — behavioural and educational support, speech and language therapy as the priority, antiseizure drugs with the caution that vigabatrin has given inconsistent results, and avoidance of drugs that further raise GABA; families value a clear explanation that this is a slowly progressive but non-fatal condition in most.",
age: "Infants, children and adults", specs: ["neuro","paeds","psych"],
keywords: ["succinic semialdehyde dehydrogenase deficiency","aldh5a1","4-hydroxybutyric aciduria","gamma-hydroxybutyric acid","expressive language delay with hypotonia","globus pallidus t2 hyperintensity","ataxia with behavioural problems","gaba degradation defect"],
related: ["inborn-errors-metabolism","organic-acidaemias","devdelay-child","epilepsy-child","intellectual-disability-adult","hereditary-ataxias","cerebral-palsy","developmental-epileptic-encephalopathies","floppy-infant","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with hypotonia, mild ataxia and expressive language far behind comprehension, who later develops obsessive behaviour, anxiety and inattention, may have succinic semialdehyde dehydrogenase deficiency; urine organic acids show 4-hydroxybutyric acid but only if it is specifically requested, symmetrical T2 change in the globus pallidi and dentate nuclei is a strong prompt, and treatment is symptomatic with speech therapy, behavioural support and antiseizure drugs.${r(1,2)}</p>
<div class="glance">
<div><h4>Speech</h4><p>Worst affected.</p></div>
<div><h4>Tone</h4><p>Low, ataxic.</p></div>
<div><h4>Later</h4><p>Behaviour, anxiety.</p></div>
<div><h4>Urine</h4><p>Ask for 4-HBA.</p></div>
<div><h4>MRI</h4><p>Pallidi, dentate.</p></div>
<div><h4>Care</h4><p>Symptomatic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, when sending urine organic acids in a child with language delay and hypotonia, name 4-hydroxybutyric acid on the request — it is volatile and is often not reported unless specifically sought. Speech and language therapy is the single most useful intervention. Treat seizures actively; sudden unexplained death has been reported ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive disorder of GABA degradation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of the final step of GABA breakdown causes accumulation of gamma-hydroxybutyric acid and GABA, disturbing inhibitory signalling in the basal ganglia and cerebellum.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether vigabatrin helps or harms.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile hypotonia, developmental delay, mild ataxia.</li><li>Expressive language deficit out of proportion to comprehension.</li><li>Obsessive behaviour, anxiety, inattention and aggression with age; epilepsy in about half.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Autism spectrum disorder", "No ataxia or organic aciduria"],["Angelman syndrome", "Happy affect, ataxia, methylation test"],["Mitochondrial disease", "Lactate, multisystem features"],["Glutaric aciduria type 1", "Crisis with dystonia, different organic acids"],["Cerebral palsy", "Static, no organic aciduria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine organic acids, specifically requesting 4-hydroxybutyric acid.</li><li>ALDH5A1 sequencing, then deletion and duplication analysis.</li><li>MRI brain; EEG if seizures.</li></ul>
` },

{ id: "staging", title: "SSADH deficiency tool", html: `
<p>Enter age and note features: the tool guides testing and the support plan.</p>
<div class="calc" data-calc="ssadhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Speech and language therapy as the priority; physical and occupational therapy.${r(1,2)}</li><li>Behavioural and educational support; treat anxiety and inattention actively.</li><li>Antiseizure treatment, noting that ${dr("vigabatrin")} has given inconsistent results.</li><li>Explain the slowly progressive but usually non-fatal course to the family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific therapy; enzyme replacement and gene therapy remain experimental.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: epilepsy is commoner and behaviour problems more prominent.</li><li>Children: language therapy gives the clearest functional gain.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal urine organic acids", "Ask the laboratory specifically for 4-hydroxybutyric acid"],["New seizures in an adult", "Treat actively; sudden unexplained death has been reported"],["Severe behavioural problems", "Behavioural programme with psychiatric input"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Epilepsy, behavioural and psychiatric illness, educational failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly developmental, behavioural and seizure review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with hypotonia, ataxia and marked language delay", [F.s("Urine organic acids naming 4-hydroxybutyric acid; MRI"), F.a, F.d("4-hydroxybutyric aciduria present?"), F.b([["Yes", F.e("SSADH deficiency: ALDH5A1 testing; speech, behavioural and seizure care")], ["No", F.e("Other causes of delay and ataxia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not naming the metabolite on the request", "Diagnosis missed", "Ask for 4-hydroxybutyric acid"],["Assuming autism", "Treatable symptoms neglected", "Look for ataxia and send urine"],["Reflex use of vigabatrin", "Results are inconsistent", "Choose antiseizure drugs case by case"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "ALDH5A1.")}
${qa("Intern/MO", "Which urinary metabolite?", "4-hydroxybutyric acid.")}
${qa("Specialist", "Which MRI regions are affected?", "Globus pallidi and cerebellar dentate nuclei, among others.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Succinic semialdehyde dehydrogenase deficiency (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301374/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SSADH deficiency: a metabolic and genomic approach to diagnosis, 2024 (via search summary). <a href="https://www.frontiersin.org/journals/genetics/articles/10.3389/fgene.2024.1405468/epub" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetic and urinary diagnosis, MRI findings, core features, symptomatic management", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Phenotype–biochemistry mismatch, testing pitfall, later epilepsy, management priorities", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ssadhcalc"]], "qc")}
` }
]
});
