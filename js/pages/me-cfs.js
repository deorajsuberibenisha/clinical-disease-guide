/* ME/CFS — myalgic encephalomyelitis / chronic fatigue syndrome. NEW disease (batch N-37, 5 Dec 2026).
   Sources read directly: NICE NG206 (2021, full text: 1.2.2 suspect when ALL of debilitating fatigue worsened by activity, post-exertional
   malaise, unrefreshing sleep, cognitive difficulties for ≥ 6 weeks in adults / 4 weeks in children, with reduced function and no other
   explanation; 1.2.3 assessment and tests — urinalysis, FBC, U&E, LFT, TFT, ESR or plasma viscosity, CRP, calcium and phosphate, HbA1c,
   ferritin, coeliac screen, CK; 1.3.1 do not 'push through'; 1.4.1 diagnose at 3 months; 1.11.14 do not offer exercise as a cure,
   generalised exercise programmes or graded exercise therapy; 1.12.1 rest periods; 1.12.15 no medicine or supplement cures ME/CFS;
   1.12.17 people may be intolerant of drugs — start lower; 1.12.21 nausea — fluids, small regular meals; 1.12.28 CBT supportive, not
   curative); Merck Manual Professional — Chronic fatigue syndrome (2026: IOM 2015 criteria — substantial reduction in activity > 6 months
   with fatigue, post-exertional malaise, unrefreshing sleep plus cognitive impairment or orthostatic intolerance; baseline tests FBC,
   electrolytes, BUN, creatinine, ESR, TSH; avoid unproven treatments; CBT/graded exercise helped in some studies but not others; treat
   depression, sleep, pain — pregabalin, duloxetine, amitriptyline, gabapentin). Bhutan: STG 2024 no section. NEML 2025: amitriptyline,
   gabapentin; no duloxetine, pregabalin, fludrocortisone. */
