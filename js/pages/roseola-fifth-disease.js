/* Roseola infantum and erythema infectiosum (fifth disease / parvovirus B19). NEW disease (batch N-49, 6 Dec 2026).
   Sources read directly: Bhutan STG 2024 (no section on either). Merck Manual Professional, Roseola Infantum (Oct 2026: HHV-6B, less
   often HHV-7; age 6 months–3 years; incubation about 9–10 days; fever 39.5–40.5 °C for 3–7 days; fever falls about day 4 and a
   rash appears on the chest and abdomen lasting hours to 2 days; febrile seizures may occur; PCR hard to interpret because ~1% have
   chromosomally integrated HHV-6; symptomatic care). Merck Manual Professional, Erythema Infectiosum (Oct 2026: parvovirus B19;
   incubation 4–14 days; slapped-cheek rash then lacy rash on limbs; illness 5–10 days; rash recurs with sunlight, heat, exercise;
   arthropathy in adults, especially women; transient aplastic crisis in sickle cell disease and hereditary spherocytosis; chronic anaemia
   in immunocompromised (IVIG); in pregnancy fetal death ~6% overall, up to 18% first trimester and 12% second; about half of pregnant
   women immune; IgM/IgG serology, PCR; household spread up to 50%). Dittmer FP, Guimarães CM, Peixoto AB, et al. Parvovirus B19 infection
   and pregnancy: review of the current knowledge. J Pers Med 2024;14(2):139. doi 10.3390/jpm14020139 (PMC10890458 full text read:
   infectious before symptoms, unlikely infectious once rash or joint pain appear; incubation 4–14 days, up to 3 weeks; transmission
   to fetus 17–33%, highest at 9–20 weeks; miscarriage 13% before 20 weeks vs 0.5% after; hydrops < 5–10% first trimester, ≤ 5% at
   13–20 weeks, ≤ 1% after 20 weeks; IgM from end of week 1 for ~140 days; ultrasound from infection for 8–12 weeks every 1–2 weeks;
   MCA-PSV > 1.5 MoM suggests fetal anaemia; intrauterine transfusion at 18–35 weeks; no universal screening). */
