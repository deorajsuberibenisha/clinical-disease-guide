/* Megalencephalic leukoencephalopathy with subcortical cysts — NEW (batch N-433, 22 Dec 2026). Related: canavan-disease, alexander-disease, microcephaly-macrocephaly, hydrocephalus-child, epilepsy-child, cerebral-palsy, devdelay-child, metachromatic-leukodystrophy, spasticity-management, genetic-counselling. Sources (search summaries): Megalencephalic leukoencephalopathy with subcortical cysts: a variant update and review of the literature, 2024 (PMC10938252 — MLC1 and GLIALCAM biallelic disease, mild course relative to other leukodystrophies but motor problems, epilepsy and slow cognitive decline, no treatment, 151 MLC1 and 29 GLIALCAM variants, ~5% unexplained); characterization of disease variants PubMed 29661901 (remitting MLC2B from heterozygous dominant GLIALCAM, preserved motor function, intellectual disability and autism, imaging improvement over years); Neurology 2018 PubMed 23079554 (clinical and MRI features do not distinguish MLC1 from GLIALCAM classic disease); MedlinePlus Genetics; Front Genet 2024 10.3389/fgene.2024.1352947. Macrocephaly in the first year with otherwise normal development, slow deterioration with retained walking, seizure provocation by minor head trauma, cyst distribution and growth, affected populations, differential and practical care recalled, marked. Calculator: mlccalc. */
registerPage({
id: "megalencephalic-leukoencephalopathy",
title: "Megalencephalic leukoencephalopathy with subcortical cysts",
subtitle: "Reviews (via search summary): biallelic recessive variants in MLC1 or GLIALCAM cause classic disease, whose central feature is infant-onset swelling of the brain's white matter, and compared with many other leukodystrophies it has a mild clinical course, though a 2024 review notes affected people experience motor problems, epilepsy and slow cognitive decline, with no treatment available; a remitting form (MLC2B) is caused by heterozygous dominant GLIALCAM variants, and those patients invariably had a milder phenotype with preservation of motor function, while intellectual disability and autism were relatively frequent, and in this group the swelling and T2 signal change disappear over the years; the swelling of abnormal cerebral white matter is most prominent in the first few years of life, cysts are usually anterior temporal, and a 2018 study found that clinical and MRI features did not distinguish classic disease caused by MLC1 from that caused by GLIALCAM; a 2024 variant update covers 151 MLC1 and 29 GLIALCAM variants, and roughly 5% of patients have no identified mutation in MLC1 or HEPACAM. Recalled: the classic presentation is macrocephaly noticed in the first year — often very large, crossing well above the 97th centile — in a baby who is otherwise developing normally, which is the striking mismatch that should prompt MRI; early motor milestones are usually attained, then slow deterioration over years with ataxia and spasticity, while walking is often retained into the teens or twenties; epilepsy is common and usually responds to treatment, but minor head trauma can provoke prolonged seizures or transient deterioration, so head protection is advised; cognition declines slowly and late; MRI is distinctive — diffusely swollen, abnormal cerebral white matter with relative sparing of central structures, and subcortical cysts in the anterior temporal region and often the frontoparietal region, which enlarge with time; the condition is common in certain groups with high consanguinity, including populations in India (notably the Agrawal community), Libya and Turkey, so family history and origin matter; differential — Canavan and Alexander disease (other macrocephalic leukodystrophies), glutaric aciduria type 1, benign familial macrocephaly, hydrocephalus; there is no specific treatment, so care is antiseizure medicines, physiotherapy, head protection, school support, and accurate genetic counselling, which is especially valuable because the remitting dominant form has a very different outlook from the classic recessive disease.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["megalencephalic leukoencephalopathy","mlc1","glialcam","subcortical cysts","very large head normal development","macrocephaly leukodystrophy","anterior temporal cyst","van der knaap disease"],
related: ["canavan-disease","alexander-disease","microcephaly-macrocephaly","hydrocephalus-child","epilepsy-child","cerebral-palsy","devdelay-child","metachromatic-leukodystrophy","spasticity-management","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby whose head is far above the 97th centile but who is otherwise developing normally is the classic picture of megalencephalic leukoencephalopathy with subcortical cysts; MRI shows diffusely swollen white matter with cysts in the anterior temporal region, the course is slower than most leukodystrophies with walking often retained into adult life, minor head trauma can provoke seizures or transient deterioration, and distinguishing the recessive classic disease from the remitting dominant form matters greatly for what the family is told.${r(1,2)}</p>
<div class="glance">
<div><h4>Head</h4><p>Very large.</p></div>
<div><h4>Baby</h4><p>Otherwise well.</p></div>
<div><h4>MRI</h4><p>Swollen, cysts.</p></div>
<div><h4>Course</h4><p>Slow.</p></div>
<div><h4>Risk</h4><p>Head knocks.</p></div>
<div><h4>Forms</h4><p>Classic vs remitting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a very large head in a thriving baby is usually benign familial macrocephaly or hydrocephalus, but MRI showing swollen white matter with anterior temporal cysts changes the diagnosis completely. Ask about consanguinity and family origin. Advise head protection and treat seizures; there is no specific treatment, so counselling is the main value of confirming it ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare overall but clustered in consanguineous populations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MLC1 and GlialCAM sit in astrocyte end-feet and regulate ion and water movement; losing them causes chronic white matter oedema and vacuolation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term outlook and why some dominant cases remit.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Marked macrocephaly in the first year with normal early development.</li><li>Slow motor decline with ataxia and spasticity; walking often retained for years.</li><li>Epilepsy, usually treatable; seizures or deterioration after minor head injury.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Canavan disease", "Raised N-acetylaspartate, rapid decline"],["Alexander disease", "Frontal predominance, GFAP variant"],["Glutaric aciduria type 1", "Striatal injury after illness, organic acids"],["Benign familial macrocephaly", "Normal MRI, family heads also large"],["Hydrocephalus", "Ventricular enlargement, treatable"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain (diffuse white matter swelling with anterior temporal cysts).</li><li>MLC1 and GLIALCAM (HEPACAM) sequencing.</li><li>Head circumference charting; EEG if seizures.</li></ul>
` },

{ id: "staging", title: "MLC tool", html: `
<p>Enter age and head circumference centile: the tool guides imaging, genetics and advice.</p>
<div class="calc" data-calc="mlccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiseizure medicines; most epilepsy responds.${r(1,2)}</li><li>Head protection and avoidance of contact sports.</li><li>Physiotherapy, spasticity management, school support.</li><li>Genetic counselling distinguishing classic recessive from remitting dominant disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific treatment exists; management is symptomatic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Remitting form: better outlook, but intellectual disability and autism are frequent.</li><li>Consanguineous families: carrier testing and counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Prolonged seizure after a fall", "Treat as status; reinforce head protection"],["Family asks about prognosis", "Separate classic from remitting form first"],["Large head, well baby", "MRI before reassurance if growth crosses centiles"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Epilepsy, progressive ataxia and spasticity, late cognitive decline.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly neurology, development and seizure review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with marked macrocephaly", [F.s("MRI brain; chart head circumference"), F.a, F.d("Swollen white matter with anterior temporal cysts?"), F.b([["Yes", F.e("MLC: sequence MLC1 and GLIALCAM; head protection, seizure care")], ["No", F.e("Benign macrocephaly, hydrocephalus or other leukodystrophy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassuring on a big head alone", "Diagnosis missed", "Image when centiles are crossed"],["Assuming rapid decline", "Needless despair", "The course is usually slow"],["Ignoring head trauma risk", "Provoked seizures", "Advise protection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where are the cysts?", "Anterior temporal region, often also frontoparietal.")}
${qa("Intern/MO", "Which two genes?", "MLC1 and GLIALCAM (HEPACAM).")}
${qa("Specialist", "What distinguishes the remitting form?", "Heterozygous dominant GLIALCAM variants, with imaging and symptoms improving over years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MLC: a variant update and review of the literature, 2024 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10938252/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MLC: characterization of disease variants (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29661901/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and forms, course, imaging, variant numbers", "<span class='warn'>Search summary</span>", "Reviews"],["Macrocephaly presentation, head trauma risk, populations, practical care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mlccalc"]], "qc")}
` }
]
});
