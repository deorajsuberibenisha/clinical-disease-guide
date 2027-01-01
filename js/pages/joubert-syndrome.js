/* Joubert syndrome — NEW (batch N-453, 22 Dec 2026). Related: nephronophthisis, bardet-biedl-syndrome, retinitis-pigmentosa, nystagmus-approach, devdelay-child, cerebral-palsy, ckd-child, genetic-counselling, hereditary-ataxias, intellectual-disability-adult. Sources (search summaries): GeneReviews Joubert syndrome NBK1325, updated 2026 (molar tooth sign obligatory for diagnosis, defined on axial imaging at the midbrain-pons junction with a deep interpeduncular fossa, prominent straight thickened superior cerebellar peduncles and vermian hypoplasia; classic triad of infantile hypotonia, developmental delay and the molar tooth sign; abnormal breathing pattern with alternating tachypnoea or apnoea among common additional features; stimulatory medications, caffeine or supplemental oxygen for abnormal breathing); MedlinePlus Genetics; NINDS (sleep study to check breathing); EBSCO (cardiorespiratory monitoring in newborns); PMC7679947 multisystem management review 2020; EyeWiki; note that formal diagnostic criteria have not been established. The multisystem surveillance requirement with nephronophthisis, hepatic fibrosis and retinal dystrophy, the bedside eye signs, the waking nature and natural settling of the breathing episodes, supportive dysmorphology, and the evolution of hypotonia into ataxia with variable cognitive outcome recalled, marked. Calculator: joubertcalc. */
registerPage({
id: "joubert-syndrome",
title: "Joubert syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the neuroradiological finding of the molar tooth sign is obligatory for diagnosis and the diagnosis rests on characteristic clinical features and magnetic resonance imaging findings, the sign being defined on axial imaging at the midbrain-pons junction where it shows an abnormally deep interpeduncular fossa, prominent straight thickened superior cerebellar peduncles and hypoplasia of the vermis, while classic disease is usually described as a triad of hypotonia in infancy, developmental delay and the molar tooth sign, though one source notes that formal diagnostic criteria have not been established; an abnormal breathing pattern with alternating tachypnoea or apnoea is listed among commonly identified additional features, described as episodes of unusually fast or slow breathing in infants; for infants and children with abnormal breathing, stimulatory medications are listed, with caffeine or supplemental oxygen named, evaluation with a sleep study to check breathing during sleep is suggested, and a cardiorespiratory monitor may be used to assess breathing rate and heart rate in newborns; a 2020 multisystem management review states that its purpose is to provide management recommendations to minimise medical complications and maximise quality of life. Recalled: the reason this diagnosis must not stop at the brain is that it is a ciliopathy and the other organs declare themselves later, so a child diagnosed in infancy on the molar tooth sign needs a planned programme of surveillance rather than neurology alone — specifically kidney function and ultrasound for nephronophthisis, which typically causes end-stage kidney disease in the second decade with almost no early symptoms, liver function and ultrasound for congenital hepatic fibrosis, and retinal assessment for a retinal dystrophy that may be the reason a child is not progressing; the eye signs at the bedside are oculomotor apraxia, in which the child thrusts the head to move the gaze because the eyes cannot initiate a saccade, and nystagmus, and these are often the first clue in a hypotonic infant; the breathing abnormality is characteristic and reassuring once understood, because the episodes of alternating hyperpnoea and apnoea occur when the infant is AWAKE and typically settle during the first years, so the family can be told this rather than subjected to an endless cardiac and metabolic search; polydactyly, a broad forehead with high rounded eyebrows, and a triangular mouth are supportive; and the main practical hazard is that the hypotonia of infancy gives way to ataxia rather than improvement, with intellectual outcome ranging from severe impairment to normal intelligence, so early gloomy prognoses are frequently wrong.",
age: "Newborns, children and adults", specs: ["neuro","paeds","neph"],
keywords: ["joubert syndrome","molar tooth sign","oculomotor apraxia with head thrusting","alternating hyperpnoea and apnoea when awake","ciliopathy with kidney and liver involvement","hypotonia becoming ataxia","nephronophthisis surveillance","congenital hepatic fibrosis"],
related: ["nephronophthisis","bardet-biedl-syndrome","retinitis-pigmentosa","nystagmus-approach","devdelay-child","cerebral-palsy","ckd-child","genetic-counselling","hereditary-ataxias","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hypotonic infant with developmental delay, head thrusting from oculomotor apraxia and episodes of alternating fast and absent breathing WHILE AWAKE has Joubert syndrome if magnetic resonance imaging shows the molar tooth sign; the diagnosis must not stop at the brain, because nephronophthisis, hepatic fibrosis and retinal dystrophy appear later and need planned surveillance.${r(1,2)}</p>
<div class="glance">
<div><h4>Imaging</h4><p>Molar tooth.</p></div>
<div><h4>Eyes</h4><p>Head thrusts.</p></div>
<div><h4>Breathing</h4><p>Odd when awake.</p></div>
<div><h4>Kidneys</h4><p>Watch them.</p></div>
<div><h4>Liver</h4><p>And the liver.</p></div>
<div><h4>Outcome</h4><p>Varies widely.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, explain the breathing episodes to the family rather than repeating cardiac and metabolic tests: alternating deep fast breathing and pauses while awake is characteristic and usually settles in the first years. Then set up surveillance — kidney function and ultrasound, liver function and ultrasound, and retinal assessment — because nephronophthisis can reach end-stage kidney disease in the second decade with almost no symptoms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A ciliopathy defined by the molar tooth sign, with many causative genes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective primary cilia at the transition zone disturb hedgehog and other signalling, producing midbrain-hindbrain malformation and disease of kidney, liver and retina.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Formal diagnostic criteria have not been established.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile hypotonia evolving into ataxia; developmental delay with outcomes from severe impairment to normal intelligence.</li><li>Oculomotor apraxia with head thrusting, nystagmus; episodes of alternating hyperpnoea and apnoea while awake, settling over the first years.</li><li>Nephronophthisis, congenital hepatic fibrosis, retinal dystrophy, polydactyly; broad forehead with high rounded eyebrows and a triangular mouth.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cerebral palsy", "No molar tooth sign; static insult history"],["Dandy-Walker malformation", "Cystic posterior fossa, different imaging"],["Congenital disorders of glycosylation", "Transferrin isoforms abnormal"],["Bardet-Biedl syndrome", "Obesity, polydactyly, retinal dystrophy without molar tooth sign"],["Meckel-Gruber syndrome", "Lethal; encephalocele and cystic kidneys"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Magnetic resonance imaging of the brain for the molar tooth sign — obligatory for the diagnosis.</li><li>Gene panel or exome sequencing; sleep study and cardiorespiratory monitoring where breathing is abnormal.</li><li>Kidney function and ultrasound, liver function and ultrasound, retinal assessment, at diagnosis and on a schedule.</li></ul>
` },

{ id: "staging", title: "Joubert syndrome tool", html: `
<p>Enter age and note features: the tool confirms the pattern and drives multisystem surveillance.</p>
<div class="calc" data-calc="joubertcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Developmental, physical, occupational and speech therapy; avoid early gloomy prognoses.${r(1,2)}</li><li>${dr("caffeine_citrate")} or other stimulatory treatment and supplemental oxygen for abnormal breathing in infancy, with a sleep study where indicated.</li><li>Planned surveillance of kidney, liver and retina, since these declare themselves later.</li><li>Genetic counselling; refer for renal replacement planning if nephronophthisis progresses.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; care is supportive and surveillance-based.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: breathing abnormality and feeding dominate.</li><li>Adolescents: nephronophthisis and retinal dystrophy become the main problems.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated cardiac work-ups for breathing episodes", "Explain the characteristic pattern"],["Child stops progressing", "Check vision — retinal dystrophy may be the reason"],["Rising creatinine in adolescence", "Nephronophthisis; plan renal replacement"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage kidney disease, portal hypertension from hepatic fibrosis, blindness, respiratory events in infancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual kidney, liver, vision and developmental review, more often once organ disease appears.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotonic infant with developmental delay and abnormal breathing", [F.s("Magnetic resonance imaging of the brain; gene panel; kidney, liver and retinal assessment"), F.a, F.d("Molar tooth sign present?"), F.b([["Yes", F.e("Joubert syndrome: therapies plus kidney, liver and retinal surveillance")], ["No", F.e("Cerebral palsy, other malformation or metabolic disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as a brain-only diagnosis", "Kidney and liver disease found late", "Set up surveillance at diagnosis"],["Endless cardiac testing for breathing", "Distress and cost", "Recognise the waking pattern"],["Early poor prognosis", "Often wrong", "Outcomes range to normal intelligence"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which imaging sign is obligatory?", "The molar tooth sign.")}
${qa("Intern/MO", "When do the breathing episodes occur?", "While awake, settling over the first years.")}
${qa("Specialist", "Which kidney disease must be watched for?", "Nephronophthisis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Joubert syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1325/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Multisystem management of Joubert syndrome (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7679947" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Molar tooth sign definition and obligatory status, classic triad, breathing abnormality and its management, absence of formal criteria", "<span class='warn'>Search summary</span>", "GeneReviews 2026"],["Multisystem surveillance requirement, bedside eye signs, waking nature of breathing episodes, evolution to ataxia with variable cognition", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "joubertcalc"]], "qc")}
` }
]
});
