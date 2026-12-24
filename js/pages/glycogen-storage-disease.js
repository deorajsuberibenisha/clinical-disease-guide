/* Glycogen storage diseases. NEW disease (batch N-96, 9 Dec 2026). Related: inborn-errors-metabolism, hypo-child, gout-adult, cardiomyopathy-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: allopurinol, sodium bicarbonate listed; alglucosidase alfa, filgrastim not found.
   Merck Manual Professional, Glycogen storage diseases (Mar 2024; read directly 9 Dec 2026: enzyme defects of glycogen synthesis or
   breakdown in liver or muscle → hypoglycaemia or abnormal glycogen deposition; autosomal recessive except VIII/IX X-linked; incidence
   1/20,000–1/43,000 births; symptoms mostly hypoglycaemia and myopathy; diagnosis by history, examination, MRI/biopsy, confirmed by DNA or
   enzyme activity; Pompe on US newborn screening; treatment — uncooked cornstarch for hepatic forms, avoid exercise for muscle forms.
   Table: GSD I (von Gierke; Ia > 80%) onset < 1 yr — severe hypoglycaemia, lactic acidosis, hepatomegaly; later hepatic adenomas,
   renomegaly with progressive renal insufficiency and hypertension, short stature, hypertriglyceridaemia, hyperuricaemia, platelet
   dysfunction with epistaxis, anaemia; Ib neutropenia, infections, IBD; treatment uncooked cornstarch 1.5–2.5 g/kg every 4–6 h or
   lactose-free formula with maltodextrin; nocturnal feeds important; fructose and galactose restriction; bicarbonate 0.25–0.5 mmol/kg
   4 times a day for lactic acidosis; allopurinol to keep uric acid < 6.4 mg/dL; liver and kidney transplant; G-CSF for Ib.
   GSD II (Pompe): infantile cardiomyopathy with heart failure, severe hypotonia, macroglossia; later skeletal and respiratory muscle
   weakness; enzyme replacement (alglucosidase alfa); heart transplant for cardiomyopathy. GSD III: hepatomegaly, hypoglycaemia; cornstarch,
   continuous feeding, high-protein diet. GSD IV: progressive cirrhosis; liver transplant. GSD V (McArdle): adolescence/early adulthood,
   exercise intolerance, cramps, rhabdomyolysis; carbohydrate before exercise, high-protein diet. GSD VI: milder, improves with age;
   cornstarch. GSD 0: fasting hypoglycaemia and ketosis; frequent protein-rich meals, bedtime cornstarch).
   MedlinePlus Genetics, Glycogen storage disease type I (read directly: signs about age 3–4 months when babies sleep through the night;
   hypoglycaemia with seizures, lactic acidosis, hyperuricaemia, hyperlipidaemia; thin arms and legs, short stature, enlarged liver with
   protruding abdomen; enlarged kidneys; xanthomas; delayed puberty; adults — osteoporosis, gout, kidney disease, pulmonary hypertension;
   Ib — neutropenia by age 1, recurrent infections, bowel inflammation, mouth ulcers, gum disease; incidence 1 in 100,000; Ia 80%;
   G6PC1 and SLC37A4). */
