/* Coffin-Siris syndrome — NEW (batch N-446, 22 Dec 2026). Related: intellectual-disability-adult, devdelay-child, microdeletion-syndromes, kabuki-syndrome, cornelia-de-lange-syndrome, rubinstein-taybi, genetic-counselling, epilepsy-child, floppy-infant, refractive-error. Sources (search summaries): GeneReviews ARID1B-related disorder NBK541502 (PubMed 31132234) and the Coffin-Siris syndrome chapter (classic features of underdeveloped or absent distal fifth digits and nails, developmental delay, distinctive facial features, hypotonia and hypertrichosis; confirmation by heterozygous pathogenic ARID1B variant or a multigene panel including ARID1A, ARID2, DPF2, PHF6, SMARCA2, SMARCA4, SMARCB1, SMARCE1 and SOX11; ARID1B as the commonest known cause with many cases genetically unexplained; a continuum from classic disease to intellectual disability with minimal dysmorphism; standard care for strabismus, refractive error, hearing loss, congenital heart defects, obstructive sleep apnoea, constipation, reflux, cryptorchidism, scoliosis and seizures, with therapies, feeding support and gastrostomy as needed; no life-span data); PubMed 25169878 and 23556151 (2012 identification of five BAF complex genes by exome sequencing; SWI/SNF subunits); MedlinePlus Genetics. The diagnostic value of the fifth nail, the full facial and hair findings, the anticipatory problems of feeding, infection, apnoea and brain malformations, the breadth of severity, the limits of a negative panel, and counselling on de novo occurrence and germline mosaicism recalled, marked. Calculator: csscalc. */
registerPage({
id: "coffin-siris-syndrome",
title: "Coffin-Siris syndrome",
subtitle: "GeneReviews and reviews (via search summary): classic features include underdeveloped or absent distal fifth digits and nails, developmental delay, distinctive facial features, hypotonia and hypertrichosis, the syndrome being classically characterised by aplasia or hypoplasia of the distal phalanx or nail of the fifth and additional digits; genetic confirmation relies on sequencing, with ARID1B-related disorder established in a proband with suggestive clinical features by identification of a heterozygous pathogenic or likely pathogenic variant in ARID1B, and a multigene panel including ARID1A, ARID1B, ARID2, DPF2, PHF6, SMARCA2, SMARCA4, SMARCB1, SMARCE1 and SOX11 as another option; variants in ARID1B are the most common known cause, yet in many cases the genetic cause is unknown, and the phenotype is a clinical continuum from classic disease to intellectual disability with or without non-specific dysmorphic features; in 2012 five causative genes, all encoding components of the BAF complex, were identified through whole exome sequencing, these genes providing instructions for subunits of SWI/SNF protein complexes; management is mostly symptomatic, with standard care for strabismus, refractive error, hearing loss, congenital heart defects, obstructive sleep apnoea, constipation, gastro-oesophageal reflux, cryptorchidism, scoliosis and seizure disorders, and occupational, physical and speech therapies to optimise developmental outcomes along with feeding therapy, nutritional supplementation and gastrostomy tube placement as needed, while in the absence of long-term studies information on life span is not available. Recalled: the sign that gives the syndrome its recognisable identity is the little finger — a small or absent nail on the fifth finger, sometimes with a short terminal phalanx, which is easy to see and easy to overlook, and it sits alongside coarse facial features with a wide mouth, thick lips, a broad nasal bridge, long eyelashes and thick eyebrows, generalised hypertrichosis with sparse scalp hair, and marked hypotonia with joint laxity; the practical value of knowing the diagnosis lies in the anticipatory care, because the problems that actually harm these children are feeding difficulty with reflux and aspiration needing early and sometimes long-term tube feeding, recurrent infection, obstructive sleep apnoea which is frequent and easily missed, and agenesis or hypoplasia of the corpus callosum and Dandy-Walker malformation seen on imaging; the range of severity is very wide, and ARID1B disease in particular may present simply as intellectual disability with minimal dysmorphism, so a child with unexplained intellectual disability and a small fifth nail deserves testing; since many cases have no identified genetic cause, a negative panel does not exclude the clinical diagnosis, which should be made on the phenotype; families should be counselled that almost all cases are de novo, that recurrence risk is low but not zero because of germline mosaicism, and that outcome is mostly determined by feeding, respiratory and developmental support rather than by any specific treatment.",
age: "Newborns, children and adults", specs: ["paeds","neuro"],
keywords: ["coffin-siris syndrome","arid1b","baf swi/snf complex","absent or small fifth fingernail","coarse face with hypertrichosis and sparse scalp hair","hypotonia with feeding difficulty","agenesis of corpus callosum","intellectual disability with minimal dysmorphism"],
related: ["intellectual-disability-adult","devdelay-child","microdeletion-syndromes","kabuki-syndrome","cornelia-de-lange-syndrome","rubinstein-taybi","genetic-counselling","epilepsy-child","floppy-infant","refractive-error"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small or absent nail on the fifth finger, easy to see and easy to overlook, in a hypotonic child with coarse features, a wide mouth, thick eyebrows and long lashes, generalised hypertrichosis and sparse scalp hair, points to Coffin-Siris syndrome; ARID1B is the commonest cause but many cases are genetically unexplained, so a negative panel does not exclude it, and the care that matters is for feeding, reflux, apnoea and development.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Fifth nail.</p></div>
<div><h4>Face</h4><p>Coarse, wide mouth.</p></div>
<div><h4>Hair</h4><p>Much, except scalp.</p></div>
<div><h4>Tone</h4><p>Low.</p></div>
<div><h4>Gene</h4><p>ARID1B mostly.</p></div>
<div><h4>Negative</h4><p>Does not exclude.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine the fifth fingernails of every child with unexplained intellectual disability — a small or absent nail is a cheap and powerful clue. The problems that harm these children are feeding difficulty with aspiration and obstructive sleep apnoea, so ask about snoring and feeding at every visit and arrange early feeding support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare BAF-complex disorder; almost always de novo ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of a BAF (SWI/SNF) chromatin-remodelling subunit disturbs transcription during development, affecting brain, limb and craniofacial formation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How far the phenotype extends into non-syndromic intellectual disability.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypoplastic or absent fifth fingernail and distal phalanx, sometimes of other digits.</li><li>Coarse face with wide mouth, thick lips, broad nasal bridge, long lashes, thick eyebrows; hypertrichosis with sparse scalp hair.</li><li>Hypotonia, joint laxity, developmental delay; feeding difficulty, reflux, apnoea, corpus callosum and Dandy-Walker malformations.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cornelia de Lange syndrome", "Synophrys, limb reduction, growth restriction; NIPBL"],["Nicolaides-Baraitser syndrome", "Sparse hair with prominent interphalangeal joints; SMARCA2"],["Fetal hydantoin effect", "Maternal antiseizure exposure"],["Mabry or other glycosylation disorders", "Raised alkaline phosphatase"],["Kabuki syndrome", "Long palpebral fissures with everted lower lids; KMT2D"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ARID1B sequencing, or a BAF-complex multigene panel; exome sequencing where negative.</li><li>Echocardiogram, hearing and vision assessment, MRI brain.</li><li>Sleep study where snoring or apnoea is reported; feeding and swallow assessment.</li></ul>
` },

{ id: "staging", title: "Coffin-Siris tool", html: `
<p>Enter age and note features: the tool guides testing and anticipatory care.</p>
<div class="calc" data-calc="csscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Occupational, physical and speech therapy from infancy; feeding therapy, nutritional support and gastrostomy where needed.${r(1,2)}</li><li>Standard care for strabismus, refractive error, hearing loss, heart defects, constipation, reflux, cryptorchidism, scoliosis and seizures.</li><li>Identify and treat obstructive sleep apnoea, which is frequent and easily missed.</li><li>Counsel that almost all cases are de novo, with low but non-zero recurrence risk from germline mosaicism.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treatment is symptomatic; ${dr("omeprazole")} and ${dr("lactulose")} are commonly needed for reflux and constipation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: feeding, aspiration and infection dominate.</li><li>Children with minimal dysmorphism: ARID1B disease may look like non-syndromic intellectual disability.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Negative gene panel", "Many cases are genetically unexplained — the clinical diagnosis stands"],["Recurrent chest infection", "Assess swallowing and consider tube feeding"],["Snoring with daytime sleepiness", "Arrange a sleep study"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, failure to thrive, apnoea, seizures, scoliosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly developmental, feeding, growth, eye, hearing and spine review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotonic child with developmental delay", [F.s("Examine the fifth fingernails; ARID1B or BAF panel testing"), F.a, F.d("Hypoplastic fifth nail with coarse features and hypertrichosis?"), F.b([["Yes", F.e("Coffin-Siris syndrome: anticipatory feeding, apnoea and developmental care")], ["No", F.e("Other causes of hypotonia and delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not looking at the nails", "Diagnosis missed", "Examine the fifth fingernails"],["Excluding it on a negative panel", "Care plan lost", "Many cases are genetically unexplained"],["Overlooking sleep apnoea", "Avoidable morbidity", "Ask and arrange a sleep study"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which nail is classically affected?", "The fifth fingernail.")}
${qa("Intern/MO", "Which gene is commonest?", "ARID1B.")}
${qa("Specialist", "Which protein complex is involved?", "The BAF (SWI/SNF) chromatin-remodelling complex.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. ARID1B-related disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK541502/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Coffin-Siris syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/coffin-siris-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classic features, testing strategy and panel genes, BAF complex discovery, management list", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Diagnostic value of the fifth nail, anticipatory problems, breadth of severity, counselling points", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csscalc"]], "qc")}
` }
]
});
