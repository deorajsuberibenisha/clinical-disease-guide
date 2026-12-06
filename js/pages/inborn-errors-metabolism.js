/* Inborn errors of metabolism presenting acutely: galactosaemia, maple syrup urine disease, urea cycle disorders (OTC deficiency) and
   homocystinuria (PKU has its own page). NEW disease (batch N-58, 6 Dec 2026).
   Sources read: Bhutan STG 2024 and IMNCI 2024 — neonatal hypoglycaemia and sepsis sections only; no inborn-error section (searched
   galactos, maple, metabolic, ammonia). NEML 2025: dextrose, pyridoxine and folic acid (in combinations), thiamine (B complex);
   NO sodium benzoate, phenylbutyrate, arginine, betaine, carnitine. Merck Manual Professional (Mar 2024–Apr 2025): Approach to the
   patient with a suspected inherited disorder of metabolism (lethargy, poor feeding, vomiting, seizures; odours; initial tests
   glucose, electrolytes + anion gap, CBC, LFT, ammonia, amino acids, urinalysis, urine organic acids; non-gap acidosis in galactosaemia
   and tyrosinaemia; hyperammonaemia in urea cycle, organic acidaemia, FAO defects; no ketones with hypoglycaemia → FAO or
   hyperinsulinism); Galactosemia (GALT 1/50,000; jaundice, E. coli sepsis, renal Fanconi, cataract, ovarian failure; RBC enzyme/DNA;
   eliminate lactose); Methionine metabolism disorders (classic homocystinuria: thrombosis, ectopia lentis, ID, osteoporosis;
   pyridoxine responders ~half; betaine 100–125 mg/kg twice daily; folate 1–5 mg daily; vitamin C 100 mg); Urea cycle disorders
   (OTC X-linked; protein restriction, arginine/citrulline, benzoate/phenylbutyrate, haemodialysis in crisis, liver transplant);
   Branched-chain amino acid disorders (MSUD: maple syrup odour, ear wax; dialysis, high-dose dextrose, thiamine-responsive forms,
   cerebral oedema and pancreatitis, emergency plan). MedlinePlus Genetics: galactosemia (2015; 1/30,000–60,000), homocystinuria
   (2023; ≥ 1/200,000–335,000), MSUD (2017; 1/185,000), OTC deficiency (2017; 1/14,000–77,000; neonatal vs late onset; carrier
   females). Acute ammonia-scavenger doses NOT read — specialist protocol. */
