/* Intestinal (bowel) obstruction — adults. NEW disease (batch N-36, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Intestinal obstruction (2026: causes by site, strangulation in ~25% of SBO and gangrene
   within 6 h, caecal perforation risk ≥ 13 cm, supine + upright X-ray, CT, NG suction, IV saline/Ringer's, catheter, antibiotics if
   ischaemia, early laparotomy for complete SBO, sigmoid volvulus decompression, ~85% of partial SBO resolve non-operatively);
   Bologna guideline for adhesive SBO (Di Saverio et al., World J Emerg Surg 2013 — full text: NOM up to 72 h without strangulation or
   peritonitis, Gastrografin 50–150 mL oral/NG, contrast in colon within 24 h predicts resolution, surgery after 72 h without resolution);
   2017 update (ten Broek 2018 — full text: CT preferred, physical examination 48% sensitive for strangulation, ultrasound where CT is
   unavailable, recurrence 12% at 1 year after non-operative care). Bhutan STG 2024 §12.4.3 covers neonatal obstruction only
   (ABC, nil by mouth, NG tube, refer). NEML 2025: ceftriaxone, metronidazole, Ringer's lactate, iohexol (no Gastrografin). */
registerPage({
id: "bowel-obstruction-adult",
title: "Bowel Obstruction — Adults",
subtitle: "Colicky pain, vomiting, distension and no flatus = obstruction. Drip and suck (IV fluids, nasogastric tube, catheter), find the cause (hernias first), and look hard for strangulation — constant pain, tenderness, fever, tachycardia or rising lactate means theatre now, not tomorrow",
age: "Adults", specs: ["surg", "gi", "emerg"],
keywords: ["bowel obstruction", "intestinal obstruction", "small bowel obstruction", "SBO", "adhesive small bowel obstruction", "large bowel obstruction", "sigmoid volvulus", "caecal volvulus", "strangulated hernia", "obstructed hernia", "drip and suck", "Gastrografin", "water-soluble contrast", "air-fluid levels", "closed loop obstruction", "gallstone ileus", "pseudo-obstruction", "ileus"],
related: ["acute-abdomen-adult", "hernia-adult", "colorectal-cancer-adult", "diverticular-disease", "crohns-adult", "mesenteric-ischaemia", "intuss-child", "perioperative-care", "aki-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Mechanical obstruction blocks the passage of bowel contents. The commonest causes are <b>adhesions, hernias and tumours</b> (Merck).${r(1)} Small-bowel obstruction (SBO) presents early with pain and vomiting; large-bowel obstruction is slower with distension and constipation.</p>
<div class="glance">
<div><h4>Features</h4><p>Colicky central pain, vomiting (bilious or faeculent), distension, no stool or flatus, tinkling bowel sounds.</p></div>
<div><h4>Strangulation</h4><p>About 25% of SBO; gangrene within 6 h. <b>Constant pain, tenderness, fever, tachycardia, shock, acidosis</b> (Merck).</p></div>
<div><h4>First steps</h4><p>Nil by mouth, IV saline or Ringer's, NG tube on free drainage, urinary catheter, electrolytes, surgeon now.</p></div>
<div><h4>Imaging</h4><p>Supine + erect abdominal X-ray; CT is preferred if available (Bologna).</p></div>
<div><h4>Adhesions, no strangulation</h4><p>Non-operative care up to 72 h; water-soluble contrast — in colon by 24 h predicts resolution (Bologna).</p></div>
<div><h4>Operate</h4><p>Strangulation, peritonitis, hernia, complete obstruction without previous surgery, failure at 72 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 (§12.4.3) covers obstruction in the newborn only: maintain ABC, nil by mouth, nasogastric tube, refer. For adults the same first steps apply, and laparotomy is done at district hospitals with a surgeon and at the referral hospitals. CT is available at JDWNRH and the regional referral hospitals; elsewhere use erect and supine X-ray and ultrasound. NEML 2025 has Ringer's lactate, normal saline, ceftriaxone and metronidazole; Gastrografin is not listed (NEML has iohexol — radiology decides on oral contrast). In Bhutan, always examine the groins (obstructed hernia) and think of <b>sigmoid volvulus</b> in older men and of <b>Ascaris</b> in children. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Site", "Common causes (Merck)"], [
["Small bowel (adults)", "Adhesions (previous surgery), hernias, tumours; less often Crohn's, Meckel's, Ascaris, gallstone ileus, foreign body, intussusception by tumour"],
["Duodenum", "Cancer of duodenum or pancreatic head, peptic ulcer stricture"],
["Colon", "Cancer (usually left), diverticulitis (sigmoid), sigmoid or caecal volvulus, faecal impaction, Crohn's"]])}
<p>About 85% of <b>partial</b> SBO settles without surgery; most <b>complete</b> SBO needs surgery (Merck).${r(1)} SBO in someone with no previous surgery and no hernia suggests a tumour or other lesion.</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Blockage", [F.s("Fluid, food, secretions and gas collect above the block"), F.a, F.e("Distension → bowel wall oedema, secretion, vomiting → dehydration, low K⁺ and Na⁺"), F.a, F.e("Venous then arterial compromise (hernia, volvulus, closed loop) = strangulation"), F.a, F.e("Infarction and gangrene in as little as 6 h"), F.a, F.e("Perforation → peritonitis, sepsis; caecum ≥ 13 cm at high risk")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Bologna ASBO (2013, 2017)", "This guide"], [
["Imaging", "Supine and upright X-ray usually adequate; CT increasingly used", "CT with water-soluble contrast preferred; ultrasound where CT unavailable", "X-ray everywhere; CT when available or doubt"],
["Complete SBO", "Early laparotomy (can delay 2–3 h to resuscitate)", "Non-operative trial for adhesive SBO without strangulation or peritonitis", "Adhesive + no danger signs: trial; virgin abdomen or hernia: operate"],
["Duration of trial", "Operate if not resolving or ischaemia develops", "Up to 72 h, then surgery", "72 h maximum, sooner if worsening"],
["Water-soluble contrast", "—", "50–150 mL orally/NG; colon by 24 h predicts resolution; reduces need for surgery", "Use where available and safe"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Type", "Features"], [
["Small bowel", "Early colicky periumbilical pain, early vomiting, absolute constipation if complete (diarrhoea possible if partial), high-pitched rushes"],
["Large bowel", "Gradual distension and constipation, late vomiting, lower abdominal cramps; empty rectum; mass sometimes"],
["Volvulus", "Abrupt onset, continuous pain with colicky waves, huge distension"],
["Strangulation", "Severe steady pain, tenderness, silent abdomen, fever, tachycardia, shock, oliguria"]])}
<p>Examination for strangulation is only about 48% sensitive (Bologna 2017) — watch trends and lactate.${r(3)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Paralytic ileus", "After surgery, low K⁺, opioids, sepsis; no colic; quiet abdomen; gas throughout including rectum"],
["Colonic pseudo-obstruction", "Elderly, bedbound, very dilated colon without a block"],
["Mesenteric ischaemia", "Pain out of proportion to signs, AF"],
["Gastroenteritis", "Diarrhoea, no distension"],
["Acute pancreatitis", "Epigastric pain to back, lipase"],
["Perforated ulcer", "Sudden pain, rigid abdomen, free gas"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Erect and supine abdominal X-ray", "Dilated loops (small bowel > 3 cm central with valvulae; colon peripheral with haustra), air-fluid levels; coffee-bean (volvulus)"],
["Erect chest X-ray", "Free gas under diaphragm"],
["CT abdomen (water-soluble contrast)", "Level and cause; ~90% accuracy for strangulation and need for surgery (Bologna)"],
["Ultrasound", "Useful where CT is unavailable or in pregnancy"],
["FBC, urea, creatinine, electrolytes, glucose", "Dehydration, low K⁺/Na⁺, AKI"],
["Lactate, blood gas", "Raised lactate, acidosis, high WBC suggest strangulation (may be absent early)"],
["Group and save", "Possible surgery"]])}
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Tick the findings to see whether this needs surgery now or a non-operative trial.</p>
<div class="calc" data-calc="sboplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Everyone ("drip and suck")</h4>
<ol>
<li>Admit under a surgeon; nil by mouth.</li>
<li><b>IV 0.9% saline or Ringer's lactate</b> to restore volume; replace potassium by results.${r(1)}</li>
<li><b>Nasogastric tube</b> on free drainage with regular aspiration.</li>
<li><b>Urinary catheter</b> and hourly urine output; fluid balance chart.</li>
<li>Analgesia (IV opioid is fine and does not mask signs); antiemetic.</li>
<li><b>Antibiotics if ischaemia or strangulation is suspected</b> (Merck) — e.g. ceftriaxone + metronidazole.</li>
</ol>
<h4>Decide</h4>
<ul>
<li><b>Surgery now</b>: strangulation or peritonitis, obstructed/strangulated hernia, closed-loop obstruction, complete SBO with no previous surgery, caecal volvulus.${r(1)}</li>
<li><b>Non-operative trial</b> (adhesive SBO, no danger signs): up to 72 h with water-soluble contrast (50–150 mL orally or via NG); contrast in colon on X-ray within 24 h predicts resolution; no resolution at 72 h → surgery (Bologna).${r(2)}</li>
<li><b>Sigmoid volvulus</b>: decompress with sigmoidoscope or rectal tube if no gangrene; elective resection later — without it, recurrence is almost certain (Merck).</li>
<li><b>Obstructing colon cancer</b>: resection ± stoma or defunctioning colostomy; stent mainly for palliation.</li>
<li><b>Faecal impaction</b>: digital removal and enemas.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("ringer_lactate", "Ringer's lactate"), "Bolus then by output", "Volume replacement"],
[dr("ceftriaxone"), "1–2 g IV daily", "With metronidazole if ischaemia suspected"],
[dr("metronidazole"), "500 mg IV 8-hourly", "Anaerobic cover"],
[dr("morphine"), "IV titrated", "Analgesia"],
[dr("ondansetron"), "4 mg IV 8-hourly", "Nausea (NG tube first)"],
["Potassium chloride", "IV in fluids by level", "Losses from vomiting"],
["Water-soluble contrast (Gastrografin)", "50–150 mL orally or via NG", "Adhesive SBO trial (Bologna); not on NEML"]])}
<p>Avoid metoclopramide in mechanical obstruction (pro-kinetic against a block).</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Colon cancer, volvulus, faecal impaction; may have few signs"],
["Pregnancy", "Ultrasound or MRI; volvulus and adhesions; obstetric input"],
["Advanced cancer", "Malignant obstruction: palliative care, venting gastrostomy or stent — see palliative page"],
["Children", "See intussusception and acute abdomen (child) pages; Ascaris in endemic areas"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with previous caesarean, vomiting, distended, soft non-tender abdomen", "Adhesive SBO: drip and suck, contrast study, review 6-hourly; operate if worsening or 72 h"],
["Man of 70 with vomiting and a tender irreducible lump in the groin", "Strangulated femoral/inguinal hernia: theatre"],
["Elderly man from a village with massive distension, coffee-bean X-ray", "Sigmoid volvulus: decompress if no gangrene; plan resection"],
["Obstruction with fever, pulse 120, lactate 4", "Strangulation likely: antibiotics, resuscitate, laparotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Strangulation, gangrene, perforation, peritonitis</li><li>Dehydration, AKI, hypokalaemia</li><li>Aspiration pneumonia (vomiting — NG tube)</li><li>Short bowel after resection</li><li>Recurrence: 12% at 1 year and 20% at 5 years after non-operative care; 8% and 16% after surgery (Bologna 2017)</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<p>After resolution: find the cause (colonoscopy if no adhesion explanation in older adults), repair hernias electively, treat constipation. Teach patients with adhesions to return early with colicky pain and vomiting.</p>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Small-bowel obstruction (erect X-ray)", src: "images/sbo-upright-xray.jpg", mod: "X-ray", ctx: "Abdominal pain, vomiting", loc: "Abdomen", find: "Dilated small-bowel loops with multiple air-fluid levels", interp: "Mechanical SBO — look for the cause and signs of strangulation", by: "James Heilman, MD", page: "https://commons.wikimedia.org/wiki/File:Upright_X-ray_demonstrating_small_bowel_obstruction.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain, vomiting, distension, no flatus", [F.s("NBM, IV fluids, NG tube, catheter, bloods, lactate, X-ray"), F.a, F.d("Strangulation, peritonitis, hernia, virgin abdomen, volvulus?"), F.a, F.b([["Yes", F.e("Antibiotics + surgery (volvulus: decompress if viable)")], ["No (adhesions)", F.s("Non-operative trial + water-soluble contrast")]]), F.a, F.d("Contrast in colon by 24 h and improving?"), F.a, F.b([["Yes", F.ok("Diet, discharge")], ["No by 72 h", F.e("Surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not examining the groins", "Missed strangulated hernia", "Always look"],
["Waiting days on drip and suck", "Gangrene, death", "Limit to 72 h; review often"],
["Trusting a normal WBC", "Strangulation not excluded", "Serial examination, lactate, CT"],
["No NG tube", "Aspiration", "NG on free drainage"],
["Forgetting potassium", "Ileus persists, arrhythmia", "Check and replace"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three commonest causes of bowel obstruction?", "Adhesions, hernias, tumours.")}
${qa("Intern/MO", "What is 'drip and suck'?", "IV fluids plus nasogastric decompression, with nil by mouth and catheter.")}
${qa("Intern/MO", "Signs of strangulation?", "Constant pain, tenderness, fever, tachycardia, shock, raised lactate/WBC, acidosis.")}
${qa("Specialist", "How long can adhesive SBO be managed non-operatively?", "Up to 72 h without strangulation or peritonitis (Bologna).")}
${qa("Specialist", "What predicts resolution after water-soluble contrast?", "Contrast reaching the colon within 24 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Intestinal obstruction. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/intestinal-obstruction" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Di Saverio S, Coccolini F, Galati M, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2013 update. World J Emerg Surg 2013;8:42. <a href="https://doi.org/10.1186/1749-7922-8-42" target="_blank" rel="noopener">doi:10.1186/1749-7922-8-42</a></li>
<li id="ref-3">ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update. World J Emerg Surg 2018;13:24. <a href="https://doi.org/10.1186/s13017-018-0185-2" target="_blank" rel="noopener">doi:10.1186/s13017-018-0185-2</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §12.4.3; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Causes, strangulation, treatment"],
["Bologna 2013 and 2017", "<span class='pass'>Read directly</span>", "Full text (Europe PMC)"],
["Bhutan STG §12.4.3", "<span class='pass'>Read directly</span>", "Neonatal only"],
["Non-operative trial and contrast dose", "<span class='pass'>Checked</span>", "Bologna (single guideline family)"],
["X-ray loop sizes", "<span class='unv'>Not read</span>", "Standard radiology teaching; not in sources read"],
["Metoclopramide caution", "<span class='unv'>Not read</span>", "Standard practice; not in sources read"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "sboplan"]], "qc")}` }
]
});
