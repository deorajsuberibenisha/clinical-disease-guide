/* Folate deficiency — NEW (batch N-268, 22 Dec 2026). Related: macrocytosis-approach, vitamin-b12-deficiency, anaemia-adult, anaemia-preg, neural-tube-defects, preconception-care, coeliac-malabsorption, alcohol-adult, haemolytic-anaemia, dmard-monitoring. Sources: no search run for this topic this batch — content recalled from BSH guideline on cobalamin and folate disorders (Devalia, Br J Haematol 2014), WHO folic acid supplementation guidance (periconceptional 400 µg; WHO 2015 red cell folate thresholds), NICE CKS anaemia — B12 and folate deficiency, RCOG/NICE high-dose folic acid criteria, WHO flour fortification guidance, marked. Calculator: folatecalc. */
registerPage({
id: "folate-deficiency",
title: "Folate deficiency",
subtitle: "Folate (vitamin B9) is needed for DNA synthesis and methylation. Body stores last only about 3–4 months, so deficiency develops quickly with poor intake or increased needs. Causes: Poor diet (low in green vegetables, legumes; overcooking destroys folate), alcohol use disorder, older age, poverty; Malabsorption: coeliac disease, tropical sprue, Crohn's, short bowel; Increased demand: pregnancy and lactation, haemolysis (sickle cell, thalassaemia, G6PD, hereditary spherocytosis), exfoliative skin disease, malignancy, dialysis (losses); Drugs: methotrexate, trimethoprim and co-trimoxazole, phenytoin, carbamazepine, valproate, primidone, sulfasalazine; Features: macrocytic (megaloblastic) anaemia (fatigue, pallor, breathlessness), glossitis, angular cheilitis, mild jaundice (ineffective erythropoiesis). Neurological features are rare (unlike B12; mood change possible). In pregnancy, deficiency causes neural tube defects; also linked with raised homocysteine. Diagnosis: FBC (MCV over 100, hypersegmented neutrophils, possible pancytopenia), serum folate (reflects recent intake) and/or red cell folate (reflects tissue stores), always with B12, plus a reticulocyte count, LFT, TFT, and coeliac serology if no obvious cause. Treatment: Folic acid 5 mg orally daily for 4 months (longer if the cause persists; lifelong in chronic haemolysis); ALWAYS check and correct B12 first or at the same time. Folic acid alone in B12 deficiency can correct the anaemia while subacute combined degeneration of the cord progresses; Treat the cause (diet, alcohol, coeliac); Expect reticulocytosis in 5–7 days; Hb rises about 10 g/L a week. Watch potassium in severe anaemia at the start of treatment; Prevention: All women planning pregnancy: folic acid 400 micrograms daily from at least 1 month before conception to 12 weeks (WHO); High risk (previous NTD, diabetes, antiepileptics, BMI 30 or over, sickle cell, thalassaemia, coeliac): 5 mg daily; Methotrexate: folic acid 5 mg weekly on a different day; Food fortification of flour reduces NTDs (over 80 countries);",
age: "All ages (especially pregnancy, older adults)", specs: ["medicine","obg"],
keywords: ["folate deficiency","folic acid deficiency anaemia","megaloblastic anaemia folate","red cell folate serum folate","folic acid 5 mg treatment","check B12 before folic acid","subacute combined degeneration folate","neural tube defect folic acid 400 micrograms","folic acid high dose pregnancy","methotrexate folic acid weekly","drugs causing folate deficiency","flour fortification folic acid"],
related: ["macrocytosis-approach","vitamin-b12-deficiency","anaemia-adult","anaemia-preg","neural-tube-defects","preconception-care","coeliac-malabsorption","alcohol-adult","haemolytic-anaemia","dmard-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Folate deficiency → megaloblastic anaemia within months of poor intake (alcohol, poor diet, malabsorption, pregnancy, haemolysis, drugs such as methotrexate and antiepileptics); always check B12 at the same time; treat with folic acid 5 mg daily for 4 months after excluding/treating B12 deficiency; prevent NTDs with 400 µg (5 mg if high risk) before conception to 12 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Stores</h4><p>3–4 months.</p></div>
<div><h4>Blood</h4><p>Macrocytic.</p></div>
<div><h4>First</h4><p>Check B12.</p></div>
<div><h4>Treat</h4><p>5 mg × 4 mo.</p></div>
<div><h4>Pregnancy</h4><p>400 µg.</p></div>
<div><h4>High risk</h4><p>5 mg.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, folic acid (with iron) is given to pregnant women at ANC and weekly iron–folic acid to adolescent girls in schools; neural tube defects remain a concern — encourage preconception folic acid and green vegetables (saag); heavy ara (home-brewed alcohol) use is a common cause of macrocytosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, cheap to treat, important to prevent ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired thymidine synthesis → megaloblastic marrow; folate–B12 interdependence (methyl-folate trap).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Serum vs red cell folate; high-dose thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Anaemia symptoms, glossitis, no neuropathy usually.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>B12 deficiency, alcohol, liver disease, hypothyroidism, MDS, drugs (hydroxycarbamide).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, serum/red cell folate, B12, retics, LFT, TFT, coeliac serology.</li></ul>
` },

{ id: "staging", title: "Folate deficiency tool", html: `
<p>Enter results and risks: the tool advises treatment and prevention dose.</p>
<div class="calc" data-calc="folatecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Folic acid after B12 check; treat cause.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("folic_acid")}; ${dr("vitamin_b12")} (if also deficient); ${dr("methotrexate")} (needs weekly folic acid).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: 400 µg or 5 mg; deficiency worsens anaemia.</li><li>Chronic haemolysis: lifelong supplementation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MCV 112, low folate, low B12", "Replace B12 first/at once, then folic acid"],["Woman on valproate planning pregnancy", "5 mg folic acid, review valproate"],["Heavy drinker, MCV 106, normal folate", "Alcohol-related macrocytosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neural tube defects, severe anaemia, heart failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC at 2–4 weeks and after 4 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Macrocytic anaemia", [F.s("B12 + folate"), F.a, F.d("Folate low, B12 normal?"), F.b([["Yes", F.e("Folic acid 5 mg × 4 months, find cause")], ["No", F.e("Treat B12 (± folate)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Folic acid without B12 check", "Cord degeneration", "Check both"],["Starting folic acid after pregnancy confirmed", "Too late for NTD", "Preconception"],["Ignoring drug causes", "Recurrence", "Medication review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Folate stores last?", "3–4 months.")}
${qa("Intern/MO", "Treatment dose?", "Folic acid 5 mg daily for 4 months.")}
${qa("Specialist", "High-dose periconceptional indications?", "Previous NTD, diabetes, antiepileptics, BMI ≥ 30, haemoglobinopathy, coeliac.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Devalia V, et al. BSH guidelines for cobalamin and folate disorders (2014) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/24891309/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WHO. Periconceptional folic acid supplementation (recalled). <a href="https://www.who.int/tools/elena/interventions/folate-periconceptional" target="_blank" rel="noopener">WHO eLENA</a></li>
<li id="ref-3">NICE CKS. Anaemia — B12 and folate deficiency (recalled). <a href="https://cks.nice.org.uk/topics/anaemia-b12-folate-deficiency/" target="_blank" rel="noopener">NICE CKS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, diagnosis, dosing, prevention", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "folatecalc"]], "qc")}
` }
]
});
