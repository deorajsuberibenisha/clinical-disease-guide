/* Coffin-Lowry syndrome — NEW (batch N-447, 22 Dec 2026). Related: intellectual-disability-adult, devdelay-child, epilepsy-child, scoliosis, hearing-loss, genetic-counselling, microdeletion-syndromes, short-stature, osteoporosis-adult, kabuki-syndrome. Sources (search summaries): GeneReviews RPS6KA3-related intellectual disability NBK1346 (PubMed 20301520 — stimulus-induced drop attacks that are disabling and respond variably to pharmacological treatment, requiring avoidance of triggering stimuli and protection from falls; developmental and educational support, antiseizure medications, cardiological care, hearing correction, treatment of sleep apnoea); Hahn and Hanauer, Eur J Med Genet 2012 (terminology of cataplexy, non-epileptic collapses with atonia, exaggerated startle, hyperekplexia and drop episodes; the chosen term stimulus-induced drop episodes; non-epileptic nature and poorly understood mechanism); French HAS national protocol and Swedish rare disease resource (drop attacks in about 20%); MedlinePlus and Cleveland Clinic (soft hands with short tapered fingers; radiographic spine, finger and long bone changes). The hand and facial gestalt, X-linked inheritance with variably affected carrier mothers, the trigger pattern of the episodes and their misdiagnosis as epilepsy, the practical safety measures and limited drug options, and adult cardiac, spinal and hearing problems recalled, marked. Calculator: clscalc. */
registerPage({
id: "coffin-lowry-syndrome",
title: "Coffin-Lowry syndrome",
subtitle: "GeneReviews and national protocols (via search summary): stimulus-induced drop attacks can be disabling and respond variably to pharmacological treatment, necessitating avoidance of triggering stimuli and protection from falls, with broader management including developmental and educational support, antiseizure medications, cardiological care, correction of hearing impairment and treatment of sleep apnoea; the episodes have been called cataplexy, non-epileptic collapses with atonia, exaggerated startle responses, hyperekplexia and drop episodes, and the term stimulus-induced drop episodes was chosen partly because it did not imply any mechanism or pathophysiology, the episodes being non-epileptic with a pathophysiology that is not well understood; soft hands with short tapered fingers are characteristic, and radiographs can show the effects on the spine, fingers and long bones; a French national diagnostic and care protocol estimates drop attacks occur in about 20% of individuals, and a Swedish rare disease resource gives a similar figure of about 20 per cent. Recalled: the physical signature is in the hands — soft, fleshy, puffy hands with short, thick, tapering fingers that feel unmistakable on a handshake — together with a coarse face that becomes more marked with age, a prominent forehead, hypertelorism with downslanting fissures, thick everted lips, a wide mouth with widely spaced teeth, and large soft ears; it is X-linked, caused by RPS6KA3 variants, so boys are severely affected with moderate-to-severe intellectual disability and short stature, while carrier females are variably and usually mildly affected, which matters greatly for counselling since a mother with mild learning difficulty and coarse features may herself be the carrier; the drop episodes are the feature that defines daily safety and they are distinctive — a sudden loss of tone on hearing an unexpected noise, being startled, or feeling an intense emotion, with collapse but no loss of consciousness and no postictal state, so they are misdiagnosed as epilepsy for years and treated with antiseizure drugs that do not help; the practical response is protective headgear, walking aids, supervision near stairs and water, and avoidance of sudden stimuli, with drug treatment such as benzodiazepines or selective serotonin reuptake inhibitors tried cautiously and often disappointing; the other major problems are progressive kyphoscoliosis needing orthopaedic surveillance, mitral and aortic valve disease in adults with a high rate of cardiac death, sensorineural hearing loss and obstructive sleep apnoea.",
age: "Children and adults, mainly males", specs: ["neuro","paeds","ortho"],
keywords: ["coffin-lowry syndrome","rps6ka3","stimulus-induced drop episodes","soft puffy hands with tapering fingers","collapse on startle without loss of consciousness","x-linked intellectual disability","progressive kyphoscoliosis","mitral valve disease in adults"],
related: ["intellectual-disability-adult","devdelay-child","epilepsy-child","scoliosis","hearing-loss","genetic-counselling","microdeletion-syndromes","short-stature","osteoporosis-adult","kabuki-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Soft, fleshy, puffy hands with short tapering fingers, unmistakable on a handshake, in a boy with intellectual disability, short stature and a coarsening face, make Coffin-Lowry syndrome; the sudden collapses on hearing an unexpected noise or being startled, without loss of consciousness, are NOT epilepsy, respond poorly to antiseizure drugs, and need protective headgear and supervision — and carrier mothers may be mildly affected.${r(1,2)}</p>
<div class="glance">
<div><h4>Hands</h4><p>Soft, tapering.</p></div>
<div><h4>Startle</h4><p>Collapse.</p></div>
<div><h4>Not</h4><p>Epilepsy.</p></div>
<div><h4>Spine</h4><p>Watch it.</p></div>
<div><h4>Adult</h4><p>Valve disease.</p></div>
<div><h4>Mother</h4><p>May be affected.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a boy who collapses when startled but never loses consciousness and has no postictal confusion is having stimulus-induced drop episodes, not seizures — stop the antiseizure escalation, provide protective headgear and supervision near stairs and water. Examine the mother, who may be a mildly affected carrier, and arrange echocardiography and spinal review as he grows ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare X-linked disorder from RPS6KA3 variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of RSK2 kinase activity disturbs growth-factor signalling in neurons, bone and connective tissue; the mechanism of the drop episodes is not understood.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>What to call the drop episodes, and whether drugs help.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Soft puffy hands with short tapering fingers; coarse face with prominent forehead, hypertelorism, thick everted lips, large soft ears.</li><li>Moderate-to-severe intellectual disability and short stature in males; variable mild involvement in carrier females.</li><li>Stimulus-induced drop episodes in about 20%; progressive kyphoscoliosis, mitral and aortic valve disease, hearing loss, sleep apnoea.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Epilepsy with atonic seizures", "EEG correlate; postictal state"],["Narcolepsy with cataplexy", "Sleepiness, hypocretin deficiency"],["Hyperekplexia", "Neonatal stiffness; GLRA1"],["Mucopolysaccharidosis", "Organomegaly; urine glycosaminoglycans"],["Alpha-thalassaemia intellectual disability", "ATRX; haemoglobin H inclusions"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>RPS6KA3 sequencing; test the mother where a variant is found.</li><li>Video or careful history of the episodes; EEG to confirm they are non-epileptic.</li><li>Echocardiography, audiology, spine radiographs, sleep assessment.</li></ul>
` },

{ id: "staging", title: "Coffin-Lowry tool", html: `
<p>Enter age and episode frequency: the tool separates drop episodes from seizures and plans safety.</p>
<div class="calc" data-calc="clscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protective headgear, walking aids, supervision near stairs and water, avoidance of sudden stimuli.${r(1,2)}</li><li>Cautious drug trials for drop episodes, recognising that response is variable and often disappointing.</li><li>Orthopaedic surveillance for kyphoscoliosis; cardiological review for valve disease in adults.</li><li>Hearing correction, treatment of sleep apnoea, developmental and educational support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antiseizure drugs do not treat the drop episodes, which are non-epileptic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Carrier females: variably and usually mildly affected; counsel and test.</li><li>Adults: cardiac death from valve disease is a real risk — arrange review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Years of antiseizure treatment", "Reassess: these episodes are non-epileptic"],["Worsening spinal curve", "Orthopaedic referral; curves progress"],["New breathlessness in an adult", "Echocardiogram for mitral or aortic disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Head injury and fractures from falls, respiratory compromise from scoliosis, valvular heart disease, hearing loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual spine, cardiac, hearing and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with intellectual disability who collapses when startled", [F.s("Characterise the episodes; EEG; examine the hands; RPS6KA3 sequencing"), F.a, F.d("Collapse without loss of consciousness, triggered by noise or emotion?"), F.b([["Yes", F.e("Stimulus-induced drop episodes in Coffin-Lowry syndrome: safety measures, stop antiseizure escalation")], ["No", F.e("Epilepsy, cataplexy or syncope")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating drop episodes as seizures", "Years of ineffective drugs", "No loss of consciousness, no postictal state"],["Not examining the mother", "Carrier status and counselling missed", "Assess and test her"],["No cardiac follow-up in adults", "Valve disease and sudden death", "Arrange echocardiography"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "RPS6KA3.")}
${qa("Intern/MO", "Are the drop episodes epileptic?", "No.")}
${qa("Specialist", "What proportion have drop episodes?", "About 20 per cent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. RPS6KA3-related intellectual disability (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301520/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Hahn and Hanauer. Neurological aspects of Coffin-Lowry syndrome (via search summary). <a href="https://ern-ithaca.eu/wp-content/uploads/2020/12/Hahn_CLs_neuro_EJMG2012.pdf" target="_blank" rel="noopener">ERN ITHACA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Nature and frequency of drop episodes, terminology, management list, radiographic findings", "<span class='warn'>Search summary</span>", "GeneReviews/review"],["Hand and facial gestalt, X-linked inheritance and carrier mothers, safety measures, adult cardiac risk", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "clscalc"]], "qc")}
` }
]
});
