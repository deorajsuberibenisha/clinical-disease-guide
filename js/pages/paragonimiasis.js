/* Paragonimiasis (lung fluke). NEW disease (batch N-95, 9 Dec 2026). Related: tb-adult, tb-child, hypereosinophilic-syndrome, neurocysticercosis, epilepsy-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: praziquantel and triclabendazole not found.
   Merck Manual Professional, Paragonimiasis (read directly 9 Dec 2026: Paragonimus westermani and related species; eating raw, salted,
   pickled, smoked or undercooked freshwater crabs or crayfish; larvae cross gut, diaphragm, pleura into lung; most asymptomatic; acute —
   diarrhoea, abdominal pain, fever, cough, urticaria, hepatosplenomegaly, lung changes, eosinophilia; chronic — chronic cough, chest pain,
   sputum, haemoptysis, dyspnoea; resembles and often confused with tuberculosis; pleural effusion; cerebral — space-occupying lesions,
   seizures, aphasia, paresis, visual disturbance; migratory skin swellings; diagnosis — sputum and stool microscopy for eggs, serology;
   imaging — cavities, ring shadows, effusion, pneumothorax; treatment — praziquantel 3 times daily for 2 days; multiple courses may be
   needed extrapulmonary; short glucocorticoid course with praziquantel for cerebral; triclabendazole acceptable where available).
   Singh TS et al. Paragonimus & paragonimiasis in India. Indian J Med Res 2012 (PMC3461730, open access: endemic in north-eastern Indian
   states (Manipur and others); undercooked crabs and raw crab extract main source; mimics pulmonary TB; recurrent haemoptysis mistaken for
   smear-negative TB).
   WHO, Foodborne trematode infections (read directly: lung — chronic cough, blood-stained sputum, chest pain, dyspnoea, fever; confused with
   tuberculosis; extrapulmonary sites; praziquantel and triclabendazole both usable for paragonimiasis). */
