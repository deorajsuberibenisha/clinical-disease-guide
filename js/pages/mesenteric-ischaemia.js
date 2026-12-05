/* Mesenteric ischaemia (acute arterial/venous/non-occlusive) and ischaemic colitis — adults. NEW page (batch N-33, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Acute mesenteric ischemia (Jul 2024: gut gets 20–25% of cardiac output; necrosis as
   soon as 6 h; coeliac/SMA/IMA; splenic flexure watershed; > 50 y greatest risk; causes table — arterial embolus > 40% (CAD, HF, valve disease, AF,
   prior emboli), arterial thrombosis 30% (atherosclerosis), venous thrombosis 15% (hypercoagulable, pancreatitis, diverticulitis, trauma, HF, renal
   failure, portal hypertension), non-occlusive 15% (HF, shock, bypass, vasopressors, cocaine); pain out of proportion — soft abdomen, little
   tenderness, mild tachycardia; later peritonitis, heme-positive stool, shock; sudden onset suggests embolus, gradual venous; postprandial pain
   history suggests thrombosis; clinical diagnosis more important than tests; peritoneal signs → straight to theatre; otherwise CT angiography or
   mesenteric angiography; MRA if contrast contraindicated; plain films mainly exclude perforation; lactate/CK rise late and nonspecific; IV fluids,
   broad-spectrum antibiotics; embolectomy, revascularisation, resection, second-look; papaverine intra-arterial in non-occlusive; thrombolysis;
   endovascular; venous thrombosis without peritonitis → anticoagulation; long-term anticoagulation and antiplatelet; mortality low before infarction,
   high after; WSES 2022 guideline cited). Ischemic colitis (Jul 2024: > 60 y, small-vessel; after AAA repair; LLQ pain then rectal bleeding; CT or
   colonoscopy; angiography not indicated; IV fluids, bowel rest, antibiotics; surgery rarely — full-thickness necrosis or post-vascular procedure;
   ~5% recur; strictures weeks later). No Bhutan STG/NEML-specific section found (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "mesenteric-ischaemia",
title: "Mesenteric Ischaemia and Ischaemic Colitis",
subtitle: "Severe abdominal pain with a soft abdomen in an older patient with AF or vascular disease is mesenteric ischaemia until proven otherwise — the gut can die within 6 hours",
age: "Adult", specs: ["surg", "emerg", "gi", "medicine", "cardio"],
keywords: ["mesenteric ischaemia", "mesenteric ischemia", "acute mesenteric ischemia", "bowel ischaemia", "intestinal ischaemia", "SMA embolus", "superior mesenteric artery", "mesenteric venous thrombosis", "non-occlusive mesenteric ischaemia", "NOMI", "ischaemic colitis", "pain out of proportion", "intestinal angina", "dead gut", "lactate abdominal pain", "CT angiography abdomen"],
related: ["acute-abdomen-adult", "af-adult", "pad-adult", "shock-adult", "sepsis-adult", "vte-adult", "aortic-aneurysm-dissection", "diverticular-disease", "lgib-adult", "pancreatitis-adult", "cirrhosis-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Age > 50 with AF, heart disease, atherosclerosis, clotting tendency or shock + sudden severe abdominal pain, <b>soft abdomen, little tenderness</b> ${r(1)}.</p></div>
<div><h4>Clock</h4><p>Bowel necrosis can begin 6 h after onset; mortality is low before infarction and high after ${r(1)}.</p></div>
<div><h4>Test</h4><p>Peritonitis → straight to theatre. Otherwise CT angiography (or angiography). Normal lactate/X-ray does <b>not</b> exclude it ${r(1)}.</p></div>
<div><h4>Treat</h4><p>IV fluids, broad-spectrum antibiotics, urgent surgery/IR: embolectomy, revascularisation, resection; anticoagulate venous thrombosis ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT angiography and vascular/interventional services exist only at referral level ${LB.exp("BHUTAN CTA / VASCULAR AVAILABILITY")}. In a district hospital: resuscitate, start antibiotics, call the surgeon early — a clinical diagnosis with peritonitis justifies laparotomy without waiting for imaging ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Share", "Risk factors"], [
["Arterial embolus (usually SMA)", "> 40%", "AF, coronary disease, heart failure, valve disease, previous emboli " + r(1)],
["Arterial thrombosis", "~30%", "Generalised atherosclerosis; often prior post-meal pain (intestinal angina) " + r(1)],
["Mesenteric venous thrombosis", "~15%", "Clotting disorders, pancreatitis, diverticulitis, trauma, heart/renal failure, portal hypertension " + r(1)],
["Non-occlusive (low flow)", "~15%", "Shock, heart failure, cardiac bypass, vasopressors, cocaine " + r(1)],
["Ischaemic colitis (different disease)", "—", "> 60 y, small-vessel disease, after AAA repair; mucosal, usually self-limiting " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The gut mucosa receives 20–25% of cardiac output and tolerates ischaemia poorly. Mucosal breakdown releases bacteria, toxins and mediators → SIRS, myocardial depression, multi-organ failure — even before full infarction. The splenic flexure is a watershed between SMA and IMA ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Lactate / D-dimer to rule out", "Merck: serum markers lack sensitivity early — clinical diagnosis should override tests " + r(1)],
["Ischaemic colitis imaging", "CT or colonoscopy; angiography not indicated " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Early:</b> severe pain out of proportion to the examination; abdomen soft, minimal tenderness; mild tachycardia ${r(1)}.</li>
<li><b>Late:</b> peritonitis (guarding, rigidity, silent abdomen), blood in stool, shock ${r(1)}.</li>
<li>Sudden onset suggests embolus; gradual onset suggests venous thrombosis; past post-meal pain suggests arterial thrombosis ${r(1)}.</li>
<li><b>Ischaemic colitis:</b> milder left lower quadrant pain followed by rectal bleeding ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 72-year-old woman with rheumatic AF off anticoagulation develops sudden severe central abdominal pain and vomits. She is writhing, pulse 112 irregular, abdomen soft with mild tenderness. → Suspect SMA embolus: resuscitate, antibiotics, urgent surgical review and CT angiography ${r(1)} ${P("af-adult", "AF")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Perforated ulcer", "Board-like abdomen early; free gas " + P("acute-abdomen-adult", "Acute abdomen")],
["Acute pancreatitis", "Lipase/amylase; epigastric to back " + P("pancreatitis-adult", "Pancreatitis")],
["Ruptured AAA / dissection", "Back pain, pulsatile mass, shock " + P("aortic-aneurysm-dissection", "Aortic aneurysm")],
["Bowel obstruction", "Distension, vomiting, colic — strangulation can coexist"],
["Diverticulitis", "LLQ pain, fever " + P("diverticular-disease", "Diverticular disease")],
["Myocardial infarction", "Upper abdominal pain — ECG " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>CT angiography</b> (or selective mesenteric angiography) is the test of choice if no peritonitis; MRA if contrast is contraindicated ${r(1)}.</li>
<li>Plain X-ray mainly to exclude perforation; late signs — portal venous gas, pneumatosis (also on CT) ${r(1)}.</li>
<li>Lactate and CK rise with necrosis but are late and nonspecific; Doppler ultrasound has low sensitivity ${r(1)}.</li>
<li>ECG (AF), FBC, renal function, glucose, clotting, group and save ${LB.exp("STANDARD WORK-UP")}.</li>
<li><b>Ischaemic colitis:</b> CT or colonoscopy ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Suspicion and action helper", html: `<div class="calc" data-calc="mesisch"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li>Resuscitate with IV fluids to improve gut perfusion; start broad-spectrum antibiotics ${r(1)} — e.g. ${dr("ceftriaxone")} + ${dr("metronidazole")} ${LB.exp("ANTIBIOTIC CHOICE — LOCAL POLICY")}.</li>
<li>Peritonitis at any stage → immediate laparotomy: embolectomy, revascularisation, resection of dead bowel; second-look operation if viability uncertain ${r(1)}.</li>
<li>Diagnosed at angiography: thrombolysis or endovascular revascularisation for arterial occlusion; intra-arterial papaverine for non-occlusive ischaemia ${r(1)}.</li>
<li>Venous thrombosis without peritonitis: anticoagulation (${dr("enoxaparin")} or unfractionated heparin) ${r(1)} ${P("vte-adult", "VTE")}.</li>
<li>Afterwards: long-term anticoagulation for embolus/venous thrombosis and antiplatelet therapy; stent/graft surveillance ${r(1)}.</li>
<li><b>Ischaemic colitis:</b> IV fluids, bowel rest, antibiotics; treat the low-flow cause (e.g. arrhythmia); surgery only for full-thickness necrosis or after vascular surgery ${r(2)}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("enoxaparin") + " / heparin", "Venous thrombosis; around revascularisation " + r(1)],
[dr("warfarin") + " / " + dr("apixaban"), "Long-term anticoagulation after embolus (AF) or venous thrombosis " + r(1) + " " + LB.exp("AGENT CHOICE")],
[dr("aspirin"), "Antiplatelet after arterial thrombosis/stenting " + r(1)],
[dr("ceftriaxone") + " + " + dr("metronidazole"), "Broad-spectrum cover " + LB.exp("REGIMEN")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>ICU / shock on vasopressors:</b> think non-occlusive ischaemia with new distension, intolerance of feeds, rising lactate ${r(1)}.</li>
<li><b>Cirrhosis/portal hypertension, recent pancreatitis:</b> mesenteric venous thrombosis ${r(1)} ${P("cirrhosis-adult", "Cirrhosis")}.</li>
<li><b>After aortic surgery:</b> bloody diarrhoea → ischaemic colitis ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Normal lactate and soft abdomen but pain severe", "Do not reassure — clinical suspicion drives CT angiography/surgery " + r(1)],
["No CT at the hospital", "Resuscitate, antibiotics, surgical review; laparotomy if peritonitis; refer otherwise " + r(1) + " " + LB.loc()],
["Extensive dead bowel in a frail patient", "Discuss with family; palliation may be appropriate " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Infarction, perforation, sepsis, multi-organ failure, short bowel after resection. Mortality is low when treated before infarction and high afterwards ${r(1)}. Ischaemic colitis: ~5% recur; strictures may form weeks later ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Anticoagulation/antiplatelet adherence, AF control, statin and vascular risk factors ${P("lipids-adult", "Lipids")} ${LB.exp("STANDARD")}; nutrition after resection ${P("nutrition-adult", "Nutrition")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Severe abdominal pain, soft abdomen, vascular risk", [F.s("IV fluids, antibiotics, surgeon now"), F.a, F.b([["Peritonitis", F.s("Laparotomy: embolectomy / resection")], ["No peritonitis", F.s("CT angiography → revascularise / thrombolyse / anticoagulate")]]), F.a, F.e("Long-term anticoagulation or antiplatelet")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for raised lactate", "Lactate rises only after necrosis", "Act on the clinical picture " + r(1)],
["Labelling as gastritis and giving analgesia", "Bowel dies within hours", "Pain out of proportion = red flag " + r(1)],
["Ordering angiography for ischaemic colitis", "Not indicated", "CT or colonoscopy " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic early sign?", "Severe pain with a soft, minimally tender abdomen.")}
${qa("Intern/MO", "Commonest cause?", "Arterial embolus (> 40%), usually from AF or heart disease.")}
${qa("Registrar", "Test of choice without peritonitis?", "CT angiography or mesenteric angiography.")}
${qa("Specialist", "Treatment for non-occlusive ischaemia at angiography?", "Intra-arterial papaverine infusion plus treating the low-flow cause.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Acute mesenteric ischemia. Jul 2024. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-mesenteric-ischemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Ischemic colitis. Jul 2024. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/ischemic-colitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck AMI + ischaemic colitis", "<span class='pass'>Read</span>", "Jul 2024"], ["Bhutan STG", "<span class='unv'>No section</span>", "Antibiotic choice marked"]], "qc")}` }
]
});
})();
