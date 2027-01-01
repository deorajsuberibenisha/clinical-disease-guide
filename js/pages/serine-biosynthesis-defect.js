/* Serine biosynthesis defects — NEW (batch N-440, 22 Dec 2026). Related: inborn-errors-metabolism, epilepsy-child, devdelay-child, nonketotic-hyperglycinaemia, glut1-deficiency, developmental-epileptic-encephalopathies, cerebral-palsy, intellectual-disability-adult, hereditary-ataxias, genetic-counselling. Sources (search summaries): GeneReviews serine biosynthesis defects NBK592681 and PubMed 37347880; Serine-deficiency syndromes (PubMed 15021249) and An update on serine deficiency disorders (PubMed 23463425) — spectrum from Neu-Laxova syndrome to infantile, juvenile and adult onset, infantile disease with seizures, microcephaly, developmental delay, intellectual disability and spastic quadriplegia, phosphoglycerate dehydrogenase as the first and commonest defect, early L-serine as the main therapy with glycine in some, L-serine more effective than anti-seizure medication for seizures, improvement in seizures, spasticity, mobility and speech on 400 mg/kg/day in one family, no improvement in another case, and death at 7 months in a phosphoserine aminotransferase deficiency patient treated with serine 500 mg/kg/day and glycine 200 mg/kg/day from 11 weeks; MedlinePlus Genetics. The status as a treatable cause of congenital microcephaly, why the brain alone is affected, the phenotypes by age, the central role of cerebrospinal fluid amino acids, and antenatal treatment in later pregnancies recalled, marked. Calculator: serinecalc. */
registerPage({
id: "serine-biosynthesis-defect",
title: "Serine biosynthesis defects",
subtitle: "Reviews (via search summary): the spectrum runs from a lethal prenatal form, Neu-Laxova syndrome, to infantile, juvenile and adult onset, and infantile-onset serine deficiency is characterised by seizures, microcephaly, developmental delay, intellectual disability and spastic quadriplegia; phosphoglycerate dehydrogenase is the first enzyme of the three-step pathway and its deficiency has been reported most frequently of the three serine synthesis defects; early L-serine supplementation is the main targeted therapy and glycine supplementation with L-serine has been used in some individuals, with one review reporting that L-serine therapy is more effective than anti-seizure medication for treatment of seizures; response is variable — in one family the siblings had improvement in seizures, spasticity, mobility and speech after supplementation with 400 mg/kg/day of oral serine, in another case serine supplementation resulted in no improvement in development, and timing matters, since one patient with phosphoserine aminotransferase deficiency died at 7 months despite supplementation with serine at 500 mg/kg/day and glycine at 200 mg/kg/day from 11 weeks. Recalled: the key clinical point is that this is one of the very few causes of congenital microcephaly with a specific treatment, so it must be actively looked for rather than waiting for it to appear; serine cannot cross the placenta or blood-brain barrier in sufficient amounts from the diet, and the brain depends on making its own, which is why deficiency hits the brain alone while the rest of the body is spared; the infantile presentation is a baby born with a small head who develops intractable seizures in the first months, often West syndrome or other severe epilepsy, with hypertonia, poor feeding, irritability and profound delay, and MRI shows hypomyelination and a small brain; the juvenile form is much milder, with absence seizures, behavioural difficulty and mild learning problems that respond well, and the adult form can present as hereditary spastic paraplegia with polyneuropathy and cataracts, sometimes called Neu-Laxova at the severe end and NLS-related conditions at the mild end; the diagnosis rests on a simple test that is widely forgotten — fasting plasma amino acids showing low serine and usually low glycine, confirmed and made more sensitive by cerebrospinal fluid amino acids, in which serine is markedly low even when plasma is borderline, so a lumbar puncture is worthwhile in a microcephalic epileptic infant; treatment is oral L-serine in divided doses, typically 400–500 mg/kg/day in infants, with glycine added in some, and the earlier it starts the better — antenatal treatment of a subsequent pregnancy has prevented microcephaly in reported families, which is the strongest reason to make the diagnosis.",
age: "Newborns, children and adults", specs: ["neuro","paeds"],
keywords: ["serine deficiency","phgdh deficiency","phosphoglycerate dehydrogenase","congenital microcephaly with seizures treatable","low csf serine","l-serine supplementation","neu-laxova syndrome","psat1 psph"],
related: ["inborn-errors-metabolism","epilepsy-child","devdelay-child","nonketotic-hyperglycinaemia","glut1-deficiency","developmental-epileptic-encephalopathies","cerebral-palsy","intellectual-disability-adult","hereditary-ataxias","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby born with a small head who develops intractable seizures in the first months is one of the few children in whom microcephaly has a specific treatment: fasting plasma amino acids showing low serine, and cerebrospinal fluid amino acids showing a markedly low serine even when plasma is borderline, make the diagnosis, oral L-serine at around 400–500 mg/kg/day controls seizures better than antiseizure drugs, and treating a later pregnancy antenatally has prevented microcephaly in reported families.${r(1,2)}</p>
<div class="glance">
<div><h4>Head</h4><p>Small at birth.</p></div>
<div><h4>Fits</h4><p>Early, severe.</p></div>
<div><h4>Blood</h4><p>Serine low.</p></div>
<div><h4>CSF</h4><p>Lower still.</p></div>
<div><h4>Give</h4><p>L-serine.</p></div>
<div><h4>Next</h4><p>Treat in pregnancy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, fasting plasma amino acids are available through referral laboratories and should be sent for any infant with congenital microcephaly and early seizures — this is a treatable cause and is otherwise labelled cerebral palsy for life. If plasma is borderline and the picture fits, cerebrospinal fluid amino acids are worth the lumbar puncture. Counsel families that a later pregnancy may be treatable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare autosomal recessive defects of the three-step serine pathway ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The brain cannot import enough serine and must synthesise its own, so a block in the pathway starves neurons of serine, glycine and one-carbon units while other organs are spared.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How much benefit supplementation gives once damage is established.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile: congenital microcephaly, intractable seizures, hypertonia, profound delay.</li><li>Juvenile: absence seizures, behavioural difficulty, mild learning problems.</li><li>Adult: spastic paraplegia with polyneuropathy and cataracts; Neu-Laxova syndrome at the lethal end.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Congenital infection", "Calcification, positive serology"],["GLUT1 deficiency", "Low cerebrospinal fluid glucose; ketogenic diet responsive"],["Nonketotic hyperglycinaemia", "High cerebrospinal fluid to plasma glycine ratio"],["Genetic microcephaly syndromes", "Normal amino acids"],["Pyridoxine-dependent epilepsy", "Responds to pyridoxine; raised alpha-aminoadipic semialdehyde"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting plasma amino acids (low serine, often low glycine).</li><li>Cerebrospinal fluid amino acids — more sensitive than plasma.</li><li>PHGDH, PSAT1 and PSPH sequencing; MRI showing hypomyelination.</li></ul>
` },

{ id: "staging", title: "Serine deficiency tool", html: `
<p>Enter weight and plasma serine: the tool calculates the L-serine dose and guides testing.</p>
<div class="calc" data-calc="serinecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral L-serine in divided doses, about 400–500 mg/kg/day in infants.${r(1,2)}</li><li>Add glycine in selected patients under specialist guidance.</li><li>Start as early as possible; serine controls seizures better than antiseizure drugs.</li><li>Offer antenatal treatment in a subsequent pregnancy after specialist counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>L-serine is a food-grade amino acid, well tolerated, and the response depends largely on how early it starts.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: earliest treatment gives the best chance.</li><li>Adults with spastic paraplegia: a milder phenotype worth testing for.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Plasma serine borderline", "Send cerebrospinal fluid amino acids — they are more sensitive"],["No improvement on treatment", "Reported in some patients; continue only after specialist review"],["Next pregnancy", "Discuss antenatal maternal supplementation with a metabolic centre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intractable epilepsy, spastic quadriplegia, profound intellectual disability, early death in severe forms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly in infancy with amino acids, growth, head circumference and seizure review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Congenital microcephaly with early seizures", [F.s("Fasting plasma amino acids; cerebrospinal fluid amino acids if borderline"), F.a, F.d("Serine low?"), F.b([["Yes", F.e("Serine biosynthesis defect: start L-serine now; gene testing; counsel for next pregnancy")], ["No", F.e("Other causes of microcephaly and early epilepsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as cerebral palsy", "A treatable disease missed", "Send amino acids in congenital microcephaly"],["Relying on plasma alone", "Diagnosis missed", "Cerebrospinal fluid serine is more sensitive"],["Delaying treatment for genetics", "Irreversible damage", "Start L-serine on the biochemistry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme is most often affected?", "Phosphoglycerate dehydrogenase.")}
${qa("Intern/MO", "Which sample is most sensitive?", "Cerebrospinal fluid amino acids.")}
${qa("Specialist", "Which dose is reported to help?", "About 400–500 mg/kg/day of oral L-serine in divided doses.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Serine-deficiency syndromes (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15021249/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">An update on serine deficiency disorders (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23463425/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Phenotypic spectrum, L-serine doses and reported responses, comparison with antiseizure drugs", "<span class='warn'>Search summary</span>", "Reviews/GeneReviews"],["Treatable microcephaly argument, brain-only involvement, cerebrospinal fluid testing, antenatal treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "serinecalc"]], "qc")}
` }
]
});
