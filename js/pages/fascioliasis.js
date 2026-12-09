/* Fascioliasis (sheep liver fluke). NEW disease (batch N-95, 9 Dec 2026). Related: gallstones-adult, hypereosinophilic-syndrome, worms-child, schistosomiasis.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: triclabendazole not found (WHO donation programme exists).
   Merck Manual Professional, Fascioliasis (Sept 2025, read directly 9 Dec 2026: Fasciola hepatica or F. gigantica; acquired by eating
   watercress or other aquatic plants contaminated by sheep or cattle dung; snails intermediate hosts; 2.4–17 million infected worldwide;
   acute — abdominal pain, hepatomegaly, nausea, vomiting, intermittent fever, urticaria, malaise, weight loss; eosinophilia common;
   chronic (from ~6 months, may last ≥ 10 years) — intermittent pain, cholelithiasis, cholangitis, obstructive jaundice, pancreatitis;
   heavy — sclerosing cholangitis, biliary cirrhosis; ectopic lesions; diagnosis — stool/duodenal/biliary eggs, serology (useful early —
   eggs from 3–4 months — and in chronic low egg output; antibodies disappear 6–12 months after cure), imaging (CT hypodense lesions acute,
   ultrasound, MRI, ERCP); eggs resemble Fasciolopsis; treatment — triclabendazole 2 doses 12 h apart with food for ≥ 6 years;
   nitazoxanide twice daily 7 days possibly; praziquantel not recommended (high failure)).
   WHO, Foodborne trematode infections (read directly: fascioliasis global in animals, human public health problem where conditions favour
   transmission; triclabendazole recommended for fascioliasis; chronic infection — inflammation, fibrosis, blockage, colic, jaundice;
   donated triclabendazole available via WHO). */