registerPage({
id: "inborn-errors-metabolism",
title: "Inborn Errors of Metabolism (Galactosaemia, MSUD, Urea Cycle, Homocystinuria)",
subtitle: "Rare inherited enzyme defects. In the newborn they look like sepsis: a baby who fed well, then becomes sleepy, vomits, fits or turns jaundiced. Simple bedside tests — glucose, gases, anion gap, ammonia, urine ketones — point the way. Stop the offending food (milk sugar or protein), give glucose, and call a metabolic specialist the same day.",
age: "Newborns and infants; some present later", specs: ["paeds", "neo", "medicine"],
keywords: ["inborn error of metabolism", "metabolic disorder newborn", "galactosaemia", "galactosemia", "maple syrup urine disease", "MSUD", "urea cycle disorder", "hyperammonaemia", "OTC deficiency", "homocystinuria", "lens dislocation", "neonatal encephalopathy", "anion gap acidosis baby", "sick baby after feeds"],
related: ["phenylketonuria", "neosepsis-child", "neoseizure-child", "neojaundice-child", "cataract", "marfan-ehlers-danlos", "lysosomal-storage-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Inborn errors are individually rare but collectively important; early diagnosis prevents death and brain damage (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Well baby → lethargy, poor feeding, vomiting, seizures after feeds start; odd odour; sibling died.</p></div>
<div><h4>First tests</h4><p>Glucose, blood gas, electrolytes + anion gap, ammonia, LFT, urine ketones (Merck).</p></div>
<div><h4>Galactosaemia</h4><p>Jaundice, liver failure, E. coli sepsis, cataract → stop milk; lactose-free feed.</p></div>
<div><h4>Hyperammonaemia</h4><p>Stop protein, IV dextrose, urgent metabolic centre.</p></div>
<div><h4>MSUD</h4><p>Maple-syrup smell; encephalopathy; dialysis may be needed.</p></div>
<div><h4>Homocystinuria</h4><p>Lens dislocation, clots, marfanoid — pyridoxine trial.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has no newborn metabolic screening programme for these conditions and no STG section; confirmatory tests (amino acids, enzyme, DNA) are send-out. Treat the sick newborn per the IMNCI/neonatal sepsis protocol <b>and</b> check glucose, gases and ammonia where possible. NEML has ${dr("dextrose")}, ${dr("thiamine")}, ${dr("pyridoxine")}, ${dr("folic_acid")}; ammonia scavengers, arginine and betaine are not listed — refer early.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Disorder", "Defect", "Frequency", "Inheritance"], [
["Classic galactosaemia", "GALT", "1/30,000–60,000 (MedlinePlus); ≈ 1/50,000 (Merck)", "Autosomal recessive"],
["Galactokinase deficiency", "GALK1", "≈ 1/40,000 (Merck)", "AR — cataract mainly"],
["Maple syrup urine disease", "BCKD complex", "≈ 1/185,000 (MedlinePlus)", "AR"],
["OTC deficiency (urea cycle)", "OTC", "1/14,000–77,000 (MedlinePlus)", "X-linked; carrier females can be ill"],
["Other urea cycle defects", "CPS, NAGS, ASS, ASL, arginase", "Rare", "AR"],
["Classic homocystinuria", "Cystathionine β-synthase", "≥ 1/200,000–335,000 (MedlinePlus)", "AR"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Enzyme block", [F.s("Missing enzyme in a pathway"), F.a, F.b([["Toxic build-up", F.e("Galactose-1-P, leucine, ammonia, homocysteine")], ["Energy shortage", F.e("Hypoglycaemia, lactic acidosis")]]), F.a, F.e("Triggered by feeds (lactose, protein) or by catabolism (fever, fasting, surgery)"), F.a, F.e("Encephalopathy, liver/kidney injury, seizures, death")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "View A", "View B", "This guide"], [
["Protein restriction in homocystinuria pyridoxine responders", "Some do not restrict methionine (Merck)", "Diet plus pyridoxine", "Specialist decision"],
["OTC deficiency: arginine vs citrulline", "Arginine is staple", "Citrulline may be more effective (Merck)", "Specialist protocol"],
["Galactosaemia: diet prevents everything?", "Reverses acute toxicity, cataract", "Neurocognitive deficits may persist (Merck)", "Diet + developmental follow-up"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Disorder", "Key features (Merck; MedlinePlus)"], [
["Galactosaemia", "Days–weeks after milk: poor feeding, vomiting, jaundice, hepatomegaly, bleeding, E. coli sepsis, renal tubular acidosis, cataract; later ovarian failure, speech and learning problems"],
["MSUD", "First days: vomiting, lethargy, abnormal movements, seizures, coma; maple-syrup smell (strong in ear wax); milder forms only with stress"],
["Urea cycle (OTC)", "Neonatal males: lethargy, refusal to feed, abnormal breathing/temperature, floppy, seizures, coma. Later onset: episodic confusion, vomiting, headache, protein aversion; postpartum crises in carrier women"],
["Classic homocystinuria", "Childhood: lens dislocation, myopia, marfanoid habitus, osteoporosis, learning difficulty, arterial and venous clots at any age"],
["Clues (Merck)", "Odours (maple syrup, sweaty feet, mousy), organomegaly, cataract, unexplained jaundice after neonatal period"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Neonatal sepsis", "Commonest — treat in parallel; galactosaemia itself causes E. coli sepsis"],
["Hypoxic-ischaemic encephalopathy", "Birth asphyxia history; ill from birth"],
["Congenital heart disease (duct-dependent)", "Poor perfusion, murmur, saturations"],
["Intracranial haemorrhage", "Imaging"],
["Marfan syndrome (vs homocystinuria)", "Lens dislocates up in Marfan, down in homocystinuria; normal homocysteine"],
["Biliary atresia (vs galactosaemia)", "Pale stools, conjugated jaundice, no reducing sugars"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test (Merck)", "Points to"], [
["Glucose", "Hypoglycaemia — FAO defects, organic acidaemias, galactosaemia"],
["Blood gas, electrolytes, anion gap", "High gap: organic/lactic acidosis; normal gap: tubular loss (galactosaemia)"],
["Ammonia", "Urea cycle, organic acidaemia, FAO defect"],
["Urine ketones", "Absent with hypoglycaemia → FAO defect or hyperinsulinism"],
["LFT, coagulation, CBC", "Galactosaemia liver failure; neutropenia in organic acidaemias"],
["Urine reducing substances", "Galactosaemia (non-glucose reducing sugar)"],
["Plasma amino acids + acylcarnitines; urine organic acids", "MSUD (leucine, alloisoleucine), urea cycle (citrulline, ornithine), homocystinuria (methionine)"],
["Urine orotic acid", "High in OTC deficiency"],
["Total plasma homocysteine", "Homocystinuria"],
["RBC GALT enzyme; DNA", "Galactosaemia confirmation; DNA for all"]])}
` },

{ id: "staging", title: "Sick-baby metabolic helper", html: `
<p>Enter bedside results and tick features; the tool computes the anion gap and suggests the pattern and first steps.</p>
<div class="calc" data-calc="iemcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Emergency (all) — Merck</h4>
<ul><li>ABC; treat for sepsis at the same time (cultures, antibiotics).</li>
<li>Stop the likely trigger: lactose (galactosaemia) or protein (urea cycle, MSUD, organic acidaemias).</li>
<li>IV ${dr("dextrose")} at high dose to stop catabolism; correct acidosis and electrolytes.</li>
<li>Send the metabolic samples before or as treatment starts; store extra plasma and urine.</li>
<li>Hyperammonaemia or MSUD crisis: urgent transfer — haemodialysis/peritoneal dialysis and ammonia scavengers (sodium benzoate, sodium phenylbutyrate/phenylacetate) per specialist protocol. Watch for cerebral oedema (and pancreatitis in MSUD).</li></ul>
<h4>Long term</h4>
<ul><li><b>Galactosaemia</b>: lifelong elimination of lactose/galactose (no breast milk or dairy; soy-based or lactose-free formula); calcium and vitamins; eye, speech, development and ovarian follow-up (Merck).</li>
<li><b>MSUD</b>: branched-chain amino-acid–restricted diet with medical formula; ${dr("thiamine")} trial for responsive forms; written emergency plan for illness; liver transplant is curative (Merck).</li>
<li><b>Urea cycle</b>: low-protein diet with essential amino acids, arginine or citrulline, benzoate/phenylbutyrate; liver transplant often needed (Merck).</li>
<li><b>Homocystinuria</b>: high-dose ${dr("pyridoxine")} trial (about half respond), ${dr("folic_acid")} 1–5 mg daily, low-methionine diet with cysteine, betaine 100–125 mg/kg twice daily titrated to homocysteine, vitamin C 100 mg daily (Merck). Thromboprophylaxis around surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("dextrose"), "Stop catabolism, treat hypoglycaemia", "High-dose IV in crisis"],
[dr("thiamine"), "Thiamine-responsive MSUD", "Dose per specialist"],
[dr("pyridoxine"), "Homocystinuria responders", "High dose; specialist"],
[dr("folic_acid"), "Homocystinuria", "1–5 mg once daily (Merck)"],
["Betaine", "Homocystinuria", "100–125 mg/kg twice daily, titrate (Merck); not on NEML"],
["Sodium benzoate / phenylbutyrate", "Hyperammonaemia", "Specialist protocol; not on NEML"],
["Arginine / citrulline", "Urea cycle disorders", "Not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns", "Most severe presentations (Merck)"],
["Female OTC carriers", "Episodes, protein aversion, postpartum hyperammonaemia (Merck; MedlinePlus)"],
["Consanguineous families", "Higher risk of recessive disorders — counselling"],
["Children with homocystinuria having surgery", "Thrombosis risk — hydrate, mobilise"],
["Girls with galactosaemia", "Premature ovarian insufficiency — puberty review"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day-5 breastfed baby: jaundice, big liver, E. coli bacteraemia", "Galactosaemia — stop breast milk, soy/lactose-free feed, antibiotics, send RBC GALT"],
["Day-3 baby comatose, ammonia very high, normal glucose", "Urea cycle defect — stop protein, IV dextrose, urgent dialysis centre"],
["Baby with sweet smell of ear wax and seizures", "MSUD — amino acids; protein off; dialysis"],
["12-year-old, lens dislocated downward, DVT", "Homocystinuria — total homocysteine; pyridoxine trial"],
["Young woman confused after delivery", "Consider OTC carrier crisis — ammonia"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death, brain damage", "Untreated neonatal crisis"],
["Cerebral oedema", "Hyperammonaemia, MSUD"],
["Liver failure, cataract, ovarian failure, learning problems", "Galactosaemia"],
["Thromboembolism, lens dislocation, osteoporosis", "Homocystinuria"],
["Acute pancreatitis", "MSUD (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Lifelong metabolic clinic and dietitian; growth and development; written emergency letter for illness; eye checks (galactosaemia, homocystinuria); genetic counselling and testing of siblings.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Bedside pattern recognition (Merck)", [F.d("Hypoglycaemia?"), F.a, F.b([["Ketones absent", F.e("FAO defect / hyperinsulinism")], ["Ketones present", F.e("Organic acidaemia, GSD")]]), F.a, F.d("Ammonia high?"), F.a, F.b([["No acidosis", F.e("Urea cycle defect")], ["Acidosis", F.e("Organic acidaemia")]])])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonate unwell after feeds", [F.e("Sepsis work-up + antibiotics"), F.a, F.e("Glucose, gas, anion gap, ammonia, LFT, urine ketones/reducing sugars"), F.a, F.d("Pattern?"), F.a, F.b([["Jaundice/liver/cataract", F.ok("Stop lactose")], ["High ammonia / MSUD", F.ok("Stop protein; IV dextrose; refer for dialysis")]]), F.a, F.e("Send amino acids, organic acids, enzyme/DNA")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating only for sepsis", "Ongoing toxic feed or protein", "Check ammonia and glucose in every encephalopathic neonate"],
["Continuing breast milk in suspected galactosaemia", "Liver failure, death", "Stop until excluded"],
["Haemolysed or delayed ammonia sample", "False high result", "Free-flowing sample on ice, fast analysis"],
["Treating homocystinuria with folic acid alone", "Incomplete treatment; clots continue", "Pyridoxine trial + diet + betaine + folate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Odour of MSUD?", "Maple syrup — strongest in ear wax.")}
${qa("Student", "Which urea cycle disorder is X-linked?", "Ornithine transcarbamylase (OTC) deficiency.")}
${qa("Intern/MO", "Infection typical of galactosaemia?", "E. coli sepsis.")}
${qa("Intern/MO", "First bedside tests in a suspected inborn error?", "Glucose, blood gas with anion gap, ammonia, LFT, urine ketones.")}
${qa("Specialist", "Hypoglycaemia without ketones suggests?", "Fatty acid oxidation defect or hyperinsulinism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; IMNCI 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Approach to the Patient With a Suspected Inherited Disorder of Metabolism; Galactosemia; Methionine Metabolism Disorders; Urea Cycle Disorders; Branched-Chain Amino Acid Metabolism Disorders. 2024–2025. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-disorders-of-metabolism/approach-to-the-patient-with-a-suspected-inherited-disorder-of-metabolism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Genetics. Galactosemia; Homocystinuria; Maple syrup urine disease; Ornithine transcarbamylase deficiency. <a href="https://medlineplus.gov/genetics/condition/galactosemia/" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / IMNCI / NEML", "<span class='pass'>Checked</span>", "No section; scavengers not on NEML"],
["Merck (5 pages)", "<span class='pass'>Read directly</span>", "2024–2025"],
["MedlinePlus Genetics (4 pages)", "<span class='pass'>Read</span>", "Frequencies, features"],
["Betaine, folate doses", "<span class='unv'>1 source</span>", "Merck"],
["Ammonia scavenger and dialysis thresholds", "<span class='unv'>Not read</span>", "Specialist protocol"],
["Calculator", "<span class='pass'>Tested</span>", "iemcheck"]], "qc")}` }
]
});
