/* Scurvy (vitamin C deficiency) and pellagra (niacin deficiency) — children and adults.
   NEW page (batch N-44, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Vitamin C Deficiency (Johnson, Jun 2026: usually inadequate diet; needs
   raised by fever, inflammatory/diarrhoeal disease, achlorhydria, smoking, hyperthyroidism, iron deficiency, cold/heat stress, surgery,
   burns, protein deficiency; heat (cooking, formula sterilisation) destroys vitamin C; defective collagen → weak capillaries, haemorrhage,
   poor bone and dentine; children — poor bone growth, enlarged costochondral junctions, subperiosteal haemorrhage; adults after weeks–months:
   lassitude, weakness, irritability, weight loss, myalgia, arthralgia; after months: follicular hyperkeratosis, coiled hair, perifollicular
   haemorrhages, swollen purple spongy bleeding gums, loose teeth, poor wound healing, ecchymoses of legs, conjunctival haemorrhage, femoral
   neuropathy mimicking DVT, leg oedema, painful haemarthrosis; infants — irritability, pain on movement, anorexia, slow growth, bleeding,
   anaemia; diagnosis clinical; FBC often anaemia; bleeding and coagulation tests normal; X-ray in children — ground-glass bone, thin cortex,
   white line of Fraenkel, lucent zone/triangular defect, compressed epiphysis, calcifying subperiosteal haemorrhage; ascorbic acid < 0.6
   mg/dL (< 34 µmol/L) marginal, < 0.2 mg/dL (< 11 µmol/L) deficient; perifollicular hyperkeratosis with haemorrhage almost pathognomonic;
   treatment adults 500–1000 mg orally daily for 1–2 weeks then nutritious diet (1–2× RDA); improves in days, signs gone in 1–2 weeks;
   prevention 75 mg/day women, 90 mg/day men, +35 mg smokers, age-dependent in children; dialysis patients daily multivitamin; five servings
   of fruit/vegetables give > 200 mg).
   Merck — Niacin Deficiency (Johnson, Jun 2026, updated Nov 2026: primary — diets low in niacin and tryptophan, maize staples (bound niacin
   unless alkali-treated); millet with high leucine in India; secondary — diarrhoea, cirrhosis, alcohol use disorder, carcinoid syndrome,
   Hartnup disease; often with protein and other B-vitamin deficiency; symmetrical photosensitive rash at sun-exposed/pressure sites —
   pellagrous glove, boot, Casal necklace, butterfly face; glossitis, stomatitis, mouth pain, salivation, ulcers; burning pharynx/oesophagus,
   abdominal discomfort, constipation, later vomiting and (often bloody) diarrhoea; psychosis, encephalopathy, dementia — memory loss,
   disorientation, confabulation, depression, mania, delirium, paranoia; diagnosis clinical; CNS picture hard to separate from thiamine
   deficiency; response to treatment confirms; urinary N1-methylnicotinamide < 0.8 mg/day; treatment nicotinamide 250–500 mg orally daily
   (no flushing, unlike nicotinic acid) plus balanced diet and other B vitamins, especially riboflavin and pyridoxine).
   Bhutan STG 2024: no scurvy or pellagra section (grep 5 Dec 2026). NEML 2025: Vitamin C 250 mg tablet; Vitamin B complex (contains
   nicotinamide 16 mg); no high-dose nicotinamide tablet. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "scurvy-pellagra",
title: "Scurvy and Pellagra (Vitamin C and Niacin Deficiency)",
subtitle: "Bleeding gums, bruised legs and corkscrew hairs; or a dark scaly rash on sun-exposed skin with diarrhoea and confusion — cheap vitamins cure them, if someone thinks of them",
age: "Child + adult", specs: ["medicine", "paeds", "derm", "ph", "gi"],
keywords: ["scurvy", "vitamin C deficiency", "ascorbic acid deficiency", "bleeding gums", "perifollicular haemorrhage", "corkscrew hair", "coiled hair", "Fraenkel line", "infant scurvy", "pellagra", "niacin deficiency", "nicotinamide", "3 Ds", "dermatitis diarrhoea dementia", "Casal necklace", "pellagrous glove", "Hartnup disease", "maize diet", "alcohol malnutrition", "photosensitive rash", "glossitis", "B vitamin deficiency"],
related: ["sam-child", "nutrition-adult", "alcohol-adult", "thiamine-adult", "coeliac-malabsorption", "anaemia-adult", "anaemia-child", "rickets-child", "vitamin-a-eye", "cirrhosis-adult", "dementia-adult", "rash-approach"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Scurvy</h4><p>Swollen purple bleeding gums, perifollicular haemorrhages, coiled hairs, leg bruising, poor healing, joint bleeds; infants irritable and in pain when moved ${r(1)}.</p></div>
<div><h4>Pellagra</h4><p>Symmetrical dark scaly rash on sun-exposed skin (glove, boot, Casal necklace), sore red tongue, diarrhoea, confusion or psychosis ${r(2)}.</p></div>
<div><h4>Who</h4><p>Poor diet (no fruit/vegetables; maize or millet staple), alcohol, chronic diarrhoea, malabsorption, cirrhosis, carcinoid, food faddism ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Scurvy (adult): vitamin C 500–1000 mg daily for 1–2 weeks. Pellagra: nicotinamide 250–500 mg daily plus other B vitamins. Fix the diet ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on scurvy or pellagra ${r(3)}. NEML 2025 lists <b>Vitamin C 250 mg tablets</b> (500 mg = 2 tablets, 1000 mg = 4 tablets) and Vitamin B complex, which contains only 16 mg nicotinamide per dose — far below the 250–500 mg treatment dose ${r(4)} ${LB.loc()}. Think of both deficiencies in alcohol use disorder, elderly people living alone, people with chronic diarrhoea and in monastic or institutional settings with restricted diets ${LB.exp("BHUTAN AT-RISK GROUPS")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["", "Scurvy", "Pellagra"], [
["Vitamin", "C (ascorbic acid)", "B3 (niacin; made partly from tryptophan)"],
["Main causes", "Diet without fresh fruit/vegetables; increased needs (fever, diarrhoea, smoking, hyperthyroidism, burns, surgery); cooking destroys it " + r(1), "Maize or high-leucine millet staple; alcohol, diarrhoea, cirrhosis; carcinoid syndrome; Hartnup disease " + r(2)],
["Hallmark", "Perifollicular haemorrhage + gum disease " + r(1), "Photosensitive dermatitis + diarrhoea + dementia " + r(2)],
["Treatment", "Ascorbic acid " + r(1), "Nicotinamide " + r(2)]
])}
<p>Both are uncommon where food is secure, but they appear with general undernutrition and often occur together with protein and other B-vitamin deficiencies ${r(1)} ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p><b>Vitamin C</b> is needed for collagen formation. Without it, capillaries are fragile (haemorrhage), osteoid and dentine form poorly, and wounds do not heal. In growing children, fibrous tissue forms between shaft and growth plate, costochondral junctions swell and subperiosteal bleeds occur ${r(1)}.</p>
<p><b>Niacin</b> forms NAD and NADP, coenzymes for cellular redox reactions. Maize holds niacin in a bound form that is not absorbed unless treated with alkali and is low in tryptophan; excess leucine in some millets may block tryptophan conversion. Carcinoid tumours divert tryptophan to serotonin; Hartnup disease blocks tryptophan absorption ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Laboratory confirmation", "Both diagnosed clinically; blood ascorbate and urine N1-methylnicotinamide rarely available " + r(1) + " " + r(2)],
["Vitamin C for colds", "Not supported by rigorous studies " + r(1)],
["Nicotinamide vs nicotinic acid", "Nicotinamide preferred — no flushing or itching " + r(2)],
["Child treatment doses", "Merck gives adult regimens only " + LB.exp("PAEDIATRIC VITAMIN C / NICOTINAMIDE DOSES")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Scurvy</h4>
<ul>
<li><b>Early</b> (weeks–months): tiredness, weakness, irritability, weight loss, vague muscle and joint aches ${r(1)}.</li>
<li><b>Skin and hair:</b> follicular hyperkeratosis, coiled hairs, perifollicular haemorrhages, leg ecchymoses ${r(1)}.</li>
<li><b>Gums:</b> swollen, purple, spongy, friable, bleeding; loose teeth ${r(1)}.</li>
<li>Poor wound healing; conjunctival haemorrhage; painful haemarthrosis; leg oedema; femoral neuropathy from sheath haemorrhage (can mimic DVT) ${r(1)}.</li>
<li><b>Infants and children:</b> irritability, pain on movement, poor feeding, slow growth, bleeding, anaemia ${r(1)}.</li>
</ul>
<h4>Pellagra</h4>
<ul>
<li><b>Skin:</b> symmetrical lesions on sun-exposed or pressure areas — pellagrous glove (hands), boot (feet/legs), Casal necklace, butterfly face rash ${r(2)}.</li>
<li><b>Mouth:</b> glossitis, stomatitis, red painful tongue, salivation, ulcers ${r(2)}.</li>
<li><b>Gut:</b> burning throat and oesophagus, abdominal discomfort, constipation early; later nausea, vomiting, diarrhoea (often bloody) ${r(2)}.</li>
<li><b>Mind:</b> memory loss, disorientation, confusion, confabulation; depression, mania, delirium or paranoia; encephalopathy; dementia ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Bleeding disorders", "Abnormal platelet or clotting tests — normal in scurvy " + r(1)],
["Gingivitis", "Dental plaque; no skin signs " + r(1)],
["Arthritis", "No perifollicular bleeding " + r(1)],
["Protein-energy undernutrition", "Often coexists " + r(1) + " " + P("sam-child", "SAM")],
["Child abuse / osteomyelitis in a limping infant", "X-ray metaphyseal signs of scurvy; diet history " + LB.exp("INFANT SCURVY DIFFERENTIAL")],
["Thiamine deficiency (Wernicke)", "CNS picture hard to separate from pellagra — give both " + r(2) + " " + P("thiamine-adult", "Thiamine")],
["Photodermatitis, drug rash, lupus", "No glossitis, diarrhoea or dietary risk " + LB.exp("PELLAGRA RASH DIFFERENTIAL") + " " + P("rash-approach", "Rash")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis of both is <b>clinical</b>; response to treatment confirms ${r(1)} ${r(2)}.</li>
<li>FBC (anaemia common in scurvy); platelet count and clotting are normal in scurvy ${r(1)}.</li>
<li>Children with suspected scurvy: X-ray knees — ground-glass bone, thin cortex, <b>white line of Fraenkel</b>, lucent band or triangular metaphyseal defect, calcifying subperiosteal bleeds ${r(1)}.</li>
<li>Blood ascorbic acid (if available): &lt; 0.2 mg/dL (&lt; 11 µmol/L) deficient; &lt; 0.6 mg/dL (&lt; 34 µmol/L) marginal ${r(1)}.</li>
<li>Urine N1-methylnicotinamide &lt; 0.8 mg/day suggests niacin deficiency ${r(2)}.</li>
<li>Look for the cause: alcohol, malabsorption, diarrhoea, liver disease; consider carcinoid if pellagra without dietary cause ${r(2)} ${P("coeliac-malabsorption", "Malabsorption")}.</li>
</ul>
` },

{ id: "staging", title: "Vitamin C and niacin deficiency helper", html: `<div class="calc" data-calc="vitcb3"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Scurvy</h4>
<ul>
<li>Adults: <b>ascorbic acid 500–1000 mg orally once daily for 1–2 weeks</b> until signs disappear, then a nutritious diet giving 1–2 times the daily requirement ${r(1)}.</li>
<li>Function returns within days; signs clear over 1–2 weeks; chronic gum disease and large bruises take longer ${r(1)}.</li>
<li>Children: dose by age/weight ${LB.exp("PAEDIATRIC VITAMIN C TREATMENT DOSE")}.</li>
<li>Dental review for gum disease and loose teeth ${LB.exp("DENTAL REFERRAL")}.</li>
</ul>
<h4>Pellagra</h4>
<ul>
<li><b>Nicotinamide 250–500 mg orally daily</b> ${r(2)}.</li>
<li>Balanced diet plus other B vitamins, especially riboflavin and pyridoxine — multiple deficiencies are usual ${r(2)}.</li>
<li>Confusion in a drinker: give thiamine too ${P("thiamine-adult", "Thiamine")} ${LB.exp("THIAMINE WITH PELLAGRA")}.</li>
<li>Sun protection of the rash while it heals ${LB.exp("PELLAGRA SKIN CARE")}.</li>
</ul>
<h4>Both</h4>
<ul>
<li>Treat the cause: alcohol, malabsorption, diarrhoea, food insecurity ${r(1)} ${r(2)} ${P("alcohol-adult", "Alcohol")}.</li>
<li>Dietary advice: five servings of fruit and vegetables a day provide &gt; 200 mg vitamin C; niacin from meat, fish, poultry, legumes, whole grains; dairy supplies tryptophan ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Ascorbic acid (Vitamin C 250 mg tablet)", "Scurvy 500–1000 mg daily × 1–2 weeks (adult) " + r(1) + " " + r(4)],
["Nicotinamide", "Pellagra 250–500 mg daily " + r(2)],
["Vitamin B complex", "Accompanying B deficiencies; not enough nicotinamide alone " + r(4)],
[dr("thiamine"), "Coexisting thiamine deficiency " + P("thiamine-adult", "Thiamine")],
[dr("ferrous"), "If iron deficiency coexists " + LB.exp("IRON WITH SCURVY")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants:</b> boiled or heat-sterilised feeds lose vitamin C; irritability, pain on movement, poor feeding — X-ray knees ${r(1)}.</li>
<li><b>Children with restricted diets</b> (feeding disorders, autism) ${LB.exp("SELECTIVE EATING SCURVY")} ${P("adhd-autism-child", "Autism")}.</li>
<li><b>Smokers:</b> need an extra 35 mg vitamin C a day ${r(1)}.</li>
<li><b>Dialysis patients:</b> daily multivitamin ${r(1)}.</li>
<li><b>Alcohol use disorder, cirrhosis:</b> pellagra and thiamine deficiency together ${r(2)} ${P("cirrhosis-adult", "Cirrhosis")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Elderly man living alone, leg bruises and swollen gums; clotting normal", "Scurvy — vitamin C and diet " + r(1)],
["Toddler refuses to walk, cries when legs moved; drinks only boiled milk", "X-ray knees for scurvy; vitamin C " + r(1)],
["Drinker with sun-exposed dark scaly rash, diarrhoea, confusion", "Pellagra — nicotinamide, B vitamins, thiamine " + r(2)],
["Pellagra with good diet and flushing attacks", "Look for carcinoid syndrome " + r(2)],
["Calf swelling and bruising mistaken for DVT", "Think scurvy-related haemorrhage " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Scurvy: secondary infection, tooth loss, haemarthrosis, internal bleeding, impaired bone growth in children; recovers quickly with treatment ${r(1)}. Pellagra: untreated, progresses to encephalopathy and dementia; responds to nicotinamide ${r(2)} ${LB.exp("PELLAGRA MORTALITY")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review in 1–2 weeks: gums, bruising, rash, diarrhoea, mental state ${r(1)} ${r(2)}.</li>
<li>Diet plan and food security; social support; alcohol treatment ${LB.exp("NUTRITION FOLLOW-UP")}.</li>
<li>Prevention: vitamin C 75 mg/day (women), 90 mg/day (men), +35 mg smokers ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Poor diet / alcohol / malabsorption + skin, gum or mental signs", [F.d("Which picture?"), F.a, F.b([["Bleeding gums, perifollicular bleeds, bruising", F.s("Scurvy: vitamin C 500–1000 mg/day × 1–2 wk; X-ray knees if child")], ["Photosensitive rash, glossitis, diarrhoea, confusion", F.s("Pellagra: nicotinamide 250–500 mg/day + B vitamins + thiamine")]]), F.a, F.e("Fix diet and cause; review in 1–2 weeks")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Investigating bleeding with normal clotting endlessly", "Delay", "Look at hair follicles and gums " + r(1)],
["Treating pellagra with B-complex alone", "Dose far too low", "Nicotinamide 250–500 mg " + r(2) + " " + r(4)],
["Missing thiamine deficiency", "Wernicke damage", "Give both " + r(2)],
["Labelling an infant's leg pain as injury only", "Missed scurvy", "Diet history and X-ray " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Almost pathognomonic sign of scurvy?", "Hyperkeratotic hair follicles with surrounding haemorrhage.")}
${qa("Intern/MO", "The 3 Ds of pellagra?", "Dermatitis, diarrhoea, dementia.")}
${qa("Registrar", "Adult scurvy regimen?", "Ascorbic acid 500–1000 mg orally daily for 1–2 weeks.")}
${qa("Registrar", "Why nicotinamide rather than nicotinic acid?", "No flushing, itching or burning.")}
${qa("Specialist", "Two non-dietary causes of pellagra?", "Carcinoid syndrome and Hartnup disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Vitamin C Deficiency. Jun 2026. <a href="https://www.merckmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-c-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Niacin Deficiency. Jun 2026, updated Nov 2026. <a href="https://www.merckmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/niacin-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no scurvy or pellagra section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck vitamin C deficiency", "<span class='pass'>Read</span>", "Jun 2026"],
["Merck niacin deficiency", "<span class='pass'>Read</span>", "Nov 2026 update"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; vitamin C 250 mg and B complex listed"],
["Paediatric doses", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
