/* After bariatric (weight-loss) surgery — long-term care — NEW (batch N-167, 22 Dec 2026). Related: obesity-adult, post-gastrectomy, dm-adult, anaemia-adult, thiamine-adult, gallstones-adult, osteoporosis-adult, alcohol-adult, depression-adult, eating-disorders, phosphate-disorders, obesity-pregnancy. Sources (search summaries): ASMBS 2016 integrated micronutrient update (PubMed 28392254): deficiencies increasing while follow-up monitoring decreasing. BOMSS 2020 update (PMC7583474): all procedures may cause clinically significant deficiencies — long-term monitoring essential; includes pregnancy. 2025 review (PMC11902093/PMC11697792): adherence to supplements declines over time. UC Davis PCP guide 2026: lifelong supplementation after RYGB and sleeve, no gummies; menstruating women 45–60 mg elemental iron; thiamine 100 mg 2–3× daily for deficiency; separate copper from calcium/iron. B12 IM 3-monthly, calcium citrate 1200–1500 mg, vitamin D 3000 IU, pregnancy delay 12–18 months, dumping/hypoglycaemia, NSAID avoidance, marginal ulcer recalled, marked. Calculator: bariacheck. */
registerPage({
id: "bariatric-surgery-aftercare",
title: "After bariatric (weight-loss) surgery — long-term care",
subtitle: "Weight-loss surgery such as sleeve gastrectomy, gastric bypass and gastric banding treats severe obesity and type 2 diabetes, but it needs lifelong follow-up. Patients need daily multivitamins, B12, iron, calcium and vitamin D, plus regular blood tests. Watch for dumping syndrome, hypoglycaemia, ulcers, gallstones, internal hernia, alcohol misuse and depression. Plan pregnancy with extra care.",
age: "Adults", specs: ["surg","medicine","endo"],
keywords: ["bariatric surgery","weight loss surgery","gastric bypass","sleeve gastrectomy","gastric band","after bariatric surgery","bariatric supplements","dumping syndrome bariatric","post-bariatric hypoglycaemia","pregnancy after bariatric surgery","internal hernia"],
related: ["obesity-adult","post-gastrectomy","dm-adult","anaemia-adult","thiamine-adult","gallstones-adult","osteoporosis-adult","alcohol-adult","depression-adult","eating-disorders","phosphate-disorders","obesity-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">All procedures can cause clinically significant deficiencies — lifelong monitoring;${r(1,2)} adherence falls over time;${r(3)} thiamine deficiency with vomiting is an emergency.${r(4)}</p>
<div class="glance">
<div><h4>Daily</h4><p>Multivitamin + minerals.</p></div>
<div><h4>B12</h4><p>Lifelong.</p></div>
<div><h4>Iron</h4><p>Especially women.</p></div>
<div><h4>Bones</h4><p>Calcium + vit D.</p></div>
<div><h4>Vomiting</h4><p>Give thiamine.</p></div>
<div><h4>Avoid</h4><p>NSAIDs, alcohol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bariatric surgery is not routinely performed in Bhutan; patients operated abroad (India, Thailand) return for follow-up and often stop supplements ${LB.loc()}. Check B12, ferritin, Hb, calcium and vitamin D yearly and refer surgical complications to JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sleeve gastrectomy and Roux-en-Y gastric bypass (RYGB) are the commonest operations; bypass causes more malabsorption ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Restriction, malabsorption (bypass of duodenum/jejunum), hormonal changes (GLP-1) — reduce intake, iron/calcium/B12 absorption, and alter glucose handling.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact supplement doses differ between ASMBS and BOMSS.${r(1,2)}</p>
` },

{ id: "presentation", title: "Problems to recognise", html: `
<ul><li>Deficiencies: iron, B12, folate, vitamin D/calcium (osteoporosis), thiamine (Wernicke with vomiting), copper (neuropathy), protein.</li><li>Early dumping (30 min after sweet meal: palpitations, sweating, diarrhoea); late dumping/post-bariatric hypoglycaemia (1–3 h).</li><li>Surgical: marginal ulcer (smokers, NSAIDs), stricture, internal hernia (colicky pain — emergency CT), gallstones, band slip.</li><li>Psychological: depression, alcohol use disorder (faster absorption), weight regain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Abdominal pain after bypass: internal hernia, ulcer, gallstones, obstruction — low threshold for surgical referral.</p>
` },

{ id: "invest", title: "Monitoring", html: `
<ul><li>FBC, ferritin, B12, folate, calcium, vitamin D, PTH, renal and liver function, HbA1c — at 3, 6, 12 months then yearly ${LB.exp()}.${r(2)}</li><li>Bone density if risk.</li></ul>
` },

{ id: "staging", title: "Aftercare checker", html: `
<p>Enter procedure and symptoms: the tool lists supplements, tests and warnings.</p>
<div class="calc" data-calc="bariacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supplements: complete multivitamin with minerals (not gummies), B12 (IM 3-monthly or high oral), iron (45–60 mg elemental for menstruating women), calcium citrate, vitamin D ${LB.exp()}.${r(4)}</li><li>Vomiting/poor intake: IV thiamine before glucose.${r(4)}</li><li>Dumping: small frequent meals, protein, avoid simple sugars, separate liquids from solids.</li><li>Avoid NSAIDs; PPI for ulcer; stop smoking.</li><li>Diabetes medicines: reduce/stop as glucose falls (risk of hypoglycaemia).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("vitamin_b12")}; ${dr("ferrous")}; ${dr("calcium_vitd")}; ${dr("thiamine")}; ${dr("folic_acid")}; ${dr("omeprazole")} for marginal ulcer.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: delay 12–18 months after surgery; check micronutrients each trimester; avoid glucose tolerance test after bypass (dumping) — use glucose monitoring ${LB.exp()}.</li><li>Older adults: bone and nutrition risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Vomiting for 2 weeks after sleeve, confused", "IV thiamine urgently; Wernicke"],["Colicky pain after RYGB", "Internal hernia — urgent surgical CT"],["Sweaty, shaky 2 h after meals", "Post-bariatric hypoglycaemia — dietary changes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaemia, neuropathy, osteoporosis, Wernicke encephalopathy, malnutrition, internal hernia, kidney stones (oxalate), alcohol misuse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong annual bloods and review; support groups and dietitian.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient after bariatric surgery", [F.s("Supplements taken? Annual bloods?"), F.a, F.d("Red flags: vomiting, pain, confusion?"), F.b([["Yes", F.e("Thiamine; urgent surgical review")], ["No", F.e("Replace deficiencies; continue lifelong supplements")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping supplements after 1–2 years", "Late deficiency", "Lifelong"],["Glucose before thiamine in vomiting patient", "Wernicke", "Thiamine first"],["NSAIDs after bypass", "Marginal ulcer", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name three deficiencies after bypass.", "Iron, B12, vitamin D/calcium (also thiamine, folate).")}
${qa("Intern/MO", "Emergency in vomiting post-op patient?", "Thiamine deficiency (Wernicke).")}
${qa("Specialist", "Colicky pain years after RYGB?", "Internal hernia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Parrott J, et al. ASMBS integrated health nutritional guidelines 2016 update (PubMed 28392254) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28392254/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">O'Kane M, et al. BOMSS guidelines on biochemical monitoring and micronutrient replacement — 2020 update (PMC7583474) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7583474/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Micronutrient deficiencies in bariatric surgery: review 2025 (PMC11902093) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11902093/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">UC Davis Health. Bariatric surgery primary care provider guide 2026 (via search summary). <a href="https://health.ucdavis.edu/bariatric/documents/PCP-7.2026.pdf" target="_blank" rel="noopener">UC Davis</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Monitoring need, iron, thiamine", "<span class='warn'>Search summary</span>", "ASMBS/BOMSS/UC Davis"],["B12/calcium/vit D doses, pregnancy timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bariacheck"]], "qc")}
` }
]
});
