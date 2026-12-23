/* Neonatal hypoglycaemia (term and late preterm, birth to 72 hours) — NEW (batch N-258, 22 Dec 2026). Related: idm-child, hypo-child, preterm-child, neotherm-child, asphyxia-child, neosepsis-child, dm-pregnancy, fetal-growth-restriction, newborn-examination, neoseizure-child. Sources (search summaries): BAPM framework "Identification and Management of Neonatal Hypoglycaemia in the Full Term Infant (Birth–72 hours)" (2017, revised 2024; BAPM page; Arch Dis Child commentary): aimed at term infants first 48–72 h, developed to reduce variation in definitions and admission thresholds; operational threshold lower than the former 2.6 mmol/L. Specific thresholds (2.0/2.5/1.0 mmol/L), gel dosing (Sugar Babies trial), IV regimen, GIR and hyperinsulinism recalled from the 2017 framework, marked — check the 2024 version locally. Calculator: neohypocalc. */
registerPage({
id: "neonatal-hypoglycaemia",
title: "Neonatal hypoglycaemia (term and late preterm, birth to 72 hours)",
subtitle: "Glucose falls physiologically after birth (nadir at 1–2 hours) and rises by 48–72 hours. Persistent or severe hypoglycaemia can cause brain injury (occipital), so identify at-risk babies. At-risk babies: Infant of a diabetic mother; Small for gestational age (under the 2nd centile) or growth-restricted; Preterm (under 37 weeks); Maternal beta-blocker (labetalol); Hypothermia, sepsis, perinatal asphyxia; Large for gestational age or macrosomia; Rare: hyperinsulinism (Beckwith–Wiedemann), endocrine (hypopituitarism, CAH) and metabolic disorders; Signs: jitteriness, poor feeding, hypotonia, lethargy, apnoea, cyanosis, hypothermia, seizures, coma. Often asymptomatic. BAPM framework (2017; revised 2024; use the local version): For at-risk babies, measure pre-feed blood glucose with a laboratory-accurate (blood gas or glucose oxidase) method before the 2nd feed (2–4 hours), then pre-feed until 3 consecutive values are 2.0 mmol/L or more; Operational threshold in the first 48 hours: 2.0 mmol/L (asymptomatic); 2.5 mmol/L if there are clinical signs; After 48–72 hours, aim for 3.0 mmol/L or more (above 3.3 if persistent hypoglycaemia; consider hyperinsulinism); Glucose 1.0–1.9 mmol/L and well: buccal 40% dextrose gel 200 mg/kg (0.5 mL/kg) massaged into the cheek, plus a feed (breast or expressed milk, formula if needed); recheck in 30–60 minutes. Gel may be repeated (up to about 6 doses in 48 hours); Below 1.0 mmol/L at any time, OR clinical signs with glucose below 2.5, OR persistent low values despite 2 gel and feed cycles: admit to the neonatal unit, give IV 10% dextrose bolus 2 mL/kg then an infusion of 60–90 mL/kg/day (glucose infusion rate about 4–6 mg/kg/min), increasing as needed; A GIR over 8 mg/kg/min suggests hyperinsulinism. Send a hypoglycaemia screen during a low (insulin, cortisol, growth hormone, ketones, FFA, lactate, ammonia); Glucagon or diazoxide for refractory cases (specialist); Prevention: early skin-to-skin, keep warm, early and frequent breastfeeding (within 1 hour), antenatal colostrum expression for diabetic mothers.",
age: "Newborns", specs: ["neo","paeds"],
keywords: ["neonatal hypoglycaemia","BAPM framework hypoglycaemia","at risk newborn glucose monitoring","operational threshold 2.0 mmol/L","dextrose gel 40% 200 mg/kg","buccal glucose gel","infant of diabetic mother hypoglycaemia","SGA hypoglycaemia","glucose infusion rate GIR","hyperinsulinism neonatal","hypoglycaemia screen neonate","10% dextrose 2 mL/kg"],
related: ["idm-child","hypo-child","preterm-child","neotherm-child","asphyxia-child","neosepsis-child","dm-pregnancy","fetal-growth-restriction","neoseizure-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">At-risk newborn (diabetic mother, SGA, preterm, beta-blocker, cold, septic): pre-feed glucose from the 2nd feed; ≥ 2.0 mmol/L is acceptable in the first 48 h; 1.0–1.9 and well → 40% dextrose gel 200 mg/kg + feed, recheck; &lt; 1.0, or signs with &lt; 2.5, or failure after 2 cycles → IV 10% dextrose 2 mL/kg then infusion; GIR &gt; 8 suggests hyperinsulinism.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Check</h4><p>At-risk babies.</p></div>
<div><h4>OK</h4><p>≥ 2.0 (≤ 48 h).</p></div>
<div><h4>1.0–1.9</h4><p>Gel + feed.</p></div>
<div><h4>&lt; 1.0</h4><p>IV dextrose.</p></div>
<div><h4>Signs</h4><p>&lt; 2.5 → IV.</p></div>
<div><h4>GIR &gt; 8</h4><p>Hyperinsulinism.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hypothermia is a common trigger in Bhutanese winters — skin-to-skin, warm rooms and early breastfeeding prevent many cases; dextrose gel can be prepared/stocked in district hospitals; confirm low meter readings with a blood gas analyser where available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, preventable cause of neonatal brain injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transitional low glucose; excess insulin, poor stores or high demand in at-risk babies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds (2.0 vs 2.6 mmol/L).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jitteriness, poor feeding, lethargy, apnoea, seizures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, hypocalcaemia, HIE, drug withdrawal.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Accurate blood glucose; hypoglycaemia screen if persistent.</li></ul>
` },

{ id: "staging", title: "Neonatal hypoglycaemia tool", html: `
<p>Enter glucose, weight and features: the tool gives the action and dextrose doses.</p>
<div class="calc" data-calc="neohypocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feed, gel, IV dextrose by threshold.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>40% dextrose gel; ${dr("dextrose")} 10% IV; ${dr("glucagon")} (refractory).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm &lt; 35 weeks: neonatal unit protocols.</li><li>Beckwith–Wiedemann: persistent hyperinsulinism.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["IDM, 3 h, glucose 1.6, well", "Gel 0.5 mL/kg + feed, recheck 30–60 min"],["Jittery, glucose 2.2", "Signs + < 2.5 → IV dextrose"],["Needs GIR 10 mg/kg/min", "Hyperinsulinism — screen, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, occipital brain injury, developmental delay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurodevelopmental follow-up after severe/symptomatic episodes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("At-risk baby, pre-feed glucose", [F.s("Value?"), F.a, F.d("< 1.0, or signs + < 2.5?"), F.b([["Yes", F.e("IV 10% dextrose")], ["No (1.0–1.9)", F.e("Gel + feed, recheck")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting meter at low values", "Inaccurate", "Lab/blood gas"],["Separating mother and baby", "Less feeding", "Skin-to-skin"],["Missing hyperinsulinism", "Brain injury", "GIR > 8"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main at-risk groups?", "IDM, SGA, preterm.")}
${qa("Intern/MO", "Gel dose?", "40% dextrose 200 mg/kg (0.5 mL/kg).")}
${qa("Specialist", "GIR suggesting hyperinsulinism?", "&gt; 8 mg/kg/min.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BAPM. Neonatal hypoglycaemia in the term infant — framework (via search summary). <a href="https://bapm.org/resources/identification-and-management-of-neonatal-hypoglycaemia-in-the-full-term-infant-birth-72-hours" target="_blank" rel="noopener">BAPM</a></li>
<li id="ref-2">Commentary on BAPM framework (Arch Dis Child) (via search summary). <a href="https://ep.bmj.com/content/early/2018/07/20/archdischild-2017-314050.info" target="_blank" rel="noopener">ADC</a></li>
<li id="ref-3">Harris DL, et al. Dextrose gel for neonatal hypoglycaemia — Sugar Babies (Lancet 2013) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24075361/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Framework scope, threshold change", "<span class='warn'>Search summary</span>", "BAPM 2017/2024"],["Exact thresholds, gel, IV, GIR", "<span class='warn'>Recalled</span>", "Check 2024 version"],["Calculator", "<span class='pass'>Tested</span>", "neohypocalc"]], "qc")}
` }
]
});
