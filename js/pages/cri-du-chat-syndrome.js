/* Cri du chat syndrome (5p deletion) — NEW (batch N-393, 22 Dec 2026). Related: down-child, trisomy-13-18, chd-child, microcephaly-macrocephaly, floppy-infant, feeding-difficulties-child, autism-spectrum-disorder, scoliosis, squint-amblyopia, cleft-child. Sources (search summaries): StatPearls Cri du chat syndrome (NBK482460 — cause, incidence, features, severity by deletion); MedlinePlus Genetics; Cerruti Mainardi, Orphanet J Rare Dis 2006 (early intervention improves prognosis); Patient.info professional (karyotype, FISH, MDT, anaesthesia risks, feeding). Facial features, tone changes, behaviour, comorbidities, parental translocation rate, survival recalled, marked. Calculator: cdccalc. */
registerPage({
id: "cri-du-chat-syndrome",
title: "Cri du chat syndrome (5p deletion)",
subtitle: "StatPearls, MedlinePlus, Orphanet review 2006 and Patient.info (via search summary): partial or complete deletion of the short arm of chromosome 5, mostly de novo; incidence 1 in 15,000–50,000; high-pitched cat-like cry (not pathognomonic), craniofacial features, developmental delay and intellectual disability, some heart defects; severity relates to deletion size and site (cry maps to 5p15.3, other features 5p15.2); karyotype first, FISH or microarray for small deletions; prenatal detection possible; no cure — early rehabilitation and education improve prognosis; many achieve social skills and keep learning; multidisciplinary care; anaesthetic risks from laryngeal/cardiac malformations and hypotonia; feeding problems and slow growth in infancy. Recalled: low birth weight, microcephaly, round face, hypertelorism, epicanthic folds, downslanting eyes, low-set ears, micrognathia, single palmar crease; hypotonia in infancy, later hypertonia; cry fades with age; behaviour — hyperactivity, self-injury, repetitive movements; speech delayed (sign/AAC); scoliosis, strabismus, recurrent infections, constipation, reflux; about 10–15% from unbalanced parental translocation — parental karyotype; most survive to adulthood.",
age: "Newborns and children (lifelong)", specs: ["paeds","neo"],
keywords: ["cri du chat","cat cry syndrome","5p minus","5p deletion","chromosome 5 deletion","cat like cry baby","lejeune syndrome","high pitched cry newborn","5p- syndrome"],
related: ["down-child","trisomy-13-18","chd-child","microcephaly-macrocephaly","floppy-infant","feeding-difficulties-child","autism-spectrum-disorder","scoliosis","squint-amblyopia","cleft-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with a weak, high-pitched, cat-like cry, small head, round face, widely spaced eyes and low birth weight may have cri du chat syndrome — a deletion on the short arm of chromosome 5; confirm with chromosome analysis (microarray or karyotype with FISH), check the heart, feeding, hearing and eyes, test parents for a balanced translocation, and start early therapy (feeding, physiotherapy, speech and sign language), which makes a real difference — most children live into adulthood and keep learning.${r(1,2)}</p>
<div class="glance">
<div><h4>Cry</h4><p>Cat-like.</p></div>
<div><h4>Face</h4><p>Round, wide-set eyes.</p></div>
<div><h4>Head</h4><p>Small.</p></div>
<div><h4>Test</h4><p>Microarray/FISH.</p></div>
<div><h4>Parents</h4><p>Karyotype.</p></div>
<div><h4>Care</h4><p>Early therapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chromosome testing is arranged through JDWNRH (samples may be sent abroad); early intervention and therapy are available through the hospital rehabilitation services and community-based disability programmes; families should be linked with these services from infancy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest chromosomal deletion syndromes; slight female predominance (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of genes in 5p15 (TERT, CTNND2, SEMA5A among others); the larynx is small and floppy, producing the cry; larger deletions give more severe disability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported incidence ranges from 1 in 15,000 to 1 in 50,000 live births.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>High-pitched cat-like cry in infancy (fades with age).</li><li>Low birth weight, microcephaly, round face, hypertelorism, epicanthic folds, downslanting eyes, low-set ears, micrognathia.</li><li>Hypotonia in infancy, poor suck, slow growth.</li><li>Developmental delay, intellectual disability, delayed speech; hyperactivity, repetitive and self-injurious behaviour.</li><li>Heart defects, scoliosis, squint, hearing problems, reflux, constipation, recurrent infections.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Laryngomalacia", "Inspiratory stridor, normal development"],["Other chromosomal disorders (trisomy 18, 4p-)", "Different features; microarray"],["Neurological injury with abnormal cry", "Birth asphyxia history"],["Down syndrome", "Upslanting eyes, hypotonia, sandal gap"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chromosomal microarray (or karyotype plus FISH for 5p15).</li><li>Parental karyotype for balanced translocation.</li><li>Echocardiogram, hearing test, eye exam, renal ultrasound as indicated.</li><li>Developmental assessment; swallowing assessment if feeding problems.</li></ul>
` },

{ id: "staging", title: "Cri du chat tool", html: `
<p>Tick the features: the tool lists checks and therapy referrals.</p>
<div class="calc" data-calc="cdccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No cure; multidisciplinary care from infancy.${r(1,2)}</li><li>Feeding support (positioning, thickened feeds, nasogastric or gastrostomy if needed); treat reflux and constipation.</li><li>Physiotherapy, occupational therapy, speech therapy with sign/augmentative communication.</li><li>Cardiology for heart defects; orthopaedics for scoliosis; ophthalmology for squint.</li><li>Behaviour support; inclusive education.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat associated problems (reflux, constipation, seizures if any); anaesthetic planning for small, floppy airway.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Parents with balanced translocation: high recurrence risk — counselling, prenatal testing.</li><li>Adults: ongoing support, sheltered work, health checks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn with odd cry and poor suck", "Feeding support, chromosomal testing"],["Child with self-injury", "Behaviour therapy, check pain sources"],["Surgery needed", "Experienced anaesthetist — difficult airway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, failure to thrive, scoliosis, injuries from behaviour, dental problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular paediatric review of growth, development, hearing, vision, spine and behaviour.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with cat-like cry", [F.s("Examine features, feeding"), F.a, F.d("Microarray/FISH shows 5p deletion?"), F.b([["Yes", F.e("Parental karyotype, MDT, early therapy")], ["No", F.e("Look for other causes of abnormal cry")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing parents", "Missed translocation and recurrence risk", "Parental karyotype"],["Low expectations, no therapy", "Lost potential", "Early intervention"],["Routine anaesthesia without planning", "Airway difficulty", "Anaesthetic review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Chromosome involved?", "Short arm of chromosome 5 (5p deletion).")}
${qa("Intern/MO", "Best confirmatory test?", "Chromosomal microarray or karyotype with FISH.")}
${qa("Specialist", "Why test parents?", "About 10–15% arise from a parental balanced translocation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Cri du chat syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482460/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cerruti Mainardi P. Cri du chat syndrome. Orphanet J Rare Dis 2006 (via search summary). <a href="https://link.springer.com/content/pdf/10.1186/1750-1172-1-33.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, incidence, tests, prognosis", "<span class='warn'>Search summary</span>", "StatPearls/Orphanet"],["Facial features, behaviour, translocation rate", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cdccalc"]], "qc")}
` }
]
});
