/* Macrocytosis (high MCV): approach — NEW (batch N-232, 22 Dec 2026). Related: anaemia-adult, subacute-combined-degeneration, alcohol-adult, abnormal-lfts, thyroid-adult, myelodysplastic-syndromes, haemolytic-anaemia, fbc-interpretation, peripheral-blood-film, coeliac-malabsorption. Sources (search summaries): Kaferle J, Strzoda CE. Evaluation of macrocytosis (Am Fam Physician 2009;79:203): MCV &gt; 100 fL; normal 80–100; leading causes alcoholism, B12 and folate deficiency, medications; hypothyroidism more common cause in older persons; macro-ovalocytes and hypersegmented neutrophils → megaloblastic; MMA and homocysteine when B12 100–400 pg/mL; PMC1570488, PMC5689413 reviews (very high MCV suggests megaloblastic, 100–110 more benign; alcohol effect even if B12/folate replete; MDS among non-megaloblastic causes; RBC folate preferred); UCSF hospital handbook; Cleveland Clinic (extreme macrocytosis &gt; 130 with zidovudine, stavudine, lamivudine); StatPearls. Prevalence, drug list incl. hydroxyurea/methotrexate, spurious causes, treatment regimens (BSH) recalled, marked. Calculator: mcvcalc. */
registerPage({
id: "macrocytosis-approach",
title: "Macrocytosis (high MCV): approach",
subtitle: "Macrocytosis is an MCV above 100 fL. It is found in 2–4% of adults, often without anaemia. Causes: Megaloblastic (impaired DNA synthesis): vitamin B12 deficiency (pernicious anaemia, metformin, PPIs, vegan diet, gastrectomy, ileal disease, nitrous oxide); folate deficiency (poor diet, alcohol, pregnancy, malabsorption, haemolysis, methotrexate, anticonvulsants); drugs (hydroxyurea/hydroxycarbamide, azathioprine, zidovudine and other NRTIs — often MCV over 110–130); Non-megaloblastic: alcohol (commonest, even with normal B12/folate), liver disease, hypothyroidism, reticulocytosis (haemolysis, bleeding recovery), MDS and other marrow disorders (aplastic anaemia, myeloma), pregnancy, smoking, newborns; Spurious: cold agglutinins, hyperglycaemia, marked leucocytosis; Clues: MCV over 115–120 suggests megaloblastic anaemia or a drug cause; MCV 100–110 is more often alcohol, liver disease or hypothyroidism. The film shows macro-ovalocytes and hypersegmented neutrophils in megaloblastic anaemia, round macrocytes and target cells in liver disease, and dysplasia in MDS. Work-up: FBC and film, reticulocytes, B12 and folate (serum B12 100–400 pg/mL borderline — check methylmalonic acid and homocysteine; red-cell folate is more reliable), LFTs and GGT, TSH, alcohol and drug history, haemolysis screen if reticulocytes are high, intrinsic factor antibodies if B12 is low. Bone marrow if unexplained with cytopenias (MDS). Treatment: treat the cause. For B12 deficiency, give IM hydroxocobalamin 1 mg on alternate days for 2 weeks (or until neurological improvement), then every 2–3 months; oral high-dose B12 is effective in many. Neurological involvement needs urgent treatment. Folic acid 5 mg daily for 4 months, but only after B12 deficiency is excluded or treated (risk of subacute combined degeneration).",
age: "Adults (children noted)", specs: ["medicine"],
keywords: ["macrocytosis","high MCV","macrocytic anaemia","megaloblastic anaemia","vitamin B12 deficiency","folate deficiency","alcohol macrocytosis","hypothyroidism MCV","hydroxyurea macrocytosis","methylmalonic acid","pernicious anaemia","myelodysplasia macrocytosis"],
related: ["anaemia-adult","subacute-combined-degeneration","alcohol-adult","abnormal-lfts","thyroid-adult","myelodysplastic-syndromes","haemolytic-anaemia","fbc-interpretation","peripheral-blood-film","coeliac-malabsorption"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MCV &gt; 100: commonest causes are alcohol, B12/folate deficiency, drugs, liver disease and hypothyroidism; very high MCV suggests megaloblastic or drug cause; check film, reticulocytes, B12, folate, LFTs, TSH; never give folate alone before excluding B12 deficiency.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>MCV &gt; 100.</p></div>
<div><h4>Commonest</h4><p>Alcohol.</p></div>
<div><h4>&gt; 115</h4><p>Megaloblastic/drug.</p></div>
<div><h4>Tests</h4><p>B12, folate, TSH, LFT.</p></div>
<div><h4>Borderline B12</h4><p>MMA.</p></div>
<div><h4>Folate</h4><p>After B12.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol (ara/chang) is a frequent cause of macrocytosis in Bhutan, and vegetarian/vegan monastic diets may cause B12 deficiency — check B12 in monks and nuns with macrocytosis or neuropathy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common clue to treatable conditions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired DNA synthesis (megaloblastic) or membrane lipid changes (non-megaloblastic).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Oral vs IM B12 replacement.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Anaemia, glossitis, neuropathy, cognitive change, features of alcohol/liver/thyroid disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Listed above.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, reticulocytes, B12, folate, LFTs, TSH.</li><li>MMA/homocysteine, IF antibodies, marrow if unexplained.</li></ul>
` },

{ id: "staging", title: "MCV tool", html: `
<p>Enter MCV and tick features: the tool suggests likely cause and tests.</p>
<div class="calc" data-calc="mcvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause.${r(1)}</li><li>B12/folate replacement.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_b12")}; ${dr("folic_acid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: folate need, mild physiological rise.</li><li>Older adults: hypothyroidism, MDS, B12.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MCV 104, GGT high, Hb normal", "Alcohol — counsel, recheck in 3 months"],["MCV 122, Hb 7, neuropathy", "B12 deficiency — urgent IM hydroxocobalamin"],["MCV 108, cytopenias, normal B12", "Film, marrow for MDS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neurological damage (B12), heart failure from severe anaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reticulocyte response 5–10 days; Hb in 8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("MCV &gt; 100", [F.s("Film, retics, B12, folate, LFT, TSH"), F.a, F.d("Megaloblastic features?"), F.b([["Yes", F.e("B12/folate/drug")], ["No", F.e("Alcohol, liver, thyroid, MDS")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Folate before B12 checked", "SCD of cord", "B12 first"],["Ignoring isolated macrocytosis", "Missed alcohol/MDS", "Investigate"],["Trusting borderline B12", "Missed deficiency", "MMA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Alcohol.")}
${qa("Intern/MO", "Hypersegmented neutrophils suggest?", "Megaloblastic anaemia.")}
${qa("Specialist", "Borderline B12 test?", "Methylmalonic acid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kaferle J, Strzoda CE. Evaluation of macrocytosis (AFP 2009) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2009/0201/p203.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Review: macrocytosis (PMC5689413) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5689413" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UCSF Hospital Handbook: macrocytosis (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/991" target="_blank" rel="noopener">UCSF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, causes, film, MMA, RBC folate", "<span class='warn'>Search summary</span>", "AFP/reviews"],["Drug list, spurious causes, B12 regimens", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mcvcalc"]], "qc")}
` }
]
});
