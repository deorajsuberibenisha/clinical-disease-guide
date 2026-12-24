/* Malnutrition in older adults (undernutrition). NEW page (batch N-137, 22 Dec 2026, scheduled run).
   Sources read directly: NICE CG32 Nutrition support for adults, recommendations 1.2–1.6 (screening criteria, malnourished/at-risk definitions,
   25–35 kcal/kg and 0.8–1.5 g protein/kg, start at ≤ 50% if little intake > 5 days, refeeding high-risk box, thiamin 200–300 mg + vitamin B
   co strong + multivitamin for 10 days, 5–10 kcal/kg in high risk); ESPEN 2022 practical guideline on clinical nutrition and hydration in
   geriatrics (Volkert) — abstract (routine screening, ONS, food modification, avoid restrictive diets, dehydration risk); Merck Protein-Energy
   Undernutrition (Bhupathiraju & Hu, Dec 2025, updated Jan 2026 — severity table, BMI < 21 risk in older people, institutional measures, ONS
   ≥ 1 h before meals, avoid unpalatable therapeutic diets, gastrostomy controversial in dementia, refeeding syndrome); Bhutan STG 2024
   (malnutrition sections are paediatric); NEML 2025 (thiamine/vitamin B listings; no adult ONS). Marked LB.exp: MNA-SF details, local food
   examples, Bhutan prevalence. */
