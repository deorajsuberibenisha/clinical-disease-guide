/* Nicolaides-Baraitser syndrome — NEW (batch N-449, 22 Dec 2026). Related: coffin-siris-syndrome, epilepsy-child, developmental-epileptic-encephalopathies, intellectual-disability-adult, devdelay-child, genetic-counselling, microdeletion-syndromes, hearing-loss, short-stature, kabuki-syndrome. Sources (search summaries): GeneReviews SMARCA2-related Nicolaides-Baraitser syndrome NBK321516 (PubMed 26468571 — sparse scalp hair and prominent interphalangeal joints tied to reduced subcutaneous fat; series of 61 with sparse hair in 97%, prominent interphalangeal joints in 85% and intellectual disability in all; digital findings particularly helpful in differentiating from Coffin-Siris syndrome; no consensus criteria, diagnosis by suggestive findings with a heterozygous SMARCA2 pathogenic variant; antiseizure medication under a neurologist or epileptologist, occupational, physical and speech therapy, routine management of refractive errors and hearing loss, at least yearly neurological evaluation, standard therapy for undescended testes and congenital heart defects, prenatal testing possible); MedlinePlus (epilepsy in most, often beginning in infancy, with multiple seizure types that can be difficult to control). The mechanism behind the knobbly joints, the hair and vein findings, the facial evolution, the severity of speech and cognitive involvement relative to Coffin-Siris syndrome, the practical weight of drug-resistant epilepsy, and the physical causes behind behavioural deterioration recalled, marked. Calculator: nbsyncalc. */
registerPage({
id: "nicolaides-baraitser-syndrome",
title: "Nicolaides-Baraitser syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the syndrome is characterised by sparse scalp hair and prominent interphalangeal joints, which are tied to reduced subcutaneous fat, and in a series of 61 individuals sparse hair appeared in 97% and prominent interphalangeal joints in 85%, with intellectual disability in all cases; the digital findings are particularly helpful in differentiating it from Coffin-Siris syndrome; consensus clinical diagnostic criteria have not been established, and the diagnosis is generally made when suggestive clinical findings are paired with a heterozygous SMARCA2 pathogenic variant identified by molecular genetic testing; most affected people have epilepsy which often begins in infancy, affected individuals can experience multiple seizure types, and the seizures can be difficult to control with medication; management recommendations include antiseizure medication for seizures under the care of a neurologist or epileptologist, occupational, physical and speech therapy, routine management of refractive errors and hearing loss, and at least yearly evaluation by a neurologist to assess for and manage seizures, with other problems such as undescended testes and congenital heart defects treated by standard therapy, and prenatal testing possible for pregnancies at theoretical increased risk where the variant is known. Recalled: the reason the hands make the diagnosis is that the prominence of the interphalangeal joints is not arthritis but the skeleton showing through — subcutaneous fat is strikingly reduced, so the fingers look knobbly with swollen-appearing joints and the veins stand out over the scalp and body, and this combination with sparse, slow-growing, fine scalp hair that never needs cutting is nearly unique; the face coarsens with age, with a thick lower lip, a broad nasal base with an upturned tip, anteverted nostrils, a long philtrum and deep-set eyes, while speech is usually absent or limited to a few words and intellectual disability is typically severe, which is more severe on average than in Coffin-Siris syndrome; the feature that dominates daily care is the epilepsy, which is early, multiform and often drug-resistant, frequently needing several drugs and never fully controlled, so families should be counselled realistically and a rescue plan written, and status epilepticus is a leading cause of acute deterioration; short stature and microcephaly are usual, feeding difficulty and constipation are common, and behavioural problems include irritability and self-injury often driven by pain, constipation or seizures rather than by behaviour itself, so a physical cause should always be sought first.",
age: "Children and adults", specs: ["neuro","paeds"],
keywords: ["nicolaides-baraitser syndrome","smarca2","sparse scalp hair with prominent finger joints","reduced subcutaneous fat with visible veins","drug-resistant epilepsy with intellectual disability","absent speech with severe disability","distinguishing from coffin-siris syndrome","knobbly fingers in a child"],
related: ["coffin-siris-syndrome","epilepsy-child","developmental-epileptic-encephalopathies","intellectual-disability-adult","devdelay-child","genetic-counselling","microdeletion-syndromes","hearing-loss","short-stature","kabuki-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sparse, fine, slow-growing scalp hair with knobbly prominent finger joints, in a child with severe intellectual disability, absent speech and early multiform epilepsy, is Nicolaides-Baraitser syndrome; the joints look swollen because subcutaneous fat is reduced and the skeleton shows through — and when such a child deteriorates behaviourally, look for pain, constipation or seizures before calling it behaviour.${r(1,2)}</p>
<div class="glance">
<div><h4>Hair</h4><p>Sparse, fine.</p></div>
<div><h4>Fingers</h4><p>Knobbly.</p></div>
<div><h4>Fat</h4><p>Reduced.</p></div>
<div><h4>Speech</h4><p>Usually absent.</p></div>
<div><h4>Seizures</h4><p>Hard to control.</p></div>
<div><h4>Gene</h4><p>SMARCA2.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, write a rescue plan for seizures and counsel the family realistically that full control is uncommon. When a child with this syndrome becomes irritable or starts self-injuring, search for pain, constipation, dental disease or seizures before adding behavioural medication. ${dr("levetiracetam")} and ${dr("valproate")} are reasonable first choices under neurological supervision ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare de novo SMARCA2 disorder of the BAF chromatin remodelling complex ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Missense SMARCA2 variants in the ATPase domain act dominantly on the BAF complex, disturbing neuronal, hair and adipose development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No consensus diagnostic criteria exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sparse fine scalp hair in about 97%; prominent interphalangeal joints in about 85% from reduced subcutaneous fat, with visible veins.</li><li>Intellectual disability in all, usually severe, with absent or very limited speech; short stature and microcephaly.</li><li>Early, multiform, often drug-resistant epilepsy; coarsening face with thick lower lip, broad upturned nasal tip, long philtrum; feeding difficulty, constipation, irritability and self-injury.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Coffin-Siris syndrome", "Fifth nail hypoplasia, hypertrichosis; milder on average"],["Cornelia de Lange syndrome", "Synophrys, limb reduction; NIPBL"],["Rett syndrome", "Regression with hand stereotypies; MECP2"],["Trichothiodystrophy", "Brittle hair with tiger-tail banding"],["Cockayne syndrome", "Progressive failure to thrive, photosensitivity"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SMARCA2 sequencing, or a BAF-complex panel including ARID1B.</li><li>EEG and, where needed, MRI brain; echocardiography; examination for undescended testes.</li><li>Vision and hearing assessment; constipation and feeding review.</li></ul>
` },

{ id: "staging", title: "Nicolaides-Baraitser tool", html: `
<p>Note the features present: the tool separates it from Coffin-Siris syndrome and plans care.</p>
<div class="calc" data-calc="nbsyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiseizure medication under a neurologist or epileptologist, with at least yearly neurological review and a written rescue plan.${r(1,2)}</li><li>Occupational, physical and speech therapy, with alternative communication.</li><li>Routine management of refractive errors and hearing loss; standard treatment of undescended testes and congenital heart defects.</li><li>Search for pain, constipation, dental disease or seizures whenever behaviour deteriorates.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Seizures often need more than one drug and are frequently not fully controlled.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: seizure onset and feeding difficulty dominate.</li><li>Adults: epilepsy, communication and behaviour remain the main needs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Seizures uncontrolled on two drugs", "Epileptologist review; expect difficulty"],["New self-injury", "Look for a physical cause first"],["Uncertain between this and Coffin-Siris syndrome", "The digital findings separate them"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Status epilepticus, aspiration, constipation with obstruction, injury from self-harm, visual and hearing impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>At least yearly neurological review, with development, vision, hearing, nutrition and behaviour assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with sparse hair, knobbly finger joints and severe disability", [F.s("SMARCA2 sequencing or BAF-complex panel; EEG"), F.a, F.d("SMARCA2 pathogenic variant found?"), F.b([["Yes", F.e("Nicolaides-Baraitser syndrome: epilepsy care, therapies, sensory and behavioural review")], ["No", F.e("Coffin-Siris syndrome or another BAF-complex disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling the joints arthritic", "Wrong referral and treatment", "It is reduced subcutaneous fat"],["Treating behaviour change as behavioural", "Pain or seizures missed", "Search physically first"],["Promising seizure freedom", "False expectations", "Counsel realistically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SMARCA2.")}
${qa("Intern/MO", "Why do the finger joints look prominent?", "Subcutaneous fat is reduced.")}
${qa("Specialist", "Which finding best separates it from Coffin-Siris syndrome?", "The digital findings.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. SMARCA2-related Nicolaides-Baraitser syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK321516/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Nicolaides-Baraitser syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/nicolaides-baraitser-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core findings and frequencies, diagnosis, epilepsy course, management list and surveillance", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Mechanism of the joint appearance, hair and vein findings, facial evolution, severity relative to Coffin-Siris syndrome, physical causes of behavioural change", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nbsyncalc"]], "qc")}
` }
]
});
