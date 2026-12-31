/* Splenic vein thrombosis and sinistral (left-sided) portal hypertension — NEW (batch N-404, 22 Dec 2026). Related: pancreatitis-adult, chronic-pancreatitis-adult, portal-vein-thrombosis, ugib-adult, pancreatic-cancer, pancreatic-fluid-collections, splenomegaly-approach, splenectomy-asplenia, mpn-polycythaemia, cirrhosis-adult. Sources (search summaries): PMC3244622, PMC4607813, PMC1356296, PMC5579986 (sinistral portal hypertension, pancreatitis prevalence 12%/23%, clinical clues, gastric varices, embolisation); Heider et al. natural-history study (bleeding 4%, routine splenectomy not warranted); Langenbecks Arch Surg 2024 (s00423-024-03295-y — anticoagulation recanalisation, ascites/PVT predictors); PMC11224904; Radiopaedia; AMBOSS. Other causes, imaging, endoscopic classification, acute bleeding care and malignancy/MPN evaluation recalled, marked. Calculator: spvtcalc. */
registerPage({
id: "splenic-vein-thrombosis",
title: "Splenic vein thrombosis and sinistral (left-sided) portal hypertension",
subtitle: "Reviews and cohorts (via search summary): splenic vein thrombosis causes localised \"sinistral\" portal hypertension with a patent portal vein; pancreatitis is the commonest cause; isolated SVT in about 12% of chronic and 23% of acute pancreatitis; clues — upper GI bleeding, splenomegaly, normal liver tests, gastric varices without oesophageal varices; gastric varices commonest complication; splenectomy has been standard for bleeding from SVT, but a natural-history study found bleeding in only 4% of pancreatitis-related SVT, so routine prophylactic splenectomy not warranted; splenic artery embolisation for non-surgical candidates; anticoagulation can help recanalisation (2024 cohort), poorer with ascites or concurrent portal vein thrombosis; bleeding risk with excessive anticoagulation. Recalled: other causes — pancreatic cancer, pseudocyst, pancreatic surgery, trauma, myeloproliferative neoplasm, thrombophilia; CT with contrast/Doppler ultrasound; endoscopy (isolated gastric varices type 1 — IGV1); acute bleeding — resuscitation, vasoactive drugs (terlipressin/octreotide), antibiotics, endoscopic cyanoacrylate injection, then splenectomy or embolisation; evaluate for pancreatic malignancy and myeloproliferative disease.",
age: "Adults (pancreatitis, pancreatic tumours)", specs: ["gi","surg","medicine"],
keywords: ["splenic vein thrombosis","sinistral portal hypertension","left sided portal hypertension","isolated gastric varices","segmental portal hypertension","gastric varices normal liver","pancreatitis splenic vein","regional portal hypertension"],
related: ["pancreatitis-adult","chronic-pancreatitis-adult","portal-vein-thrombosis","ugib-adult","pancreatic-cancer","pancreatic-fluid-collections","splenomegaly-approach","splenectomy-asplenia","mpn-polycythaemia","cirrhosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bleeding from stomach varices without oesophageal varices, an enlarged spleen and normal liver tests — especially after pancreatitis or with a pancreatic tumour — suggests splenic vein thrombosis causing left-sided (sinistral) portal hypertension; confirm with contrast CT or Doppler, treat bleeding with resuscitation, vasoactive drugs and endoscopic glue, and then splenectomy or splenic artery embolisation (which cures it); asymptomatic thrombosis usually needs observation only, with anticoagulation considered case by case.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Pancreatitis.</p></div>
<div><h4>Sign</h4><p>Gastric varices.</p></div>
<div><h4>Liver</h4><p>Normal.</p></div>
<div><h4>Image</h4><p>CT/Doppler.</p></div>
<div><h4>Bleed</h4><p>Splenectomy/embolise.</p></div>
<div><h4>No bleed</h4><p>Observe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol-related pancreatitis is common; patients with haematemesis and splenomegaly but normal liver function should be referred to JDWNRH for endoscopy and CT; start resuscitation, ${dr("octreotide")} or ${dr("terlipressin")} and ${dr("ceftriaxone")} for bleeding as for other varices ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most cases are found on imaging after pancreatitis and never bleed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inflammation or tumour next to the splenic vein causes thrombosis; splenic blood then drains through short gastric and gastroepiploic veins, forming gastric varices while the portal vein remains normal.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylactic splenectomy and routine anticoagulation are debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often asymptomatic.</li><li>Haematemesis/melaena from gastric varices.</li><li>Splenomegaly, hypersplenism (low platelets), left upper quadrant pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cirrhotic portal hypertension", "Abnormal liver tests, oesophageal varices, ascites"],["Portal vein thrombosis", "Portal vein occluded"],["Peptic ulcer bleeding", "Ulcer on endoscopy"],["Myeloproliferative neoplasm", "High counts, JAK2"],["Pancreatic cancer", "Mass, weight loss, jaundice"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT abdomen (splenic vein, pancreas, collaterals); Doppler ultrasound.</li><li>Endoscopy (isolated gastric varices).</li><li>Liver tests, blood count; JAK2/thrombophilia if no pancreatic cause.</li></ul>
` },

{ id: "staging", title: "SVT tool", html: `
<p>Tick the findings: the tool suggests management.</p>
<div class="calc" data-calc="spvtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute variceal bleed: resuscitation, ${dr("terlipressin")}/${dr("octreotide")}, ${dr("ceftriaxone")}, endoscopic cyanoacrylate injection.${r(1,2)}</li><li>After bleeding: splenectomy or splenic artery embolisation.</li><li>Asymptomatic: observation; anticoagulation (${dr("enoxaparin")}, ${dr("apixaban")}) considered for acute thrombosis without bleeding risk.</li><li>Treat underlying pancreatic disease or tumour.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Non-selective beta-blockers are of uncertain benefit in sinistral portal hypertension.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After splenectomy: vaccines (pneumococcal, meningococcal, Hib) and antibiotic advice.</li><li>Pancreatic cancer: palliation-focused decisions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gastric variceal bleed after pancreatitis", "Glue injection, then splenectomy/embolisation"],["Incidental SVT on CT", "Observe; consider anticoagulation if acute"],["No obvious cause", "Look for pancreatic tumour, MPN"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Variceal haemorrhage, hypersplenism, splenic infarction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging for recanalisation; endoscopy if varices.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gastric varices with normal liver", [F.s("CT/Doppler: splenic vein"), F.a, F.d("Bleeding?"), F.b([["Yes", F.e("Endoscopic glue → splenectomy/embolisation")], ["No", F.e("Observe ± anticoagulation; treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming cirrhosis", "Wrong treatment", "Check liver tests, portal vein"],["Band ligation of gastric varices", "Rebleeding", "Cyanoacrylate"],["Missing pancreatic cancer", "Delay", "CT pancreas"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Pancreatitis.")}
${qa("Intern/MO", "Classic varices?", "Isolated gastric varices.")}
${qa("Specialist", "Definitive treatment after bleeding?", "Splenectomy (or splenic artery embolisation).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sinistral portal hypertension review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3244622" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Splenic vein thrombosis and anticoagulation cohort, Langenbecks Arch Surg 2024 (via search summary). <a href="https://link.springer.com/article/10.1007/s00423-024-03295-y" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, clues, splenectomy debate, anticoagulation", "<span class='warn'>Search summary</span>", "Reviews/cohorts"],["Bleeding management, other causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "spvtcalc"]], "qc")}
` }
]
});
