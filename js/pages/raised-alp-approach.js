/* Raised alkaline phosphatase: approach — NEW (batch N-234, 22 Dec 2026). Related: abnormal-lfts, primary-biliary-cholangitis, primary-sclerosing-cholangitis, paget-disease-bone, vitamin-d-deficiency, rickets-child, bone-metastases, hyperparathyroidism, jaundice-adult-approach, dili-adult. Sources (search summaries): NHS Borders abnormal LFTs in asymptomatic patients (Right Decisions); BC Guidelines abnormal liver chemistry: GGT not raised in bone disease — confirms liver source; GPnotebook/Primary Care Notebook protocol for isolated asymptomatic raised ALP: normal GGT indicates non-hepatic source; liver ultrasound, dilatation → ERCP; bone causes (vitamin D, renal checks, bone tumours, fractures, Paget); persistent ALP &gt; 1.5× ULN with normal ultrasound and serology → hepatology referral for biopsy; &lt; 50% rise, asymptomatic, normal other enzymes → observation; NHS Lothian isolated rise in ALP (AMA if persistently &gt; 200 liver origin); CHT advice and guidance; VA hepatitis course (isoenzymes). Physiological rises, cause lists, low ALP recalled, marked. Calculator: alpcalc. */
registerPage({
id: "raised-alp-approach",
title: "Raised alkaline phosphatase: approach",
subtitle: "Alkaline phosphatase (ALP) comes from the liver (biliary epithelium), bone (osteoblasts), the placenta and the intestine. Physiological rises: growth in children and adolescents (up to 3–5× the adult range), third-trimester pregnancy (placental), and healing fractures. Identify the source: GGT raised (or other LFTs abnormal): liver origin. GGT normal: likely bone (or placenta). ALP isoenzymes if unclear; Liver (cholestatic) causes: biliary obstruction (stones, pancreatic or cholangiocarcinoma), PBC, PSC, drugs (co-amoxiclav, flucloxacillin, oestrogens, anabolic steroids), infiltration (metastases, lymphoma, TB, sarcoid, amyloid), MASLD, congestive hepatopathy, and sepsis. Work-up: ultrasound (dilated ducts → MRCP/ERCP), AMA (PBC, if ALP persistently over 1.5× ULN), ANCA and MRCP if IBD (PSC), drug review, consider imaging for metastases. Bone causes: vitamin D deficiency and osteomalacia (low calcium and phosphate, high PTH), Paget disease (older adults, very high ALP, skull or bone pain), bone metastases (prostate, breast), hyperparathyroidism, renal osteodystrophy, fractures, and hyperthyroidism. Work-up: calcium, phosphate, 25-OH vitamin D, PTH, renal function, TSH, PSA (men), and an isotope bone scan or X-ray of painful areas. Asymptomatic, mildly raised (under 1.5× ULN) with normal other LFTs: repeat in 1–3 months. Persistent unexplained rises need further tests or referral. Low ALP: hypophosphatasia, zinc or magnesium deficiency, hypothyroidism, Wilson disease (acute), pernicious anaemia.",
age: "All ages", specs: ["medicine","gi","endo"],
keywords: ["raised alkaline phosphatase","ALP","isolated raised ALP","GGT liver or bone","cholestasis approach","PBC AMA","Paget disease ALP","osteomalacia ALP","bone metastases ALP","ALP isoenzymes","pregnancy ALP","low alkaline phosphatase"],
related: ["abnormal-lfts","primary-biliary-cholangitis","primary-sclerosing-cholangitis","paget-disease-bone","vitamin-d-deficiency","rickets-child","bone-metastases","hyperparathyroidism","jaundice-adult-approach","dili-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Raised ALP: check GGT — raised = liver (ultrasound, AMA, drugs), normal = bone (calcium, phosphate, vitamin D, PTH, Paget, metastases); remember growth and pregnancy; mild isolated rise in a well patient → repeat.${r(1,2,3)}</p>
<div class="glance">
<div><h4>GGT up</h4><p>Liver.</p></div>
<div><h4>GGT normal</h4><p>Bone/placenta.</p></div>
<div><h4>Liver</h4><p>US, AMA.</p></div>
<div><h4>Bone</h4><p>Ca, PO4, vit D, PTH.</p></div>
<div><h4>Physiological</h4><p>Growth, pregnancy.</p></div>
<div><h4>Mild, well</h4><p>Repeat.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Vitamin D deficiency and TB (including hepatic and bone TB) are important causes in Bhutan; ultrasound is widely available at district hospitals, AMA and bone scans need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A frequent isolated abnormality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Increased synthesis in cholestasis or osteoblastic activity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation thresholds.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Itch, jaundice (liver); bone pain, deformity (bone).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cholestasis, infiltration, bone disease, physiological.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>GGT, LFTs, ultrasound, AMA.</li><li>Ca, PO4, vitamin D, PTH, PSA, bone scan.</li></ul>
` },

{ id: "staging", title: "ALP tool", html: `
<p>Enter ALP and GGT and tick features: the tool suggests source and tests.</p>
<div class="calc" data-calc="alpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Liver vs bone pathway.${r(1,2)}</li><li>Treat cause (vitamin D, stop drug, ursodeoxycholic acid in PBC).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cholecalciferol")} for deficiency; ${dr("alendronate")} or zoledronate (plain text) in Paget per specialist.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth-related.</li><li>Pregnancy: placental ALP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ALP 380, GGT normal, age 72, skull pain", "Paget — bone scan, X-ray"],["ALP 290, GGT 250, AMA+", "PBC — ursodeoxycholic acid"],["ALP 160, GGT normal, low Ca/vit D", "Osteomalacia — vitamin D, calcium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed malignancy or PBC.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat in 1–3 months if mild.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised ALP", [F.s("GGT"), F.a, F.d("GGT raised?"), F.b([["Yes", F.e("Liver: US, AMA, drugs")], ["No", F.e("Bone: Ca, PO4, vit D, PTH")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Liver work-up for bone ALP", "Missed osteomalacia", "Check GGT"],["Alarm in adolescents", "Unneeded tests", "Age ranges"],["Ignoring co-amoxiclav", "Persistent cholestasis", "Drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Liver source marker?", "Raised GGT.")}
${qa("Intern/MO", "PBC antibody?", "AMA.")}
${qa("Specialist", "Very high ALP in elderly, normal GGT?", "Paget disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BC Guidelines. Abnormal liver chemistry (via search summary). <a href="https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/abnormal-liver-chemistry" target="_blank" rel="noopener">BC Gov</a></li>
<li id="ref-2">Protocol for isolated raised ALP (via search summary). <a href="https://gpnotebook.com/en-GB/pages/general-information/asymptomatic-raised-alkaline-phosphatase/suggested-protocol-for-investigation-and-referral-of-an-isolated-asymptomatic-raised-alkaline-phosphatase-in-an-adult-in-primary-care" target="_blank" rel="noopener">GPnotebook</a></li>
<li id="ref-3">NHS Lothian. Isolated rise in ALP (via search summary). <a href="https://apps.nhslothian.scot/files/sites/2/Isolated-Rise-in-ALP-in-Asymptomatic-Adults.pdf" target="_blank" rel="noopener">NHS Lothian</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GGT discrimination, work-up, thresholds", "<span class='warn'>Search summary</span>", "NHS/BC"],["Physiological rises, causes, low ALP", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "alpcalc"]], "qc")}
` }
]
});
