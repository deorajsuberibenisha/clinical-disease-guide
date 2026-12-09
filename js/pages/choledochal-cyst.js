/* Choledochal cyst (congenital biliary dilatation). NEW disease (batch N-86, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). Iglesias N et al. J Clin Med 2024 (PMC11546063; four times more common in
   females; higher prevalence in East Asian descent; classic triad abdominal pain, jaundice, palpable mass in as few as 15%;
   children more likely to have two of three features than adults (82% vs 25%); cornerstone complete excision with
   hepaticoduodenostomy or hepaticojejunostomy — reduces stasis and malignant change; hepaticojejunostomy historical gold standard).
   Moore K et al. Gastro Hep Adv 2026 (PMC12546948; Texas incidence 1.82 per 100,000; F:M 2.6:1 vs literature 4:1; commonest
   symptom right upper quadrant pain, then epigastric pain, nausea, vomiting; cancers — intrahepatic cholangiocarcinoma, gallbladder
   adenocarcinoma; most had Roux-en-Y hepaticojejunostomy; untreated patients on MRCP surveillance). Adult Scandinavian cohort,
   BJS Open 2026 (PMC13729128; complete excision + Roux-en-Y hepaticojejunostomy standard; Asian cohorts malignancy 7–11%;
   Scandinavia 6% invasive malignancy (gallbladder cancer, cholangiocarcinoma); Todani I 73%, IV 24%; female 77%; pancreaticobiliary
   maljunction 24%). */
