/* Transfusion-associated circulatory overload — NEW (batch N-459, 22 Dec 2026). Related: transfusion-reactions, transfusion-adult, acute-heart-failure, pleural-effusion-adult, aki-adult, post-transfusion-purpura, sepsis-adult, ards-adult, transurethral-resection-syndrome, re-expansion-pulmonary-oedema. Sources (search summaries): ISBT surveillance definitions including the 2010 two-tier structure and the 2019 Lancet Haematology revised case definition; AABB Association Bulletin 15-02 (12-hour window; risk factors including cardiac, pulmonary or renal disease, age 70 years or more, low bodyweight and pretransfusion positive fluid balance; transfusion volume and infusion rate); SHOT haemovigilance reports using a 6-hour window; Am J Clin Pathol 2021 review (furosemide the most common intervention, in 47 of 71 cases; prevention by strict indications, monitoring and smaller volumes; a 49% fall in incidence after leukoreduction). The full criteria text was not retrieved. Its standing as a leading cause of transfusion-related death and frequent misrecording, the hydrostatic versus permeability distinction from acute lung injury and the opposite treatments, one-unit-at-a-time transfusion with slow administration and pre-transfusion weighing, the small, old and renally impaired risk group, and the management sequence including reporting recalled, marked. Calculator: tacocalc. */
registerPage({
id: "transfusion-associated-circulatory-overload",
title: "Transfusion-associated circulatory overload",
subtitle: "Surveillance definitions and reviews (via search summary): the International Society of Blood Transfusion has revised its surveillance definition over time, the 2010 version using a two-tier structure in which all patients should fulfil a basic criterion and two or more of a listed group, and a 2019 Lancet Haematology paper proposing a revised case definition; risk factors include cardiac, pulmonary or renal disease, older age of 70 years or more, low bodyweight and a pretransfusion positive fluid balance, with heart failure and pretransfusion fluid overload appearing across multiple studies and transfusion characteristics such as volume and infusion rate also listed; an AABB bulletin notes that the definitions require symptoms to occur within 12 hours of the transfusion, while older United Kingdom haemovigilance reports used a 6-hour window, so the version that applies locally should be checked; loop diuretics are the mainstay, with the 2019 paper noting that patients show clinical improvement from diuresis, generally with intravenous loop diuretics such as furosemide, and in one cohort furosemide was the most common intervention, given in 47 of 71 cases; prevention focuses on restricting transfusions to strict indications, monitoring patients during transfusion and using smaller volumes, and one hospital-wide study found incidence decreased by 49% after leukoreduction; the full criteria text was not retrieved. Recalled: the clinical importance of this condition is that it is now recognised as one of the leading causes of transfusion-related death in haemovigilance reporting, ahead of the haemolytic reactions that dominate teaching, and yet it is the reaction most often misrecorded as something else, usually as transfusion-related acute lung injury or as a plain exacerbation of heart failure; the distinction from transfusion-related acute lung injury is the one to get right because the treatments are opposite — circulatory overload is HYDROSTATIC, so there is hypertension, a raised jugular venous pressure, a positive fluid balance, a rising natriuretic peptide and a response to diuresis, while acute lung injury is permeability oedema with hypotension, a normal venous pressure and no response to diuretics, where diuresis is harmful; the practical prevention that works on a ward is transfusing ONE UNIT AT A TIME with reassessment between units, giving each unit slowly over 2 to 4 hours in the frail or elderly, and weighing and examining the patient before starting, since a patient already in positive balance should not be transfused without a diuretic; the groups at greatest risk are small, old and renally impaired — an 80 year old of 45 kg receiving two units over an afternoon is the typical case — and for them the volume of a single unit is a substantial fluid load; and the management is to stop the transfusion, sit the patient up, give oxygen and intravenous furosemide, with non-invasive ventilation for respiratory failure, remembering to report the reaction so it is counted.",
age: "Adults, especially older people", specs: ["medicine","resp","id"],
keywords: ["transfusion-associated circulatory overload","taco","hydrostatic pulmonary oedema after transfusion","one unit at a time","distinguishing it from transfusion-related acute lung injury","hypertension and raised venous pressure","transfuse slowly in the frail","leading cause of transfusion death"],
related: ["transfusion-reactions","transfusion-adult","acute-heart-failure","pleural-effusion-adult","aki-adult","post-transfusion-purpura","sepsis-adult","ards-adult","transurethral-resection-syndrome","re-expansion-pulmonary-oedema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">One of the leading causes of transfusion-related death, and the reaction most often misrecorded as acute lung injury or plain heart failure. This one is HYDROSTATIC: hypertension, raised venous pressure, positive balance, rising natriuretic peptide, and it RESPONDS TO DIURESIS — which in acute lung injury would be harmful. Transfuse ONE UNIT AT A TIME.${r(1,2)}</p>
<div class="glance">
<div><h4>Pressure</h4><p>Up, not down.</p></div>
<div><h4>Veins</h4><p>Full.</p></div>
<div><h4>Peptide</h4><p>Rising.</p></div>
<div><h4>Treat</h4><p>Furosemide.</p></div>
<div><h4>Give</h4><p>One unit.</p></div>
<div><h4>Risk</h4><p>Old, small, renal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, weigh and examine the patient before transfusing, and give ONE UNIT AT A TIME over 2 to 4 hours in anyone frail, elderly or in positive fluid balance, with ${dr("furosemide")} cover where balance is already positive. If breathlessness develops, stop the transfusion, sit the patient up, give oxygen and intravenous ${dr("furosemide")}, and report the reaction so it is counted ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hydrostatic pulmonary oedema from the volume of transfusion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transfused volume exceeds what the circulation can accommodate, raising hydrostatic pressure; the frail, small and renally impaired have least reserve.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definitions use a 6 or 12 hour window and have been revised repeatedly.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Breathlessness, orthopnoea, HYPERTENSION, raised jugular venous pressure and positive fluid balance within 6 to 12 hours of transfusion.</li><li>Bilateral pulmonary oedema on imaging; rising natriuretic peptide; response to diuresis.</li><li>Risk factors: cardiac, pulmonary or renal disease, age 70 or more, low bodyweight, pretransfusion positive balance, large volume and fast infusion.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Transfusion-related acute lung injury", "HYPOTENSION, normal venous pressure, no response to diuretics"],["Anaphylactic transfusion reaction", "Rash, bronchospasm, hypotension, early onset"],["Septic transfusion reaction", "Fever, rigors, hypotension"],["Acute heart failure unrelated to transfusion", "Timing; no transfusion in the window"],["Haemolytic reaction", "Fever, loin pain, haemoglobinuria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest radiograph, natriuretic peptide, fluid balance and weight, oxygen saturation.</li><li>Echocardiography where the diagnosis is unclear.</li><li>Report to the haemovigilance system.</li></ul>
` },

{ id: "staging", title: "Circulatory overload tool", html: `
<p>Enter age, weight, units given and the vital signs: the tool separates overload from acute lung injury.</p>
<div class="calc" data-calc="tacocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop the transfusion, sit the patient up, give oxygen and intravenous ${dr("furosemide")}.${r(1,2)}</li><li>Non-invasive ventilation for respiratory failure; critical care where needed.</li><li>Report the reaction so it is counted in haemovigilance.</li><li>Prevent: strict indications, one unit at a time with reassessment, slow infusion over 2 to 4 hours in the frail, diuretic cover where balance is positive.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Loop diuretics are the mainstay; they are harmful in transfusion-related acute lung injury, so the distinction matters.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients aged 70 or more, under about 50 kg, or with renal impairment: highest risk.</li><li>Patients already in positive balance: do not transfuse without a diuretic plan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypotension instead of hypertension", "Reconsider acute lung injury or sepsis"],["No response to diuresis", "Reconsider the diagnosis"],["Two units ordered in a frail patient", "Give one, reassess, and slow the rate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, need for ventilation, prolonged admission, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review the transfusion threshold and future transfusion plan; document the reaction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breathless within hours of transfusion", [F.s("Stop the transfusion; check pressure, venous pressure, balance, natriuretic peptide and chest radiograph"), F.a, F.d("Hypertension with raised venous pressure and positive balance?"), F.b([["Yes", F.e("Circulatory overload: oxygen, sit up, intravenous furosemide, report")], ["No", F.e("Consider acute lung injury, anaphylaxis or sepsis — diuretics may harm")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it acute lung injury", "Opposite treatment", "Check pressure, venous pressure and balance"],["Two units back to back", "Avoidable overload", "One unit at a time"],["Not reporting", "Under-counted in haemovigilance", "Report every episode"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is the blood pressure high or low?", "High — unlike acute lung injury.")}
${qa("Intern/MO", "What is the mainstay of treatment?", "Intravenous loop diuretic.")}
${qa("Specialist", "What is the best ward prevention?", "One unit at a time, slowly, with reassessment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Transfusion-associated circulatory overload (via search summary). <a href="https://academic.oup.com/ajcp/article/156/4/529/6210494" target="_blank" rel="noopener">Am J Clin Pathol</a></li>
<li id="ref-2">AABB association bulletin on circulatory overload (via search summary). <a href="https://www.aabb.org/docs/default-source/default-document-library/resources/association-bulletins/ab15-02-revised.pdf" target="_blank" rel="noopener">AABB</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surveillance definitions and their revision, 6 and 12 hour windows, risk factor list, loop diuretic evidence and cohort data, prevention measures and leukoreduction effect", "<span class='warn'>Search summary</span>", "ISBT/AABB/AJCP"],["Standing as a leading cause of transfusion death and misrecording, hydrostatic versus permeability distinction, one-unit-at-a-time prevention, high-risk group, management sequence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tacocalc"]], "qc")}
` }
]
});
