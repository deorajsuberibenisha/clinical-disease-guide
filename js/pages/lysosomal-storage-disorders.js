/* Lysosomal storage disorders: Gaucher disease, Fabry disease, mucopolysaccharidoses (MPS I/II) and the gangliosidoses.
   NEW disease (batch N-58, 6 Dec 2026).
   Sources read: Bhutan STG 2024 and NEML 2025 — no section; no enzyme replacement therapy listed. Merck Manual Professional:
   Overview of Lysosomal Storage Disorders (Mar 2024: MPS — coarse facies, regression, contractures, organomegaly, airway obstruction,
   valve disease, dysostosis multiplex, cervical subluxation; urinary GAGs; enzyme/DNA; laronidase for MPS I, HSCT; elosulfase for
   MPS IVA; sphingolipidoses list; GM1 cherry-red spot), Gaucher Disease (Mar 2024: type 1 90%, Ashkenazi carrier 1/12;
   hepatosplenomegaly, bone crises, Erlenmeyer flask, thrombocytopenia; type 2 death by 2 years; type 3; WBC enzyme/DNA; ERT,
   miglustat, eliglustat, splenectomy, HSCT), Fabry Disease (Mar 2024: X-linked α-Gal A; angiokeratomas, acroparesthesias, corneal
   opacities, fever, renal/heart failure; ERT agalsidase alfa/beta, migalastat; kidney transplant). MedlinePlus Genetics: Gaucher
   (2022; 1/50,000–100,000; type 3c), Fabry (2022; 1/1,000–9,000; late-onset forms; hypohidrosis; women may be affected), MPS I
   (2012; severe 1/100,000, attenuated 1/500,000; features). No doses of enzyme therapies were read — specialist only. */
