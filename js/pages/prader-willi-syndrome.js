/* Prader–Willi syndrome — NEW (batch N-166, 22 Dec 2026). Related: obesity-child, short-stature, devdelay-child, down-child, puberty-disorders, osa-adult, dm-adult, scoliosis, growth-monitoring. Sources (search summaries): GeneReviews PWS (NBK1330, rev 2023): neonatal hypotonia, poor feeding, faltering growth, then hyperphagia and rapid weight gain; GH deficiency commonest endocrine issue; GH normalises height, increases lean mass, decreases fat; sleep study before GH and 4–8 weeks after. Genet Med 2012 review: consensus clinical criteria accurate but genetic testing mainstay; DNA methylation analysis (+ SNP array) first-line; methylation confirms but not mechanism; second-tier polymorphism testing. Endocrine Connections 2024 UK paediatric guidance (PMC11301552): diet, exercise, transition. Mechanisms (paternal deletion ~65–75%, maternal UPD ~20–30%, imprinting defect), adrenal insufficiency, high pain threshold, rarely vomiting recalled, marked. Calculator: pwscheck. */
registerPage({
id: "prader-willi-syndrome",
title: "Prader–Willi syndrome",
subtitle: "Prader-Willi syndrome is a genetic imprinting disorder of chromosome 15. Babies are floppy and feed poorly. In childhood they develop insatiable hunger (hyperphagia) and severe obesity, with short stature, hypogonadism, learning disability and behavioural problems. DNA methylation testing confirms it. Early growth hormone, strict food security and multidisciplinary care transform outcomes.",
age: "Infants, children, adults", specs: ["paeds","endo","neo"],
keywords: ["Prader-Willi syndrome","Prader Willi","PWS","chromosome 15 imprinting","hyperphagia","floppy infant","neonatal hypotonia","genetic obesity","methylation test","growth hormone PWS"],
related: ["obesity-child","short-stature","devdelay-child","down-child","puberty-disorders","osa-adult","dm-adult","scoliosis","growth-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Neonatal hypotonia and poor feeding, then hyperphagia;${r(1)} DNA methylation testing first-line;${r(2)} growth hormone improves height and body composition — sleep study before and after starting.${r(1)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Floppy, poor suck.</p></div>
<div><h4>Child</h4><p>Insatiable hunger.</p></div>
<div><h4>Body</h4><p>Short, small hands.</p></div>
<div><h4>Test</h4><p>Methylation 15q.</p></div>
<div><h4>Treat</h4><p>GH, food security.</p></div>
<div><h4>Danger</h4><p>Choking, obesity, OSA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Methylation testing is done by sending samples to Indian laboratories through JDWNRH ${LB.loc()}. Growth hormone is very costly; the core of care is diet supervision with locked food access, physiotherapy and family support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PWS is the most common syndromic cause of life-threatening obesity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Loss of paternally expressed genes on 15q11.2–q13: paternal deletion, maternal uniparental disomy or imprinting defect ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of GH initiation (infancy vs later) and newer hyperphagia drugs vary by country.${r(1,3)}</p>
` },

{ id: "presentation", title: "Presentation by age", html: `
<ul><li>Newborn: severe hypotonia, weak cry, poor suck needing tube feeding, genital hypoplasia (cryptorchidism).</li><li>Toddler/child: developmental delay, then hyperphagia (~2–8 years), obesity, food seeking, temper tantrums, skin picking.</li><li>Adolescence: incomplete puberty, short stature, scoliosis, OSA, type 2 diabetes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other floppy infant causes (SMA, congenital myopathies, Down syndrome, hypothyroidism), other obesity syndromes, Angelman syndrome (same region, maternal).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DNA methylation analysis of 15q11–q13 (first-line); SNP array to define mechanism.${r(2)}</li><li>Baseline: thyroid, glucose/HbA1c, growth, sleep study before GH, spine X-ray, bone age.</li></ul>
` },

{ id: "staging", title: "PWS clinical suspicion tool", html: `
<p>Tick features by age: the tool suggests whether to test.</p>
<div class="calc" data-calc="pwscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Infancy: feeding support (special teats, tube), physiotherapy.</li><li>Growth hormone with endocrinology (after sleep study).${r(1)}</li><li>Food security: locked fridge/cupboards, structured meals, low-calorie diet, daily exercise.${r(3)}</li><li>Hypogonadism: sex steroid replacement at puberty; cryptorchidism surgery.</li><li>Behaviour: routines, psychology; SSRIs for skin picking/OCD features under specialist ${LB.exp()}.</li><li>Stress-dose steroids may be needed (possible central adrenal insufficiency) ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("somatropin")} (growth hormone, specialist); ${dr("metformin")} for insulin resistance; ${dr("fluoxetine")} for skin picking (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: supported living with food security; diabetes and heart failure from obesity.</li><li>Illness: high pain threshold and rare vomiting can mask serious illness (gastric rupture, appendicitis).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Floppy newborn, poor suck, undescended testes", "Methylation test"],["PWS child stealing food at school", "School food plan, supervision"],["PWS teen with abdominal distension, no vomiting", "Urgent: gastric dilatation/rupture risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obesity, type 2 diabetes, OSA, cor pulmonale, scoliosis, choking, gastric rupture, osteoporosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular growth, weight, sleep, spine, glucose, thyroid, behaviour review; transition to adult care.${r(3)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected PWS", [F.s("Hypotonic infant or hyperphagic short child"), F.a, F.s("DNA methylation 15q11–q13"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("PWS: GH (after sleep study), diet, MDT")], ["No", F.e("Other causes of hypotonia/obesity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing PWS in floppy infant", "Delayed GH and support", "Test methylation"],["Relying on willpower for diet", "Obesity, death", "Food security environment"],["GH without sleep study", "Worsened OSA", "Polysomnography"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Chromosome involved?", "15 (15q11–q13), paternal genes lost.")}
${qa("Intern/MO", "First-line genetic test?", "DNA methylation analysis.")}
${qa("Specialist", "Check before starting GH?", "Sleep study (and repeat 4–8 weeks after).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Driscoll DJ, et al. Prader-Willi syndrome. GeneReviews (NBK1330) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1330/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cassidy SB, et al. Prader-Willi syndrome. Genet Med 2012 (via search summary). <a href="https://www.nature.com/articles/gim0b013e31822bead0" target="_blank" rel="noopener">Genet Med</a></li>
<li id="ref-3">Paediatric PWS guidance. Endocrine Connections 2024 (PMC11301552) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11301552" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, testing, GH, sleep study", "<span class='warn'>Search summary</span>", "GeneReviews/Genet Med"],["Mechanism proportions, adrenal advice", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pwscheck"]], "qc")}
` }
]
});
