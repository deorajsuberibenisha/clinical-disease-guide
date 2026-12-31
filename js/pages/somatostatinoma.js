/* Somatostatinoma — NEW (batch N-412, 22 Dec 2026). Related: neuroendocrine-tumours, glucagonoma, vipoma, multiple-endocrine-neoplasia, gallstones-adult, exocrine-pancreatic-insufficiency, pancreatic-cancer, neurocutaneous-syndromes, von-hippel-lindau, pancreatic-cystic-lesions. Sources (search summaries): Endotext Somatostatinoma (features, fasting somatostatin, NF1 ampullary, naming, MEN1, VHL, Pacak–Zhuang); StatPearls (statpearls 71557, NBK551613 — gallstones 70%, diabetes 60%); Medscape (diabetes 95%); PMC7811659; PubMed 25905263, 3041116; Wikipedia (mechanism). Site distribution, size/metastasis, duodenal presentation, psammoma bodies, imaging, treatment options, survival recalled, marked. Calculator: somcalc. */
registerPage({
id: "somatostatinoma",
title: "Somatostatinoma",
subtitle: "Endotext, StatPearls, reviews (via search summary): very rare (~1 in 40 million/year); classic triad diabetes, gallstones, steatorrhoea, plus hypochlorhydria and weight loss; gallstones ~70%, diabetes ~60% of symptomatic cases (one source 95%); mechanism — somatostatin inhibits insulin, CCK and gastrin; tumour termed somatostatinoma only with clinical syndrome and inappropriate somatostatin levels; fasting plasma somatostatin required; most are silent; duodenal/ampullary somatostatin-producing NENs associated with NF1 (designated somatostatin-producing NEN, not somatostatinoma, if no syndrome); MEN1 commonest hereditary association; VHL; Pacak–Zhuang syndrome. Recalled: ~55–60% pancreatic (head), rest duodenal/ampullary; pancreatic tumours large (> 5 cm) and often metastatic (liver) at diagnosis; duodenal present with obstructive jaundice, pancreatitis, bleeding; psammoma bodies in duodenal NF1 tumours; imaging CT/MRI, EUS, somatostatin-receptor PET (Ga-68 DOTATATE); chromogranin A; surgery (Whipple or distal pancreatectomy) for localised disease; somatostatin analogues (octreotide/lanreotide) for symptoms/progression, PRRT, everolimus, sunitinib, chemotherapy (CAPTEM) for advanced; 5-year survival ~60–75% overall, better if localised; manage diabetes, pancreatic enzymes, cholecystectomy.",
age: "Adults (mean ~50 years)", specs: ["onc","gi","endo","surg"],
keywords: ["somatostatinoma","somatostatin tumour","diabetes gallstones steatorrhoea","inhibitory syndrome","ampullary neuroendocrine tumour","duodenal somatostatinoma nf1","pancreatic neuroendocrine tumour somatostatin","d cell tumour"],
related: ["neuroendocrine-tumours","glucagonoma","vipoma","multiple-endocrine-neoplasia","gallstones-adult","exocrine-pancreatic-insufficiency","pancreatic-cancer","neurocutaneous-syndromes","von-hippel-lindau","pancreatic-cystic-lesions"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">New mild diabetes, gallstones and fatty diarrhoea with weight loss, plus a pancreatic or duodenal mass, suggest a somatostatinoma — a rare neuroendocrine tumour; confirm with a raised fasting somatostatin and somatostatin-receptor imaging, look for MEN1, NF1 or VHL, resect localised tumours (Whipple or distal pancreatectomy), and use somatostatin analogues, PRRT or targeted therapy for metastatic disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>DM, stones, steatorrhoea.</p></div>
<div><h4>Site</h4><p>Pancreas, duodenum.</p></div>
<div><h4>Test</h4><p>Fasting somatostatin.</p></div>
<div><h4>Image</h4><p>DOTATATE PET.</p></div>
<div><h4>Genes</h4><p>MEN1, NF1, VHL.</p></div>
<div><h4>Treat</h4><p>Resection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a pancreatic/duodenal mass with diabetes and steatorrhoea should be imaged at JDWNRH; somatostatin assay, DOTATATE PET and surgery need referral abroad; manage diabetes with ${dr("metformin")}/${dr("insulin_soluble")} and steatorrhoea with pancreatic enzymes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Less than 1% of pancreatic NETs (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>D-cell tumour secretes somatostatin, suppressing insulin (diabetes), CCK (gallstones, steatorrhoea), gastrin (hypochlorhydria) and pancreatic exocrine secretion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of diabetes and naming of syndrome-free tumours vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Diabetes, gallstones, steatorrhoea/diarrhoea, weight loss.</li><li>Duodenal: jaundice, pancreatitis, GI bleeding.</li><li>Abdominal pain, mass, liver metastases.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pancreatic adenocarcinoma", "CA19-9, hypodense mass, no hormone"],["Glucagonoma", "Necrolytic migratory erythema"],["VIPoma", "Watery diarrhoea, hypokalaemia"],["Chronic pancreatitis", "Calcification, alcohol"],["Gastrinoma", "Ulcers, high acid"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting plasma somatostatin, chromogranin A.</li><li>CT/MRI, EUS-guided biopsy (Ki-67 grade).</li><li>Ga-68 DOTATATE PET.</li><li>Genetic testing (MEN1, NF1, VHL).</li></ul>
` },

{ id: "staging", title: "Somatostatinoma tool", html: `
<p>Enter somatostatin and tumour size: the tool suggests diagnosis and management.</p>
<div class="calc" data-calc="somcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Localised: surgical resection; cholecystectomy at surgery.${r(1,2)}</li><li>Metastatic: ${dr("octreotide")}/lanreotide, PRRT, everolimus, sunitinib, chemotherapy.</li><li>Supportive: diabetes care, pancreatic enzymes, nutrition.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Somatostatin analogues worsen gallstones and glucose — monitor.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>NF1: duodenal tumours, screen ampulla.</li><li>MEN1: screen relatives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ampullary NET in NF1 without syndrome", "Somatostatin-producing NEN: resect"],["Liver metastases at diagnosis", "Systemic therapy, MDT"],["Diabetes worsens on octreotide", "Adjust insulin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Metastases, malnutrition, cholangitis, pancreatitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging and somatostatin every 3–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diabetes + gallstones + steatorrhoea + mass", [F.s("Fasting somatostatin, CT/EUS"), F.a, F.d("Raised and localised?"), F.b([["Localised", F.e("Resection")], ["Metastatic", F.e("SSA/PRRT/targeted")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing diabetes to age", "Missed tumour", "Consider triad"],["No genetic testing", "Missed MEN1/NF1", "Test"],["Forgetting cholecystectomy", "Later gallstone disease", "Do at surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Diabetes, gallstones, steatorrhoea.")}
${qa("Intern/MO", "Hereditary syndrome with ampullary tumours?", "NF1.")}
${qa("Specialist", "Imaging of choice?", "Somatostatin-receptor PET (DOTATATE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Endotext. Somatostatinoma (via search summary). <a href="https://www.endotext.org/wp-content/uploads/pdfs/somatostatinoma.pdf" target="_blank" rel="noopener">Endotext</a></li>
<li id="ref-2">StatPearls. Somatostatinoma (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK551613" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, mechanism, definition, NF1/MEN1", "<span class='warn'>Search summary</span>", "Endotext/StatPearls"],["Sites, imaging, treatment, survival", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "somcalc"]], "qc")}
` }
]
});
