/* Mirizzi syndrome — NEW (batch N-298, 22 Dec 2026). Related: gallstones-adult, choledocholithiasis, acute-cholangitis, biliary-tract-cancer, jaundice-adult-approach, acalculous-cholecystitis, abnormal-lfts, bowel-obstruction-adult, functional-biliary-disorders, pancreatitis-adult. Sources (search summaries): Klekowski J et al. Diagnostics 2021 (PMC8465817 — Csendes 1989 classification, types Va/Vb added 2008; types I and II commonest; erosion not identifiable preoperatively; US first-line average sensitivity; ERCP most accurate; misdiagnosis as gallbladder cancer/Klatskin; no management consensus; Calot's triangle dissection risks); Beltrán 2012 (PMC3442202); PMC5474450 (laparoscopic treatment). Incidence, operative choices by type and CA19-9 recalled, marked. Calculator: mirizzicalc. */
registerPage({
id: "mirizzi-syndrome",
title: "Mirizzi syndrome",
subtitle: "Obstruction of the common hepatic duct by extrinsic compression from a gallstone impacted in the cystic duct or Hartmann's pouch. It can progress to erosion and a cholecystobiliary fistula, and is found in about 0.1–1% of cholecystectomies (recalled). Csendes classification (via search summary): Type I: external compression only; Type II: fistula involving less than one third of the bile duct circumference; Type III: fistula of one to two thirds; Type IV: complete destruction of the duct wall; Type V: any type plus a cholecystoenteric fistula (Va without gallstone ileus, Vb with gallstone ileus); Types I and II are the most common. The degree of erosion is usually not identifiable on preoperative imaging. Clinical: obstructive jaundice with right upper quadrant pain, fever (cholangitis) and raised ALP and bilirubin, often with long-standing gallstone disease. Diagnosis (via search summary): Ultrasound first (average sensitivity): contracted gallbladder, impacted neck stone, dilated proximal ducts with a normal CBD below; MRCP is non-invasive; ERCP is the most accurate and allows stenting; Often mistaken for gallbladder cancer or a Klatskin tumour. CA19-9 can be raised; preoperative diagnosis prevents bile duct injury; Management: no consensus; it depends on type and expertise. Preoperative ERCP with stent for jaundice or cholangitis; Type I: cholecystectomy (laparoscopic or open), often subtotal (\"fundus first\", recalled); Type II: subtotal cholecystectomy with closure of the fistula using a gallbladder remnant (choledochoplasty) and T-tube; Types III and IV: bilioenteric anastomosis (Roux-en-Y hepaticojejunostomy); Type V: also close the enteric fistula; enterotomy for gallstone ileus; Calot's triangle dissection is hazardous; convert or bail out with subtotal cholecystectomy; send histology (associated gallbladder cancer);",
age: "Adults (older, long-standing gallstones)", specs: ["surg","gi"],
keywords: ["Mirizzi syndrome","impacted cystic duct stone common hepatic duct compression","Csendes classification","cholecystobiliary fistula","cholecystoenteric fistula gallstone ileus","obstructive jaundice gallstones","ERCP stent Mirizzi","MRCP dilated common hepatic duct normal CBD","subtotal cholecystectomy fundus first","bile duct injury risk","mimics gallbladder cancer Klatskin","hepaticojejunostomy Roux-en-Y"],
related: ["gallstones-adult","choledocholithiasis","acute-cholangitis","biliary-tract-cancer","jaundice-adult-approach","acalculous-cholecystitis","abnormal-lfts","bowel-obstruction-adult","functional-biliary-disorders","pancreatitis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Obstructive jaundice in a patient with gallstones, where imaging shows a stone impacted in the gallbladder neck with dilated ducts above but a normal CBD below, is Mirizzi syndrome — define the anatomy with MRCP or ERCP (stent if jaundiced), classify by Csendes type, and plan surgery accordingly (subtotal cholecystectomy ± fistula repair, or hepaticojejunostomy for extensive erosion), avoiding bile duct injury and excluding gallbladder cancer.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Stone</h4><p>Cystic duct/Hartmann's.</p></div>
<div><h4>Effect</h4><p>CHD obstruction.</p></div>
<div><h4>Class</h4><p>Csendes I–V.</p></div>
<div><h4>Best test</h4><p>ERCP/MRCP.</p></div>
<div><h4>Surgery</h4><p>Subtotal/HJ.</p></div>
<div><h4>Risk</h4><p>Bile duct injury.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long-standing untreated gallstones increase the risk of Mirizzi syndrome — ERCP is available at JDWNRH; complex types needing hepaticojejunostomy should be operated on by experienced hepatobiliary surgeons or referred ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon complication of chronic cholelithiasis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure necrosis from impacted stone erodes into the bile duct.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Laparoscopic suitability; classification systems.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jaundice, RUQ pain, fever, pruritus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Choledocholithiasis, gallbladder cancer, cholangiocarcinoma, PSC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFTs, US, MRCP, ERCP, CT, CA19-9.</li></ul>
` },

{ id: "staging", title: "Mirizzi classification tool", html: `
<p>Tick findings: the tool assigns a Csendes type and plan.</p>
<div class="calc" data-calc="mirizzicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ERCP stenting, type-tailored surgery.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} + ${dr("metronidazole")} for cholangitis; ${dr("coamoxiclav")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/high risk: long-term ERCP stent.</li><li>Pregnancy: rare.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Intra-op dense Calot's, unclear anatomy", "Subtotal cholecystectomy"],["Fistula found at surgery", "Repair with gallbladder flap/T-tube or HJ"],["Mass on CT, CA19-9 high", "Exclude cancer; frozen section"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bile duct injury, cholangitis, biliary stricture, gallstone ileus.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFTs; stricture surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Jaundice + gallstones", [F.s("US + MRCP"), F.a, F.d("Impacted neck stone compressing CHD?"), F.b([["Yes", F.e("Mirizzi — ERCP, plan by type")], ["No", F.e("Choledocholithiasis/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine dissection of Calot's", "Bile duct injury", "Subtotal bail-out"],["No histology", "Missed cancer", "Send specimen"],["Ignoring jaundice preop", "Cholangitis", "Stent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is compressed?", "Common hepatic duct.")}
${qa("Intern/MO", "Most accurate test?", "ERCP.")}
${qa("Specialist", "Type V?", "Cholecystoenteric fistula.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Klekowski J et al. Mirizzi syndrome (Diagnostics 2021) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8465817/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Beltrán MA. Mirizzi syndrome (2012) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3442202/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Laparoscopic treatment of Mirizzi syndrome (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5474450/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, diagnosis", "<span class='warn'>Search summary</span>", "Reviews"],["Operative choices, incidence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mirizzicalc"]], "qc")}
` }
]
});
