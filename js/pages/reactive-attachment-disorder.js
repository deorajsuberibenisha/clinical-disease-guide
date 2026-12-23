/* Attachment disorders (reactive attachment and disinhibited social engagement) — NEW (batch N-274, 22 Dec 2026). Related: child-abuse, autism-spectrum-disorder, behaviour-problems-child, adhd, growth-monitoring, devdelay-child, ptsd-adult, anxiety-depression-child, conduct-disorder, speech-language-delay. Sources: no search run for this topic this batch — content recalled from NICE NG26 Children's attachment (2015), DSM-5-TR and ICD-11 criteria (6B44/6B45), Zeanah CH, et al. AACAP practice parameter for RAD/DSED (2016), Bucharest Early Intervention Project findings, APSAC task force on coercive attachment therapies (2006), marked. Calculator: attachcalc. */
registerPage({
id: "reactive-attachment-disorder",
title: "Attachment disorders (reactive attachment and disinhibited social engagement)",
subtitle: "Disorders of early social relatedness in children who have experienced severe deprivation or neglect of care (institutional care, frequent changes of caregiver, extreme neglect or abuse) before about age 5. Reactive attachment disorder (RAD): emotionally withdrawn, inhibited behaviour towards caregivers. The child rarely seeks or responds to comfort when distressed, has limited positive affect, and shows unexplained irritability, sadness or fearfulness; Disinhibited social engagement disorder (DSED): overly familiar behaviour with unfamiliar adults (wanders off with strangers, no checking back with the caregiver, inappropriate physical closeness); Diagnosis needs a developmental age of at least 9 months and onset before 5 years. Uncommon in the general population but common among children in institutions, foster care or adopted from deprived settings. Differential: autism spectrum disorder (social communication deficits and restricted interests persist despite good care; RAD improves with good care), intellectual disability, depression, ADHD (overlaps with DSED), PTSD, hearing impairment, normal shyness. Assessment: a multidisciplinary child mental health assessment including the care history (social services records), observation of the child with the caregiver and with strangers, development, growth (deprivation can cause faltering growth), hearing and vision, and safeguarding (current neglect or abuse). Management (NICE NG26, recalled): Safety first: ensure the child is in a safe, stable placement; safeguarding referral if ongoing maltreatment; Stable, sensitive, consistent caregiving is the core treatment. Avoid placement breakdowns and multiple moves; Parenting and caregiver interventions: video-feedback interventions (e.g. VIPP-SD), attachment-based parenting programmes, support for foster and adoptive parents and teachers; Treat comorbidities (developmental delay, ADHD, PTSD, language delay); school support; Avoid coercive \"holding\" or \"rebirthing\" therapies (harmful; deaths reported); No medication treats attachment disorder itself;",
age: "Infants and young children (onset before 5 years)", specs: ["paeds","psych"],
keywords: ["reactive attachment disorder","disinhibited social engagement disorder","attachment disorder children neglect","institutional care deprivation","foster care adopted children mental health","NICE NG26 attachment","video feedback parenting intervention","autism versus attachment disorder","holding therapy harmful","looked after children","early childhood maltreatment","indiscriminate friendliness"],
related: ["child-abuse","autism-spectrum-disorder","behaviour-problems-child","adhd","growth-monitoring","devdelay-child","ptsd-adult","anxiety-depression-child","conduct-disorder","speech-language-delay"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe early neglect or repeated caregiver changes can cause reactive attachment disorder (withdrawn, does not seek comfort) or disinhibited social engagement disorder (overly friendly with strangers); distinguish from autism (persists despite good care), ensure safety and a stable placement, support caregivers with video-feedback/attachment-based parenting, treat comorbidities, and never use coercive holding therapies.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Neglect.</p></div>
<div><h4>RAD</h4><p>Withdrawn.</p></div>
<div><h4>DSED</h4><p>Over-friendly.</p></div>
<div><h4>Vs ASD</h4><p>Improves with care.</p></div>
<div><h4>Core</h4><p>Stable carer.</p></div>
<div><h4>Never</h4><p>Holding therapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children in monastic institutions, those cared for by multiple relatives while parents work abroad, or those affected by neglect may be at risk — involve the NCWC (National Commission for Women and Children) child protection services when neglect is suspected ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Result of pathogenic care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Absence of a consistent attachment figure in a sensitive period.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic thresholds; DSED vs ADHD overlap.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>RAD: inhibited, no comfort-seeking; DSED: indiscriminate sociability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Autism, intellectual disability, ADHD, PTSD, depression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MDT assessment, care history, development, growth, hearing.</li></ul>
` },

{ id: "staging", title: "Attachment screening helper", html: `
<p>Tick features: the tool suggests a likely pattern and steps.</p>
<div class="calc" data-calc="attachcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safety, stable care, parenting support.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None for attachment disorder; treat comorbid ADHD/anxiety per guidelines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adopted children: post-adoption support.</li><li>Children in institutions: family-based care improves outcomes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old in care, goes off with strangers", "DSED — stable placement, carer support"],["Withdrawn toddler, repetitive play, no improvement after 1 year of good care", "Consider autism"],["Foster carers request holding therapy", "Advise against — harmful"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Placement breakdown, relationship difficulties, mental health problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term child mental health and social care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with early neglect + social difficulties", [F.s("Safety, care history"), F.a, F.d("Improves with sensitive care?"), F.b([["Yes", F.e("Attachment disorder — caregiver interventions")], ["No", F.e("Assess autism/ID")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling autism", "Wrong support", "Care history"],["Frequent placement moves", "Worsens", "Stability"],["Coercive therapies", "Harm/death", "Evidence-based only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key cause?", "Severe early neglect/deprivation.")}
${qa("Intern/MO", "Core treatment?", "Stable, sensitive caregiving.")}
${qa("Specialist", "Distinguish from ASD?", "Improvement with good care.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG26. Children's attachment (2015) (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng26" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Zeanah CH, et al. AACAP practice parameter RAD/DSED (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27741907/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Chaffin M, et al. APSAC task force report on attachment therapy (2006) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/16382091/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, differential, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "attachcalc"]], "qc")}
` }
]
});
