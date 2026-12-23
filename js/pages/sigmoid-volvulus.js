/* Sigmoid volvulus — NEW (batch N-221, 22 Dec 2026). Related: bowel-obstruction-adult, acute-abdomen-adult, abdominal-xray-interpretation, constipation-adult, colorectal-cancer-adult, mesenteric-ischaemia, parkinsons-adult, older-people-health, perioperative-care, hirschsprung-child. Sources (search summaries): WSES consensus on sigmoid volvulus (World J Emerg Surg May 2023; doi 10.1186/s13017-023-00502-x via DOAJ); PMC10186802; PMC5768858 (elective surgery after detorsion); PMC11476169 (early recurrence); PMC9151547; PMC5430014; Int J Colorectal Dis s00384-025-04920-y; JCM 15:01190: endoscopic detorsion first-line without peritonitis/necrosis (WSES, ASCRS, ASGE); elective sigmoid colectomy early, even during index admission, including elderly/high-risk; recurrence 45–71% after endoscopic decompression (ranges 3–86%, 30–90% quoted), mortality up to 35%. Epidemiology, imaging signs, Hartmann's, PEC, caecal volvulus recalled, marked. Calculator: volvcalc. */
registerPage({
id: "sigmoid-volvulus",
title: "Sigmoid volvulus",
subtitle: "Sigmoid volvulus is torsion of a redundant sigmoid colon around its mesentery, causing closed-loop large bowel obstruction. It is common in the \"volvulus belt\" (Africa, the Middle East, South America, Eastern Europe, the Indian subcontinent) and at high altitude, and in older people, those with chronic constipation, neurological or psychiatric illness, institutionalised patients, and in Chagas disease. It presents with abdominal distension (often massive and asymmetric), colicky pain, absolute constipation and later vomiting. Peritonism, fever, tachycardia, hypotension, raised lactate or blood on endoscopy suggest ischaemia, gangrene or perforation. Diagnosis: abdominal X-ray (dilated inverted-U \"coffee bean\" loop arising from the pelvis, absent rectal gas); CT is the most accurate (whirl sign, bird's beak, and it shows ischaemia or perforation). Management (WSES 2023): Resuscitate (IV fluids, electrolytes, NG tube if vomiting, analgesia); No peritonitis or ischaemia: endoscopic detorsion (flexible sigmoidoscopy or colonoscopy, assessing mucosal viability) with a flatus tube left in; Peritonitis, perforation, gangrene or failed endoscopic detorsion: emergency laparotomy with sigmoid resection (Hartmann's procedure if unstable or contaminated; primary anastomosis in selected stable patients); Recurrence after detorsion alone is high (about 45–70%+), so elective sigmoid colectomy is recommended after successful detorsion, ideally during the same admission, including in older or high-risk patients when feasible. For those unfit for surgery: repeated decompression, or endoscopic options such as PEC (percutaneous endoscopic colostomy). Caecal volvulus is different: surgery (right hemicolectomy), not endoscopy. Mortality is up to 10–35% with gangrene.",
age: "Adults (mostly older)", specs: ["surg","gi","emerg"],
keywords: ["sigmoid volvulus","volvulus","coffee bean sign","large bowel obstruction","endoscopic detorsion","flatus tube","Hartmann's procedure","sigmoid colectomy","whirl sign","caecal volvulus","high altitude volvulus","closed loop obstruction"],
related: ["bowel-obstruction-adult","acute-abdomen-adult","abdominal-xray-interpretation","constipation-adult","colorectal-cancer-adult","mesenteric-ischaemia","parkinsons-adult","older-people-health","perioperative-care","hirschsprung-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Endoscopic detorsion first if no peritonitis or ischaemia; emergency resection if gangrene/perforation; recurrence after detorsion is high, so WSES 2023 advises elective sigmoid colectomy during the same admission.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older, constipated.</p></div>
<div><h4>X-ray</h4><p>Coffee bean.</p></div>
<div><h4>CT</h4><p>Whirl, ischaemia.</p></div>
<div><h4>Stable</h4><p>Endoscopic detorsion.</p></div>
<div><h4>Gangrene</h4><p>Laparotomy.</p></div>
<div><h4>Then</h4><p>Elective colectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sigmoid volvulus is a common cause of large bowel obstruction in highland Bhutan and the Himalayan region (high-fibre diet, altitude); where endoscopy is unavailable, rigid sigmoidoscopy with a flatus tube or referral to a surgical centre is needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A leading cause of large bowel obstruction in the volvulus belt ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Long redundant sigmoid on a narrow mesentery twists → closed loop, venous then arterial compromise.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Recurrence rates and timing of elective surgery.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Massive distension, pain, absolute constipation, tympany; peritonism if gangrene.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudo-obstruction (Ogilvie), colorectal cancer, caecal volvulus, toxic megacolon.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>AXR, CT abdomen.</li><li>FBC, U&E, lactate, group and save.</li></ul>
` },

{ id: "staging", title: "Volvulus tool", html: `
<p>Tick findings: the tool suggests the pathway.</p>
<div class="calc" data-calc="volvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate.</li><li>Endoscopic detorsion + flatus tube.${r(1)}</li><li>Emergency surgery if ischaemia.</li><li>Elective colectomy same admission.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("ceftriaxone")}; ${dr("metronidazole")}; ${dr("enoxaparin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail/unfit: repeated decompression, PEC.</li><li>Pregnancy: rare, high fetal risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dusky mucosa at endoscopy", "Abandon, laparotomy"],["Third episode, age 85, frail", "Discuss colectomy vs PEC"],["Caecal volvulus on CT", "Surgery, not endoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gangrene, perforation, recurrence, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surgical review; bowel habit care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected sigmoid volvulus", [F.s("Resuscitate, CT"), F.a, F.d("Peritonitis/ischaemia?"), F.b([["Yes", F.e("Emergency resection")], ["No", F.e("Endoscopic detorsion → elective colectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharge after detorsion only", "Recurrence, death", "Plan colectomy"],["Endoscopy with peritonitis", "Perforation", "Surgery"],["Missing caecal volvulus", "Wrong treatment", "CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic X-ray sign?", "Coffee bean.")}
${qa("Intern/MO", "First-line in stable patient?", "Endoscopic detorsion.")}
${qa("Specialist", "Why elective colectomy?", "High recurrence after detorsion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WSES consensus on sigmoid volvulus (WJES 2023) (via search summary). <a href="https://doaj.org/article/525f9ab01311458e98eda5b8806ff2a3" target="_blank" rel="noopener">DOAJ</a></li>
<li id="ref-2">Elective surgery after endoscopic detorsion (PMC5768858) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5768858/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Early recurrence after detorsion (PMC11476169) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11476169/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Detorsion first, elective colectomy, recurrence", "<span class='warn'>Search summary</span>", "WSES/studies"],["Imaging signs, Hartmann's, PEC", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "volvcalc"]], "qc")}
` }
]
});
