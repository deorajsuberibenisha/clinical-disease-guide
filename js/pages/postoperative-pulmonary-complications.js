/* Postoperative pulmonary complications: risk, prevention and treatment — NEW (batch N-367, 22 Dec 2026). Related: perioperative-care, enhanced-recovery-surgery, general-anaesthesia, pneumonia-adult, copd-adult, osa-adult, vte-adult, vte-prophylaxis, sepsis-adult, perioperative-diabetes. Sources (search summaries): ARISCAT score (Canet 2010; MDCalc summary — 7 factors, risk bands, only externally validated score, tiered prevention); Br J Anaesth 2017 review PubMed 28186222 (mobilisation, physiotherapy, oral hygiene bundle; avoid NG tubes; analgesia); PMC5502122 (protective ventilation, IMT meta-analysis). Definitions, timing, treatment recalled, marked. Calculator: ariscatcalc. */
registerPage({
id: "postoperative-pulmonary-complications",
title: "Postoperative pulmonary complications: risk, prevention and treatment",
subtitle: "ARISCAT (via search summary): age, preoperative SpO2, respiratory infection in the last month, anaemia, upper abdominal or thoracic incision, surgery > 2 h, emergency surgery; < 26 low, 26–44 intermediate, ≥ 45 high risk; only externally validated score. Prevention: early mobilisation, analgesia that allows deep breathing, lung expansion, low tidal volume ventilation with PEEP, inspiratory muscle training in high risk (halves complications), oral hygiene; avoid routine nasogastric tubes (Br J Anaesth 2017). Recalled: atelectasis, pneumonia, bronchospasm, aspiration, respiratory failure, pulmonary embolism; Atelectasis causes low-grade fever and low SpO2 on day 1–2;",
age: "Adults having surgery", specs: ["surg","resp","medicine"],
keywords: ["postoperative pulmonary complications","PPC","postoperative atelectasis","ARISCAT","incentive spirometry","post-op pneumonia","post-op hypoxia","chest physiotherapy after surgery","inspiratory muscle training","lung protective ventilation surgery"],
related: ["perioperative-care","enhanced-recovery-surgery","general-anaesthesia","pneumonia-adult","copd-adult","osa-adult","vte-adult","vte-prophylaxis","sepsis-adult","perioperative-diabetes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lung problems after surgery — collapse of lung bases (atelectasis), pneumonia, bronchospasm, aspiration and breathing failure — are as common as heart complications and are predicted by age, low oxygen saturation, recent chest infection, anaemia, upper abdominal or chest incisions, long and emergency operations; prevent them with smoking cessation, good pain control that allows deep breathing and coughing, early walking, breathing exercises and mouth care, and look for them in any patient with fever, fast breathing or falling SpO2 after an operation.${r(1,2)}</p>
<div class="glance">
<div><h4>Score</h4><p>ARISCAT.</p></div>
<div><h4>Commonest</h4><p>Atelectasis.</p></div>
<div><h4>Prevent</h4><p>Walk, breathe, analgesia.</p></div>
<div><h4>High risk</h4><p>Muscle training.</p></div>
<div><h4>Watch</h4><p>SpO2, RR, fever.</p></div>
<div><h4>Exclude</h4><p>PE, sepsis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many surgical patients are smokers or have COPD from wood-smoke exposure, and some live at altitude with lower baseline SpO2; teach deep breathing before surgery and sit patients up early in district hospital wards ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occur in about 5–10% of non-cardiac surgery and more after upper abdominal or thoracic surgery (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anaesthesia and pain reduce lung volume and cough; diaphragm dysfunction after upper abdominal incisions; secretions retained.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of routine incentive spirometry alone is uncertain; bundles work better.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Atelectasis: day 1–2, low SpO2, reduced basal breath sounds, low-grade fever.</li><li>Pneumonia: day 3+, fever, purulent sputum, new infiltrate.</li><li>PE: sudden breathlessness, tachycardia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>PE, fluid overload/heart failure, opioid sedation, sepsis from a surgical leak, pneumothorax after central line.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SpO2, ABG if severe; chest X-ray; FBC, CRP; sputum culture.</li><li>ECG, troponin; CTPA if PE suspected.</li></ul>
` },

{ id: "staging", title: "ARISCAT tool", html: `
<p>Enter risk factors: the tool gives the score and prevention bundle.</p>
<div class="calc" data-calc="ariscatcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Before: stop smoking, treat infection, optimise COPD/asthma, teach breathing exercises; IMT for high risk.${r(1,2)}</li><li>During: low tidal volume (6–8 mL/kg predicted weight) with PEEP, avoid excess fluids, full reversal of muscle relaxant.</li><li>After: sit up, mobilise day 0–1, multimodal analgesia (regional where possible), deep breathing/cough, oral hygiene.</li><li>Atelectasis: physiotherapy, oxygen, CPAP if needed.</li><li>Pneumonia: hospital-acquired pneumonia antibiotics per local guide.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} regular; ${dr("salbutamol")} for bronchospasm; ${dr("enoxaparin")} prophylaxis per VTE risk; antibiotics such as ${dr("ceftriaxone")} or local HAP regimen.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obstructive sleep apnoea: bring own CPAP, limit opioids.</li><li>Elderly/frail: higher aspiration risk — swallow screen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SpO2 88% day 1 after laparotomy", "Sit up, oxygen, physiotherapy, check analgesia"],["Fever day 5 with new infiltrate", "HAP antibiotics; rule out leak"],["Sudden breathlessness day 6", "Think PE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, ICU admission, longer stay, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ward SpO2 and respiratory rate monitoring; early warning score.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low SpO2 after surgery", [F.s("ABCDE, CXR, ECG"), F.a, F.d("Infiltrate + fever day ≥ 3?"), F.b([["Yes", F.e("Pneumonia treatment")], ["No", F.e("Atelectasis care; consider PE")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Under-treating pain", "Shallow breathing, collapse", "Multimodal analgesia"],["Antibiotics for day-1 fever", "Overuse", "Think atelectasis"],["Keeping patient in bed", "Atelectasis, VTE", "Mobilise early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest early PPC?", "Atelectasis.")}
${qa("Intern/MO", "ARISCAT high-risk cut-off?", "≥ 45.")}
${qa("Specialist", "Ventilation strategy to reduce PPCs?", "Low tidal volume with PEEP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Postoperative pulmonary complications, Br J Anaesth 2017 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28186222/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ARISCAT score summary (via search summary). <a href="https://www.mdcalc.com/calc/10022/ariscat-score-postoperative-pulmonary-complications" target="_blank" rel="noopener">MDCalc</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ARISCAT, prevention", "<span class='warn'>Search summary</span>", "BJA, MDCalc"],["Item weights, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ariscatcalc"]], "qc")}
` }
]
});
