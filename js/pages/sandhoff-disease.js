/* Sandhoff disease — NEW (batch N-437, 22 Dec 2026). Related: lysosomal-storage-disorders, inborn-errors-metabolism, devdelay-child, floppy-infant, epilepsy-child, splenomegaly-approach, niemann-pick-disease, aspiration-pneumonia, cerebral-palsy, genetic-counselling. Sources (search summaries): GeneReviews Hexosaminidase A deficiency and HEXB-related disorders NBK579484 (PubMed 35420740 — diagnosis by low hexosaminidase A and B activity with biallelic HEXB variants, variants of uncertain significance neither establish nor exclude, no consensus criteria, phenotypic continuum of acute infantile, subacute juvenile and late-onset disease, symptomatic treatment, avoidance of prolonged immobility, contractures, pressure sores and falls); NORD Sandhoff disease (no cure, supportive management, nutrition and hydration, airway, anticonvulsants); MedlinePlus Genetics; Cleveland Clinic summary (infantile deterioration and death by 3–4 years from respiratory complications). The subunit biology and the contrast with Tay–Sachs, visceral storage as the bedside difference, the startle response and the infantile timeline, later-onset phenotypes including psychosis and motor neurone mimicry, the nature of the cherry-red spot, and the practical supportive and counselling plan recalled, marked. Calculator: sandcalc. */
registerPage({
id: "sandhoff-disease",
title: "Sandhoff disease",
subtitle: "GeneReviews and patient-organisation summaries (via search summary): diagnosis rests on enzyme testing showing low hexosaminidase A and hexosaminidase B activity together with biallelic HEXB variants, and identification of biallelic HEXB variants of uncertain significance does not establish or rule out the diagnosis; no consensus clinical diagnostic criteria have been published; the disease comprises a phenotypic continuum encompassing acute infantile, subacute juvenile and late-onset disease; there is currently no cure, management is based on the symptoms and is mostly supportive, with supportive measures including ensuring proper nutrition and hydration, keeping the airway open, and seizure control with anticonvulsants, and advice to avoid prolonged immobility and situations that raise the risk of contractures, pressure sores and falls; infantile disease is the most severe form, with rapid deterioration and death by about 3 or 4 years, often from complications of respiratory infection. Recalled: this is the sister condition of Tay–Sachs disease — in Tay–Sachs the alpha subunit (HEXA) fails so only hexosaminidase A is lost, while in Sandhoff the beta subunit (HEXB) fails so both hexosaminidase A and B are lost, and GM2 ganglioside accumulates in neurons in both; clinically they are nearly identical except that Sandhoff disease also has visceral storage, so hepatosplenomegaly and sometimes bone changes are present, which is the bedside point of difference; the infantile form begins at 3–6 months with loss of acquired skills, an exaggerated startle to sound that is so characteristic it should prompt the diagnosis, progressive weakness and hypotonia, then spasticity, seizures, blindness with a cherry-red macular spot in most, macrocephaly from gliosis, and a vegetative state by the second year; juvenile and late-onset forms present with ataxia, dystonia, lower motor neurone weakness that can mimic spinal muscular atrophy or motor neurone disease, psychiatric disturbance including psychosis, and slower decline over decades; the cherry-red spot is not a deposit but the normal fovea standing out against a pale, swollen surrounding retina; diagnosis is by white-cell enzyme assay, which is cheap and definitive; management is wholly supportive — feeding and aspiration prevention with early gastrostomy discussion, antiseizure drugs, secretion control, positioning and contracture prevention, respiratory physiotherapy and prompt antibiotics for chest infection, and palliative planning with the family from the outset; carrier testing and prenatal diagnosis are available, and genetic counselling matters because parents are often young with further pregnancies planned.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["sandhoff disease","hexb","gm2 gangliosidosis","exaggerated startle to sound baby","cherry red spot","loss of skills infant with big liver","hexosaminidase a and b deficiency","tay-sachs variant"],
related: ["lysosomal-storage-disorders","inborn-errors-metabolism","devdelay-child","floppy-infant","epilepsy-child","splenomegaly-approach","niemann-pick-disease","aspiration-pneumonia","cerebral-palsy","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant who was developing normally and now loses skills from about 3–6 months, startles violently to sound, is becoming floppy then stiff, and — unlike Tay–Sachs disease — has an enlarged liver and spleen, has Sandhoff disease; a white-cell enzyme assay showing loss of both hexosaminidase A and B is cheap and definitive, there is no cure, and the work is feeding, seizures, chest care and honest palliative planning with the family.${r(1,2)}</p>
<div class="glance">
<div><h4>Starts</h4><p>3–6 months.</p></div>
<div><h4>Clue</h4><p>Startle to sound.</p></div>
<div><h4>Eye</h4><p>Cherry-red spot.</p></div>
<div><h4>Liver</h4><p>Enlarged.</p></div>
<div><h4>Test</h4><p>Hex A and B.</p></div>
<div><h4>Care</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an exaggerated startle to a hand clap in a baby who is losing skills should lead straight to fundoscopy and a white-cell enzyme assay through a referral laboratory. Because there is no cure, local priorities are feeding and aspiration prevention, seizure control, chest physiotherapy, and early conversation with the family about goals of care and future pregnancies ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive GM2 gangliosidosis; infantile form commonest ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of the beta subunit removes both hexosaminidase A and B, so GM2 ganglioside accumulates in neurons and, unlike Tay–Sachs disease, in viscera too.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No consensus diagnostic criteria exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile: loss of skills from 3–6 months, exaggerated startle, hypotonia then spasticity, seizures, blindness, macrocephaly.</li><li>Hepatosplenomegaly and sometimes bone changes — the difference from Tay–Sachs disease.</li><li>Juvenile and late-onset: ataxia, dystonia, lower motor neurone weakness, psychosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Tay–Sachs disease", "Only hexosaminidase A deficient; no visceromegaly"],["Niemann–Pick disease", "Sphingomyelinase deficiency; foam cells"],["GM1 gangliosidosis", "Beta-galactosidase deficiency; bone dysplasia"],["Krabbe disease", "Galactocerebrosidase deficiency; irritability, neuropathy"],["Spinal muscular atrophy", "Late-onset Sandhoff may mimic it — check enzymes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>White-cell hexosaminidase A and B activity.</li><li>HEXB sequencing; fundoscopy for a cherry-red spot.</li><li>MRI, EEG and swallow assessment as needed.</li></ul>
` },

{ id: "staging", title: "Sandhoff disease tool", html: `
<p>Enter age at onset and current age: the tool frames the phenotype and the care plan.</p>
<div class="calc" data-calc="sandcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feeding and hydration; discuss gastrostomy early to reduce aspiration.${r(1,2)}</li><li>Seizure control with antiseizure drugs; secretion management.</li><li>Positioning, physiotherapy and avoidance of prolonged immobility to prevent contractures, pressure sores and falls.</li><li>Prompt antibiotics for chest infection; palliative planning and genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; ${dr("levetiracetam")} and other antiseizure drugs are used symptomatically.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infantile form: death usually by 3–4 years, often from respiratory infection.</li><li>Late-onset: psychiatric features may dominate and delay diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated chest infections", "Swallow assessment, gastrostomy, physiotherapy, early antibiotics"],["Family asking about cure", "Be honest: care is supportive; offer counselling and prenatal testing"],["Adult with ataxia and psychosis", "Check hexosaminidase — late-onset disease is missed for years"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, status epilepticus, contractures, pressure sores, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly multidisciplinary review with feeding, seizure and respiratory assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant losing skills with exaggerated startle", [F.s("Fundoscopy; white-cell hexosaminidase A and B"), F.a, F.d("Both enzymes low?"), F.b([["Yes", F.e("Sandhoff disease: HEXB testing, supportive care, counselling")], ["No", F.e("Tay–Sachs if only hex A low; other storage diseases")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing the startle sign", "Late diagnosis", "Clap and watch the baby"],["Assuming Tay–Sachs", "Wrong gene tested", "Visceromegaly points to Sandhoff"],["Delaying feeding decisions", "Aspiration and distress", "Discuss gastrostomy early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "HEXB.")}
${qa("Intern/MO", "Which enzymes are deficient?", "Hexosaminidase A and B.")}
${qa("Specialist", "What distinguishes it clinically from Tay–Sachs disease?", "Visceral storage with hepatosplenomegaly.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. HEXB-related disorders (via search summary). <a href="https://www.pubmed.gov/35420740/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NORD. Sandhoff disease (via search summary). <a href="https://rarediseases.org/rare-diseases/sandhoff-disease/" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme and genetic diagnosis, phenotypic continuum, supportive measures, prognosis", "<span class='warn'>Search summary</span>", "GeneReviews/NORD"],["Subunit biology, Tay–Sachs contrast, startle sign, late-onset phenotypes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sandcalc"]], "qc")}
` }
]
});
