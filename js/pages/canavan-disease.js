/* Canavan disease — NEW (batch N-432, 22 Dec 2026). Related: metachromatic-leukodystrophy, krabbe-disease, microcephaly-macrocephaly, x-linked-adrenoleukodystrophy, devdelay-child, cerebral-palsy, neoseizure-child, inborn-errors-metabolism, genetic-counselling, epilepsy-child. Sources (search summaries): Canavan disease reviews PMC4501231 (typically fatal by age 10, wide variation in survival); Cell & Bioscience 2024 review 10.1186/s13578-024-01224-6 (PubMed 38582917 — aspartoacylase loss, N-acetylaspartate build-up, destabilising ASPA variants, protein misfolding framing, ongoing gene therapy trials); Front Cell Neurosci 2021 10.3389/fncel.2021.661928 (gene-therapy model for myelin repair); PubMed 11589315 (symptomatic treatment, seizure control). Founder variants and populations, the 3–6 month presentation with head lag and progressive macrocephaly in a floppy infant, juvenile forms, urinary N-acetylaspartate testing, MRI and spectroscopy findings, differential and the supportive care list recalled, marked. Calculator: cancalc. */
registerPage({
id: "canavan-disease",
title: "Canavan disease",
subtitle: "Reviews (via search summary): a fatal autosomal recessive leukodystrophy, described in a 2015 review as typically fatal by age 10 though survival varies widely; loss of the aspartoacylase enzyme means N-acetylaspartate is not broken down, and its build-up drives the disease; a 2024 review reports that most disease-linked ASPA variants destabilise the protein, so the authors describe Canavan disease as largely a protein misfolding disorder, and note that ongoing gene therapy trials are under way and that variant classification matters for future treatment; a 2021 review frames the disease as a model for gene-therapy-mediated myelin repair and covers setbacks and successes to date; before gene therapy, treatment was mostly symptomatic, such as seizure control; the search did not retrieve current trial outcomes or guidance on managing macrocephaly. Recalled: one of the leukodystrophies over-represented in Ashkenazi Jewish populations (founder variants p.Glu285Ala and p.Tyr231Ter), also seen worldwide with consanguinity; the classic infantile form presents between 3 and 6 months with head lag and poor head control, hypotonia that later becomes spasticity, failure to attain milestones, and progressive macrocephaly — the head crosses centiles while the child is floppy, which is the single most useful bedside clue; later — optic atrophy and blindness, seizures, feeding difficulty, gastro-oesophageal reflux, irritability and sleep disturbance; milder juvenile forms exist with speech delay and mild motor problems and normal head size; diagnosis — raised N-acetylaspartate in urine (the key biochemical test, easily available in specialist laboratories), confirmed by ASPA gene testing; MRI shows diffuse symmetrical white matter signal change involving subcortical U-fibres with, in many cases, involvement of the globus pallidus and thalamus and sparing of the putamen, and MR spectroscopy shows a towering N-acetylaspartate peak, which is essentially diagnostic; differential — Alexander disease (also macrocephaly, frontal predominance, GFAP), megalencephalic leukoencephalopathy with subcortical cysts, Tay-Sachs, glutaric aciduria type 1, mucopolysaccharidoses; management is supportive — feeding and gastrostomy, seizure control, spasticity management with physiotherapy and botulinum toxin, treatment of reflux, communication aids, hearing and vision support, respiratory care and palliative care planning; carrier screening is offered in Ashkenazi Jewish populations alongside Tay-Sachs.",
age: "Infants and children", specs: ["neuro","paeds"],
keywords: ["canavan disease","aspa","aspartoacylase","n-acetylaspartate","floppy baby with large head","leukodystrophy macrocephaly","head lag big head infant","ashkenazi carrier screening"],
related: ["metachromatic-leukodystrophy","krabbe-disease","microcephaly-macrocephaly","x-linked-adrenoleukodystrophy","devdelay-child","cerebral-palsy","neoseizure-child","inborn-errors-metabolism","genetic-counselling","epilepsy-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A floppy infant of three to six months who cannot hold their head up yet whose own head is crossing centiles upward has a leukodystrophy with macrocephaly, and the first test is urinary N-acetylaspartate, which is raised in Canavan disease; MR spectroscopy showing a towering N-acetylaspartate peak is effectively diagnostic, ASPA testing confirms it, and although gene therapy trials are under way, care today is supportive — feeding, seizures, spasticity, vision and palliative planning.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>3–6 months.</p></div>
<div><h4>Tone</h4><p>Floppy.</p></div>
<div><h4>Head</h4><p>Growing fast.</p></div>
<div><h4>Urine</h4><p>High NAA.</p></div>
<div><h4>MRS</h4><p>Huge NAA peak.</p></div>
<div><h4>Care</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, plot head circumference at every visit — a floppy baby whose head is crossing centiles should not be labelled cerebral palsy without imaging. MRI at JDWNRH showing diffuse symmetrical white matter change including the U-fibres, together with a urine sample sent for organic acids and N-acetylaspartate, will usually make the diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; commonest in Ashkenazi Jewish populations; infantile form usually fatal in the first decade ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aspartoacylase normally breaks down N-acetylaspartate in oligodendrocytes; its accumulation causes spongy degeneration of myelin, and most disease variants destabilise the enzyme protein.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Survival estimates; status of gene therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Head lag and hypotonia from 3–6 months, later spasticity.</li><li>Progressive macrocephaly with failure to attain milestones.</li><li>Optic atrophy, seizures, reflux, irritability and poor sleep.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Alexander disease", "Macrocephaly with frontal white matter predominance, GFAP"],["Megalencephalic leukoencephalopathy", "Large head, subcortical cysts, milder course"],["Tay-Sachs disease", "Cherry-red spot, startle, no macrocephaly early"],["Glutaric aciduria type 1", "Macrocephaly, striatal injury after illness"],["Hydrocephalus", "Ventricular enlargement, treatable"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinary N-acetylaspartate; ASPA gene testing.</li><li>MRI brain and MR spectroscopy.</li><li>Vision, hearing, swallowing and seizure assessment.</li></ul>
` },

{ id: "staging", title: "Canavan disease tool", html: `
<p>Enter age and head circumference centile: the tool guides testing and supportive care.</p>
<div class="calc" data-calc="cancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feeding support and gastrostomy when swallowing fails.${r(1,2)}</li><li>Seizure control; spasticity management and physiotherapy.</li><li>Treat reflux; communication, vision and hearing support.</li><li>Palliative care planning and family support; carrier testing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment is established; gene therapy remains investigational.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Juvenile form: milder, with speech delay and normal head size.</li><li>Ashkenazi families: carrier screening alongside Tay-Sachs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent aspiration", "Swallow assessment, gastrostomy, reflux treatment"],["Severe irritability", "Check pain, reflux, constipation and positioning"],["Family asks about gene therapy", "Explain trial status honestly; refer if a trial is accessible"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, seizures, contractures, blindness, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly multidisciplinary review with palliative input.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floppy infant with enlarging head", [F.s("MRI and spectroscopy; urinary N-acetylaspartate"), F.a, F.d("N-acetylaspartate raised?"), F.b([["Yes", F.e("Canavan disease: ASPA testing, supportive care, counselling")], ["No", F.e("Other macrocephalic leukodystrophies and metabolic causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not plotting head circumference", "Key clue missed", "Measure at every visit"],["Labelling as cerebral palsy", "No diagnosis or counselling", "Progressive course needs imaging"],["Skipping spectroscopy", "Diagnosis delayed", "The NAA peak is decisive"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme is deficient?", "Aspartoacylase.")}
${qa("Intern/MO", "Bedside clue?", "A floppy infant with a rapidly enlarging head.")}
${qa("Specialist", "Diagnostic imaging finding?", "A towering N-acetylaspartate peak on MR spectroscopy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Canavan disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4501231" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Aspartoacylase and Canavan disease, 2024 review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38582917/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme and NAA mechanism, variant destabilisation, gene therapy status, prognosis", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation and macrocephaly clue, urine test, MRI and MRS, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cancalc"]], "qc")}
` }
]
});
