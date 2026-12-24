/* Leber hereditary optic neuropathy (LHON) — NEW (batch N-305, 22 Dec 2026). Related: optic-neuritis, toxic-nutritional-optic-neuropathy, ischaemic-optic-neuropathy, low-vision, genetic-counselling, ms-adult, tobacco-dependence, alcohol-adult, sudden-vision-loss, visual-field-defects. Sources (search summaries): Carelli V et al. International Consensus Statement on the clinical and therapeutic management of LHON (J Neuroophthalmol 2017; Milan 2016 panel); idebenone consensus paper (Cardiff ORCA 2017); review (carriers: do not smoke, moderate alcohol, avoid binge drinking); EMA approval of idebenone under exceptional circumstances (benefit if treated within first year); NICE TA1093 committee discussion. Variants, clinical signs, prognosis, dose, gene therapy, LHON-plus recalled, marked. Calculator: lhoncalc. */
registerPage({
id: "leber-hereditary-optic-neuropathy",
title: "Leber hereditary optic neuropathy (LHON)",
subtitle: "A maternally inherited mitochondrial optic neuropathy. Three primary mtDNA variants (m.11778G>A commonest, m.3460G>A, m.14484T>C) cause most cases (recalled). Presentation (recalled): painless, subacute central vision loss in one eye, followed by the other within weeks to months. Mostly young men (about 80% male; incomplete penetrance). Signs: Acute: disc hyperaemia, peripapillary telangiectatic vessels, pseudo-oedema with no leakage on fluorescein; Central or centrocaecal scotoma; Later: optic atrophy; Prognosis (recalled): m.14484T>C has the best chance of recovery; m.11778G>A the worst. Management (2017 International Consensus Statement, Milan 2016; via search summary): Idebenone (EMA-approved), started as early as possible, within the first year of visual loss; Recalled: 900 mg/day for at least 12 months; Carriers should stop smoking and moderate alcohol, avoiding binge drinking; Recalled: Gene therapy (lenadogene) for ND4 is investigational or approved in some regions; Low-vision rehabilitation; Genetic counselling: maternal transmission; affected men do not transmit; Screen for cardiac pre-excitation and \"LHON plus\" (MS-like illness, especially in women);",
age: "Adolescents and young adults (mainly male)", specs: ["eye","neuro"],
keywords: ["Leber hereditary optic neuropathy","LHON mitochondrial DNA","m.11778G>A m.3460G>A m.14484T>C","painless bilateral sequential vision loss young man","central scotoma optic neuropathy","peripapillary telangiectasia pseudo-oedema","idebenone LHON","smoking alcohol avoidance carriers","maternal inheritance optic atrophy","LHON plus multiple sclerosis","gene therapy ND4","incomplete penetrance male predominance"],
related: ["optic-neuritis","toxic-nutritional-optic-neuropathy","ischaemic-optic-neuropathy","low-vision","genetic-counselling","ms-adult","tobacco-dependence","alcohol-adult","sudden-vision-loss","visual-field-defects"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young man with painless, subacute loss of central vision in one eye followed weeks later by the other has LHON until proven otherwise — test the three common mtDNA variants, start idebenone as early as possible (benefit mainly within the first year), insist on stopping smoking and limiting alcohol for him and maternal relatives who carry the variant, and arrange low-vision support and genetic counselling.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Inheritance</h4><p>Maternal (mtDNA).</p></div>
<div><h4>Who</h4><p>Young men.</p></div>
<div><h4>Vision</h4><p>Painless, sequential.</p></div>
<div><h4>Commonest</h4><p>m.11778G&gt;A.</p></div>
<div><h4>Treat</h4><p>Idebenone early.</p></div>
<div><h4>Avoid</h4><p>Smoking, binge alcohol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, mtDNA testing and idebenone require referral abroad; counsel against smoking and alcohol, register for low-vision support, and offer maternal-line family counselling ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest mitochondrial disease (~1 in 30,000–50,000; recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Complex I defect → retinal ganglion cell death (papillomacular bundle).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment duration; gene therapy role.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Central vision loss, dyschromatopsia, preserved pupil reflexes relatively.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Optic neuritis (painful), toxic/nutritional, compressive, dominant optic atrophy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>mtDNA testing, OCT, fields, MRI to exclude other causes, ECG.</li></ul>
` },

{ id: "staging", title: "LHON tool", html: `
<p>Enter details: the tool suggests action.</p>
<div class="calc" data-calc="lhoncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Idebenone, lifestyle, rehabilitation, counselling.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Idebenone (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: LHON-plus/MS-like illness.</li><li>Unaffected carriers: lifestyle counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["One eye affected 2 months ago, other normal", "Test; start idebenone early"],["Chronic (> 1 year) bilateral loss", "Rehabilitation; idebenone benefit uncertain"],["Smoker brother of patient", "Counsel — stop smoking"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent legal blindness, psychosocial impact.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Vision, OCT; cardiac and neurological review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painless central vision loss in young man", [F.s("Exclude compressive/inflammatory (MRI)"), F.a, F.d("mtDNA variant positive?"), F.b([["Yes", F.e("LHON — idebenone, lifestyle, counselling")], ["No", F.e("Other optic neuropathies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as optic neuritis", "Steroid delay", "Painless + sequential"],["Late idebenone", "Lost window", "Start early"],["Ignoring relatives", "Missed counselling", "Maternal line"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Maternal (mitochondrial).")}
${qa("Intern/MO", "Commonest variant?", "m.11778G>A.")}
${qa("Specialist", "Approved drug?", "Idebenone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LHON International Consensus Statement (2017) (via search summary). <a href="https://orca.cardiff.ac.uk/105811/" target="_blank" rel="noopener">Cardiff ORCA</a></li>
<li id="ref-2">LHON review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8187781/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NICE TA1093 committee discussion (via search summary). <a href="https://www.nice.org.uk/guidance/TA1093/chapter/committee-discussion" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Consensus, idebenone, lifestyle", "<span class='warn'>Search summary</span>", "Consensus 2017"],["Variants, signs, dose", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lhoncalc"]], "qc")}
` }
]
});
