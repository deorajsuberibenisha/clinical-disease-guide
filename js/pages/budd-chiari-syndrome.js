/* Budd-Chiari syndrome (hepatic venous outflow obstruction) including obliterative hepatocavopathy (IVC web). NEW disease (batch N-59,
   6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section (cirrhosis/ascites sections); NEML 2025 (heparin 5000 IU/mL, enoxaparin, warfarin 1 and
   3 mg; spironolactone, furosemide). Merck Manual Professional, Budd-Chiari Syndrome (Mar 2026: hepatic vein to IVC/right atrium
   obstruction; clots — protein C/S, APS, antithrombin, factor V Leiden, pregnancy, OCP, MPN, PNH, IBD, Behçet, trauma, hydatid,
   amoebiasis, tumour; Asia/South Africa membranous IVC obstruction (obliterative hepatocavopathy); acute: fatigue, RUQ pain, nausea,
   vomiting, mild jaundice, tender hepatomegaly, ascites, high aminotransferases, often in pregnancy; chronic: hepatomegaly, ascites,
   leg oedema, portal hypertension, cirrhosis; IVC block: abdominal wall veins; Doppler first, MRA/CT, venography before
   intervention; supportive therapy, decompress, prevent clot propagation; thrombolysis/stents when acute (within 4 weeks, no
   cirrhosis); angioplasty + stent for webs; TIPS/surgical shunts — avoid with encephalopathy; long-term anticoagulation;
   transplant; untreated complete obstruction fatal in 3–5 years; AASLD 2020 cited). MedlinePlus Encyclopedia, Hepatic vein
   obstruction (Budd-Chiari) (reviewed Apr 2026: causes incl. MPN, cancers, PNH, APS, OCP, pregnancy; symptoms ascites, RUQ pain,
   haematemesis, jaundice; tests CT/MRI, Doppler, biopsy, LFT; treatment anticoagulants, thrombolytics, ascites drugs, angioplasty/
   stent, TIPS, shunt, transplant; cirrhosis/liver failure). Anticoagulant targets/doses NOT given in sources read. */