registerPage({
id: "glycogen-storage-disease",
title: "Glycogen Storage Diseases",
subtitle: "A group of inherited conditions in which the body cannot store or release its sugar reserve (glycogen) properly. Liver types cause low blood sugar between feeds and a big liver in babies; muscle types cause cramps and weakness with exercise. Frequent feeds and uncooked cornstarch keep blood sugar safe in the liver types, and most children then grow well.",
age: "Infancy (liver types); adolescence (McArdle)", specs: ["paeds", "endo", "gi", "neo"],
keywords: ["glycogen storage disease", "GSD", "von Gierke", "Pompe disease", "McArdle disease", "hepatomegaly hypoglycaemia infant", "uncooked cornstarch", "glycogenosis", "lactic acidosis hypoglycaemia"],
related: ["inborn-errors-metabolism","hypo-child","gout-adult","cardiomyopathy-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with fasting hypoglycaemia, a large liver and lactic acidosis — often starting when night feeds stop at 3–4 months — suggests GSD I (Merck; MedlinePlus).${r(1)}${r(2)} A floppy infant with cardiomyopathy and big tongue suggests Pompe (GSD II); an adolescent with exercise cramps and rhabdomyolysis suggests McArdle (GSD V). Confirm by DNA. Liver types: uncooked cornstarch 1.5–2.5 g/kg every 4–6 hours and night feeds (Merck).</p>
<div class="glance">
<div><h4>Liver types</h4><p>Hypoglycaemia, big liver.</p></div>
<div><h4>Muscle types</h4><p>Cramps, weakness.</p></div>
<div><h4>Pompe</h4><p>Cardiomyopathy, floppy.</p></div>
<div><h4>Test</h4><p>DNA analysis.</p></div>
<div><h4>Feed</h4><p>Cornstarch, night feeds.</p></div>
<div><h4>Inheritance</h4><p>Recessive (IX X-linked).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Allopurinol and sodium bicarbonate are on the NEML 2025; enzyme replacement for Pompe and G-CSF were not found. An infant with recurrent hypoglycaemic fits and a big liver needs referral for metabolic work-up.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Main types", html: `
${tbl(["Type", "Organ", "Key features (Merck)"], [
["I (von Gierke)", "Liver, kidney", "Severe hypoglycaemia, lactic acidosis, hepatomegaly; high uric acid and triglycerides; Ib neutropenia"],
["II (Pompe)", "Muscle, heart", "Infantile cardiomyopathy, hypotonia, macroglossia"],
["III (Cori/Forbes)", "Liver ± muscle", "Hepatomegaly, hypoglycaemia"],
["IV (Andersen)", "Liver", "Progressive cirrhosis"],
["V (McArdle)", "Muscle", "Exercise cramps, rhabdomyolysis"],
["VI (Hers), IX", "Liver", "Milder; improve with age"]])}
<p>Incidence 1 in 20,000–43,000 births (Merck).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Enzyme defect", [F.b([["Liver", F.e("Cannot release glucose → fasting hypoglycaemia, big liver")], ["Muscle", F.e("No fuel in exercise → cramps, rhabdomyolysis")], ["Lysosome (Pompe)", F.e("Glycogen builds in heart and muscle")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>No conflict found between Merck and MedlinePlus. Cornstarch dosing is from Merck only.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Hypoglycaemia with seizures at 3–4 months (GSD I)", "MedlinePlus"],
["Protruding abdomen, big liver and kidneys", "MedlinePlus; Merck"],
["Thin limbs, short stature, delayed puberty", "MedlinePlus"],
["Nosebleeds (platelet dysfunction)", "Merck"],
["Recurrent infections, mouth ulcers (Ib)", "MedlinePlus"],
["Floppy infant, heart failure (Pompe)", "Merck"],
["Exercise cramps, rhabdomyolysis (McArdle)", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Other inborn errors with hypoglycaemia", "See inborn-errors-metabolism"],
["Other causes of hypoglycaemia", "See hypo-child"],
["Other cardiomyopathy", "Echo — see cardiomyopathy-adult"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Glucose (fasting/when unwell)", "Hypoglycaemia"],
["Lactate, uric acid, lipids", "GSD I pattern (Merck; MedlinePlus)"],
["Liver tests, ultrasound", "Hepatomegaly, adenomas (Merck)"],
["Full blood count", "Neutropenia (Ib), anaemia (Merck)"],
["CK", "Muscle types"],
["DNA analysis (or enzyme activity)", "Confirms type (Merck)"]])}
` },

{ id: "staging", title: "GSD type helper", html: `
<p>Choose the type (and weight for type I); the tool lists features and care (Merck).</p>
<div class="calc" data-calc="gsdplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>GSD I</b>: uncooked cornstarch 1.5–2.5 g/kg every 4–6 hours or lactose-free formula with maltodextrin; night feeds; restrict fructose and galactose (Merck).${r(1)}</li>
<li>Lactic acidosis: bicarbonate 0.25–0.5 mmol/kg 4 times a day; ${dr("allopurinol")} to keep uric acid below 6.4 mg/dL (Merck).</li>
<li>GSD Ib neutropenia: G-CSF (Merck).</li>
<li><b>Pompe</b>: enzyme replacement (alglucosidase alfa) (Merck).</li>
<li>GSD III/VI/0: cornstarch, frequent (protein-rich) feeds (Merck).</li>
<li><b>McArdle</b>: carbohydrate before exercise, high-protein diet (Merck).</li>
<li>Liver/kidney transplant in selected cases (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Source"], [
["Uncooked cornstarch", "1.5–2.5 g/kg every 4–6 h (GSD I)", "Merck (1 source)"],
["Sodium bicarbonate", "0.25–0.5 mmol/kg 4 times a day (lactic acidosis)", "Merck (1 source)"],
[dr("allopurinol"), "Target uric acid < 6.4 mg/dL", "Merck"],
["Alglucosidase alfa", "Pompe enzyme replacement", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Hypoglycaemia when night feeds stop (MedlinePlus)"],
["Adults with GSD I", "Osteoporosis, gout, kidney disease, pulmonary hypertension (MedlinePlus)"],
["Adolescents with exercise cramps", "Think McArdle (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Baby, 4 months, early-morning fit, glucose 1.8 mmol/L, liver 6 cm", "Treat hypoglycaemia; lactate, uric acid, lipids; refer — GSD I?"],
["Child with GSD I, vomiting, cannot feed", "Urgent glucose check; IV glucose as per hypo-child"],
["Teen, cramps and muscle breakdown after football", "CK; McArdle?"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Hypoglycaemic seizures", "MedlinePlus"],
["Liver adenomas; cirrhosis (IV)", "Merck"],
["Kidney failure, hypertension", "Merck"],
["Gout, osteoporosis", "MedlinePlus"],
["Cardiomyopathy (Pompe)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular metabolic follow-up of glucose, growth, liver and kidney; adults for gout, bone and kidney disease (Merck; MedlinePlus).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Liver biopsy in glycogen storage disorder (PAS with diastase)", src: "images/gsd-liver-pas.jpg", mod: "Histology, PAS stain after diastase", ctx: "Glycogen storage disorder", loc: "Liver", find: "Swollen pale hepatocytes with complete loss of PAS staining after diastase (uploader's description)", interp: "Glycogen-laden hepatocytes — the stored material digested by diastase is glycogen", by: "Department of Pathology, Calicut Medical College (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Glycogen_storage_disorder_(PAS_with_diastase).jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant: hypoglycaemia + big liver", [F.s("Treat hypoglycaemia"), F.a, F.s("Lactate, uric acid, lipids, LFT"), F.a, F.d("Pattern fits GSD?"), F.a, F.b([["Yes", F.e("DNA test; cornstarch + night feeds")], ["No", F.ok("Other metabolic work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling hypoglycaemic fits epilepsy", "Recurrent hypoglycaemia", "Check glucose — hypoglycaemia causes seizures (MedlinePlus)"],
["Long overnight fasts", "Hypoglycaemia", "Night feeds (Merck)"],
["Missing neutropenia in Ib", "Infections", "FBC (MedlinePlus)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which GSD is lysosomal?", "Type II, Pompe (Merck).")}
${qa("Intern/MO", "GSD I biochemistry?", "Hypoglycaemia, lactic acidosis, high uric acid and triglycerides (Merck).")}
${qa("Specialist", "Cornstarch dose in GSD I?", "1.5–2.5 g/kg every 4–6 hours (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Glycogen Storage Diseases. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-disorders-of-metabolism/glycogen-storage-diseases" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics. Glycogen storage disease type I. <a href="https://medlineplus.gov/genetics/condition/glycogen-storage-disease-type-i/" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; allopurinol, bicarbonate on NEML"],
["Merck + MedlinePlus", "<span class='pass'>Read directly</span>", ""],
["Cornstarch and bicarbonate doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "gsdplan"]], "qc")}` }
]
});
