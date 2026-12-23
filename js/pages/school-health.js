/* School health: screening and health services for school-age children — NEW (batch N-269, 22 Dec 2026). Related: adolescent-health, refractive-error, hearing-loss, dental-caries, worms-child, anaemia-child, hpv-vaccination, bullying-child, growth-monitoring, wash-hygiene. Sources: no search run for this topic this batch — content recalled from WHO/UNESCO Global Standards for Health Promoting Schools (2021), WHO guideline on preventive chemotherapy for STH (2017), WHO weekly iron–folic acid supplementation in menstruating women/adolescent girls (2011), WHO HPV position paper (2022: 1–2 doses, 9–14 years), WHO physical activity guidelines (2020), UKHSA exclusion guidance, marked. Calculator: schoolhealthcalc. */
registerPage({
id: "school-health",
title: "School health: screening and health services for school-age children",
subtitle: "Schools reach most children aged 5–18 and are a powerful platform for health promotion, prevention and early detection. WHO Health Promoting Schools (Global Standards, 2021) and the UNESCO/WHO \"Making every school a health-promoting school\" initiative cover policy, curriculum, environment (WASH, safety), and links with health services. Core school health services (recalled; adapt to national programme): Screening: Vision (visual acuity; refer if worse than 6/9 or 6/12, or a 2-line difference between eyes); glasses for refractive error improve learning; Hearing (screen at school entry); Oral health (caries, fluoride varnish, sealants, supervised toothbrushing); Growth (BMI-for-age: thinness, overweight; stunting); Anaemia (where prevalent: weekly iron–folic acid for adolescent girls, WHO); BP for at-risk children; scoliosis screening is not universally recommended; Deworming: albendazole or mebendazole once or twice a year where soil-transmitted helminth prevalence is 20% or more (WHO); Immunisation: school-entry checks, HPV vaccine for girls (and boys) aged 9–14, Td boosters; Mental health: social-emotional learning, anti-bullying, recognising depression, anxiety, self-harm and substance use; referral pathways; Sexual and reproductive health education (age-appropriate, comprehensive); Nutrition: school meals, limit sugary drinks and junk food, healthy canteens; Physical activity: at least 60 minutes daily; Injury prevention: road safety, playground safety, drowning prevention; Chronic conditions in school: individual healthcare plans for asthma (reliever inhaler access), epilepsy (rescue medicine plan), type 1 diabetes (glucose checks, insulin, hypoglycaemia treatment), anaphylaxis (adrenaline auto-injectors), and inclusion of children with disabilities; First aid training; outbreak control (exclusion periods for infections, hand hygiene); Menstrual health (WASH facilities, products, education);",
age: "School-age children and adolescents (5–18 years)", specs: ["ph","paeds"],
keywords: ["school health","health promoting schools WHO","school vision screening","school hearing screening","school deworming albendazole","weekly iron folic acid adolescent girls","school HPV vaccination","school mental health anti-bullying","individual healthcare plan asthma diabetes epilepsy school","school meals nutrition","menstrual hygiene school","exclusion periods infections school"],
related: ["adolescent-health","refractive-error","hearing-loss","dental-caries","worms-child","anaemia-child","hpv-vaccination","bullying-child","growth-monitoring","wash-hygiene"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">School health services: vision, hearing, oral and growth screening; deworming where STH ≥ 20%; weekly iron–folic acid for adolescent girls where anaemia is common; HPV and catch-up vaccines; mental health and anti-bullying; healthy food and 60 min daily activity; individual plans for asthma, epilepsy, diabetes and anaphylaxis; WASH and menstrual health.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Eyes, ears, teeth.</p></div>
<div><h4>Deworm</h4><p>If STH ≥ 20%.</p></div>
<div><h4>Girls</h4><p>Weekly IFA.</p></div>
<div><h4>HPV</h4><p>9–14 y.</p></div>
<div><h4>Plans</h4><p>Asthma, T1D, epilepsy.</p></div>
<div><h4>Mind</h4><p>Anti-bullying.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's School Health Programme (MoH/MoE) delivers health screening, deworming, weekly iron–folic acid, HPV vaccination (girls since 2010; check current eligibility for boys) and school health coordinators in every school; boarding schools need extra attention to nutrition, outbreaks and mental health ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Healthy children learn better ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Not applicable — public health platform.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of universal screening (scoliosis, BP); deworming frequency.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Common findings: refractive error, caries, anaemia, worms, underweight/overweight, mental health problems.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Snellen/tumbling E chart, audiometry/whisper, dental exam, BMI-for-age, Hb (targeted).</li></ul>
` },

{ id: "staging", title: "School health checklist", html: `
<p>Enter age and findings: the tool lists due services and referrals.</p>
<div class="calc" data-calc="schoolhealthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Screen, refer, treat, promote.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("albendazole")}; iron–folic acid weekly; fluoride varnish; HPV vaccine; emergency medicines per care plans.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with disabilities: inclusive education, support.</li><li>Boarding students: outbreaks, homesickness, nutrition.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Class 3 child squinting at board, 6/18", "Refer for refraction, glasses"],["Student with T1D at camp", "Care plan, glucose kit, trained staff"],["Rumours stopping HPV vaccination", "Community/teacher engagement, facts"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed problems harm learning and health.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual screening cycle; referral tracking.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("School health visit", [F.s("Screen vision, hearing, teeth, growth"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("Refer + track")], ["No", F.e("Promotion, deworming, vaccines")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening without referral tracking", "No benefit", "Follow up referrals"],["No asthma reliever at school", "Fatal attacks", "Care plan, access"],["Ignoring mental health", "Missed self-harm", "Teacher training"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Deworming threshold?", "STH prevalence ≥ 20%.")}
${qa("Intern/MO", "HPV age?", "9–14 years.")}
${qa("Specialist", "Weekly IFA target group?", "Menstruating adolescent girls.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO/UNESCO. Global standards for health-promoting schools (2021) (recalled, not searched). <a href="https://www.who.int/publications/i/item/9789240025059" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Preventive chemotherapy to control STH (2017) (recalled). <a href="https://www.who.int/publications/i/item/9789241550116" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO. Weekly iron and folic acid supplementation (2011) (recalled). <a href="https://www.who.int/publications/i/item/9789241502023" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Services, thresholds, schedules", "<span class='warn'>Recalled</span>", "Not searched — check national programme"],["Calculator", "<span class='pass'>Tested</span>", "schoolhealthcalc"]], "qc")}
` }
]
});
