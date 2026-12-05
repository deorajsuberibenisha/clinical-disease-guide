/* Pancreatic cancer (ductal adenocarcinoma) — adults. NEW page (batch N-29, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Pancreatic cancer (Villano, full review May 2025, updated Sept 2025: ductal
   adenocarcinoma; 80% in head; mean age 55; men 1.5–2×; risk factors smoking, chronic pancreatitis, obesity, chemicals; alcohol/caffeine not; 10%
   genetic, genetic testing for all; 90% locally advanced/metastatic at diagnosis; severe upper abdominal pain to back, weight loss, obstructive
   jaundice ± pruritus in 80–90% of head tumours; splenic vein obstruction → splenomegaly, varices; diabetes in up to half; exocrine insufficiency;
   pancreatic-protocol CT or MRI/MRCP then EUS-FNA; tissue even if metastatic; ERCP + stent if jaundiced; ALP/bilirubin; CA 19-9 for monitoring not
   screening; amylase/lipase normal; high-risk screening (Peutz-Jeghers, hereditary pancreatitis, CDKN2A, FDR + Lynch, BRCA1/2, PALB2, ATM) from 50
   or 10 y before youngest case (40 CDKN2A/PRSS1, 35 PJS) with annual MRI ± EUS; 80–90% unresectable; Whipple for head, distal pancreatectomy for
   body/tail; neoadjuvant for borderline; FOLFIRINOX or gemcitabine + nab-paclitaxel; bypass vs stents (surgical bypass if life expectancy >6–7
   months); opioids, coeliac plexus block; cholestyramine 4 g 1–4×/day for pruritus; pancreatic enzymes ± PPI/H2 blocker; diabetes control;
   5-y survival <5%). NICE NG12 §1.2.4–1.2.5 (≥40 with jaundice → suspected-cancer referral; ≥60 with weight loss + diarrhoea, back pain, abdominal
   pain, nausea, vomiting, constipation or new-onset diabetes → consider urgent CT (or US)). Bhutan STG: pancreatitis only. NEML 2025: fluorouracil
   injection listed; gemcitabine, oxaliplatin, irinotecan, pancreatic enzymes, cholestyramine not found. NET/cystic neoplasm details not covered. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pancreatic-cancer",
title: "Pancreatic Cancer — Adults",
subtitle: "Painless jaundice or back-boring pain with weight loss over 40: CT the pancreas early; most are incurable at diagnosis, so relief of pain, jaundice and itch matters most",
age: "Adult", specs: ["gi", "onc", "surg"],
keywords: ["pancreatic cancer", "pancreatic adenocarcinoma", "carcinoma head of pancreas", "painless jaundice", "obstructive jaundice", "Courvoisier", "Whipple", "pancreaticoduodenectomy", "CA 19-9", "EUS FNA", "ERCP stent", "new-onset diabetes weight loss", "coeliac plexus block", "FOLFIRINOX", "gemcitabine", "pancreatic enzyme replacement", "periampullary"],
related: ["gallstones-adult", "chronic-pancreatitis-adult", "pancreatitis-adult", "weightloss-adult", "dm-adult", "palliative-care", "cancer-warning-adult", "gastric-outlet-obstruction", "hcc-adult", "chemo-symptoms"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pancreatic cancer is usually ductal adenocarcinoma, 80% in the head of the gland. Symptoms are vague, so 9 in 10 are advanced at diagnosis and 5-year survival is under 5% ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Age ≥40 with jaundice; ≥60 with weight loss plus abdominal/back pain, bowel change, nausea or new diabetes ${r(2)}.</p></div>
<div><h4>Test</h4><p>Pancreatic-protocol CT (or MRI/MRCP), then EUS-guided biopsy; amylase/lipase usually normal ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Resectable (10–20%): Whipple/distal pancreatectomy + chemotherapy. Others: stent/bypass, chemotherapy, palliative care ${r(1)}.</p></div>
<div><h4>Comfort</h4><p>Adequate opioids, coeliac block, itch control, enzymes, diabetes control ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG covers pancreatitis but not pancreatic cancer; fluorouracil injection is on the NEML 2025, while gemcitabine, oxaliplatin, irinotecan, pancreatic enzymes and cholestyramine were not found ${r(3)}. CT is at referral hospitals; EUS, ERCP stenting and Whipple surgery may require referral abroad ${LB.exp("LOCAL AVAILABILITY")}. Morphine and palliative-care services are available — start them early ${LB.loc()} ${P("palliative-care", "Palliative care")}.</p>`)}
` },

{ id: "overview", title: "Who gets it", html: `
<ul>
<li>Mean age 55; men 1.5–2× women ${r(1)}.</li>
<li>Risk factors: <b>smoking</b>, chronic pancreatitis, obesity, chemicals (benzidine, asbestos, benzene, chlorinated hydrocarbons); alcohol and caffeine themselves not ${r(1)} ${P("chronic-pancreatitis-adult", "Chronic pancreatitis")}.</li>
<li>~10% genetic: BRCA1/2, PALB2, ATM, CDKN2A, Lynch, Peutz-Jeghers, hereditary pancreatitis — genetic testing offered to all patients ${r(1)}.</li>
<li>Other pancreatic tumours (neuroendocrine, cystadenocarcinoma, IPMN) behave differently ${r(1)}.</li>
</ul>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Pancreatic adenocarcinoma", [F.s("Duct cell cancer, usually head of pancreas"), F.a, F.s("Head: blocks common bile duct → painless jaundice, itch, dark urine, pale stools"), F.a, F.s("Invades retroperitoneum/coeliac nerves → back pain; splenic vein → varices"), F.a, F.s("Islet/exocrine loss → diabetes, steatorrhoea"), F.a, F.e("Early spread to nodes, liver, lung")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["CA 19-9", "For monitoring and high-risk screening, not population screening; some tumours do not produce it " + r(1)],
["First imaging", "NICE: urgent CT, or ultrasound if CT not available " + r(2) + "; Merck: pancreatic-protocol CT or MRI/MRCP " + r(1)],
["Palliating obstruction", "Stents usually; surgical bypass if expected survival &gt;6–7 months " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Severe upper abdominal pain radiating to the back; weight loss ${r(1)}.</li>
<li>Obstructive jaundice with itch in 80–90% of head tumours ${r(1)}.</li>
<li>New diabetes (up to half), steatorrhoea, bloating ${r(1)} ${P("dm-adult", "Diabetes")}.</li>
<li>Body/tail tumours: later; splenomegaly, gastric varices, GI bleeding ${r(1)}.</li>
<li>Late: palpable gallbladder, liver mass, ascites, duodenal obstruction (vomiting) ${LB.exp("SIGNS STANDARD")} ${P("gastric-outlet-obstruction", "Gastric outlet obstruction")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 66-year-old smoker has 2 months of itch, dark urine and pale stools, 6 kg weight loss and new diabetes. Bilirubin and ALP high, amylase normal. → Suspected-cancer referral; pancreatic-protocol CT; ERCP stent if needed; tissue by EUS-FNA; MDT on resectability ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Common bile duct stone", "Pain, fluctuating jaundice, fever; stones on US " + P("gallstones-adult", "Gallstones") + " " + LB.exp("STANDARD")],
["Chronic pancreatitis", "Long alcohol history, calcification; can coexist/raise risk " + r(1) + " " + P("chronic-pancreatitis-adult", "Chronic pancreatitis")],
["Cholangiocarcinoma / ampullary cancer", "Biliary stricture, ampullary mass " + LB.exp("STANDARD")],
["Hepatitis / drug cholestasis", "Hepatocellular pattern, drug history " + P("hepatitis-adult", "Hepatitis")],
["Gastric cancer", "Dyspepsia, upper GI bleed " + P("gastric-cancer-adult", "Gastric cancer")],
["Pancreatic neuroendocrine tumour", "Hormone syndromes, slower course " + r(1)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Bloods: bilirubin, ALP (obstruction or liver spread), glucose/HbA1c; amylase/lipase usually normal ${r(1)}.</li>
<li>Imaging: pancreatic-protocol (triple-phase, ≤5 mm slices) CT or MRI/MRCP ${r(1)}; urgent CT (or ultrasound if CT unavailable) per NICE ${r(2)}.</li>
<li>Tissue: EUS-guided FNA (also assesses resectability); biopsy even if apparently metastatic ${r(1)}.</li>
<li>ERCP may be first in jaundice — stent to relieve obstruction ${r(1)}.</li>
<li>CA 19-9 baseline for monitoring; germline genetic testing ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Pancreatic cancer referral helper", html: `<div class="calc" data-calc="pancref"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Potentially curable ${r(1)}</h3>
<ul>
<li>Head: Whipple (pancreaticoduodenectomy); neck/body/tail: distal pancreatectomy.</li>
<li>Borderline resectable: neoadjuvant chemotherapy or chemoradiation first (survival benefit).</li>
<li>Regimens: FOLFIRINOX (fluorouracil, oxaliplatin, leucovorin, irinotecan) or gemcitabine + nab-paclitaxel — oncology only ${LB.exp("DOSES NOT GIVEN")}.</li>
</ul>
<h3>Unresectable (80–90%) ${r(1)}</h3>
<ul>
<li>Jaundice: endoscopic biliary stent; duodenal stent for obstruction; surgical double bypass if expected survival &gt;6–7 months.</li>
<li>Chemotherapy if fit; discuss goals of care and end-of-life care early.</li>
</ul>
<h3>Symptom control ${r(1)}</h3>
<ul>
<li>Pain: regular oral opioid at adequate dose (e.g. ${dr("morphine")}); long-acting forms for chronic pain; coeliac plexus block; SC/IV/spinal routes if intolerable. Fear of addiction must not limit relief.</li>
<li>Itch from jaundice (if stent fails): cholestyramine 4 g orally 1–4 times daily.</li>
<li>Steatorrhoea: pancreatic enzyme capsules with meals, ± acid suppression (PPI such as ${dr("omeprazole")} or H2 blocker twice daily).</li>
<li>Diabetes: monitor and control closely ${P("dm-adult", "Diabetes")}.</li>
<li>Nausea: ${dr("metoclopramide")} or ${dr("ondansetron")} ${LB.exp("ANTIEMETIC CHOICE STANDARD")} ${P("chemo-symptoms", "Chemotherapy symptoms")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("morphine"), "Cancer pain " + r(1), LB.exp("CHECK NEML ENTRY")],
["Cholestyramine", "Pruritus of obstructive jaundice — 4 g 1–4×/day " + r(1), "Not found"],
["Pancreatic enzymes (pancrelipase)", "Exocrine insufficiency, with meals " + r(1), "Not found"],
[dr("omeprazole"), "Improve enzyme action " + r(1), LB.exp("CHECK NEML ENTRY")],
["Gemcitabine / fluorouracil-based FOLFIRINOX", "Neoadjuvant, adjuvant, palliative chemotherapy " + r(1), "Fluorouracil inj. listed; gemcitabine not found " + r(3)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>High-risk families</b> (BRCA, PALB2, ATM, CDKN2A, Lynch with affected relative, Peutz-Jeghers, hereditary pancreatitis): annual MRI ± EUS from age 50 or 10 years before the youngest family case (35–40 in some syndromes); not for average risk ${r(1)}.</li>
<li><b>New diabetes over 60 with weight loss:</b> consider pancreatic cancer ${r(2)}.</li>
<li><b>Older/frail:</b> stents rather than surgery; focus on comfort ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Painless jaundice, CT shows mass + liver lesions", "Still obtain tissue (liver or EUS biopsy); stent; palliative chemo discussion " + r(1)],
["Severe back pain uncontrolled by oral morphine", "Titrate; coeliac plexus block; parenteral/spinal route " + r(1)],
["Unbearable itch despite stent", "Cholestyramine; check stent blockage " + r(1) + " " + LB.exp("STENT BLOCKAGE STANDARD")],
["Fever and rigors after biliary stent", "Cholangitis — antibiotics, re-stent " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Biliary and duodenal obstruction, cholangitis, malabsorption and weight loss, diabetes, GI bleeding from varices, VTE ${LB.exp("VTE NOT IN SOURCE")}, intractable pain; after Whipple — leaks, delayed gastric emptying ${LB.exp("SURGICAL STANDARD")} ${P("vte-adult", "VTE")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>After treatment: CA 19-9 (falls with response, rises with progression) and imaging ${r(1)}.</li><li>Regular symptom review, nutrition, glucose; early palliative-care involvement ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected pancreatic cancer", [F.s("≥40 + jaundice, or ≥60 + weight loss + GI symptom/new diabetes"), F.a, F.s("Urgent pancreatic-protocol CT (US if no CT); LFTs, glucose"), F.a, F.s("EUS-FNA tissue; ERCP stent if jaundiced"), F.a, F.d("Resectable?"), F.a, F.b([["Yes / borderline", F.s("(Neoadjuvant) surgery + chemotherapy")], ["No", F.s("Stents, chemo if fit, palliative care")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Normal amylase → 'not pancreas'", "Amylase/lipase usually normal in cancer", "Image " + r(1)],
["Screening with CA 19-9", "Not sensitive/specific", "Use for monitoring " + r(1)],
["Labelling new diabetes in a thin older person as type 2", "Missed cancer", "Ask about weight loss; CT " + r(2)],
["Under-dosing opioids", "Severe suffering", "Titrate to relief " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "NICE referral trigger with jaundice?", "Age 40 or over with jaundice → suspected-cancer pathway referral.")}
${qa("Intern/MO", "Why is prognosis poor?", "80–90% are unresectable at diagnosis; 5-year survival under 5%.")}
${qa("Registrar", "Best test for tissue diagnosis and resectability?", "Endoscopic ultrasound with FNA.")}
${qa("Specialist", "Two preferred perioperative regimens?", "FOLFIRINOX or gemcitabine + nab-paclitaxel.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pancreatic cancer. Full review May 2025, updated Sept 2025. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-gastrointestinal-tract/pancreatic-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Suspected cancer: recognition and referral (NG12), recommendations 1.2.4–1.2.5. <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck pancreatic cancer", "<span class='pass'>Read</span>", "2025"], ["NICE NG12", "<span class='pass'>Read</span>", "1.2.4–1.2.5"], ["NICE NG85 pancreatic cancer", "<span class='unv'>Not read</span>", "—"], ["Chemo doses", "<span class='unv'>Not given</span>", "Oncology only"]], "qc")}` }
]
});
})();
