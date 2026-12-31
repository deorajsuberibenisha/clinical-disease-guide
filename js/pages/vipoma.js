/* VIPoma (WDHA syndrome) — NEW (batch N-408, 22 Dec 2026). Related: neuroendocrine-tumours, chronic-diarrhoea-adult, potassium-adult, metabolic-acidosis, glucagonoma, multiple-endocrine-neoplasia, flushing-approach, neuroblastoma, magnesium-adult, hiv-diarrhoea. Sources (search summaries): MSD Manual Professional VIPoma (stool volumes, VIP measurement, octreotide, lanreotide, enzymes, bicarbonate, resection ~50% curative, PRRT, everolimus/sunitinib); Merck Manual (WDHA overlap with laxatives/IBD); StatPearls NBK507698 (VIP > 250 pg/mL); Azizian et al. review 2022 (PMC9048535). Osmotic gap, potassium losses, other metabolic features, malignancy rate, paediatric neural crest tumours, MEN1, imaging and steroids recalled, marked. Calculator: vipcalc. */
registerPage({
id: "vipoma",
title: "VIPoma (WDHA syndrome)",
subtitle: "MSD/Merck Manual, StatPearls NBK507698 and review PMC9048535 (via search summary): non-beta pancreatic islet tumour secreting vasoactive intestinal peptide causing WDHA syndrome — watery diarrhoea that persists with fasting, hypokalaemia, achlorhydria/hypochlorhydria, dehydration; overlaps with laxative misuse, colitis, malabsorption, IBD; fasting stool volume > 750–1000 mL/day (non-fasting > 3000 mL/day); VIP > 250 pg/mL diagnostic (measure during diarrhoea), mild rises in short bowel and IBD; fluids, electrolytes and bicarbonate first (prevent acidosis); octreotide usually controls diarrhoea (large doses may be needed), then long-acting octreotide or lanreotide, add pancreatic enzymes; resection curative in ~50% of localised tumours; debulking for metastases; PRRT for SSTR-positive, everolimus/sunitinib; chemotherapy not curative. Recalled: \"pancreatic cholera\"; secretory diarrhoea with low stool osmotic gap (< 50 mOsm/kg); stool potassium losses huge (up to 300 mmol/day); hypercalcaemia, hyperglycaemia, flushing, tetany (low magnesium); most are malignant with liver metastases at diagnosis; children — ganglioneuroblastoma/neuroblastoma can secrete VIP; MEN1 in ~5%; localise with CT/MRI, DOTATATE PET; glucocorticoids as adjunct.",
age: "Adults (30–50); children (neural crest tumours)", specs: ["onc","gi","endo"],
keywords: ["vipoma","wdha syndrome","verner morrison","pancreatic cholera","watery diarrhoea hypokalaemia","secretory diarrhoea tumour","vasoactive intestinal peptide","diarrhoea persists fasting","hypokalaemia diarrhoea achlorhydria"],
related: ["neuroendocrine-tumours","chronic-diarrhoea-adult","potassium-adult","metabolic-acidosis","glucagonoma","multiple-endocrine-neoplasia","flushing-approach","neuroblastoma","magnesium-adult","hiv-diarrhoea"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Profuse watery diarrhoea (often several litres a day) that continues when the patient fasts, with severe low potassium, metabolic acidosis and dehydration, is a secretory diarrhoea; when infection, laxatives and other causes are excluded, check plasma VIP during diarrhoea — above 250 pg/mL means a VIPoma; resuscitate with fluids, potassium and bicarbonate, start octreotide, image the pancreas and refer for surgery.${r(1,2)}</p>
<div class="glance">
<div><h4>Stool</h4><p>&gt; 1 L/day fasting.</p></div>
<div><h4>K⁺</h4><p>Very low.</p></div>
<div><h4>Gap</h4><p>Low osmotic.</p></div>
<div><h4>Test</h4><p>VIP &gt; 250.</p></div>
<div><h4>First</h4><p>Fluids, K, HCO₃.</p></div>
<div><h4>Drug</h4><p>Octreotide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic large-volume diarrhoea with hypokalaemia after stool infections are excluded needs admission for IV ${dr("ringer_lactate")}, ${dr("kcl")} and ${dr("sodium_bicarbonate")}; ${dr("octreotide")} is available at JDWNRH; VIP assay and DOTATATE PET need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 per 10 million per year; most in the pancreatic tail and malignant (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>VIP activates intestinal adenylate cyclase, causing massive chloride and water secretion, and inhibits gastric acid; potassium and bicarbonate are lost in stool.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>VIP cut-offs vary between laboratories.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Watery, tea-coloured, odourless diarrhoea, often > 3 L/day.</li><li>Weakness, cramps, lethargy (hypokalaemia), dehydration, AKI.</li><li>Flushing, hypercalcaemia, hyperglycaemia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Laxative misuse", "Stops with fasting/monitoring, stool laxative screen"],["Infection (cholera, Cryptosporidium)", "Acute, stool tests"],["Microscopic colitis", "Biopsy"],["Carcinoid syndrome", "Flushing, high 5-HIAA"],["Gastrinoma", "Ulcers, high acid, high gastrin"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool volume, electrolytes, osmotic gap; U&amp;E, Mg, Ca, glucose, bicarbonate.</li><li>Plasma VIP (during diarrhoea), chromogranin A.</li><li>CT/MRI pancreas, DOTATATE PET; MEN1 screen.</li></ul>
` },

{ id: "staging", title: "VIPoma tool", html: `
<p>Enter values: the tool interprets diarrhoea type and VIP level.</p>
<div class="calc" data-calc="vipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate: IV fluids, ${dr("kcl")}, ${dr("sodium_bicarbonate")}, magnesium.${r(1,2)}</li><li>${dr("octreotide")} (increase dose as needed), then long-acting analogue; pancreatic enzymes.</li><li>Surgical resection; debulking/liver-directed therapy for metastases.</li><li>PRRT, everolimus/sunitinib; glucocorticoids as adjunct.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Octreotide: gallstones, steatorrhoea, glucose changes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: consider neuroblastoma/ganglioneuroblastoma secreting VIP.</li><li>MEN1: screen family.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["K 1.9 with 5 L/day stool", "ICU-level replacement, cardiac monitoring"],["Diarrhoea persists on octreotide", "Dose increase, steroids, PRRT"],["Child with diarrhoea and abdominal mass", "Neuroblastoma work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypokalaemic arrhythmia, AKI, acidosis, death from dehydration, metastatic disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Electrolytes, VIP, imaging every 3–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Large-volume diarrhoea persisting on fasting", [F.s("Stool osmotic gap, infection/laxative screen"), F.a, F.d("Secretory + VIP > 250?"), F.b([["Yes", F.e("Octreotide, imaging, surgery")], ["No", F.e("Other secretory causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling IBS", "Fatal electrolyte loss", "Measure stool volume"],["VIP taken when well", "False negative", "Measure during diarrhoea"],["Not replacing bicarbonate", "Severe acidosis", "Check gas"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WDHA stands for?", "Watery diarrhoea, hypokalaemia, achlorhydria.")}
${qa("Intern/MO", "Diagnostic VIP level?", "Above 250 pg/mL.")}
${qa("Specialist", "First-line medical therapy?", "Somatostatin analogue (octreotide).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. VIPoma (via search summary). <a href="https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/vipoma" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls. VIPoma (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK507698/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Syndrome, stool volume, VIP, octreotide, surgery", "<span class='warn'>Search summary</span>", "MSD/StatPearls"],["Osmotic gap, paediatric causes, MEN1", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vipcalc"]], "qc")}
` }
]
});
