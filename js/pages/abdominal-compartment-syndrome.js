/* Intra-abdominal hypertension and abdominal compartment syndrome — NEW (batch N-215, 22 Dec 2026). Related: abdominal-trauma, pancreatitis-adult, burns-adult, sepsis-adult, aki-adult, mechanical-ventilation, major-haemorrhage, bowel-obstruction-adult, trauma-adult, postoperative-ileus. Sources (search summaries): Kirkpatrick AW, et al. WSACS 2013 updated consensus definitions and clinical practice guidelines (Intensive Care Med 2013, s00134-013-2906-z; PMC3680657); StatPearls NBK430932; WSES/WSACS guideline (World J Emerg Surg s13017-018-0167-4); PMC6927564; CORE; McMaster record: IAH grade I 12–15, II 16–20 mmHg; ACS sustained IAP &gt; 20 mmHg with new organ dysfunction; bladder reference standard with maximum 25 mL saline, mmHg, end-expiration, supine; trans-bladder standard; decompressive laparotomy if medical treatment fails after repeated IAP measurements (2B); protocolised monitoring and management; recurrent IAH/ACS defined; APP = MAP − IAP, no recommendation as endpoint. Grades III–IV, causes, medical measures, prevention recalled, marked. Calculator: iapcalc. */
registerPage({
id: "abdominal-compartment-syndrome",
title: "Intra-abdominal hypertension and abdominal compartment syndrome",
subtitle: "Intra-abdominal hypertension (IAH) is sustained intra-abdominal pressure (IAP) ≥ 12 mmHg (WSACS 2013). Grades: I 12–15, II 16–20, III 21–25, IV > 25 mmHg. Abdominal compartment syndrome (ACS) is sustained IAP > 20 mmHg with new organ dysfunction. Primary ACS comes from abdominopelvic pathology (trauma, haemoperitoneum, ruptured AAA, pancreatitis, bowel obstruction, after abdominal surgery). Secondary ACS follows massive fluid resuscitation, burns or sepsis with capillary leak. Features: tense distended abdomen, rising airway pressures and hypercapnia, oliguria and AKI, falling cardiac output and hypotension, and raised ICP. Abdominal girth and examination are unreliable, so measure IAP. Standard method: transvesical (bladder) pressure, instilling a maximum of 25 mL saline, supine, transducer zeroed at the mid-axillary line, at end-expiration, expressed in mmHg. Measure in at-risk patients every 4–6 hours. Abdominal perfusion pressure = MAP − IAP. Management (protocolised): improve abdominal wall compliance (analgesia, sedation, head-up < 20°, neuromuscular blockade briefly), evacuate intraluminal contents (NG and rectal tubes, prokinetics), drain collections (percutaneous drainage of ascites or blood), avoid excess fluid (restrictive strategy after resuscitation, diuretics or ultrafiltration when stable), and optimise ventilation. Overt ACS refractory to medical measures needs decompressive laparotomy with temporary abdominal closure (open abdomen, negative pressure). Prevent it with damage-control resuscitation and by not closing the abdomen under tension.",
age: "Adults and children (ICU)", specs: ["surg","emerg","medicine"],
keywords: ["abdominal compartment syndrome","intra-abdominal hypertension","IAP measurement","bladder pressure","WSACS 2013","decompressive laparotomy","open abdomen","abdominal perfusion pressure","tense abdomen ICU","massive fluid resuscitation complication","IAH grades","oliguria high airway pressure"],
related: ["pancreatitis-adult","burns-adult","sepsis-adult","aki-adult","mechanical-ventilation","major-haemorrhage","bowel-obstruction-adult","trauma-adult","postoperative-ileus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">IAH: IAP ≥ 12 (grade I 12–15, II 16–20); ACS: sustained IAP &gt; 20 + new organ dysfunction; bladder pressure with ≤ 25 mL saline at end-expiration; decompressive laparotomy if medical treatment fails.${r(1,2)}</p>
<div class="glance">
<div><h4>Measure</h4><p>Bladder pressure.</p></div>
<div><h4>IAH</h4><p>≥ 12 mmHg.</p></div>
<div><h4>ACS</h4><p>&gt; 20 + organ failure.</p></div>
<div><h4>APP</h4><p>MAP − IAP.</p></div>
<div><h4>Medical</h4><p>Decompress, drain, de-fluid.</p></div>
<div><h4>Surgery</h4><p>Laparotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bladder pressure needs only a urinary catheter, saline, a three-way tap and a manometer or transducer — measure in patients with severe pancreatitis, burns or massive transfusion ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Untreated ACS has high mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Raised pressure compresses viscera, IVC and diaphragm → reduced venous return, renal perfusion and lung compliance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>APP as resuscitation target (no recommendation).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tense abdomen, oliguria, high peak/plateau pressures, hypotension.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ileus, obstruction, haemorrhage, tension pneumothorax.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial bladder pressure.${r(1)}</li><li>Lactate, creatinine, ABG; CT/US for collections.</li></ul>
` },

{ id: "staging", title: "IAP tool", html: `
<p>Enter IAP and MAP: the tool grades and suggests actions.</p>
<div class="calc" data-calc="iapcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protocolised monitoring and stepwise medical therapy.${r(1)}</li><li>Decompressive laparotomy for refractory ACS.${r(2)}</li><li>Open abdomen with negative pressure, early fascial closure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("midazolam")}; ${dr("furosemide")}; ${dr("metoclopramide")}; ${dr("neostigmine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: lower thresholds (IAH &gt; 10 mmHg).</li><li>Burns: escharotomy of abdominal wall.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pancreatitis, IAP 24, anuric", "Medical steps, drain ascites; laparotomy if refractory"],["Post-laparotomy tight closure", "Re-open, temporary closure"],["Burns with 10 L fluid", "IAP monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, respiratory failure, bowel ischaemia, death; open abdomen fistula/hernia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor IAP until resolution.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("At-risk ICU patient", [F.s("IAP every 4–6 h"), F.a, F.d("IAP &gt; 20 + organ dysfunction?"), F.b([["Yes", F.e("Medical bundle → laparotomy")], ["No", F.e("Prevent, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on exam", "Insensitive", "Measure IAP"],["Instilling &gt; 25 mL", "Overestimates", "≤ 25 mL"],["More fluid for oliguria", "Worsens ACS", "Check IAP first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of ACS?", "Sustained IAP &gt; 20 with new organ dysfunction.")}
${qa("Intern/MO", "How to measure?", "Bladder pressure, ≤ 25 mL saline, end-expiration.")}
${qa("Specialist", "Refractory ACS?", "Decompressive laparotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kirkpatrick AW, et al. WSACS 2013 consensus (Intensive Care Med) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3680657" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WSES guideline — open abdomen/ACS (World J Emerg Surg 2018) (via search summary). <a href="https://link.springer.com/doi/10.1186/s13017-018-0167-4" target="_blank" rel="noopener">WJES</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, grades I–II, measurement, laparotomy", "<span class='warn'>Search summary</span>", "WSACS/WSES"],["Grades III–IV, medical measures", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "iapcalc"]], "qc")}
` }
]
});