registerPage({
id: "lysosomal-storage-disorders",
title: "Lysosomal Storage Disorders (Gaucher, Fabry, MPS)",
subtitle: "Inherited disorders in which a missing lysosomal enzyme lets waste molecules build up in cells. Gaucher disease gives a huge spleen, low platelets and bone pain; Fabry disease gives burning hands and feet, a dark-red dot rash, kidney and heart disease; the mucopolysaccharidoses give coarse features, stiff joints and cloudy corneas. Enzyme tests confirm them; enzyme replacement exists for several.",
age: "Infants to adults", specs: ["paeds", "medicine", "neph"],
keywords: ["lysosomal storage disease", "Gaucher disease", "splenomegaly low platelets", "Erlenmeyer flask", "Fabry disease", "angiokeratoma", "burning feet child", "acroparesthesia", "mucopolysaccharidosis", "Hurler", "Hunter syndrome", "coarse facies", "corneal clouding", "Tay-Sachs", "cherry red spot", "enzyme replacement therapy"],
related: ["inborn-errors-metabolism", "kala-azar", "leukaemia-lymphoma", "ckd-adult", "stroke-adult", "cardiomyopathy-adult", "osteonecrosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lysosomal storage disorders result from inherited lysosomal enzyme deficiencies; tissues richest in the stored substance are most affected (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Gaucher</h4><p>Splenomegaly, low platelets, bone crises; commonest sphingolipidosis.</p></div>
<div><h4>Fabry</h4><p>Burning pain, angiokeratomas, low sweating, proteinuria, early stroke; X-linked.</p></div>
<div><h4>MPS</h4><p>Coarse face, corneal clouding, stiff joints, hernias, airway and heart valve disease.</p></div>
<div><h4>Neurodegenerative</h4><p>Regression ± cherry-red spot: Tay-Sachs, GM1, Niemann-Pick, MLD, Krabbe.</p></div>
<div><h4>Confirm</h4><p>Leucocyte/serum enzyme assay, urinary GAGs, DNA.</p></div>
<div><h4>Treat</h4><p>Enzyme replacement (Gaucher 1/3, Fabry, MPS I, IVA); supportive care; counselling.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section; enzyme assays and genetic tests are send-out and enzyme replacement is not on the NEML. In Bhutan a big spleen with low counts is far more often kala-azar, malaria, haemoglobinopathy, portal hypertension or leukaemia — exclude these first. Suspect Fabry in a young adult with unexplained proteinuria, stroke or burning feet.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Disorder", "Enzyme", "Frequency (MedlinePlus)", "Inheritance"], [
["Gaucher", "Glucocerebrosidase (GBA1)", "1/50,000–100,000", "AR"],
["Fabry", "α-galactosidase A (GLA)", "1/1,000–9,000 (incl. late-onset)", "X-linked; women may be affected"],
["MPS I (Hurler / attenuated)", "α-L-iduronidase", "Severe 1/100,000; attenuated 1/500,000", "AR"],
["MPS II (Hunter)", "Iduronate sulfatase", "Rare", "X-linked (Merck)"],
["Tay-Sachs, Sandhoff, GM1, Niemann-Pick, MLD, Krabbe", "Various", "Rare", "Mostly AR"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Lysosomal storage", [F.s("Missing lysosomal enzyme"), F.a, F.e("Substrate accumulates in lysosomes"), F.a, F.b([["Macrophages", F.e("Gaucher cells — spleen, liver, marrow, bone")], ["Endothelium, kidney, heart, nerves", F.e("Fabry")], ["Connective tissue, bone, brain", F.e("MPS")], ["Neurons", F.e("Gangliosidoses — regression")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Gaucher first-line", "IV enzyme replacement", "Oral substrate reduction (eliglustat/miglustat)", "Specialist choice (Merck)"],
["MPS I severe", "Enzyme replacement (laronidase)", "Stem-cell transplant (reaches brain)", "Specialist; combination under study (Merck)"],
["Fabry heterozygous women", "Older view: carriers only", "Often have significant disease (MedlinePlus)", "Assess and follow women"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Disorder", "Features (Merck; MedlinePlus)"], [
["Gaucher type 1", "Childhood–adult: splenohepatomegaly, anaemia, thrombocytopenia (nosebleeds, bruising), bone pain crises, fractures, Erlenmeyer flask femur, delayed puberty"],
["Gaucher type 2", "Infancy: rapid neurological decline; death by about 2 years"],
["Gaucher type 3", "Childhood: slower neurological disease ± visceral and bone disease"],
["Fabry", "Burning pain in hands/feet, angiokeratomas on lower trunk, reduced sweating, corneal opacity, abdominal pain, tinnitus; later kidney failure, heart disease, stroke"],
["MPS I/II", "Coarse face, big tongue, corneal clouding (MPS I), stiff joints, hernias, hepatosplenomegaly, sleep apnoea, valve disease, hearing loss, short stature, carpal tunnel, regression (severe forms)"],
["Gangliosidoses", "Regression, seizures, cherry-red macular spot"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Visceral leishmaniasis (kala-azar)", "Fever, weight loss, rK39 positive"],
["Leukaemia / lymphoma", "Blasts, lymph nodes; marrow"],
["Thalassaemia / portal hypertension", "Hb electrophoresis; varices"],
["Erythromelalgia, small-fibre neuropathy (vs Fabry)", "No angiokeratoma; enzyme normal"],
["Hypothyroidism (vs MPS coarse face)", "TFTs"],
["Skeletal dysplasias", "No storage; normal GAGs"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck)"], [
["CBC, film", "Cytopenias (Gaucher)"],
["Leucocyte glucocerebrosidase; GBA1 DNA", "Gaucher"],
["α-Gal A activity (men); GLA DNA (women)", "Fabry"],
["Urinary GAGs (total and fractions)", "MPS screen"],
["Enzyme assay in leucocytes/fibroblasts; DNA", "MPS confirmation"],
["Skeletal survey", "Dysostosis multiplex; Erlenmeyer flask"],
["Urine protein, creatinine; ECG/echo; MRI brain", "Fabry organ disease; MPS valves"],
["Echo, audiology, sleep study, cervical spine imaging", "MPS monitoring (Merck)"]])}
` },

{ id: "staging", title: "Pattern finder", html: `
<p>Tick the features; the tool suggests which storage disorder to test for.</p>
<div class="calc" data-calc="lsdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Gaucher (Merck)</h4>
<ul><li>Types 1 and 3: IV enzyme replacement (glucocerebrosidase); oral miglustat or eliglustat as alternatives.</li>
<li>Monitor Hb, platelets, spleen/liver volume, bone (DXA, MRI).</li>
<li>Splenectomy for cytopenias or discomfort; transfusion for anaemia; stem-cell transplant as last resort. Type 2: supportive only.</li></ul>
<h4>Fabry (Merck)</h4>
<ul><li>Enzyme replacement (agalsidase alfa or beta) or oral migalastat for amenable variants.</li>
<li>Pain: avoid triggers; neuropathic agents such as ${dr("gabapentin")}; fever control.</li>
<li>Kidney: ACE inhibitor/ARB for proteinuria; kidney transplant for failure (Merck).</li>
<li>Cardiac and stroke risk-factor control.</li></ul>
<h4>MPS (Merck)</h4>
<ul><li>MPS I: laronidase enzyme replacement; stem-cell transplant. MPS IVA: elosulfase alfa.</li>
<li>Supportive: airway (anaesthesia risk — difficult intubation), sleep apnoea, hearing aids, valve surgery, cervical spine stabilisation, physiotherapy, hernia repair, carpal tunnel release.</li></ul>
<h4>All</h4>
<ul><li>Genetic counselling; cascade testing of relatives; palliative care for progressive neurological forms.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Imiglucerase / velaglucerase (ERT)", "Gaucher 1, 3", "Specialist; not on NEML"],
["Eliglustat, miglustat", "Gaucher substrate reduction", "Specialist"],
["Agalsidase alfa/beta; migalastat", "Fabry", "Specialist"],
["Laronidase; elosulfase alfa", "MPS I; MPS IVA", "Specialist"],
[dr("gabapentin"), "Fabry neuropathic pain", "Standard dosing"],
[dr("paracetamol"), "Pain, fever", "Standard"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Women with Fabry variants", "Can have kidney, heart and stroke disease (MedlinePlus)"],
["MPS children needing anaesthesia", "Difficult airway, cervical instability — specialist anaesthetist"],
["Pregnancy", "Specialist advice on ERT"],
["Consanguineous couples", "Higher recessive risk — counselling"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teen with massive spleen, platelets 60, bone pain; rK39 negative", "Leucocyte glucocerebrosidase for Gaucher"],
["Young man: burning feet since childhood, proteinuria, small red spots on lower trunk", "Fabry — α-Gal A; nephrology"],
["Toddler with coarse face, cloudy corneas, hernias", "Urinary GAGs — MPS I"],
["Infant losing milestones with a cherry-red spot", "Gangliosidosis — enzyme panel; supportive and palliative care"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Disorder"], [
["Bleeding, bone fractures, avascular necrosis", "Gaucher"],
["Kidney failure, cardiomyopathy, stroke", "Fabry"],
["Airway obstruction, cord compression, valve disease, hearing loss", "MPS"],
["Progressive neurological decline", "Gaucher 2/3, gangliosidoses, severe MPS"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Shared care with a metabolic/genetic centre. Monitor organ function (blood counts, kidney, heart, hearing, vision, airway, bones) and treatment response at intervals set by the specialist.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Where the storage shows", [F.s("Gaucher: spleen, liver, bone marrow, bones"), F.a, F.e("Fabry: skin, kidney, heart, nerves, cornea"), F.a, F.e("MPS: face, cornea, joints, airway, heart valves, spine"), F.a, F.e("Gangliosidoses: brain, retina (cherry-red spot)")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected storage disorder", [F.d("Big spleen + low counts?"), F.a, F.b([["Yes", F.e("Exclude kala-azar, malaria, leukaemia → Gaucher enzyme")], ["No", F.d("Coarse face / corneas / stiff joints?")]]), F.a, F.b([["Yes", F.e("Urinary GAGs → MPS enzyme")], ["Pain + angiokeratoma + proteinuria", F.e("Fabry enzyme / DNA")]]), F.a, F.ok("Refer metabolic/genetic centre; counsel family")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling Fabry pain as 'growing pains'", "Years of delay; organ damage", "Ask about sweating, rash, family kidney disease"],
["Testing only enzyme in a woman for Fabry", "Normal enzyme possible", "GLA DNA in women"],
["Routine intubation in MPS", "Airway disaster", "Plan difficult airway"],
["Splenectomy before diagnosis", "Loses diagnostic tissue; Gaucher bone disease may worsen", "Diagnose first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest sphingolipidosis?", "Gaucher disease.")}
${qa("Student", "Inheritance of Fabry disease?", "X-linked.")}
${qa("Intern/MO", "Radiological sign of Gaucher bone disease?", "Erlenmeyer flask deformity of the distal femur.")}
${qa("Intern/MO", "Screening test for MPS?", "Urinary glycosaminoglycans.")}
${qa("Specialist", "Two oral options in Gaucher disease?", "Miglustat and eliglustat (substrate reduction).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Overview of Lysosomal Storage Disorders; Gaucher Disease; Fabry Disease. Mar 2024. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-disorders-of-metabolism/overview-of-lysosomal-storage-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Genetics. Gaucher disease (2022); Fabry disease (2022); Mucopolysaccharidosis type I (2012). <a href="https://medlineplus.gov/genetics/condition/gaucher-disease/" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; no ERT"],
["Merck (3 pages)", "<span class='pass'>Read directly</span>", "Mar 2024"],
["MedlinePlus Genetics (3 pages)", "<span class='pass'>Read</span>", "Frequencies, types"],
["Enzyme therapy doses", "<span class='unv'>Not read</span>", "Specialist only"],
["Calculator", "<span class='pass'>Tested</span>", "lsdcheck"]], "qc")}` }
]
});
