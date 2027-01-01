/* Okihiro syndrome (SALL4-related disorders) — NEW (batch N-457, 22 Dec 2026). Related: holt-oram-syndrome, townes-brocks-syndrome, congenital-hand-differences, nystagmus-approach, ckd-child, hearing-loss, vacterl-association, genetic-counselling, bradycardia-heart-block, anorectal-child. Sources (search summaries): GeneReviews SALL4-related disorders NBK1373 (PubMed 20301547 — Duane-radial ray syndrome, acro-renal-ocular syndrome and SALL4-related Holt-Oram syndrome as one spectrum; diagnosis by a heterozygous pathogenic SALL4 variant with sequencing first; variants of uncertain significance uninformative; overlap with Holt-Oram and Townes-Brocks syndromes; management of each manifestation with surgery for strabismus, forearm malformations and heart defects, nephrology or urology for renal anomalies, and antiarrhythmic drugs or a pacemaker for conduction defects; autosomal dominant with 40-50% de novo; prenatal testing where the familial variant is known; renal features of malrotation, ectopia, horseshoe kidney, hypoplasia, vesicoureteric reflux and bladder diverticula; ocular coloboma and Duane anomaly); Kohlhase et al. 2002, J Med Genet 2004 41:e113. The bedside elicitation of the Duane anomaly, the frequent mislabelling as Holt-Oram syndrome and the renal consequence of getting it wrong, the difference in surveillance between a TBX5 and a SALL4 diagnosis, the resemblance to thalidomide embryopathy, and the need to examine apparently unaffected parents recalled, marked. Calculator: sall4calc. */
registerPage({
id: "okihiro-syndrome",
title: "Okihiro syndrome (SALL4-related disorders)",
subtitle: "GeneReviews and studies (via search summary): Okihiro or Duane-radial ray syndrome is now classed as one part of a SALL4-related spectrum alongside acro-renal-ocular syndrome and SALL4-related Holt-Oram syndrome, three phenotypes previously thought to be distinct entities; a SALL4-related disorder should be suspected in people with clinical features of any of these, and confirmation requires a heterozygous pathogenic SALL4 variant in a person with suggestive findings, with sequencing performed first since it detects small intragenic deletions, insertions and missense, nonsense and splice-site changes, while a variant of uncertain significance settles nothing either way; most Holt-Oram syndrome is caused by TBX5 variants so the differential matters, and diagnosis can be difficult because features overlap with Holt-Oram and Townes-Brocks syndromes; management is of each manifestation, with surgery for strabismus from the Duane anomaly, for forearm malformations and for congenital heart defects, renal anomalies managed by nephrology or urology, and conduction defects possibly needing antiarrhythmic drugs or a pacemaker; inheritance is autosomal dominant and approximately 40 to 50% of cases are caused by a de novo variant, with prenatal testing possible when the variant is known in an affected relative; typical renal features include mild malrotation, ectopia, horseshoe kidney, renal hypoplasia, vesicoureteric reflux and bladder diverticula, and ocular features include coloboma and the Duane anomaly. Recalled: the sign that names the condition and is easy to elicit at the bedside is the DUANE ANOMALY — the affected eye cannot abduct, and on attempted adduction the globe retracts into the orbit with narrowing of the palpebral fissure, so a child with a squint who cannot look outward and whose eye pulls back on looking inward should have their thumbs and forearms examined immediately; the crucial clinical point is that the limb defect is a RADIAL RAY defect identical to that of Holt-Oram syndrome, so these children are frequently labelled Holt-Oram and investigated only for heart disease, yet the SALL4 phenotype brings RENAL anomalies that Holt-Oram does not, so the presence of an eye movement disorder or deafness alongside a radial defect should redirect testing from TBX5 to SALL4 and add a renal ultrasound; the practical significance of getting this right is that a TBX5 diagnosis leads to cardiac surveillance alone while a SALL4 diagnosis requires eye, ear, kidney and heart follow-up together; the phenotype is also the closest genetic mimic of thalidomide embryopathy, which is a useful reminder when a radial defect is attributed to a drug; and since nearly half the cases are de novo, unaffected parents should be reassured but still examined, since mild expression with only a subtle thumb or an unnoticed eye movement limitation is common.",
age: "Newborns, children and adults", specs: ["eye","paeds","neph"],
keywords: ["okihiro syndrome","duane-radial ray syndrome","sall4","eye that cannot abduct with globe retraction","radial ray defect with renal anomaly","acro-renal-ocular syndrome","mimic of thalidomide embryopathy","redirect testing from tbx5 to sall4"],
related: ["holt-oram-syndrome","townes-brocks-syndrome","congenital-hand-differences","nystagmus-approach","ckd-child","hearing-loss","vacterl-association","genetic-counselling","bradycardia-heart-block","anorectal-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An eye that cannot abduct and retracts into the orbit on adduction — the Duane anomaly — with a radial ray limb defect is a SALL4-related disorder, not Holt-Oram syndrome. That distinction matters because SALL4 brings RENAL anomalies that Holt-Oram does not, so an eye movement disorder or deafness beside a radial defect should redirect testing and add a renal ultrasound.${r(1,2)}</p>
<div class="glance">
<div><h4>Eye</h4><p>Will not abduct.</p></div>
<div><h4>Globe</h4><p>Retracts inward.</p></div>
<div><h4>Arm</h4><p>Radial defect.</p></div>
<div><h4>Extra</h4><p>Kidneys, ears.</p></div>
<div><h4>Gene</h4><p>SALL4 not TBX5.</p></div>
<div><h4>New</h4><p>Half are de novo.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine the thumbs and forearms of any child with a squint who cannot look outward and whose eye pulls back on looking inward. If a radial defect is found with an eye movement problem or deafness, send SALL4 rather than TBX5 and arrange a renal ultrasound — a Holt-Oram label would leave the kidneys unchecked ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant SALL4 spectrum; about 40 to 50% de novo ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SALL4 is a zinc-finger transcription factor interacting with TBX5; its loss affects limb, eye, ear, heart and kidney development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Three formerly separate phenotypes are now one spectrum.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Duane anomaly with failure of abduction and globe retraction on adduction; ocular coloboma.</li><li>Radial ray defects identical to Holt-Oram syndrome: thumb anomalies, radial hypoplasia, limited forearm rotation.</li><li>Renal malrotation, ectopia, horseshoe kidney, hypoplasia, vesicoureteric reflux, bladder diverticula; heart defects and conduction disease; hearing loss.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Holt-Oram syndrome", "TBX5; no eye or renal anomaly"],["Townes-Brocks syndrome", "Anal and ear anomalies; SALL1"],["Thalidomide embryopathy", "Exposure history; the closest phenocopy"],["VACTERL association", "Vertebral and tracheo-oesophageal anomalies"],["Fanconi anaemia", "Pancytopenia; chromosome breakage"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ophthalmic assessment of eye movements for the Duane anomaly and for coloboma.</li><li>Renal ultrasound and renal function; micturating cystourethrogram where reflux is suspected.</li><li>SALL4 sequencing first; echocardiogram, electrocardiogram, audiometry and limb radiographs.</li></ul>
` },

{ id: "staging", title: "SALL4 disorders tool", html: `
<p>Note the features present: the tool redirects the genetic test and sets the surveillance.</p>
<div class="calc" data-calc="sall4calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery for strabismus from the Duane anomaly, for forearm malformations and for congenital heart defects.${r(1,2)}</li><li>Nephrology or urology management of renal anomalies and reflux.</li><li>Antiarrhythmic drugs or a pacemaker for conduction defects; hearing aids where needed.</li><li>Genetic counselling: autosomal dominant with about half of cases de novo; prenatal testing where the familial variant is known.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; treatment is of each manifestation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children labelled Holt-Oram with an eye or ear problem: retest for SALL4 and scan the kidneys.</li><li>Apparently unaffected parents: examine them, since mild expression is common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TBX5 testing negative", "Send SALL4 and look for eye, ear and kidney features"],["Radial defect blamed on a drug", "This syndrome is the closest phenocopy"],["Variant of uncertain significance", "Neither confirms nor excludes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic kidney disease, amblyopia, conduction disease with syncope, deafness, limb functional limitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual renal function, electrocardiogram, audiometry and ophthalmic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with a radial ray defect", [F.s("Examine eye movements; audiometry; renal ultrasound; echocardiogram and electrocardiogram"), F.a, F.d("Duane anomaly, deafness or renal anomaly present?"), F.b([["Yes", F.e("Send SALL4: a SALL4-related disorder with eye, ear, kidney and heart surveillance")], ["No", F.e("Send TBX5 for Holt-Oram syndrome: cardiac surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling it Holt-Oram", "Kidneys never checked", "Look for eye and ear features"],["Ignoring the squint", "Diagnostic sign missed", "Test abduction and watch for globe retraction"],["Not examining parents", "Mild cases missed", "Examine them even if well"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the Duane anomaly?", "Failure of abduction with globe retraction on adduction.")}
${qa("Intern/MO", "Which gene?", "SALL4.")}
${qa("Specialist", "What does SALL4 add over TBX5 disease?", "Renal, ocular and auditory involvement.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. SALL4-related disorders (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1373" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">SALL4 mutations in Okihiro syndrome (via search summary). <a href="https://jmg.bmj.com/content/jmedgenet/41/9/e113.full.pdf" target="_blank" rel="noopener">J Med Genet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spectrum definition, testing strategy, management of each manifestation, inheritance and de novo proportion, renal and ocular features", "<span class='warn'>Search summary</span>", "GeneReviews"],["Bedside elicitation of the Duane anomaly, mislabelling as Holt-Oram and its renal consequence, difference in surveillance, thalidomide phenocopy, parental examination", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sall4calc"]], "qc")}
` }
]
});