registerPage({
id: "fascioliasis",
title: "Fascioliasis (Liver Fluke)",
subtitle: "A liver fluke caught from eating watercress or other raw water plants contaminated by sheep or cattle dung. Young flukes burrow through the liver, causing fever, pain under the right ribs and a high eosinophil count. Adult flukes then live in the bile ducts for years, causing gallstone-like pain, jaundice and infection. Treatment is triclabendazole — 2 doses given on one day.",
age: "Any age", specs: ["id", "gi", "medicine"],
keywords: ["fascioliasis", "Fasciola hepatica", "sheep liver fluke", "watercress liver fluke", "triclabendazole", "eosinophilia liver", "biliary fluke", "liver fluke"],
related: ["gallstones-adult", "hypereosinophilic-syndrome", "worms-child", "schistosomiasis"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Right-upper abdominal pain, big tender liver, fever and eosinophilia in someone who eats watercress or raw water plants = suspect fascioliasis (Merck).${r(1)} Do Fasciola serology as well as stool for eggs — eggs appear only 3–4 months after infection. Treat with triclabendazole, 2 doses 12 hours apart with food (Merck; WHO).${r(2)} Praziquantel does not work well.</p>
<div class="glance">
<div><h4>Source</h4><p>Watercress, water plants.</p></div>
<div><h4>Acute</h4><p>RUQ pain, fever, eos.</p></div>
<div><h4>Chronic</h4><p>Cholangitis, jaundice.</p></div>
<div><h4>Test</h4><p>Serology + stool eggs.</p></div>
<div><h4>Treat</h4><p>Triclabendazole.</p></div>
<div><h4>Avoid</h4><p>Praziquantel.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and triclabendazole was not found on the NEML 2025; WHO runs a donation programme for it (WHO). In livestock-farming areas, ask about eating raw watercress or other water plants in anyone with unexplained eosinophilia and liver pain.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Parasite", "Fasciola hepatica, F. gigantica (Merck)"],
["Hosts", "Sheep and cattle; snails intermediate (Merck)"],
["Human infection", "Eating watercress or aquatic plants with cysts (Merck)"],
["Burden", "2.4–17 million infected worldwide (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Fasciola", [F.s("Cysts eaten on water plants"), F.a, F.e("Larvae cross gut wall and liver (acute phase)"), F.a, F.e("Adults live in bile ducts (chronic phase)"), F.a, F.b([["Obstruction", F.e("Cholangitis, jaundice, pancreatitis")], ["Heavy, long-term", F.e("Sclerosing cholangitis, cirrhosis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and WHO agree on triclabendazole. Merck mentions nitazoxanide as a possible alternative with limited data.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Phase", "Features (Merck)"], [
["Acute", "Abdominal pain, enlarged liver, nausea, vomiting, intermittent fever, urticaria, malaise, weight loss; eosinophilia"],
["Chronic (from ~6 months)", "Intermittent pain, gallstones, cholangitis, obstructive jaundice, pancreatitis; may be silent"],
["Ectopic", "Lesions in gut wall, lungs, other organs"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Gallstones, cholangitis", "Imaging — see gallstones-adult"],
["Liver abscess", "Imaging, aspiration"],
["Hypereosinophilic syndrome", "Exclude parasites first — see hypereosinophilic-syndrome"],
["Fasciolopsis (intestinal fluke)", "Similar eggs (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["Full blood count", "Eosinophilia"],
["Fasciola serology", "Early infection and low egg output"],
["Stool for eggs (repeat)", "From 3–4 months"],
["Ultrasound / CT / MRI", "Hypodense liver tracks (acute); biliary changes"],
["ERCP with bile aspiration", "Eggs or adult flukes; relieves obstruction"],
["Liver tests", "Liver damage"]])}
` },

{ id: "staging", title: "Fascioliasis helper", html: `
<p>Tick findings; the tool advises on testing and treatment (Merck; WHO).</p>
<div class="calc" data-calc="fascplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Triclabendazole</b>: 2 doses 12 hours apart, with food, for patients ≥ 6 years (Merck); recommended by WHO.${r(1)}${r(2)}</li>
<li>Nitazoxanide twice daily for 7 days may work; limited data (Merck).</li>
<li><b>Praziquantel is not recommended</b> — high failure rate (Merck).</li>
<li>ERCP for biliary obstruction or cholangitis (Merck).</li>
<li>Prevention: do not eat raw watercress or water plants from areas grazed by sheep or cattle.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Regimen", "Source"], [
["Triclabendazole", "2 doses 12 h apart with food (≥ 6 years); weight-based dose per monograph", "Merck; WHO"],
["Nitazoxanide", "Twice daily × 7 days (limited data)", "Merck (1 source)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children under 6", "Merck regimen is for ≥ 6 years — specialist"],
["Farming families", "Livestock areas (Merck; WHO)"],
["Heavy chronic infection", "Cirrhosis risk (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with fever, tender liver, eosinophils high; eats wild watercress", "Fasciola serology; triclabendazole"],
["Recurrent cholangitis, eosinophilia, stool negative", "Serology; ERCP"],
["Praziquantel given, still eosinophilic", "Switch to triclabendazole (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Cholangitis, obstructive jaundice", "Merck; WHO"],
["Gallstones, pancreatitis", "Merck"],
["Sclerosing cholangitis, biliary cirrhosis", "Merck"],
["Ectopic lesions", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Antibodies become undetectable 6–12 months after cure, so serology can confirm cure later (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Fasciola hepatica egg", src: "images/fasciola-egg.jpg", mod: "Stool wet mount, light microscopy", ctx: "Fascioliasis", loc: "Stool", find: "A large oval, thin-shelled, yellow-brown egg among stool debris", interp: "Fasciola egg — note eggs resemble those of Fasciolopsis (Merck)", by: "CDC / Dr. Mae Melvin (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Egg_of_Fasciola_hepatica_08G0041_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("RUQ pain + eosinophilia", [F.s("Ask: watercress, water plants"), F.a, F.s("Serology + stool eggs + ultrasound"), F.a, F.d("Fasciola confirmed?"), F.a, F.b([["Yes", F.e("Triclabendazole")], ["No", F.s("Other causes")]]), F.a, F.d("Biliary obstruction?"), F.a, F.b([["Yes", F.e("ERCP")], ["No", F.ok("Follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Stool only in acute phase", "No eggs yet", "Serology (Merck)"],
["Using praziquantel", "Fails", "Triclabendazole (Merck)"],
["Not asking about watercress", "Missed diagnosis", "Diet history (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is it caught?", "Eating watercress or water plants with cysts (Merck).")}
${qa("Intern/MO", "Why serology early?", "Eggs appear only 3–4 months after exposure (Merck).")}
${qa("Specialist", "Drug of choice?", "Triclabendazole (Merck; WHO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Fascioliasis (Sept 2025). <a href="https://www.merckmanuals.com/professional/infectious-diseases/trematodes-flukes/fascioliasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">World Health Organization. Foodborne trematode infections. <a href="https://www.who.int/health-topics/foodborne-trematode-infections" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; no triclabendazole on NEML"],
["Merck + WHO", "<span class='pass'>Read directly</span>", ""],
["Triclabendazole mg/kg", "<span class='unv'>Not read</span>", "Regimen only"],
["Calculator", "<span class='pass'>Tested</span>", "fascplan"]], "qc")}` }
]
});
