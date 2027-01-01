/* Microcephalic osteodysplastic primordial dwarfism type II — NEW (batch N-452, 22 Dec 2026). Related: moyamoya, stroke-child, short-stature, 3m-syndrome, silver-russell-syndrome, genetic-counselling, scoliosis, devdelay-child, microdeletion-syndromes, dental-caries. Sources (search summaries): Perry et al., Pediatr Neurol 2013 (PubMed 23498563 — review of 147 published cases with cerebrovascular disease in 47, or 32%, including moyamoya and aneurysms; proposed evidence-based screening approach; insufficient data to link phenotypic features with cerebrovascular disease); PMC8139163 and later analysis (64% diagnosed with moyamoya, intracranial aneurysms or both; younger age at moyamoya than aneurysm diagnosis; neurovascular risk persisting across the shortened lifespan); Stanford registry of 25 patients (screening at diagnosis and at least every 12 to 18 months by magnetic resonance angiography or computed tomographic angiography, allowing revascularisation and aneurysm treatment); GeneReviews NBK535455 on related disorders (biallelic PCNT variants; PCNT also linked to Seckel syndrome). The retrospective nature and absence of a consensus guideline are noted in the sources. The extreme growth and craniofacial phenotype, the relative preservation of intelligence despite profound microcephaly, the framing of cerebrovascular disease as the central message, metabolic complications and anaesthetic hazard recalled, marked. Calculator: mopdcalc. */
registerPage({
id: "microcephalic-osteodysplastic-primordial-dwarfism",
title: "Microcephalic osteodysplastic primordial dwarfism type II",
subtitle: "Studies and a registry (via search summary): a review of 147 published cases found cerebrovascular disease in 47, or 32%, including moyamoya and aneurysms, describing the condition as a rare autosomal recessive disorder frequently associated with early-onset cerebrovascular disease, and that 2013 review proposed an evidence-based screening approach; a later analysis reported that 64% were diagnosed with moyamoya, intracranial aneurysms or both, that the age at diagnosis for moyamoya was younger than for aneurysms, and that neurovascular risk persisted across the shortened lifespan; a registry of 25 patients suggests screening for moyamoya disease be performed at the time of diagnosis and at least every 12 to 18 months using magnetic resonance angiography or computed tomographic angiography, the authors arguing that early detection allows revascularisation and aneurysm treatment that can prevent or minimise long-term sequelae; the condition is caused by biallelic PCNT variants, and PCNT is also listed among genes linked to Seckel syndrome; the evidence is retrospective and case-based with no randomised or prospective data, cohorts are small and overlapping, there were insufficient data to determine whether specific phenotypic features track with cerebrovascular disease, the 12 to 18 month interval comes from a single registry's analysis and should be treated as expert opinion, and no formal consensus guideline was found. Recalled: the clinical picture is extreme and recognisable — severe proportionate growth restriction beginning before birth, with birth weight and length far below the third centile and adult height usually around 100 cm, profound microcephaly, a prominent nose with a sloping forehead, small widely spaced teeth with abnormal enamel, a high-pitched voice, and skeletal changes including short limbs, hip dysplasia and scoliosis; despite the profound microcephaly intelligence is often only mildly impaired, which surprises clinicians and matters greatly for how these children are educated and treated; the condition that kills is the cerebrovascular disease, and this is the single message of the chapter, because a child with this diagnosis can have a stroke from moyamoya or a subarachnoid haemorrhage from an aneurysm at an age when no one is looking for either, and the lesions are treatable by revascularisation or aneurysm repair — so the screening angiography is not academic; the other recognised problems are insulin resistance with early type 2 diabetes, obesity and hypertension, so metabolic screening belongs in adolescence, and anaesthesia is hazardous because of the small airway and cervical abnormality.",
age: "Newborns, children and adults", specs: ["neuro","paeds","ortho"],
keywords: ["microcephalic osteodysplastic primordial dwarfism","mopd type ii","pcnt","extreme primordial dwarfism with microcephaly","moyamoya in a very small child","intracranial aneurysm surveillance","stroke in primordial dwarfism","insulin resistance with dwarfism"],
related: ["moyamoya","stroke-child","short-stature","3m-syndrome","silver-russell-syndrome","genetic-counselling","scoliosis","devdelay-child","microdeletion-syndromes","dental-caries"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Extreme proportionate growth restriction from before birth with profound microcephaly, a prominent nose, small abnormal teeth and a high-pitched voice is microcephalic osteodysplastic primordial dwarfism type II; intelligence is often only mildly impaired, and the thing that kills is cerebrovascular disease — around a third to two-thirds develop moyamoya or an aneurysm, both treatable, so screening angiography at diagnosis and every 12-18 months is the point of the diagnosis.${r(1,2)}</p>
<div class="glance">
<div><h4>Size</h4><p>Extreme smallness.</p></div>
<div><h4>Head</h4><p>Very small.</p></div>
<div><h4>Mind</h4><p>Often near normal.</p></div>
<div><h4>Vessels</h4><p>Moyamoya, aneurysm.</p></div>
<div><h4>Screen</h4><p>Angiography.</p></div>
<div><h4>Later</h4><p>Insulin resistance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the one thing that must happen after this diagnosis is vascular imaging of the brain — magnetic resonance angiography or computed tomographic angiography at diagnosis and every 12 to 18 months. A child can have a stroke or a subarachnoid haemorrhage at an age when no one is looking, and both moyamoya and aneurysms are treatable. Do not assume severe intellectual disability from the head size ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive PCNT disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pericentrin is needed for centrosome function and mitotic spindle organisation; its loss restricts cell number, giving extreme smallness, and weakens cerebral vessel walls.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The screening interval rests on a single registry and is expert opinion.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe proportionate prenatal and postnatal growth restriction, adult height usually about 100 cm; profound microcephaly.</li><li>Prominent nose with sloping forehead, small widely spaced teeth with abnormal enamel, high-pitched voice; short limbs, hip dysplasia, scoliosis.</li><li>Moyamoya and intracranial aneurysms in a third to two-thirds; insulin resistance, early type 2 diabetes, obesity and hypertension; intelligence often only mildly impaired.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Seckel syndrome", "Overlapping; also PCNT in some"],["Silver-Russell syndrome", "Relative macrocephaly and asymmetry"],["3-M syndrome", "Normal head size; CUL7"],["Fetal alcohol spectrum disorder", "Exposure history; different facies"],["Cornelia de Lange syndrome", "Synophrys, limb reduction; NIPBL"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Magnetic resonance angiography or computed tomographic angiography at diagnosis and at least every 12 to 18 months.</li><li>PCNT sequencing; skeletal survey including hips and spine.</li><li>Glucose, glycated haemoglobin, lipids and blood pressure from adolescence; dental assessment.</li></ul>
` },

{ id: "staging", title: "Primordial dwarfism tool", html: `
<p>Enter age and months since last angiography: the tool drives the vascular surveillance and metabolic screening.</p>
<div class="calc" data-calc="mopdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Vascular surveillance as above, with referral for revascularisation or aneurysm treatment when lesions are found.${r(1,2)}</li><li>Metabolic screening from adolescence for insulin resistance, diabetes, obesity and hypertension.</li><li>Orthopaedic care for hip dysplasia and scoliosis; dental care for abnormal enamel.</li><li>Plan anaesthesia carefully: the airway is small and the cervical spine may be abnormal.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters growth; growth hormone is ineffective here.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: moyamoya is diagnosed earlier than aneurysms.</li><li>Adults: neurovascular risk persists across the shortened lifespan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache or transient weakness", "Urgent vascular imaging"],["Anaesthetic planned", "Airway and cervical spine assessment in advance"],["Family told nothing can be done", "The vascular lesions are treatable"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, subarachnoid haemorrhage, type 2 diabetes, hip and spine disease, dental loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Vascular imaging every 12-18 months; annual metabolic, orthopaedic and dental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Extremely small child with profound microcephaly", [F.s("PCNT sequencing; magnetic resonance or computed tomographic angiography; skeletal survey"), F.a, F.d("Moyamoya or aneurysm found?"), F.b([["Yes", F.e("Refer for revascularisation or aneurysm treatment")], ["No", F.e("Repeat angiography in 12-18 months; metabolic and orthopaedic care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No vascular imaging", "Preventable stroke or haemorrhage", "Image at diagnosis and every 12-18 months"],["Assuming severe intellectual disability", "Child educated below capacity", "Intelligence is often only mildly impaired"],["Unprepared anaesthesia", "Airway and cervical complications", "Assess in advance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "PCNT.")}
${qa("Intern/MO", "Which vascular lesions occur?", "Moyamoya and intracranial aneurysms.")}
${qa("Specialist", "How often is screening angiography suggested?", "At diagnosis and at least every 12 to 18 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Perry et al. Cerebrovascular disease in microcephalic osteodysplastic primordial dwarfism (via search summary). <a href="https://ern-ithaca.eu/wp-content/uploads/2020/12/Perry_OPDcerebrovasc_PediatrNeurol2013.pdf" target="_blank" rel="noopener">ERN ITHACA</a></li>
<li id="ref-2">Cerebrovascular outcomes in primordial dwarfism (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8139163" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cerebrovascular frequencies, screening interval and modality, gene and overlap with Seckel syndrome, limits of the evidence", "<span class='warn'>Search summary</span>", "2013 review/registry"],["Growth and craniofacial phenotype, relative preservation of intelligence, metabolic complications, anaesthetic hazard", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mopdcalc"]], "qc")}
` }
]
});
