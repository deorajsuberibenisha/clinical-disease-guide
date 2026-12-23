/* Functional gallbladder and sphincter of Oddi disorders (biliary dyskinesia) — NEW (batch N-272, 22 Dec 2026). Related: gallstones-adult, functional-dyspepsia, ibs-adult, chronic-pancreatitis-adult, pancreatitis-adult, abdominal-wall-pain, acute-cholangitis, raised-alp-approach, chronic-pain, post-gastrectomy. Sources: no search run for this topic this batch — content recalled from Cotton PB, et al. Rome IV gallbladder and sphincter of Oddi disorders (Gastroenterology 2016), EPISOD trial (Cotton PB, et al. JAMA 2014), ASGE/ESGE guidance on post-ERCP pancreatitis prophylaxis (rectal indometacin, pancreatic stents), SNMMI CCK-HIDA standardisation (GBEF &lt; 38–40%), marked. Calculator: biliarycalc. */
registerPage({
id: "functional-biliary-disorders",
title: "Functional gallbladder and sphincter of Oddi disorders (biliary dyskinesia)",
subtitle: "Biliary-type pain without gallstones, sludge or other structural disease. Rome IV defines biliary pain as episodes of steady epigastric or right upper quadrant pain building to a plateau, lasting 30 minutes or more, occurring at varying intervals (not daily), severe enough to disrupt activities or lead to an emergency visit, not relieved by bowel movement, posture or antacids. Rome IV categories: Functional gallbladder disorder: biliary pain with no stones or sludge, normal LFTs, amylase and lipase. A low gallbladder ejection fraction (under 40%) on cholecystokinin (CCK)-stimulated cholescintigraphy (HIDA scan) supports the diagnosis but is not required; Functional biliary sphincter of Oddi disorder: biliary pain after cholecystectomy with raised liver enzymes or a dilated bile duct, but no stones; Functional pancreatic sphincter disorder: recurrent idiopathic acute pancreatitis; The older \"type III SOD\" (pain only, normal tests) is abandoned: the EPISOD trial (2014) showed that sphincterotomy was no better than sham. Assessment: confirm the biliary pattern; exclude stones (repeat ultrasound; endoscopic ultrasound for microlithiasis), peptic ulcer (OGD), IBS and functional dyspepsia overlap, cardiac causes, chronic pancreatitis, abdominal wall pain (Carnett's sign); LFTs and lipase during an attack; MRCP for duct anatomy. Management: Functional gallbladder disorder: cholecystectomy can be considered for typical, frequent, disabling pain, especially with low GBEF, after excluding other causes. Benefit is uncertain (placebo response high); about half to three-quarters improve. Explain the uncertainty; Biliary sphincter disorder (raised enzymes or dilated duct): ERCP with manometry or empirical biliary sphincterotomy in expert centres. ERCP carries a high post-ERCP pancreatitis risk (up to 10–15%), so use rectal indometacin and a pancreatic stent; Medical options and overlap: neuromodulators (low-dose amitriptyline, duloxetine), antispasmodics, calcium channel blockers (nifedipine), and treat coexisting IBS or dyspepsia; No ERCP for pain alone with normal tests (no benefit, significant harm);",
age: "Adults (often women, 30–50 years)", specs: ["gi","surg"],
keywords: ["functional gallbladder disorder","biliary dyskinesia","acalculous biliary pain","HIDA scan gallbladder ejection fraction","CCK cholescintigraphy","sphincter of Oddi dysfunction","Rome IV biliary pain","EPISOD trial sphincterotomy","post cholecystectomy pain","post ERCP pancreatitis indometacin","microlithiasis endoscopic ultrasound","functional pancreatic sphincter disorder"],
related: ["gallstones-adult","functional-dyspepsia","ibs-adult","chronic-pancreatitis-adult","pancreatitis-adult","abdominal-wall-pain","acute-cholangitis","raised-alp-approach","chronic-pain","post-gastrectomy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Biliary-type pain (plateau, ≥ 30 min, not daily) with no stones may be a functional gallbladder disorder (± low GBEF on CCK-HIDA) or, after cholecystectomy, a biliary sphincter disorder (raised enzymes or dilated duct); exclude stones/microlithiasis and other causes; cholecystectomy is an uncertain option for typical disabling cases; ERCP/sphincterotomy only with objective abnormalities — never for pain alone (EPISOD).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Biliary pattern.</p></div>
<div><h4>Exclude</h4><p>Stones, EUS.</p></div>
<div><h4>GBEF</h4><p>&lt; 40% supports.</p></div>
<div><h4>Post-chole</h4><p>Enzymes/duct.</p></div>
<div><h4>No ERCP</h4><p>Pain alone.</p></div>
<div><h4>Overlap</h4><p>IBS, dyspepsia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HIDA scans and ERCP manometry are not available in Bhutan; focus on careful history, repeat ultrasound, LFTs during attacks, and treating functional dyspepsia/IBS overlap — refer abroad only when enzymes or ducts are abnormal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diagnoses of exclusion with weak evidence ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gallbladder dysmotility, sphincter hypertension, visceral hypersensitivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of HIDA; cholecystectomy benefit.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Episodic RUQ/epigastric pain; normal or transiently abnormal tests.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gallstones/microlithiasis, ulcer, pancreatitis, IBS, cardiac, wall pain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US, LFT/lipase in attack, OGD, EUS, MRCP, CCK-HIDA.</li></ul>
` },

{ id: "staging", title: "Biliary pain helper", html: `
<p>Enter findings: the tool suggests Rome IV category and plan.</p>
<div class="calc" data-calc="biliarycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Category-based; avoid harmful ERCP.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")} low dose; antispasmodics; rectal indometacin before ERCP.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/adolescents: high cholecystectomy rates in some countries — be cautious.</li><li>Opioid users: opioids cause sphincter spasm.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Post-cholecystectomy pain, normal LFT/duct", "No ERCP — neuromodulator, overlap care"],["Attacks with ALT 3× ULN, dilated duct", "MRCP/EUS, then ERCP sphincterotomy"],["Typical pain, GBEF 20%, no stones", "Discuss cholecystectomy with uncertainty"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Post-ERCP pancreatitis, unnecessary surgery, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom diary; review after interventions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Biliary-type pain, no stones", [F.s("Exclude other causes; EUS"), F.a, F.d("Gallbladder present?"), F.b([["Yes", F.e("Functional GB disorder — consider HIDA, discuss surgery")], ["No", F.e("Enzymes/duct abnormal? → ERCP; else no ERCP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ERCP for pain alone", "Pancreatitis, no benefit", "EPISOD"],["Missing microlithiasis", "Treatable", "EUS"],["Ignoring IBS overlap", "Persisting pain", "Treat overlap"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Rome IV pain duration?", "≥ 30 minutes, plateau.")}
${qa("Intern/MO", "Low GBEF threshold?", "&lt; 40%.")}
${qa("Specialist", "EPISOD trial lesson?", "Sphincterotomy no better than sham for pain alone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cotton PB, et al. Rome IV gallbladder and sphincter of Oddi disorders (2016) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/27144629/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Cotton PB, et al. EPISOD trial (JAMA 2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24867376/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Dumonceau JM, et al. ESGE post-ERCP pancreatitis prophylaxis (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32438224/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rome IV, EPISOD, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "biliarycalc"]], "qc")}
` }
]
});
