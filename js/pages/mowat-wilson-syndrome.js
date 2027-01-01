/* Mowat-Wilson syndrome — NEW (batch N-446, 22 Dec 2026). Related: hirschsprung-child, constipation-child, epilepsy-child, developmental-epileptic-encephalopathies, intellectual-disability-adult, devdelay-child, microdeletion-syndromes, genetic-counselling, pitt-hopkins-syndrome, kabuki-syndrome. Sources (search summaries): GeneReviews Mowat-Wilson syndrome NBK1412 (PubMed 20301585 — no published formal clinical diagnostic criteria, recognisable facial features with Hirschsprung disease or chronic constipation and developmental delay establishing the clinical diagnosis; variable moderate-to-severe intellectual disability, epilepsy, Hirschsprung disease and multiple congenital anomalies from de novo heterozygous ZEB2 variants; specialist care for dental, seizure, ocular, cardiac, bowel, genitourinary and pectus problems with educational intervention and speech therapy from infancy); Ivanovski et al., Genet Med 2018, 87 patients (most comprehensive evaluation to date, clinical evolution with age, management suggestions, milder presentations with variants preserving some ZEB2 functionality). The near-pathognomonic earlobes and the full facial gestalt, the universality and danger of constipation, the frequency, age of onset, seizure types and drug responsiveness of the epilepsy, the cardiac, callosal, microcephaly and genitourinary findings, and the district-hospital priorities recalled, marked. Calculator: mwscalc. */
registerPage({
id: "mowat-wilson-syndrome",
title: "Mowat-Wilson syndrome",
subtitle: "GeneReviews and a 2018 cohort (via search summary): formal clinical diagnostic criteria have not been published, however the facial features are recognisable and, when accompanied by other features of the condition such as Hirschsprung disease and/or chronic constipation and developmental delay or intellectual disability, can establish the clinical diagnosis; the syndrome involves variable moderate-to-severe intellectual disability, epilepsy, Hirschsprung disease and multiple congenital anomalies, and is caused by deleterious de novo heterozygous variations in the ZEB2 gene; management recommends care by the appropriate specialist for dental anomalies, seizures, ocular abnormalities, congenital heart defects, chronic constipation, Hirschsprung disease, genitourinary abnormalities and pectus anomalies, with educational intervention and speech therapy beginning in infancy; a 2018 study of 87 patients presents the most comprehensive evaluation to date, defines the clinical evolution with age and derives suggestions for patient management, and notes that milder clinical presentations are associated with variants that preserve some ZEB2 protein functionality. Recalled: the face is the diagnosis and it has one sign that is nearly pathognomonic — uplifted, fleshy earlobes with a central depression, often described as looking like orecchiette pasta or a red berry, set with a broad prominent forehead, hypertelorism, deep-set large eyes, a saddle nose with a rounded fleshy tip, a pointed prominent chin and an open-mouthed smiling expression, so a photograph often makes the diagnosis before any test; the features that determine day-to-day care are severe constipation, which is present in almost all whether or not Hirschsprung disease is confirmed and which can cause obstruction and megacolon, and epilepsy, which affects about 70-75% and typically starts around 1 to 4 years with febrile and then afebrile focal and atypical absence seizures, frequently with an age-dependent pattern that eases in later childhood, and which responds reasonably well to standard drugs including valproate and levetiracetam; the other essentials are a high rate of congenital heart disease, especially patent ductus arteriosus, pulmonary stenosis and septal defects, agenesis of the corpus callosum in a large minority, microcephaly that is usually acquired, hypospadias in boys and a happy sociable demeanour with almost absent speech; the practical point for a district hospital is that a newborn with this face and failure to pass meconium should be investigated for Hirschsprung disease promptly, and that every child with the condition needs an echocardiogram, a renal ultrasound and long-term bowel management.",
age: "Newborns, children and adults", specs: ["paeds","neuro","surg"],
keywords: ["mowat-wilson syndrome","zeb2","uplifted fleshy earlobes with central depression","hirschsprung disease with dysmorphism","agenesis of corpus callosum","happy disposition with absent speech","epilepsy starting 1 to 4 years","severe constipation megacolon"],
related: ["hirschsprung-child","constipation-child","epilepsy-child","developmental-epileptic-encephalopathies","intellectual-disability-adult","devdelay-child","microdeletion-syndromes","genetic-counselling","pitt-hopkins-syndrome","kabuki-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Uplifted fleshy earlobes with a central depression, a broad forehead, hypertelorism, a saddle nose with a rounded fleshy tip and a pointed chin, in a happy child with almost no speech and severe constipation, make Mowat-Wilson syndrome recognisable from a photograph; a newborn with this face who does not pass meconium needs investigation for Hirschsprung disease, and every child needs an echocardiogram and a renal ultrasound.${r(1,2)}</p>
<div class="glance">
<div><h4>Ears</h4><p>Uplifted lobes.</p></div>
<div><h4>Gut</h4><p>Hirschsprung, constipation.</p></div>
<div><h4>Fits</h4><p>About three in four.</p></div>
<div><h4>Heart</h4><p>Scan it.</p></div>
<div><h4>Speech</h4><p>Almost none.</p></div>
<div><h4>Gene</h4><p>ZEB2.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a newborn with this facial appearance who fails to pass meconium or has abdominal distension should be investigated urgently for Hirschsprung disease. Every child needs an echocardiogram and a renal ultrasound, and long-term bowel management, since constipation causes obstruction and megacolon. Epilepsy usually responds to ${dr("valproate")} or ${dr("levetiracetam")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; almost always de novo ZEB2 variants or deletions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ZEB2 haploinsufficiency disturbs neural crest migration and neuronal development, explaining the enteric, cardiac, craniofacial and brain findings together.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No formal diagnostic criteria exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Distinctive face with uplifted fleshy earlobes with a central depression; broad forehead, hypertelorism, pointed chin.</li><li>Hirschsprung disease or severe chronic constipation; epilepsy in about 70-75%, starting at 1 to 4 years.</li><li>Moderate-to-severe intellectual disability with almost absent speech and a happy sociable demeanour; congenital heart disease, agenesis of the corpus callosum, acquired microcephaly, hypospadias.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pitt-Hopkins syndrome", "Breathing episodes while awake; TCF4"],["Angelman syndrome", "Ataxic gait, laughter; 15q11 methylation"],["Goldberg-Shprintzen syndrome", "Hirschsprung with microcephaly; KIFBP"],["Down syndrome with Hirschsprung disease", "Karyotype"],["Kabuki syndrome", "Long palpebral fissures with everted lower lids; KMT2D"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ZEB2 sequencing and deletion analysis.</li><li>Rectal biopsy or contrast study where Hirschsprung disease is suspected.</li><li>Echocardiogram, renal ultrasound, MRI brain, EEG and ophthalmology.</li></ul>
` },

{ id: "staging", title: "Mowat-Wilson tool", html: `
<p>Enter age and note features: the tool guides investigation and management.</p>
<div class="calc" data-calc="mwscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prompt surgical management of Hirschsprung disease; long-term bowel management for all.${r(1,2)}</li><li>Antiseizure treatment; epilepsy often eases in later childhood.</li><li>Specialist care for cardiac, ocular, dental, genitourinary and pectus problems.</li><li>Educational intervention and speech therapy from infancy, with alternative communication.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Seizures respond reasonably well to standard drugs; there is no disease-modifying treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: Hirschsprung disease and cardiac lesions are the immediate risks.</li><li>Adults: constipation and communication remain the main issues.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Abdominal distension with vomiting", "Exclude obstruction and megacolon urgently"],["New seizures at 2 years", "Expected age of onset; start standard treatment"],["Mild phenotype", "Variants preserving some ZEB2 function give milder disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Enterocolitis and obstruction, status epilepticus, cardiac failure, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly with bowel, seizure, growth and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with distinctive face and severe constipation or Hirschsprung disease", [F.s("ZEB2 testing; echocardiogram, renal ultrasound, MRI brain"), F.a, F.d("ZEB2 variant or deletion found?"), F.b([["Yes", F.e("Mowat-Wilson syndrome: bowel management, seizure care, organ surveillance, communication support")], ["No", F.e("Other Hirschsprung-associated syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Hirschsprung disease in a newborn", "Enterocolitis and death", "Investigate delayed meconium promptly"],["Treating constipation casually", "Obstruction and megacolon", "Long-term bowel management"],["No cardiac or renal imaging", "Anomalies missed", "Scan every child at diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "ZEB2.")}
${qa("Intern/MO", "Which ear finding is characteristic?", "Uplifted fleshy earlobes with a central depression.")}
${qa("Specialist", "What proportion develop epilepsy?", "About 70 to 75 per cent, usually starting between 1 and 4 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Mowat-Wilson syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1412/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Mowat-Wilson syndrome: clinical evolution in 87 patients (via search summary). <a href="https://www.nature.com/articles/gim2017221" target="_blank" rel="noopener">Genetics in Medicine</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic basis, genetics, management list, cohort findings and genotype correlation", "<span class='warn'>Search summary</span>", "GeneReviews/2018 cohort"],["Earlobe sign and gestalt, bowel risks, epilepsy course and drug response, organ screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mwscalc"]], "qc")}
` }
]
});
