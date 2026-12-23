/* Breast abscess (lactational and non-lactational) — NEW (batch N-249, 22 Dec 2026). Related: mastitis-preg, breast-engorgement, breastfeeding, benign-breast, breast-cancer-adult, breast-pain-approach, nipple-discharge, ssti-adult, tobacco-dependence, tb-adult. Sources: no search run for this topic this batch — content recalled from ABM Clinical Protocol #36 (2022, mastitis spectrum), WHO Mastitis: causes and management, ABS (Association of Breast Surgery) guidance on breast abscess (ultrasound-guided aspiration first-line), and standard breast surgery texts (periductal mastitis and smoking, duct excision), marked. Calculator: breastabscesscalc. */
registerPage({
id: "breast-abscess",
title: "Breast abscess (lactational and non-lactational)",
subtitle: "A breast abscess is a localised pus collection. Lactational: complicates mastitis in about 3–11%. Usually Staph. aureus, including MRSA; Non-lactational: periareolar (smokers, periductal mastitis, recurrent fistula; anaerobes) or peripheral (diabetes, immunosuppression); Rarer: granulomatous mastitis, TB (South Asia); Features: a painful, tender, fluctuant mass with erythema and fever, often after mastitis not settling within 48 hours of antibiotics. Diagnosis: ultrasound confirms the collection and guides drainage. Management: Ultrasound-guided needle aspiration (repeat every 2–3 days as needed) or mini-incision drainage, with antibiotics: flucloxacillin or cefalexin; co-amoxiclav or clindamycin for non-lactational, MRSA cover per culture; Large abscess (over 5 cm), multiloculated, or thinned or necrotic skin: incision and drainage; Send pus for culture (and AFB if chronic); Lactational: CONTINUE breastfeeding or expressing from the affected breast (safe, and prevents milk stasis). Feed from the unaffected side if the drainage site is near the nipple. Analgesia (paracetamol, ibuprofen: compatible with breastfeeding). Non-lactational: smoking cessation (periductal mastitis recurrence). A recurrent periareolar abscess or mammary duct fistula needs total duct excision. Persistent mass after treatment, age 35–40 or over, or a non-lactational inflammatory mass: triple assessment to exclude inflammatory breast cancer.",
age: "Adults", specs: ["surg","obg"],
keywords: ["breast abscess","lactational breast abscess","non-lactational abscess periareolar","ultrasound guided aspiration breast abscess","incision and drainage breast","mastitis not resolving","Staph aureus MRSA breast","continue breastfeeding abscess","periductal mastitis smoking","mammary duct fistula","granulomatous mastitis","inflammatory breast cancer mimic"],
related: ["mastitis-preg","breast-engorgement","breastfeeding","benign-breast","breast-cancer-adult","breast-pain-approach","nipple-discharge","ssti-adult","tobacco-dependence","tb-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mastitis not settling in 48 h or a fluctuant tender lump → ultrasound; aspirate (repeat) or mini-incision with antibiotics (flucloxacillin; co-amoxiclav for non-lactational); keep breastfeeding; incision and drainage for large, multiloculated or skin-threatening abscesses; smokers with periareolar abscess recur; any persistent mass → triple assessment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>Ultrasound.</p></div>
<div><h4>First</h4><p>Aspirate.</p></div>
<div><h4>Antibiotic</h4><p>Flucloxacillin.</p></div>
<div><h4>Breastfeed</h4><p>Continue.</p></div>
<div><h4>Smoker</h4><p>Periareolar.</p></div>
<div><h4>Persistent</h4><p>Exclude cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ultrasound is available in most district hospitals — prefer aspiration over large incisions in lactating mothers; cloxacillin is the usual available anti-staphylococcal agent; consider TB in chronic non-lactational abscesses ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Minimally invasive drainage is first-line ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Milk stasis and bacterial infection (lactational); duct ectasia and squamous metaplasia (periductal).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Aspiration vs incision for larger abscesses.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tender mass, erythema, fever, fluctuation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mastitis, galactocele, inflammatory cancer, granulomatous mastitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound, pus culture.</li><li>Triple assessment if persistent.</li></ul>
` },

{ id: "staging", title: "Breast abscess tool", html: `
<p>Tick features: the tool suggests drainage approach and antibiotics.</p>
<div class="calc" data-calc="breastabscesscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drain and treat.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cloxacillin")}; ${dr("coamoxiclav")}; clindamycin; ${dr("paracetamol")}; ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lactating: continue feeding.</li><li>Diabetes: peripheral abscess.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Breastfeeding, 3 cm abscess", "US aspiration + antibiotics, keep feeding"],["Smoker, recurrent periareolar abscess", "Stop smoking, duct excision"],["Woman 50, red breast, no fever, no collection", "Inflammatory cancer — triple assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, fistula, milk fistula, cosmetic deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 2–3 days until resolved; ultrasound.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful breast lump + fever", [F.s("Ultrasound"), F.a, F.d("Collection?"), F.b([["Yes", F.e("Aspirate/drain + antibiotics")], ["No", F.e("Mastitis: antibiotics, feeding")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping breastfeeding", "Stasis, worse", "Continue"],["Large incision first-line", "Scarring, fistula", "Aspiration"],["Missing inflammatory cancer", "Delay", "Triple assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common organism?", "Staph. aureus.")}
${qa("Intern/MO", "First-line drainage?", "Ultrasound-guided aspiration.")}
${qa("Specialist", "Recurrent periareolar abscess?", "Total duct excision; stop smoking.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ABM Clinical Protocol #36: the mastitis spectrum (2022) (recalled, not searched). <a href="https://www.bfmed.org/protocols" target="_blank" rel="noopener">ABM</a></li>
<li id="ref-2">WHO. Mastitis: causes and management (recalled). <a href="https://www.who.int/publications/i/item/WHO-FCH-CAH-00.13" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Breast abscess management review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK459122/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drainage, antibiotics, feeding", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "breastabscesscalc"]], "qc")}
` }
]
});