registerPage({
id: "roseola-fifth-disease",
title: "Roseola & Fifth Disease (Parvovirus B19)",
subtitle: "Two common, usually mild viral rashes of childhood. Roseola gives 3–7 days of high fever, then a pink rash just as the child gets better. Fifth disease gives bright 'slapped cheeks' then a lacy rash. Both need only comfort care — but parvovirus matters in pregnancy and in children with sickle cell or other haemolytic anaemias.",
age: "Roseola 6 months–3 years; fifth disease school-age children; pregnancy", specs: ["paeds", "derm", "obg"],
keywords: ["roseola", "roseola infantum", "exanthem subitum", "sixth disease", "HHV-6", "HHV-7", "fifth disease", "erythema infectiosum", "slapped cheek", "parvovirus B19", "parvovirus in pregnancy", "fetal hydrops", "aplastic crisis", "viral rash child", "fever then rash"],
related: ["measles-child", "viral-skin", "rash-approach", "fever-approach", "sickle-cell-disease", "haemolytic-anaemia"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Roseola (HHV-6B) and erythema infectiosum (parvovirus B19) are common childhood viral rashes that usually settle on their own (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Roseola</h4><p>Age 6 months–3 years; high fever 3–7 days, then rash as fever falls (Merck).</p></div>
<div><h4>Fifth disease</h4><p>Slapped cheeks, then lacy rash on arms and legs (Merck).</p></div>
<div><h4>Infectious?</h4><p>Parvovirus spreads before the rash; once the rash appears the child is unlikely to be infectious (Dittmer).</p></div>
<div><h4>Treatment</h4><p>Comfort care: fluids, ${dr("paracetamol")} for fever.</p></div>
<div><h4>Pregnancy</h4><p>Parvovirus can cause fetal anaemia, hydrops, miscarriage — test and scan.</p></div>
<div><h4>Haemolytic anaemia</h4><p>Parvovirus can cause aplastic crisis — check Hb and reticulocytes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no section on roseola or fifth disease. Both are diagnosed clinically. Parvovirus serology and fetal MCA Doppler are available only at referral centres — refer an exposed pregnant woman to the obstetric unit at JDWNRH or a regional referral hospital. Children with <b>sickle cell disease</b> or other haemolytic anaemia who catch parvovirus need an urgent blood count. ${dr("paracetamol")} and ${dr("ibuprofen")} are on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Roseola (Merck)", "Fifth disease (Merck; Dittmer)"], [
["Virus", "HHV-6B (less often HHV-7)", "Parvovirus B19"],
["Age", "6 months–3 years", "School-age children; adults"],
["Incubation", "About 9–10 days", "4–14 days (up to 3 weeks)"],
["First phase", "High fever 39.5–40.5 °C for 3–7 days; child often looks well", "Mild cold-like illness, often unnoticed"],
["Rash", "Pink, small spots on chest and abdomen as fever falls (about day 4); lasts hours to 2 days", "Bright red cheeks, then lacy (reticular) rash on limbs; can recur with sun, heat, exercise"],
["Course", "Self-limiting", "Illness 5–10 days"],
["Main risk", "Febrile seizures", "Pregnancy, haemolytic anaemia, immunocompromise"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Parvovirus B19", [F.s("Respiratory droplets / blood / placenta"), F.a, F.e("Infects red-cell precursors in the marrow"), F.a, F.d("Red-cell production stops for about a week"), F.a, F.b([["Healthy child", F.ok("No effect; immune rash")], ["Haemolytic anaemia", F.e("Aplastic crisis")], ["Fetus", F.e("Anaemia → hydrops")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Dittmer 2024", "This guide"], [
["Fetal death after maternal infection", "~6% overall; up to 18% (1st trim.), 12% (2nd)", "Miscarriage 13% before 20 weeks vs 0.5% after", "Highest risk before 20 weeks"],
["Fetal transmission", "—", "17–33%, highest at 9–20 weeks", "About a quarter"],
["Screening pregnant women", "—", "No universal screening", "Test only after exposure or symptoms"],
["Roseola PCR", "Hard to interpret (1% integrated HHV-6)", "—", "Clinical diagnosis"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Roseola: fever", "Sudden high fever; child may be irritable but often active (Merck)"],
["Roseola: rash", "Appears as the fever goes — the key clue"],
["Roseola: febrile seizure", "May occur during the fever"],
["Fifth: slapped cheek", "Red cheeks, pale around the mouth (see image)"],
["Fifth: lacy rash", "Arms, legs, trunk; can itch; comes and goes for weeks"],
["Adults: arthropathy", "Painful swelling of small joints of hands, wrists, knees — mostly women (Merck)"],
["Aplastic crisis", "Pallor, tiredness, breathlessness in sickle cell / spherocytosis"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Measles", "Cough, coryza, conjunctivitis; rash with fever, starts on face"],
["Rubella", "Nodes behind the ears; mild fever"],
["Scarlet fever", "Sore throat, sandpaper rash, strawberry tongue"],
["Kawasaki disease", "Fever ≥ 5 days with red eyes, lips, swollen hands"],
["Drug rash", "New medicine (often an antibiotic given during the fever)"],
["Meningococcal rash", "Non-blanching purpura, very unwell — emergency"],
["Dengue", "Rash in recovery; low platelets"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Usually none in healthy children (Merck).${r(2)}</p>
${tbl(["Test", "When"], [
["Parvovirus IgM and IgG", "Pregnant woman with exposure or rash; adult arthritis. IgM appears by end of week 1 and lasts about 140 days (Dittmer)"],
["Parvovirus PCR", "Immunocompromised; fetal samples"],
["Hb and reticulocyte count", "Haemolytic anaemia or immunocompromise — aplastic crisis = very low reticulocytes"],
["Fetal ultrasound + MCA Doppler", "After maternal infection: every 1–2 weeks for 8–12 weeks; MCA-PSV > 1.5 MoM suggests anaemia (Dittmer)"],
["Urine, blood culture", "Infant with fever and no focus, before the rash appears"]])}
` },

{ id: "staging", title: "Fever-and-rash and parvovirus pregnancy tool", html: `
<p>Choose the pattern and any risk group. For pregnancy, enter the weeks of gestation at exposure.</p>
<div class="calc" data-calc="parvoroseola"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Healthy child</h4>
<ul><li>Fluids; ${dr("paracetamol")} or ${dr("ibuprofen")} for fever or discomfort (Merck).</li>
<li>No antibiotics. Explain the rash is harmless.</li>
<li>Fifth disease: no need to keep the child out of school once the rash appears (Dittmer: unlikely infectious).</li>
<li>Roseola with febrile seizure: manage as febrile seizure; look for other causes if atypical.</li></ul>
<h4>Pregnant woman exposed to parvovirus</h4>
<ul><li>Check IgG and IgM. About half are already immune (Merck).</li>
<li>If infected: refer to obstetrics for fetal ultrasound every 1–2 weeks for 8–12 weeks (Dittmer).${r(3)}</li>
<li>Fetal anaemia (MCA-PSV > 1.5 MoM) or hydrops: fetal medicine for intrauterine transfusion (18–35 weeks) (Dittmer).</li></ul>
<h4>Haemolytic anaemia (sickle cell, spherocytosis)</h4>
<ul><li>Transient aplastic crisis: check Hb and reticulocytes; blood transfusion if severe (Merck).</li></ul>
<h4>Immunocompromised</h4>
<ul><li>Chronic parvovirus anaemia: IVIG (Merck) — specialist.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Fever, discomfort", "NEML"],
[dr("ibuprofen"), "Fever, joint pain", "NEML"],
["IVIG", "Chronic parvovirus anaemia in immunocompromised", "Specialist (Merck)"],
["Blood transfusion", "Aplastic crisis; fetal anaemia (intrauterine)", "Referral centres"],
["Antivirals / antibiotics", "No role", "—"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy before 20 weeks", "Highest risk: miscarriage 13%, hydrops up to 5–10% in first trimester (Dittmer)"],
["Pregnancy after 20 weeks", "Lower risk: miscarriage 0.5%, hydrops ≤ 1% (Dittmer)"],
["Sickle cell, spherocytosis, thalassaemia", "Aplastic crisis (Merck)"],
["Immunocompromised", "Chronic anaemia; still infectious"],
["Adult women", "Arthritis of hands and wrists, can last weeks"],
["Infants 6 months–3 years", "Roseola; febrile seizures"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Toddler, 4 days of 40 °C fever, now afebrile with a pink rash", "Roseola — reassure; stop any antibiotic started for the fever"],
["Teacher, 14 weeks pregnant, outbreak of slapped cheek at school", "IgG/IgM; if infected, fetal scans every 1–2 weeks for 8–12 weeks"],
["Child with sickle cell disease, pale and tired, sibling has slapped cheek", "Hb and reticulocytes urgently; transfuse if severe"],
["Woman, 35, painful swollen finger joints after child's rash", "Parvovirus arthropathy — IgM; NSAID; settles"],
["Infant with fever and a febrile seizure", "Treat as febrile seizure; roseola possible; exclude meningitis"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Febrile seizures", "Roseola (Merck)"],
["Fetal anaemia, hydrops, death", "Parvovirus in pregnancy (Merck; Dittmer)"],
["Transient aplastic crisis", "Haemolytic anaemia"],
["Chronic anaemia", "Immunocompromised"],
["Arthropathy", "Adults, mostly women"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Healthy children: no follow-up. Pregnant women with infection: serial fetal scans for 8–12 weeks (Dittmer). Haemolytic anaemia: repeat Hb and reticulocytes until recovery.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Slapped cheek — erythema infectiosum", src: "images/fifth-slapped-cheek.jpg", mod: "Clinical photograph", ctx: "Infant with parvovirus B19 infection", loc: "Face", find: "Bright red flush on both cheeks; the nose and area around the mouth are spared", interp: "Typical 'slapped cheek' rash of fifth disease (Merck)", by: "Gzzz", page: "https://commons.wikimedia.org/wiki/File:Erythema_infectiosum.jpg", lic: "CC BY-SA 4.0" })}
${fig({ title: "Roseola rash on the back", src: "images/roseola-rash.jpg", mod: "Clinical photograph", ctx: "Infant after several days of high fever", loc: "Back and shoulders", find: "Faint, small pink spots spread over the back", interp: "Exanthem of roseola infantum appearing as the fever settles (Merck)", by: "Emiliano Burzagli", page: "https://commons.wikimedia.org/wiki/File:Sestamalattia_(2).JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with fever and rash", [F.d("Non-blanching rash or very unwell?"), F.a, F.b([["Yes", F.e("Emergency — sepsis / meningococcus")], ["No", F.d("Rash after fever settled, age < 3?")]]), F.a, F.b([["Yes", F.ok("Roseola — comfort care")], ["Slapped cheeks", F.s("Fifth disease")]]), F.a, F.d("Pregnant contact or haemolytic anaemia?"), F.a, F.b([["Yes", F.e("Serology / Hb + reticulocytes; refer")], ["No", F.ok("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling roseola rash a drug allergy", "Child labelled allergic for life", "Rash after fever settles = roseola"],
["Excluding a child with slapped cheek from school", "Already past the infectious stage", "Explain (Dittmer)"],
["Not asking about pregnancy contacts", "Fetal hydrops missed", "Ask; test exposed pregnant women"],
["Ignoring pallor in sickle cell during an outbreak", "Severe aplastic crisis", "Reticulocyte count"],
["Antibiotics for viral rashes", "No benefit, side effects", "Comfort care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which virus causes roseola?", "HHV-6B (less often HHV-7).")}
${qa("Student", "Which virus causes slapped cheek?", "Parvovirus B19.")}
${qa("Intern/MO", "When does the roseola rash appear?", "As the fever falls, around day 4.")}
${qa("Specialist", "Fetal risk window for parvovirus?", "Highest before 20 weeks; transmission highest at 9–20 weeks.")}
${qa("Specialist", "How is fetal anaemia detected?", "MCA peak systolic velocity > 1.5 MoM on Doppler.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no specific section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Roseola Infantum; Erythema Infectiosum. Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/erythema-infectiosum" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Dittmer FP, Guimarães CM, Peixoto AB, et al. Parvovirus B19 infection and pregnancy: review of the current knowledge. J Pers Med 2024;14(2):139. <a href="https://doi.org/10.3390/jpm14020139" target="_blank" rel="noopener">doi:10.3390/jpm14020139</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Checked</span>", "No section"],
["Merck roseola + erythema infectiosum", "<span class='pass'>Read directly</span>", "Oct 2026"],
["Dittmer 2024", "<span class='pass'>Full text read</span>", "PMC10890458"],
["Fetal risk figures", "<span class='pass'>2 sources</span>", "Merck + Dittmer (different measures shown)"],
["Roseola figures", "<span class='unv'>1 source</span>", "Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "parvoroseola"]], "qc")}` }
]
});
