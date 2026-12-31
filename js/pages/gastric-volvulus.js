/* Gastric volvulus — NEW (batch N-399, 22 Dec 2026). Related: hiatus-hernia, wandering-spleen, acute-abdomen-adult, acute-abdomen-child, gastric-outlet-obstruction, perforated-peptic-ulcer, bowel-obstruction-adult, caecal-volvulus, sigmoid-volvulus, cdh-child. Sources (search summaries): StatPearls Gastric volvulus (NBK507886 — types, Borchardt triad, management); PMC3113174, PMC6441817, PMC3580933, PMC12401882 reviews/case reports (NG passage in mesenteroaxial, mortality ranges, reduction + fixation, gastropexy, resection for ischaemia); IntechOpen 2022; Open Access Surgery review. Risk groups, chronic presentation, imaging findings, endoscopic/PEG options and laparoscopic preference recalled, marked. Calculator: gvolcalc. */
registerPage({
id: "gastric-volvulus",
title: "Gastric volvulus",
subtitle: "StatPearls NBK507886 and reviews (via search summary): organoaxial most common (about 59% to two-thirds), mesenteroaxial and rare combined forms; nasogastric tube may pass easily in acute mesenteroaxial volvulus; Borchardt triad (1904) — epigastric pain, unproductive retching, inability to pass a nasogastric tube — in up to 70% of acute organoaxial cases; acute volvulus is a surgical emergency with risk of ischaemic necrosis — initial IV fluids and nasogastric decompression; mortality reported 15–20% up to 30–50% (ischaemia, perforation, necrosis); surgery — reduce volvulus, correct predisposing factors (paraoesophageal/hiatus hernia repair) and gastropexy (anterior gastropexy most accepted; recurrence almost certain without fixation); resect ischaemic stomach. Recalled: adults over 50 with large paraoesophageal hernia, and children (diaphragmatic defects, wandering spleen, asplenia); chronic volvulus — intermittent epigastric pain, early satiety, bloating; acute — severe pain, distension, retching with little vomit, haematemesis (ischaemia), shock; chest X-ray — gas-filled viscus in chest, double air-fluid level; CT with contrast confirms and shows ischaemia; upper GI contrast study in chronic; endoscopic reduction and percutaneous endoscopic gastrostomy (double PEG) in frail patients; laparoscopic approach preferred when stable.",
age: "Adults over 50 (paraoesophageal hernia) and infants/children (diaphragmatic defects)", specs: ["surg","gi","emerg","paeds"],
keywords: ["gastric volvulus","twisted stomach","borchardt triad","organoaxial volvulus","mesenteroaxial volvulus","paraoesophageal hernia emergency","retching without vomiting","cannot pass nasogastric tube","upside down stomach"],
related: ["hiatus-hernia","wandering-spleen","acute-abdomen-adult","acute-abdomen-child","gastric-outlet-obstruction","perforated-peptic-ulcer","bowel-obstruction-adult","caecal-volvulus","sigmoid-volvulus","cdh-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden severe upper abdominal pain with violent retching but little or no vomit, in someone (often older) with a large hiatus hernia — and difficulty passing a nasogastric tube — suggests acute gastric volvulus (Borchardt triad); resuscitate, try gentle nasogastric decompression, get an urgent contrast CT, and call the surgeons at once — the twisted stomach can lose its blood supply within hours; surgery untwists and fixes the stomach (gastropexy) and repairs the hernia.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Pain, retching, no NG.</p></div>
<div><h4>Who</h4><p>Hiatus hernia.</p></div>
<div><h4>Image</h4><p>CT with contrast.</p></div>
<div><h4>First</h4><p>Fluids, NG.</p></div>
<div><h4>Surgery</h4><p>Reduce + gastropexy.</p></div>
<div><h4>Danger</h4><p>Ischaemia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, older patients with known hiatus hernia and sudden retching pain need urgent transfer to a surgical centre (JDWNRH or regional referral hospitals); start IV fluids and attempt NG decompression without force before transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; about 10–20% of cases are in children, the rest mainly older adults (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lax or absent ligaments (gastrohepatic, gastrosplenic, gastrocolic) and a large hiatal or diaphragmatic defect allow the stomach to rotate along its long axis (organoaxial) or short axis (mesenteroaxial), obstructing it and compromising blood supply.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported mortality ranges widely (15–50%), reflecting older series and delays.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute: severe epigastric/left upper quadrant or chest pain, distension, unproductive retching, inability to pass NG tube.</li><li>Haematemesis or shock: ischaemia or perforation.</li><li>Chronic: intermittent pain, early satiety, bloating, reflux, dysphagia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acute coronary syndrome", "ECG changes, troponin"],["Perforated peptic ulcer", "Free air, peritonism"],["Acute pancreatitis", "Raised lipase, back pain"],["Gastric outlet obstruction", "Large-volume vomiting"],["Incarcerated diaphragmatic hernia", "Bowel loops in chest"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest/abdominal X-ray: large gas-filled viscus, double air–fluid level, stomach in chest.</li><li>Contrast CT: transition point, rotation, ischaemia, perforation; ECG and troponin to exclude cardiac pain.</li><li>Upper GI contrast study or endoscopy in chronic cases; lactate, blood count, electrolytes.</li></ul>
` },

{ id: "staging", title: "Volvulus tool", html: `
<p>Tick the findings: the tool sets urgency and next steps.</p>
<div class="calc" data-calc="gvolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate: IV fluids, analgesia, nasogastric decompression (gentle; do not force).${r(1,2)}</li><li>Emergency surgery (laparoscopic or open): reduce volvulus, assess viability, repair hiatus/diaphragmatic hernia, gastropexy.</li><li>Ischaemic or necrotic stomach: resection.</li><li>Frail patients: endoscopic reduction with PEG fixation.</li><li>Chronic: elective repair.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>IV ${dr("ondansetron")} or ${dr("metoclopramide")} (avoid metoclopramide if obstruction), IV proton pump inhibitor (${dr("ppi_iv")}), antibiotics (${dr("piptazo")}) if perforation/ischaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: associated with diaphragmatic defects, wandering spleen; may present with vomiting and distension.</li><li>Older adults: atypical presentation — think of it with large paraoesophageal hernia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["NG tube will not pass, patient retching", "Do not force — urgent surgery"],["Haematemesis and shock", "Ischaemia/perforation — theatre"],["Elderly with recurrent intermittent epigastric pain and hernia", "Elective repair to prevent acute volvulus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gastric necrosis, perforation, sepsis, death; recurrence without fixation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surgical follow-up for recurrence, reflux and nutrition.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute epigastric pain + retching", [F.s("Fluids, gentle NG, ECG, contrast CT"), F.a, F.d("Gastric volvulus confirmed?"), F.b([["Yes", F.e("Emergency reduction + gastropexy ± hernia repair")], ["No", F.e("Other acute abdomen work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Forcing the NG tube", "Perforation", "Gentle attempt only"],["Attributing to gastritis", "Delayed surgery, necrosis", "Think of Borchardt triad"],["Reduction without fixation", "Recurrence", "Gastropexy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Borchardt triad?", "Epigastric pain, unproductive retching, inability to pass NG tube.")}
${qa("Intern/MO", "Commonest type?", "Organoaxial.")}
${qa("Specialist", "Key surgical steps?", "Reduction, hernia repair, gastropexy; resect if ischaemic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Gastric volvulus (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK507886/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Gastric volvulus review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3113174" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, Borchardt triad, emergency care, surgery", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Imaging, endoscopic options, risk groups", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gvolcalc"]], "qc")}
` }
]
});
