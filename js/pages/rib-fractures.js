/* Rib fractures and flail chest — NEW (batch N-108, 14 Dec 2026).
   Related: trauma-adult, chest-wall-pain, pneumonia-adult, older-people-health, osteoporosis-adult, copd-adult, trauma-child.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (general: falls, road accidents; splint; refer) — PDF text partly
   scrambled; no rib section. Merck Manual Professional, Rib fracture (blunt injury; inspiratory splinting → atelectasis, pneumonia
   especially older/multiple fractures; older adults with multiple rib fractures up to 20% mortality; minor falls in older adults can be
   fatal; hold pillow to splint; do not strap or tape; analgesics, intercostal nerve block or epidural if cannot cough) and Flail chest
   (paradoxical segment; CXR/CT; analgesia, ventilation support, pulmonary contusion). Marked: admission thresholds (age ≥ 65, ≥ 3 ribs),
   1st/2nd rib and lower rib associations, analgesic doses, healing time (expert). No image used. */
registerPage({
id: "rib-fractures",
title: "Rib fractures and flail chest",
subtitle: "Rib fractures follow falls, road accidents and blows to the chest. In young people a single fracture is painful but safe; in older adults even a minor fall causing several fractures can lead to pneumonia and death. The job is to find associated injuries, control pain well enough to cough, and admit those at risk.",
age: "Adults (especially older adults); children (high-energy or abuse)", specs: ["emerg", "surg", "medicine"],
keywords: ["rib fracture", "fractured rib", "broken rib", "flail chest", "chest wall injury", "chest trauma", "pulmonary contusion", "intercostal nerve block", "incentive spirometry", "rib fracture elderly"],
related: ["trauma-adult", "chest-wall-pain", "pneumonia-adult", "older-people-health", "osteoporosis-adult", "copd-adult", "trauma-child", "child-abuse"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Look for pneumothorax, haemothorax, flail segment and abdominal injury. <b>Never strap the chest</b>; give enough analgesia to cough and breathe deeply (Merck).${r(1)} Older adults with multiple rib fractures have up to <b>20% mortality</b> — admit them (Merck).${r(1)} Flail chest: oxygen, strong analgesia, ventilatory support (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Check</h4><p>Pneumothorax, abdomen.</p></div>
<div><h4>Pain</h4><p>Enough to cough.</p></div>
<div><h4>No strapping</h4><p>Causes pneumonia.</p></div>
<div><h4>Older</h4><p>Admit.</p></div>
<div><h4>Flail</h4><p>ICU.</p></div>
<div><h4>Heals</h4><p>3–6 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers fractures generally (13.2): falls and road accidents, splinting and referral ${r(3)}. Falls from trees, roofs and steep paths, and road accidents on mountain roads are common causes ${LB.loc()}. ${dr("paracetamol")}, ${dr("ibuprofen")}, ${dr("tramadol")}, ${dr("morphine")} and ${dr("bupivacaine")} are on the NEML ${r(3)}. Older villagers may delay coming — ask about cough, fever and breathlessness ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Injury", "Features (Merck)"], [
["Simple rib fracture", "Point tenderness, pain on breathing"],
["Multiple rib fractures", "Higher risk of pneumonia and death in older adults"],
["Flail chest", "≥ 2 fractures in ≥ 2 adjacent ribs → paradoxical segment " + LB.exp()],
["1st/2nd rib fracture", "High energy — vascular/brachial plexus injury " + LB.exp()],
["Lower ribs (9–12)", "Liver, spleen, kidney injury " + LB.exp()],
["Children", "Ribs flexible — fractures imply high energy or abuse " + LB.exp()]])}
` },

{ id: "patho", title: "Why rib fractures kill", html: `
${F.chart("Cascade (Merck)", [F.e("Pain"), F.a, F.e("Shallow breathing, poor cough (inspiratory splinting)"), F.a, F.e("Atelectasis, retained secretions"), F.a, F.e("Pneumonia, respiratory failure — especially older adults")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Merck", "This guide"], [
["Chest strapping/binders", "Common", "Do not use", "Never"],
["Admission", "Only if complications", "Older/multiple at high risk", "Admit ≥ 65 or ≥ 3 ribs " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pain on breathing and coughing, point tenderness, crepitus; pain on springing the chest ${LB.exp()}.</li>
<li>Look for: breathlessness, low SpO₂, reduced breath sounds, surgical emphysema, paradoxical movement (Merck) ${r(2)}.</li>
<li>Abdominal tenderness with lower rib fractures.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Chest wall contusion", "No fracture; same treatment (see chest-wall-pain)"],
["Pneumothorax", "Absent breath sounds"],
["Costochondritis", "No trauma"],
["Pathological fracture", "Minimal trauma — metastases, myeloma, osteoporosis " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Chest X-ray", "Pneumothorax, haemothorax, contusion (Merck); misses many rib fractures"],
["Ultrasound (eFAST)", "Pneumothorax, haemothorax, abdominal fluid " + LB.exp()],
["CT chest", "Multiple trauma, flail (Merck)"],
["SpO₂, blood gas", "Respiratory compromise"]])}
` },

{ id: "staging", title: "Rib fracture tool", html: `
<p>Enter age, number of fractures and SpO₂ and tick complications: the tool advises admission and analgesia (Merck; thresholds expert).</p>
<div class="calc" data-calc="ribfx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>ABC; oxygen; treat pneumothorax/haemothorax with chest drain (see trauma-adult).</li>
<li>Analgesia: regular ${dr("paracetamol")} + ${dr("ibuprofen")} (if no contraindication) ± ${dr("tramadol")} or ${dr("morphine")} ${LB.exp()}.</li>
<li>Intercostal nerve block with ${dr("bupivacaine")} or epidural if unable to cough despite analgesia (Merck) ${r(1)}. Most bupivacaine: 2 mg/kg, never above 150 mg, counting <b>all levels together</b>.${r(4)}</li>
<li>Deep breathing, incentive spirometry, cough with pillow splinting, early mobilisation (Merck).</li>
<li>No strapping (Merck).</li>
<li>Flail chest: oxygen, analgesia, ventilation if needed; surgical fixation in selected cases (Merck) ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol"), "1 g four times daily", "Regular"],
[dr("ibuprofen"), "400 mg three times daily", "Avoid in kidney disease, older frail " + LB.exp()],
[dr("tramadol"), "50–100 mg 6-hourly", "Nausea, confusion in elderly"],
[dr("morphine"), "2.5–5 mg oral/IV titrated", "Monitor breathing"],
[dr("bupivacaine"), "0.25–0.5%, 3–5 mL per level. Total over ALL levels: max 2 mg/kg, never above 150 mg" + r(4), "Intercostal block " + LB.exp() + ". 50 kg: 100 mg = 20 mL of 0.5%, so 4 levels of 5 mL. 80 kg: 2 × 80 = 160 mg, so stop at 150 mg = 30 mL of 0.5%"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Admit; high mortality (Merck)"],
["COPD/heart failure", "Low reserve — admit"],
["Anticoagulated", "Haemothorax risk"],
["Children", "Consider abuse if no clear mechanism (see child-abuse)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["75-year-old slipped on ice, 3 rib fractures, SpO₂ 93%", "Admit, analgesia, physiotherapy, watch for pneumonia"],
["Motorcyclist with paradoxical chest movement", "Flail — oxygen, ICU, ventilation"],
["Young man, single fracture, coughing well", "Home with analgesia, safety-net advice"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Pneumonia, respiratory failure", "Merck"],
["Pneumothorax, haemothorax", "Merck"],
["Chronic pain", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 1 week if discharged; return earlier for breathlessness or fever ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest wall injury", [F.s("ABC; SpO₂; examine"), F.a, F.d("Pneumothorax/flail/abdominal injury?"), F.a, F.b([["Yes", F.e("Treat; admit/ICU")], ["No", F.d("Age ≥ 65, ≥ 3 ribs, poor cough, lung disease?")]]), F.a, F.b([["Yes", F.e("Admit; analgesia; block")], ["No", F.e("Home; analgesia; breathing exercises")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Strapping the chest", "Pneumonia", "Never"],
["Sending older patient home", "Death from pneumonia", "Admit"],
["Under-dosing analgesia", "Cannot cough", "Regular multimodal + block"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why not strap rib fractures?", "Restricts breathing → atelectasis, pneumonia (Merck).")}
${qa("Intern/MO", "Define flail chest.", "Segment moving paradoxically from multiple fractures (Merck).")}
${qa("Specialist", "Options when analgesics fail?", "Intercostal block or epidural (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Rib fracture. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/rib-fracture" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Flail chest. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/flail-chest" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2 Fractures and dislocations; National Essential Medicines List 2025.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (bupivacaine: at most 150 mg) and 2016 edition (2 mg/kg without adrenaline).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2 / NEML", "<span class='pass'>Read</span>", "General fracture care"],
["Merck rib fracture, flail chest", "<span class='pass'>Read directly</span>", "Mortality, no strapping, blocks"],
["Admission thresholds, doses, associations", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ribfx"]], "qc")}` }
]
});
