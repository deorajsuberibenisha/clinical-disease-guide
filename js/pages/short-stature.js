/* Short stature in children — NEW (batch N-139, 22 Dec 2026). Related: growth-monitoring, ftt-child, sam-child, thyroid-child, coeliac-malabsorption, sex-chromosome-disorders, achondroplasia, puberty-disorders, tall-stature, ckd-child. Sources (search summaries): Caro, Savel, Moss. Evaluation of short and tall stature in children. Am Fam Physician 2025 (PubMed 40531152): &gt; 2 SD below mean; bone age ± 2 SD delayed/advanced. Barstow C, Rerucha C. Evaluation of short and tall stature in children. Am Fam Physician 2015;92(1):43–50 (growth velocity below normal → investigate; ~5 cm/year age 5–puberty; midparental height; ~5% pathological). Nwosu BU, Lee MM. AFP 2008. WHO stunting definition (height-for-age &lt; −2 SD). Marked: Bhutan stunting data (local), test choices (expert). Calculator: shortstat. */
registerPage({
id: "short-stature",
title: "Short stature in children",
subtitle: "Height more than 2 SD below the mean (below the 3rd percentile). Most short children are familial or have constitutional delay; slow growth velocity, height far below the parents' target or abnormal proportions point to disease (hypothyroidism, coeliac, growth hormone deficiency, Turner, chronic illness, malnutrition).",
age: "Children", specs: ["paeds","endo"],
keywords: ["short stature","short child","growth failure","constitutional delay","familial short stature","growth hormone deficiency","stunting","bone age"],
related:["growth-monitoring","ftt-child","sam-child","thyroid-child","coeliac-malabsorption","sex-chromosome-disorders","puberty-disorders","tall-stature","ckd-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Short stature = height &gt; 2 SD below the mean for age.${r(1)} <b>Growth velocity</b> matters more than a single height: below-normal velocity needs investigation.${r(2)} Only about 5% of referred children have a pathological cause.${r(2)}</p>
<div class="glance">
<div><h4>&lt; −2 SD</h4><p>Definition.</p></div>
<div><h4>Velocity</h4><p>~5 cm/yr.</p></div>
<div><h4>Target</h4><p>Midparental.</p></div>
<div><h4>Bone age</h4><p>Delayed?</p></div>
<div><h4>Girls</h4><p>Karyotype (Turner).</p></div>
<div><h4>Stunting</h4><p>Nutrition.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stunting (height-for-age &lt; −2 SD on WHO charts) remains a public-health problem in Bhutan, linked to undernutrition, infections and worms; growth is monitored in MCH clinics ${LB.loc()}. Growth hormone testing and treatment are not routinely available and need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Normal variants", "Familial short stature, constitutional delay of growth and puberty"],["Nutritional/chronic illness", "Undernutrition, coeliac, IBD, CKD, heart disease, asthma on steroids, worms"],["Endocrine", "Hypothyroidism, GH deficiency, Cushing, poorly controlled diabetes"],["Genetic", "Turner, Down, Noonan, skeletal dysplasia (achondroplasia)"],["Other", "SGA without catch-up, psychosocial deprivation"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Final height is set largely by genes (midparental target); nutrition, hormones and chronic disease decide whether the child reaches it.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>WHO charts (0–5 y) and WHO 2007 references (5–19 y) are used in Bhutan ${LB.loc()}; US CDC charts are used in AAFP sources. Treatment of idiopathic short stature with GH is debated and costly ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Birth weight/gestation, feeding, chronic symptoms (diarrhoea, cough), medicines (steroids).</li><li>Parents' heights and ages at puberty.</li><li>Accurate height (stadiometer), weight, proportions (sitting height, arm span), dysmorphism, puberty stage, thyroid, BP.</li><li>Plot serial measurements; calculate velocity.${r(2)}</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Normal velocity, short parents, bone age = age", "Familial"],["Normal velocity, delayed bone age, family late puberty", "Constitutional delay"],["Falling across centiles, weight more affected", "Nutritional/chronic illness"],["Falling height, weight preserved/obese", "Endocrine (hypothyroid, GH, Cushing)"],["Girl, short, webbed neck, no puberty", "Turner"],["Short limbs", "Skeletal dysplasia"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bone age (left hand X-ray): delayed or advanced if &gt; 2 SD from age.${r(1)}</li><li>FBC, ESR/CRP, U&amp;E, LFT, TSH/T4, coeliac serology, stool ova.</li><li>Karyotype in all short girls without explanation ${LB.exp()}.</li><li>IGF-1 and GH stimulation in specialist care.</li></ul>
` },

{ id: "staging", title: "Growth tool", html: `
<p>Enter heights: the tool gives midparental target and flags velocity (AAFP; cut-offs expert).</p>
<div class="calc" data-calc="shortstat"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Normal variants: reassure, serial measurements every 6 months.</li><li>Treat nutrition, worms, chronic disease, hypothyroidism.</li><li>Refer to paediatric endocrinology: velocity low, height far below target, dysmorphism, suspected GH deficiency or Turner.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("zinc")} and nutrition support for stunting with deficiency; levothyroxine for hypothyroidism (see thyroid-child); albendazole for worms (see worms-child).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents with delayed puberty: see puberty-disorders.</li><li>Infants: see ftt-child.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Boy, 13, short, no puberty, father late bloomer, bone age 11", "Constitutional delay — reassure, review"],["Girl, 9, height −2.8 SD, short neck, no other cause", "Karyotype — Turner"],["Boy, 6, falling centiles, gaining weight, tired", "TSH — hypothyroidism"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Psychosocial effects; missed treatable disease; adult short stature.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Measure every 6 months; velocity over at least 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short child", [F.s("Accurate height, plot, midparental target"), F.a, F.d("Velocity normal and within target?"), F.b([["Yes", F.e("Familial / constitutional — monitor")], ["No", F.e("Bloods, bone age, karyotype (girls); refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single measurement", "Velocity unknown", "Serial heights"],["No karyotype in short girls", "Missed Turner", "Test"],["Ignoring parental heights", "Wrong expectations", "Midparental height"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Height &gt; 2 SD below mean for age.")}
${qa("Intern/MO", "Normal velocity age 5–puberty?", "About 5 cm/year.")}
${qa("Specialist", "Bone age delayed means?", "&gt; 2 SD behind chronological age — constitutional delay, hypothyroid, GH deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Caro, Savel, Moss. Evaluation of short and tall stature in children. Am Fam Physician 2025 (PubMed 40531152) (via search summary). <a href="https://www.aafp.org/afp/2025/0600/short-and-tall-stature-children" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">Barstow C, Rerucha C. Evaluation of short and tall stature in children. Am Fam Physician 2015;92(1):43–50 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2015/0701/p43.html" target="_blank" rel="noopener">aafp.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP 2025/2015", "<span class='warn'>Search summary</span>", "Definition, velocity"],["Bhutan stunting/GH", "<span class='warn'>Local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "shortstat"]], "qc")}
` }
]
});
