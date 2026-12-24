/* Spinal and bulbar muscular atrophy (Kennedy disease) — NEW (batch N-333, 22 Dec 2026). Related: mnd-adult, primary-lateral-sclerosis, gynaecomastia, oropharyngeal-dysphagia, aphasia-dysarthria, myasthenia-adult, masld-adult, male-hypogonadism, nocturnal-leg-cramps, multifocal-motor-neuropathy. Sources (search summaries): Kennedy disease reviews (PMC6204939; Querin HAL comprehensive review; PubMed 30006721 clinically oriented review; PubMed 29353237 beyond motor neurons — gynaecomastia, impotence, testicular atrophy, metabolic changes; Fratta UCL); MedlinePlus Genetics (CAG ≥ 38 vs ≤ 36; polyQ disorder; onset 4th decade; bulbar later); French consensus protocol (no disease-modifying therapy; symptomatic help). Fasciculations, CK, prognosis, ALS distinction, carriers, counselling, testosterone avoidance recalled, marked. Calculator: sbmacalc. */
registerPage({
id: "spinal-bulbar-muscular-atrophy",
title: "Spinal and bulbar muscular atrophy (Kennedy disease)",
subtitle: "An X-linked adult-onset lower motor neuron disease caused by a CAG repeat expansion (≥ 38) in the androgen receptor gene (via search summary). Features (via search summary): Presents in men in their 40s with progressive limb weakness and fatigability; bulbar involvement (dysarthria, dysphagia) is later; Androgen insensitivity: gynaecomastia, erectile dysfunction, testicular atrophy, reduced fertility; Metabolic: insulin resistance, fatty liver; No disease-modifying therapy; symptomatic care helps; Recalled: Perioral and tongue fasciculations, tremor, cramps, sensory neuropathy; Raised CK; Slow progression with near-normal lifespan; differs from ALS (no upper motor neuron signs); Carrier women are usually mildly affected or unaffected; Genetic counselling (daughters are obligate carriers); Avoid testosterone;",
age: "Men (30s–50s)", specs: ["neuro","rehab"],
keywords: ["Kennedy disease","spinal bulbar muscular atrophy","SBMA","androgen receptor CAG repeat","X-linked motor neuron disease","gynaecomastia weakness","perioral fasciculations","lower motor neuron only","raised creatine kinase neuropathy","dysphagia slowly progressive","ALS mimic","genetic counselling X-linked"],
related: ["mnd-adult","primary-lateral-sclerosis","gynaecomastia","oropharyngeal-dysphagia","aphasia-dysarthria","myasthenia-adult","masld-adult","male-hypogonadism","nocturnal-leg-cramps","multifocal-motor-neuropathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A man in middle age with slowly progressive proximal weakness, cramps, tremor and chin or tongue fasciculations, plus gynaecomastia or testicular atrophy and a raised CK, may have Kennedy disease rather than ALS: confirm with androgen receptor CAG repeat testing, offer genetic counselling, and provide symptomatic care (physiotherapy, speech and swallow support) — progression is slow and survival near normal.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>AR CAG ≥ 38.</p></div>
<div><h4>Who</h4><p>Men, 40s.</p></div>
<div><h4>Signs</h4><p>LMN, fasciculations.</p></div>
<div><h4>Clue</h4><p>Gynaecomastia.</p></div>
<div><h4>Course</h4><p>Slow.</p></div>
<div><h4>Treat</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, genetic testing requires referral abroad; EMG at JDWNRH; physiotherapy and speech therapy support function ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–2 per 100 000 men; often misdiagnosed as ALS (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PolyQ androgen receptor misfolds with androgen binding → motor neuron and muscle toxicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Muscle vs neuron as primary target.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Proximal weakness, cramps, fasciculations, dysarthria, dysphagia, gynaecomastia, sensory loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ALS, SMA, myasthenia, inflammatory myopathy, MMN.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK, EMG/NCS (sensory potentials low), AR gene test, glucose, lipids, LFT, testosterone.</li></ul>
` },

{ id: "staging", title: "SBMA tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="sbmacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, multidisciplinary.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying drug; treat cramps, diabetes, dyslipidaemia; avoid testosterone.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Female carriers: usually mild/asymptomatic.</li><li>Dysphagia: SLT, aspiration precautions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Labelled ALS, 10 years stable", "Test AR CAG repeat"],["Wants testosterone for hypogonadism", "Avoid — may worsen"],["Choking", "SLT; diet modification"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, falls, laryngospasm, metabolic disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology yearly; swallow and respiratory review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Slow LMN weakness + gynaecomastia", [F.s("CK, EMG"), F.a, F.d("AR CAG ≥ 38?"), F.b([["Yes", F.e("SBMA: supportive + counselling")], ["No", F.e("Other MND/myopathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosed ALS", "Wrong prognosis", "Look for gynaecomastia"],["No family counselling", "Missed carriers", "Genetics"],["Testosterone given", "Worsening", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "X-linked.")}
${qa("Intern/MO", "Endocrine clue?", "Gynaecomastia.")}
${qa("Specialist", "Gene?", "Androgen receptor CAG repeat.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kennedy disease clinical review (via search summary). <a href="https://www.pubmed.gov/30006721/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MedlinePlus SBMA (via search summary). <a href="https://medlineplus.gov/genetics/condition/spinal-and-bulbar-muscular-atrophy" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-3">Beyond motor neurons in Kennedy disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29353237/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, features", "<span class='warn'>Search summary</span>", "Reviews"],["CK, prognosis, carriers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sbmacalc"]], "qc")}
` }
]
});
