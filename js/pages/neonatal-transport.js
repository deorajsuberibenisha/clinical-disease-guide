/* Neonatal transport — NEW (batch N-150, 22 Dec 2026, session fac334e4). Source READ in full: Bhutan Hospital-based IMNCI 3rd edition 2024, Section 8 Neonatal Transport (indications: < 1500 g, < 32 weeks, respiratory distress needing ventilation, coma/encephalopathy/refractory seizures, severe asphyxia, abdominal distension/bilious vomiting/PR bleeding, shock not responding to fluid and vasopressors, jaundice needing exchange, major malformations; stabilise temperature, airway, breathing, circulation and sugar; first-dose ampicillin + gentamicin; referral note; mother accompanies; trained escort; phone ahead; incubator > skin-to-skin > covered > polythene for preterm; no hot water bags; warm feet, open airway, watch breathing, feeds en route; family support) and §6 monitoring mnemonic. Marked: equipment list (expert). */
registerPage({
id: "neonatal-transport",
title: "Neonatal Transport — Safe Referral of Sick Newborns",
subtitle: "A sick baby can be lost on the road from cold, low sugar or a blocked airway. Stabilise first, keep the baby warm (skin-to-skin is excellent), give the first antibiotic dose, phone ahead and send a trained escort with the mother.",
age: "Newborns and young infants", specs: ["neo","emerg"],
keywords: ["neonatal transport","newborn referral","sick newborn transfer","transport incubator","kangaroo transport","skin-to-skin transport","pre-referral antibiotics newborn","STABLE","neonatal retrieval"],
related: ["safe-transfer","neotherm-child","neosepsis-child","preterm-child","hypo-child","cpap-child","asphyxia-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">IMNCI: identify, <b>stabilise (temperature, airway, breathing, circulation, blood sugar)</b>, give the first antibiotic dose when indicated, write a referral note, <b>phone the receiving unit</b>, send the mother and a trained escort, and keep the baby warm — transport incubator or <b>skin-to-skin</b>.${r(1)}</p>
<div class="glance">
<div><h4>Warm</h4><p>Incubator or skin-to-skin.</p></div>
<div><h4>Sugar</h4><p>Check and treat.</p></div>
<div><h4>Airway</h4><p>Slight extension, suction.</p></div>
<div><h4>Antibiotics</h4><p>Ampicillin + gentamicin.</p></div>
<div><h4>Phone</h4><p>Before leaving.</p></div>
<div><h4>Never</h4><p>Hot water bags.</p></div>
</div>
${box("bt", "Bhutan note", `<p>This page follows the Bhutan IMNCI 2024 Section 8. Skin-to-skin transport can be given by mother, father or another family member, with the baby's back covered by a cloth or 'kabney'.${r(1)} Long mountain roads mean early decisions and an escort who can resuscitate ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who needs transfer (IMNCI)", html: `
${tbl(["Indication", ""], [["Birth weight < 1500 g", "Gestation < 32 weeks"],["Respiratory distress needing ventilation", "Coma, encephalopathy, refractory seizures"],["Severe perinatal asphyxia", "Abdominal distension, bilious vomiting, PR bleeding"],["Shock not responding to fluids/vasopressors", "Jaundice needing exchange"],["Major malformations (TOF, CDH, meningomyelocele)", ""]])}
<p>${r(1)}</p>
` },

{ id: "patho", title: "Why babies deteriorate en route", html: `
<p>Cold stress, hypoglycaemia, apnoea and airway obstruction develop quickly in small, sick babies ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Methods of warmth", html: `
${tbl(["Method", "IMNCI ranking"], [["Transport incubator", "Most preferred"],["Skin-to-skin", "Effective, safe, convenient"],["Fully covered next to an adult", "Acceptable"],["Polythene wrap (preterm)", "Improvised"],["Hot water bag", "Not recommended — burns"]])}
<p>${r(1)}</p>
` },

{ id: "presentation", title: "Before leaving — checklist", html: `
<ul><li>Genuine indication; stabilised T, A, B, C, sugar.${r(1)}</li><li>First doses of ampicillin and gentamicin if indicated.${r(1)}</li><li>Referral note (condition, treatment, reason).${r(1)}</li><li>Receiving unit and specialist informed; ask for feedback.${r(1)}</li><li>Mother/family informed and accompanying; maternal transfer considered.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Common pitfalls", html: `
${tbl(["Pitfall", "Fix"], [["Leaving without glucose check", "Check and give dextrose"],["Baby wrapped but feet cold", "Feet warm = no cold stress"],["Mouth covered by blanket", "Keep face clear"]])}
` },

{ id: "invest", title: "Monitoring en route", html: `
<p>IMNCI: warm feet, open airway (neck slightly extended, suction), watch breathing (stimulate soles if apnoeic), feeds (breastfeed if active), change wet napkins; monitor vitals and document; maintain IV line and fluids.${r(1)}</p>
` },

{ id: "staging", title: "Transfer readiness tool", html: `
<p>Tick what is done: the tool shows what is missing before the baby leaves.</p>
<div class="calc" data-calc="neotransport"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Decide early.</li><li>Stabilise (temperature 36.5–37.5 °C, airway, oxygen/CPAP as needed, IV access, glucose).${r(1)} ${LB.exp()}</li><li>Antibiotics: ${dr("ampicillin")} + ${dr("gentamicin")} first dose.${r(1)}</li><li>Communicate and document.${r(1)}</li><li>Warm transport and continuous care en route.${r(1)}</li><li>Support the family: let them see and touch the baby; information about the hospital.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("ampicillin"), "Pre-referral (IMNCI)"],[dr("gentamicin"), "Pre-referral (IMNCI)"],[dr("dextrose"), "Hypoglycaemia"],[dr("vitamin_k"), "If not given"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Preterm: polythene wrap, skin-to-skin; CPAP babies need oxygen supply for the whole journey ${LB.exp()} (see cpap-child).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["1.4 kg baby at a BHU, no incubator", "Skin-to-skin with mother, cap, covered; glucose; antibiotics; phone hospital"],["Baby stops breathing in the ambulance", "Stimulate soles; bag-mask if trained"],["Family cannot travel at once", "Ask mother to follow as soon as possible; expressed milk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypothermia, hypoglycaemia, apnoea, line loss, burns from hot bottles ${LB.exp()}.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Request feedback from the receiving unit.${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonatal transfer", [F.s("Indication confirmed"), F.a, F.s("Stabilise T-A-B-C-sugar, antibiotics"), F.a, F.s("Phone, note, escort, mother"), F.a, F.e("Warm transport, monitor")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Hot water bottle", "Burns", "Skin-to-skin"],["No phone call", "Unprepared unit", "Call first"],["Sending without escort", "No care en route", "Trained escort"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preferred warmth for transport?", "Transport incubator; skin-to-skin also effective.")}
${qa("Intern/MO", "Pre-referral antibiotics?", "Ampicillin and gentamicin.")}
${qa("Specialist", "Sign of no cold stress?", "Warm feet.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health Bhutan. Hospital-based IMNCI, 3rd edition, 2024 — Section 8 Neonatal transport.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bhutan IMNCI", "<span class='pass'>Read in full</span>", "Section 8"],["Temperature range, CPAP oxygen", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "neotransport"]], "qc")}
` }
]
});
