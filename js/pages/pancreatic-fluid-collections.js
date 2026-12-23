/* Pancreatic pseudocyst and walled-off necrosis (pancreatic fluid collections) — NEW (batch N-170, 22 Dec 2026). Related: pancreatitis-adult, chronic-pancreatitis-adult, gastric-outlet-obstruction, sepsis-adult, nutrition-adult, ugib-adult, pancreatic-cancer. Sources (search summaries): Revised Atlanta classification (via reviews PMC7767133, PMC12951413, JCM 2025): walled-off formation ~4 weeks (full encapsulation in up to 43% at 4 weeks); defer catheter drainage until walled off. Indications for necrosis drainage: ongoing organ failure, infection, organ compression, compartment syndrome. ESGE guideline (Thieme a-0588-5365): EUS-guided transmural drainage first for (suspected) infected WON (strong); endoscopic necrosectomy or minimally invasive surgery preferred over open if no improvement. 2024 series: large (≥ 125 mm) or multilobulated WON may need combined percutaneous. Pseudocyst definition (no solid debris), lumen-apposing metal stents, haemorrhage/pseudoaneurysm, antibiotics (carbapenem) and enteral nutrition recalled, marked. Calculator: pfccheck. */
registerPage({
id: "pancreatic-fluid-collections",
title: "Pancreatic pseudocyst and walled-off necrosis (pancreatic fluid collections)",
subtitle: "After acute pancreatitis, fluid collections are classified by the revised Atlanta criteria. In the first 4 weeks they are acute peripancreatic fluid collections or acute necrotic collections. After 4 weeks they become pseudocysts or walled-off necrosis (WON). Most resolve on their own. Drain only for infection, persistent symptoms, obstruction or organ failure. Defer drainage until the collection is walled off (about 4 weeks), using an endoscopic step-up approach.",
age: "Adults", specs: ["gi","surg","medicine"],
keywords: ["pancreatic pseudocyst","walled-off necrosis","WON","pancreatic fluid collection","acute necrotic collection","infected pancreatic necrosis","revised Atlanta classification","endoscopic necrosectomy","step-up approach","cystgastrostomy"],
related: ["pancreatitis-adult","chronic-pancreatitis-adult","gastric-outlet-obstruction","sepsis-adult","nutrition-adult","ugib-adult","pancreatic-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Collections wall off by ~4 weeks;${r(1)} drain only for infection, organ failure, compression;${r(1)} EUS-guided transmural drainage first, step up to necrosectomy.${r(2)}</p>
<div class="glance">
<div><h4>&lt; 4 weeks</h4><p>APFC / ANC.</p></div>
<div><h4>&gt; 4 weeks</h4><p>Pseudocyst / WON.</p></div>
<div><h4>Most</h4><p>Resolve.</p></div>
<div><h4>Drain if</h4><p>Infected, symptomatic.</p></div>
<div><h4>How</h4><p>Endoscopic step-up.</p></div>
<div><h4>Danger</h4><p>Pseudoaneurysm bleed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol-related pancreatitis is common; CT is at JDWNRH and regional referral hospitals, while EUS-guided drainage may require referral abroad — percutaneous drainage is the local option for infected collections in unstable patients ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Necrotising pancreatitis occurs in 5–10% of acute pancreatitis; infected necrosis carries significant mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Revised Atlanta classification", html: `
${tbl(["Timing", "No necrosis", "Necrosis"], [["&lt; 4 weeks", "Acute peripancreatic fluid collection", "Acute necrotic collection"],["≥ 4 weeks (walled off)", "Pseudocyst", "Walled-off necrosis"]])}
<p>${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of intervention and the role of early drainage in infected necrosis vary between AGA, ESGE and IAP/APA guidance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent pain, early satiety, vomiting (gastric outlet compression), jaundice (bile duct compression), fever and sepsis (infection), sudden pain/haemorrhage (pseudoaneurysm).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cystic pancreatic neoplasm (mucinous, IPMN), pancreatic cancer with necrosis, duplication cyst.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT (after 72 h) for necrosis; MRI/EUS to show solid debris.</li><li>Gas in collection or positive FNA culture = infection.</li><li>CT angiography if bleeding.</li></ul>
` },

{ id: "staging", title: "Collection classifier", html: `
<p>Answer: the tool classifies the collection and suggests action.</p>
<div class="calc" data-calc="pfccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic: observe regardless of size.${r(1)}</li><li>Suspected infection: antibiotics (carbapenem); delay drainage until walled off if possible.</li><li>Step-up: EUS-guided transmural drainage (stent) → endoscopic necrosectomy/minimally invasive surgery.${r(2)}</li><li>Percutaneous drainage for early unstable infected collections or large/multilobulated WON.${r(3)}</li><li>Enteral nutrition; manage pain.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("meropenem")} for infected necrosis; ${dr("morphine")} analgesia; pancreatic enzymes if exocrine insufficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Disconnected pancreatic duct: recurrence risk — long-term stents.</li><li>Pregnancy: hypertriglyceridaemia/gallstone pancreatitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Week 2, fever, gas in necrosis", "Antibiotics; percutaneous drain if deteriorating"],["8 cm pseudocyst, asymptomatic", "Observe"],["Sudden drop in Hb with collection", "Pseudoaneurysm — CT angiography, embolisation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, haemorrhage, rupture, fistula, gastric outlet/biliary obstruction, disconnected duct syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging to confirm resolution; check for diabetes and exocrine insufficiency.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pancreatic collection", [F.s("Classify by Atlanta"), F.a, F.d("Infected, symptomatic or causing obstruction?"), F.b([["Yes", F.e("Antibiotics; drain when walled off — step-up")], ["No", F.e("Observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Draining early sterile collections", "Introduces infection", "Observe"],["Open necrosectomy first", "Higher mortality", "Step-up"],["Missing cystic neoplasm", "Wrong treatment", "History, imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pseudocyst forms after how long?", "≥ 4 weeks.")}
${qa("Intern/MO", "Indication for drainage?", "Infection, symptoms, obstruction, organ failure.")}
${qa("Specialist", "First intervention for infected WON?", "EUS-guided transmural drainage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">When should we perform endoscopic drainage and necrosectomy for walled-off necrosis? (PMC7767133) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7767133/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ESGE guideline: endoscopic management of acute necrotizing pancreatitis (via search summary). <a href="https://www.thieme-connect.com/products/ejournals/pdf/10.1055/a-0588-5365.pdf" target="_blank" rel="noopener">ESGE</a></li>
<li id="ref-3">Stepwise endoscopic and percutaneous management of WON (PMC11355787) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11355787/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Atlanta timing, indications, step-up", "<span class='warn'>Search summary</span>", "PMC/ESGE"],["Antibiotics, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pfccheck"]], "qc")}
` }
]
});
