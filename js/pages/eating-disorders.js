/* Eating disorders — anorexia nervosa, bulimia nervosa, binge eating disorder (adolescent + adult). NEW page (batch N-29, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: NICE NG69 Eating disorders: recognition and treatment, Recommendations (1.2 assessment — risk highest 13–17 y; do not use
   SCOFF as sole method; red flags list; 1.3 AN — weight gain key goal; adult CBT-ED up to 40 sessions/40 wk, MANTRA 20 sessions, SSCM; 1.4 BED — guided
   self-help first, then group CBT-ED 16 weekly sessions; 1.5 BN — guided self-help, then individual CBT-ED up to 20 sessions/20 wk; 1.8 diabetes
   collaboration; 1.9 pregnancy; 1.11 admission — no absolute BMI threshold; weight loss >1 kg/week, HR <40, prolonged QT as examples; MEED risk tool;
   refeeding SOP). Merck Professional Anorexia nervosa (2025/26: prevalence ~1.5% women, 0.1% men; restricting vs binge/purge (~45%); signs bradycardia,
   orthostatic hypotension, hypothermia, lanugo, oedema; hypokalaemia, hyponatraemia, metabolic alkalosis, anaemia, thrombocytopenia, osteoporosis,
   prolonged QT, sudden death; DSM-5-TR criteria; adult BMI <17 significantly low, 17–18.5 may be; children BMI <5th centile; ddx; admit if weight
   <~75% recommended, rapid loss, symptomatic hypotension, extreme bradycardia, arrhythmia; refeed from 30–40 kcal/kg/day, gains up to 1.5 kg/wk
   inpatient, 0.5 kg/wk outpatient; refeeding syndrome hypophosphataemia; calcium + vitamin D; continue therapy 1 year after weight restoration;
   family-based (Maudsley) treatment for adolescents; olanzapine may aid weight gain). Merck Bulimia nervosa (Aug 2025: prevalence 0.5%/0.1%; normal
   weight; parotid swelling, Russell sign, dental erosion; hypokalaemia; oesophageal tear rare; ipecac cardiomyopathy; CBT 16–20 sessions, remission
   35–50%; IPT alternative; fluoxetine at higher than depression dose). NEML 2025: fluoxetine 20 mg, olanzapine 10 mg listed. STG: no eating-disorder
   section found. Binge eating disorder Merck page not reached — BED content from NICE only. Lisdexamfetamine for BED not used (not in sources read). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "eating-disorders",
title: "Eating Disorders — Anorexia, Bulimia, Binge Eating",
subtitle: "Often hidden, highest risk at 13–17 years: judge danger by heart rate, QT, electrolytes and speed of weight loss, not BMI alone; refeed carefully",
age: "Adolescent and adult", specs: ["psych", "paeds", "medicine"],
keywords: ["eating disorder", "anorexia nervosa", "bulimia nervosa", "binge eating disorder", "ARFID", "OSFED", "purging", "self-induced vomiting", "laxative misuse", "refeeding syndrome", "hypophosphataemia", "low BMI", "SCOFF", "MEED", "bradycardia anorexia", "Russell sign", "lanugo", "family-based treatment", "Maudsley", "CBT-ED"],
related: ["depression-adult", "anxiety-adult", "nutrition-adult", "potassium-adult", "weightloss-adult", "osteoporosis-adult", "dm-adult", "obesity-adult", "pcos-adult", "somatic-symptom-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Eating disorders are serious mental illnesses with physical danger. Anorexia nervosa (AN) means a dangerously low weight from restriction with fear of weight gain; bulimia nervosa (BN) means binges and purging at normal weight; binge eating disorder (BED) means binges without purging ${r(1)} ${r(2)} ${r(3)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Teenager or young woman with weight loss, amenorrhoea, worried family, vomiting, low potassium, dental erosion, unexplained hypoglycaemia ${r(1)}.</p></div>
<div><h4>Danger signs</h4><p>Heart rate &lt;40, long QT, fainting, low K/phosphate, loss &gt;1 kg/week, weight &lt;~75% of expected ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Restore weight (AN) with eating-disorder psychotherapy; family-based treatment for young people; CBT-ED / guided self-help for BN and BED ${r(1)} ${r(2)}.</p></div>
<div><h4>Never</h4><p>Rely on BMI alone or on a screening tool alone ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No eating-disorder chapter was found in the Bhutan STG; fluoxetine 20 mg and olanzapine 10 mg are on the NEML 2025 ${r(4)}. Specialist eating-disorder services are limited — refer to the national psychiatry service and use the medical ward for stabilisation ${LB.loc()}. Families may describe only "weakness", "gastric" or stopped periods — ask about eating, vomiting and weight worries directly ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and who gets them", html: `
${tbl(["Disorder", "Core features", "Weight"], [
["Anorexia nervosa — restricting", "Restriction, fear of fatness, distorted body image; may over-exercise " + r(2), "Significantly low (adult BMI &lt;17; 17–18.5 may be) " + r(2)],
["Anorexia nervosa — binge/purge", "As above plus binges, vomiting, laxatives/diuretics (~45% of AN) " + r(2), "Low"],
["Bulimia nervosa", "Binges with loss of control + compensation (vomiting, laxatives, fasting, exercise) ≥1/week for 3 months " + r(3), "Normal or high " + r(3)],
["Binge eating disorder", "Recurrent binges, no regular compensation " + r(1), "Often high"],
["OSFED", "Significant eating disorder not meeting full criteria — treat like the closest disorder " + r(1), "Any"]
])}
<p>AN lifetime prevalence ~1.5% of women and 0.1% of men; BN ~0.5% and 0.1% ${r(2)} ${r(3)}. Risk is highest at 13–17 years ${r(1)}. Risk factors: female, perfectionism, thin-ideal culture, ballet/gymnastics/sport, genetics ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Starvation cycle", [F.s("Dieting + fear of fatness, body-image distortion"), F.a, F.s("Starvation → low T3, low sex hormones, high cortisol"), F.a, F.s("Bradycardia, smaller heart, bone loss, marrow suppression"), F.a, F.s("Vomiting/laxatives → low K, alkalosis, long QT"), F.a, F.e("Arrhythmia and sudden death; refeeding → low phosphate")])} <p>${r(2)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Admission threshold", "NICE: no absolute BMI/weight threshold — use rate of loss, observations, bloods, ECG (MEED) " + r(1) + "; Merck: consider admission below ~75% of recommended weight " + r(2)],
["Medicines in AN", "Merck: olanzapine may aid weight gain " + r(2) + "; NICE: do not offer medication as the sole treatment " + LB.exp("NICE MEDICATION WORDING NOT READ IN FULL")],
["Fluoxetine in BN", "Merck: helps, at higher than depression dose, but not ideal alone " + r(3) + "; NICE first line is psychological " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>AN:</b> weight loss, food preoccupation (counting calories, cooking for others), hiding food, over-exercise, amenorrhoea, bloating, constipation; bradycardia, postural hypotension, hypothermia, lanugo, oedema ${r(2)}.</li>
<li><b>Purging (AN or BN):</b> dental erosion, painless parotid swelling, knuckle scars (Russell sign), oesophagitis, low potassium ${r(2)} ${r(3)}.</li>
<li><b>BN:</b> normal weight, secret binges on sweet/fatty food, guilt, more insight, impulsivity, substance use, depression ${r(3)}.</li>
<li>NICE red flags: unusual BMI for age, rapid loss, worrying dieting, family concern, social withdrawal around food, menstrual/endocrine change, unexplained GI symptoms, electrolyte change or hypoglycaemia, dental wear, problems managing diabetes or coeliac disease ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 16-year-old student has lost 9 kg in 3 months, stopped menstruating and runs every evening. Pulse 44, lying BP 90/60 falling on standing, K 3.1. She says she is "still fat in the thighs". → AN with medical risk: ECG, electrolytes, phosphate, glucose; medical admission for stabilisation and careful refeeding; family-based treatment after stabilisation ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Depression", "Weight loss with low appetite but no body-image distortion " + r(2) + " " + P("depression-adult", "Depression")],
["Psychosis", "Food refusal from delusions, no fear of fatness " + r(2)],
["Malabsorption (coeliac, IBD)", "Diarrhoea, anaemia, raised inflammatory markers " + r(2)],
["New type 1 diabetes", "Polyuria, thirst, high glucose " + r(2) + " " + P("dm-child", "Diabetes (child)")],
["Thyrotoxicosis", "Weight loss with tachycardia (AN has bradycardia) " + P("thyroid-adult", "Thyroid") + " " + LB.exp("STANDARD")],
["Adrenal insufficiency, cancer, TB", "Systemic illness; Na low, K high in Addison " + r(2) + " " + P("weightloss-adult", "Weight loss")],
["Stimulant (amphetamine) misuse", "Drug history " + r(2)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Weight, height, BMI (centile for age in under-18s — below 5th centile or falling off growth line counts) ${r(2)}; rate of weight loss ${r(1)}.</li>
<li>Pulse, lying and standing BP, temperature ${r(2)}.</li>
<li>ECG (heart rate, QTc) ${r(1)} ${r(2)}.</li>
<li>Bloods: sodium, potassium, bicarbonate, glucose, phosphate, magnesium, FBC (anaemia, low platelets), renal function ${r(2)} ${r(3)} ${LB.exp("MAGNESIUM/RENAL STANDARD")}.</li>
<li>Exclude medical causes of weight loss (thyroid, coeliac, diabetes) ${r(2)}.</li>
<li>Mental state, self-harm and suicide risk, substance use; involve family for young people ${r(1)}.</li>
<li>Screening questions (e.g. SCOFF) can prompt assessment but never decide the diagnosis ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Eating disorder medical risk check", html: `<div class="calc" data-calc="edrisk"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Medical stabilisation ${r(1)} ${r(2)}</h3>
<ul>
<li>Admit (medical ward) if physical health is severely compromised: e.g. HR &lt;40, long QT, fainting/symptomatic hypotension, arrhythmia, severe electrolyte problems, rapid loss (&gt;1 kg/week) or weight &lt;~75% of expected. If in doubt, admit.</li>
<li>Refeed: start about 30–40 kcal/kg/day and increase gradually; aim ~0.5 kg/week outpatient, up to 1.5 kg/week inpatient; oral food first, supplements, nasogastric tube only if needed ${r(2)}.</li>
<li>Refeeding syndrome (low phosphate, K, Mg): check bloods daily in the first days in high-risk patients and replace ${r(2)} ${LB.exp("MONITORING FREQUENCY — MEED / LOCAL PROTOCOL")}; give ${dr("thiamine")} before feeding in severe malnutrition ${LB.exp("THIAMINE STANDARD, NOT IN SOURCE READ")} ${P("nutrition-adult", "Nutrition")}.</li>
<li>Correct potassium carefully ${P("potassium-adult", "Potassium")}; calcium + vitamin D for low bone density ${r(2)}.</li>
</ul>
<h3>Psychological treatment ${r(1)}</h3>
<ul>
<li><b>AN, adults:</b> CBT-ED (up to 40 sessions over 40 weeks), MANTRA (~20 sessions) or SSCM; weight gain is the key goal. Continue therapy for a year after weight restoration ${r(2)}.</li>
<li><b>AN, young people:</b> family-based (Maudsley) treatment — parents take charge of refeeding, then control is handed back ${r(2)}.</li>
<li><b>BN, adults:</b> guided self-help; if not working after 4 weeks, individual CBT-ED (up to 20 sessions) ${r(1)}; CBT stops binge/purge in 35–50% ${r(3)}.</li>
<li><b>BED, adults:</b> guided self-help, then group CBT-ED (16 weekly sessions); weight loss is not the therapy target ${r(1)} ${P("obesity-adult", "Obesity")}.</li>
</ul>
<h3>Medicines ${r(2)} ${r(3)}</h3>
<ul>
<li>${dr("fluoxetine")} for BN (often a higher dose than for depression) — adjunct to psychotherapy, also treats anxiety/depression ${r(3)}.</li>
<li>${dr("olanzapine")} may help weight gain in AN (specialist) ${r(2)}.</li>
<li>Doses: per drug library / specialist ${LB.exp("DOSES NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("fluoxetine"), "Bulimia nervosa (with CBT); comorbid depression " + r(3), "Listed (20 mg) " + r(4)],
[dr("olanzapine"), "Anorexia — may aid weight gain (specialist) " + r(2), "Listed (10 mg) " + r(4)],
[dr("thiamine"), "Before refeeding severe malnutrition " + LB.exp("STANDARD"), LB.exp("NOT CHECKED")],
["Potassium, phosphate, magnesium", "Electrolyte replacement / refeeding " + r(2), LB.exp("NOT CHECKED")],
["Calcium + vitamin D", "Low bone density " + r(2), LB.exp("NOT CHECKED")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children/adolescents:</b> use BMI centile and growth curve; family-based treatment ${r(2)}; risk highest at 13–17 ${r(1)}.</li>
<li><b>Diabetes:</b> insulin omission to lose weight — eating-disorder and diabetes teams collaborate, low threshold for glucose and ketone checks ${r(1)} ${P("dm-adult", "Diabetes")}.</li>
<li><b>Pregnancy/postnatal:</b> named professional to monitor weight and mental health; high perinatal risk ${r(1)}.</li>
<li><b>Men and athletes:</b> under-recognised; ballet/gymnastics/weight-category sports raise risk ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient refuses admission despite HR 36", "Assess capacity; involve family; use mental health law if needed " + LB.exp("LEGAL FRAMEWORK LOCAL")],
["Day 3 of refeeding: confusion, oedema, phosphate 0.4", "Refeeding syndrome — slow feeds, replace phosphate/K/Mg, cardiac monitoring " + r(2)],
["Young woman with K 2.6 'from gastritis'", "Ask about vomiting/laxatives; ECG; replace K " + r(3)],
["Teen with type 1 diabetes, rising HbA1c and weight loss", "Consider insulin restriction as an eating disorder " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Arrhythmia and sudden death, refeeding syndrome, osteoporosis and fractures, infertility, anaemia/low platelets, hypoglycaemia, oesophageal tear or gastric rupture (rare), ipecac cardiomyopathy, dental loss, depression and suicide ${r(2)} ${r(3)} ${P("osteoporosis-adult", "Osteoporosis")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular weight (share results with the patient), physical and mental health monitoring; coordinated multidisciplinary care ${r(1)}.</li><li>Therapy for at least a year after weight restoration; relapse prevention ${r(2)}.</li><li>Bone density if long-standing AN ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected eating disorder", [F.s("Weight/BMI centile, rate of loss, pulse, lying/standing BP, temp"), F.a, F.s("ECG, electrolytes, phosphate, glucose, FBC"), F.a, F.d("Medical red flags?"), F.a, F.b([["Yes", F.s("Admit: stabilise, careful refeeding")], ["No", F.s("Outpatient: specialist psychological treatment")]]), F.a, F.e("Family-based (young), CBT-ED / MANTRA / SSCM / guided self-help")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Reassured by 'normal bloods'", "AN patients may have normal tests until late", "Judge by HR, BP, rate of loss, ECG " + r(2)],
["Rapid high-calorie refeeding without monitoring", "Refeeding syndrome", "Start 30–40 kcal/kg/day, check phosphate " + r(2)],
["BMI threshold for admission", "Misses rapid loss and arrhythmia", "Use the whole risk picture " + r(1)],
["SSRI alone for bulimia", "Less effective", "Psychotherapy first " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Electrolyte disturbance typical of purging?", "Hypokalaemia with metabolic alkalosis.")}
${qa("Intern/MO", "Key abnormality in refeeding syndrome?", "Hypophosphataemia.")}
${qa("Registrar", "How does BN differ from binge/purge AN?", "Weight is normal/high in BN and low in AN.")}
${qa("Specialist", "First-line treatment for an adolescent with AN?", "Family-based (Maudsley) treatment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Eating disorders: recognition and treatment (NG69), Recommendations. <a href="https://www.nice.org.uk/guidance/ng69/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional. Anorexia nervosa (Attia, Walsh). <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/feeding-and-eating-disorders/anorexia-nervosa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Bulimia nervosa. Full review Aug 2025. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/feeding-and-eating-disorders/bulimia-nervosa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG69", "<span class='pass'>Read</span>", "Recommendations"], ["Merck AN/BN", "<span class='pass'>Read</span>", "2025–26"], ["MEED risk thresholds", "<span class='unv'>Not read</span>", "Only NICE examples used"], ["Drug doses", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
