/* Vitamin B12 deficiency: diagnosis and treatment — NEW (batch N-245, 22 Dec 2026). Related: subacute-combined-degeneration, macrocytosis-approach, anaemia-adult, autoimmune-polyendocrine-syndromes, neuropathy-adult, tongue-disorders, coeliac-malabsorption, dementia-adult, gait-disorder-adult, peripheral-blood-film. Sources (search summaries): NICE NG239 Vitamin B12 deficiency in over 16s: diagnosis and management (6 March 2024): no gold-standard test; do not rule out deficiency based solely on absence of anaemia or macrocytosis; active B12 preferred first-line; active B12 &lt; 25 pmol/L or total B12 &lt; 180 ng/L confirms deficiency; MMA for indeterminate results; oral B12 at least 1 mg daily for malabsorption; evidence review compared IM hydroxocobalamin and oral cyanocobalamin. Causes, features, IM regimens (BNF), hypokalaemia, response timing recalled, marked. Calculator: b12calc. */
registerPage({
id: "vitamin-b12-deficiency",
title: "Vitamin B12 deficiency: diagnosis and treatment",
subtitle: "Vitamin B12 deficiency is common: in older adults, vegetarians and vegans, metformin users, people on PPIs, after gastric surgery, and in pernicious anaemia. Features: fatigue, glossitis, macrocytic anaemia, neuropathy (glove and stocking paraesthesia, loss of vibration and proprioception), subacute combined degeneration (sensory ataxia, positive Romberg, extensor plantars with absent ankle jerks), cognitive impairment, depression. Neurological damage can occur WITHOUT anaemia or macrocytosis: do not rule out deficiency on a normal FBC (NICE NG239, 2024). Causes: Pernicious anaemia (intrinsic factor or parietal cell antibodies; autoimmune thyroid disease, vitiligo); Diet (vegan or vegetarian: common in South Asia, including Bhutanese vegetarians); Drugs: metformin, PPIs or H2 blockers, nitrous oxide (recreational, causing rapid myelopathy); Gastrectomy or bariatric surgery; Ileal disease or resection (Crohn); Fish tapeworm, bacterial overgrowth; Pregnancy (physiological fall); Tests (NICE NG239): there is no gold-standard test. Active B12 (holotranscobalamin) is preferred first-line where available. Active B12 under 25 pmol/L or total B12 under 180 ng/L confirms deficiency. Indeterminate results: methylmalonic acid (MMA). Also check folate (treat B12 before folate), FBC and film (hypersegmented neutrophils), and IF antibodies (positive confirms pernicious anaemia; a negative result does not exclude it). Treatment: Neurological involvement: hydroxocobalamin 1 mg IM on alternate days until no further improvement (up to 3 weeks), then every 2 months for life. Urgent: neurological damage may become irreversible; No neurology: 1 mg IM three times a week for 2 weeks, then every 2–3 months (pernicious anaemia, lifelong); Oral cyanocobalamin at least 1 mg daily is effective even in malabsorption, by passive absorption (NICE); Dietary deficiency: oral 50–150 µg daily, or 1 mg, plus dietary advice; Check potassium in severe anaemia when starting (hypokalaemia); Expect a reticulocyte response in 1 week; Hb normalises in about 8 weeks;",
age: "Adults", specs: ["medicine","neuro"],
keywords: ["vitamin B12 deficiency","pernicious anaemia","active B12 holotranscobalamin","B12 below 180 ng/L","methylmalonic acid","intrinsic factor antibodies","hydroxocobalamin 1 mg IM","oral cyanocobalamin 1 mg","subacute combined degeneration","metformin B12","vegetarian B12","NICE NG239"],
related: ["subacute-combined-degeneration","macrocytosis-approach","anaemia-adult","autoimmune-polyendocrine-syndromes","neuropathy-adult","tongue-disorders","coeliac-malabsorption","dementia-adult","gait-disorder-adult","peripheral-blood-film"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">B12 deficiency can damage nerves without anaemia — test when symptoms fit (neuropathy, cognitive change, glossitis, fatigue) or risk is high (vegetarian, metformin, PPI, gastric surgery); total B12 &lt; 180 ng/L or active B12 &lt; 25 pmol/L confirms; neurology → urgent IM hydroxocobalamin alternate days; otherwise IM loading or oral ≥ 1 mg daily.${r(1,2,3)}</p>
<div class="glance">
<div><h4>No anaemia</h4><p>Still possible.</p></div>
<div><h4>&lt; 180 ng/L</h4><p>Deficient.</p></div>
<div><h4>Indeterminate</h4><p>MMA.</p></div>
<div><h4>Neuro</h4><p>Urgent IM.</p></div>
<div><h4>Oral</h4><p>≥ 1 mg daily.</p></div>
<div><h4>Folate</h4><p>B12 first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Vegetarian diets and metformin use are common in Bhutan; total B12 is available at JDWNRH and regional laboratories — hydroxocobalamin injections can be given at BHUs once the regimen is set ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Easily treated; neurological harm if missed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired methylmalonyl-CoA and methionine synthesis affects DNA and myelin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Oral vs IM replacement in pernicious anaemia.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, glossitis, paraesthesia, ataxia, cognitive change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Folate deficiency, alcohol, hypothyroidism, myelodysplasia, other neuropathies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Total/active B12, folate, FBC, film.</li><li>MMA, IF antibodies.</li></ul>
` },

{ id: "staging", title: "B12 tool", html: `
<p>Enter results: the tool interprets status and treatment.</p>
<div class="calc" data-calc="b12calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IM or oral replacement by cause and neurology.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_b12")}; ${dr("folic_acid")} (after B12 started).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: lower levels physiologically — interpret carefully.</li><li>Older adults: atrophic gastritis common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Paraesthesia, normal Hb, B12 150", "IM hydroxocobalamin alternate days"],["On metformin, B12 200, no symptoms", "Repeat/active B12; consider oral"],["Recreational nitrous oxide, ataxia", "Urgent IM B12, stop N₂O"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Irreversible myelopathy, dementia, heart failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC at 8 weeks; neurological review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected B12 deficiency", [F.s("Total/active B12"), F.a, F.d("Neurological features?"), F.b([["Yes", F.e("Urgent IM alternate days")], ["No", F.e("IM loading or oral ≥ 1 mg")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excluding because Hb normal", "Neuro damage", "Test on symptoms"],["Folate before B12", "Precipitates SCD", "B12 first"],["Stopping lifelong therapy", "Relapse", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "B12 deficiency without anaemia?", "Yes — neurology possible.")}
${qa("Intern/MO", "Confirmed deficiency level?", "Total B12 &lt; 180 ng/L.")}
${qa("Specialist", "Neuro regimen?", "1 mg IM alternate days until no further improvement.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG239. Vitamin B12 deficiency in over 16s (via search summary). <a href="https://www.nice.org.uk/guidance/ng239" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG239. Rationale and impact (via search summary). <a href="https://www.nice.org.uk/guidance/NG239/chapter/rationale-and-impact" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG239. Recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/NG239/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, no-anaemia caution, oral dose", "<span class='warn'>Search summary</span>", "NICE NG239"],["IM regimens, causes, response", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "b12calc"]], "qc")}
` }
]
});
