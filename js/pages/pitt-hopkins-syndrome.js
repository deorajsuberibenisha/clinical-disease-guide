/* Pitt-Hopkins syndrome — NEW (batch N-446, 22 Dec 2026). Related: developmental-epileptic-encephalopathies, intellectual-disability-adult, devdelay-child, epilepsy-child, microdeletion-syndromes, hirschsprung-child, constipation-child, genetic-counselling, cerebral-palsy, refractive-error. Sources (search summaries): GeneReviews Pitt-Hopkins syndrome NBK100240 (PubMed 22934316 — episodic hyperventilation and/or breath-holding while awake in 55-60%, associated with anxiety or excitement and absent in sleep, as a suggestive finding alongside developmental delay, moderate-to-severe intellectual disability, behavioural differences and characteristic facial features; confirmation by heterozygous pathogenic TCF4 variant or 18q21.2 deletion, with karyotype where testing is normal but suspicion is strong; developmental services, individualised education plan with early alternative communication training, behavioural management, possible treatment of the abnormal respiratory pattern, routine management of seizures, myopia, constipation, scoliosis and ankle instability, with sodium valproate mentioned in an older edition); MedlinePlus Genetics and GARD (no generally accepted diagnostic criteria). The harm of escalating investigation and treatment for the breathing episodes, the evolving facial gestalt, the near-universal absence of speech and the case for early communication aids, the severity of constipation and myopia, and the Rett and Angelman differential recalled, marked. Calculator: pthscalc. */
registerPage({
id: "pitt-hopkins-syndrome",
title: "Pitt-Hopkins syndrome",
subtitle: "GeneReviews and reference sources (via search summary): episodic hyperventilation and/or breath-holding while awake is reported in 55–60% of individuals, tends to occur with anxiety or excitement and is not seen during sleep, and is a suggestive finding, so the syndrome should be suspected in individuals with developmental delay, moderate-to-severe intellectual disability, behavioural differences, characteristic facial features and episodic hyperventilation or breath-holding while awake; the diagnosis is suspected on clinical findings and confirmed by identification of a heterozygous pathogenic variant in TCF4 or a deletion of the chromosome region in which TCF4 is located at 18q21.2, and if molecular testing is normal but the syndrome is strongly suspected a karyotype should be considered, since a rearrangement disrupting TCF4 without a deletion has been reported, while there is not a generally accepted set of diagnostic criteria; management is symptom-based, with developmental services for infants including physical, occupational and speech therapies, an individualised education plan for older children with strong consideration for early training in alternative means of communication, behavioural management strategies, possible treatment of the abnormal respiratory pattern, and routine management of seizures, myopia, constipation, scoliosis and ankle instability, an older source mentioning sodium valproate as a possible option for the breathing pattern. Recalled: the single most valuable thing a clinician can do is to recognise the breathing episodes for what they are, because children are repeatedly investigated for seizures, cardiac disease and asthma, admitted, intubated and given antiseizure drugs for bouts of deep rapid breathing followed by apnoea with cyanosis that are frightening to watch but are a behavioural and brainstem phenomenon, never occur in sleep, and need reassurance and a written explanation for school and emergency departments rather than escalation; the facial gestalt becomes clearer with age — a wide mouth with a thick, tented upper lip and everted lower lip, a broad nasal bridge with a fleshy flared nasal tip, deep-set eyes and cupped ears — and it is combined with absent or near-absent speech, which is almost universal, so communication aids should be introduced early rather than after years of waiting for words; constipation is severe, often needs long-term treatment and is sometimes associated with Hirschsprung disease, and severe myopia is common; most children are happy and sociable with hand stereotypies that invite a mistaken diagnosis of Rett syndrome or Angelman syndrome, which is the usual differential, and a normal MECP2 and UBE3A result should prompt TCF4 testing rather than a stop; treatment remains supportive, and the value of the diagnosis is in stopping unnecessary investigations, supporting communication and counselling the family that recurrence risk is low.",
age: "Newborns, children and adults", specs: ["neuro","paeds"],
keywords: ["pitt-hopkins syndrome","tcf4","18q21.2 deletion","episodic hyperventilation then apnoea while awake","wide mouth with tented upper lip","absent speech with happy disposition","mistaken for rett or angelman","severe constipation with myopia"],
related: ["developmental-epileptic-encephalopathies","intellectual-disability-adult","devdelay-child","epilepsy-child","microdeletion-syndromes","hirschsprung-child","constipation-child","genetic-counselling","cerebral-palsy","refractive-error"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with severe developmental delay, almost no speech, a wide mouth with a thick tented upper lip and a fleshy flared nasal tip, who has frightening bouts of deep rapid breathing followed by apnoea and cyanosis that never happen in sleep, has Pitt-Hopkins syndrome; recognising the episodes stops years of seizure and cardiac investigation, and communication aids should start early rather than after waiting for words.${r(1,2)}</p>
<div class="glance">
<div><h4>Breathing</h4><p>Bouts when awake.</p></div>
<div><h4>Never</h4><p>In sleep.</p></div>
<div><h4>Mouth</h4><p>Wide, tented lip.</p></div>
<div><h4>Speech</h4><p>Almost none.</p></div>
<div><h4>Gene</h4><p>TCF4.</p></div>
<div><h4>Do</h4><p>Stop the work-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, give these families a written explanation of the breathing episodes for school and for the emergency department — they are frightening but benign, never occur in sleep, and do not need intubation or antiseizure drugs. Treat constipation long term and check for severe myopia. A normal MECP2 or UBE3A result should lead to TCF4 testing, not to stopping ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; almost always a de novo TCF4 variant or deletion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>TCF4 haploinsufficiency disrupts a transcription factor needed for neuronal development, affecting cortical function, speech networks and brainstem respiratory control.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether any drug helps the breathing pattern.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Moderate-to-severe intellectual disability with absent or near-absent speech; happy sociable disposition with hand stereotypies.</li><li>Episodic hyperventilation then breath-holding with cyanosis while awake, in 55-60%, never in sleep.</li><li>Wide mouth with thick tented upper lip, broad nasal bridge with flared fleshy tip, deep-set eyes, cupped ears; severe constipation, myopia, seizures, scoliosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Angelman syndrome", "Ataxic gait, laughter, 15q11 methylation or UBE3A"],["Rett syndrome", "Regression with hand-wringing; MECP2 in girls"],["Mowat-Wilson syndrome", "Hirschsprung disease with distinctive uplifted earlobes; ZEB2"],["Cyanotic congenital heart disease", "Desaturation persists in sleep; echocardiogram"],["Seizure disorder", "EEG correlate; episodes occur in sleep too"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TCF4 sequencing and deletion analysis of 18q21.2; karyotype if negative with strong suspicion.</li><li>EEG where seizures are suspected; oximetry during an episode to document that saturations recover.</li><li>Ophthalmology for myopia; assessment for Hirschsprung disease where constipation is severe.</li></ul>
` },

{ id: "staging", title: "Pitt-Hopkins tool", html: `
<p>Enter age and note features: the tool supports the diagnosis and the management plan.</p>
<div class="calc" data-calc="pthscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early physical, occupational and speech therapy; introduce alternative communication in infancy.${r(1,2)}</li><li>Explain the breathing episodes and give a written plan for school and emergency services.</li><li>Long-term treatment of constipation; routine management of seizures, myopia, scoliosis and ankle instability.</li><li>Behavioural management strategies and family support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug reliably changes the breathing pattern; ${dr("valproate")} is mentioned in older sources only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: feeding difficulty and hypotonia dominate.</li><li>Adults: mobility, communication and constipation remain the main issues.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Episode in the emergency department", "Reassure, document recovery, avoid intubation and antiseizure escalation"],["Normal MECP2 and UBE3A", "Test TCF4 next"],["Intractable constipation", "Consider Hirschsprung disease and refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, fractures from falls, severe constipation, visual impairment, scoliosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly developmental, seizure, bowel and eye review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe delay with absent speech and breathing episodes", [F.s("Ask whether episodes occur in sleep; TCF4 sequencing and 18q21.2 deletion analysis"), F.a, F.d("Episodes only while awake, with TCF4 abnormality?"), F.b([["Yes", F.e("Pitt-Hopkins syndrome: explain the episodes, start communication aids, supportive care")], ["No", F.e("Angelman, Rett or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating the episodes as seizures", "Unnecessary drugs and admissions", "They never occur in sleep"],["Waiting for speech before offering aids", "Years of lost communication", "Introduce aids in infancy"],["Stopping at a normal Angelman or Rett test", "Diagnosis missed", "Test TCF4"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "TCF4.")}
${qa("Intern/MO", "When do the breathing episodes occur?", "Only while awake, never in sleep.")}
${qa("Specialist", "What should follow a normal MECP2 and UBE3A result?", "TCF4 sequencing and 18q21.2 deletion analysis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Pitt-Hopkins syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK100240/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Pitt-Hopkins syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/pitt-hopkins-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Frequency and nature of the breathing episodes, diagnostic route, management list", "<span class='warn'>Search summary</span>", "GeneReviews"],["Harm of escalation, facial gestalt, communication aids, constipation and the Rett/Angelman differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pthscalc"]], "qc")}
` }
]
});
