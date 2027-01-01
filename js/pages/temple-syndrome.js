/* Temple syndrome — NEW (batch N-451, 22 Dec 2026). Related: silver-russell-syndrome, short-stature, obesity-child, genetic-counselling, floppy-infant, devdelay-child, microdeletion-syndromes, idm-child, neonatal-hypoglycaemia, intellectual-disability-adult. Sources (search summaries): GeneReviews Temple syndrome NBK621564 (14q32.2 imprinting disorder; maternal uniparental disomy of chromosome 14 most common, with epimutations and paternal deletions; methylation testing at the intergenic differentially methylated region identifying all types while microarray misses epigenetic causes; pre- and postnatal growth failure with head sparing, hypotonia with poor feeding, precocious puberty, early-onset obesity with high fat mass and low lean mass; coordinated multispecialty care, feeding therapy, growth hormone for true deficiency, close monitoring of affected women in pregnancy, elevated adult obesity and metabolic syndrome risk); Ioannides et al., J Med Genet 2014; Prasasya et al., Hum Mol Genet 2020 (PubMed 32592473); PMC12342376 Japanese cohort of 60 (diabetes mellitus in 12.8% aged 9 and over); NHS Genomics Education knowledge hub. The infancy-to-childhood reversal of the feeding problem, the Prader-Willi overlap and the commonest diagnostic error, the physical features, the timing of pubertal staging and use of a gonadotropin-releasing hormone analogue, and annual metabolic screening from adolescence recalled, marked. Calculator: templecalc. */
registerPage({
id: "temple-syndrome",
title: "Temple syndrome",
subtitle: "GeneReviews and studies (via search summary): this is a 14q32.2 imprinting disorder, with maternal uniparental disomy of chromosome 14 the most common cause and epimutations or deletions on the paternal chromosome the other routes; diagnosis relies on methylation testing, and all types can be identified by testing methylation status at the intergenic differentially methylated region, while a microarray is likely to identify cases caused by deletions and extensive uniparental disomy but will not identify cases caused by altered epigenetic status; the condition is characterised by pre- and postnatal growth failure with head sparing, hypotonia with poor feeding, precocious puberty and early-onset obesity with high fat mass and low lean mass; management should be coordinated across specialties and includes feeding therapy for poor weight gain and growth hormone therapy for those who have true growth hormone deficiency, with close monitoring of affected women during pregnancy because people with this condition are at elevated risk of developing obesity and metabolic syndrome in adulthood; a study of 60 Japanese patients reported diabetes mellitus in 12.8% of patients aged 9 years and over, supporting ongoing metabolic monitoring; specific guidance on puberty suppression and obesity treatment was not retrieved. Recalled: the clinical shape is a small, floppy infant who is fed with difficulty and then, unexpectedly, becomes an obese child with early puberty, and that reversal is the thing to remember — the same child who could not gain weight in infancy gains it rapidly from early childhood, so the feeding plan must be revised rather than continued; the overlap with Prader-Willi syndrome is close enough that this condition is a standard part of the work-up when methylation testing for Prader-Willi syndrome is normal in a hypotonic infant with feeding difficulty who later becomes hyperphagic, and failing to go on to 14q32 testing is the commonest diagnostic error; the other features are small hands and feet, short stature with a relatively large head, joint hypermobility, motor delay with usually mild or absent intellectual disability, and a characteristic broad forehead with a short nose; the precocious puberty is central and often early and rapid, typically beginning before 8 years in girls, so pubertal staging belongs at every visit from about 6 years and a gonadotropin-releasing hormone analogue is frequently needed to protect adult height; the adult issues are obesity, type 2 diabetes and metabolic syndrome, which should be screened for annually from adolescence rather than waiting for symptoms.",
age: "Newborns, children and adults", specs: ["paeds","endo"],
keywords: ["temple syndrome","maternal uniparental disomy chromosome 14","14q32 imprinting disorder","floppy infant who later becomes obese","precocious puberty with short stature","prader-willi syndrome testing normal","methylation testing intergenic dmr","early obesity with low lean mass"],
related: ["silver-russell-syndrome","short-stature","obesity-child","genetic-counselling","floppy-infant","devdelay-child","microdeletion-syndromes","idm-child","neonatal-hypoglycaemia","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small floppy infant who feeds badly and then becomes an obese child with early puberty has Temple syndrome; when methylation testing for Prader-Willi syndrome is normal in that child, go on to 14q32 methylation testing — a microarray alone will miss the epigenetic causes, and the feeding plan that was right in infancy becomes harmful in childhood.${r(1,2)}</p>
<div class="glance">
<div><h4>Infancy</h4><p>Floppy, won't feed.</p></div>
<div><h4>Childhood</h4><p>Obese.</p></div>
<div><h4>Puberty</h4><p>Early.</p></div>
<div><h4>Head</h4><p>Spared.</p></div>
<div><h4>Test</h4><p>Methylation.</p></div>
<div><h4>Not</h4><p>Microarray alone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, if Prader-Willi testing is normal in a hypotonic infant with feeding difficulty who later becomes hyperphagic, go on to 14q32 methylation testing rather than stopping. Stage puberty at every visit from about 6 years, since early rapid central puberty costs adult height and often needs a gonadotropin-releasing hormone analogue. Screen for diabetes annually from adolescence ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Imprinting disorder of chromosome 14q32.2 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of paternally expressed genes at 14q32.2, through maternal uniparental disomy, epimutation or paternal deletion, disturbs growth, appetite and pubertal timing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to suppress puberty and manage obesity; guidance was not retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pre- and postnatal growth failure with head sparing; hypotonia with poor feeding in infancy.</li><li>Early-onset obesity with high fat mass and low lean mass, from early childhood.</li><li>Precocious central puberty; small hands and feet, joint hypermobility, motor delay with usually mild or absent intellectual disability; broad forehead with short nose.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Prader-Willi syndrome", "15q11 methylation abnormal"],["Silver-Russell syndrome", "Body asymmetry; 11p15 or chromosome 7"],["Growth hormone deficiency", "Low growth hormone; no early puberty"],["Kagami-Ogata syndrome", "The paternal counterpart; bell-shaped thorax"],["Idiopathic central precocious puberty", "Normal growth history and tone"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Methylation testing at the 14q32 intergenic differentially methylated region — the only test that detects all causes.</li><li>Prader-Willi methylation testing first where the picture fits; microarray to define deletions and extensive uniparental disomy.</li><li>Pubertal staging, bone age, growth hormone assessment; glucose, lipids and blood pressure from adolescence.</li></ul>
` },

{ id: "staging", title: "Temple syndrome tool", html: `
<p>Enter age and body mass index Z, and note features: the tool follows the infancy-to-childhood reversal and sets the tests.</p>
<div class="calc" data-calc="templecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feeding therapy for poor weight gain in infancy — then REVISE the plan as weight gain accelerates.${r(1,2)}</li><li>${dr("somatropin")} for those with true growth hormone deficiency.</li><li>Stage puberty from about 6 years; a gonadotropin-releasing hormone analogue is frequently needed to protect adult height.</li><li>Annual metabolic screening from adolescence; close monitoring of affected women in pregnancy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug corrects the imprinting defect.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: feeding and growth dominate.</li><li>Adults: obesity, type 2 diabetes and metabolic syndrome are the main risks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Prader-Willi testing normal but picture fits", "Go on to 14q32 methylation testing"],["Rapid weight gain after infancy", "Stop the catch-up feeding plan"],["Breast development before 8 years", "Bone age and endocrine referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Short adult stature from early puberty, obesity, type 2 diabetes and metabolic syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly growth, feeding and pubertal review in childhood; annual metabolic review from adolescence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floppy infant with poor feeding who later becomes obese", [F.s("Prader-Willi methylation testing; if normal, 14q32 methylation testing"), F.a, F.d("Abnormal methylation at the 14q32 intergenic differentially methylated region?"), F.b([["Yes", F.e("Temple syndrome: growth, puberty and metabolic management")], ["No", F.e("Other causes of hypotonia with later obesity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping after normal Prader-Willi testing", "Commonest diagnostic error", "Go on to 14q32 testing"],["Microarray alone", "Epigenetic causes missed", "Use methylation testing"],["Continuing catch-up feeding", "Obesity and early puberty", "Revise the plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which chromosome region?", "14q32.2.")}
${qa("Intern/MO", "Which test detects all causes?", "Methylation testing at the intergenic differentially methylated region.")}
${qa("Specialist", "What proportion develop diabetes?", "About 12.8 per cent of those aged 9 and over in one cohort.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Temple syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK621564/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Temple syndrome: comprehensive clinical study in 60 Japanese patients (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12342376/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and testing strategy, core features, management framework, diabetes frequency", "<span class='warn'>Search summary</span>", "GeneReviews/Japanese cohort"],["Infancy-to-childhood reversal, Prader-Willi overlap and diagnostic error, physical features, pubertal staging timing, metabolic screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "templecalc"]], "qc")}
` }
]
});