registerPage({
id: "me-cfs",
title: "ME/CFS — Chronic Fatigue Syndrome",
subtitle: "A long-term illness of disabling fatigue that gets worse after effort (post-exertional malaise), unrefreshing sleep and 'brain fog'. Exclude other causes with simple tests, believe the patient, and teach energy management. No drug cures it, and graded exercise therapy is no longer recommended",
age: "Adults and children", specs: ["medicine", "neuro", "rehab", "paeds"],
keywords: ["ME/CFS", "chronic fatigue syndrome", "myalgic encephalomyelitis", "CFS", "post-exertional malaise", "PEM", "tiredness all the time", "chronic fatigue", "brain fog", "energy management", "pacing", "graded exercise therapy", "SEID", "systemic exertion intolerance disease", "fatigue after infection", "long covid fatigue"],
related: ["fibromyalgia-adult", "depression-adult", "anxiety-adult", "insomnia-adult", "thyroid-adult", "anaemia-adult", "coeliac-malabsorption", "covid-19", "syncope-adult", "dm-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ME/CFS is a real, complex, long-term illness. Its key feature is <b>post-exertional malaise</b>: symptoms get worse after physical, mental or emotional effort, often a day or two later, and recovery takes days or longer (NICE NG206).${r(1)}</p>
<div class="glance">
<div><h4>Suspect (NICE)</h4><p>All four — fatigue worse with activity, post-exertional malaise, unrefreshing sleep, cognitive difficulty — for ≥ 6 weeks (adults) or 4 weeks (children), with reduced function.</p></div>
<div><h4>Diagnose</h4><p>Symptoms persisting <b>3 months</b> and not explained by another condition (NICE). IOM/Merck: > 6 months.</p></div>
<div><h4>Tests</h4><p>To exclude other causes: urine dip, FBC, U&E, LFT, TFT, ESR/CRP, calcium, phosphate, HbA1c, ferritin, coeliac, CK.</p></div>
<div><h4>Energy management</h4><p>Stay within the energy you have; do not 'push through'; plan rest periods (NICE).</p></div>
<div><h4>Do not</h4><p>Offer graded exercise therapy or exercise as a cure; promise any medicine or supplement as a cure (NICE).</p></div>
<div><h4>Treat symptoms</h4><p>Sleep, pain, mood, orthostatic intolerance, nausea — start drugs at lower doses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no ME/CFS section. All screening tests in NICE 1.2.3 except coeliac serology and CK may be limited outside referral hospitals — do what is available and refer if needed. NEML 2025 has <b>amitriptyline</b> and <b>gabapentin</b> for pain and sleep; duloxetine and pregabalin are not on the NEML. In Bhutan, also rule out anaemia, hypothyroidism, TB, HIV, hepatitis, depression and alcohol use before labelling ME/CFS. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Definitions", html: `
${tbl(["Criteria", "Core requirements"], [
["NICE NG206 (2021)", "All 4: debilitating fatigue worsened by activity and not relieved by rest; post-exertional malaise; unrefreshing sleep or sleep disturbance; cognitive difficulties. Suspect at 6 weeks (adults) / 4 weeks (children); diagnose at 3 months"],
["IOM 2015 (in Merck)", "Substantial reduction in activity for > 6 months with profound fatigue, post-exertional malaise, unrefreshing sleep, PLUS cognitive impairment or orthostatic intolerance"]])}
<p>Onset often follows an infection, but no single cause has been proven. Severity ranges from mild (working with effort) to very severe (bed-bound, needing help with all care).${r(1)}${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Post-exertional malaise cycle", [F.s("Activity beyond the person's energy limit (physical, mental, emotional)"), F.a, F.e("Delayed worsening — hours to days later"), F.a, F.e("Prolonged recovery: days, weeks or longer"), F.a, F.e("'Boom and bust' if activity is pushed on good days")])}
<p>The biology is not fully understood; immune, autonomic and metabolic changes have been described. It is not deconditioning or 'fear of exercise' — NICE rejects programmes based on those theories.${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE NG206 2021", "Merck 2026", "This guide"], [
["Duration", "Suspect 6 weeks, diagnose 3 months", "> 6 months (IOM)", "Use NICE: early support matters"],
["Graded exercise therapy", "Do not offer", "Helped in some studies, not others", "Do not offer GET; physiotherapy only within energy limits"],
["CBT", "Supportive only, not curative", "Helped in some studies", "Offer as support for coping, not as cure"],
["Drugs", "None cures; treat symptoms; start low", "Treat depression, sleep, pain", "Agree"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Domain", "Features"], [
["Fatigue", "Debilitating, out of proportion, not relieved by rest"],
["Post-exertional malaise", "Delayed, disproportionate, prolonged worsening after effort"],
["Sleep", "Unrefreshing, broken or shallow, hypersomnia; flu-like and stiff on waking"],
["Cognition", "'Brain fog': word-finding, slowed responses, short-term memory, concentration"],
["Other common", "Orthostatic intolerance (dizziness on standing), pain, headache, sore throat, tender glands, sensitivity to light, noise, food or drugs, nausea"]])}
<p>Examination is usually normal. Check lying and standing pulse and BP for orthostatic intolerance, lymph nodes, thyroid, signs of anaemia and weight.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue / test"], [
["Anaemia, iron deficiency", "FBC, ferritin"],
["Hypothyroidism", "TSH"],
["Diabetes, kidney or liver disease", "HbA1c, U&E, LFT, urine dip"],
["Coeliac disease", "Coeliac serology"],
["Inflammatory disease, cancer", "ESR/CRP, weight loss, night sweats"],
["Myositis, myopathy", "CK, proximal weakness"],
["Depression", "Low mood and loss of pleasure; post-exertional malaise is not a feature; both can co-exist"],
["Sleep apnoea", "Snoring, witnessed apnoeas"],
["Chronic infection (TB, HIV, hepatitis)", "Risk history; test as indicated"],
["Medicines, alcohol", "Sedatives, beta-blockers, antihistamines"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>NICE 1.2.3 lists tests to exclude other diagnoses (use judgement for more):${r(1)}</p>
${tbl(["Test", "Looks for"], [
["Urinalysis (protein, blood, glucose)", "Kidney disease, diabetes"],
["FBC, ferritin", "Anaemia, iron deficiency"],
["Urea and electrolytes, calcium, phosphate", "Kidney, metabolic causes"],
["Liver function", "Liver disease"],
["Thyroid function", "Hypothyroidism"],
["ESR or plasma viscosity, CRP", "Inflammation, infection, cancer"],
["HbA1c", "Diabetes"],
["Coeliac screen", "Coeliac disease"],
["Creatine kinase", "Muscle disease"]])}
<p>No test confirms ME/CFS. Normal results support, but do not make, the diagnosis.</p>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Tick the NICE symptoms and enter the duration.</p>
<div class="calc" data-calc="mecfscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Believe and explain.</b> Acknowledge the illness; give written information.${r(1)}</li>
<li><b>Advice while suspected</b> (NICE 1.3.1): do not use more energy than you have; do not 'push through'; rest and convalesce as needed.</li>
<li><b>Energy management</b>: find the person's energy envelope, plan activity and rest, avoid boom-and-bust. Rest periods are part of all management (NICE 1.12.1).</li>
<li><b>Physical activity</b>: only with an ME/CFS-experienced physiotherapist, starting below the current limit and adjusted to symptoms. <b>No</b> graded exercise therapy or generalised exercise programme (NICE 1.11.14).</li>
<li><b>Sleep</b>: personalised sleep advice (regular routine, wind-down).</li>
<li><b>Pain, mood, orthostatic intolerance</b>: treat as for other people, starting at lower doses; orthostatic drugs only with expert input (NICE 1.12.10).</li>
<li><b>Nausea and diet</b>: keep fluids up, small regular meals; dietitian if weight loss (NICE 1.12.21–22).</li>
<li><b>CBT</b>: may help coping, not curative (NICE 1.12.28).</li>
<li><b>Work and school</b>: flexible adjustments; letters for employers and schools.</li>
<li>Refer adults to an ME/CFS specialist service where it exists; children to a paediatrician (NICE).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
<p><b>No medicine or supplement cures ME/CFS</b> (NICE 1.12.15). Drugs treat symptoms; people with ME/CFS may be more intolerant of medicines, so start lower than usual and increase slowly (NICE 1.12.17).${r(1)}</p>
${tbl(["Medicine", "Use (Merck)", "Notes"], [
[dr("amitriptyline"), "Sleep and pain", "Low dose at night; sedation, dry mouth, orthostatic dizziness"],
[dr("gabapentin"), "Neuropathic-type pain", "Drowsiness, dizziness"],
["Duloxetine (not NEML)", "Pain, depression", "Nausea"],
["Pregabalin (not NEML)", "Pain", "Drowsiness, weight gain"],
[dr("paracetamol"), "Headache, muscle pain", "Avoid medication-overuse headache"]])}
<p>Doses: see each drug card; no ME/CFS-specific doses were given in the sources read.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children and young people", "Suspect after 4 weeks; refer to a paediatrician; work with the school for flexible attendance (NICE)"],
["Severe / very severe", "Bed-bound; check pressure areas, nutrition, contractures, sensory sensitivity — reduce light and noise (NICE 1.12.6)"],
["Pregnancy", "Review all medicines; symptoms may change"],
["After COVID-19 or other infection", "Overlap with post-COVID condition; same energy principles"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Student exhausted for 2 months after glandular fever, crashes after exams", "Suspect ME/CFS; NICE tests; energy management; school adjustments"],
["Relatives say 'just exercise more'", "Explain post-exertional malaise; NICE advises against graded exercise"],
["Fatigue with low mood", "Treat depression; consider both diagnoses — they can co-exist"],
["Fatigue with dizziness on standing", "Lying/standing BP and pulse; fluids; expert advice before drugs"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Loss of work, schooling and income</li><li>Social isolation, depression</li><li>Deconditioning and contractures in severe disease</li><li>Malnutrition, pressure ulcers in very severe disease</li><li>Harm from unproven treatments</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review at least yearly in primary care (NICE 1.15), sooner if new symptoms. New or changing symptoms need fresh assessment — do not assume everything is ME/CFS. Plan for flare-ups: reduce activity to within limits, then set a new baseline (NICE 1.11.15).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "How people describe post-exertional malaise", src: "images/pem-experiences.jpg", mod: "Chart", ctx: "Qualitative study of people with ME/CFS (NIH, Stussman et al. 2020)", loc: "—", find: "Patient-reported features, unpredictability (minor triggers, immediate or delayed onset, recovery over days to weeks), consequences, coping by pacing, and outcomes", interp: "Post-exertional malaise is unpredictable and limiting; patients cope by pacing — matching NICE energy-management advice", by: "Barbara Stussman, Ashley Williams, Joseph Snow, et al.", page: "https://commons.wikimedia.org/wiki/File:Experiences_of_Post-exertional_Malaise.jpg", lic: "CC BY 4.0" })}
<p>The diagnosis is clinical and examination is usually normal.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ME/CFS", [F.s("Fatigue with reduced function"), F.a, F.d("All 4 NICE symptoms ≥ 6 weeks (adult) / 4 weeks (child)?"), F.a, F.b([["No", F.e("Look for other causes; review")], ["Yes", F.e("Suspect ME/CFS: NICE tests; energy advice; no push-through")]]), F.a, F.d("Still present at 3 months, no other cause?"), F.a, F.ok("Diagnose ME/CFS: care plan, energy management, symptom treatment, specialist referral")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing graded exercise", "Can worsen symptoms", "NICE 1.11.14"],
["Calling it 'all in the mind'", "Loss of trust, harm", "Believe and explain"],
["Full-dose drugs", "Drug intolerance", "Start low (NICE 1.12.17)"],
["Labelling too early without tests", "Missed anaemia, thyroid, cancer", "NICE 1.2.3 tests"],
["Attributing every new symptom to ME/CFS", "Missed new disease", "Re-assess new symptoms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core feature of ME/CFS?", "Post-exertional malaise: delayed, disproportionate, prolonged worsening after effort.")}
${qa("Intern/MO", "When can ME/CFS be diagnosed (NICE)?", "When the 4 core symptoms have persisted 3 months without another explanation.")}
${qa("Intern/MO", "Is graded exercise therapy recommended?", "No — NICE 2021 says do not offer it.")}
${qa("Specialist", "Two IOM features of which at least one is needed besides the core three?", "Cognitive impairment or orthostatic intolerance.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Institute for Health and Care Excellence. Myalgic encephalomyelitis (or encephalopathy)/chronic fatigue syndrome: diagnosis and management (NG206). 2021. <a href="https://www.nice.org.uk/guidance/ng206" target="_blank" rel="noopener">nice.org.uk/guidance/ng206</a></li>
<li id="ref-2">Chronic fatigue syndrome. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/special-subjects/chronic-fatigue-syndrome/chronic-fatigue-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE NG206", "<span class='pass'>Read directly</span>", "Full text: 1.2–1.15"],
["Merck 2026", "<span class='pass'>Read directly</span>", "IOM criteria, tests, treatment"],
["Drug doses", "<span class='pass'>None given</span>", "Refers to drug cards; no ME/CFS-specific doses in sources"],
["Bhutan-specific causes list", "<span class='unv'>Not read</span>", "Local practice judgement"],
["DOIs", "<span class='pass'>None needed</span>", "Guideline and Merck links"],
["Calculator", "<span class='pass'>Tested</span>", "mecfscheck"]], "qc")}` }
]
});
