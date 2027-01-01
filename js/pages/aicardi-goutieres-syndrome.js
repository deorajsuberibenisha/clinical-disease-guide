/* Aicardi–Goutières syndrome — NEW (batch N-438, 22 Dec 2026). Related: cerebral-palsy, devdelay-child, epilepsy-child, stroke-child, chilblains, glaucoma, intellectual-disability-adult, alexander-disease, inborn-errors-metabolism, genetic-counselling. Sources (search summaries): PMC7495410 and PMC7617338 (type I interferonopathy, JAK1/2 inhibition improving cutaneous and systemic manifestations, six-gene interferon signature scored by median z scores with a threshold of 1.96, nine causative genes, usually autosomal recessive, Alexander disease as a mimic, falling interferon score on baricitinib with thrombocytosis, leukopenia and infection as risks); PMC10175907 real-world study of 11 patients (reduced interferon activity in blood and cerebrospinal fluid); PMC10390657 RNU7-1 case report (transient improvement, discontinued for adverse effects); PMC9215962 and PMC9357135 (neutropenia with exposure, notably in SAMHD1); NHS England evidence review 1930 (symptom-based management, off-label use). The infant presentation and acquired microcephaly, the congenital-infection mimicry with the calcification, white matter and cerebrospinal fluid triad, chilblains in about 40%, genotype-specific features including SAMHD1 vascular disease, and the supportive management list recalled, marked. Calculator: agscalc. */
registerPage({
id: "aicardi-goutieres-syndrome",
title: "Aicardi–Goutières syndrome",
subtitle: "Reviews and cohort reports (via search summary): the condition is a type I interferonopathy, and JAK1/2 inhibition was proposed to blunt chronic interferon signalling and has been trialled with clear improvements in cutaneous and systemic manifestations; elevated interferon signalling is central to the diagnosis, and the interferon signature is a six-gene score calculated from the expression of interferon-signalling genes normalised to housekeeping genes and summed as median z scores, counted positive at 1.96 or above; mutations in nine genes can cause the syndrome and the pattern is usually autosomal recessive, and leukodystrophies such as Alexander disease can mimic it; with baricitinib the interferon-signalling score decreased during treatment, with thrombocytosis, leukopenia and infection as the main risks, and a 2023 real-world study of 11 patients reported a reduction of interferon antiviral activity in blood and cerebrospinal fluid, a fall in serum interferon alpha protein and decreased expression of interferon-induced genes in blood; outcomes are mixed — in an RNU7-1 case report treatment brought modest, transient improvements and was discontinued for persistent and worsening adverse effects, and in a cohort analysis neutropenia increased with baricitinib exposure, most notably in the SAMHD1 group; an NHS England evidence review stated that treatment of monogenic interferonopathies is currently based on symptom management and that baricitinib use for them is off-label, and a separate review noted there is no specific and effective treatment. Recalled: the classic presentation is an infant who, after a normal pregnancy, develops a subacute encephalopathy in the first year with irritability, inconsolable crying, fever without infection, loss of skills and acquired microcephaly, ending in severe spastic dystonic quadriparesis; the crucial practical point is that the picture closely mimics congenital infection — the classic triad of intracranial calcification (especially basal ganglia), white matter abnormality and cerebrospinal fluid lymphocytosis with raised interferon alpha leads to repeated negative TORCH screens, and many children are treated for presumed congenital cytomegalovirus before the diagnosis is made; chilblain-like lesions on fingers, toes and ears, worse in cold weather, are present in about 40% and are the most useful external clue; other features — glaucoma, hypothyroidism, hepatosplenomegaly with transaminitis in the neonatal period, and in some genotypes a later-onset milder phenotype with spastic paraparesis and preserved cognition, or an overlap with systemic lupus erythematosus; the genes most often involved are TREX1, RNASEH2A/B/C, SAMHD1, ADAR1 and IFIH1, and SAMHD1 disease carries a risk of cerebral large-vessel disease and moyamoya, so vascular imaging matters; management — supportive care for tone, feeding, seizures and pain, physiotherapy and posture management, treatment of chilblains with warmth and avoidance of cold, glaucoma and thyroid surveillance, and JAK inhibition in specialist centres with blood counts and infection monitoring.",
age: "Newborns, infants and children", specs: ["neuro","rheum","paeds"],
keywords: ["aicardi-goutieres syndrome","type i interferonopathy","intracranial calcification with negative torch","chilblains infant","csf lymphocytosis interferon alpha","trex1 samhd1","pseudo-torch","baricitinib jak inhibitor"],
related: ["cerebral-palsy","devdelay-child","epilepsy-child","stroke-child","chilblains","glaucoma","intellectual-disability-adult","alexander-disease","inborn-errors-metabolism","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with irritability, inconsolable crying, fevers without infection and loss of skills whose scan shows basal ganglia calcification and white matter change, and whose TORCH screens keep coming back negative, has Aicardi–Goutières syndrome; chilblains on fingers, toes and ears in cold weather are the most useful external clue, cerebrospinal fluid shows lymphocytosis with raised interferon alpha, and JAK inhibition lowers interferon markers in specialist hands but remains off-label.${r(1,2)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Congenital infection.</p></div>
<div><h4>Scan</h4><p>Calcification.</p></div>
<div><h4>CSF</h4><p>Lymphocytes, interferon.</p></div>
<div><h4>Skin</h4><p>Chilblains.</p></div>
<div><h4>Head</h4><p>Stops growing.</p></div>
<div><h4>Trial</h4><p>JAK inhibitor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, repeatedly negative congenital infection screens in a baby with intracranial calcification should raise this diagnosis rather than prompt another screen. Look at the fingers, toes and ears in cold weather — chilblains are free evidence. Care here is supportive: tone, feeding, seizures, pain and posture, with glaucoma and thyroid checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; nine genes; usually autosomal recessive ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defects in nucleic acid sensing and metabolism leave self-derived nucleic acids to trigger chronic type I interferon production, damaging brain and vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether JAK inhibition changes neurological outcome.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Subacute encephalopathy in the first year with irritability, fevers and loss of skills.</li><li>Acquired microcephaly; spastic dystonic quadriparesis.</li><li>Chilblains in about 40%; glaucoma, hypothyroidism, neonatal hepatosplenomegaly.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Congenital cytomegalovirus", "Positive virology; periventricular calcification"],["Congenital toxoplasmosis", "Serology; chorioretinitis"],["Alexander disease", "GFAP variant; frontal white matter, macrocephaly"],["Systemic lupus erythematosus", "Overlap with some genotypes; autoantibodies"],["Band-like calcification with polymicrogyria", "Occludin-related pseudo-TORCH"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT or MRI for calcification and white matter change.</li><li>Cerebrospinal fluid cell count and interferon alpha; blood interferon signature.</li><li>Gene panel (TREX1, RNASEH2A/B/C, SAMHD1, ADAR1, IFIH1); vascular imaging in SAMHD1 disease.</li></ul>
` },

{ id: "staging", title: "Aicardi–Goutières tool", html: `
<p>Enter age and interferon score: the tool frames diagnosis, surveillance and treatment.</p>
<div class="calc" data-calc="agscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive care for tone, feeding, seizures and pain; posture management.${r(1,2)}</li><li>Keep warm and avoid cold to limit chilblains.</li><li>Glaucoma and thyroid surveillance; vascular imaging in SAMHD1 disease.</li><li>JAK inhibition in specialist centres with blood count and infection monitoring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Baricitinib is off-label; thrombocytosis, leukopenia, neutropenia and infection are the main risks.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: may present with hepatosplenomegaly and transaminitis.</li><li>Later-onset genotypes: spastic paraparesis with preserved cognition.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third negative TORCH screen", "Stop screening; send the gene panel and cerebrospinal fluid interferon"],["Stroke in a child with SAMHD1 disease", "Large-vessel disease and moyamoya occur — image the vessels"],["Falling neutrophils on treatment", "Monitor counts; dose reduction or stopping may be needed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe motor disability, epilepsy, blindness from glaucoma, stroke, infection on treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly multidisciplinary review; counts monthly while on JAK inhibition.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant encephalopathy with intracranial calcification", [F.s("Congenital infection screen; cerebrospinal fluid; interferon signature"), F.a, F.d("Infection screens negative with raised interferon?"), F.b([["Yes", F.e("Aicardi–Goutières syndrome: gene panel, supportive care, specialist referral")], ["No", F.e("Congenital infection and other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeating infection screens", "Months lost", "Send the gene panel"],["Not examining the extremities", "Best clue missed", "Look for chilblains"],["Ignoring vessels in SAMHD1 disease", "Stroke", "Vascular imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which imaging finding?", "Intracranial calcification, especially basal ganglia.")}
${qa("Intern/MO", "Which skin sign?", "Chilblains.")}
${qa("Specialist", "Which treatment lowers interferon markers?", "JAK1/2 inhibition, for example baricitinib, off-label.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Aicardi–Goutières syndrome and JAK inhibition (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7495410" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NHS England evidence review on monogenic interferonopathies (via search summary). <a href="https://www.england.nhs.uk/wp-content/uploads/2021/07/1930-Evidence-Review-Final.pdf" target="_blank" rel="noopener">NHS England</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Interferonopathy classification, interferon signature scoring, baricitinib data and risks", "<span class='warn'>Search summary</span>", "Reviews/cohorts"],["Infant presentation, congenital infection mimicry, chilblains, genotype-specific features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "agscalc"]], "qc")}
` }
]
});
