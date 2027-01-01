/* Floating-Harbor syndrome — NEW (batch N-449, 22 Dec 2026). Related: short-stature, devdelay-child, hearing-loss, genetic-counselling, intellectual-disability-adult, rubinstein-taybi, kabuki-syndrome, coffin-siris-syndrome, microdeletion-syndromes, dental-caries. Sources (search summaries): GeneReviews Floating-Harbor syndrome NBK114458 (diagnosis by heterozygous SRCAP pathogenic variant; triad of short stature with significantly delayed bone age, expressive language delay with normal motor development, and a triangular face with prominent nose and deep-set eyes; expressive language most consistently and severely affected; bone age usually normal by 6 to 12 years; close growth monitoring especially in the first year; bone age and evaluation for early puberty especially on growth hormone; monitoring developmental progress and educational needs at each visit; psychology input with medication as needed); MedlinePlus; PubMed 23193612 and PMC3659005; supplementary suggestions on growth hormone evaluation, psychoeducational assessment, early intervention, special education, vocational training and alternative communication such as sign language, from a less authoritative source. The preserved receptive ability and its practical consequence, the voice quality, the evolving facial gestalt, the modest and inconsistent benefit of growth hormone, and the associated hearing, coeliac, renal, dental and behavioural findings recalled, marked. Calculator: fhscalc. */
registerPage({
id: "floating-harbor-syndrome",
title: "Floating-Harbor syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the diagnosis rests on a heterozygous SRCAP pathogenic variant identified by molecular genetic testing in a person with suggestive findings, and the syndrome is characterised by a triad of short stature with significantly delayed bone age, expressive language delay usually in the presence of normal motor development, and a triangular face with a prominent nose and deep-set eyes; expressive language is most consistently and severely affected, and bone age, typically behind early on, is usually normal by age 6 to 12 years; the management recommendations listed include close monitoring of growth especially in the first year of life, bone age and evaluation for signs of early puberty as needed especially in those on growth hormone, monitoring developmental progress and educational needs at each visit, and psychology input with medication considered as needed; further suggested steps include evaluation for growth hormone deficiency at baseline to be repeated if loss of growth velocity occurs, monitoring bone age and pubertal timing, psychoeducational assessments adjusted for expressive language and sensory issues, and early intervention for behavioural problems, with early intervention programmes, special education and vocational training described, along with alternative communication methods such as sign language; there is no cure and management is supportive. Recalled: the fact that should change practice is the shape of the language problem — these children understand far more than they can say, so receptive language and nonverbal ability are relatively preserved while expressive speech is severely delayed with a characteristic low, hoarse, nasal voice and articulation difficulty, which means they are repeatedly and wrongly assessed as having global intellectual disability, placed in settings that underestimate them, and denied the alternative communication that would transform their participation; the facial gestalt becomes much more distinctive with age, with a triangular face, deep-set eyes, long eyelashes, a bulbous prominent nose with a low-hanging columella, a short philtrum, a thin upper lip and a wide mouth, so photographs over time help; short stature is proportionate with markedly delayed bone age, and the usual request is for growth hormone, which has been used with modest and inconsistent benefit and demands monitoring of bone age and pubertal timing; the other features worth checking are conductive hearing loss from recurrent middle ear disease, which further harms speech, coeliac disease and renal anomalies, dental crowding and delayed dentition, and behavioural difficulties including anxiety and obsessive features that respond to structure and early intervention.",
age: "Children and adults", specs: ["paeds","ent"],
keywords: ["floating-harbor syndrome","srcap","expressive language delay with normal motor development","short stature with delayed bone age","triangular face with bulbous nose","understands more than can say","hoarse nasal voice with articulation difficulty","alternative communication in speech delay"],
related: ["short-stature","devdelay-child","hearing-loss","genetic-counselling","intellectual-disability-adult","rubinstein-taybi","kabuki-syndrome","coffin-siris-syndrome","microdeletion-syndromes","dental-caries"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A short child with markedly delayed bone age, a triangular face with deep-set eyes and a bulbous prominent nose, who walks normally but barely speaks, has Floating-Harbor syndrome — and the point that changes everything is that they understand far more than they can say, so alternative communication belongs in the plan rather than a label of global intellectual disability.${r(1,2)}</p>
<div class="glance">
<div><h4>Speech</h4><p>Severely delayed.</p></div>
<div><h4>Motor</h4><p>Normal.</p></div>
<div><h4>Understands</h4><p>More than it seems.</p></div>
<div><h4>Bone age</h4><p>Far behind.</p></div>
<div><h4>Nose</h4><p>Bulbous, prominent.</p></div>
<div><h4>Gene</h4><p>SRCAP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child who walks on time but does not talk should not be labelled globally delayed without assessing receptive language separately. Introduce sign or another alternative communication method early, treat recurrent middle ear disease so hearing does not further harm speech, and check growth, bone age and pubertal timing at each visit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant SRCAP disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SRCAP is a chromatin remodelling ATPase; truncating variants in a defined region act dominantly to disturb growth and speech development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How much growth hormone helps; benefit is modest and inconsistent.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Proportionate short stature with significantly delayed bone age, usually normal by 6 to 12 years.</li><li>Severe expressive language delay with relatively preserved receptive language and normal motor development; low hoarse nasal voice with articulation difficulty.</li><li>Triangular face, deep-set eyes, long lashes, bulbous prominent nose with low-hanging columella, short philtrum, thin upper lip, wide mouth; conductive hearing loss, coeliac disease, renal anomalies, dental crowding, anxiety and obsessive features.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Rubinstein-Taybi syndrome", "Broad thumbs and halluces; CREBBP"],["Silver-Russell syndrome", "Asymmetry, feeding difficulty; 11p15 or UPD7"],["Kabuki syndrome", "Long palpebral fissures with everted lower lids; KMT2D"],["Coffin-Siris syndrome", "Fifth nail hypoplasia; BAF complex genes"],["Isolated expressive language disorder", "Normal growth and face"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SRCAP sequencing.</li><li>Bone age; growth hormone assessment at baseline and if growth velocity falls; pubertal staging.</li><li>Audiology, coeliac serology, renal ultrasound, dental and psychoeducational assessment.</li></ul>
` },

{ id: "staging", title: "Floating-Harbor tool", html: `
<p>Enter height Z, age and bone age delay, and note features: the tool separates the language profile and sets the plan.</p>
<div class="calc" data-calc="fhscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Close growth monitoring, especially in the first year of life.${r(1,2)}</li><li>Monitor bone age and evaluate for early puberty, especially in those on growth hormone.</li><li>Monitor developmental progress and educational needs at each visit; psychoeducational assessment adjusted for expressive language and sensory issues.</li><li>Early intervention, special education, vocational training and alternative communication such as sign language; psychology input with medication as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No cure; ${dr("somatropin")} is used for short stature with modest and inconsistent benefit and needs bone age and puberty monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: growth and early communication are the priorities.</li><li>Adults: vocational support and mental health needs continue.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Labelled globally delayed", "Assess receptive language separately"],["Recurrent ear infections", "Treat promptly; hearing loss worsens speech"],["Growth velocity falling", "Reassess for growth hormone deficiency"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Educational underachievement from misjudged ability, hearing loss, short adult stature, anxiety and obsessive difficulties.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly growth, bone age, development, hearing and behaviour review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short child with severe speech delay but normal motor milestones", [F.s("Bone age; receptive language assessment; audiology; SRCAP sequencing"), F.a, F.d("Delayed bone age with triangular face and bulbous nose?"), F.b([["Yes", F.e("Floating-Harbor syndrome: alternative communication, growth and hearing care")], ["No", F.e("Other causes of short stature with speech delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Equating speechlessness with low ability", "Child placed and taught below capacity", "Assess receptive language"],["Delaying alternative communication", "Years of lost participation", "Introduce early"],["Growth hormone without bone age monitoring", "Early puberty missed", "Monitor bone age and puberty"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SRCAP.")}
${qa("Intern/MO", "Which part of language is most affected?", "Expressive language.")}
${qa("Specialist", "When does bone age usually normalise?", "Between 6 and 12 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Floating-Harbor syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK114458/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Floating-Harbor syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/floating-harbor-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis and triad, bone age course, growth and developmental monitoring, growth hormone caveats, communication approaches", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Receptive-expressive gap and its consequences, voice quality, evolving facial gestalt, associated hearing, coeliac, renal, dental and behavioural findings", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fhscalc"]], "qc")}
` }
]
});
