/* Abdominal trauma — NEW (batch N-148, 22 Dec 2026, session fac334e4). Sources (search summaries, not full text): Merck Professional "Overview of abdominal trauma" (blunt vs penetrating; lacerations bleed at once; abscess after missed hollow-viscus injury; adhesive obstruction after laparotomy; abdominal compartment syndrome); Medscape/StatPearls NBK431087 blunt abdominal trauma (FAST or DPL in unstable; CT in stable; CT shows bleeding source); Deaconess trauma guideline (unstable = 2 of BP < 90 etc.; laparotomy for peritonitis, haemorrhagic shock with abdominal source, positive FAST when unstable; CT if stable); Aberdeen MTC guideline (sustained SBP < 70 with abdominal trauma → theatre; haemorrhage control within 1 hour; do not remove pelvic binder for laparotomy; ureteric injuries commonly missed); patient.info (liver and spleen commonest; serial examination; CT in stable). Bhutan STG 2024 §1.5.3 abdominal injury (stabilise impaled object, tetanus toxoid, suspect pelvic fracture and apply binder; pregnancy — left tilt, abruption, preterm labour) read from stg-full.txt. Marked: transfer thresholds, splenectomy vaccines (expert). */
registerPage({
id: "abdominal-trauma",
title: "Abdominal Trauma — Blunt and Penetrating",
subtitle: "Road crashes, falls from heights, animal attacks and assaults injure the liver, spleen, bowel and kidneys. The unstable patient with blood in the abdomen needs a surgeon and theatre, not a scanner; the stable patient needs CT or careful repeated examination.",
age: "Adults and children", specs: ["surg","emerg"],
keywords: ["abdominal trauma","blunt abdominal trauma","penetrating abdominal injury","splenic injury","liver injury","ruptured spleen","FAST scan","haemoperitoneum","seat belt sign","laparotomy","stab wound abdomen"],
related: ["trauma-adult","trauma-child","thoracic-trauma","acute-abdomen-adult","shock-adult","transfusion-adult","genitourinary-trauma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Treat the abdomen as part of the whole injured patient (xABCDE). <b>Unstable + blood in the abdomen (positive FAST) or peritonitis → laparotomy</b>; stable → CT, or repeated examination and ultrasound where CT is not available.${r(1,2)} Liver and spleen are injured most often.${r(3)}</p>
<div class="glance">
<div><h4>Unstable + FAST +</h4><p>Theatre now.</p></div>
<div><h4>Peritonitis</h4><p>Laparotomy.</p></div>
<div><h4>Stable</h4><p>CT or serial exams.</p></div>
<div><h4>Impaled object</h4><p>Leave in, stabilise.</p></div>
<div><h4>Pelvis</h4><p>Binder on; don't remove.</p></div>
<div><h4>Tetanus</h4><p>Every wound.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG §1.5.3: stabilise any impaled object in place, give tetanus toxoid, suspect a pelvic fracture in every abdominal injury and apply a pelvic binder; in pregnancy resuscitate with left uterine displacement and watch for abruption and preterm labour.${r(4)} CT and trauma surgery are at JDWNRH and the regional referral hospitals; district hospitals resuscitate, give tranexamic acid and transfer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Blunt vs penetrating", html: `
${tbl(["", "Blunt", "Penetrating"], [["Causes", "Road crashes, falls, kicks, yak/cattle, bear attacks", "Knife, khuri, arrow, gunshot, horn"],["Organs", "Spleen, liver, kidney; bowel/mesentery with seat belt", "Liver, small bowel, colon"],["Hidden injury", "Hollow viscus, pancreas, diaphragm", "Track may cross chest/abdomen"]])}
<p>Blunt injury may cause only a haematoma in a solid organ or bowel wall, which can rupture later.${r(1)}</p>
` },

{ id: "patho", title: "Why patients die", html: `
<ul><li>Early: bleeding from solid organs and vessels.${r(1)}</li><li>Late: missed bowel perforation → peritonitis, abscess, sepsis.${r(1)}</li><li>Abdominal compartment syndrome after massive resuscitation.${r(1)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Unstable definition", "Deaconess: 2 of SBP < 90, HR > 120, poor response; Aberdeen: SBP < 70 sustained → theatre", "Persistent SBP < 90 after 1–2 L or blood = unstable"],["Diagnostic test when unstable", "FAST (most); DPL where no ultrasound", "FAST; DPL only if trained and no ultrasound"],["Stable FAST positive", "CT preferred", "CT if available; otherwise surgeon at bedside and serial exams"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abdominal pain, distension, guarding, rigidity; shoulder-tip pain (spleen/diaphragm).</li><li>Seat-belt or handlebar bruise → bowel, mesentery, pancreas ${LB.exp()}.</li><li>Lower rib fractures → liver/spleen; flank bruising → kidney (see genitourinary-trauma).</li><li>A soft abdomen early does not exclude injury — examine again.${r(3)}</li></ul>
` },

{ id: "ddx", title: "Look also for", html: `
${tbl(["Finding", "Think of"], [["Shock with soft abdomen", "Chest, pelvis, long bones, external bleeding"],["Blood at urethral meatus", "Urethral injury — no catheter"],["Bowel sounds in chest X-ray", "Diaphragm rupture"],["Late fever and pain", "Missed perforation, abscess"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["FAST", "Free fluid in unstable patient; repeat if condition changes"],["CT with contrast", "Stable patients; organ grade, source of bleeding"],["Hb, group and cross-match, lactate", "All"],["Urine dipstick", "Haematuria → kidney/bladder"],["Erect chest X-ray", "Free air, diaphragm"],["Pregnancy test", "Women of child-bearing age"]])}
` },

{ id: "staging", title: "Abdominal trauma decision tool", html: `
<p>Enter the vital signs and tick the findings: the tool says theatre, CT or observation and lists what to give now.</p>
<div class="calc" data-calc="abdtrauma"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>xABCDE; control external bleeding; two large cannulas; warm the patient.</li><li>Tranexamic acid 1 g within 3 hours of injury in bleeding patients (see trauma-adult) ${dr("tranexamic_acid")}.</li><li>Permissive hypotension until haemorrhage control (not in head injury) ${LB.exp()}; blood early.</li><li><b>Laparotomy</b>: unstable with positive FAST, peritonitis, evisceration, impaled object, gunshot to abdomen.${r(2,5)}</li><li>Stable solid-organ injury: non-operative care in a hospital with surgeon, theatre and blood on site; serial Hb and examination.${r(2)}</li><li>Leave a pelvic binder on for laparotomy.${r(5)}</li><li>Tetanus prophylaxis; antibiotics for penetrating or bowel injury (cefuroxime/ceftriaxone + metronidazole) ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("tranexamic_acid"), "1 g IV over 10 min then 1 g over 8 h (within 3 h)"],[dr("ceftriaxone") + " + " + dr("metronidazole"), "Penetrating/bowel injury"],[dr("morphine"), "Titrated analgesia — does not mask signs"],[dr("td_vaccine"), "Tetanus"]])}
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: spleen usually managed without surgery in a paediatric/surgical centre; bicycle handlebar injury → pancreas/duodenum (see trauma-child).</li><li>Pregnancy: left tilt, abruption, preterm labour, anti-D if Rh-negative.${r(4)}</li><li>Elderly/anticoagulated: bleed more, look well longer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["District hospital, BP 80/50 after 2 L, FAST positive, 4 h to referral", "Blood, TXA, call surgeon; damage-control laparotomy locally if a surgeon is present — do not send an exsanguinating patient on a long road"],["Stable patient, splenic injury on CT, no surgeon on site", "Transfer to a surgical centre for observation"],["Arrow in the abdomen", "Leave in place, stabilise, theatre"],["Fall from a tree, abdomen soft, Hb dropping next day", "Repeat FAST/CT — delayed splenic rupture"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed bowel injury, intra-abdominal abscess, adhesive obstruction (about 6% readmit after trauma laparotomy), abdominal compartment syndrome, post-splenectomy infection.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>After splenectomy: pneumococcal, Hib and meningococcal vaccines and lifelong advice (see splenectomy-asplenia) ${LB.exp()}. Activity restriction after non-operative splenic/liver injury ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abdominal trauma", [F.s("xABCDE, TXA, blood"), F.a, F.d("Stable?"), F.a, F.b([["No", F.e("FAST + → laparotomy"), F.e("FAST − → look elsewhere")], ["Yes", F.e("CT / serial exams"), F.e("Peritonitis → laparotomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["CT for an unstable patient", "Death in the scanner", "FAST and theatre"],["Single normal examination", "Delayed rupture, missed bowel", "Repeat exams"],["Removing an impaled object", "Uncontrolled bleeding", "Stabilise, remove in theatre"],["Catheter with blood at meatus", "Converts partial to complete urethral tear", "Urology first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most commonly injured organs in blunt trauma?", "Spleen and liver.")}
${qa("Intern/MO", "Unstable, FAST positive — next step?", "Laparotomy (haemorrhage control), not CT.")}
${qa("Specialist", "Why repeat the FAST?", "A first negative FAST does not exclude bleeding; repeat when the patient changes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of abdominal trauma — via search summary.</li>
<li id="ref-2">Deaconess Regional Trauma Center, Blunt abdominal trauma guideline; StatPearls NBK431087 — via search summaries.</li>
<li id="ref-3">patient.info Professional, Abdominal trauma — via search summary.</li>
<li id="ref-4">Royal Government of Bhutan, Standard Treatment Guidelines 2024, §1.5.3 Abdominal injury.</li>
<li id="ref-5">NHS Grampian/Aberdeen Major Trauma Centre, Abdominal trauma guideline — via search summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["International sources", "<span class='warn'>Search summaries</span>", "Merck, trauma guidelines"],["Bhutan STG", "<span class='pass'>Read</span>", "§1.5.3"],["Antibiotic choice, thresholds", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "abdtrauma"]], "qc")}
` }
]
});
