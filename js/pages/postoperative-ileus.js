/* Postoperative ileus — NEW (batch N-215, 22 Dec 2026). Related: bowel-obstruction-adult, acute-postoperative-pain, perioperative-care, potassium-adult, enteral-tube-feeding, nutrition-adult, refeeding-syndrome, abdominal-compartment-syndrome, colorectal-cancer-adult, nausea-vomiting-adult. Sources (search summaries): POI reviews (Cureus prevention and management PMC8963477; Clin Colon Rectal Surg 2019 PMC6494613; Langenbecks/Int J Colorectal Dis 2021 PMC8346406 and s00384-021-03939-1; Thieme s-0038-1677003; 2024 intestinal obstruction and POI review PMC11537669; PMC5686231; PubMed 33977334): no consensus definition — systematic review/survey 1–7 days (median 4) until exhaust/defecation and oral tolerance; prolonged POI beyond day 4; non-standard definitions; ERAS causal effect not established; multimodal opioid-sparing analgesia reduces POI; opioids reduce motility and acetylcholine release, delay gastric emptying; minimally invasive surgery, early enteral nutrition, chewing gum, laxatives, alvimopan shorten/prevent ileus; alvimopan meta-analysis of 9 RCTs shorter time to bowel movement; many therapies failed in meta-analyses. Mechanisms, differential, NG use, electrolytes, PN recalled, marked. Calculator: poilcalc. */
registerPage({
id: "postoperative-ileus",
title: "Postoperative ileus",
subtitle: "Postoperative ileus (POI) is a transient impairment of coordinated gut motility after surgery, especially abdominal surgery. It is the commonest cause of delayed discharge after bowel surgery. Normal recovery: small bowel within hours, stomach in 24–48 hours, colon in 3–5 days. Definitions vary (consensus: about 4 days to flatus or stool and oral tolerance); prolonged POI is failure to tolerate diet or pass flatus or stool by postoperative day 4 or later. Mechanisms are neurogenic (sympathetic) inhibition, intestinal inflammation from handling, opioids (μ-receptor-mediated reduced motility) and fluid overload. Risk factors: open surgery, long operation, bowel handling, opioids, blood loss, electrolyte disturbance and intra-abdominal sepsis. Features: abdominal distension, nausea and vomiting, absent flatus, and a quiet abdomen. Exclude mechanical obstruction, anastomotic leak or abscess (fever, tachycardia, rising CRP; do CT), electrolyte disturbance (K, Mg, Ca, phosphate) and drugs. Prevention (ERAS): minimally invasive surgery, opioid-sparing multimodal analgesia (thoracic epidural for open surgery, paracetamol, NSAIDs, lidocaine infusion), goal-directed and restrictive fluids, early oral feeding, early mobilisation, chewing gum, avoiding routine nasogastric tubes, and alvimopan where available (licensed for bowel resection). Treatment: supportive. Nil by mouth or sips only if vomiting, NG decompression if vomiting persists or distension is marked, IV fluids, correction of electrolytes, minimal opioids, mobilisation, and review of drugs. Parenteral nutrition if prolonged (> 7 days of inadequate intake).",
age: "Adults", specs: ["surg","medicine"],
keywords: ["postoperative ileus","paralytic ileus","prolonged ileus","ERAS","enhanced recovery","opioid induced ileus","chewing gum ileus","alvimopan","nasogastric decompression","early feeding after surgery","abdominal distension post-op","delayed bowel function"],
related: ["bowel-obstruction-adult","acute-postoperative-pain","perioperative-care","potassium-adult","enteral-tube-feeding","nutrition-adult","refeeding-syndrome","abdominal-compartment-syndrome","colorectal-cancer-adult","nausea-vomiting-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">POI usually resolves by ~day 4; prolonged if beyond day 4; opioid-sparing analgesia, minimally invasive surgery, early feeding, chewing gum and alvimopan help;${r(1,2)} exclude leak/obstruction if prolonged.</p>
<div class="glance">
<div><h4>Normal</h4><p>Colon 3–5 days.</p></div>
<div><h4>Prolonged</h4><p>&gt; day 4.</p></div>
<div><h4>Cause</h4><p>Opioids, handling.</p></div>
<div><h4>Exclude</h4><p>Leak, obstruction.</p></div>
<div><h4>Fix</h4><p>K, Mg.</p></div>
<div><h4>Prevent</h4><p>ERAS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Encourage early sips, chewing gum (sugar-free) and walking after laparotomy; check potassium and magnesium before blaming "ileus" ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>POI prolongs stay and costs ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neural reflexes, macrophage-driven muscularis inflammation, opioid μ-receptors.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition; ERAS causal effect.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Distension, vomiting, no flatus, absent bowel sounds, mild pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Small bowel obstruction (adhesions, hernia), anastomotic leak, abscess, pseudo-obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&E, Mg, Ca, phosphate, CRP, FBC.</li><li>CT with contrast if prolonged or septic.</li></ul>
` },

{ id: "staging", title: "POI tool", html: `
<p>Enter details: the tool flags prolonged ileus and red flags.</p>
<div class="calc" data-calc="poilcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ERAS prevention.${r(1)}</li><li>Supportive: NG if vomiting, IV fluids, electrolytes.</li><li>Minimise opioids; laxatives/prokinetics selected.${r(2)}</li><li>PN if prolonged poor intake.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("lidocaine_iv")}; ${dr("ondansetron")}; ${dr("metoclopramide")}; ${dr("kcl")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal surgery/orthopaedic: ileus also occurs.</li><li>Older patients: Ogilvie syndrome.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 6, fever, tachycardia, distended", "CT for leak/abscess"],["Day 3, vomiting, K 2.9", "NG, replace K/Mg"],["High opioid use", "Switch to multimodal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, malnutrition, VTE, prolonged stay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return of flatus/stool, diet tolerance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-op distension/vomiting", [F.s("Exam, electrolytes"), F.a, F.d("Sepsis signs or &gt; day 4?"), F.b([["Yes", F.e("CT — leak/obstruction")], ["No", F.e("Supportive, correct K/Mg")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine NG tubes", "Delays recovery", "Only if vomiting"],["Ignoring hypokalaemia", "Prolongs ileus", "Replace"],["Labelling leak as ileus", "Delayed sepsis care", "CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Last segment to recover?", "Colon.")}
${qa("Intern/MO", "Electrolytes to check?", "K, Mg, Ca, phosphate.")}
${qa("Specialist", "Peripheral μ-antagonist?", "Alvimopan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Postoperative ileus prevention and management (Cureus, PMC8963477) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8963477" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">State-of-the-art: postoperative ileus (2021, PMC8346406) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8346406" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, ERAS, opioid-sparing, interventions, alvimopan", "<span class='warn'>Search summary</span>", "Reviews"],["Mechanisms, differential, NG, PN", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "poilcalc"]], "qc")}
` }
]
});
