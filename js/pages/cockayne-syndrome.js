/* Cockayne syndrome — NEW (batch N-431, 22 Dec 2026). Related: xeroderma-pigmentosum, microcephaly-macrocephaly, devdelay-child, hearing-loss, photodermatoses, cataract, progeria, moderate-acute-malnutrition, epilepsy-child, genetic-counselling. Sources (search summaries): GeneReviews Cockayne syndrome NBK1342 (PubMed 20301516 — biallelic ERCC6/ERCC8 variants, ERCC6 ~65% and ERCC8 ~35%, growth failure with variable onset, symptomatic treatment list including gastrostomy, educational programmes, tremor and spasticity medication, physiotherapy for contractures); MedlinePlus Genetics Cockayne syndrome (autosomal recessive; serious reaction to metronidazole causing life-threatening liver failure; DNA repair and photosensitivity); CoSyNH natural history study of 102 individuals (PubMed 26204423); PMC7250278, PMC4857186; Genet Mol Biol review. Clinical timeline and appearance, eye and ear findings, absence of skin cancer, neuroimaging features, subtypes and survival, hypertension and renal involvement, supportive care list and other drug cautions recalled, marked. Calculator: cocalc. */
registerPage({
id: "cockayne-syndrome",
title: "Cockayne syndrome",
subtitle: "GeneReviews, MedlinePlus and the CoSyNH natural history study (via search summary): diagnosis rests on biallelic pathogenic variants in ERCC6 or ERCC8, with ERCC6 (CSB) accounting for roughly 65% of cases and ERCC8 (CSA) roughly 35%, inherited autosomal recessively; growth failure and multisystem involvement are central, with variable age of onset and rate of progression, and microcephaly, impaired postnatal growth and premature pathological ageing are described as hallmarks; faulty DNA repair underlies the photosensitivity and is suspected to contribute to the other features; people with Cockayne syndrome have a serious reaction to metronidazole, which can cause life-threatening liver failure; listed symptomatic treatments include feeding gastrostomy when needed, individualised educational programmes, medications for tremor and spasticity, and physiotherapy to prevent contractures; the Cockayne Syndrome Natural History (CoSyNH) study of 102 individuals is the most complete clinical evaluation and includes recommendations for care. Recalled: classically a child who develops normally for the first year or two and then loses skills, with growth arrest producing the \"cachectic dwarfism\" picture — thin limbs, sunken eyes, a beaked nose, loss of subcutaneous fat, prominent ears and dental caries; progressive sensorineural hearing loss, pigmentary retinopathy with poor night vision, cataracts (sometimes congenital in severe type II), optic atrophy, and severe photosensitivity with burning after brief sun exposure but, unlike xeroderma pigmentosum, no increase in skin cancer; neurological disease — microcephaly, learning disability, ataxia, tremor, spasticity, peripheral neuropathy, and characteristic calcification of the basal ganglia with \"tigroid\" white matter demyelination on MRI; also hypertension and progressive renal impairment, dental caries and joint contractures; subtypes — type I classic, type II severe with onset at birth (cerebro-oculo-facio-skeletal/COFS spectrum), type III mild and late, and XP-CS overlap; median survival about 12 years in type I and under 7 in type II; management is entirely supportive — nutrition and gastrostomy, hearing aids, ophthalmology, dental prevention, physiotherapy, blood pressure and renal monitoring, photoprotection, anticonvulsants as needed — and drugs to avoid include metronidazole and, in some reports, cisplatin and aminoglycosides.",
age: "Infants, children and young adults", specs: ["neuro","paeds","derm"],
keywords: ["cockayne syndrome","ercc6 ercc8","cachectic dwarfism","child loses skills with small head","sunken eyes beaked nose child","basal ganglia calcification child","metronidazole liver failure genetic","pigmentary retinopathy deafness child"],
related: ["xeroderma-pigmentosum","microcephaly-macrocephaly","devdelay-child","hearing-loss","photodermatoses","cataract","progeria","moderate-acute-malnutrition","epilepsy-child","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who developed normally for a year or two and then stopped growing and began losing skills, with a small head, sunken eyes, a beaked nose, deafness, retinal pigmentation and severe sunburn after brief exposure, has Cockayne syndrome from ERCC6 or ERCC8 variants; unlike xeroderma pigmentosum there is no excess of skin cancer, the course is progressive neurodegeneration, care is wholly supportive — feeding, hearing, vision, physiotherapy and blood pressure — and metronidazole must never be given because it can cause fatal liver failure.${r(1,2)}</p>
<div class="glance">
<div><h4>Start</h4><p>Normal, then loss.</p></div>
<div><h4>Head</h4><p>Microcephaly.</p></div>
<div><h4>Eyes</h4><p>Retinopathy.</p></div>
<div><h4>Ears</h4><p>Deafness.</p></div>
<div><h4>Sun</h4><p>Burns, no cancer.</p></div>
<div><h4>Never</h4><p>Metronidazole.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, write "no ${dr("metronidazole")}" prominently in the notes and on any allergy card for a child with Cockayne syndrome — it is a common prescription for diarrhoea and can cause fatal liver failure here. Practical local care is feeding support and growth monitoring, hearing and eye assessment, dental prevention, physiotherapy and annual blood pressure and creatinine ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; type I median survival about 12 years, type II under 7 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CSA and CSB are needed for transcription-coupled nucleotide excision repair; damaged DNA blocks transcription in neurons and other long-lived cells, causing degeneration as well as photosensitivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Subtype boundaries and prognosis estimates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Growth arrest, microcephaly, loss of subcutaneous fat, ageing appearance.</li><li>Sensorineural deafness, pigmentary retinopathy, cataract, optic atrophy.</li><li>Ataxia, tremor, spasticity, neuropathy; basal ganglia calcification.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Xeroderma pigmentosum", "Freckling and skin cancers, no growth arrest"],["Trichothiodystrophy", "Brittle sulphur-deficient hair, no neurodegeneration of this type"],["Bloom syndrome", "Facial telangiectasia, early cancers, normal development"],["Mitochondrial disease", "Lactate, stroke-like episodes, different MRI"],["Congenital infection", "Serology, intracranial calcification pattern"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ERCC6 and ERCC8 sequencing (panel for overlap syndromes).</li><li>MRI brain (calcification, tigroid white matter), audiometry, ophthalmology.</li><li>Growth, blood pressure, creatinine, dental assessment.</li></ul>
` },

{ id: "staging", title: "Cockayne syndrome tool", html: `
<p>Enter age and weight, and note findings: the tool sets out supportive care and drug cautions.</p>
<div class="calc" data-calc="cocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Never give metronidazole; caution with cisplatin and aminoglycosides.${r(1,2)}</li><li>Nutrition, gastrostomy when swallowing fails; dental prevention.</li><li>Hearing aids, ophthalmology review, physiotherapy for contractures.</li><li>Photoprotection; anticonvulsants, tremor and spasticity treatment as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Record the metronidazole warning clearly in the notes and with the family.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Type II (onset at birth): palliative focus, early feeding support.</li><li>Schools: individualised programme, hearing and vision adaptation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diarrhoea needing treatment", "Use an alternative — not metronidazole"],["Failing swallow", "Discuss gastrostomy early"],["New hypertension", "Check renal function; treat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neurodegeneration, deafness, blindness, renal failure, aspiration, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly multidisciplinary review; palliative care involvement when appropriate.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Growth arrest with developmental regression and sun sensitivity", [F.s("MRI, audiometry, eye review; ERCC6/ERCC8 testing"), F.a, F.d("Biallelic ERCC6 or ERCC8 variants?"), F.b([["Yes", F.e("Cockayne syndrome: supportive care; avoid metronidazole")], ["No", F.e("Other repair, mitochondrial or congenital infection causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing metronidazole", "Fatal liver failure", "Flag on every record"],["Expecting skin cancers", "Wrong counselling", "Photosensitivity without skin cancer excess"],["Delaying feeding support", "Aspiration and weight loss", "Early gastrostomy discussion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two genes?", "ERCC6 and ERCC8.")}
${qa("Intern/MO", "Which drug is dangerous?", "Metronidazole.")}
${qa("Specialist", "Imaging hallmark?", "Basal ganglia calcification with tigroid white matter change.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Cockayne syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1342/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cockayne Syndrome Natural History study, 102 individuals (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26204423/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and proportions, hallmarks, metronidazole warning, supportive list", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Clinical timeline, eye and ear findings, imaging, subtypes and survival", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cocalc"]], "qc")}
` }
]
});
