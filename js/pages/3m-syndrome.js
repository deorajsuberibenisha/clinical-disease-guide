/* 3-M syndrome — NEW (batch N-450, 22 Dec 2026). Related: short-stature, silver-russell-syndrome, scoliosis, genetic-counselling, schimke-immunoosseous-dysplasia, microdeletion-syndromes, floating-harbor-syndrome, devdelay-child, osteogenesis-imperfecta, geleophysic-dysplasia. Sources (search summaries): GeneReviews 3-M syndrome NBK1481 (referral to a paediatric endocrinologist to consider growth hormone in prepubertal children); PubMed 23517720 and PMC3608257 (18-year follow-up with final height 132 cm, minus 6.42 standard deviations, growth very low except in the first two years of treatment); PubMed 34597859 and 10.3349/ymj.2020.61.11.981 (growth hormone insensitivity with seven of twelve increasing height standard deviation score; gene-specific height standard deviation scores of minus 5.7, minus 4.7 and minus 4.1 for CUL7, OBSL1 and CCDC8, from a cited review); Front Genet 2023 Chinese series (acceleration in the first two years, slowing in the third, no obvious adverse reactions, adult-height effect needing longer study); PMC12643834 Saudi series of ten with five responding; PubMed 22156540; MedlinePlus. The origin of the name, the prenatal onset and degree of short stature, the facial and radiographic gestalt, the normal intelligence and growth hormone axis, spinal and joint problems, obstetric implications, and the honest counselling message recalled, marked. Calculator: threemcalc. */
registerPage({
id: "3m-syndrome",
title: "3-M syndrome",
subtitle: "GeneReviews and case series (via search summary): referral to a paediatric endocrinologist to consider growth hormone in prepubertal children is recommended; response to growth hormone therapy is variable but typically poor, a Korean study reports growth hormone insensitivity yet seven of twelve treated patients increased their height standard deviation score, and in a Saudi case series of ten children five showed measurable improvement in growth velocity while five did not respond or stopped treatment; in two Chinese patients growth accelerated in the first two years though in one the rate slowed in the third year, with no obvious adverse reactions during treatment, and in an Italian boy growth was very low except for the first two years of treatment, ending at a final height of 132 cm, minus 6.42 standard deviations; height standard deviation score may differ by gene, with cited values of minus 5.7, minus 4.7 and minus 4.1 for CUL7, OBSL1 and CCDC8 respectively, figures that come from a cited literature review and are not independently verified; the effect of growth hormone on adult height requires long-term observation and study in a larger sample, so growth hormone is the standard referral-based option for prepubertal children with inconsistent response and adult-height benefit that is not well established. Recalled: the name comes from the three authors who described it, not from any clinical feature, and the clinical shape is profound prenatal-onset short stature — birth length is markedly reduced and the child remains five or more standard deviations below the mean throughout life — with a head that is normal in size and therefore looks relatively large, a triangular face with a prominent forehead, full fleshy lips, a fleshy-tipped nose with anteverted nostrils and a pointed chin; the radiographic findings are distinctive and confirm the diagnosis cheaply, with tall narrow vertebral bodies, slender long bones with reduced shaft width, slender ribs and foreshortened pelvis; what distinguishes it from other causes of severe short stature is that intelligence and growth hormone levels are normal, so a normal growth hormone axis does not argue against it, and the children are healthy apart from their size; the features that need active attention are the spine, since thoracic kyphosis, lumbar hyperlordosis and scoliosis are common and progress, and joint hypermobility with dislocation; in adult women the pelvis is small, so pregnancy needs obstetric planning and caesarean section is usually necessary; and the honest message to families, given how often growth hormone is requested, is that the response is modest at best and no treatment has been shown to normalise adult height.",
age: "Newborns, children and adults", specs: ["paeds","endo","ortho"],
keywords: ["3-m syndrome","cul7 obsl1 ccdc8","severe prenatal short stature with normal intelligence","relative macrocephaly with short stature","tall narrow vertebral bodies","slender long bones","growth hormone insensitivity","short birth length"],
related: ["short-stature","silver-russell-syndrome","scoliosis","genetic-counselling","schimke-immunoosseous-dysplasia","microdeletion-syndromes","floating-harbor-syndrome","devdelay-child","osteogenesis-imperfecta","geleophysic-dysplasia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Profound short stature from birth, five or more standard deviations below the mean, with a normal-sized head that looks relatively large, a triangular face with a prominent forehead and full lips, and NORMAL intelligence and growth hormone levels, is 3-M syndrome; tall narrow vertebral bodies and slender long bones on radiographs confirm it cheaply, and growth hormone response is modest at best.${r(1,2)}</p>
<div class="glance">
<div><h4>Length</h4><p>Short at birth.</p></div>
<div><h4>Head</h4><p>Normal size.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
<div><h4>Axis</h4><p>Normal too.</p></div>
<div><h4>X-ray</h4><p>Slender bones.</p></div>
<div><h4>Growth hormone</h4><p>Modest at best.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, radiographs showing tall narrow vertebral bodies and slender long bones are a cheap route to this diagnosis in a very short but otherwise healthy child. A normal growth hormone result does NOT argue against it. Be honest with families that ${dr("somatropin")} gives a modest and inconsistent response and has not been shown to normalise adult height. Plan delivery in advance for affected women, who usually need caesarean section ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive growth disorder from CUL7, OBSL1 or CCDC8 variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CUL7, OBSL1 and CCDC8 act together in a pathway regulating growth; loss of function produces severe growth restriction with relative growth hormone insensitivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether growth hormone improves adult height.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Markedly reduced birth length with lifelong short stature, often five or more standard deviations below the mean.</li><li>Normal-sized head appearing relatively large; triangular face with prominent forehead, full fleshy lips, fleshy-tipped nose with anteverted nostrils, pointed chin.</li><li>Tall narrow vertebral bodies, slender long bones and ribs, foreshortened pelvis; thoracic kyphosis, lumbar hyperlordosis, scoliosis, joint hypermobility; normal intelligence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Silver-Russell syndrome", "Body asymmetry, feeding difficulty; 11p15 or chromosome 7"],["Growth hormone deficiency", "Low growth hormone; responds to treatment"],["Mulibrey nanism", "Pericardial constriction; TRIM37"],["Floating-Harbor syndrome", "Expressive speech delay, delayed bone age; SRCAP"],["Microcephalic osteodysplastic primordial dwarfism", "Severe microcephaly"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skeletal survey for tall narrow vertebrae, slender long bones and ribs, foreshortened pelvis.</li><li>CUL7, OBSL1 and CCDC8 sequencing.</li><li>Growth hormone axis testing, expecting normal results; spine imaging and joint assessment.</li></ul>
` },

{ id: "staging", title: "3-M syndrome tool", html: `
<p>Enter height Z, age and head circumference Z: the tool weighs the diagnosis and frames the growth hormone discussion.</p>
<div class="calc" data-calc="threemcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Referral to a paediatric endocrinologist to consider growth hormone in prepubertal children, with honest counselling that response is variable and typically poor.${r(1,2)}</li><li>Spinal surveillance and orthopaedic care for kyphosis, hyperlordosis and scoliosis.</li><li>Joint protection for hypermobility and dislocation.</li><li>Obstetric planning for affected women, who usually need caesarean section because of a small pelvis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug normalises adult height; growth hormone has given acceleration mainly in the first two years in reported cases.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Prepubertal children: the window in which growth hormone is considered.</li><li>Adults: spine, joints and obstetric care are the issues; size alone does not limit health.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Family requesting growth hormone", "Explain modest and inconsistent benefit honestly"],["Normal growth hormone results", "Do not exclude the diagnosis"],["Progressive spinal curve", "Orthopaedic referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive spinal deformity, joint dislocation, obstetric difficulty from a small pelvis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly growth and spine review in childhood; annual thereafter.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severely short but otherwise healthy child with normal intelligence", [F.s("Skeletal survey; growth hormone axis; CUL7, OBSL1 and CCDC8 sequencing"), F.a, F.d("Tall narrow vertebrae and slender long bones with a pathogenic variant?"), F.b([["Yes", F.e("3-M syndrome: endocrine referral, spine and joint care, honest counselling")], ["No", F.e("Silver-Russell syndrome, growth hormone deficiency or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excluding it on a normal growth hormone result", "Diagnosis missed", "The axis is normal here"],["Promising catch-up growth", "False expectations", "Counsel honestly"],["Ignoring the spine", "Progressive deformity", "Survey regularly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which genes?", "CUL7, OBSL1 and CCDC8.")}
${qa("Intern/MO", "Is intelligence affected?", "No.")}
${qa("Specialist", "What is the growth hormone response?", "Variable and typically poor, with adult-height benefit not established.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. 3-M syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1481/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">3-M syndrome with growth hormone deficiency: 18-year follow-up (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3608257" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Endocrine referral, growth hormone response data from several series, gene-specific height figures, uncertainty about adult height", "<span class='warn'>Search summary</span>", "GeneReviews/case series"],["Origin of the name, degree and onset of short stature, facial and radiographic gestalt, normal intelligence and axis, spinal, joint and obstetric issues", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "threemcalc"]], "qc")}
` }
]
});
