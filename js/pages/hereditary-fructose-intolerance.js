/* Hereditary fructose intolerance — NEW (batch N-432, 22 Dec 2026). Related: inborn-errors-metabolism, hypoglycaemia-adult, neonatal-hypoglycaemia, renal-fanconi-syndrome, hereditary-tyrosinaemia, moderate-acute-malnutrition, gout-adult, toddler-diarrhoea, genetic-counselling, dental-caries. Sources (search summaries): Clinical practice guidelines for the diagnosis and management of hereditary fructose intolerance, Diseases 2024 (PMC10969590 — ALDOB genetics, immediate withdrawal of sucrose and fructose when suspected, fatty liver and Fanconi syndrome); GeneReviews NBK333439 (molecular testing preferred over liver biopsy, biallelic ALDOB variants, hypoglycaemia and lactic acidaemia thresholds, fructose challenge dangerous, dietary exclusion including sucralose, periodic liver, renal and growth evaluation, sibling testing); World J Clin Pediatr review PMC9331401; J Med Genet 1998 review (PubMed 9610797). Timing of symptom onset at weaning, the acute reaction, absence of dental caries, the hospital danger of sorbitol and fructose-containing preparations, attack biochemistry, and practical dietary and alert measures recalled, marked. Calculator: hficalc. */
registerPage({
id: "hereditary-fructose-intolerance",
title: "Hereditary fructose intolerance",
subtitle: "Guidelines and GeneReviews (via search summary): a rare autosomal recessive disorder caused by variants in ALDOB (aldolase B) on chromosome 9q22.3, with over 40 documented causative mutations and 68 variants reported in a systematic review; ALDOB molecular genetic testing is increasingly the preferred confirmatory test and can obviate the need for liver biopsy, with diagnosis resting on biallelic pathogenic or likely pathogenic ALDOB variants (variants of uncertain significance do not settle it); suggestive biochemical findings include hypoglycaemia (plasma glucose below 60 mg/dL) and lactic acidaemia (lactate above 2.5 mmol/L); fructose tolerance testing (fructose challenge) should be avoided because it is dangerous; a dislike of sweet foods is a clinical clue that appears later than vomiting or hypoglycaemic symptoms, and a 2024 guideline recommends immediate withdrawal of sucrose and fructose from the diet whenever the condition is suspected; treatment is simple and involves only dietary exclusion of fructose, sucrose and sorbitol, with sucralose also listed among restricted sugars; untreated disease causes hypoglycaemia, lactic acidaemia, hypophosphataemia, hyperuricaemia, hypermagnesaemia and liver and kidney injury, and if treated before permanent organ injury people can have a normal quality of life and life expectancy; periodic evaluation of liver function, renal function and growth is reasonable, particularly where dietary compliance is not absolute; presymptomatic diagnosis is warranted for siblings of an affected person. Recalled: symptoms begin exactly when fructose enters the diet — at weaning with fruit, juice, sweetened formula or table sugar, not while exclusively breastfed — with vomiting, sweating, pallor, trembling, drowsiness and sometimes seizures within 20–30 minutes of a feed, then failure to thrive, hepatomegaly, jaundice and bleeding if exposure continues; older children and adults who have learned to avoid sweets are typically free of dental caries, which is a striking clue; the danger in hospital is intravenous or oral preparations containing fructose, sorbitol or invert sugar — sorbitol is a common excipient in syrups and some intravenous fluids, and a single infusion has caused acute liver failure and death; laboratory findings during an attack — hypoglycaemia that does not respond well to glucagon, lactic acidosis, raised transaminases and bilirubin, prolonged clotting, hypophosphataemia, raised urate and a renal Fanconi picture with glycosuria, aminoaciduria and proteinuria; management — total lifelong exclusion of fructose, sucrose and sorbitol with a specialist dietitian, water-soluble vitamin and vitamin C supplementation since fruit is excluded, a written \"no fructose/sorbitol\" alert for all prescriptions and hospital admissions, and monitoring of liver and renal function and growth.",
age: "Infants, children and adults", specs: ["paeds","gi","medicine"],
keywords: ["hereditary fructose intolerance","aldolase b","aldob","vomiting after fruit or juice weaning","hypoglycaemia after sweet food","sorbitol danger","no dental caries dislikes sweets","fructose free diet"],
related: ["inborn-errors-metabolism","hypoglycaemia-adult","neonatal-hypoglycaemia","renal-fanconi-syndrome","hereditary-tyrosinaemia","moderate-acute-malnutrition","gout-adult","toddler-diarrhoea","genetic-counselling","dental-caries"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby who was well while exclusively breastfed and began vomiting, sweating and going pale within half an hour of fruit, juice or sweetened feeds at weaning — later a child with hepatomegaly, poor growth and a marked dislike of sweet things and no dental caries — has hereditary fructose intolerance; confirm with ALDOB testing, never with a fructose challenge, and the most dangerous thing in hospital is a syrup or infusion containing sorbitol or fructose, which can cause acute liver failure.${r(1,2)}</p>
<div class="glance">
<div><h4>Starts</h4><p>At weaning.</p></div>
<div><h4>Reaction</h4><p>Within 30 min.</p></div>
<div><h4>Clue</h4><p>Hates sweets.</p></div>
<div><h4>Teeth</h4><p>No caries.</p></div>
<div><h4>Test</h4><p>ALDOB gene.</p></div>
<div><h4>Danger</h4><p>Sorbitol drips.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check every syrup and intravenous fluid for sorbitol or invert sugar before giving it to such a child — paediatric syrups commonly contain sorbitol, and one dose can cause liver failure. Write the alert on the front of the chart and give the family a card. Withdraw all fruit, juice and sugar at once when the diagnosis is suspected; add vitamin C ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; autosomal recessive; excellent outcome if treated before organ injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aldolase B deficiency lets fructose-1-phosphate accumulate, trapping phosphate and inhibiting glycogenolysis and gluconeogenesis, so glucose falls while lactate, urate and liver injury rise.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How strictly trace fructose must be excluded.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Vomiting, pallor, sweating, drowsiness and hypoglycaemia minutes after fructose.</li><li>Failure to thrive, hepatomegaly, jaundice, bleeding if exposure continues.</li><li>Aversion to sweet foods; absence of dental caries.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Galactosaemia", "Reacts to milk, not fruit; reducing substances"],["Glycogen storage disease", "Fasting hypoglycaemia, hepatomegaly, no food trigger"],["Fructose malabsorption", "Bloating and diarrhoea only, no hypoglycaemia or liver injury"],["Tyrosinaemia type 1", "Succinylacetone, very high alpha-fetoprotein"],["Gastroenteritis", "Fever and diarrhoea, no relation to sweet feeds"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ALDOB sequencing (do not perform a fructose challenge).</li><li>During an attack: glucose, lactate, phosphate, urate, transaminases, clotting.</li><li>Urine for glucose, amino acids and protein; liver ultrasound.</li></ul>
` },

{ id: "staging", title: "Fructose intolerance tool", html: `
<p>Enter glucose, lactate and phosphate: the tool supports diagnosis and sets out safe prescribing.</p>
<div class="calc" data-calc="hficalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Withdraw fructose, sucrose and sorbitol at once when suspected.${r(1,2)}</li><li>Lifelong exclusion diet with a dietitian; vitamin C and water-soluble vitamins.</li><li>Check every drug and fluid for sorbitol, fructose or invert sugar.</li><li>Monitor liver and renal function and growth; test siblings.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Many syrups and some intravenous preparations contain sorbitol — always read the excipients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: exclusive breastfeeding masks the disease until weaning.</li><li>Surgery or illness: use glucose-containing, fructose-free fluids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Collapse after a sweet drink", "Glucose, lactate, supportive care; stop all fructose"],["Drug only available as syrup", "Check excipients or use a different formulation"],["Dietary lapse with liver derangement", "Reinforce diet, recheck liver and renal function"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, renal tubular damage, growth failure, death from an unrecognised infusion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly dietetic, liver, renal and growth review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vomiting and hypoglycaemia after fruit or sugar at weaning", [F.s("Glucose, lactate, phosphate, liver tests; send ALDOB"), F.a, F.d("Biallelic ALDOB variants?"), F.b([["Yes", F.e("Hereditary fructose intolerance: lifelong exclusion diet and prescribing alert")], ["No", F.e("Other causes of hypoglycaemia and liver injury")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Fructose challenge test", "Can be fatal", "Use ALDOB testing"],["Sorbitol-containing syrup", "Acute liver failure", "Read excipients every time"],["Missing the weaning link", "Years of damage", "Ask what changed in the diet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Aldolase B.")}
${qa("Intern/MO", "Which three sugars must be avoided?", "Fructose, sucrose and sorbitol.")}
${qa("Specialist", "Why avoid a fructose challenge?", "It can cause severe hypoglycaemia and liver failure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Clinical practice guidelines for hereditary fructose intolerance, 2024 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10969590/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">GeneReviews. Hereditary fructose intolerance (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK333439/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ALDOB testing, diet exclusion, dangers of challenge, monitoring", "<span class='warn'>Search summary</span>", "Guideline/GeneReviews"],["Weaning onset, acute reaction, caries clue, sorbitol hazard, attack biochemistry", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hficalc"]], "qc")}
` }
]
});