registerPage({
id: "budd-chiari-syndrome",
title: "Budd-Chiari Syndrome",
subtitle: "Blockage of the veins that drain blood out of the liver — by a clot or, in Asia, a membrane (web) in the inferior vena cava. The liver swells and fluid builds up in the abdomen; it can progress to cirrhosis or sudden liver failure. Doppler ultrasound finds it. Treatment is anticoagulation, opening the vein (angioplasty, stent, TIPS) and, if needed, liver transplant.",
age: "Adults, often young; pregnancy and postpartum", specs: ["gi", "medicine"],
keywords: ["Budd-Chiari syndrome", "hepatic vein thrombosis", "hepatic venous outflow obstruction", "IVC web", "membranous obstruction inferior vena cava", "obliterative hepatocavopathy", "ascites young woman", "tender hepatomegaly", "polycythaemia liver", "TIPS"],
related: ["cirrhosis-adult", "mpn-polycythaemia", "antiphospholipid-syndrome", "behcet-disease", "vte-adult", "acute-liver-failure-adult", "hcc-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Budd-Chiari syndrome is obstruction of hepatic venous outflow anywhere from the small hepatic veins to the IVC and right atrium (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Unexplained ascites, tender big liver, RUQ pain — especially with a clotting tendency or in pregnancy.</p></div>
<div><h4>Causes</h4><p>Clot (MPN, APS, thrombophilia, OCP, pregnancy, PNH) or IVC web (common in Asia).</p></div>
<div><h4>First test</h4><p>Doppler ultrasound of hepatic veins and IVC.</p></div>
<div><h4>Treat</h4><p>Anticoagulate; angioplasty/stent; TIPS; transplant if failing.</p></div>
<div><h4>Acute</h4><p>Within ~4 weeks and no cirrhosis: thrombolysis considered.</p></div>
<div><h4>Untreated</h4><p>Complete obstruction usually fatal in 3–5 years.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. ${dr("heparin_ufh")}, ${dr("enoxaparin")} and ${dr("warfarin")} are on the NEML (enoxaparin at district hospitals with a physician). Doppler is available at referral hospitals; angioplasty, TIPS and transplant require referral abroad. In South Asia, membranous IVC obstruction is an important cause — Doppler should look at the IVC above the liver.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["West", "Thrombosis of hepatic veins ± adjacent IVC"],
["Asia, South Africa", "Membranous web of suprahepatic IVC (obliterative hepatocavopathy)"],
["Thrombotic causes", "MPN (polycythaemia), PNH, APS, protein C/S or antithrombin deficiency, factor V Leiden, pregnancy, OCP, IBD, Behçet"],
["Other causes", "Tumour invasion (HCC, renal cancer), hydatid cyst, amoebic abscess, trauma"],
["Course", "Usually weeks–months; may cause cirrhosis and portal hypertension"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Budd-Chiari", [F.s("Hepatic vein / IVC obstructed"), F.a, F.e("Sinusoidal congestion — liver swells"), F.a, F.e("Ascites, hepatocyte necrosis"), F.a, F.b([["Acute", F.e("Pain, jaundice, high transaminases, rarely liver failure")], ["Chronic", F.e("Fibrosis → cirrhosis, varices, splenomegaly")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Acute clot", "Thrombolysis (Merck: within 4 weeks, no cirrhosis)", "Anticoagulation + angioplasty only", "Specialist centre decision"],
["Shunt with encephalopathy", "TIPS decompresses", "Shunts may worsen liver function (Merck)", "Avoid shunts with encephalopathy"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features (Merck; MedlinePlus)"], [
["Acute", "Fatigue, RUQ pain, nausea, vomiting, mild jaundice, tender hepatomegaly, ascites; very high aminotransferases; often in pregnancy"],
["Fulminant", "Encephalopathy, coagulopathy — rare"],
["Chronic", "Few symptoms; fatigue, abdominal pain, hepatomegaly, ascites, leg oedema"],
["Portal hypertension", "Variceal bleeding (haematemesis), splenomegaly, massive ascites"],
["IVC obstruction", "Leg and abdominal wall oedema, dilated veins running upward from pelvis to costal margin"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Alcoholic / viral cirrhosis", "History, serology"],
["Right heart failure, constrictive pericarditis", "Raised JVP; echo"],
["Sinusoidal obstruction syndrome", "After chemotherapy, herbal pyrrolizidine alkaloids; hepatic veins patent"],
["Tuberculous peritonitis", "Ascites high protein, low SAAG; Bhutan relevance"],
["Portal vein thrombosis", "Doppler — portal not hepatic veins"],
["Acute hepatitis", "Viral serology; no ascites usually"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck; MedlinePlus)"], [
["Doppler ultrasound", "First: flow direction, site of obstruction, IVC web"],
["CT / MR angiography", "If Doppler not diagnostic"],
["Venography with pressures", "Before intervention"],
["LFT, INR, albumin", "Variable pattern; severity"],
["Ascitic fluid", "Usually high protein, high SAAG"],
["Thrombophilia screen: CBC, JAK2, APS antibodies, protein C/S, antithrombin, factor V Leiden, PNH", "Cause (Merck list)"],
["Liver biopsy", "Occasionally — acute stage, cirrhosis"]])}
` },

{ id: "staging", title: "Next-steps helper", html: `
<div class="calc" data-calc="buddplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Cornerstones (Merck)</h4>
<ul><li>Support: treat ascites (salt restriction, spironolactone, furosemide, paracentesis), varices and liver failure as in cirrhosis.</li>
<li>Decompress the liver: restore outflow.</li>
<li>Stop clot propagation: anticoagulate — ${dr("heparin_ufh")} or ${dr("enoxaparin")} then ${dr("warfarin")}; long-term (Merck; MedlinePlus). Target INR and duration were not given in the sources read.</li></ul>
<h4>Opening the outflow (Merck)</h4>
<ul><li>Acute (within about 4 weeks, no cirrhosis): thrombolysis ± stent.</li>
<li>IVC web or short hepatic vein stenosis: balloon angioplasty with stent.</li>
<li>Not dilatable: TIPS or surgical shunt — avoid if encephalopathy; shunts may clot in thrombophilic patients.</li>
<li>Fulminant failure or decompensated cirrhosis: liver transplant.</li></ul>
<h4>Cause</h4>
<ul><li>Stop the combined pill; haematology for MPN or PNH; pregnancy — LMWH.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("heparin_ufh"), "Initial anticoagulation", "NEML"],
[dr("enoxaparin"), "Initial / pregnancy anticoagulation", "NEML (DH with physician)"],
[dr("warfarin"), "Long-term anticoagulation", "NEML; INR target not in sources read"],
[dr("spironolactone"), "Ascites", "As in cirrhosis"],
[dr("furosemide"), "Ascites", "As in cirrhosis"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy / postpartum", "Acute form typical (Merck); LMWH; specialist"],
["Polycythaemia / MPN", "Commonest thrombotic cause — haematology"],
["Behçet disease", "Listed cause (Merck)"],
["Children", "Venous stenosis / developmental webs (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Postpartum woman: RUQ pain, rapid ascites, ALT 900", "Urgent Doppler; heparin; refer"],
["Young man: chronic ascites, leg oedema, abdominal wall veins up to ribs", "IVC web — Doppler/CT; angioplasty + stent"],
["Hb 19 g/dL with new ascites", "Polycythaemia vera → Budd-Chiari — JAK2, haematology"],
["Budd-Chiari with encephalopathy and INR 3", "Transplant assessment; avoid shunt"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Cirrhosis, portal hypertension, variceal bleeding", "Chronic (Merck)"],
["Fulminant liver failure", "Rare (Merck)"],
["Hepatocellular carcinoma", "Long-standing IVC obstruction — surveillance"],
["Shunt or stent thrombosis", "Thrombophilia (Merck)"],
["Anticoagulant bleeding", "Varices — band first"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular review of anticoagulation, LFTs and ascites; Doppler to check stent or shunt patency; ultrasound surveillance for liver cancer in cirrhosis.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Where the block is", [F.s("Small hepatic veins inside the liver"), F.a, F.e("Large hepatic veins"), F.a, F.e("Inferior vena cava above the liver (web)"), F.a, F.e("Right atrium")])}
<p>No licensed clinical images were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained ascites / tender hepatomegaly", [F.e("Doppler hepatic veins + IVC"), F.a, F.d("Outflow obstructed?"), F.a, F.e("Anticoagulate; thrombophilia screen"), F.a, F.d("Web / stenosis?"), F.a, F.b([["Yes", F.ok("Angioplasty + stent")], ["No", F.e("Acute: thrombolysis; else TIPS / transplant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling ascites as 'cirrhosis' without Doppler", "Missed treatable block", "Doppler in unexplained ascites"],
["Not looking at the IVC", "Web missed (Asia)", "Ask sonographer to check suprahepatic IVC"],
["Missing polycythaemia masked by bleeding/hypersplenism", "Untreated cause", "JAK2 testing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First imaging test?", "Doppler ultrasound of hepatic veins and IVC.")}
${qa("Student", "Common cause in Asia?", "Membranous obstruction (web) of the IVC.")}
${qa("Intern/MO", "Commonest haematological cause?", "Myeloproliferative neoplasm (e.g. polycythaemia vera).")}
${qa("Specialist", "When is thrombolysis considered?", "Acute disease (within ~4 weeks) without cirrhosis (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Budd-Chiari Syndrome. Mar 2026. <a href="https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/vascular-disorders-of-the-liver/budd-chiari-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Hepatic vein obstruction (Budd-Chiari). Reviewed Apr 2026. <a href="https://medlineplus.gov/ency/article/000239.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; anticoagulants on NEML"],
["Merck Budd-Chiari", "<span class='pass'>Read directly</span>", "Mar 2026"],
["MedlinePlus", "<span class='pass'>Read</span>", "Apr 2026"],
["Treatment ladder", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["INR target / duration", "<span class='unv'>Not read</span>", "AASLD 2020 not read directly"],
["Calculator", "<span class='pass'>Tested</span>", "buddplan"]], "qc")}` }
]
});
