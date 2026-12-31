/* Pulmonary contusion — NEW (batch N-381, 22 Dec 2026). Related: thoracic-trauma, rib-fractures, haemothorax, pneumothorax-adult, ards-adult, trauma-child, traumatic-aortic-injury, blunt-cardiac-injury, tracheobronchial-injury, aspiration-pneumonia. Sources (search summaries): EAST practice management guideline — Management of pulmonary contusion and flail chest (2012 update — fluids, no steroids, epidural/paravertebral, CPAP, PEEP); 2006 archived version. Pathophysiology, time course, imaging, children, complications, antibiotics, physiotherapy, ventilation recalled, marked. Calculator: pccalc. */
registerPage({
id: "pulmonary-contusion",
title: "Pulmonary contusion",
subtitle: "EAST 2012 pulmonary contusion and flail chest guideline (via search summary): do not restrict fluids excessively — resuscitate to adequate perfusion, then avoid unnecessary fluid; steroids should not be used; epidural analgesia preferred for severe flail chest, paravertebral comparable when epidural contraindicated; trial of mask CPAP in alert compliant patients with marginal respiratory status combined with regional analgesia; PEEP/CPAP part of ventilation. Recalled: bruising of lung parenchyma with alveolar haemorrhage and oedema after blunt chest trauma; often with rib fractures/flail chest, but in children can occur without fractures; hypoxia worsens over 24–72 h; CXR may lag (CT more sensitive); resolves in 5–7 days; complications — pneumonia, ARDS; no prophylactic antibiotics; physiotherapy, incentive spirometry, early mobilisation; HFNO/NIV; lung-protective ventilation if intubated; independent lung ventilation rarely;",
age: "Adults and children after blunt chest trauma", specs: ["surg","emerg","resp","picu"],
keywords: ["pulmonary contusion","lung contusion","lung bruise","blunt chest trauma hypoxia","flail chest contusion","contusion ARDS","chest trauma oxygen","traumatic lung injury","epidural rib fracture","CPAP chest trauma"],
related: ["thoracic-trauma","rib-fractures","haemothorax","pneumothorax-adult","ards-adult","trauma-child","traumatic-aortic-injury","blunt-cardiac-injury","tracheobronchial-injury","aspiration-pneumonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A bruised lung after blunt chest trauma causes worsening breathlessness and low oxygen over the first 1–3 days, often with rib fractures (but in children even without them); give oxygen, excellent pain control (epidural or paravertebral block for multiple fractures), physiotherapy and a trial of CPAP or high-flow oxygen if needed, resuscitate adequately without overloading with fluid, avoid steroids and prophylactic antibiotics, and watch for pneumonia and ARDS.${r(1,2)}</p>
<div class="glance">
<div><h4>Course</h4><p>Worse 24–72 h.</p></div>
<div><h4>Image</h4><p>CT &gt; CXR.</p></div>
<div><h4>Pain</h4><p>Epidural/block.</p></div>
<div><h4>Support</h4><p>O₂, CPAP.</p></div>
<div><h4>Fluid</h4><p>Adequate, not excess.</p></div>
<div><h4>No</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, monitor patients with multiple rib fractures and contusion for at least 24–48 hours with pulse oximetry; give regular analgesia, chest physiotherapy, and refer early for ICU care if oxygen needs rise ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in up to 30–75% of significant blunt chest trauma (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Alveolar haemorrhage and oedema cause shunt and reduced compliance; inflammation spreads, worst at 24–72 h.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fluid strategy and NIV use.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dyspnoea, tachypnoea, hypoxia, haemoptysis.</li><li>Chest wall injury, crackles.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Haemothorax, pneumothorax, aspiration, fat embolism, ARDS, cardiac failure.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR (may lag); CT chest.</li><li>ABG/SpO₂ trend; PaO₂/FiO₂.</li></ul>
` },

{ id: "staging", title: "Contusion tool", html: `
<p>Enter values: the tool grades severity and support.</p>
<div class="calc" data-calc="pccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oxygen; HFNO/CPAP trial in alert patients.${r(1,2)}</li><li>Analgesia: multimodal, epidural/paravertebral/serratus block.</li><li>Physiotherapy, incentive spirometry, mobilise.</li><li>Euvolaemic resuscitation; avoid excess fluid.</li><li>Intubation if failing: lung-protective ventilation with PEEP.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("morphine")} or ${dr("ketamine")}; no steroids; antibiotics only for pneumonia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: contusion without fractures common.</li><li>Elderly: higher pneumonia and mortality — early ICU.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SpO₂ falling day 2", "CPAP/HFNO, regional analgesia"],["Bilateral contusion, P/F 150", "ICU; intubate if failing"],["Fever day 4", "Pneumonia — cultures, antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumonia, ARDS, respiratory failure, long-term reduced lung function.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Resolution in about 1 week on imaging.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blunt chest trauma", [F.s("CT, SpO₂"), F.a, F.d("Contusion with hypoxia?"), F.b([["Yes", F.e("O₂/CPAP, analgesia, physio")], ["No", F.e("Analgesia, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging on day 1", "Deterioration at 48 h", "Observe"],["Poor analgesia", "Pneumonia", "Regional blocks"],["Steroids", "No benefit, harm", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does hypoxia peak?", "24–72 hours.")}
${qa("Intern/MO", "Preferred analgesia for flail chest?", "Epidural.")}
${qa("Specialist", "Steroids?", "Not recommended.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAST — Pulmonary contusion and flail chest (via search summary). <a href="https://www.east.org/education-resources/practice-management-guidelines/details/pulmonary-contusion-and-flail-chest%2C-management-of" target="_blank" rel="noopener">EAST</a></li>
<li id="ref-2">EAST guideline document (via search summary). <a href="https://www.east.org/Content/documents/practicemanagementguidelines/Management_of_pulmonary_contusion_and_flail_chest_.13.pdf" target="_blank" rel="noopener">EAST PDF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fluids, steroids, analgesia, CPAP", "<span class='warn'>Search summary</span>", "EAST 2012"],["Time course, children, antibiotics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pccalc"]], "qc")}
` }
]
});
