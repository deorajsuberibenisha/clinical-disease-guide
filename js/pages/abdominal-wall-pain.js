/* Chronic abdominal wall pain (including ACNES) — NEW (batch N-272, 22 Dec 2026). Related: ibs-adult, functional-dyspepsia, chronic-pain, neuropathic-pain, ventral-hernia-adult, hernia-adult, chronic-postsurgical-pain, rectus-sheath-haematoma, chest-wall-pain, endometriosis-dysmenorrhoea. Sources: no search run for this topic this batch — content recalled from Carnett JB (1926), Scheltinga MR and Roumen RM. ACNES review (Hernia 2018), Boelens OB, et al. RCT of anterior neurectomy for ACNES (Ann Surg 2013), Koop H, et al. chronic abdominal wall pain (Dtsch Arztebl 2016), marked. Calculator: abdwallcalc. */
registerPage({
id: "abdominal-wall-pain",
title: "Chronic abdominal wall pain (including ACNES)",
subtitle: "Pain that comes from the abdominal wall rather than the internal organs. It is an under-recognised cause of chronic abdominal pain (an estimated 10–30% of people with chronic abdominal pain in some series) and often leads to repeated negative investigations. Causes: Anterior cutaneous nerve entrapment syndrome (ACNES): branches of the T7–T12 intercostal nerves become entrapped where they pierce the rectus sheath. The commonest cause; Others: post-surgical scar pain or nerve injury (ilioinguinal or iliohypogastric after hernia repair or Pfannenstiel incision), incisional or small hernias (Spigelian, epigastric), rectus sheath haematoma, slipping rib syndrome, endometriosis in a scar, myofascial trigger points, thoracic radiculopathy (diabetes, shingles), muscle strain; Features: localised, well-defined pain (fingertip-sized), often lateral border of the rectus; worse with posture, coughing or tensing the abdomen; not related to eating or bowel habit. Hyperalgesia or altered sensation over the area (pinch test). Carnett's sign: the tender spot stays as tender or becomes more tender when the patient tenses the abdominal muscles (head and shoulder raise or leg raise), suggesting a wall source; visceral pain usually lessens. Investigations: often none needed if typical. Ultrasound for hernias or haematoma; CT or MRI if atypical. Diagnosis is supported by relief after a trigger-point injection of local anaesthetic. Management: Explanation and reassurance (stops further unnecessary investigation); Trigger-point injection of local anaesthetic, with or without corticosteroid. Diagnostic, and can be curative in a proportion; repeat if needed; Topical lidocaine plasters, NSAIDs, neuropathic agents (amitriptyline, gabapentin) if neuropathic; Pulsed radiofrequency, or chemical neurolysis; Surgical anterior neurectomy for refractory ACNES (good results in RCTs); Repair hernias; treat other causes;",
age: "Adults (also adolescents)", specs: ["surg","gi","medicine"],
keywords: ["abdominal wall pain","anterior cutaneous nerve entrapment syndrome ACNES","Carnett sign","chronic abdominal pain negative investigations","trigger point injection abdominal wall","ilioinguinal nerve entrapment","post hernia repair chronic pain","slipping rib syndrome","Spigelian hernia","anterior neurectomy","pinch test hyperalgesia","myofascial abdominal pain"],
related: ["ibs-adult","functional-dyspepsia","chronic-pain","neuropathic-pain","ventral-hernia-adult","hernia-adult","chronic-postsurgical-pain","rectus-sheath-haematoma","chest-wall-pain","endometriosis-dysmenorrhoea"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic, localised, fingertip-sized abdominal pain unrelated to meals or bowels with a positive Carnett's sign (pain persists or worsens when tensing the abdomen) suggests an abdominal wall cause — usually ACNES; confirm with a local anaesthetic trigger-point injection, avoid endless investigation, and escalate to radiofrequency or neurectomy if refractory.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Fingertip spot.</p></div>
<div><h4>Sign</h4><p>Carnett +.</p></div>
<div><h4>Commonest</h4><p>ACNES.</p></div>
<div><h4>Test/treat</h4><p>LA injection.</p></div>
<div><h4>Refractory</h4><p>Neurectomy.</p></div>
<div><h4>Avoid</h4><p>Over-investigation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients in Bhutan with chronic abdominal pain often have repeated ultrasound and endoscopy — a 1-minute Carnett's test at the first visit can identify wall pain and allow a simple local anaesthetic injection at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, easy to miss ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neurovascular bundle entrapment in rectus fibrous ring; scar neuroma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid in injections; prevalence estimates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Localised pain, positional, hyperalgesia; Carnett positive.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Visceral pain (IBS, gallstones, ulcer), hernia, endometriosis, radiculopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ultrasound if mass/hernia; CT if atypical.</li></ul>
` },

{ id: "staging", title: "Abdominal wall pain tool", html: `
<p>Tick features: the tool estimates likelihood of wall pain.</p>
<div class="calc" data-calc="abdwallcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure, inject, escalate.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Local anaesthetic injection (lidocaine/bupivacaine) ± steroid; ${dr("ibuprofen")}; ${dr("amitriptyline")}, ${dr("gabapentin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/adolescents: ACNES occurs; neurectomy effective.</li><li>Pregnancy: rectus diastasis, round ligament pain.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young woman, 2 years right-sided pain, normal scans", "Carnett test, trigger-point injection"],["Pain at hernia mesh site", "Ilioinguinal neuralgia — injection, pain clinic"],["Wall pain + new red flags", "Investigate as usual"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, unnecessary surgery (e.g. appendicectomy).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>After injection; refer to surgery/pain clinic if recurrent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic localised abdominal pain", [F.s("Carnett's test"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Trigger-point LA injection")], ["No", F.e("Visceral work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining wall", "Endless tests", "Carnett at first visit"],["Laparoscopy for wall pain", "Ineffective", "Inject first"],["Ignoring red flags", "Missed pathology", "Still screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Carnett sign?", "Tenderness persists/increases on tensing abdomen.")}
${qa("Intern/MO", "Commonest cause?", "ACNES.")}
${qa("Specialist", "Refractory ACNES?", "Anterior neurectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Carnett JB. Intercostal neuralgia as a cause of abdominal pain (1926) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=carnett+intercostal+neuralgia" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Scheltinga MR, Roumen RM. ACNES review (Hernia 2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29380087/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Boelens OB, et al. Neurectomy for ACNES RCT (Ann Surg 2013) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/23549426/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, Carnett, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "abdwallcalc"]], "qc")}
` }
]
});
