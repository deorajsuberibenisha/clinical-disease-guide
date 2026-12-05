/* Neuroendocrine tumours (GI and pancreatic NETs, carcinoid syndrome, insulinoma, gastrinoma). NEW disease (batch N-50, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no NET section); NEML 2025 (octreotide 50 µg/mL injection; omeprazole; dextrose). Merck Manual
   Professional (Oncology), GI Neuroendocrine Tumors and Carcinoid Syndrome (May 2026: syndrome mostly from ileal serotonin-producing NETs,
   usually needs liver metastases (lung and ovarian can cause it without); flushing most common, diarrhoea and cramps, right-sided valve
   disease after years, wheeze in a few; urine 5-HIAA after 3 days avoiding bananas, tomatoes, plums, avocado, pineapple, eggplant,
   walnuts — normal < 10 mg/day (< 52 µmol/day), carcinoid syndrome usually > 50 mg/day (> 260 µmol/day); chromogranin A; CT/MRI;
   somatostatin-receptor imaging incl. Ga-68 DOTATATE; octreotide or lanreotide first line; telotristat for refractory diarrhoea;
   resection often curative; liver-directed therapy; everolimus; 177Lu PRRT; survival 10–15 years not unusual even with metastases).
   Merck, Insulinoma (May 2026: 1 in 250,000; median age 50; ~10% MEN1; ~80% single; ~10% malignant; Whipple triad; 48–72 h fast — 98%
   symptomatic by 48 h; glucose < 55 mg/dL (3.0 mmol/L) with symptoms, insulin > 6 µU/mL, C-peptide ≥ 0.6 ng/mL, proinsulin ≥ 5 pmol/L;
   EUS > 90% sensitive; surgery cures ~90%; diazoxide with a natriuretic). Merck, Gastrinoma (May 2026: 80% pancreas/duodenum; ~50%
   malignant; 40–60% have MEN1; aggressive or distal ulcers, diarrhoea; gastrin > 150 pg/mL in all, > 1000 pg/mL with acid hypersecretion
   diagnostic; PPIs raise gastrin; secretin test; omeprazole or esomeprazole 40 mg twice daily; octreotide 100–500 µg SC two to three
   times daily; LAR 20–30 mg IM monthly; 5- and 10-year survival > 90% after complete resection of an isolated tumour).
   NCI PDQ GI Neuroendocrine Tumors Treatment (HP, updated 9 May 2025: incidence ~2 per 100,000; carcinoid syndrome in < 20% of NET
   patients, ~35% of small-intestine NETs; carcinoid heart disease in > 1/3 with syndrome; 5-HIAA specificity ~88%, sensitivity as low as
   35%; octreotide relieved diarrhoea/flushing in ~70%; octreotide LAR 30 mg IM every 28 days (PROMID: time to progression 14.3 vs 6
   months); somatostatin analogue before any procedure to prevent carcinoid crisis — mandatory; avoid calcium and catecholamines in
   crisis; surgery the only curative therapy; rectal NET 5-year survival stage I 97%). */
