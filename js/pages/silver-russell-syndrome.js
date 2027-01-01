/* Silver-Russell syndrome — NEW (batch N-450, 22 Dec 2026). Related: short-stature, neonatal-hypoglycaemia, genetic-counselling, devdelay-child, scoliosis, obesity-child, microdeletion-syndromes, idm-child, floating-harbor-syndrome, constipation-child. Sources (search summary): Wakeling et al., Diagnosis and management of Silver-Russell syndrome: first international consensus statement, Nat Rev Endocrinol 2017 10.1038/nrendo.2016.138 (consensus of 41 task force members from 16 countries with academic funding and no pharmaceutical support; clinical diagnosis with molecular confirmation in about 60% and a normal result not excluding it; the Netchine-Harbison clinical scoring system as the only prospectively developed system, most sensitive but with 36% specificity; multidisciplinary care; awareness of premature adrenarche, early rapid central puberty and insulin resistance; gonadotropin-releasing hormone analogues to delay central puberty and preserve adult height; long-term follow-up essential); GeneReviews NBK1324 (clinical diagnosis with at least four of six criteria). The six criteria themselves, the molecular causes and their frequencies, the primacy of feeding difficulty and hypoglycaemia risk with its sick-day implications, the harm of overfeeding, and orthopaedic follow-up for asymmetry recalled, marked. Calculator: srscalc. */
registerPage({
id: "silver-russell-syndrome",
title: "Silver-Russell syndrome",
subtitle: "First international consensus statement (via search summary): the statement came from a consensus meeting because controlled-trial evidence is limited, with 41 task force members from 16 countries chosen for their publication record and expertise collaborating to develop it, all participants signing a conflict of interest declaration and the consensus supported by academic funding without pharmaceutical support; the condition is currently a clinical diagnosis based on a combination of characteristic features, molecular testing confirming it in around 60% of patients, and a normal result from a molecular test does not exclude the diagnosis; the Netchine-Harbison clinical scoring system, proposed by Azzi and colleagues in 2015, is the only scoring system developed using prospective data and was selected as the most sensitive of several compared systems, but it has a low specificity of 36% which could result in false positive results when the diagnosis is based on clinical findings alone, and a clinical diagnosis can be established with at least four of the six criteria; on management, care should be multidisciplinary, clinicians should be aware of possible premature adrenarche, fairly early and rapid central puberty and insulin resistance, treatment with gonadotropin-releasing hormone analogues can delay progression of central puberty and preserve adult height potential, and long-term follow-up is essential to determine the natural history and optimal management in adulthood. Recalled: the six Netchine-Harbison criteria are small for gestational age by birth weight or length, postnatal growth failure, relative macrocephaly at birth, protruding forehead in infancy, body asymmetry and feeding difficulty or low body mass index, and knowing them is practical because a child who meets four of six should be managed as having the condition even when testing is negative; the two molecular causes are loss of methylation at the 11p15 imprinting centre in about half and maternal uniparental disomy of chromosome 7 in about a tenth, which matters for recurrence risk counselling; the dominant clinical problem in infancy is not the short stature but the feeding — severe feeding difficulty with a very low body mass index, gastro-oesophageal reflux and a real risk of hypoglycaemia from the low muscle and fat mass combined with a relatively large brain, so these children need scheduled feeds, a written sick-day plan and blood glucose checks during illness, and overfeeding to catch up growth is harmful because it drives the early central puberty and insulin resistance that cost adult height; growth hormone is used and improves height, and the early rapid puberty should be anticipated with bone age monitoring and a gonadotropin-releasing hormone analogue considered, while limb length asymmetry and scoliosis need orthopaedic follow-up.",
age: "Newborns, children and adults", specs: ["paeds","endo"],
keywords: ["silver-russell syndrome","netchine-harbison scoring","small for gestational age with poor catch-up","relative macrocephaly with protruding forehead","body asymmetry in a small child","hypoglycaemia risk in a thin infant","11p15 loss of methylation","maternal uniparental disomy chromosome 7"],
related: ["short-stature","neonatal-hypoglycaemia","genetic-counselling","devdelay-child","scoliosis","obesity-child","microdeletion-syndromes","idm-child","floating-harbor-syndrome","constipation-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child born small for gestational age who fails to catch up, with relative macrocephaly, a protruding forehead in infancy, body asymmetry and feeding difficulty, has Silver-Russell syndrome — four of the six Netchine-Harbison criteria make the diagnosis, a normal genetic test does NOT exclude it, and the urgent problem in infancy is feeding and hypoglycaemia, not height.${r(1,2)}</p>
<div class="glance">
<div><h4>Birth</h4><p>Small.</p></div>
<div><h4>Head</h4><p>Relatively large.</p></div>
<div><h4>Body</h4><p>Asymmetric.</p></div>
<div><h4>Feeding</h4><p>The real problem.</p></div>
<div><h4>Sugar</h4><p>Falls in illness.</p></div>
<div><h4>Puberty</h4><p>Early and fast.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, give every such infant a written sick-day plan: these children have little muscle and fat but a relatively large brain, so they become hypoglycaemic quickly during any illness or fasting. Check blood glucose when they are unwell. Do not overfeed to force catch-up growth — it brings on early puberty and insulin resistance and costs adult height ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>An imprinting disorder; the commonest causes are 11p15 loss of methylation and maternal uniparental disomy of chromosome 7 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disordered imprinted gene expression at 11p15, or two maternal copies of chromosome 7, reduces prenatal and postnatal growth with a relatively preserved head.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The scoring system is sensitive but only 36% specific.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Small for gestational age by birth weight or length, with postnatal growth failure.</li><li>Relative macrocephaly at birth; protruding forehead in infancy; body asymmetry.</li><li>Feeding difficulty with low body mass index, reflux, hypoglycaemia; later premature adrenarche, early rapid central puberty and insulin resistance.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Constitutional small for gestational age", "Catches up by 2 years"],["Temple syndrome", "Chromosome 14 imprinting; early puberty, hypotonia"],["3-M syndrome", "Severe short stature with normal head; CUL7"],["Mulibrey nanism", "Pericardial constriction; TRIM37"],["Floating-Harbor syndrome", "Delayed bone age, expressive speech delay; SRCAP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Score the six Netchine-Harbison criteria; four of six establishes the clinical diagnosis.</li><li>11p15 methylation analysis and testing for maternal uniparental disomy of chromosome 7.</li><li>Blood glucose during illness; bone age; limb length and spine assessment.</li></ul>
` },

{ id: "staging", title: "Silver-Russell tool", html: `
<p>Tick the criteria met and enter age: the tool scores the diagnosis and sets the priorities.</p>
<div class="calc" data-calc="srscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary care, with feeding and hypoglycaemia prevention first in infancy.${r(1,2)}</li><li>Avoid aggressive catch-up feeding, which drives early puberty and insulin resistance.</li><li>Monitor for premature adrenarche, early rapid central puberty and insulin resistance; a gonadotropin-releasing hormone analogue can delay central puberty and preserve adult height.</li><li>${dr("somatropin")} improves height; orthopaedic follow-up for limb length asymmetry and scoliosis; long-term follow-up into adulthood.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug corrects the imprinting defect; growth hormone and puberty blockade address growth.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: scheduled feeds, a sick-day plan and glucose monitoring.</li><li>Adolescents: anticipate rapid puberty; monitor bone age.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Negative molecular testing", "Does not exclude it — manage clinically if four of six criteria are met"],["Recurrent illness-related collapse", "Check glucose; write a sick-day plan"],["Rapid pubertal progression", "Bone age and consider a gonadotropin-releasing hormone analogue"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemic brain injury, short adult stature, insulin resistance and metabolic disease, scoliosis and gait problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-6-monthly growth, feeding and pubertal review in childhood; annual metabolic and orthopaedic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child born small for gestational age who has not caught up", [F.s("Score the six Netchine-Harbison criteria; 11p15 methylation and chromosome 7 uniparental disomy testing"), F.a, F.d("Four or more of six criteria met?"), F.b([["Yes", F.e("Silver-Russell syndrome: feeding and glucose plan, growth and puberty management")], ["No", F.e("Other causes of short stature after being small for gestational age")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excluding it on a normal genetic test", "Diagnosis missed in 40%", "It is a clinical diagnosis"],["Aggressive catch-up feeding", "Early puberty and insulin resistance", "Feed steadily, not forcefully"],["No sick-day plan", "Hypoglycaemia during illness", "Write one at diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How many criteria make the clinical diagnosis?", "Four of the six Netchine-Harbison criteria.")}
${qa("Intern/MO", "Does a normal molecular test exclude it?", "No.")}
${qa("Specialist", "Which drug class preserves adult height potential?", "Gonadotropin-releasing hormone analogues.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wakeling et al. Diagnosis and management of Silver-Russell syndrome: first international consensus statement (via search summary). <a href="https://link.springer.com/article/10.1038/nrendo.2016.138" target="_blank" rel="noopener">Nat Rev Endocrinol</a></li>
<li id="ref-2">GeneReviews. Silver-Russell syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/sites/books/NBK1324/pdf/Bookshelf_NBK1324.pdf" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Consensus process, clinical diagnosis with 60% molecular confirmation, scoring system and its specificity, puberty and insulin resistance, gonadotropin-releasing hormone analogue use", "<span class='warn'>Search summary</span>", "2017 consensus"],["The six criteria, molecular causes and frequencies, feeding and hypoglycaemia priority, harm of overfeeding, orthopaedic follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "srscalc"]], "qc")}
` }
]
});
