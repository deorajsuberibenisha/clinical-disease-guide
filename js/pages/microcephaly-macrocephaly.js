/* Abnormal head size in infants and children (microcephaly and macrocephaly) — NEW (batch N-262, 22 Dec 2026). Related: hydrocephalus-child, zika, cytomegalovirus, growth-monitoring, devdelay-child, neurocutaneous-syndromes, fetal-alcohol-spectrum-disorder, phenylketonuria, plagiocephaly-torticollis, achondroplasia. Sources: no search run for this topic this batch — content recalled from WHO Child Growth Standards (head circumference-for-age), AAN/CNS practice parameter on microcephaly evaluation (Ashwal 2009), WHO Zika microcephaly screening guidance (2016), congenital CMV consensus (Rawlinson 2017), and standard paediatric texts on macrocephaly, marked. Calculator: ofccalc. */
registerPage({
id: "microcephaly-macrocephaly",
title: "Abnormal head size in infants and children (microcephaly and macrocephaly)",
subtitle: "Measure the occipitofrontal circumference (OFC) at every check (the largest of 3 measurements) and plot it on WHO charts. Compare with weight and length and with the parents' head sizes. Serial measurements matter more than a single value. Microcephaly: OFC under −2 SD (2nd centile); severe under −3 SD. Primary (congenital), present at birth: genetic (primary microcephaly genes, chromosomal disorders), congenital infection (Zika, CMV, rubella, toxoplasma, varicella), fetal alcohol, maternal PKU, severe malnutrition; Secondary (acquired, crossing centiles downwards): HIE, meningitis or encephalitis, Rett syndrome, severe malnutrition, metabolic disorders, craniosynostosis (all sutures); Work-up: maternal history (infections, alcohol, drugs), detailed exam (dysmorphism, eyes), congenital CMV PCR (urine or saliva under 3 weeks; dried blood spot later), Zika testing if exposure, MRI brain, genetics (microarray or exome), metabolic screen, hearing and vision tests, developmental follow-up; Macrocephaly: OFC over +2 SD (98th centile). Benign familial macrocephaly: the commonest. A parent has a big head, the child develops normally, and OFC tracks parallel to the centiles; Benign enlargement of subarachnoid spaces (benign external hydrocephalus): infants 3–18 months, rapid early growth then plateau, normal development; Hydrocephalus: crossing centiles upwards, bulging fontanelle, splayed sutures, sunsetting eyes, vomiting, irritability. Urgent; Others: subdural collections (abusive head trauma!), brain tumours, megalencephaly (neurocutaneous syndromes, PTEN, Sotos), metabolic (glutaric aciduria type 1, Canavan, Alexander, mucopolysaccharidoses), achondroplasia, rickets; Work-up: if crossing centiles or abnormal signs: cranial ultrasound (open fontanelle) or MRI or CT. Fundoscopy, development, safeguarding if subdurals; Refer urgently: rapidly crossing centiles, signs of raised ICP, developmental regression, seizures, or focal signs.",
age: "Infants and children (especially under 2 years)", specs: ["paeds","neuro"],
keywords: ["microcephaly","macrocephaly","head circumference OFC","crossing centiles head","congenital CMV microcephaly","Zika microcephaly","benign familial macrocephaly","benign enlargement subarachnoid spaces","hydrocephalus infant head growth","subdural haematoma abusive head trauma","megalencephaly","WHO head circumference charts"],
related: ["hydrocephalus-child","zika","cytomegalovirus","growth-monitoring","devdelay-child","neurocutaneous-syndromes","fetal-alcohol-spectrum-disorder","phenylketonuria","plagiocephaly-torticollis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Measure and plot OFC at every visit: microcephaly &lt; −2 SD (severe &lt; −3) — check congenital infection (CMV, Zika), alcohol, genetics, MRI; macrocephaly &gt; +2 SD — usually familial or benign subarachnoid space enlargement, but crossing centiles upwards with raised-pressure signs means hydrocephalus (urgent); always consider abusive subdural collections.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Measure</h4><p>Every visit.</p></div>
<div><h4>Micro</h4><p>&lt; −2 SD.</p></div>
<div><h4>Macro</h4><p>&gt; +2 SD.</p></div>
<div><h4>Key</h4><p>Crossing centiles.</p></div>
<div><h4>Parents</h4><p>Measure them.</p></div>
<div><h4>Urgent</h4><p>Raised ICP signs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Head circumference is recorded in the Bhutan Mother and Child Health Handbook — plot it at each immunisation visit; cranial ultrasound and MRI are available at JDWNRH; ask about maternal fever/rash in pregnancy and alcohol use ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A tape measure is a powerful neurological screen ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Head size reflects brain volume, CSF and skull growth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cut-offs (−2 vs −3 SD; 2nd vs 3rd centile).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>OFC trend, fontanelle, sutures, eyes, development, dysmorphism.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Measurement error, prematurity (use corrected age), plagiocephaly.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US/MRI; CMV PCR; genetics; metabolic tests.</li></ul>
` },

{ id: "staging", title: "Head circumference tool", html: `
<p>Enter OFC z-score, previous z-score and features: the tool interprets.</p>
<div class="calc" data-calc="ofccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; developmental support; neurosurgery for hydrocephalus.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Valganciclovir (symptomatic congenital CMV, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: correct age to 2 years.</li><li>Achondroplasia: specific charts.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["OFC 99th, father big head, normal development", "Benign familial — reassure, follow"],["OFC from 50th to 98th in 2 months, vomiting", "Hydrocephalus — urgent imaging"],["Microcephaly at birth, hearing failed", "Congenital CMV — urine PCR < 21 days"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Developmental delay, epilepsy, raised ICP.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial OFC; development; hearing/vision.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal OFC", [F.s("Plot trend, measure parents"), F.a, F.d("Crossing centiles or abnormal signs?"), F.b([["Yes", F.e("Imaging + specialist")], ["No", F.e("Follow serially")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single measurement", "Miss trend", "Serial plotting"],["Not measuring parents", "Over-investigation", "Measure them"],["Missing subdurals", "Missed abuse", "Image and safeguard"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Microcephaly definition?", "OFC &lt; −2 SD.")}
${qa("Intern/MO", "Commonest macrocephaly?", "Benign familial.")}
${qa("Specialist", "Congenital CMV test window?", "Urine PCR &lt; 3 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ashwal S, et al. Practice parameter: evaluation of microcephaly (2009) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/19752458/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WHO Child Growth Standards: head circumference (recalled). <a href="https://www.who.int/tools/child-growth-standards/standards/head-circumference-for-age" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Rawlinson WD, et al. Congenital CMV consensus (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28291720/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, causes, work-up", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ofccalc"]], "qc")}
` }
]
});
