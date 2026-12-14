/* Overweight and obesity in children and adolescents — NEW disease (batch N-99, 14 Dec 2026).
   Related: obesity-adult, growth-monitoring, dm-child, htn-child, acanthosis-nigricans, masld-adult, adenoid-snoring-child, hip-child, pcos-adult, eating-disorders, adolescent-health, nutrition-adult.
   Sources read: Bhutan STG 2024 — obesity only as a risk factor (GERD, diabetes, OA lines; grep "obesity" 10 hits, no child section).
   WHO fact sheet Obesity and overweight (read directly: children 5–19 y overweight BMI-for-age > +1 SD, obesity > +2 SD of the WHO
   Growth Reference median; under 5 y overweight weight-for-height > +2 SD, obesity > +3 SD; 35 million under-5s overweight in 2024;
   rising in LMICs). Merck Manual Professional, Obesity in Adolescents (2026: ~1 in 5 US adolescents; persists into adulthood;
   comorbidities hypertension, T2DM, dyslipidaemia, asthma, steatosis; environmental and genetic causes; endocrine causes rare — suspect
   if height growth slows, Cushing if short + hypertensive; CDC BMI percentile definitions incl. class 2/3 by % of 95th; respectful
   weight-neutral conversations; AAP 2023 CPG cited — not read directly). NICE NG246 page fetched but content mostly research
   recommendations. Marked: comorbidity screening ages and tests (AAP 2023, not read), medication/surgery thresholds, local diet points. */
