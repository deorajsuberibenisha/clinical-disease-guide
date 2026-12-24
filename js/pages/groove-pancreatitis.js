/* Groove (paraduodenal) pancreatitis — NEW (batch N-299, 22 Dec 2026). Related: chronic-pancreatitis-adult, pancreatitis-adult, pancreatic-cancer, gastric-outlet-obstruction, alcohol-adult, pancreatic-cystic-lesions, pancreatic-fluid-collections, jaundice-adult-approach, perforated-peptic-ulcer, tobacco-dependence. Sources: no search run this batch — recalled from Arora A et al. (Paraduodenal pancreatitis review, Clin Radiol 2015), Ooka K et al. (groove pancreatitis review, 2021), DeSouza K (Radiographics), European Study Group / HaPanEU chronic pancreatitis guidance, marked. Calculator: groovecalc. */
registerPage({
id: "groove-pancreatitis",
title: "Groove (paraduodenal) pancreatitis",
subtitle: "A segmental chronic pancreatitis affecting the \"groove\" between the pancreatic head, duodenum and CBD, linked to heavy alcohol use and smoking in middle-aged men (recalled; from European and radiology reviews). Pathology: inflammation and fibrosis in the groove, with duodenal wall thickening and cysts (cystic dystrophy of heterotopic pancreas). Clinical: Postprandial epigastric pain, vomiting from duodenal stenosis (gastric outlet obstruction), weight loss; Occasional jaundice; Amylase or lipase mildly raised or normal; Imaging: CT or MRI shows a sheet-like curvilinear soft tissue in the groove, duodenal wall thickening with cysts, and smooth tapering of the CBD. EUS with FNA helps. The key differential is pancreatic head adenocarcinoma (vascular encasement, double duct sign, mass) and duodenal or ampullary cancer. CA19-9 is usually normal; histology may be needed. Management: Stop alcohol and smoking; Analgesia; enteral nutrition and pancreatic enzymes if insufficient; Endoscopic: cyst drainage, duodenal or biliary stenting; Pancreaticoduodenectomy (Whipple) for persistent obstruction, intractable pain or when malignancy cannot be excluded. Gives good pain relief in most;",
age: "Adults (men 40–50, heavy alcohol)", specs: ["gi","surg"],
keywords: ["groove pancreatitis","paraduodenal pancreatitis","cystic dystrophy of duodenal wall","alcohol smoking middle-aged men","duodenal stenosis gastric outlet obstruction","pancreatic head cancer mimic","sheet-like soft tissue pancreaticoduodenal groove","EUS FNA groove","smooth CBD tapering","pancreaticoduodenectomy Whipple groove","segmental chronic pancreatitis","heterotopic pancreas duodenum"],
related: ["chronic-pancreatitis-adult","pancreatitis-adult","pancreatic-cancer","gastric-outlet-obstruction","alcohol-adult","pancreatic-cystic-lesions","pancreatic-fluid-collections","jaundice-adult-approach","perforated-peptic-ulcer","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A middle-aged man who drinks and smokes heavily, with postprandial pain, vomiting from duodenal narrowing and weight loss, and CT/MRI showing sheet-like tissue in the pancreaticoduodenal groove with cystic duodenal wall thickening, likely has groove pancreatitis — exclude pancreatic head cancer (EUS-FNA, CA19-9), stop alcohol and smoking, provide nutrition and endoscopic therapy, and reserve Whipple for refractory obstruction, pain or diagnostic doubt.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Men, alcohol.</p></div>
<div><h4>Site</h4><p>Groove.</p></div>
<div><h4>Duodenum</h4><p>Cystic thickening.</p></div>
<div><h4>Mimic</h4><p>Head cancer.</p></div>
<div><h4>Test</h4><p>EUS-FNA.</p></div>
<div><h4>Surgery</h4><p>Whipple.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where alcohol-related pancreatitis is common, a duodenal-head mass in a drinker may be groove pancreatitis — CT is available locally; EUS-FNA may require referral before major surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>2–24% of pancreatoduodenectomies for chronic pancreatitis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Minor papilla outflow obstruction + alcohol → groove inflammation, heterotopic pancreas cysts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery vs endoscopy first.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, vomiting, weight loss, jaundice occasionally.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pancreatic/ampullary/duodenal cancer, autoimmune pancreatitis, duodenal ulcer stenosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lipase, LFTs, CA19-9, CT, MRI/MRCP, EUS-FNA, endoscopy.</li></ul>
` },

{ id: "staging", title: "Groove pancreatitis tool", html: `
<p>Tick features: the tool weighs groove pancreatitis vs cancer.</p>
<div class="calc" data-calc="groovecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Abstinence, nutrition, endoscopy, Whipple.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pancreatic enzymes; analgesia (${dr("paracetamol")}, ${dr("tramadol")}); ${dr("octreotide")} (some).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Malnourished: enteral feeding beyond obstruction.</li><li>Diabetes: monitor.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drinker, duodenal stenosis, CA19-9 normal", "EUS-FNA; likely groove"],["Vascular encasement", "Cancer — oncology pathway"],["Persistent vomiting despite abstinence", "Whipple"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gastric outlet obstruction, biliary stricture, malnutrition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Nutrition, abstinence support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pancreatic head/duodenal lesion in drinker", [F.s("CT/MRI + EUS"), F.a, F.d("Groove sheet + duodenal cysts, no encasement?"), F.b([["Yes", F.e("Groove pancreatitis — conservative/endoscopic")], ["No", F.e("Treat as possible cancer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming cancer", "Unneeded distress", "Consider groove"],["Assuming benign", "Missed cancer", "EUS-FNA"],["Ignoring alcohol", "Recurrence", "Abstinence support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Risk factor?", "Alcohol.")}
${qa("Intern/MO", "Main mimic?", "Pancreatic head cancer.")}
${qa("Specialist", "Surgery?", "Pancreaticoduodenectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arora A et al. Paraduodenal pancreatitis (Clin Radiol 2015) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Ooka K et al. Groove pancreatitis review (2021) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">HaPanEU chronic pancreatitis guideline (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "groovecalc"]], "qc")}
` }
]
});
