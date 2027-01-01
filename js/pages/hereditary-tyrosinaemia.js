/* Hereditary tyrosinaemia type 1 — NEW (batch N-430, 22 Dec 2026). Related: inborn-errors-metabolism, neonatal-cholestasis, acute-liver-failure-adult, renal-fanconi-syndrome, rickets-child, hcc-adult, liver-transplant-recipient, acute-porphyria, moderate-acute-malnutrition, genetic-counselling. Sources (search summaries): US/Canadian consensus on tyrosinaemia type 1 (PMC5533484 / PMC4347563 — newborn screening with succinylacetone superior to tyrosine, early NTBC with diet, strict follow-up); 2024 German-speaking consensus (PubMed 39676394 / PMC11647197 — lowest effective nitisinone dose, monitoring of succinylacetone, tyrosine, phenylalanine and nitisinone, low-protein diet); Orphanet J Rare Dis 10.1186/1750-1172-8-8; Paediatr Drugs 2019 s40272-019-00364-4; PMC3558375, PMC6885500, PMC5729346. Incidence and populations, acute versus chronic presentations with cabbage smell, porphyria-like crises and their mechanism, alpha-fetoprotein and coagulopathy clues, nitisinone dosing, tyrosine toxicity to cornea and skin, carcinoma surveillance and transplantation recalled, marked. Calculator: ht1calc. */
registerPage({
id: "hereditary-tyrosinaemia",
title: "Hereditary tyrosinaemia type 1",
subtitle: "Reviews and consensus statements (via search summary): an autosomal recessive condition causing hepatic failure with renal and neurological comorbidity and a long-term risk of hepatocellular carcinoma; if started early, nitisinone (NTBC) can prevent liver failure, renal problems and neurological attacks and decrease the risk of hepatocellular carcinoma; nitisinone is a potent inhibitor of 4-hydroxyphenylpyruvate dioxygenase, upstream of the deficient fumarylacetoacetase, limiting build-up of toxic metabolites such as succinylacetone; it must be combined with a low-protein, tyrosine-restricted diet; newborn screening using blood succinylacetone is superior to observing tyrosine levels, since tyrosine-based screening identified some but not all affected children, and screening with succinylacetone plus early treatment is essential for a good outcome, though screening is not widely available because of the rarity of the condition in most areas; a 2024 German-speaking consensus suggests the nitisinone dose should be as low as possible without losing metabolic control, with monitoring of clinical findings and blood succinylacetone, tyrosine, phenylalanine and nitisinone; long-term risks from the disease or from nitisinone itself remain incompletely known, so strict follow-up is necessary. Recalled: about 1 in 100,000–120,000, higher in Quebec and in consanguineous populations; two presentations — acute (before 6 months) with vomiting, diarrhoea, bleeding, jaundice, hepatomegaly, ascites, sepsis, hypoglycaemia and a cabbage-like or boiled-cabbage smell, and chronic (later) with rickets resistant to vitamin D from renal Fanconi syndrome, growth failure, hepatomegaly, nodular cirrhosis and porphyria-like neurological crises (painful peripheral neuropathy, abdominal pain, autonomic instability, respiratory paralysis, often misdiagnosed as Guillain–Barré); the neurological crises follow succinylacetone inhibition of porphobilinogen synthase; laboratory clues — raised alpha-fetoprotein (often very high), clotting abnormality out of proportion to transaminases, hypophosphataemic rickets, glycosuria and aminoaciduria, raised urinary succinylacetone (diagnostic); management — start nitisinone at once (typically 1 mg/kg/day divided, adjusted to suppress succinylacetone), tyrosine- and phenylalanine-restricted diet with amino acid supplement, monitor tyrosine (high levels cause corneal crystals with photophobia and eye pain, and skin keratoses), slit-lamp review, alpha-fetoprotein and liver imaging every 6–12 months for hepatocellular carcinoma, vitamin D and phosphate for rickets, liver transplantation if carcinoma or failure persists; prognosis now good when treated from birth.",
age: "Newborns, infants and children", specs: ["paeds","gi","neph"],
keywords: ["hereditary tyrosinaemia","tyrosinemia type 1","nitisinone","ntbc","succinylacetone","liver failure baby cabbage smell","vitamin d resistant rickets liver","high alpha fetoprotein infant"],
related: ["inborn-errors-metabolism","neonatal-cholestasis","acute-liver-failure-adult","renal-fanconi-syndrome","rickets-child","hcc-adult","liver-transplant-recipient","acute-porphyria","moderate-acute-malnutrition","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with liver failure, bleeding out of proportion to the transaminases and a very high alpha-fetoprotein — or an older child with vitamin D-resistant rickets, growth failure and episodes of severe limb pain resembling Guillain–Barré — should be tested for urinary succinylacetone, the marker of hereditary tyrosinaemia type 1; nitisinone started early prevents liver failure, renal disease and the neurological crises and greatly reduces hepatocellular carcinoma risk, but it must be paired with a tyrosine-restricted diet and slit-lamp checks, because rising tyrosine causes painful corneal crystals.${r(1,2)}</p>
<div class="glance">
<div><h4>Marker</h4><p>Succinylacetone.</p></div>
<div><h4>Liver</h4><p>Fails early.</p></div>
<div><h4>AFP</h4><p>Very high.</p></div>
<div><h4>Bones</h4><p>Rickets.</p></div>
<div><h4>Drug</h4><p>Nitisinone.</p></div>
<div><h4>Watch</h4><p>Cornea, cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an infant with unexplained liver failure and coagulopathy should have alpha-fetoprotein measured and urine sent for succinylacetone where possible; nitisinone is not locally stocked, so urgent referral is needed. While arranging it, give vitamin K, treat hypoglycaemia, correct phosphate for rickets and restrict protein ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 100,000–120,000; commoner with consanguinity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fumarylacetoacetase deficiency lets fumarylacetoacetate and succinylacetone accumulate; these poison liver and kidney cells and inhibit haem synthesis, producing porphyria-like crises.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal nitisinone dose and target tyrosine level.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute (under 6 months): jaundice, bleeding, ascites, hypoglycaemia, cabbage-like smell.</li><li>Chronic: rickets, growth failure, nodular cirrhosis.</li><li>Neurological crises: severe limb pain, abdominal pain, weakness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Galactosaemia", "Reducing substances, E. coli sepsis, cataracts"],["Neonatal haemochromatosis", "Very high ferritin, extrahepatic siderosis"],["Biliary atresia", "Pale stools, conjugated jaundice, no succinylacetone"],["Acute intermittent porphyria", "Older, raised porphobilinogen, no liver failure"],["Guillain–Barré syndrome", "No liver or renal disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinary succinylacetone (diagnostic); plasma amino acids.</li><li>Alpha-fetoprotein, clotting, liver and renal function, phosphate.</li><li>Liver ultrasound/MRI; FAH gene testing; newborn screening where available.</li></ul>
` },

{ id: "staging", title: "Tyrosinaemia tool", html: `
<p>Enter alpha-fetoprotein, tyrosine and nitisinone dose: the tool guides treatment and surveillance.</p>
<div class="calc" data-calc="ht1calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nitisinone immediately, adjusted to suppress succinylacetone.${r(1,2)}</li><li>Tyrosine- and phenylalanine-restricted diet with amino acid supplement.</li><li>Slit-lamp examination; monitor tyrosine, phenylalanine and nitisinone.</li><li>Alpha-fetoprotein and liver imaging 6–12-monthly; transplantation if carcinoma or failure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>High tyrosine on treatment causes corneal crystals and skin keratoses — tighten the diet.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings: test at birth.</li><li>Pregnancy: specialist metabolic management.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful legs and weakness", "Neurological crisis — nitisinone, analgesia, monitor breathing"],["Rising alpha-fetoprotein on treatment", "Imaging for hepatocellular carcinoma, transplant assessment"],["Eye pain and photophobia", "Check tyrosine, tighten diet, slit-lamp review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, hepatocellular carcinoma, rickets, neurological crises, corneal damage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly biochemistry; 6–12-monthly alpha-fetoprotein and imaging; lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant liver failure or vitamin D-resistant rickets", [F.s("Alpha-fetoprotein, clotting, urinary succinylacetone"), F.a, F.d("Succinylacetone raised?"), F.b([["Yes", F.e("Tyrosinaemia type 1: nitisinone and restricted diet now")], ["No", F.e("Other metabolic or hepatic causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening on tyrosine alone", "Cases missed", "Use succinylacetone"],["Nitisinone without diet", "Tyrosine rises, eye damage", "Always restrict tyrosine"],["Calling a crisis Guillain–Barré", "Wrong treatment", "Check liver, kidney and succinylacetone"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme is missing?", "Fumarylacetoacetase.")}
${qa("Intern/MO", "Diagnostic urine test?", "Succinylacetone.")}
${qa("Specialist", "How does nitisinone work?", "It inhibits 4-hydroxyphenylpyruvate dioxygenase, upstream of the block.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Consensus on diagnosis and management of tyrosinaemia type 1 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5533484" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">German-speaking consensus on tyrosinaemia type 1, 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39676394/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Nitisinone mechanism and benefit, succinylacetone screening, monitoring", "<span class='warn'>Search summary</span>", "Consensus statements"],["Presentations, crises, AFP and coagulopathy clues, eye toxicity", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ht1calc"]], "qc")}
` }
]
});