registerPage({
id: "paragonimiasis",
title: "Paragonimiasis (Lung Fluke)",
subtitle: "A lung fluke caught by eating raw, pickled or undercooked freshwater crabs or crayfish. It causes a long-lasting cough with rusty or bloody sputum and chest pain — so it is very often mistaken for tuberculosis. It is endemic in north-east India, next to Bhutan. Two days of praziquantel tablets is the treatment of choice, so the diagnosis is well worth making.",
age: "Any age", specs: ["id", "resp", "medicine"],
keywords: ["paragonimiasis", "Paragonimus", "lung fluke", "crab lung infection", "haemoptysis not TB", "smear-negative TB mimic", "pulmonary distomiasis", "endemic haemoptysis", "praziquantel lung"],
related: ["tb-adult", "tb-child", "hypereosinophilic-syndrome", "neurocysticercosis"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic cough with blood-stained sputum, chest pain or pleural effusion, sputum negative for TB, in someone who eats raw or undercooked crabs or crayfish = think paragonimiasis (Merck; WHO).${r(1)}${r(3)} It is endemic in north-east India and often mistaken for smear-negative TB (Singh 2012).${r(2)} Look for eggs in sputum and stool and request serology. Praziquantel 3 times daily for 2 days is the treatment of choice (Merck).</p>
<div class="glance">
<div><h4>Source</h4><p>Raw crabs, crayfish.</p></div>
<div><h4>Lungs</h4><p>Cough, haemoptysis.</p></div>
<div><h4>Mimics</h4><p>Tuberculosis.</p></div>
<div><h4>Clue</h4><p>Eosinophilia.</p></div>
<div><h4>Test</h4><p>Sputum/stool eggs, serology.</p></div>
<div><h4>Treat</h4><p>Praziquantel × 2 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section; praziquantel and triclabendazole were not found on the NEML 2025. Paragonimiasis is endemic in north-eastern Indian states bordering Bhutan (Singh 2012). Before starting — or when there is no response to — TB treatment for smear-negative 'TB' with haemoptysis, ask about eating crabs and check the eosinophil count.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Parasite", "Paragonimus westermani and related species; several species in India (Merck; Singh 2012)"],
["Source", "Raw, salted, pickled, smoked or undercooked freshwater crabs or crayfish; raw crab extract (Merck; Singh 2012)"],
["Where", "Asia, Africa, Latin America (WHO); north-east India (Singh 2012)"],
["Course", "Most infections silent (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Paragonimus", [F.s("Larvae eaten in crab/crayfish"), F.a, F.e("Cross gut wall, diaphragm and pleura"), F.a, F.e("Adult flukes in lung cysts; eggs coughed up"), F.a, F.b([["Lung", F.e("Cough, haemoptysis, effusion")], ["Brain (ectopic)", F.e("Seizures, weakness")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck prefers praziquantel; WHO accepts praziquantel or triclabendazole; Merck calls triclabendazole acceptable where available.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Phase", "Features"], [
["Acute", "Diarrhoea, abdominal pain, fever, cough, urticaria, big liver/spleen, eosinophilia (Merck)"],
["Chronic lung", "Chronic cough, rusty or bloody sputum, chest pain, breathlessness, fever (Merck; WHO)"],
["Pleura", "Effusion, pneumothorax (Merck)"],
["Brain", "Seizures, speech or vision problems, weakness (Merck)"],
["Skin", "Migratory swellings or nodules (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pulmonary tuberculosis", "AFB/GeneXpert positive — see tb-adult"],
["Bronchiectasis, lung cancer", "Imaging, history"],
["Löffler syndrome", "Transient infiltrates (Merck)"],
["Neurocysticercosis (brain lesions)", "Pork, imaging — see neurocysticercosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Sputum microscopy for eggs (several samples)", "Diagnosis (Merck)"],
["Stool microscopy", "Swallowed eggs (Merck)"],
["Pleural fluid", "Eggs, eosinophils (Merck)"],
["Serology", "Antibodies (Merck)"],
["Blood count", "Eosinophilia (Merck)"],
["Chest X-ray / CT", "Ring shadows, cavities, effusion (Merck)"],
["TB tests", "Exclude TB"],
["Brain imaging if neurological signs", "Cerebral lesions (Merck)"]])}
` },

{ id: "staging", title: "Lung fluke helper", html: `
<p>Tick findings; the tool flags when to suspect paragonimiasis and how to treat (Merck; WHO).</p>
<div class="calc" data-calc="paragoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Praziquantel 3 times daily for 2 days</b> — drug of choice (Merck).${r(1)}</li>
<li>Triclabendazole is an alternative where available (Merck; WHO).${r(3)}</li>
<li>Extrapulmonary disease may need several courses (Merck).</li>
<li><b>Cerebral</b>: short course of glucocorticoids with praziquantel (Merck).</li>
<li>Prevention: eat crabs and crayfish only well cooked.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Regimen", "Source"], [
["Praziquantel", "3 times daily for 2 days; weight-based dose per monograph", "Merck; WHO"],
["Triclabendazole", "Alternative", "Merck; WHO"],
[dr("prednisolone") + " / glucocorticoid", "Short course with praziquantel in cerebral disease", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Communities eating raw crab or crab extract", "Main risk (Singh 2012)"],
["Patients 'failing' TB treatment", "Consider paragonimiasis (Singh 2012)"],
["Cerebral disease", "Steroid cover (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Boy, 12, haemoptysis 6 months, sputum AFB negative ×3, eats undercooked crabs", "Sputum for eggs, eosinophils, serology"],
["Adult on TB treatment, no better, eosinophilia", "Rethink — paragonimiasis"],
["Young man, seizures, lung ring shadows, crab-eater", "Brain imaging; praziquantel with steroids"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Pleural effusion, pneumothorax", "Merck"],
["Lung abscess, cavities", "Merck"],
["Cerebral lesions, seizures", "Merck"],
["Unnecessary TB treatment", "Singh 2012"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review symptoms and imaging after treatment; extrapulmonary disease may need repeat courses (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Paragonimus westermani egg", src: "images/paragonimus-egg.jpg", mod: "Light microscopy (wet mount)", ctx: "Paragonimiasis", loc: "Sputum or stool", find: "A golden-brown, thick-shelled oval egg with a flattened cap (operculum) at one end", interp: "Paragonimus egg — diagnostic when found in sputum or stool (Merck)", by: "CDC PHIL (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Paragonimus_westermani_01.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic cough + haemoptysis", [F.s("TB tests"), F.a, F.d("TB negative or no response?"), F.a, F.b([["Yes", F.d("Eats crabs/crayfish? Eosinophilia?")], ["No", F.ok("Treat TB")]]), F.a, F.s("Sputum/stool eggs, serology"), F.a, F.e("Praziquantel × 2 days")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling all haemoptysis TB", "Wrong treatment for months", "Ask about crabs (Singh 2012)"],
["One sputum sample", "Eggs missed", "Several samples (Merck)"],
["Praziquantel alone in cerebral disease", "Inflammation", "Add steroid (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is it caught?", "Eating raw or undercooked crabs or crayfish (Merck).")}
${qa("Intern/MO", "Main mimic?", "Tuberculosis (Merck; WHO).")}
${qa("Specialist", "Treatment regimen?", "Praziquantel 3 times daily for 2 days (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Paragonimiasis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/trematodes-flukes/paragonimiasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Singh TS, Sugiyama H, Rangsiruji A. Paragonimus & paragonimiasis in India. Indian J Med Res 2012. <a href="https://europepmc.org/article/PMC/PMC3461730" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
<li id="ref-3">World Health Organization. Foodborne trematode infections. <a href="https://www.who.int/health-topics/foodborne-trematode-infections" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; no praziquantel on NEML"],
["Merck + WHO + Singh 2012", "<span class='pass'>Read directly</span>", ""],
["Praziquantel mg/kg", "<span class='unv'>Not read</span>", "Regimen only"],
["Calculator", "<span class='pass'>Tested</span>", "paragoplan"]], "qc")}` }
]
});
