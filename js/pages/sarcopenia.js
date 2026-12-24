/* Sarcopenia — age-related loss of muscle strength and mass. NEW page (batch N-137, 22 Dec 2026, scheduled run).
   Sources read directly: EWGSOP2 2019 full text (Cruz-Jentoft, Age Ageing; PMC6322506 — definition, F-A-C-S pathway, SARC-F, cut-offs table,
   acute/chronic and primary/secondary categories); AWGS 2019 abstract (Chen, JAMDA 2020 — calf circumference, SARC-F ≥ 4, SARC-CalF ≥ 11,
   "possible sarcopenia" for primary care; Asian cut-offs grip < 28/< 18 kg, gait < 1.0 m/s, 5 chair stands ≥ 12 s, SPPB ≤ 9 as carried in
   calcs-n137 from the 16 Dec claim); ICFSR 2018 guideline abstract (Dent — resistance exercise strong; protein conditional; no recommendation
   vitamin D/anabolic hormones); SARC-F abstract (Malmstrom 2016); Merck Prevention of Frailty (Lenartowicz, Jul 2025, updated Apr 2026 —
   protein 1.0–1.2 g/kg/day with exercise); Bhutan NEML 2025 (calcium + vitamin D3 tablets; no protein supplements). Bhutan STG 2024: no
   sarcopenia or frailty section. Marked LB.exp: exercise dose details, SARC-F item wording beyond abstract, Bhutan prevalence. */
