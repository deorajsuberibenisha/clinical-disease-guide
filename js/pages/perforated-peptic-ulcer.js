/* Perforated peptic ulcer — NEW (batch N-249, 22 Dec 2026). Related: apd-adult, acute-abdomen-adult, ugib-adult, gastric-outlet-obstruction, sepsis-adult, raised-amylase-approach, abdominal-xray-interpretation, chest-xray-interpretation, gastric-cancer-adult, stress-ulcer-prophylaxis. Sources: the batch search did not return WSES content — content recalled from WSES 2020 guidelines on perforated and bleeding peptic ulcer (Tarasconi et al., World J Emerg Surg 2020: CT diagnosis, laparoscopic repair, omental patch, resection for large ulcers, H. pylori eradication, non-operative only in selected), Boey score and PULP score literature, marked. Calculator: ppucalc. */
registerPage({
id: "perforated-peptic-ulcer",
title: "Perforated peptic ulcer",
subtitle: "Perforated peptic ulcer is a surgical emergency (mortality 10–30%). Causes: H. pylori, NSAIDs or aspirin, smoking, steroids, cocaine; elderly people on NSAIDs. Features: sudden severe epigastric pain becoming generalised peritonitis (board-like rigidity), shoulder-tip pain, tachycardia, later sepsis. Older or steroid-treated patients may have muted signs. Diagnosis: an erect chest X-ray shows free air under the diaphragm in about 75% (a negative X-ray does not exclude perforation). CT abdomen is the most sensitive (free air, fluid, site). Lactate, amylase (mildly raised), group and save. Risk scores: Boey score (shock, major comorbidity, over 24 hours since perforation) and PULP predict mortality. Management (WSES 2020): Resuscitation: fluids, analgesia, NG tube, IV PPI, broad-spectrum antibiotics (with antifungal in high-risk), urgent surgical review; Surgery: laparoscopic or open simple closure with an omental (Graham) patch and lavage for most perforations under 2 cm; Large (3 cm or more), suspected malignant or giant ulcers: resection; Non-operative (Taylor) management only for selected stable patients with a sealed perforation on contrast study, under close surgical observation; After surgery: Test for H. pylori and eradicate (reduces recurrence); stop NSAIDs; PPI for 8 weeks; Gastric ulcer: repeat endoscopy at 6–8 weeks with biopsy (exclude cancer);",
age: "Adults", specs: ["surg","gi","emerg"],
keywords: ["perforated peptic ulcer","perforated duodenal ulcer","free air under diaphragm erect CXR","pneumoperitoneum CT","Graham omental patch","laparoscopic repair perforated ulcer","Boey score","PULP score","Taylor non-operative management","H pylori eradication after perforation","NSAID ulcer perforation","WSES 2020 perforated ulcer"],
related: ["apd-adult","acute-abdomen-adult","ugib-adult","gastric-outlet-obstruction","sepsis-adult","raised-amylase-approach","abdominal-xray-interpretation","chest-xray-interpretation","gastric-cancer-adult","stress-ulcer-prophylaxis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden epigastric pain with peritonitis, especially on NSAIDs → erect CXR (free air ~75%) and CT; resuscitate, NG tube, IV PPI, broad-spectrum antibiotics and urgent surgery — omental patch repair (laparoscopic if expertise); resect large or suspicious ulcers; afterwards H. pylori eradication, stop NSAIDs, and endoscopy for gastric ulcers.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sudden pain</h4><p>Peritonitis.</p></div>
<div><h4>CXR</h4><p>Free air ~75%.</p></div>
<div><h4>CT</h4><p>Most sensitive.</p></div>
<div><h4>Surgery</h4><p>Omental patch.</p></div>
<div><h4>Risk</h4><p>Boey score.</p></div>
<div><h4>After</h4><p>H. pylori.</p></div>
</div>
${box("bt", "Bhutan note", `<p>H. pylori prevalence and NSAID/aspirin use are high in Bhutan; regional hospitals perform open omental patch repair — do not delay transfer for CT if the erect CXR shows free air ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time to surgery drives outcome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ulcer erodes through the full wall; chemical then bacterial peritonitis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Laparoscopic vs open; non-operative selection.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden pain, rigidity, shock; muted in elderly.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pancreatitis, AAA, MI, biliary, mesenteric ischaemia, other perforation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Erect CXR, CT, lactate, amylase.</li><li>Group and save, cultures.</li></ul>
` },

{ id: "staging", title: "Perforation risk tool", html: `
<p>Enter features: the tool calculates the Boey score and plan.</p>
<div class="calc" data-calc="ppucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate, operate, eradicate.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")} (IV); ${dr("piptazo")}; ${dr("metronidazole")}; ${dr("ceftriaxone")}; ${dr("morphine")}; ${dr("clarithromycin")} and ${dr("amoxicillin")} (eradication).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/steroids: masked signs.</li><li>Pregnancy: rare, surgical.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Old woman on NSAIDs, confusion, mild tenderness, free air on CT", "Surgery — signs masked"],["Stable, sealed leak on contrast, frail", "Non-operative under surgical watch"],["Gastric ulcer perforation 4 cm", "Resection; histology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, leak, abscess, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>H. pylori test of cure; endoscopy for gastric ulcer.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden epigastric pain + peritonitis", [F.s("Erect CXR/CT"), F.a, F.d("Free air?"), F.b([["Yes", F.e("Resuscitate, surgery")], ["No", F.e("CT; consider other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excluding on normal CXR", "Missed perforation", "CT"],["Delaying surgery", "Mortality", "Early review"],["No H. pylori eradication", "Recurrence", "Test and treat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First imaging?", "Erect chest X-ray.")}
${qa("Intern/MO", "Standard operation?", "Omental (Graham) patch.")}
${qa("Specialist", "Boey factors?", "Shock, comorbidity, delay &gt; 24 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tarasconi A, et al. WSES 2020 perforated and bleeding peptic ulcer guidelines (recalled, not searched). <a href="https://wjes.biomedcentral.com/articles/10.1186/s13017-019-0283-9" target="_blank" rel="noopener">WJES</a></li>
<li id="ref-2">Boey J, et al. Risk stratification in perforated duodenal ulcers (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/3300614/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Søreide K, et al. Perforated peptic ulcer (Lancet 2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/26460663/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, surgery, Boey, eradication", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ppucalc"]], "qc")}
` }
]
});
