/* Abdominal bloating and distension: approach — NEW (batch N-246, 22 Dec 2026). Related: ibs-adult, apd-adult, constipation-adult, coeliac-malabsorption, lactose-intolerance, sibo, giardiasis, gastroparesis, ovarian-cancer, ascites-approach. Sources: the search run did not return bloating guidance — content recalled from ACG 2021 IBS guideline, AGA 2023 clinical practice update on belching, abdominal bloating and distention (Moshiree et al.), Rome IV functional bloating criteria, NICE NG12 (ovarian cancer CA-125 for persistent bloating in women ≥ 50), marked. Calculator: bloatcalc. */
registerPage({
id: "bloating-approach",
title: "Abdominal bloating and distension: approach",
subtitle: "Bloating (the sensation of fullness or gas) and distension (a visible increase in girth) are very common: 15–30% of adults. Most is functional: IBS, functional dyspepsia or functional bloating. Diagnosis by Rome IV: symptoms at least 3 months, more than 1 day a week, without predominant abdominal pain or a change in bowel habit. Red flags to exclude first: Age over 50 with new symptoms, or weight loss; Women with persistent bloating, especially over 50: ovarian cancer. Do CA-125 and pelvic ultrasound (NICE NG12); GI bleeding or iron deficiency, family history of colorectal or ovarian cancer; Persistent vomiting, fever, ascites or a mass, nocturnal symptoms; Causes to look for: Constipation (commonest treatable cause); Coeliac disease (tTG-IgA); Lactose or fructose intolerance (dietary trial), FODMAP sensitivity; Small intestinal bacterial overgrowth (SIBO: after surgery, dysmotility, PPIs); Giardiasis (common in South Asia); Gastroparesis (diabetes); Ascites, ovarian mass, obesity; Abdominophrenic dyssynergia (paradoxical diaphragm descent with abdominal wall relaxation); Drugs: GLP-1 agonists, opioids, fibre supplements; Investigations: FBC, CRP, coeliac serology, CA-125 in women, TFT; stool for giardia antigen in endemic areas; ultrasound if distension is objective or a mass is felt. Management: Treat constipation; Low-FODMAP diet (dietitian-led, with reintroduction); Exercise; Antispasmodics or peppermint oil; Rifaximin for IBS-D with bloating or SIBO; Neuromodulators (low-dose tricyclic) for visceral hypersensitivity; Biofeedback for abdominophrenic dyssynergia or pelvic floor dysfunction; Probiotics: limited evidence;",
age: "Adults", specs: ["gi","medicine"],
keywords: ["bloating","abdominal distension","functional bloating Rome IV","ovarian cancer bloating CA-125","IBS bloating","low FODMAP diet","SIBO","lactose intolerance","coeliac serology bloating","giardiasis bloating","abdominophrenic dyssynergia","rifaximin bloating"],
related: ["ibs-adult","apd-adult","constipation-adult","coeliac-malabsorption","lactose-intolerance","sibo","giardiasis","gastroparesis","ovarian-cancer","ascites-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most bloating is functional, but first exclude red flags: woman with persistent bloating (especially ≥ 50) → CA-125 and pelvic ultrasound; weight loss, bleeding, anaemia, age &gt; 50 with new symptoms → investigate; then treat constipation, test for coeliac disease and giardia, and try a dietitian-led low-FODMAP diet.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Woman ≥ 50</h4><p>CA-125.</p></div>
<div><h4>Red flags</h4><p>Investigate.</p></div>
<div><h4>Common</h4><p>Constipation.</p></div>
<div><h4>Test</h4><p>Coeliac.</p></div>
<div><h4>Diet</h4><p>Low FODMAP.</p></div>
<div><h4>Endemic</h4><p>Giardia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Giardiasis and other intestinal parasites are common — stool microscopy/antigen and empirical treatment are reasonable; CA-125 and ultrasound are available at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, distressing and often functional ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Visceral hypersensitivity, gas handling, altered motility, abnormal viscerosomatic reflexes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of breath testing for SIBO.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fullness, girth increase through the day, flatulence.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IBS, constipation, coeliac, intolerance, SIBO, giardiasis, ovarian cancer, ascites.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, coeliac serology, CA-125 in women.</li><li>Stool tests, ultrasound.</li></ul>
` },

{ id: "staging", title: "Bloating tool", html: `
<p>Tick features: the tool flags red flags and suggests a plan.</p>
<div class="calc" data-calc="bloatcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; diet and motility.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ispaghula")} (constipation; may worsen bloating); ${dr("lactulose")}; ${dr("rifaximin")}; ${dr("amitriptyline")} (low dose); ${dr("metronidazole")} (giardiasis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women ≥ 50: ovarian cancer.</li><li>Diabetes: gastroparesis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 58, daily bloating 2 months", "CA-125, pelvic ultrasound"],["Bloating, diarrhoea, weight loss, anaemia", "Coeliac serology, endoscopy"],["Young woman, bloating, normal bloods", "Functional: diet, reassurance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed ovarian or GI cancer; poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after dietary trial (6 weeks).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloating", [F.s("Red flags?"), F.a, F.d("Present?"), F.b([["Yes", F.e("Investigate (CA-125, endoscopy, imaging)")], ["No", F.e("Coeliac, constipation, FODMAP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling IBS in woman ≥ 50", "Missed ovarian cancer", "CA-125"],["More fibre for bloating", "Worse symptoms", "Soluble fibre only"],["Strict FODMAP forever", "Malnutrition", "Reintroduction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bloating in woman ≥ 50?", "CA-125.")}
${qa("Intern/MO", "Serology to check?", "tTG-IgA.")}
${qa("Specialist", "Abdominophrenic dyssynergia treatment?", "Biofeedback.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lacy BE, et al. ACG clinical guideline: management of IBS (2021) (recalled, not searched). <a href="https://journals.lww.com/ajg/fulltext/2021/01000/acg_clinical_guideline__management_of_irritable.11.aspx" target="_blank" rel="noopener">AJG</a></li>
<li id="ref-2">Moshiree B, et al. AGA clinical practice update on belching, bloating and distention (2023) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/37150286/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE NG12. Suspected cancer: recognition and referral (recalled). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red flags, causes, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "bloatcalc"]], "qc")}
` }
]
});
