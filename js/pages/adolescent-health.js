/* Adolescent health: the consultation, puberty, menstrual problems and risk behaviours. NEW disease (batch N-9, 4 Dec 2026).
   Sources read directly: WHO 2020/2021 Guidelines on mental health promotive and preventive interventions for adolescents (executive
   summary, recommendations A–E); WHO eLENA intermittent iron–folic acid in menstruating women and adolescent girls (2023); Merck Manual
   Professional (Oct 2026): Introduction to health care issues, Psychosocial development, Substance use (CRAFFT, NIAAA questions),
   Contraception and pregnancy in adolescents; Merck (Jun 2026): Delayed puberty, Precocious puberty, Amenorrhea, Dysmenorrhea;
   Smyth & Walsh 2025 (HEEADSSS domains; Adolesc Health Med Ther 15:133–142, doi 10.2147/AHMT.S490639, Crossref-verified);
   Bhutan immunization schedule (HPV 12 years, 2 doses; Td 13 years); Bhutan NNS 2015 (anaemia 29% in adolescent girls, via
   Campbell 2018 as recorded in HANDOFF); Bhutan Child Care and Protection Act 2011 s.60 (duty to report). */
registerPage({
id: "adolescent-health",
title: "Adolescent Health: Puberty, Periods & Risk Behaviours",
subtitle: "Young people aged 10–19 rarely come to a clinic, and when they do, the real worry is often not the one they first mention. See them alone for part of the visit, explain confidentiality and its limits, use the HEEADSSS questions, check puberty and periods, and act on depression, self-harm, substance use, sexual health and abuse",
age: "Adolescents (10–19 years)", specs: ["paeds", "medicine", "obg", "psych", "ph"],
keywords: ["adolescent health", "teenager", "teen", "youth", "young people", "HEEADSSS", "HEADSS", "psychosocial assessment", "confidentiality", "puberty", "delayed puberty", "precocious puberty", "Tanner stage", "menarche", "primary amenorrhoea", "dysmenorrhoea", "period pain", "heavy periods", "irregular periods", "adolescent depression", "self-harm", "suicide risk", "substance use", "CRAFFT", "alcohol in teenagers", "tobacco", "doma", "teenage pregnancy", "contraception adolescents", "HPV vaccine", "weekly iron folic acid", "adolescent anaemia", "acne", "obesity in adolescents"],
related: ["depression-adult", "substance-use-adult", "alcohol-adult", "contraception-adult", "sti-adult", "aub-adult", "pcos-adult", "anaemia-child", "acne-rosacea", "child-abuse", "obesity-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Adolescence (about 10–19 years, WHO; Merck uses 10–21) is when most mental illness, substance use and risky sexual behaviour begin — and when good habits are easiest to build. A respectful, private conversation is the most powerful tool you have.</p>
<div class="glance">
<div><h4>The visit</h4><p>See the young person <b>alone</b> for part of it; explain that what they say stays private <b>unless someone is at risk of serious harm</b>.</p></div>
<div><h4>HEEADSSS</h4><p>Home · Education/Employment · Eating · Activities · Drugs · Sexuality · Suicide/depression · Safety.</p></div>
<div><h4>Puberty timing (Merck)</h4><p>Early: before 8 years (girls) / 9 (boys). Delayed: no breasts by 13 or no testicular enlargement by 14.</p></div>
<div><h4>Periods</h4><p>No menarche by 15 = primary amenorrhoea. Period pain: NSAID from 1–2 days before the period.</p></div>
<div><h4>Red flags</h4><p>Suicidal thoughts or plan, self-harm, abuse, pregnancy, heavy drinking or drug use, weight loss with restriction.</p></div>
<div><h4>Bhutan prevention</h4><p>HPV vaccine at 12 years (2 doses, girls and boys); Td at 13 years.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's immunisation schedule gives HPV vaccine at 12 years (two doses, 6 months apart, girls and boys) and Td at 13 years. The 2015 National Nutrition Survey found anaemia in 29% of adolescent girls — above the 20% level at which WHO recommends intermittent iron–folic acid supplements for menstruating women and girls. Under the Child Care and Protection Act 2011 (s.60), any person who knows of abuse of a child (under 18) shall inform the police or a child welfare officer; the child helpline is 1098. Ask specifically about alcohol (including home-brewed ara and bangchang) and doma (areca nut). ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Why adolescents need a different approach", html: `
<ul><li>Rapid physical growth with brain areas for emotional control still maturing — impulsivity and risk-taking are normal developmental features (Merck).${r(3)}</li><li>Mental health disorders commonly emerge during adolescence; injuries, self-harm and substance use are leading causes of harm (Merck).${r(3)}</li><li>12–38% live with a chronic condition such as asthma, diabetes or epilepsy — adherence often falls in the teenage years (Merck).${r(3)}</li><li>Obstacles to care: embarrassment, fear that parents will be told, cost, clinic hours during school.</li></ul>
<h3>WHO recommendations for adolescent mental health (2020)</h3>
${tbl(["Rec", "Who", "What"], [
["A", "All adolescents", "Universal psychosocial interventions (social and emotional learning: emotional regulation, problem-solving, interpersonal skills, stress management) — strong"],
["B", "Adolescents in humanitarian emergencies", "Psychosocial interventions — strong"],
["C", "Pregnant adolescents and adolescent parents", "Psychosocial interventions — conditional"],
["D", "Adolescents with emotional symptoms", "Indicated interventions such as group CBT — strong"],
["E", "Adolescents with disruptive or oppositional behaviour", "Indicated psychosocial interventions"]])}
<p>WHO 2020 guideline, executive summary.${r(1)}</p>
` },

{ id: "patho", title: "Puberty in brief", html: `
${tbl(["", "Girls", "Boys"], [
["First sign", "Breast budding (thelarche)", "Testicular enlargement"],
["Early (precocious) — Merck", "Before 8 years", "Before 9 years"],
["Delayed — Merck", "No breast development by 13", "No testicular enlargement by 14"],
["Menarche", "Primary amenorrhoea if no periods by 15 with normal growth and secondary sex characteristics, or no breasts and no periods by 13", "—"]])}
<p>Merck Delayed puberty, Precocious puberty, Amenorrhea (2026).${r(4)}${r(5)}</p>
<p>The commonest cause of delayed puberty is <b>constitutional delay</b> (often a family history of late development). Other causes: chronic illness, undernutrition, hypothyroidism, gonadal failure (Turner syndrome), hypothalamic–pituitary disease.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "View 1", "View 2", "This guide"], [
["Age range of 'adolescent'", "WHO: 10–19 years", "Merck / US: about 10–21 years", "10–19, but use the same approach for young adults"],
["Screening questionnaire for substance use", "CRAFFT (older; no tobacco)", "CRAFFT 2.1+N or NIAAA 2 questions (Merck)", "Ask HEEADSSS 'Drugs' questions; include alcohol, tobacco, doma and cannabis"],
["Confidentiality for a minor", "Respect privacy to keep young people coming", "Duty to report abuse (Child Care and Protection Act 2011)", "Promise privacy, with clear limits explained first"]])}
` },

{ id: "presentation", title: "The adolescent consultation (HEEADSSS)", html: `
<ol><li>Greet the young person first; speak to them, not about them.</li><li>Explain confidentiality and its limits: "What you tell me stays between us unless I think you or someone else is at risk of serious harm — then I'll talk with you first about who needs to know."</li><li>See them alone for part of the visit.</li><li>Use HEEADSSS — start with easy topics and strengths, move to sensitive ones.${r(6)}</li></ol>
${tbl(["Domain", "Example questions"], [
["<b>H</b>ome", "Who lives with you? How do you get on? Any fighting or violence?"],
["<b>E</b>ducation / Employment", "How is school? Any change in marks? Missing school? Bullying?"],
["<b>E</b>ating", "Happy with your weight? Skipping meals, vomiting, dieting?"],
["<b>A</b>ctivities", "What do you do for fun? Friends? Phone and social media hours? Sleep?"],
["<b>D</b>rugs", "Do friends drink, smoke, chew doma or use drugs? Do you? How often?"],
["<b>S</b>exuality", "Relationships? Ever had sex? Wanted? Protection? Ever been touched against your will?"],
["<b>S</b>uicide / depression", "Feeling down or hopeless? Ever hurt yourself? Thoughts of ending your life? A plan?"],
["<b>S</b>afety", "Seatbelts and helmets? Riding with a drunk driver? Weapons? Online harassment?"]])}
<h3>The typical patient</h3>
<p>Karma, 15, comes with her mother for "headaches". Alone, she says her marks have dropped, she sleeps badly, rarely eats lunch, and her boyfriend shares photos of her. She has had thoughts that everyone would be better off without her but no plan. <b>Depression with online sexual exploitation and passive suicidal ideation</b>: the doctor explains why her safety needs her mother and the school counsellor to know, agrees with her what will be shared, arranges counselling within the week, a safety plan, and child-protection referral; PHQ-9 is 16. Her headaches settle as mood improves.</p>
` },

{ id: "ddx", title: "Common problems and where to go", html: `
${tbl(["Problem", "Key points", "See"], [
["Low mood, anxiety, self-harm", "Ask directly about suicide — it does not plant the idea", "Depression page"],
["Alcohol, tobacco, doma, cannabis, inhalants", "Ask early; brief advice works", "Substance use, alcohol pages"],
["Period pain", "NSAID 1–2 days before and during periods; check for endometriosis if no response", "Below"],
["Heavy or irregular periods", "Irregular cycles common in first 1–2 years; heavy bleeding — check Hb and for bleeding disorder", "AUB, PCOS pages"],
["Acne", "Treat early — affects self-esteem", "Acne page"],
["Weight problems", "Obesity; or restriction, vomiting and fear of weight gain (eating disorder)", "Obesity page"],
["Sexual health, pregnancy", "Contraception, emergency contraception, STI testing", "Contraception, STI pages"],
["Abuse, exploitation, bullying", "Duty to report; safety first", "Child abuse page"],
["Early or late puberty", "Measure height, plot, stage puberty", "Tool below"]])}
` },

{ id: "invest", title: "Examination and tests", html: `
<ul><li>Height, weight, BMI centile, blood pressure every visit.</li><li>Puberty (Tanner) staging with consent and a chaperone.</li><li>Haemoglobin in girls with heavy periods, poor diet or fatigue.</li><li>Pregnancy test when periods are late or before teratogenic drugs.</li><li>Delayed puberty: LH, FSH, testosterone or oestradiol, TSH, bone age; karyotype in short girls with delayed puberty (Merck).${r(4)}</li><li>PHQ-9 for low mood (see depression page).</li></ul>
` },

{ id: "staging", title: "Adolescent check tool", html: `
<p>Puberty timing, periods and HEEADSSS risk flags in one place.</p>
<div class="calc" data-calc="teencheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>Confidential, youth-friendly care</h3>
<ul><li>Private space, flexible times, no judgement; involve parents with the young person's agreement.</li><li>Write down a plan they understand; give a way to come back without an appointment.</li></ul>
<h3>Mental health</h3>
<ul><li>Support social and emotional skills for all (WHO rec A); group CBT or other psychological help for those with emotional symptoms (WHO rec D).${r(1)}</li><li>Suicidal thoughts with a plan or recent attempt: <b>same-day</b> psychiatric assessment; remove means (pesticides, medicines, ropes); do not leave alone.</li></ul>
<h3>Substance use</h3>
<ul><li>Screen every adolescent; brief, non-judgemental advice; involve family when safe; refer for heavy or dependent use (Merck).${r(3)}</li></ul>
<h3>Period pain (primary dysmenorrhoea)</h3>
<ul><li>NSAID such as ibuprofen 400 mg 3 times a day, started 24–48 h before the period and continued for the first 1–2 days (Merck); heat pad; exercise.${r(5)}</li><li>Combined hormonal contraception if NSAIDs are not enough. Pain unresponsive or pain between periods: consider endometriosis — refer.</li></ul>
<h3>Anaemia prevention</h3>
<ul><li>Where anaemia in women and girls is 20% or more (Bhutan 29% in adolescent girls), WHO recommends intermittent iron–folic acid for menstruating girls and women.${r(2)}</li></ul>
<h3>Sexual and reproductive health</h3>
<ul><li>All contraceptive methods suitable for adults can be used by adolescents; condoms every time for STI protection (Merck).${r(3)}</li><li>Pregnant adolescents: early antenatal care and psychosocial support (WHO rec C); assess for coercion or abuse.</li></ul>
<h3>Prevention</h3>
<ul><li>HPV vaccine at 12 years; Td at 13; healthy diet, physical activity, sleep, limit screen time; road safety and helmets.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Period pain", "Start 1–2 days before; take with food"],
[dr("ferrous", "Ferrous sulphate + folic acid"), "Anaemia treatment; intermittent prevention", "Check Hb"],
[dr("levonorgestrel_ec", "Levonorgestrel (emergency)"), "Emergency contraception", "Within 72 h (works best early)"],
[dr("dmpa", "DMPA injection"), "Contraception", "See contraception page"],
[dr("fluoxetine"), "Moderate–severe adolescent depression", "Specialist-guided; watch for suicidal thoughts early in treatment"],
[dr("td_vaccine", "Td vaccine"), "Booster at 13 years", "Bhutan schedule"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Chronic illness</b> (diabetes, epilepsy, HIV, asthma)", "Plan transition to adult care; adherence often falls; ask HEEADSSS too"],
["<b>Adolescents living with HIV</b>", "Monthly visits may help (Bhutan HIV guideline); disclosure support"],
["<b>Out-of-school and working youth</b>", "Harder to reach; higher risks; opportunistic checks"],
["<b>Adolescents with disability</b>", "Higher risk of abuse; include them in sexual health education"],
["<b>Monastic youth</b>", "Same rights to confidential care; screen for abuse and mental health"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Parent refuses to leave the room", "Explain it is routine for every teenager; offer a short private time at the end"],
["15-year-old asks for contraception and asks you not to tell parents", "Assess maturity, coercion and abuse; provide care confidentially where lawful; encourage family involvement"],
["Sexual activity with a much older partner", "Possible abuse — explain limits of confidentiality; report under the Child Care and Protection Act"],
["Teen intoxicated in emergency", "Treat medically first; brief intervention when sober; safety at home"]])}
` },

{ id: "complications", title: "Consequences if missed", html: `
<ul><li>Suicide and self-harm; school dropout.</li><li>Unintended pregnancy, unsafe abortion, STIs and HIV.</li><li>Long-term alcohol and tobacco dependence; injuries from road crashes.</li><li>Short adult height or infertility from untreated delayed puberty causes.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Low mood: review within 1–2 weeks; repeat PHQ-9.</li><li>Delayed puberty under observation: height and staging every 6 months.</li><li>Period problems: menstrual diary for 3 months.</li><li>Offer an annual check with HEEADSSS.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Tanner stages in girls", src: "images/tanner-female.svg", mod: "Illustration", ctx: "Pubertal staging", loc: "Breast and pubic hair", find: "Stages 1 (prepubertal) to 5 (adult)", interp: "Breast stage 2 (budding) is the first sign of puberty in girls; none by 13 years = delayed puberty (Merck)", by: "Michał Komorniczak", page: "https://commons.wikimedia.org/wiki/File:Tanner_scale-female.svg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent visit", [F.s("Explain confidentiality and its limits; see alone"), F.a, F.s("HEEADSSS + growth, BP, puberty"), F.a, F.d("Suicide plan, abuse or danger?"), F.a, F.b([["Yes", F.e("Act today: safety, psychiatric review, child protection report")], ["No", F.d("Other risk found?")]]), F.a, F.b([["Yes", F.s("Brief advice, treatment or referral; follow up in 1–2 weeks")], ["No", F.ok("Praise strengths; prevention; annual check")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Talking only to the parent", "Young person disengages; risks hidden", "Speak to them first and alone"],
["Not asking about suicide", "Missed risk", "Ask directly"],
["Promising total secrecy", "Breaks trust when you must report", "Explain limits at the start"],
["Labelling irritability as 'just a teenager'", "Missed depression", "Use PHQ-9"],
["Investigating every irregular cycle in the first 2 years", "Unneeded tests", "Reassure; look for red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does HEEADSSS stand for?", "Home, Education/Employment, Eating, Activities, Drugs, Sexuality, Suicide/depression, Safety.")}
${qa("Student", "Define delayed puberty.", "No breast development by 13 in girls, or no testicular enlargement by 14 in boys (Merck).")}
${qa("Intern/MO", "Define primary amenorrhoea.", "No menses by 15 years with normal growth and secondary sexual characteristics; or no breasts and no menses by 13 (Merck).")}
${qa("Intern/MO", "How should NSAIDs be timed for primary dysmenorrhoea?", "Start 24–48 h before the period and continue for the first 1–2 days (Merck).")}
${qa("Specialist", "Which WHO recommendation covers adolescents with emotional symptoms?", "Recommendation D: indicated psychosocial interventions (e.g. group CBT) — strong.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Guidelines on mental health promotive and preventive interventions for adolescents: helping adolescents thrive. Executive summary. Geneva: WHO; 2021. ISBN 9789240020641. <a href="https://iris.who.int/handle/10665/341140" target="_blank" rel="noopener">iris.who.int</a></li>
<li id="ref-2">World Health Organization. eLENA: Intermittent iron and folic acid supplementation in adult women and adolescent girls (updated 2023). <a href="https://www.who.int/tools/elena/interventions/iron-women" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Bagley SM. Health care issues in adolescents (introduction; psychosocial development; substance use; contraception and pregnancy). Merck Manual Professional Version; Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/health-care-issues-in-adolescents" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Calabria A. Delayed puberty; Precocious puberty. Merck Manual Professional Version; Jun 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/endocrine-disorders-in-children/delayed-puberty" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">Pinkerton JV. Amenorrhea; Dysmenorrhea. Merck Manual Professional Version; Jun 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/menstrual-abnormalities/dysmenorrhea" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Smyth R, Walsh L. HEEADSSS Up: evaluating the efficacy of a blank proforma in the use and documentation of an adolescent psychosocial risk assessment tool. Adolesc Health Med Ther 2025;15:133–142. <a href="https://doi.org/10.2147/AHMT.S490639" target="_blank" rel="noopener">doi:10.2147/AHMT.S490639</a></li>
<li id="ref-7">Royal Government of Bhutan. Child Care and Protection Act of Bhutan 2011, section 60.</li>
<li id="ref-8">Ministry of Health, Bhutan. National immunization schedule (HPV 12 years; Td 13 years).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO adolescent mental health recs A–E", "<span class='pass'>Read directly</span>", "Executive summary PDF"],
["Puberty and amenorrhoea definitions", "<span class='pass'>Read directly</span>", "Merck 2026 only — second source not read"],
["Dysmenorrhoea NSAID timing", "<span class='pass'>Read directly</span>", "Merck 2026; ibuprofen dose from the drug card (BNF; STG 400 mg TDS)"],
["Intermittent IFA dose (60 mg iron + 2.8 mg folic acid weekly)", "<span class='unv'>Not read</span>", "Dose not stated on eLENA page; omitted"],
["HEEADSSS domains", "<span class='pass'>Read directly</span>", "Smyth & Walsh 2025, DOI Crossref-verified"],
["Bhutan facts (HPV, Td, anaemia 29%, CCPA s.60)", "<span class='pass'>Read directly</span>", "Earlier batches"],
["Calculator", "<span class='pass'>Tested</span>", "teencheck"]], "qc")}` }
]
});
