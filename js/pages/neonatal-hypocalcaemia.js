/* Neonatal hypocalcaemia — NEW (batch N-259, 22 Dec 2026). Related: neoseizure-child, idm-child, microdeletion-syndromes, hypoparathyroidism, vitamin-d-deficiency, rickets-child, preterm-child, asphyxia-child, calcium-adult, sga-infant. Sources: no search run for this topic this batch — content recalled from standard neonatal references (Rennie & Roberton, Avery's), BNF for Children (calcium gluconate 10% 0.5 mL/kg; magnesium sulfate), Global Consensus on Nutritional Rickets 2016 (maternal vitamin D), and ESPE guidance on hypoparathyroidism, marked. Calculator: neocacalc. */
registerPage({
id: "neonatal-hypocalcaemia",
title: "Neonatal hypocalcaemia",
subtitle: "Definition: total calcium under 2.0 mmol/L (term) or under 1.75 (preterm), or ionised calcium under 1.0–1.1 mmol/L. Early (first 72 hours): exaggerated physiological fall after the placental supply stops. Seen in prematurity, infant of a diabetic mother, perinatal asphyxia, SGA, maternal pre-eclampsia, and exchange transfusion (citrate). Late (after 3–7 days): High phosphate load (cow's milk or unmodified formula: rare now); Maternal vitamin D deficiency (common in South Asia; also infant rickets later); Hypomagnesaemia; Hypoparathyroidism: 22q11 deletion (DiGeorge: cardiac defects, thymic aplasia, facial features), maternal hyperparathyroidism (suppresses the fetal parathyroid), activating CaSR mutations; Pseudohypoparathyroidism; Features: often asymptomatic; jitteriness, irritability, tetany, laryngospasm or stridor, apnoea, seizures (late hypocalcaemia classically causes \"fifth-day fits\"), prolonged QTc, poor feeding, heart failure. Investigations: ionised and total calcium, magnesium, phosphate, albumin, PTH, 25-OH vitamin D, ALP, glucose; maternal calcium and vitamin D; ECG (QTc); 22q11 FISH or microarray if features suggest it. Treatment: Symptomatic (seizure, tetany, arrhythmia): 10% calcium gluconate 0.5 mL/kg (50 mg/kg) IV over 10 minutes or more with ECG monitoring (bradycardia), then a maintenance infusion. Use a central line if possible (extravasation causes skin necrosis); Asymptomatic: oral or IV maintenance calcium (about 1–2 mmol/kg/day) and enteral feeds; monitor; Correct magnesium FIRST if low (50% magnesium sulfate 0.2 mL/kg IM or IV): hypocalcaemia will not correct otherwise; Vitamin D deficiency: cholecalciferol, and treat the mother; hypoparathyroidism: alfacalcidol or calcitriol plus calcium (specialist); Avoid mixing calcium with bicarbonate or phosphate in lines;",
age: "Newborns", specs: ["neo","endo"],
keywords: ["neonatal hypocalcaemia","early neonatal hypocalcaemia","late hypocalcaemia fifth day fits","ionised calcium newborn","infant of diabetic mother hypocalcaemia","22q11 DiGeorge hypocalcaemia","maternal hyperparathyroidism neonate","hypomagnesaemia newborn","calcium gluconate 10% neonate","maternal vitamin D deficiency newborn","QTc prolongation hypocalcaemia","extravasation calcium"],
related: ["neoseizure-child","idm-child","microdeletion-syndromes","hypoparathyroidism","vitamin-d-deficiency","rickets-child","preterm-child","asphyxia-child","calcium-adult","sga-infant"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Jittery, seizing or apnoeic newborn: check ionised calcium, magnesium and glucose; early hypocalcaemia (≤ 72 h) in preterm, IDM, asphyxia; late (fifth-day fits) from maternal vitamin D deficiency, hypomagnesaemia or hypoparathyroidism (22q11, maternal hyperparathyroidism); symptomatic → 10% calcium gluconate 0.5 mL/kg IV slowly with ECG; correct magnesium first.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>iCa &lt; 1.0–1.1.</p></div>
<div><h4>Early</h4><p>Preterm, IDM.</p></div>
<div><h4>Late</h4><p>Vit D, PTH, Mg.</p></div>
<div><h4>Seizure</h4><p>Ca gluconate IV.</p></div>
<div><h4>Mg low</h4><p>Fix first.</p></div>
<div><h4>Line</h4><p>Extravasation risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Maternal vitamin D deficiency is common in Bhutan (winter, covered clothing, indoor work) — consider it in late neonatal hypocalcaemia and supplement both mother and baby ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable cause of neonatal seizures ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abrupt loss of placental calcium; transient PTH insufficiency; vitamin D or magnesium deficiency.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for treating asymptomatic preterm infants.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jitteriness, tetany, seizures, apnoea, long QT.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypoglycaemia, HIE, sepsis, drug withdrawal, hypomagnesaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>iCa, Mg, PO₄, PTH, 25-OH D, ALP, ECG; maternal levels; 22q11.</li></ul>
` },

{ id: "staging", title: "Neonatal calcium tool", html: `
<p>Enter calcium, magnesium and weight: the tool gives treatment doses.</p>
<div class="calc" data-calc="neocacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV calcium if symptomatic; magnesium; cause.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("calcium_gluconate")} 10%; ${dr("magnesium_sulfate")}; ${dr("cholecalciferol")}; alfacalcidol (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>22q11 deletion: cardiac and immune evaluation.</li><li>Maternal hyperparathyroidism: check mother.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 6 seizures, iCa 0.7, PTH high, vit D low", "Vitamin D deficiency — calcium + cholecalciferol, treat mother"],["Hypocalcaemia + truncus arteriosus", "22q11 deletion — FISH/microarray"],["Calcium won't correct", "Check and correct magnesium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, apnoea, arrhythmia, skin necrosis from extravasation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium until stable; vitamin D supplementation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low ionised calcium", [F.s("Symptomatic?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("IV Ca gluconate (ECG), check Mg")], ["No", F.e("Maintenance Ca, find cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Rapid IV calcium", "Bradycardia, arrest", "≥ 10 min, ECG"],["Ignoring magnesium", "Refractory", "Check Mg"],["Peripheral extravasation", "Necrosis", "Monitor site"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Fifth-day fits?", "Late neonatal hypocalcaemia.")}
${qa("Intern/MO", "IV dose?", "10% calcium gluconate 0.5 mL/kg.")}
${qa("Specialist", "Syndrome to exclude?", "22q11 deletion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neonatal hypocalcaemia review (recalled, not searched). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557591/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">BNF for Children: calcium gluconate (recalled). <a href="https://bnfc.nice.org.uk/drugs/calcium-gluconate/" target="_blank" rel="noopener">BNFC</a></li>
<li id="ref-3">Munns CF, et al. Global consensus on nutritional rickets (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/26745253/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, thresholds, doses", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "neocacalc"]], "qc")}
` }
]
});
