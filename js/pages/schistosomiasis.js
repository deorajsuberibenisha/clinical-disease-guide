/* Schistosomiasis (bilharzia). NEW disease (batch N-90, 9 Dec 2026). Related: bladder-kidney-cancer, pulmonary-hypertension, cirrhosis-adult, hiv-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: praziquantel not found.
   Merck Manual Professional, Schistosomiasis (Sept 2026, read directly 9 Dec 2026: blood flukes acquired through skin in contaminated
   fresh water; > 200 million infected; S. haematobium — urinary disease, Africa, Middle East, Turkey, India foci; S. mansoni — Africa,
   Middle East, South America, Caribbean; S. japonicum — China, Philippines, Thailand, Indonesia; S. mekongi/malayensis — SE Asia;
   cercarial dermatitis; acute schistosomiasis (Katayama fever) 14–84 days after heavy exposure; chronic — bloody diarrhoea, hepatosplenic
   fibrosis, portal hypertension, varices; pulmonary — cor pulmonale; urinary — haematuria, dysuria, chronic cystitis, strictures,
   hydronephrosis, bladder squamous cell carcinoma, iron deficiency anaemia; female genital schistosomiasis — bleeding, pain, infertility,
   ectopic pregnancy, HIV risk; male genital; neuroschistosomiasis — transverse myelitis, seizures; medical emergency; diagnosis — eggs in
   urine (S. haematobium) or faeces; serology for travellers ≥ 6–12 weeks after exposure; treatment — acute: glucocorticoid (low-dose
   prednisone 5 days) then praziquantel, repeated 4–6 weeks later; chronic: 1 day of praziquantel, 2 doses (haematobium, mansoni,
   intercalatum) or 3 doses (japonicum, mekongi); asymptomatic travellers treated 6–8 weeks after last exposure; adverse effects mild;
   WHO-recommended for > 2 years, pregnant women after first trimester, lactating women; prevention — avoid fresh water contact).
   WHO fact sheet, Schistosomiasis (read 9 Dec 2026: ≥ 253.7 million needed preventive treatment in 2024; > 100.5 million treated;
   control by periodic large-scale praziquantel plus water, sanitation, hygiene, snail control; haematuria classic sign; bladder cancer,
   kidney damage; female genital schistosomiasis and HIV risk; children vulnerable; ~14 353 deaths/year, likely underestimated). */
