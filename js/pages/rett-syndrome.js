/* Rett syndrome — NEW (batch N-392, 22 Dec 2026). Related: developmental-regression, autism-spectrum-disorder, epilepsy-child, angelman-syndrome, scoliosis, cerebral-palsy, feeding-difficulties-child, drug-induced-qt-prolongation, floppy-infant, developmental-epileptic-encephalopathies. Sources (search summaries): Neul et al., Rett syndrome: revised diagnostic criteria and nomenclature, Ann Neurol 2010 (PubMed 21154482; PMC3058521 — clinical diagnosis, 3–5% MECP2-negative); MSD Manual Professional, Rett syndrome (regression criterion, stereotypies stop in sleep, trofinetide modest benefit, QT); Merck Manual (trofinetide ≥ 2 years, multidisciplinary care). Main/supportive/exclusion details, epilepsy rate, comorbidities, drug cautions recalled, marked. Calculator: rettcalc. */
registerPage({
id: "rett-syndrome",
title: "Rett syndrome",
subtitle: "RettSearch revised criteria 2010 and MSD/Merck Manual (via search summary): clinical diagnosis independent of MECP2 result; about 3–5% meeting criteria have no MECP2 mutation; typical Rett requires a period of regression followed by recovery or stabilisation, all main criteria and all exclusion criteria; hand stereotypies (wringing, clapping, mouthing) appear in regression and stop in sleep; care multidisciplinary; trofinetide modestly improves hand use, gait and communication, licensed from 2 years; prolonged QT is common — regular cardiac review. Recalled: almost only girls (MECP2 on X chromosome); normal early development to 6–18 months then loss of purposeful hand use and spoken language, gait abnormality (dyspraxia), stereotypies; supportive — breathing irregularities (breath-holding, hyperventilation) while awake, bruxism, sleep disturbance, cold small hands/feet, scoliosis, inappropriate laughing/screaming, intense eye gaze; head growth deceleration; epilepsy in about 60–80%; feeding problems, constipation, reflux, osteoporosis; exclusions — brain injury, severe infection, metabolic disease, grossly abnormal development in first 6 months; avoid QT-prolonging drugs; gastrostomy, scoliosis surgery; most live into adulthood.",
age: "Girls (regression at 6–18 months; lifelong)", specs: ["paeds","neuro","rehab"],
keywords: ["rett syndrome","mecp2","girl losing hand skills","hand wringing girl","regression toddler girl","loss of speech girl","rett disorder","trofinetide","breath holding hyperventilation girl"],
related: ["developmental-regression","autism-spectrum-disorder","epilepsy-child","angelman-syndrome","scoliosis","cerebral-palsy","feeding-difficulties-child","drug-induced-qt-prolongation","floppy-infant","developmental-epileptic-encephalopathies"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A girl who develops normally for her first 6–18 months and then loses the use of her hands and her words, with constant hand-wringing or mouthing, an unsteady walk, breathing pauses or over-breathing when awake, and slowing head growth, probably has Rett syndrome; the diagnosis is clinical (MECP2 testing supports it), and care is lifelong and multidisciplinary — seizures, feeding, scoliosis, bones, communication aids, and an ECG for long QT (avoid QT-prolonging drugs); trofinetide gives modest benefit where available.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Girls.</p></div>
<div><h4>Pattern</h4><p>Normal, then regression.</p></div>
<div><h4>Lost</h4><p>Hand use, speech.</p></div>
<div><h4>Sign</h4><p>Hand wringing.</p></div>
<div><h4>Check</h4><p>ECG (QT).</p></div>
<div><h4>Gene</h4><p>MECP2.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, girls with regression should be seen by the paediatricians and the child development/therapy team at JDWNRH; MECP2 testing needs referral abroad, but diagnosis, seizure care with ${dr("levetiracetam")} or ${dr("valproate")}, feeding support, physiotherapy and an ECG can be done at home; disability support is available through the national programmes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000 girls; one of the commonest genetic causes of severe intellectual disability in girls (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Usually a new mutation in MECP2 (X chromosome), a regulator of gene expression needed for mature neuronal function; boys with the same mutation usually have severe neonatal encephalopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MECP2 mutation is neither necessary nor sufficient: a few girls meeting the criteria have no mutation, and some with mutations do not have Rett syndrome.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Regression after normal or near-normal early development, then stabilisation.</li><li>Main criteria: loss of purposeful hand skills, loss of spoken language, gait abnormality, hand stereotypies.</li><li>Supportive: awake breathing irregularities, bruxism, sleep problems, small cold hands/feet, scoliosis, laughing or screaming spells, reduced pain response, intense eye communication.</li><li>Seizures, constipation, reflux, poor growth, osteoporosis, prolonged QT.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Autism spectrum disorder", "No loss of hand use, normal head growth"],["Angelman syndrome", "Happy demeanour, no regression, ataxia"],["CDKL5 deficiency", "Seizures from first months"],["FOXG1 syndrome", "Abnormal from early infancy, microcephaly"],["Neurometabolic/neurodegenerative disease", "Progressive without stabilisation; tests abnormal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical criteria; MECP2 sequencing and deletion testing (gene panel if negative: CDKL5, FOXG1).</li><li>EEG if seizures or spells (many spells are non-epileptic).</li><li>ECG for QTc at diagnosis and yearly.</li><li>Spine X-ray for scoliosis; bone health (vitamin D, DEXA when older); growth and nutrition review.</li></ul>
` },

{ id: "staging", title: "Rett tool", html: `
<p>Tick the features: the tool checks the 2010 criteria and lists care checks.</p>
<div class="calc" data-calc="rettcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary: paediatric neurology, physiotherapy, occupational and speech therapy (eye-gaze communication aids), dietitian, orthopaedics.${r(1,2)}</li><li>Seizures: standard antiseizure medicines (${dr("levetiracetam")}, ${dr("valproate")}, ${dr("lamotrigine")}, ${dr("carbamazepine")}); video EEG to separate spells.</li><li>Nutrition: high-calorie feeds, gastrostomy if poor intake or aspiration; treat constipation and reflux.</li><li>Scoliosis: monitor; bracing/surgery.</li><li>Trofinetide (where available, from 2 years): modest benefit; diarrhoea common.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid or use with ECG monitoring QT-prolonging drugs (e.g. ondansetron, macrolides, some antipsychotics); vitamin D and calcium for bone health; melatonin for sleep.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Boys with MECP2 variants: severe neonatal encephalopathy or atypical forms.</li><li>Adults: decreasing mobility, Parkinsonian features, need transition to adult services.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Breath-holding spells mistaken for seizures", "Video EEG before escalating drugs"],["QTc 480 ms needing antiemetic", "Avoid ondansetron; cardiology advice"],["Weight falling, choking on feeds", "Swallow assessment, gastrostomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death (arrhythmia, breathing), aspiration pneumonia, fractures, severe scoliosis, malnutrition, refractory epilepsy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 6–12 months: growth, seizures, spine, bones, ECG, communication goals.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Girl with developmental regression", [F.s("History, head growth, hand use"), F.a, F.d("Lost hand skills/speech + stereotypies?"), F.b([["Yes", F.e("Rett criteria, MECP2, ECG, MDT")], ["No", F.e("Other regression work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as autism only", "Missed QT, scoliosis, seizures care", "Ask about hand use loss"],["Treating every spell as epilepsy", "Over-medication", "Video EEG"],["No ECG", "Sudden death risk", "Yearly QTc"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene most often involved?", "MECP2.")}
${qa("Intern/MO", "Classic hand sign?", "Hand-wringing/mouthing stereotypies.")}
${qa("Specialist", "Cardiac test needed?", "ECG for prolonged QT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neul JL et al. Rett syndrome: revised diagnostic criteria and nomenclature. Ann Neurol 2010 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21154482/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MSD Manual Professional. Rett syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-neurologic-anomalies/rett-syndrome" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, trofinetide, QT", "<span class='warn'>Search summary</span>", "Neul 2010/MSD"],["Supportive features, comorbidities", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rettcalc"]], "qc")}
` }
]
});