registerPage({
id: "choledochal-cyst",
title: "Choledochal Cyst",
subtitle: "A balloon-like widening of the bile duct that people are born with. It is more common in Asian people and in girls. Children may have tummy pain, jaundice or a lump; adults usually have upper-abdominal pain. Because bile stagnates, it causes infections, pancreatitis and stones, and over years can turn into bile-duct cancer — so the whole cyst is removed and the bile duct is joined to the bowel.",
age: "Children (often) and adults", specs: ["surg", "gi", "paeds"],
keywords: ["choledochal cyst", "congenital biliary dilatation", "bile duct cyst", "Todani classification", "Caroli", "choledochocele", "pancreaticobiliary maljunction", "Roux-en-Y hepaticojejunostomy", "jaundice abdominal mass child", "MRCP"],
related: ["biliary-atresia", "gallstones-adult", "pancreatitis-adult", "biliary-tract-cancer", "acute-abdomen-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent upper-abdominal pain, jaundice or pancreatitis with a dilated common bile duct on ultrasound needs MRCP to look for a choledochal cyst. Complete excision with Roux-en-Y hepaticojejunostomy is standard because malignancy reaches 7–11% in Asian cohorts (BJS Open 2026).${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Females ~4:1; East Asian descent (Iglesias 2024).</p></div>
<div><h4>Symptoms</h4><p>RUQ pain; triad in only ~15% (Iglesias; Moore).</p></div>
<div><h4>Commonest</h4><p>Todani I (73%), IV (24%) (BJS Open 2026).</p></div>
<div><h4>Scan</h4><p>Ultrasound, then MRCP.</p></div>
<div><h4>Operation</h4><p>Complete excision + hepaticojejunostomy.</p></div>
<div><h4>Risk</h4><p>Cholangiocarcinoma, gallbladder cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Choledochal cysts are more common in Asian populations (Iglesias 2024), so expect them in Bhutan. Ultrasound in district hospitals can show a dilated bile duct; MRCP and surgery are at the national referral hospital or abroad. Treat cholangitis or pancreatitis first, then refer for definitive excision — complete excision reduces bile stasis and the risk of cancer (Iglesias 2024).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Todani type", "Description (Commons diagram; BJS Open 2026)"], [
["I", "Dilatation of the extrahepatic bile duct — commonest (73%)"],
["II", "Diverticulum of the common bile duct"],
["III", "Choledochocele — distal duct"],
["IV", "Extra- and intrahepatic dilatation (24%)"],
["V", "Intrahepatic only (Caroli)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Choledochal cyst", [F.s("Congenital duct dilatation ± pancreaticobiliary maljunction"), F.a, F.e("Bile stasis, pancreatic juice reflux"), F.a, F.b([["Acute", F.e("Cholangitis, pancreatitis, stones")], ["Long term", F.e("Biliary cancer")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Reconstruction", "Hepaticojejunostomy gold standard; hepaticoduodenostomy also used, evidence inconclusive (Iglesias 2024)", "Surgeon's choice"],
["Malignancy", "7–11% Asian cohorts; 6% Scandinavia (BJS Open 2026)", "Excise"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Group", "Features"], [
["Children", "Two of three triad features in 82% (Iglesias 2024)"],
["Adults", "RUQ/epigastric pain, nausea, vomiting (Moore 2026); triad features in 25%"],
["Incidental", "23% in adult cohort (BJS Open 2026)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Biliary atresia (infant)", "Pale stools, no cyst"],
["Gallstones with CBD dilatation", "Stones, older adult"],
["Pancreatic pseudocyst", "Pancreatitis history"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Liver tests, amylase/lipase", "Cholestasis, pancreatitis"],
["Ultrasound", "Dilated duct"],
["MRCP", "Classifies type; surveillance (Moore 2026)"]])}
` },

{ id: "staging", title: "Choledochal cyst helper", html: `
<p>Choose the Todani type and tick features; the tool gives the expected treatment (Iglesias 2024; BJS Open 2026).</p>
<div class="calc" data-calc="ccplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat cholangitis/pancreatitis first.</li>
<li><b>Complete cyst excision with Roux-en-Y hepaticojejunostomy</b> — standard (BJS Open 2026; Iglesias 2024).${r(2)}${r(3)}</li>
<li>Hepaticoduodenostomy is an alternative; evidence inconclusive (Iglesias 2024).</li>
<li>Patients not operated: MRCP surveillance (Moore 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Antibiotics", "Cholangitis", "See cholangitis guidance"],
["Analgesia", "Pain", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Distinguish from biliary atresia"],
["Adults", "Invasive cancer 6% in a Scandinavian adult cohort (BJS Open 2026)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["4-year-old girl, recurrent pain, jaundice, RUQ lump", "Ultrasound, MRCP, refer"],
["30-year-old with recurrent pancreatitis, dilated CBD", "MRCP — choledochal cyst / maljunction"],
["Adult with untreated cyst", "Excision or MRCP surveillance (Moore 2026)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Cholangitis, pancreatitis, stones", "Bile stasis"],
["Cancer", "7–11% Asian cohorts (BJS Open 2026)"],
["Postoperative morbidity", "Considerable in adults (BJS Open 2026)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Long-term follow-up after surgery for anastomotic stricture, stones and cholangitis; MRCP surveillance if not resected (Moore 2026).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Todani types of choledochal cyst", src: "images/choledochal-types.jpg", mod: "Diagram", ctx: "Classification", loc: "Biliary tree", find: "Normal biliary tree and five patterns of cystic dilatation of the extrahepatic and/or intrahepatic ducts", interp: "Type I (extrahepatic) is commonest, then type IV (extra + intrahepatic) (BJS Open 2026)", by: "Drriad", page: "https://commons.wikimedia.org/wiki/File:Types_of_Choledochal_Cysts.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain/jaundice/pancreatitis + dilated duct", [F.e("MRCP"), F.a, F.d("Choledochal cyst?"), F.a, F.e("Treat acute complication"), F.a, F.ok("Complete excision + Roux-en-Y")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Incomplete excision", "Stasis and cancer risk remain (Iglesias 2024)", "Complete excision"],
["Ignoring CBD dilatation in a young patient", "Missed cyst", "MRCP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest Todani type?", "Type I (BJS Open 2026).")}
${qa("Intern/MO", "How often is the classic triad present?", "As few as 15% (Iglesias 2024).")}
${qa("Specialist", "Standard operation?", "Complete excision with Roux-en-Y hepaticojejunostomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Moore K, et al. Choledochal cysts from a local population in Texas. Gastro Hep Adv 2026. PMC12546948. <a href="https://europepmc.org/article/PMC/PMC12546948" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Iglesias N, Huerta CT, Lynn R, Perez EA. Biliary reconstruction after choledochal cyst resection: a narrative review. J Clin Med 2024. PMC11546063. <a href="https://europepmc.org/article/PMC/PMC11546063" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Adult choledochal cyst resection in Scandinavia: multicentre cohort. BJS Open 2026. PMC13729128. <a href="https://europepmc.org/article/PMC/PMC13729128" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='unv'>Not read</span>", "Page not found"],
["Europe PMC (3 papers)", "<span class='pass'>Read directly</span>", "2024–26"],
["Calculator", "<span class='pass'>Tested</span>", "ccplan"]], "qc")}` }
]
});