registerPage({
id: "sarcopenia",
title: "Sarcopenia",
subtitle: "Weak, shrinking muscles in older age cause falls, fractures, disability and early death. Suspect it in any older person who is slow, weak or falling; measure chair rises, grip or calf size; treat with progressive resistance exercise and enough protein — there is no pill",
age: "Older adults", specs: ["medicine", "rehab"],
keywords: ["sarcopenia", "muscle wasting", "muscle weakness elderly", "loss of muscle mass", "frailty", "SARC-F", "grip strength", "handgrip", "chair stand test", "gait speed", "calf circumference", "EWGSOP2", "AWGS 2019", "resistance exercise", "protein older adults", "falls elderly"],
related: ["older-people-health","osteoporosis-adult","dementia-adult","depression-adult","ckd-adult","cirrhosis-adult","malnutrition-older"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sarcopenia is a <b>muscle disease (muscle failure)</b>: low muscle strength is the key sign, low muscle quantity or quality confirms it, and poor physical performance marks it as severe (EWGSOP2).${r(1)} It raises the risk of falls, fractures, loss of daily activities, hospital admission and death.${r(1)}</p>
<div class="glance">
<div><h4>Find</h4><p>SARC-F ≥ 4, calf &lt; 34 cm (men) / &lt; 33 cm (women), or clinical suspicion (AWGS 2019).${r(2)}</p></div>
<div><h4>Assess strength</h4><p>Grip or 5 chair rises without arms.${r(1)}</p></div>
<div><h4>Confirm</h4><p>Muscle mass by DXA or bioimpedance where available.${r(1)}</p></div>
<div><h4>Severity</h4><p>Slow gait (≤ 0.8 m/s EWGSOP2; &lt; 1.0 m/s AWGS).${r(1)}${r(2)}</p></div>
<div><h4>Treat</h4><p><b>Progressive resistance exercise</b> (strong recommendation).${r(3)}</p></div>
<div><h4>Feed</h4><p>Protein-rich diet; 1.0–1.2 g/kg/day in healthy older adults.${r(3)}${r(5)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no sarcopenia or frailty section and no geriatric guideline. Hand dynamometers and DXA are rarely available outside JDWNRH, so <b>AWGS "possible sarcopenia"</b> — weak chair rises, slow walk or weak grip, found in primary care — is the practical diagnosis at BHU and district level ${LB.loc()}. NEML 2025 lists calcium + vitamin D3 tablets but no oral protein supplements; locally available protein (eggs, dal, milk, datshi, meat where acceptable) is the treatment ${r(6)} ${LB.loc()}. Many elders live in steep villages — weakness quickly means falls and isolation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definitions and categories", html: `
${tbl(["Term", "Meaning", "Source"], [
["Probable sarcopenia", "Low muscle strength alone — enough to start treatment in practice", "EWGSOP2"],
["Possible sarcopenia", "Low strength or low physical performance, without mass measurement — for primary care", "AWGS 2019"],
["Sarcopenia (confirmed)", "Low strength + low muscle quantity/quality", "EWGSOP2"],
["Severe sarcopenia", "All three: low strength, low mass, poor performance", "EWGSOP2"],
["Primary", "Due to ageing alone", "EWGSOP2"],
["Secondary", "Due to disease (cancer, organ failure, inflammation), inactivity or poor nutrition", "EWGSOP2"],
["Acute / chronic", "&lt; 6 months (usually after illness or injury) / ≥ 6 months", "EWGSOP2"]])}
<p>Frailty overlaps strongly: weak grip and slow gait are part of both, and sarcopenia is one feature of frailty (EWGSOP2; Merck).${r(1)}${r(5)} Common frailty features also include weight loss, falls, immobility and incontinence.${r(5)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Why muscle fails with age", [F.s("Lifelong factors: low birth weight, low peak muscle in youth (EWGSOP2)"), F.a, F.s("Ageing: fewer motor units, fewer and smaller fast fibres, fat infiltration " + LB.exp()), F.a, F.s("Accelerators: bed rest, illness, inflammation, low protein, low activity, chronic disease"), F.a, F.e("Low strength → slow gait → falls, fractures, disability, dependency, death")])}
<p>Strength falls faster than mass, which is why EWGSOP2 puts <b>strength first</b>.${r(1)} After an acute illness or hospital stay, an older person can lose muscle within days — "acute sarcopenia".${r(1)} ${LB.exp("fibre-level detail")}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "EWGSOP2 (Europe)", "AWGS 2019 (Asia)", "This guide"], [
["Grip cut-off", "&lt; 27 kg men, &lt; 16 kg women", "&lt; 28 kg men, &lt; 18 kg women", "AWGS for Bhutanese patients"],
["Chair stands (5 rises)", "&gt; 15 s", "≥ 12 s", "≥ 12 s (AWGS); &gt; 15 s is clearly low"],
["Gait speed", "≤ 0.8 m/s = severe", "&lt; 1.0 m/s = low performance", "AWGS"],
["Screening", "SARC-F or clinical suspicion", "Calf circumference, SARC-F ≥ 4 or SARC-CalF ≥ 11", "Calf circumference + SARC-F (cheap, no equipment)"],
["Muscle mass (DXA)", "ASM/height² &lt; 7.0 / &lt; 5.5 kg/m²", "Separate Asian DXA/BIA cut-offs", "Specialist centres only"],
["Diagnosis without mass", "Probable sarcopenia — treat", "Possible sarcopenia — lifestyle intervention", "Treat when strength is low"]])}
<p>EWGSOP2 cut-offs come from European reference populations at −2 to −2.5 SD;${r(1)} AWGS cut-offs fit smaller Asian body sizes better.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Slowness, difficulty rising from a chair or the floor, climbing stairs or carrying loads; needing arms to stand.</li>
<li>Falls, near-falls, fear of falling, reduced walking outside.</li>
<li>Thin calves and arms, loose skin folds; but obese people can be sarcopenic too (sarcopenic obesity) ${LB.exp()}.</li>
<li>Weight loss, poor appetite, recent illness or hospital stay.</li>
<li>Fatigue, low activity, social withdrawal.</li>
</ul>
<h3>The typical patient</h3>
<p>Aum Pem, 78, from a village above Punakha, has stopped going to the lhakhang because the path is steep. She fell twice this year. She needs both hands on her knees to stand up; five chair rises take 19 s; calf circumference is 29 cm; SARC-F score 6. She lost weight after pneumonia in winter and eats mainly rice with little dal. <b>Possible (probable) sarcopenia</b> — she starts a home chair-rise and step programme with her granddaughter, adds an egg and a glass of milk daily, her vision and medicines are reviewed, and her daughter fits a rail by the toilet.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue", "Action"], [
["Hypothyroidism / hyperthyroidism", "Cold intolerance, weight change, tremor", "TSH"],
["Vitamin D deficiency / osteomalacia", "Bone pain, proximal weakness, low phosphate", "Calcium, phosphate, ALP, vitamin D " + LB.exp()],
["Inflammatory myopathy / polymyalgia", "Pain, raised CK or ESR", "CK, ESR/CRP"],
["Statin or steroid myopathy", "Drug history", "Review drugs"],
["Parkinson disease, stroke, neuropathy", "Tremor, rigidity, focal signs, sensory loss", "Neurological examination"],
["Cancer, TB, HIV, uncontrolled diabetes", "Weight loss, fever, night sweats", "Targeted tests"],
["Depression, dementia", "Low mood, withdrawal, forgetting meals", "PHQ-2, cognitive screen"],
["Heart failure, COPD, CKD, cirrhosis", "Breathlessness, oedema", "Treat the organ disease (secondary sarcopenia)"]])}
` },

{ id: "invest", title: "Assessment (F-A-C-S)", html: `
${tbl(["Step", "Test", "How", "Low result"], [
["Find", "SARC-F (5 items, 0–2 each)", "Strength, Assistance walking, Rise from chair, Climb stairs, Falls", "≥ 4 (AWGS; EWGSOP2) — high specificity, low sensitivity"],
["Find", "Calf circumference", "Widest part, sitting, tape not compressing", "&lt; 34 cm men, &lt; 33 cm women (AWGS)"],
["Assess", "Grip strength", "Dynamometer, best of 2–3 tries", "&lt; 28 / &lt; 18 kg (AWGS); &lt; 27 / &lt; 16 kg (EWGSOP2)"],
["Assess", "5-times chair stand", "Arms crossed, as fast as possible", "≥ 12 s (AWGS); &gt; 15 s (EWGSOP2)"],
["Confirm", "Muscle mass", "DXA (ASM), bioimpedance; CT at L3 in cancer patients", "ASM &lt; 20 kg / &lt; 15 kg; ASM/ht² &lt; 7.0 / &lt; 5.5 (EWGSOP2)"],
["Severity", "Gait speed over 4–6 m", "Usual pace, stopwatch", "≤ 0.8 m/s (EWGSOP2); &lt; 1.0 m/s (AWGS)"],
["Severity", "SPPB / TUG", "Balance + gait + chair stand / Timed Up and Go", "SPPB ≤ 8 (EWGSOP2), ≤ 9 (AWGS); TUG ≥ 20 s"]])}
<p>Bloods look for secondary causes, not for sarcopenia itself: FBC, glucose/HbA1c, creatinine, liver tests, TSH, calcium, albumin (with CRP) ${LB.exp()}.${r(1)}${r(2)}</p>
` },

{ id: "staging", title: "Sarcopenia check tool", html: `
<p>Enter sex, grip, gait speed, chair-stand time and calf circumference: the tool applies AWGS 2019 and EWGSOP2 cut-offs and suggests the next steps.</p>
<div class="calc" data-calc="sarcochk"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Exercise — the main treatment</h3>
<ul>
<li><b>Resistance-based physical activity is strongly recommended</b> (ICFSR).${r(3)} It is the only intervention with consistent benefit on strength and function.</li>
<li>Practical home programme ${LB.exp("dose")}: chair rises, wall push-ups, step-ups on a low step, heel raises, lifting filled water bottles — 2–3 sessions a week, 8–12 repetitions, increase load as it gets easier; add balance (standing on one leg near a wall) and walking.</li>
<li>Aerobic activity (walking) improves life expectancy and reduces functional decline (Merck).${r(5)}</li>
</ul>
<h3>2. Nutrition</h3>
<ul>
<li>Protein supplementation or a protein-rich diet — conditional recommendation (ICFSR).${r(3)}</li>
<li>Target 1.0–1.2 g/kg/day protein in healthy older adults without CKD (Merck, PROT-AGE).${r(5)} Protein works best <b>with</b> exercise (Merck).${r(5)}</li>
<li>Spread protein over meals: egg, milk/curd, cheese, dal, beans, fish/meat if eaten ${LB.loc()}.</li>
<li>Screen for malnutrition and treat it (see malnutrition-older).</li>
</ul>
<h3>3. Treat the cause and reduce harm</h3>
<ul>
<li>Treat secondary causes; review drugs (sedatives, anticholinergics, unnecessary antihypertensives that cause falls) ${LB.exp()}.</li>
<li>Falls prevention: vision, footwear, home hazards, rails ${LB.exp()} (see older-people-health).</li>
<li>Bone health: assess fracture risk (see osteoporosis-adult).</li>
<li>Avoid bed rest in hospital; mobilise early ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Role", "Source"], [
["No drug is approved for sarcopenia", "Exercise and nutrition only", "ICFSR; AWGS"],
[dr("cholecalciferol") + " / calcium + vitamin D3 (NEML)", "No recommendation for sarcopenia itself; give when deficient or for osteoporosis", "ICFSR; NEML " + r(6)],
["Testosterone / anabolic steroids", "No recommendation (ICFSR); cachexia of renal failure only (Merck)", "ICFSR; Merck"],
["Megestrol", "Appetite in cancer/HIV cachexia only — clot and adrenal risk " + LB.exp(), "Merck (PEU)"],
["Oral nutritional supplements", "When intake is inadequate; not on NEML", "ESPEN; NEML " + r(6)]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["CKD", "Protein target set with the renal team — do not raise protein blindly " + LB.exp()],
["Cirrhosis", "Sarcopenia predicts death; avoid protein restriction (see cirrhosis-adult) " + LB.exp()],
["Cancer", "CT muscle at L3 measures mass; sarcopenia raises chemotherapy toxicity (EWGSOP2)"],
["Obesity", "Sarcopenic obesity — weight loss only with exercise and protein " + LB.exp()],
["After hip fracture / stroke", "Early rehabilitation; acute sarcopenia is common " + LB.exp()],
["Diabetes", "Higher risk; resistance exercise also improves glucose " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["No dynamometer", "Chair-stand test + gait speed + calf circumference (AWGS possible sarcopenia)"],
["Family says 'she is just old'", "Explain muscle can be rebuilt at any age with exercise and food"],
["Knee pain stops exercise", "Seated exercises, analgesia, physiotherapy " + LB.exp()],
["Bedbound after illness", "Bed exercises, sit out daily, protein; physiotherapy " + LB.exp()],
["Poor family can't afford protein", "Eggs, dal, milk powder; community/senior citizen support " + LB.loc()]])}
` },

{ id: "complications", title: "Consequences", html: `${tbl(["Outcome", "Note"], [
["Falls and fractures", "EWGSOP2"],
["Loss of daily activities, dependency", "EWGSOP2"],
["Hospital admission, care needs", "EWGSOP2"],
["Cardiac and respiratory disease, cognitive impairment", "EWGSOP2"],
["Death", "EWGSOP2; gait speed predicts mortality"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat chair-stand time, gait speed and weight every 3–6 months to show progress ${LB.exp()}. Reassess after any illness or hospital stay — this is when acute sarcopenia starts.${r(1)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Demonstration videos for grip, chair stand and gait tests are listed in EWGSOP2 Table 1.${r(1)}</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older person: weak, slow or falling", [F.s("Find: SARC-F ≥ 4 or calf &lt; 34/33 cm or suspicion"), F.a, F.s("Assess strength: chair stands / grip"), F.a, F.d("Low strength?"), F.a, F.b([["No", F.e("Reassure; stay active; recheck yearly")], ["Yes", F.e("Probable sarcopenia → exercise + protein + find causes; confirm mass and gait if available")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling weakness 'normal ageing'", "Missed treatable condition", "Measure chair stands"],
["Looking only at weight", "Sarcopenic obesity missed", "Test strength"],
["Vitamins instead of exercise", "No effect on strength", "Resistance exercise (ICFSR)"],
["Bed rest in hospital", "Acute sarcopenia", "Mobilise daily"],
["High protein in advanced CKD", "Uraemia", "Renal team target"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the key characteristic of sarcopenia in EWGSOP2?", "Low muscle strength; low mass confirms, poor performance indicates severity.")}
${qa("Student", "Name the five SARC-F domains.", "Strength, Assistance in walking, Rise from a chair, Climb stairs, Falls.")}
${qa("Intern/MO", "AWGS 2019 grip cut-offs?", "&lt; 28 kg men, &lt; 18 kg women.")}
${qa("Intern/MO", "Five chair rises take 14 s in a 72-year-old man — interpret.", "Low strength by AWGS (≥ 12 s); probable/possible sarcopenia — start exercise and protein, look for causes.")}
${qa("Specialist", "Which treatment has a strong ICFSR recommendation?", "Resistance-based physical activity; protein conditional; no recommendation for vitamin D or anabolic hormones.")}
${qa("Specialist", "Define acute sarcopenia.", "Sarcopenia lasting &lt; 6 months, usually after acute illness or injury (EWGSOP2).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cruz-Jentoft AJ, Bahat G, Bauer J, et al. Sarcopenia: revised European consensus on definition and diagnosis (EWGSOP2). Age Ageing 2019;48:16–31. doi:<a href="https://doi.org/10.1093/ageing/afy169" target="_blank" rel="noopener">10.1093/ageing/afy169</a> (PMC6322506, open access)</li>
<li id="ref-2">Chen LK, Woo J, Assantachai P, et al. Asian Working Group for Sarcopenia: 2019 consensus update on sarcopenia diagnosis and treatment. J Am Med Dir Assoc 2020;21:300–307. doi:<a href="https://doi.org/10.1016/j.jamda.2019.12.012" target="_blank" rel="noopener">10.1016/j.jamda.2019.12.012</a></li>
<li id="ref-3">Dent E, Morley JE, Cruz-Jentoft AJ, et al. International Clinical Practice Guidelines for Sarcopenia (ICFSR): screening, diagnosis and management. J Nutr Health Aging 2018;22:1148–1161. doi:<a href="https://doi.org/10.1007/s12603-018-1139-9" target="_blank" rel="noopener">10.1007/s12603-018-1139-9</a></li>
<li id="ref-4">Malmstrom TK, Miller DK, Simonsick EM, et al. SARC-F: a symptom score to predict persons with sarcopenia at risk for poor functional outcomes. J Cachexia Sarcopenia Muscle 2016;7:28–36. doi:<a href="https://doi.org/10.1002/jcsm.12048" target="_blank" rel="noopener">10.1002/jcsm.12048</a></li>
<li id="ref-5">Merck Manual Professional Version. Prevention of frailty (Lenartowicz, Jul 2025; updated Apr 2026). <a href="https://www.merckmanuals.com/professional/geriatrics/prevention-of-disease-and-disability-in-older-adults/prevention-of-frailty" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["EWGSOP2 full text", "<span class='pass'>Read directly</span>", "Cut-offs table, categories, SARC-F"],
["AWGS 2019", "<span class='pass'>Abstract read</span>", "Calf, SARC-F, possible sarcopenia; Asian numeric cut-offs from earlier claim notes"],
["ICFSR 2018", "<span class='pass'>Abstract read</span>", "Exercise strong; protein conditional"],
["Merck frailty prevention", "<span class='pass'>Read directly</span>", "Protein 1.0–1.2 g/kg"],
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No STG section; NEML calcium + D3"],
["Exercise dose", "<span class='warn'>Not read</span>", "Marked expert"],
["DOIs", "<span class='pass'>Verified</span>", "Europe PMC records"],
["Calculator", "<span class='pass'>Tested</span>", "sarcochk"]], "qc")}` }
]
});
