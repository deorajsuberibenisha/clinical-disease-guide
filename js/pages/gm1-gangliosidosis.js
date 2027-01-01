/* GM1 gangliosidosis — NEW (batch N-437, 22 Dec 2026). Related: lysosomal-storage-disorders, inborn-errors-metabolism, sandhoff-disease, dystonia, devdelay-child, scoliosis, splenomegaly-approach, floppy-infant, aspiration-pneumonia, genetic-counselling. Sources (search summaries): GeneReviews GLB1-related disorders NBK164500 (biallelic GLB1 variants, autosomal recessive, relation to Morquio B, diagnosis by leukocyte or fibroblast beta-galactosidase activity and GLB1 testing, odontoid hypoplasia in late-infantile and endplate irregularities in juvenile disease, ECG and echocardiogram every 1–3 years, multidisciplinary care, risks with anaesthesia and some psychotropic drugs); PMC8044076 and Front Genet 2021 12:734878 (three types as a continuum, onset and prognosis by type, adult form marked by dystonia, fatal aspiration bronchopneumonia in all subtypes); PMC8446533 (about 261 pathogenic variants); MedlinePlus Genetics. The infantile storage phenotype with dermal melanocytosis and hydrops, the juvenile and adult pictures, the practical significance of odontoid hypoplasia for anaesthesia, and the supportive management list recalled, marked. Calculator: gm1calc. */
registerPage({
id: "gm1-gangliosidosis",
title: "GM1 gangliosidosis",
subtitle: "GeneReviews and reviews (via search summary): the disease results from biallelic variants in GLB1, which encodes acid beta-galactosidase, and is inherited in an autosomal recessive manner, with roughly 261 pathogenic variants described as of 2021; GLB1 is also involved in Morquio B, so the two are considered related GLB1 disorders; it is usually split into three groups by age at onset — type I infantile, type II late-infantile and juvenile, type III adult or chronic — described as a continuum rather than sharply separate categories; the infantile form is the most severe, with symptoms appearing before 6 months and death usually in early childhood, the late-infantile form starts around 18 months and the juvenile form around age 5 and may extend into early adulthood, and the adult form is the mildest and is mainly marked by dystonia; diagnosis is usually made by measuring beta-galactosidase activity in leukocytes or fibroblasts, with GLB1 genetic testing; radiographs can help separate late-infantile from juvenile disease, since odontoid hypoplasia appears in the late-infantile form while endplate irregularities are seen in the juvenile form; cardiac monitoring is recommended with an electrocardiogram and echocardiogram every one to three years; there is no disease-modifying therapy, care is best coordinated by specialists in several fields, anaesthesia and certain psychotropic drugs carry risks, and bronchopneumonia from recurrent aspiration can be fatal in all three subtypes. Recalled: the infantile form is the one that looks like a storage disease at a glance — coarse facial features, hepatosplenomegaly, a cherry-red macular spot in about half, dysostosis multiplex on X-ray, hypotonia with failure to thrive and rapid neurological regression, and sometimes hydrops fetalis or a Mongolian-spot-like extensive dermal melanocytosis that is a useful newborn clue; the juvenile form presents with gait disturbance, ataxia and slow regression with fewer dysmorphic features; the adult form is a commonly missed cause of generalised dystonia with parkinsonism and mild skeletal change, diagnosed only when someone thinks to send a white-cell enzyme; odontoid hypoplasia matters practically because it risks atlantoaxial instability and cord injury during anaesthesia or neck manipulation, so cervical imaging before any procedure is essential; management — feeding and aspiration prevention, antiseizure drugs, physiotherapy and contracture prevention, spinal and cardiac surveillance, careful anaesthetic planning with an airway assessment, and palliative support; enzyme replacement is not available, and gene therapy and substrate reduction remain investigational.",
age: "Newborns, children and adults", specs: ["neuro","paeds","ortho"],
keywords: ["gm1 gangliosidosis","glb1","beta-galactosidase deficiency","coarse features with cherry red spot","dysostosis multiplex","adult generalised dystonia storage","odontoid hypoplasia","morquio b"],
related: ["lysosomal-storage-disorders","inborn-errors-metabolism","sandhoff-disease","dystonia","devdelay-child","scoliosis","splenomegaly-approach","floppy-infant","aspiration-pneumonia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with coarse facial features, hepatosplenomegaly, a cherry-red spot and dysostosis multiplex who is regressing has infantile GM1 gangliosidosis, while the adult form is a quietly missed cause of generalised dystonia; leukocyte beta-galactosidase makes the diagnosis in all forms, and the practical traps are odontoid hypoplasia risking cord injury at anaesthesia and aspiration pneumonia, which kills in every subtype.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Coarse, regressing.</p></div>
<div><h4>Bones</h4><p>Dysostosis.</p></div>
<div><h4>Neck</h4><p>Odontoid risk.</p></div>
<div><h4>Adult</h4><p>Dystonia.</p></div>
<div><h4>Test</h4><p>Beta-galactosidase.</p></div>
<div><h4>Kills</h4><p>Aspiration.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a skeletal survey is cheap and shows dysostosis multiplex, which narrows the diagnosis quickly in a regressing infant with coarse features. Image the cervical spine before any anaesthetic — odontoid hypoplasia can cause cord injury during intubation or neck positioning. Swallow care and chest physiotherapy prevent the pneumonia that usually ends life ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; three overlapping forms by age of onset ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acid beta-galactosidase deficiency lets GM1 ganglioside accumulate in neurons and keratan sulphate in bone and connective tissue, giving a combined neurological and skeletal disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How sharply the three types should be separated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile: coarse features, hepatosplenomegaly, cherry-red spot, dysostosis multiplex, regression.</li><li>Juvenile: gait disturbance, ataxia, slower regression, fewer dysmorphic features.</li><li>Adult: generalised dystonia with parkinsonism and mild skeletal change.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mucopolysaccharidoses", "Urine glycosaminoglycans raised; different enzymes"],["Sandhoff disease", "Hexosaminidase A and B low"],["Niemann–Pick disease", "Sphingomyelinase deficiency"],["Morquio B", "Same gene, skeletal phenotype without neurodegeneration"],["Primary dystonia", "Normal enzymes in adults"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Leukocyte or fibroblast beta-galactosidase activity; GLB1 sequencing.</li><li>Skeletal survey including cervical spine; MRI.</li><li>Electrocardiogram and echocardiogram every 1–3 years.</li></ul>
` },

{ id: "staging", title: "GM1 gangliosidosis tool", html: `
<p>Enter age at onset: the tool frames the subtype and the surveillance plan.</p>
<div class="calc" data-calc="gm1calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feeding and aspiration prevention; chest physiotherapy and early antibiotics.${r(1,2)}</li><li>Cervical imaging before anaesthesia; careful airway planning.</li><li>Antiseizure drugs, physiotherapy, contracture and scoliosis care.</li><li>Cardiac surveillance; palliative support and genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No enzyme replacement; caution with some psychotropic drugs and with anaesthesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: hydrops or extensive dermal melanocytosis can be the first clue.</li><li>Adults: dystonia may be the only feature — send the enzyme.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Planned anaesthetic", "Cervical spine imaging and difficult airway plan"],["Progressive scoliosis", "Orthopaedic review; seating and respiratory assessment"],["Adult dystonia not responding to treatment", "Check leukocyte beta-galactosidase"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, cord injury, seizures, cardiomyopathy, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly multidisciplinary review; cardiac and spinal surveillance as above.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Regressing child with coarse features, or adult dystonia", [F.s("Leukocyte beta-galactosidase; skeletal survey"), F.a, F.d("Enzyme activity low?"), F.b([["Yes", F.e("GM1 gangliosidosis: GLB1 testing, spinal and cardiac surveillance")], ["No", F.e("Mucopolysaccharidoses and other storage or dystonia causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Intubating without neck imaging", "Cord injury", "Image the odontoid first"],["Not considering it in adult dystonia", "Diagnosis missed for decades", "Send the enzyme"],["Ignoring swallowing", "Fatal pneumonia", "Swallow assessment and feeding plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Acid beta-galactosidase.")}
${qa("Intern/MO", "Which X-ray finding matters before anaesthesia?", "Odontoid hypoplasia.")}
${qa("Specialist", "Which related disorder shares the gene?", "Morquio B.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. GLB1-related disorders (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK164500/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">GM1 gangliosidosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8044076" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GLB1 genetics, subtypes and prognosis, radiographic and cardiac surveillance", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Infantile phenotype detail, anaesthetic risk from odontoid hypoplasia, adult presentation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gm1calc"]], "qc")}
` }
]
});