registerPage({
id: "schistosomiasis",
title: "Schistosomiasis (Bilharzia)",
subtitle: "A worm infection caught by swimming, wading or washing in fresh water where certain snails live — mainly in Africa, parts of the Middle East, South America and parts of Asia. Tiny larvae enter through the skin. Years later the eggs damage the bladder (blood in urine) or the gut and liver. One day of praziquantel cures most infections. Relevant in Bhutan for people who have worked, studied or travelled in endemic countries.",
age: "Any age; school-age children most affected in endemic areas", specs: ["id", "medicine", "uro", "gi"],
keywords: ["schistosomiasis", "bilharzia", "bilharziasis", "Schistosoma haematobium", "Schistosoma mansoni", "Schistosoma japonicum", "Katayama fever", "swimmer's itch", "blood in urine travel Africa", "praziquantel", "female genital schistosomiasis", "neuroschistosomiasis"],
related: ["bladder-kidney-cancer", "pulmonary-hypertension", "cirrhosis-adult", "hiv-adult", "worms-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Blood in urine, or bloody diarrhoea, in someone who has had contact with fresh water in Africa, the Middle East, South America or parts of Asia = think schistosomiasis (Merck; WHO).${r(1)}${r(2)} Diagnose by eggs in urine or stool, or serology in travellers ≥ 6–12 weeks after exposure. Treat with one day of praziquantel (2 or 3 doses by species).</p>
<div class="glance">
<div><h4>Catch</h4><p>Skin contact with fresh water.</p></div>
<div><h4>Scale</h4><p>&gt; 200 million infected (Merck).</p></div>
<div><h4>Urinary</h4><p>S. haematobium: haematuria.</p></div>
<div><h4>Intestinal</h4><p>S. mansoni, japonicum: gut, liver.</p></div>
<div><h4>Acute</h4><p>Katayama fever, 2–12 weeks.</p></div>
<div><h4>Treat</h4><p>Praziquantel, 1 day.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and praziquantel was not found in the NEML 2025 text — confirm supply through the referral hospital pharmacy. Ask every patient with unexplained haematuria, bloody diarrhoea, or splenomegaly about work, study, peacekeeping or travel in endemic countries. Merck lists foci of S. haematobium in India and S. japonicum in China and South-East Asia.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Species", "Main disease", "Where (Merck)"], [
["S. haematobium", "Urinary and genital", "Africa, Middle East, Turkey; foci in India"],
["S. mansoni", "Intestinal and liver", "Africa, Middle East, parts of South America and Caribbean"],
["S. japonicum", "Intestinal and liver", "China, Philippines, Thailand, Indonesia"],
["S. mekongi, S. malayensis", "Intestinal and liver", "South-East Asia"]])}
<p>At least 253.7 million people needed preventive treatment in 2024 (WHO). Deaths are estimated at about 14 000 a year and likely underestimated (WHO).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Schistosome life cycle", [F.s("Eggs in urine/stool reach fresh water"), F.a, F.e("Larvae infect snails"), F.a, F.e("Cercariae penetrate human skin"), F.a, F.e("Adult worms in veins; lay eggs"), F.a, F.b([["Eggs in bladder", F.e("Haematuria, fibrosis, cancer")], ["Eggs in liver/gut", F.e("Portal hypertension, varices")]])])}
<p>Symptoms are caused mainly by the body's reaction to the eggs (WHO).</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "WHO", "This guide"], [
["Approach", "Individual diagnosis and treatment", "Periodic mass praziquantel in endemic communities", "Individual diagnosis and treatment for patients outside endemic communities"],
["Young children", "WHO recommends for > 2 years; ≤ 2 years clinical judgement", "Children especially vulnerable", "Specialist advice for ≤ 2 years"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage / type", "Features", "Source"], [
["Skin entry", "Itchy rash where cercariae entered (swimmer's itch)", "Merck"],
["Acute (Katayama fever)", "Fever, chills, myalgia, cough, hives 14–84 days after heavy exposure", "Merck"],
["Urinary", "Haematuria, painful urination, frequency; later hydronephrosis", "Merck; WHO"],
["Intestinal", "Abdominal pain, bloody diarrhoea", "Merck; WHO"],
["Hepatosplenic", "Big spleen, varices, vomiting blood", "Merck"],
["Female genital", "Bleeding after sex, pelvic pain, infertility", "Merck; WHO"],
["Neurological", "Transverse myelitis, seizures — emergency", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Urinary tract infection", "Culture positive; no exposure"],
["Bladder or kidney cancer", "Older; smoker — see bladder-kidney-cancer"],
["Kidney stones", "Colic; imaging"],
["Inflammatory bowel disease, amoebic dysentery", "Stool tests; colonoscopy"],
["Cirrhosis from hepatitis or alcohol", "Liver tests; viral serology"],
["Other causes of fever after travel (malaria)", "Test for malaria"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Urine microscopy for eggs", "S. haematobium (Merck)"],
["Stool microscopy for eggs", "Other species (Merck)"],
["Serology (antibody)", "Travellers; ≥ 6–12 weeks after last water contact; does not show activity (Merck)"],
["FBC", "Iron-deficiency anaemia (Merck)"],
["Ultrasound of bladder, kidneys, liver", "Hydronephrosis, fibrosis, portal hypertension"],
["Cystoscopy / biopsy", "Bladder masses, cancer (Merck)"],
["MRI spine/brain", "Neurological symptoms (Merck)"]])}
` },

{ id: "staging", title: "Schistosomiasis helper", html: `
<p>Tick the exposure and symptoms; the tool suggests the type, tests and treatment timing (Merck).</p>
<div class="calc" data-calc="schistoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Chronic infection</b>: praziquantel for 1 day — 2 doses for S. haematobium, S. mansoni, S. intercalatum; 3 doses for S. japonicum and S. mekongi (Merck).${r(1)}</li>
<li><b>Acute (Katayama fever)</b>: low-dose prednisone daily for 5 days in adults, then praziquantel once symptoms settle, repeated 4–6 weeks later (Merck).</li>
<li><b>Asymptomatic traveller</b>: treat 6–8 weeks after the last freshwater exposure, because praziquantel does not kill young worms (Merck).</li>
<li><b>Neuroschistosomiasis</b>: medical emergency — specialist care (Merck).</li>
<li>Complications: varices, hydronephrosis, bladder cancer — specialist surgery/urology.</li>
<li>Retreat if viable eggs persist on follow-up (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Praziquantel", "1 day: 2 doses (haematobium, mansoni) or 3 doses (japonicum, mekongi); mg/kg per local formulary", "Merck"],
["Prednisone/" + dr("prednisolone"), "Low dose for 5 days in acute schistosomiasis", "Merck"]])}
<p class="small">Adverse effects of praziquantel are usually mild: abdominal pain, diarrhoea, headache, dizziness (Merck). The mg/kg dose was not read in the sources — use the national or WHO formulary.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children > 2 years", "Praziquantel recommended (Merck citing WHO)"],
["Children ≤ 2 years", "Limited data — clinical judgement (Merck)"],
["Pregnancy", "WHO recommends after the first trimester (Merck)"],
["Breastfeeding", "Recommended (Merck)"],
["Women with genital symptoms", "Female genital schistosomiasis; HIV risk (WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Peacekeeper back from Africa, blood in urine", "Urine for eggs, serology; praziquantel"],
["Student swam in Lake Malawi 3 weeks ago; fever, hives, cough", "Katayama fever — steroid then praziquantel, repeat later (Merck)"],
["Leg weakness and urine retention after travel", "Neuroschistosomiasis — emergency MRI and specialist (Merck)"],
["Healthy traveller, exposure 2 weeks ago", "Wait: serology and treatment 6–12 / 6–8 weeks after exposure (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Bladder squamous cell carcinoma", "Merck; WHO"],
["Hydronephrosis, kidney damage", "Merck; WHO"],
["Portal hypertension, bleeding varices", "Merck"],
["Pulmonary hypertension, cor pulmonale", "Merck"],
["Infertility, ectopic pregnancy", "Merck; WHO"],
["Transverse myelitis, seizures", "Merck"],
["Iron-deficiency anaemia", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat urine or stool microscopy after treatment; retreat if viable eggs are present (Merck). Ultrasound follow-up for bladder, kidney or liver damage.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Schistosoma haematobium egg", src: "images/schistosoma-haematobium-egg.jpg", mod: "Light microscopy (×500)", ctx: "Urine sediment", loc: "Microscope field", find: "Oval egg with a sharp spine at one end (terminal spine), granular contents", interp: "Terminal-spined egg in urine = S. haematobium; S. japonicum eggs have a small lateral knob instead", by: "CDC Public Health Image Library #4843 (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Schistosoma_haematobium_egg_4843_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Freshwater exposure in endemic area", [F.d("Neurological signs?"), F.a, F.b([["Yes", F.e("Emergency — MRI, specialist")], ["No", F.d("Fever 2–12 weeks after?")]]), F.a, F.b([["Yes", F.e("Katayama: steroid → praziquantel ×2")], ["No", F.ok("Urine/stool eggs or serology → praziquantel")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about travel/work abroad", "Missed diagnosis", "Ask about fresh water contact"],
["Treating too early after exposure", "Young worms survive", "6–8 weeks after (Merck)"],
["Serology too early", "False negative", "≥ 6–12 weeks (Merck)"],
["Treating haematuria as UTI only", "Bladder cancer later", "Urine eggs; cystoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is schistosomiasis caught?", "Skin contact with contaminated fresh water (Merck).")}
${qa("Intern/MO", "Which species causes haematuria?", "S. haematobium (Merck).")}
${qa("Specialist", "Why repeat praziquantel after treating Katayama fever?", "Praziquantel does not kill developing schistosomula; repeat 4–6 weeks later when worms are adult (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Schistosomiasis. Sept 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/trematodes-flukes/schistosomiasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">World Health Organization. Schistosomiasis fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/schistosomiasis" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; praziquantel not found in NEML text"],
["Merck, WHO", "<span class='pass'>Read directly</span>", ""],
["Praziquantel regimen", "<span class='unv'>1 source</span>", "Merck; mg/kg not read"],
["Calculator", "<span class='pass'>Tested</span>", "schistoplan"]], "qc")}` }
]
});
