/* Cerebral creatine deficiency syndromes — NEW (batch N-434, 22 Dec 2026). Related: devdelay-child, intellectual-disability-adult, speech-language-delay, autism-spectrum-disorder, epilepsy-child, inborn-errors-metabolism, dystonia, developmental-epileptic-encephalopathies, adhd-autism-child, genetic-counselling. Sources (search summaries): GeneReviews Creatine deficiency disorders NBK3794 (PubMed 20301745 — three disorders, inheritance, guanidinoacetate patterns, urinary creatine-to-creatinine ratio in males, spectroscopy caveat in heterozygous females, creatine monohydrate for all three, ornithine and arginine restriction in GAMT deficiency, one third benefit in transporter deficiency, monitoring by spectroscopy and annual renal function); Pediatr Res review 10.1038/pr.2014.203; Cerebral creatine deficiencies: a group of treatable intellectual developmental disorders (PubMed 25192512); PMC10926185, PMC10248938. The clinical phenotype with disproportionate speech delay and autistic features, relative severity of GAMT deficiency and its inclusion in some newborn screening programmes, the discriminating role of guanidinoacetate, experimental approaches for transporter deficiency and carrier female findings recalled, marked. Calculator: ccdscalc. */
registerPage({
id: "creatine-deficiency-syndromes",
title: "Cerebral creatine deficiency syndromes",
subtitle: "Reviews and GeneReviews (via search summary): the three cerebral creatine deficiency syndromes are arginine:glycine amidinotransferase (AGAT) deficiency, guanidinoacetate methyltransferase (GAMT) deficiency and X-linked creatine transporter (SLC6A8) deficiency, the two synthesis disorders being autosomal recessive; the biochemical hallmark is cerebral creatine deficiency detected in vivo by proton magnetic resonance spectroscopy of the brain; low guanidinoacetate concentrations in urine, plasma and cerebrospinal fluid are characteristic of AGAT deficiency while high guanidinoacetate concentrations characterise GAMT deficiency, and an elevated ratio of urinary creatine to creatinine is a diagnostic marker in males with SLC6A8 deficiency, though spectroscopy shows partial depletion or normal creatine in heterozygous females with transporter deficiency; treatment strategies include oral supplementation of high-dose creatine monohydrate for all three, with guanidinoacetate-reducing strategies — high-dose ornithine and an arginine-restricted diet — additionally employed in GAMT deficiency, ornithine working by inhibiting AGAT activity and some patients also receiving an arginine- or protein-restricted diet for substrate deprivation; for SLC6A8 deficiency results are weaker, with current treatment strategies benefiting one third of patients; early recognition and treatment improves outcomes; in those treated with creatine monohydrate, periodic determination of cerebral creatine by spectroscopy and annual measurement of renal function to detect possible creatine-associated nephropathy is warranted. Recalled: these are among the treatable causes of intellectual disability, which is why they matter out of proportion to their rarity; the typical child has global developmental delay with speech and language disproportionately affected, autistic features, seizures and a movement disorder, and boys with transporter deficiency often have behavioural problems and a characteristic mixture of severe expressive language delay with relatively better comprehension; GAMT deficiency is the most severe of the three, with epilepsy that can be difficult to control and an extrapyramidal movement disorder, and it is the one in which treatment makes the biggest difference when started early — it is included in newborn screening programmes in some countries; AGAT deficiency responds well to creatine alone; transporter deficiency responds poorly because creatine cannot enter the brain, and cyclocreatine and other approaches remain experimental; guanidinoacetate is the key discriminating metabolite, so measuring plasma and urine guanidinoacetate and creatine alongside the urinary creatine-to-creatinine ratio sorts out all three; carrier females with transporter deficiency may have learning difficulties; practical management is high-dose creatine monohydrate, ornithine and arginine restriction in GAMT deficiency, seizure treatment, speech therapy and educational support, and renal monitoring.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["creatine deficiency","gamt deficiency","agat deficiency","slc6a8","creatine transporter","treatable intellectual disability","guanidinoacetate","speech delay with seizures boy"],
related: ["devdelay-child","intellectual-disability-adult","speech-language-delay","autism-spectrum-disorder","epilepsy-child","inborn-errors-metabolism","dystonia","developmental-epileptic-encephalopathies","adhd-autism-child","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with global delay in which speech is disproportionately affected, often with autistic features, seizures and a movement disorder, may have a cerebral creatine deficiency — one of the few treatable causes of intellectual disability; measuring plasma and urine guanidinoacetate and creatine with the urinary creatine-to-creatinine ratio separates the three forms, GAMT deficiency responds best to creatine with ornithine and arginine restriction when started early, and the transporter form responds in only about a third.${r(1,2)}</p>
<div class="glance">
<div><h4>Speech</h4><p>Worst affected.</p></div>
<div><h4>Test</h4><p>Guanidinoacetate.</p></div>
<div><h4>MRS</h4><p>No creatine peak.</p></div>
<div><h4>GAMT</h4><p>Treat early.</p></div>
<div><h4>AGAT</h4><p>Creatine works.</p></div>
<div><h4>SLC6A8</h4><p>Limited response.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, this is worth testing in any child with unexplained developmental delay and severe speech delay, especially with seizures, because treatment exists. Urine and plasma guanidinoacetate need a referral laboratory, but an MR spectroscopy at JDWNRH showing an absent creatine peak is a strong pointer and is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; three forms, two autosomal recessive and one X-linked ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Creatine buffers brain energy; it cannot be made (AGAT, GAMT) or cannot enter the brain (SLC6A8), and in GAMT deficiency guanidinoacetate also accumulates and is itself neurotoxic and epileptogenic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best regimen for transporter deficiency.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Global delay with disproportionate speech and language impairment.</li><li>Seizures, autistic features, movement disorder.</li><li>GAMT deficiency the most severe; carrier females may have learning difficulties.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Idiopathic autism or delay", "Normal metabolites and spectroscopy"],["Fragile X syndrome", "FMR1 expansion, typical features"],["Mitochondrial disease", "Lactate, multisystem features"],["Rett syndrome", "Regression, hand stereotypies, MECP2"],["Angelman syndrome", "Happy affect, ataxia, EEG pattern"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma and urine guanidinoacetate and creatine; urinary creatine-to-creatinine ratio.</li><li>MR spectroscopy (absent or reduced creatine peak).</li><li>GATM, GAMT and SLC6A8 sequencing.</li></ul>
` },

{ id: "staging", title: "Creatine deficiency tool", html: `
<p>Enter guanidinoacetate and the creatine-to-creatinine ratio: the tool identifies the form and treatment.</p>
<div class="calc" data-calc="ccdscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-dose oral creatine monohydrate in all three forms.${r(1,2)}</li><li>GAMT deficiency: add ornithine and restrict arginine or protein.</li><li>Seizure treatment, speech therapy and educational support.</li><li>Monitor cerebral creatine by spectroscopy and renal function annually.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Creatine-associated nephropathy is possible — check renal function yearly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborn screening for GAMT deficiency exists in some countries.</li><li>Carrier females with transporter deficiency: assess learning needs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Refractory seizures with high guanidinoacetate", "Intensify ornithine and arginine restriction"],["Boy with speech delay and normal guanidinoacetate", "Check urinary creatine-to-creatinine ratio for SLC6A8"],["Poor response in transporter deficiency", "Expected — focus on therapies and education"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intellectual disability, epilepsy, movement disorder, behavioural difficulty.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly developmental, dietetic and renal review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained delay with disproportionate speech impairment", [F.s("Guanidinoacetate and creatine in plasma and urine; MR spectroscopy"), F.a, F.d("Guanidinoacetate abnormal or creatine peak absent?"), F.b([["Yes", F.e("Creatine deficiency: define the form and start treatment")], ["No", F.e("Other causes of developmental delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing treatable causes of delay", "Lost opportunity", "Include guanidinoacetate in the work-up"],["Relying on spectroscopy in carrier females", "False reassurance", "Creatine may be normal in heterozygotes"],["Expecting full recovery in transporter deficiency", "False hope", "About a third benefit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which three disorders?", "AGAT, GAMT and creatine transporter (SLC6A8) deficiency.")}
${qa("Intern/MO", "Which metabolite separates AGAT from GAMT?", "Guanidinoacetate — low in AGAT, high in GAMT deficiency.")}
${qa("Specialist", "Why add ornithine in GAMT deficiency?", "It inhibits AGAT and lowers toxic guanidinoacetate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Creatine deficiency disorders (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK3794/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cerebral creatine deficiencies: treatable intellectual developmental disorders (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25192512/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Three forms and markers, creatine and ornithine treatment, response rates, monitoring", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Clinical phenotype, relative severity, newborn screening, carrier findings", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccdscalc"]], "qc")}
` }
]
});