registerPage({
id: "neuroendocrine-tumours",
title: "Neuroendocrine Tumours (Carcinoid, Insulinoma, Gastrinoma)",
subtitle: "Usually slow-growing tumours of hormone-making cells in the gut, pancreas and lung. Many are found by chance; some release hormones — serotonin (carcinoid syndrome: flushing and diarrhoea), insulin (insulinoma: fasting hypoglycaemia) or gastrin (gastrinoma: severe ulcers). Surgery can cure localised tumours; somatostatin analogues control hormone symptoms.",
age: "Adults, mean age about 60; younger in MEN1", specs: ["medicine", "surg"],
keywords: ["neuroendocrine tumour", "NET", "carcinoid", "carcinoid syndrome", "flushing diarrhoea", "5-HIAA", "chromogranin A", "octreotide", "insulinoma", "Whipple triad", "fasting hypoglycaemia", "gastrinoma", "Zollinger-Ellison", "MEN1", "carcinoid heart disease", "DOTATATE"],
related: ["appendicitis-adult", "pancreatic-cancer", "gerd-adult", "colorectal-cancer-adult", "valvular-heart-disease", "lung-cancer-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">NETs arise from hormone-producing cells, mostly in the gut and pancreas. Incidence is about 2 per 100,000 (NCI).${r(3)} Many grow slowly; survival of 10–15 years is not unusual even with metastases (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Carcinoid syndrome</h4><p>Flushing, diarrhoea, wheeze, right-heart valve disease; usually means liver metastases (Merck).</p></div>
<div><h4>Test</h4><p>24-h urine 5-HIAA: normal &lt; 10 mg/day; syndrome usually &gt; 50 mg/day (Merck).</p></div>
<div><h4>Insulinoma</h4><p>Whipple triad; 72-hour fast with insulin and C-peptide (Merck).</p></div>
<div><h4>Gastrinoma</h4><p>Severe or unusual ulcers + diarrhoea; gastrin &gt; 1000 pg/mL with high acid (Merck).</p></div>
<div><h4>Treat</h4><p>Surgery if localised; ${dr("octreotide")} / lanreotide for symptoms and growth.</p></div>
<div><h4>Before any procedure</h4><p>Octreotide to prevent carcinoid crisis (NCI).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no NET section. <b>Octreotide</b> (50 µg/mL short-acting injection), <b>omeprazole</b> and <b>dextrose</b> are on the NEML; long-acting somatostatin analogues, telotristat, everolimus, diazoxide and PRRT are not. Urine 5-HIAA, chromogranin A, DOTATATE PET and EUS need referral laboratories or treatment abroad. A NET found in an appendix specimen at a district hospital should be reported to the surgeon and oncology team at JDWNRH.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Key facts (Merck; NCI)"], [
["Small-intestine (ileal) NET", "Commonest cause of carcinoid syndrome; syndrome in about 35% (NCI)"],
["Appendix, rectum", "Often small and found by chance; good survival (NCI)"],
["Lung (bronchial) NET", "Can cause syndrome without liver metastases (Merck)"],
["Insulinoma", "1 in 250,000; median age 50; ~80% single, ~10% malignant, ~10% with MEN1 (Merck)"],
["Gastrinoma", "Duodenum/pancreas (80%); ~50% malignant; 40–60% have MEN1 (Merck)"],
["Carcinoid heart disease", "In more than a third of patients with the syndrome (NCI)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Carcinoid syndrome", [F.s("Ileal NET makes serotonin"), F.a, F.d("Liver inactivates it — unless liver metastases"), F.a, F.e("Serotonin and other substances reach the circulation"), F.a, F.b([["Skin", F.e("Flushing")], ["Gut", F.e("Diarrhoea, cramps")], ["Heart", F.e("Tricuspid and pulmonary valve fibrosis")], ["Lung", F.e("Wheeze")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NCI PDQ", "This guide"], [
["5-HIAA", "Normal < 10 mg/day; syndrome > 50 mg/day", "Specificity ~88%, sensitivity as low as 35%", "Normal result does not exclude a NET"],
["Long-acting analogue dose", "Gastrinoma: LAR 20–30 mg monthly", "Octreotide LAR 30 mg every 28 days (PROMID)", "Specialist; not on NEML"],
["Crisis prophylaxis", "Not dosed", "Mandatory before any procedure; no dose given", "Give octreotide; dose per anaesthetic/oncology protocol"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Flushing", "Most common, often earliest; head and neck (Merck)"],
["Diarrhoea and cramps", "Often the main complaint (Merck)"],
["Wheeze", "A few patients (Merck)"],
["Right heart failure", "Tricuspid regurgitation, pulmonary stenosis after years (Merck)"],
["Hypoglycaemia (insulinoma)", "Confusion, sweating, odd behaviour when fasting or exercising"],
["Peptic ulcer disease (gastrinoma)", "Severe, recurrent, beyond the duodenal bulb (up to 25%); diarrhoea often first (Merck)"],
["Mass effects", "Bowel obstruction, bleeding, liver enlargement"],
["Incidental", "Found at appendicectomy, endoscopy or imaging"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Menopausal flushing", "Age, no diarrhoea, normal 5-HIAA"],
["Irritable bowel syndrome", "No flushing, normal tests"],
["Mastocytosis, anaphylaxis", "Hives, tryptase"],
["Medullary thyroid cancer, phaeochromocytoma", "Calcitonin; catecholamines"],
["Exogenous insulin or sulfonylurea", "Low C-peptide (insulin) or positive drug screen (Merck)"],
["Hypergastrinaemia from PPIs, atrophic gastritis, renal failure", "Not a gastrinoma (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["24-h urine 5-HIAA", "Avoid bananas, tomatoes, plums, avocado, pineapple, eggplant, walnuts for 3 days; stop guaifenesin, methocarbamol, phenothiazines (Merck)"],
["Chromogranin A", "With 5-HIAA to raise sensitivity (Merck); more sensitive, less specific (NCI)"],
["CT / MRI", "Primary and liver metastases"],
["Somatostatin-receptor imaging (Ga-68 DOTATATE PET)", "Localisation, staging, PRRT eligibility (Merck)"],
["Echocardiogram", "Carcinoid heart disease"],
["Insulinoma: 48–72 h supervised fast", "Glucose < 55 mg/dL (3.0 mmol/L) with symptoms; insulin > 6 µU/mL; C-peptide ≥ 0.6 ng/mL; proinsulin ≥ 5 pmol/L (Merck)"],
["Insulinoma: EUS", "> 90% sensitive (Merck)"],
["Gastrinoma: fasting gastrin", "> 150 pg/mL in all; > 1000 pg/mL + acid hypersecretion diagnostic; secretin test if lower (Merck)"],
["Calcium, PTH, prolactin", "Screen for MEN1"]])}
` },

{ id: "staging", title: "NET test interpreter", html: `
<p>Choose the question and enter results; the tool applies Merck thresholds.</p>
<div class="calc" data-calc="netcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Localised NET</h4>
<ul><li>Surgical resection — the only curative treatment (NCI); often curative for GI and bronchial NETs (Merck).${r(2)}${r(3)}</li></ul>
<h4>Carcinoid syndrome and advanced NET</h4>
<ul><li>Somatostatin analogue (${dr("octreotide")} or lanreotide) first line (Merck). Short-acting octreotide relieved diarrhoea or flushing in about 70%; octreotide LAR 30 mg IM every 28 days slowed progression (PROMID; NCI).</li>
<li>Telotristat for diarrhoea not controlled by analogues (Merck).</li>
<li>Liver metastases: resection, embolisation, radioembolisation or ablation (Merck).</li>
<li>Progressive disease: PRRT (177Lu), everolimus, sunitinib (pancreatic), chemotherapy (Merck).</li>
<li><b>Carcinoid crisis</b>: give octreotide before any surgery, anaesthesia or radiological procedure; in a crisis avoid calcium and catecholamines; support with octreotide and plasma (NCI).</li></ul>
<h4>Insulinoma</h4>
<ul><li>Surgery cures about 90% (Merck). Before surgery: frequent carbohydrate meals, ${dr("dextrose")} for hypoglycaemia; diazoxide with a diuretic if persistent.</li></ul>
<h4>Gastrinoma</h4>
<ul><li>${dr("omeprazole")} 40 mg twice daily, reduced when symptoms settle, continued indefinitely unless cured (Merck).</li>
<li>Resect if no metastases; somatostatin analogues and other systemic treatment if metastatic.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("octreotide"), "Carcinoid syndrome, crisis prevention, gastrinoma", "NEML (short-acting); gastrinoma 100–500 µg SC 2–3 times daily (Merck)"],
["Octreotide LAR / lanreotide", "Symptom and growth control", "LAR 30 mg every 28 days (NCI); not on NEML"],
[dr("omeprazole"), "Gastrinoma", "40 mg twice daily (Merck); NEML"],
[dr("dextrose"), "Insulinoma hypoglycaemia", "NEML"],
["Diazoxide", "Insulinoma", "Not on NEML"],
["Telotristat, everolimus, sunitinib, 177Lu-PRRT", "Advanced disease", "Specialist, abroad"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["MEN1 family members", "Younger; multiple pancreatic NETs; screen calcium, prolactin (Merck)"],
["Carcinoid heart disease", "Echo; cardiology; valve surgery in selected"],
["Surgery or procedures", "Octreotide cover against crisis (NCI)"],
["Pregnancy", "No specific data read — specialist"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 58, flushing + diarrhoea, enlarged liver", "Urine 5-HIAA, CT; likely metastatic ileal NET — oncology"],
["Small NET found at appendicectomy", "Report histology; refer for staging decision"],
["Man found confused after fasting, glucose 2.5 mmol/L, no diabetes", "Take insulin, C-peptide, drug screen at the time; 72-h fast — insulinoma?"],
["Recurrent jejunal ulcers + diarrhoea", "Gastrinoma — fasting gastrin off PPI if safe; check calcium (MEN1)"],
["Carcinoid patient needs a liver biopsy", "Octreotide before the procedure"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Carcinoid heart disease", "> 1/3 with syndrome (NCI)"],
["Carcinoid crisis", "Triggered by anaesthesia, surgery or radiological procedures (NCI)"],
["Severe hypoglycaemia", "Insulinoma"],
["Ulcer bleeding or perforation", "Gastrinoma"],
["Bowel obstruction, liver failure", "Advanced NET"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Long-term follow-up with markers and imaging after resection, as directed by oncology. Echo for patients with carcinoid syndrome. Family screening when MEN1 is suspected.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Carcinoid syndrome mechanism", src: "images/carcinoid-syndrome.jpg", mod: "Diagram", ctx: "Serotonin pathway in carcinoid syndrome", loc: "Tumour, liver, heart", find: "Tumour cells release serotonin (5-HT); the liver converts it to 5-HIAA (excreted in urine); excess reaching the circulation causes flushing, diarrhoea, wheeze and carcinoid heart disease", interp: "Explains why the syndrome usually needs liver metastases and why urine 5-HIAA is measured (Merck)", by: "Rubin de Celis Ferrari AC, Glasberg J, Riechelmann RP", page: "https://commons.wikimedia.org/wiki/File:Carcinoid_syndrome.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected functioning NET", [F.d("Main symptom?"), F.a, F.b([["Flushing / diarrhoea", F.e("Urine 5-HIAA + chromogranin A")], ["Fasting hypoglycaemia", F.e("Supervised fast: insulin, C-peptide")], ["Severe ulcers", F.e("Fasting gastrin (± secretin test)")]]), F.a, F.e("Localise: CT/MRI, DOTATATE PET, EUS"), F.a, F.b([["Localised", F.ok("Surgery")], ["Metastatic", F.e("Somatostatin analogue ± liver/PRRT therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["5-HIAA without diet preparation", "False result", "3 days avoiding serotonin-rich foods (Merck)"],
["Gastrin measured on PPI", "False high", "Interpret with care; PPIs raise gastrin (Merck)"],
["Procedure without octreotide in carcinoid syndrome", "Carcinoid crisis", "Octreotide cover (NCI)"],
["Treating crisis hypotension with adrenaline", "Worsens crisis", "Avoid catecholamines (NCI)"],
["Missing MEN1", "Other tumours missed", "Calcium, PTH, prolactin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does carcinoid syndrome usually need liver metastases?", "The liver breaks down serotonin from gut tumours before it reaches the circulation.")}
${qa("Intern/MO", "Which valves does carcinoid heart disease affect?", "Right-sided: tricuspid and pulmonary.")}
${qa("Intern/MO", "Whipple triad?", "Symptoms of hypoglycaemia, low glucose at the time, relief with glucose.")}
${qa("Specialist", "Diagnostic gastrin level in gastrinoma?", "> 1000 pg/mL with gastric acid hypersecretion (Merck).")}
${qa("Specialist", "What must be given before surgery in carcinoid syndrome?", "A somatostatin analogue (octreotide) to prevent carcinoid crisis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Gastrointestinal Neuroendocrine Tumors and Carcinoid Syndrome; Insulinoma; Gastrinoma. May 2026. <a href="https://www.merckmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/gastrointestinal-neuroendocrine-tumors-and-carcinoid-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">National Cancer Institute. Gastrointestinal Neuroendocrine Tumors Treatment (PDQ®) — Health Professional Version. Updated 9 May 2025. <a href="https://www.cancer.gov/types/gi-neuroendocrine-tumors/hp/gi-neuroendocrine-treatment-pdq" target="_blank" rel="noopener">cancer.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; octreotide on NEML"],
["Merck NET, insulinoma, gastrinoma", "<span class='pass'>Read directly</span>", "May 2026"],
["NCI PDQ GI NET", "<span class='pass'>Read directly</span>", "May 2025"],
["5-HIAA interpretation", "<span class='pass'>2 sources</span>", "Merck + NCI"],
["Octreotide crisis-prophylaxis dose", "<span class='unv'>Not read</span>", "Neither source gives a dose"],
["Insulinoma fast thresholds; gastrin thresholds", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "netcheck"]], "qc")}` }
]
});