registerPage({
id: "malnutrition-older",
title: "Malnutrition in Older Adults",
subtitle: "Unplanned weight loss, low BMI and poor intake are common in older people and are not 'normal ageing'. Screen everyone, find the reason (teeth, mood, dementia, illness, poverty, drugs), feed with fortified food and supplements, and start slowly when refeeding risk is high",
age: "Older adults", specs: ["medicine", "rehab"],
keywords: ["malnutrition elderly", "undernutrition older adults", "weight loss elderly", "protein-energy undernutrition", "MUST", "malnutrition universal screening tool", "MNA", "oral nutritional supplements", "food fortification", "refeeding syndrome", "thiamine", "poor appetite elderly", "anorexia of ageing", "dehydration elderly", "BMI older adults"],
related: ["sarcopenia","older-people-health","dementia-adult","depression-adult","oral-health","pressure-ulcer","achalasia-dysphagia","sam-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ESPEN recommends that <b>all older persons are routinely screened</b> for malnutrition, because it is widespread and treatable.${r(1)} NICE defines malnutrition as BMI &lt; 18.5, unintentional weight loss &gt; 10% in 3–6 months, or BMI &lt; 20 with &gt; 5% loss.${r(2)} In older people, a BMI &lt; 21 may already raise mortality (Merck).${r(3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>BMI, % weight loss, recent poor intake (MUST-type).${r(2)}</p></div>
<div><h4>Ask why</h4><p>Teeth, swallowing, mood, dementia, illness, drugs, money, loneliness.</p></div>
<div><h4>Feed</h4><p>Fortify food, snacks, help with eating; supplements between meals.${r(1)}${r(3)}</p></div>
<div><h4>Targets</h4><p>25–35 kcal/kg/day; 0.8–1.5 g protein/kg/day.${r(2)}</p></div>
<div><h4>Refeeding</h4><p>Little intake &gt; 5 days → start ≤ 50% and give thiamine.${r(2)}</p></div>
<div><h4>Avoid</h4><p>Unpalatable "diabetic/low-salt" diets in frail elders.${r(1)}${r(3)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers malnutrition in children only; there is no adult or geriatric nutrition guideline. Commercial oral nutritional supplements are not on NEML 2025 — use home fortification (ghee/butter, milk powder, eggs, dal, cheese in curry) and frequent small meals ${r(4)} ${LB.loc()}. Older people living alone in rural houses, those with tooth loss (common), alcohol use (ara), dementia and chronic illness are at highest risk ${LB.loc()}. Weigh older patients at every clinic visit — a scale is the screening tool ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definitions and severity", html: `
${tbl(["Category", "Criteria", "Source"], [
["Malnourished", "BMI &lt; 18.5; or weight loss &gt; 10% in 3–6 months; or BMI &lt; 20 + loss &gt; 5% in 3–6 months", "NICE CG32"],
["At risk", "Eaten little or nothing for &gt; 5 days and/or likely to for the next 5 days; or poor absorption, high losses, high needs", "NICE CG32"],
["Mild undernutrition", "BMI 18–18.9; albumin 3.1–3.4 g/dL", "Merck"],
["Moderate", "BMI 16–17.9; albumin 2.4–3.0 g/dL", "Merck"],
["Severe", "BMI &lt; 16; albumin &lt; 2.4 g/dL", "Merck"]])}
<p>Albumin is lowered by inflammation and illness; NICE says low albumin reflects disease, not protein status — interpret with CRP.${r(2)}${r(3)}</p>
` },

{ id: "patho", title: "Why older people become malnourished", html: `
${F.chart("Causes", [F.s("Primary: too little food — poverty, living alone, cannot cook or shop; depression is a common cause in older adults (Merck)"), F.a, F.s("Secondary: disease or drugs that reduce appetite, absorption or use of nutrients (Merck)"), F.a, F.s("Ageing: reduced taste and smell, early satiety, poor teeth, swallowing problems " + LB.exp()), F.a, F.e("Muscle loss, infection, poor wound healing, falls, hip fracture, pressure ulcers (Merck)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE CG32", "ESPEN 2022 / Merck", "This guide"], [
["Who to screen", "All inpatients, first outpatient visit, care homes, GP registration; repeat on concern", "All older persons routinely (ESPEN)", "Every older patient — weigh at each visit"],
["Tool", "MUST 'for example'", "Validated tool; MNA often used in geriatrics " + LB.exp(), "MUST-style score in the tool below"],
["ONS timing", "Not specified", "At least 1 h before meals so the meal is still eaten (Merck)", "Between meals"],
["Tube feeding in dementia", "Individual decision", "Controversial (Merck)", "Rarely; hand feeding and comfort first"],
["Therapeutic diets", "—", "Avoid unpalatable restrictive diets (ESPEN; Merck)", "Relax diabetic/low-salt diets in the frail"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Loose clothes, dentures that no longer fit, weight loss noticed by family.</li>
<li>Wasted temples, arms and calves; redundant skin folds; weakness (Merck).</li>
<li>Fragile skin, poor wound healing, apathy, altered taste, impaired swallowing, altered bowel habit (NICE list of clinical concern).</li>
<li>Oedema can hide weight loss; bradycardia and low BP in severe cases (Merck).</li>
<li>Recurrent infections, pressure ulcers, falls, confusion.</li>
</ul>
<h3>The typical patient</h3>
<p>Ap Tshering, 81, widowed, lives alone in Trashigang. His neighbour brings him to the BHU because he is "getting thin". Weight 42 kg (47 kg six months ago, 11% loss), height 160 cm, BMI 16.4. He has three teeth, eats rice and chilli once or twice a day, drinks ara in the evening and feels low since his wife died. <b>Malnourished, high refeeding risk</b> (BMI &lt; 18.5 + loss &gt; 10% + alcohol). He gets thiamine and a multivitamin, a slow increase in intake with eggs, milk and soft dal-rice, K/phosphate/Mg checked at the district hospital, a dental referral, depression screening and a village health worker visit plan.</p>
` },

{ id: "ddx", title: "Causes not to miss", html: `
${tbl(["Cause", "Clue", "Check"], [
["Cancer (stomach, oesophagus, others)", "Dysphagia, early satiety, anaemia, mass", "Endoscopy, imaging (see cancer-warning-adult)"],
["TB, HIV", "Fever, cough, night sweats", "Sputum, HIV test"],
["Depression, bereavement", "Low mood, withdrawal", "PHQ-2/9"],
["Dementia", "Forgets meals, cannot cook", "Cognitive screen"],
["Dysphagia (stroke, Parkinson, achalasia)", "Coughing on eating", "Swallow assessment"],
["Hyperthyroidism, diabetes", "Tremor, thirst", "TSH, glucose"],
["Drugs", "Metformin, digoxin, opioids, anticholinergics, many tablets", "Medication review (Merck: drugs reduce appetite or absorption)"],
["Alcohol", "Ara use, tremor", "Thiamine; alcohol help"],
["Poverty, isolation", "Lives alone, no income", "Social support " + LB.loc()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Weight, height (or knee height / demi-span if cannot stand), BMI", "Screening and monitoring (NICE)"],
["FBC, glucose, creatinine, electrolytes, calcium, magnesium, phosphate", "Complications and refeeding risk (Merck)"],
["Albumin + CRP", "Severity only with CRP (NICE; Merck)"],
["TSH, HIV, sputum, stool occult blood, endoscopy as indicated", "Find the cause " + LB.exp()],
["Swallow assessment, oral examination", "Mechanical causes " + LB.exp()]])}
` },

{ id: "staging", title: "Malnutrition risk tool", html: `
<p>Enter weight, height and earlier weight, and tick risk factors: the tool gives a MUST-style score, refeeding flags and an action plan.</p>
<div class="calc" data-calc="muststyle"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>Oral nutrition support (first line)</h3>
<ul>
<li>Offer oral nutrition support to people who can swallow safely and are malnourished or at risk — fortified food, snacks, oral nutritional supplements, altered meal patterns, dietary advice (NICE).${r(2)}</li>
<li>Support with nursing help at meals, education, food modification (soft, moist) and counselling (ESPEN).${r(1)}</li>
<li>Institutions: attractive dining, feeding assistance, between-meal calorie supplements, treat depression (Merck).${r(3)}</li>
<li>Liquid supplements at least <b>1 hour before meals</b> so the meal is still eaten (Merck).${r(3)} Give a multivitamin.${r(3)}</li>
<li>Avoid restrictive therapeutic diets that reduce intake (ESPEN; Merck).${r(1)}${r(3)}</li>
<li>Encourage drinks: all older persons are at risk of low-intake dehydration (ESPEN).${r(1)}</li>
<li>Combine with exercise to rebuild muscle (see sarcopenia).</li>
</ul>
<h3>Refeeding — the dangerous step</h3>
${tbl(["NICE high-risk criteria (box 1)", "Action"], [
["One of: BMI &lt; 16; loss &gt; 15% in 3–6 months; little/no intake &gt; 10 days; low K, phosphate or Mg before feeding", "Start at max 10 kcal/kg/day (5 kcal/kg/day if BMI &lt; 14 or negligible intake &gt; 15 days), increase slowly over 4–7 days " + LB.exp("4–7 days")],
["Or two of: BMI &lt; 18.5; loss &gt; 10%; little intake &gt; 5 days; alcohol abuse or drugs (insulin, chemotherapy, antacids, diuretics)", "Thiamine 200–300 mg daily + vitamin B co strong 1–2 tabs TDS + multivitamin, immediately before and for the first 10 days (NICE)"],
["Anyone with little or no intake &gt; 5 days", "Introduce at ≤ 50% of requirements for the first 2 days (NICE); check K, phosphate, Mg daily if at risk"]])}
<h3>Tube feeding</h3>
<p>Enteral nutrition if oral intake is insufficient, parenteral if enteral fails, when the overall prognosis is favourable (ESPEN).${r(1)} Long-term gastrostomy is essential in severe dysphagia but controversial in dementia (Merck).${r(3)}</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Source"], [
[dr("thiamine"), "200–300 mg oral daily for 10 days when refeeding risk (IV if unable to swallow)", "NICE CG32"],
["Vitamin B co strong", "1–2 tablets three times daily for 10 days in refeeding risk", "NICE CG32"],
["Multivitamin / trace elements", "Once daily during refeeding; multivitamin with ONS", "NICE; Merck"],
["Mirtazapine", "Depression with poor appetite — 7.5–15 mg at night " + LB.exp("dose"), "Expert"],
["Megestrol", "Cancer/HIV cachexia only; clot risk (Merck)", "Merck"],
["Potassium, phosphate, magnesium", "Replace before and during refeeding", "NICE"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Dementia", "Finger foods, prompting, hand feeding; gastrostomy rarely helps (Merck)"],
["Diabetes", "Relax diet in frail elders; adjust drugs to avoid hypoglycaemia " + LB.exp()],
["CKD", "Avoid strict protein restriction in malnourished older people; renal team " + LB.exp()],
["Hip fracture, pressure ulcers", "Higher risk with undernutrition (Merck); supplements aid recovery " + LB.exp()],
["End of life", "Comfort feeding; weight gain is not the goal (see last-days-of-life)"],
["Obesity", "Weight-reducing diets only for obese elders with weight-related problems, combined with exercise (ESPEN)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Lives alone, cannot cook", "Family rota, neighbours, village health worker, community support " + LB.loc()],
["Family wants a drip 'for strength'", "Explain IV fluids are not food; oral feeding first"],
["Refuses to eat (dementia)", "Favourite foods, small portions, sit with them, check mouth and constipation"],
["Weight loss with no cause found", "Repeat weight in 1 month; look again for cancer, TB, depression"],
["Severe malnutrition in a remote village", "Thiamine first, then refer for refeeding with blood monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Infections, poor wound healing", "Merck"],
["Hip fracture, pressure ulcers", "Merck (older patients)"],
["Bradycardia, low BP, low cardiac output", "Severe PEU (Merck)"],
["Refeeding syndrome — low phosphate, K, Mg; heart failure; Wernicke", "NICE; Merck"],
["Sarcopenia, falls, death", "ESPEN; EWGSOP2"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat screening weekly for inpatients and when there is clinical concern for outpatients (NICE).${r(2)} Weigh monthly in the community until stable ${LB.exp()}; review goals and supplements at each visit.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older person losing weight", [F.s("Weigh, measure height, BMI, % loss, intake"), F.a, F.d("Malnourished or at risk (NICE)?"), F.a, F.b([["No", F.e("Advice; re-screen on concern")], ["Yes", F.s("Find cause; oral nutrition support")]]), F.a, F.d("Refeeding risk?"), F.a, F.b([["Yes", F.e("Thiamine + slow start + K/PO₄/Mg")], ["No", F.e("Fortify, supplements, review monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not weighing", "Loss noticed too late", "Weight at every visit"],
["Using albumin alone", "Reflects inflammation", "BMI, weight loss, intake (NICE)"],
["Full feeds after starvation", "Refeeding syndrome", "≤ 50% and thiamine first"],
["Supplement with the meal", "Meal intake falls", "≥ 1 h before meals (Merck)"],
["Strict diabetic diet in frail 85-year-old", "Worsens intake", "Relax diet (ESPEN; Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "List NICE criteria for malnutrition.", "BMI &lt; 18.5; or &gt; 10% unintentional weight loss in 3–6 months; or BMI &lt; 20 with &gt; 5% loss.")}
${qa("Student", "Why is albumin a poor nutrition marker?", "It falls with inflammation and illness; interpret with CRP (NICE; Merck).")}
${qa("Intern/MO", "Energy and protein prescription for a stable malnourished adult?", "25–35 kcal/kg/day and 0.8–1.5 g protein/kg/day (NICE).")}
${qa("Intern/MO", "Thiamine dose in refeeding risk?", "200–300 mg orally daily for the first 10 days, with vitamin B co strong and a multivitamin (NICE).")}
${qa("Specialist", "BMI 13.5 after 3 weeks of minimal intake — starting energy?", "5 kcal/kg/day with cardiac monitoring (NICE extreme cases).")}
${qa("Specialist", "Role of gastrostomy in advanced dementia?", "Controversial; usually comfort and hand feeding (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Volkert D, Beck AM, Cederholm T, et al. ESPEN practical guideline: Clinical nutrition and hydration in geriatrics. Clin Nutr 2022;41:958–989. doi:<a href="https://doi.org/10.1016/j.clnu.2022.01.024" target="_blank" rel="noopener">10.1016/j.clnu.2022.01.024</a></li>
<li id="ref-2">NICE. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition (CG32, updated 2017). <a href="https://www.nice.org.uk/guidance/cg32/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Merck Manual Professional Version. Protein-energy undernutrition (Bhupathiraju, Hu; Dec 2025, updated Jan 2026). <a href="https://www.merckmanuals.com/professional/nutritional-disorders/undernutrition/protein-energy-undernutrition-peu" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE CG32 recommendations", "<span class='pass'>Read directly</span>", "Criteria, targets, refeeding"],
["ESPEN 2022 geriatrics", "<span class='pass'>Abstract read</span>", "Screening, ONS, diets"],
["Merck PEU", "<span class='pass'>Read directly</span>", "Severity, older adults, ONS timing"],
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "Paediatric only; no adult ONS"],
["Mirtazapine dose", "<span class='warn'>Not read</span>", "Marked expert"],
["Calculator", "<span class='pass'>Tested</span>", "muststyle"]], "qc")}` }
]
});
