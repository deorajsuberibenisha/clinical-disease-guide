/* Caesarean section: indications, safe practice and aftercare — NEW (batch N-228, 22 Dec 2026). Related: previous-caesarean-vbac, labour-preg, pph-preg, puerperal-preg, breech-malpresentation, intrapartum-emergencies, placenta-accreta-spectrum, vte-pregnancy, spinal-anaesthesia, surgical-safety-checklist. Sources (search summaries): WHO Statement on Caesarean Section Rates (2015) and FAQ (PMC5034743; Harvard-hosted PDF): no specific target rate; increasing CS rates up to 10% reduce maternal and neonatal mortality, higher rates not associated with further reduction; Robson classification proposed as global standard — 10 groups from 5 obstetric characteristics, independent of indication; WHO Robson Implementation Manual (9789241513197) and web-based Robson Platform; Robson systematic review PMC4043665. NICE NG192 (antibiotics before incision, VTE), urgency categories, indications, techniques, aftercare, VBAC figures recalled (not confirmed in results), marked. Calculator: csectcalc. */
registerPage({
id: "caesarean-section",
title: "Caesarean section: indications, safe practice and aftercare",
subtitle: "Caesarean section (CS) is life-saving when medically indicated. WHO data show that population CS rates up to about 10% reduce maternal and neonatal mortality, but higher rates bring no further mortality benefit. Unnecessary CS increases risks (haemorrhage, infection, VTE, placenta accreta and uterine rupture in later pregnancies). WHO recommends the Robson 10-group classification (based on parity, previous CS, onset of labour, fetal number, presentation and gestation) to audit and compare CS rates, rather than a target rate. Common indications: Previous CS (consider VBAC); Failure to progress or obstructed labour; suspected fetal compromise; Malpresentation (breech after declined or failed ECV, transverse lie); Placenta praevia or accreta, abruption with fetal distress; Cord prolapse, severe pre-eclampsia or eclampsia not suitable for induction; Maternal request after counselling; HIV with high viral load, primary genital herpes in the third trimester; Urgency categories: 1 (immediate threat to life of woman or fetus; decision-to-delivery interval ≤ 30 minutes), 2 (compromise, not immediately life-threatening; ≤ 75 minutes), 3 (needs early delivery), 4 (elective). Safe practice: WHO surgical safety checklist; consent; group and save (crossmatch if bleeding risk); antacid prophylaxis; Regional anaesthesia preferred; Prophylactic antibiotics (cefazolin 2 g IV) before skin incision, not after cord clamping; Left lateral tilt; Joel-Cohen incision and low transverse uterine incision; oxytocin 5 IU slow IV (or carbetocin); Uterine closure in two layers is commonly used; VTE risk assessment: LMWH for most emergency CS and those with risk factors; early mobilisation; Aftercare: analgesia (regular paracetamol, NSAIDs, opioid as needed), early feeding and catheter removal, early skin-to-skin and breastfeeding, wound care, and monitoring for PPH, endometritis, wound infection, VTE and urinary retention. Counsel about birth spacing (≥ 18 months) and future pregnancies (VBAC success about 70–75%; uterine rupture about 0.5%).",
age: "Pregnant women", specs: ["obg","surg"],
keywords: ["caesarean section","C-section","Robson classification","caesarean rate WHO","caesarean indications","category 1 caesarean","decision to delivery interval","antibiotic before incision caesarean","post-caesarean care","VBAC counselling","emergency caesarean","repeat caesarean"],
related: ["previous-caesarean-vbac","labour-preg","pph-preg","puerperal-preg","breech-malpresentation","intrapartum-emergencies","placenta-accreta-spectrum","vte-pregnancy","spinal-anaesthesia","surgical-safety-checklist"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Do CS when medically indicated (WHO: rates above ~10% bring no mortality benefit); audit with Robson groups; classify urgency (category 1 ≤ 30 min); cefazolin before incision, oxytocin, VTE prophylaxis, early recovery and breastfeeding.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Audit</h4><p>Robson 10 groups.</p></div>
<div><h4>Urgency</h4><p>Cat 1 ≤ 30 min.</p></div>
<div><h4>Anaesthesia</h4><p>Regional.</p></div>
<div><h4>Antibiotic</h4><p>Before incision.</p></div>
<div><h4>VTE</h4><p>LMWH if risk.</p></div>
<div><h4>Future</h4><p>VBAC ~70%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Comprehensive emergency obstetric care (CS) is available at JDWNRH, regional referral hospitals and selected district hospitals; for remote areas, plan early referral of women with previous CS or malpresentation, and use Robson groups for facility audit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Access to necessary CS saves lives; overuse harms ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Surgical delivery; uterine scar affects future pregnancies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Single vs double-layer closure; LMWH thresholds.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications as above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alternatives: assisted vaginal birth, ECV, induction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hb, group and save/crossmatch.</li><li>Ultrasound for placental site, presentation.</li></ul>
` },

{ id: "staging", title: "CS tool", html: `
<p>Select scenario: the tool gives urgency category, antibiotic and VTE plan.</p>
<div class="calc" data-calc="csectcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Classify urgency, consent, checklist.${r(2)}</li><li>Antibiotics, uterotonics, VTE prophylaxis.</li><li>Enhanced recovery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")}; ${dr("oxytocin")}; ${dr("enoxaparin")}; ${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("bupivacaine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obesity: higher infection and VTE risk.</li><li>Previous multiple CS: accreta risk, senior surgeon.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cord prolapse, cervix 6 cm", "Category 1 CS, relieve cord pressure"],["Request for CS, no indication", "Counsel, support; respect informed choice"],["Bleeding after placental delivery", "Uterotonics, compression sutures, help"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, infection, VTE, bladder/bowel injury, future accreta and rupture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postnatal check; contraception and spacing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CS considered", [F.s("Indication? Alternatives?"), F.a, F.d("Immediate threat to life?"), F.b([["Yes", F.e("Category 1 ≤ 30 min")], ["No", F.e("Category 2–4, plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotic after cord clamping", "More infection", "Before incision"],["No VTE assessment", "PE", "Assess all"],["CS without clear indication", "Future harm", "Robson audit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO view on CS rate?", "No target; &gt; 10% gives no further mortality benefit.")}
${qa("Intern/MO", "Category 1 interval?", "≤ 30 minutes.")}
${qa("Specialist", "Robson classification basis?", "Parity, previous CS, labour onset, fetal number, presentation, gestation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Statement on caesarean section rates (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5034743/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WHO. Robson classification implementation manual (via search summary). <a href="https://www.who.int/publications/i/item/9789241513197" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Robson classification systematic review (PMC4043665) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4043665/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO rate statement, Robson classification", "<span class='warn'>Search summary</span>", "WHO"],["Indications, urgency, antibiotics, VTE, aftercare", "<span class='warn'>Recalled</span>", "Marked (NICE NG192)"],["Calculator", "<span class='pass'>Tested</span>", "csectcalc"]], "qc")}
` }
]
});
