/* Cancer cachexia — NEW (batch N-192, 22 Dec 2026). Related: palliative-care, malnutrition-older, sarcopenia, nausea-vomiting-adult, malignant-bowel-obstruction, refeeding-syndrome, cancer-survivorship, pancreatic-cancer, depression-adult. Sources (search summaries): Arends J, et al. Cancer cachexia in adult patients: ESMO Clinical Practice Guidelines (ESMO Open 2021, doi 10.1016/j.esmoop.2021.100092; PMC8233663; ESMO page; CORE; UniTo): cachexia = malnutrition with disease-related metabolic alterations; operational — malnutrition screening + ≥ 1 phenotypic criterion + systemic inflammation; tailor invasiveness to individual benefit/risk. Roeland EJ, et al. Management of cancer cachexia: ASCO Guideline (J Clin Oncol 2020; PubMed 32432946; McMaster; ASCO Post): dietary counselling may be offered; enteral tubes and PN not routinely; progesterone analogues and corticosteroids improve appetite/weight; no specific pharmacological standard of care; no FDA-approved medication. Fearon 2011 consensus (&gt; 5% in 6 months; &gt; 2% with BMI &lt; 20 or sarcopenia; precachexia/cachexia/refractory stages), dexamethasone 2–4 mg short-term, megestrol VTE risk, olanzapine 2.5–5 mg (ASCO 2023 update), anamorelin (Japan), exercise, omega-3 equivocal, ESPEN recalled, marked. Calculator: cachexiacalc. */
registerPage({
id: "cancer-cachexia",
title: "Cancer cachexia",
subtitle: "Cancer cachexia is a multifactorial syndrome of ongoing skeletal muscle loss, with or without fat loss, driven by systemic inflammation and reduced intake. It cannot be fully reversed by conventional nutrition and leads to functional impairment, poor treatment tolerance and shorter survival. It affects up to 50–80% of patients with advanced cancer, especially pancreatic, gastric, lung and head-and-neck. ESMO 2021 defines it as disease-related malnutrition with inflammation, using the consensus threshold of > 5% weight loss in 6 months (or > 2% with BMI < 20 or sarcopenia). Screen early. Treat reversible contributors (nausea, pain, depression, constipation, mucositis, dysphagia). Give nutritional counselling and exercise. ASCO 2020 advises against routine tube or parenteral feeding. Short-term corticosteroids or a progestin can improve appetite, but no drug is standard of care.",
age: "Adults with cancer", specs: ["onc","pall","medicine"],
keywords: ["cancer cachexia","anorexia cachexia syndrome","weight loss cancer","muscle wasting","sarcopenia cancer","nutrition counselling","megestrol","dexamethasone appetite","anamorelin","olanzapine appetite","parenteral nutrition cancer","refractory cachexia"],
related: ["palliative-care","nausea-vomiting-adult","refeeding-syndrome","cancer-survivorship","pancreatic-cancer","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cachexia = malnutrition with inflammation (ESMO);${r(1)} counselling yes, tube/PN not routinely;${r(2)} steroids/progestins help appetite but no drug is standard.${r(2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 5% loss/6 m.</p></div>
<div><h4>Screen</h4><p>Early, repeatedly.</p></div>
<div><h4>Treat</h4><p>Symptoms first.</p></div>
<div><h4>Nutrition</h4><p>Counselling.</p></div>
<div><h4>Move</h4><p>Exercise.</p></div>
<div><h4>Drugs</h4><p>Short steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Weigh cancer patients at every visit; involve the hospital dietitian and family early, using locally available energy-dense foods ${LB.loc()}. In the last weeks of life, shift the focus from weight to comfort and pleasure in eating ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cachexia causes up to ~20% of cancer deaths and reduces chemotherapy tolerance ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tumour and host cytokines (IL-6, TNF-α), GDF-15, hypermetabolism, proteolysis, anorexia via hypothalamic signalling.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of anamorelin, olanzapine and omega-3; PN in selected patients.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Weight loss, anorexia, early satiety, fatigue, muscle wasting, weakness, falling performance status.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Starvation from obstruction/dysphagia, depression, uncontrolled diabetes, hyperthyroidism, adrenal insufficiency, drug effects.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight history, BMI, appetite, intake; grip strength, CT muscle mass if available.</li><li>CRP, albumin; glucose, TSH, calcium; consider cortisol.</li><li>Screen for nausea, pain, constipation, depression, oral problems.</li></ul>
` },

{ id: "staging", title: "Cachexia tool", html: `
<p>Enter weights and BMI: the tool stages cachexia.</p>
<div class="calc" data-calc="cachexiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat contributors: nausea, pain, constipation, mucositis, dysphagia, depression.</li><li>Dietary counselling; energy/protein-dense foods; oral supplements.${r(2)}</li><li>Exercise/physical activity as able.</li><li>Appetite: dexamethasone short term (1–3 weeks) or megestrol (VTE risk); olanzapine low dose.${r(2)}</li><li>Avoid routine enteral/parenteral nutrition; consider if gut failure with good prognosis.${r(2)}</li><li>Refractory stage: comfort-focused care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; ${dr("olanzapine")}; ${dr("metoclopramide")}; ${dr("ondansetron")}; megestrol, anamorelin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Head and neck/upper GI cancers: early gastrostomy may be appropriate for obstruction.</li><li>Diabetes: steroids raise glucose.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pancreatic cancer, 12% weight loss", "Enzyme replacement, counselling, short steroid trial"],["Family requests drip feeding in last days", "Explain lack of benefit; comfort care"],["Nausea + early satiety", "Metoclopramide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced chemotherapy tolerance, pressure injury, falls, infection, shortened survival.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weight/intake each visit; reassess goals.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cancer + weight loss", [F.s("Stage; treat contributors"), F.a, F.d("Refractory?"), F.b([["No", F.e("Counselling, exercise, short appetite drug trial")], ["Yes", F.e("Comfort-focused, family support")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term steroids", "Myopathy, infection", "Short course"],["Routine PN", "Harm, no benefit", "Selected only"],["Not treating nausea/constipation", "Poor intake", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Weight-loss threshold?", "&gt; 5% in 6 months.")}
${qa("Intern/MO", "Drugs improving appetite?", "Corticosteroids, progestins.")}
${qa("Specialist", "Routine PN?", "Not recommended (ASCO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arends J, et al. Cancer cachexia in adult patients: ESMO guideline (PMC8233663) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8233663" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Roeland EJ, et al. Management of cancer cachexia: ASCO guideline (PubMed 32432946) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32432946/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ASCO Post. New cancer cachexia guideline (2020) (via search summary). <a href="https://ascopost.com/articles/2020/06-june/new-cancer-cachexia-guideline-addresses-common-quality-of-life-issue/" target="_blank" rel="noopener">ASCO Post</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, counselling, no routine PN, steroids/progestins", "<span class='warn'>Search summary</span>", "ESMO 2021/ASCO 2020"],["Fearon thresholds, olanzapine/anamorelin", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cachexiacalc"]], "qc")}
` }
]
});
