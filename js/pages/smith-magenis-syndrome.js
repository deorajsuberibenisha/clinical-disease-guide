/* Smith-Magenis syndrome — NEW (batch N-446, 22 Dec 2026). Related: microdeletion-syndromes, intellectual-disability-adult, devdelay-child, insomnia-adult, epilepsy-child, genetic-counselling, hearing-loss, scoliosis, obesity-child, kabuki-syndrome. Sources (search summaries): GeneReviews Smith-Magenis syndrome NBK1310 (PubMed 20301487 — considering acebutolol, melatonin, tasimelteon and beta-1 adrenergic antagonists for sleep disorders, monitored psychotropic trials and behavioural therapy); Boone et al. 2011 PMC3140606 (inverted melatonin rhythm documented in a child and an adult with RAI1 mutations; uncertainty whether RAI1 is the only gene in the region affecting it); NORD (inverted melatonin rhythm in over 90% of studied cases); Sleep Foundation (up to 95%; limited research on treating sleep); MedlinePlus Genetics (biting, hitting, head banging and skin picking); PMC4559928 (behavioural disturbance and treatment strategies; multidisciplinary care). The physiological explanation of the day-night reversal and the years of delay before it is treated, the deletion and point-mutation proportions, the facial gestalt, the specific behavioural signature including self-hugging, nail pulling and object insertion, the commonly missed medical problems, and the sleep-first treatment strategy recalled, marked. Calculator: smscalc. */
registerPage({
id: "smith-magenis-syndrome",
title: "Smith-Magenis syndrome",
subtitle: "Reviews and GeneReviews (via search summary): a 2011 case report tested whether a RAI1 mutation alone could invert the melatonin rhythm and documented it in a child and an adult with RAI1 mutations, while noting it remains unknown whether RAI1 is the only gene in the region that affects melatonin rhythm; an inverted melatonin rhythm is reported in over 90% of studied cases, with one source giving a figure of up to 95%; biting, hitting, head banging and skin picking are common, and sleep disruption is thought to worsen these behaviours; GeneReviews recommends considering acebutolol, melatonin, tasimelteon and beta-1 adrenergic antagonists for sleep disorders, alongside monitored psychotropic trials and behavioural therapy, and another source describes combining exogenous melatonin with daytime blockade of endogenous melatonin using acebutolol, reporting better sleep timing and behaviour, with multidisciplinary care described as standard; treating sleep in this condition is hard because of limited research. Recalled: everything about this syndrome follows from the inverted melatonin rhythm — melatonin peaks in the middle of the day instead of at night, so the child is sleepy in the afternoon and wide awake, agitated and destructive at two in the morning, and because every other explanation is tried first the family is usually exhausted for years before anyone measures or treats the rhythm; the deletion is of 17p11.2 in about nine in ten and a RAI1 point mutation in the rest, and the physical gestalt is a broad square face with brachycephaly, a flat midface, deep-set eyes, a tented upper lip and, in older children, a prognathic jaw with a hoarse deep voice; the behavioural signature is remarkably specific and recognising it is often what leads to the diagnosis — self-hugging or spasmodic upper body squeeze when excited, onychotillomania, which is pulling out one's own fingernails and toenails, and polyembolokoilamania, which is inserting objects into body orifices, alongside sudden mood swings, aggression and attention seeking; the medical problems that are missed are peripheral neuropathy with reduced pain sensation, which hides injuries, ophthalmological disease including iris anomalies, microcornea and retinal detachment, congenital heart disease, renal anomalies, hypothyroidism, hypercholesterolaemia, scoliosis and a high rate of middle ear disease and hearing loss; the practical approach is to treat the sleep disorder first, because sleep is the lever that moves behaviour, using evening melatonin together with a morning beta-1 blocker to suppress the daytime peak, with behavioural therapy and environmental structure, reserving psychotropic drugs for specific targets with explicit monitoring.",
age: "Infants, children and adults", specs: ["paeds","psych","neuro"],
keywords: ["smith-magenis syndrome","rai1 17p11.2 deletion","inverted melatonin rhythm","awake and agitated at night sleepy by day","self-hugging spasmodic upper body squeeze","onychotillomania nail pulling","reduced pain sensation hides injury","melatonin with morning beta blocker"],
related: ["microdeletion-syndromes","intellectual-disability-adult","devdelay-child","insomnia-adult","epilepsy-child","genetic-counselling","hearing-loss","scoliosis","obesity-child","kabuki-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who is sleepy in the afternoon and wide awake, agitated and destructive at two in the morning, who self-hugs when excited, pulls out their own nails and has a broad square face with a tented upper lip, has Smith-Magenis syndrome; melatonin peaks in the middle of the day instead of at night, and treating the sleep disorder — evening melatonin with a morning beta-1 blocker — is the lever that moves the behaviour.${r(1,2)}</p>
<div class="glance">
<div><h4>Night</h4><p>Wide awake.</p></div>
<div><h4>Day</h4><p>Sleepy.</p></div>
<div><h4>Hugs</h4><p>Itself when excited.</p></div>
<div><h4>Nails</h4><p>Pulled out.</p></div>
<div><h4>Pain</h4><p>Reduced.</p></div>
<div><h4>Treat</h4><p>Sleep first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about the SHAPE of the sleep problem rather than whether the child sleeps: afternoon sleepiness with night-time wakefulness in a child with intellectual disability and self-injury points here. Treat sleep first with evening melatonin where available, plus behavioural structure. Reduced pain sensation means injuries and fractures are missed, so examine carefully ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; 17p11.2 deletion in about 90%, RAI1 point mutation in the rest (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RAI1 haploinsufficiency inverts the melatonin rhythm so that secretion peaks by day, disrupting sleep and, through sleep loss, behaviour.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best drug combination for the sleep disorder.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Inverted melatonin rhythm in over 90%: daytime sleepiness with night-time waking and agitation.</li><li>Self-hugging, onychotillomania, polyembolokoilamania, head banging, skin picking, sudden mood swings.</li><li>Broad square face, brachycephaly, flat midface, tented upper lip, hoarse deep voice; peripheral neuropathy with reduced pain sensation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Prader-Willi syndrome", "Hyperphagia, neonatal hypotonia; 15q11 methylation"],["Potocki-Lupski syndrome", "17p11.2 DUPLICATION; different behaviour"],["Autism spectrum disorder", "No inverted melatonin rhythm or characteristic facies"],["Down syndrome", "Karyotype"],["Lesch-Nyhan syndrome", "Severe self-mutilation with hyperuricaemia"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chromosomal microarray for 17p11.2 deletion, then RAI1 sequencing if negative.</li><li>Echocardiogram, renal ultrasound, thyroid function, lipids.</li><li>Ophthalmology including retinal assessment; audiology; spine radiographs.</li></ul>
` },

{ id: "staging", title: "Smith-Magenis tool", html: `
<p>Enter age and sleep pattern, and note behaviours: the tool sets out the sleep-first plan.</p>
<div class="calc" data-calc="smscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the sleep disorder first: evening melatonin with a morning beta-1 adrenergic blocker such as acebutolol to suppress the daytime peak; tasimelteon has been used.${r(1,2)}</li><li>Behavioural therapy and environmental structure; psychotropic drugs only for specific targets with explicit monitoring.</li><li>Surveillance for cardiac, renal, thyroid, lipid, eye, hearing and spinal problems.</li><li>Examine carefully for unreported injury because of reduced pain sensation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Evidence for sleep treatment is limited; the combination approach is based on small studies and practice.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hypotonia and feeding difficulty, with the sleep pattern emerging later.</li><li>Adults: obesity, behaviour and sleep remain central; hypercholesterolaemia is common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Years of failed behaviour programmes", "Treat the sleep disorder first"],["Unexplained limp or swelling", "Reduced pain sensation hides injury — image it"],["Sedatives tried without effect", "Address the rhythm, not just sedation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Injury from self-harm and unrecognised trauma, obesity, retinal detachment, scoliosis, family exhaustion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly with sleep, behaviour, growth, lipids, thyroid, eye and hearing review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intellectual disability with night waking and self-injury", [F.s("Ask about daytime sleepiness and night-time agitation; chromosomal microarray"), F.a, F.d("17p11.2 deletion or RAI1 variant found?"), F.b([["Yes", F.e("Smith-Magenis syndrome: treat sleep first, behavioural support, organ surveillance")], ["No", F.e("Other causes of intellectual disability with self-injury")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating behaviour without treating sleep", "No improvement", "Sleep is the lever"],["Assuming normal pain response", "Injuries missed", "Examine and image readily"],["Missing the behavioural signature", "Diagnosis delayed years", "Ask about self-hugging and nail pulling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which region is deleted?", "17p11.2.")}
${qa("Intern/MO", "What is inverted?", "The melatonin rhythm — it peaks by day.")}
${qa("Specialist", "What is the first treatment priority?", "The sleep disorder.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Smith-Magenis syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301487/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Inverted melatonin rhythm with RAI1 mutations (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3140606" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Inverted melatonin rhythm and its frequency, self-injury, drug options for sleep", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Physiological explanation of day-night reversal, deletion proportions, behavioural signature, missed medical problems", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "smscalc"]], "qc")}
` }
]
});