registerPage({
id: "obesity-child",
title: "Overweight and obesity in children and adolescents",
subtitle: "Excess body fat in a child, judged by plotting weight-for-height (under 5 years) or BMI-for-age (5–19 years) on the WHO charts — adult BMI cut-offs do not apply. Childhood obesity usually persists into adulthood and brings high blood pressure, type 2 diabetes, fatty liver, sleep apnoea, joint problems and low self-esteem. Treatment is a family-based change in eating, activity, screens and sleep, delivered without blame.",
age: "Children 0–19 years", specs: ["paeds", "endo", "ph"],
keywords: ["childhood obesity", "obesity in children", "adolescent obesity", "overweight child", "BMI-for-age", "BMI centile", "weight-for-height", "WHO growth reference", "paediatric obesity", "family-based treatment", "sugary drinks", "screen time", "acanthosis", "insulin resistance child", "type 2 diabetes in children"],
related: ["obesity-adult", "growth-monitoring", "dm-child", "htn-child", "masld-adult", "adenoid-snoring-child", "hip-child", "pcos-adult", "eating-disorders", "adolescent-health", "puberty-disorders"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Plot it: <b>5–19 years</b> BMI-for-age &gt; +1 SD = overweight, &gt; +2 SD = obesity; <b>under 5</b> weight-for-height &gt; +2 SD = overweight, &gt; +3 SD = obesity (WHO).${r(1)} Talk about health, not weight, without shame; treat the whole family; look for comorbidities (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Measure</h4><p>Weight + height at every visit; plot.</p></div>
<div><h4>Endocrine cause?</h4><p>Only if height growth slows.</p></div>
<div><h4>Screen</h4><p>BP, acanthosis, snoring, hips; labs ≥ 10 y.</p></div>
<div><h4>Plan</h4><p>Drinks, portions, activity, screens, sleep.</p></div>
<div><h4>Goal</h4><p>Slower weight gain as height grows.</p></div>
<div><h4>Refer</h4><p>Severe obesity, comorbidity, syndrome.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 mentions obesity only as a risk factor ${r(3)}. Rising urban childhood overweight in Bhutan is linked to packaged snacks, instant noodles, sweetened drinks, sugared milk tea, large servings of rice, reduced walking to school and more screen time ${LB.loc()}. Use the MCH handbook and school health programme to plot growth; the same WHO charts serve both undernutrition and overweight. Schools can lead change: water instead of sweet drinks, daily physical activity ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Age", "Overweight", "Obesity", "Source"], [
["Under 5 years", "Weight-for-height &gt; +2 SD", "&gt; +3 SD", "WHO"],
["5–19 years", "BMI-for-age &gt; +1 SD", "&gt; +2 SD", "WHO"],
["US (CDC) percentiles", "BMI ≥ 85th centile", "≥ 95th; class 2 ≥ 120% of 95th or BMI ≥ 35; class 3 ≥ 140% or ≥ 40", "Merck"]])}
<p>Overweight among children is rising fastest in low- and middle-income countries (WHO) ${r(1)}. Obesity in adolescence tends to persist into adulthood (Merck) ${r(2)}.</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Energy intake > energy use", [F.b([["Environment", F.e("High-glycaemic snacks, sweet drinks, screens, poor sleep, low activity")], ["Genes", F.e("Strong family tendency; rare monogenic/syndromic forms")]]), F.a, F.e("Adipose tissue → insulin resistance (acanthosis)"), F.a, F.e("Hypertension, T2DM, dyslipidaemia, fatty liver, OSA, SCFE, depression")])}
<p>Endocrine causes (hypothyroidism, cortisol excess, GH deficiency, pseudohypoparathyroidism) are rare and come with slow height growth or other signs (Merck) ${r(2)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WHO", "US (AAP/CDC via Merck)", "This guide"], [
["Definition 5–19 years", "SD scores of WHO 2007 reference", "CDC percentiles (85th, 95th)", "WHO charts (Bhutan uses WHO)"],
["Medicines", "Not addressed in fact sheet", "AAP 2023: offer medicine ≥ 12 years with obesity " + LB.exp(), "Specialist only"],
["Surgery", "—", "AAP 2023: consider for severe obesity ≥ 13 years " + LB.exp(), "Not available in Bhutan; refer abroad only in exceptional cases " + LB.loc()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>History: diet (drinks, snacks, meal pattern, portion of rice), activity, screen time, sleep, bullying/mood, menstrual pattern, snoring, joint pain, family history of diabetes/heart disease (Merck) ${r(2)}.</li>
<li>Examination: weight, height, BMI plotted; BP with right-size cuff; acanthosis nigricans; striae; goitre; hirsutism/acne (PCOS); dysmorphism; hip/knee examination; puberty stage.</li>
<li>Red flags for a secondary cause: short stature or slowing height, developmental delay, hypertension + short stature (Cushing), early onset severe obesity with hyperphagia (genetic) (Merck).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Simple (exogenous) obesity", "Tall for age, normal development"],
["Hypothyroidism", "Short, slow growth, goitre (see thyroid-child)"],
["Cushing syndrome / steroid use", "Short, hypertensive, striae (see cushing-syndrome)"],
["Genetic syndromes (Prader–Willi, Down)", "Developmental delay, hypotonia, dysmorphism"],
["Medicines", "Valproate, antipsychotics, steroids"],
["Oedema (nephrotic)", "Weight gain from fluid"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "Source"], [
["Plot weight, height, BMI", "Every child", "WHO"],
["BP (3 visits if raised)", "Every visit", "Merck"],
["HbA1c or fasting glucose; fasting lipids; ALT", "Obesity ≥ 10 years, or overweight + risk factors", "AAP 2023 via Merck " + LB.exp()],
["TSH, cortisol studies", "Only if height slowing or other signs", "Merck"],
["Sleep study/ENT review", "Snoring with apnoeas", "Merck"],
["Hip X-ray", "Hip/knee pain or limp (SCFE)", LB.exp()]])}
` },

{ id: "staging", title: "Weight status tool", html: `
<p>Enter age, weight and height, read the SD band from the WHO chart and tick findings: the tool gives the BMI, the WHO category and the next steps.</p>
<div class="calc" data-calc="bmichild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Language:</b> respectful, health-focused, no shaming; talk to parents and child together (Merck) ${r(2)}.</li>
<li><b>Family-based lifestyle treatment</b> — the core of care (AAP 2023 via Merck):
<ul>
<li>Water instead of sweet drinks, juice, sugared milk tea and energy drinks.</li>
<li>Regular meals including breakfast; more vegetables, pulses, fruit; smaller rice portions; fewer fried and packaged snacks.</li>
<li>≥ 60 minutes of moderate–vigorous activity daily (walking to school, games, archery, football) ${LB.exp()}.</li>
<li>Recreational screens &lt; 2 h/day; no screens in the bedroom ${LB.exp()}.</li>
<li>Enough sleep for age.</li>
</ul></li>
<li><b>Targets:</b> in growing children, weight maintenance or slower gain while height increases; in older adolescents with severe obesity, gradual weight loss ${LB.exp()}.</li>
<li>Treat comorbidities: hypertension (htn-child), prediabetes/T2DM (${dr("metformin")} under specialist care), fatty liver, OSA.</li>
<li>Severe obesity or failure of lifestyle treatment ≥ 12 years: paediatric referral; GLP-1 medicines/surgery are specialist decisions (AAP 2023 via Merck) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Note"], [
[dr("metformin"), "Type 2 diabetes / marked insulin resistance in adolescents", "Specialist; modest weight effect " + LB.exp()],
["GLP-1 receptor agonists (liraglutide, semaglutide)", "Obesity ≥ 12 years (AAP 2023)", "Not on NEML; specialist " + LB.exp()],
["Orlistat", "Rarely used", "GI side effects " + LB.exp()]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 5 years", "Avoid sweet drinks and bottle feeding at night; responsive feeding; breastfeeding protects " + LB.exp()],
["Adolescent girls", "Menstrual irregularity, hirsutism → PCOS (see pcos-adult)"],
["Children with disability", "Adapted activity; medicines causing weight gain"],
["Disordered eating", "Weight-focused talk can trigger eating disorders — screen (see eating-disorders)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["9-year-old, BMI-for-age +2.4 SD, tall, BP normal", "Obesity: family plan; review every 3 months"],
["13-year-old, obesity, dark velvety neck, polyuria", "Check glucose/HbA1c — T2DM vs T1DM (see dm-child)"],
["12-year-old obese boy with knee pain and limp", "Hip X-ray (frog-leg) for SCFE — non-weight-bearing, refer"],
["7-year-old gaining weight but height falling off centiles", "Endocrine work-up (TSH, cortisol)"],
["Parents feel blamed and stop attending", "Non-judgemental language; small goals"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Hypertension", "Merck"],
["Type 2 diabetes, dyslipidaemia", "Merck"],
["Fatty liver (MASLD)", "Merck"],
["Asthma, obstructive sleep apnoea", "Merck"],
["Orthopaedic: SCFE, Blount disease, knee pain", "Merck"],
["Depression, low self-esteem, bullying", "Merck"],
["Adult obesity and cardiovascular disease", "Merck; WHO"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Every 1–3 months while changes are made: weight, height, BP, plot ${LB.exp()}.</li>
<li>Repeat screening labs every 2 years if normal ${LB.exp()}.</li>
<li>Celebrate behaviour changes, not only weight.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Use the WHO BMI-for-age (5–19 years) and weight-for-height (0–5 years) charts.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child weighed and measured", [F.e("Plot on WHO chart"), F.a, F.d("Above +1 SD (≥ 5 y) / +2 SD (< 5 y)?"), F.a, F.b([["No", F.e("Routine advice")], ["Yes", F.e("History, BP, comorbidities; height slowing?")]]), F.a, F.e("Family-based plan; labs ≥ 10 y; refer severe/comorbid")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Using adult BMI cut-offs", "Misclassifies", "WHO charts"],
["Ordering thyroid tests in every obese tall child", "Low yield", "Only if height slows"],
["Blaming the child", "Disengagement, eating disorders", "Family-centred, kind language"],
["Ignoring BP and acanthosis", "Missed comorbidity", "Check every visit"],
["Missing SCFE as 'knee pain'", "Avascular necrosis", "Examine hips"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO definition of obesity at 10 years?", "BMI-for-age > +2 SD above the WHO reference median (WHO).")}
${qa("Student", "Under 5 years, overweight is defined as?", "Weight-for-height > +2 SD (WHO).")}
${qa("Intern/MO", "When should an endocrine cause be suspected?", "When height growth slows or there are other signs; Cushing if short and hypertensive (Merck).")}
${qa("Intern/MO", "Comorbidities to screen for?", "Hypertension, T2DM, dyslipidaemia, fatty liver, OSA, mental health (Merck).")}
${qa("Specialist", "Obese adolescent with limp — key diagnosis?", "Slipped capital femoral epiphysis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Obesity and overweight — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Merck Manual Professional Version. Obesity in adolescents (2026; cites AAP clinical practice guideline 2023). <a href="https://www.merckmanuals.com/professional/pediatrics/health-care-issues-in-adolescents/obesity-in-adolescents" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Only as risk factor"],
["WHO fact sheet, Merck adolescents", "<span class='pass'>Read directly</span>", "Definitions, causes, comorbidities"],
["AAP 2023 screening/medicine/surgery details, activity/screen targets", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "bmichild"]], "qc")}` }
]
});
