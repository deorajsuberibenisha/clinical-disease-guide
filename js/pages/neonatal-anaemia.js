/* Neonatal anaemia and anaemia of prematurity — NEW (batch N-258, 22 Dec 2026). Related: preterm-child, neojaundice-child, rhiso-preg, g6pd-deficiency, haemolytic-anaemia, birth-injury, neoshock-child, anaemia-child, rop-child, neonatal-polycythaemia. Sources: no search run for this topic this batch — content recalled from NICE NG24 blood transfusion (2015), BSH guideline on transfusion for fetuses, neonates and older children (New et al., 2016), TOP trial (Kirpalani, NEJM 2020) and ETTNO (Franz, JAMA 2020), ESPGHAN enteral nutrition for preterm infants 2022 (iron 2–3 mg/kg/day), WHO delayed cord clamping guidance, marked. Calculator: neoanaemiacalc. */
registerPage({
id: "neonatal-anaemia",
title: "Neonatal anaemia and anaemia of prematurity",
subtitle: "Normal term cord Hb is 140–200 g/L. Physiological nadir: term about 100–110 g/L at 8–12 weeks; preterm earlier and lower, about 70–90 g/L at 4–8 weeks (anaemia of prematurity: low EPO, rapid growth, phlebotomy losses). Causes by mechanism: Blood loss: fetomaternal haemorrhage (Kleihauer), twin-to-twin transfusion, placental abruption or praevia, cord accidents, subgaleal haemorrhage (life-threatening: boggy scalp swelling crossing sutures), IVH, liver or spleen injury, iatrogenic sampling; Haemolysis: Rh or ABO isoimmunisation (positive DAT), G6PD deficiency (common in South Asia), hereditary spherocytosis, infection (CMV, toxoplasma, syphilis, sepsis); Reduced production: anaemia of prematurity, congenital infection (parvovirus), Diamond–Blackfan anaemia; Assessment: FBC, reticulocytes, blood film, blood group and DAT, bilirubin, Kleihauer test on mother's blood; G6PD; ultrasound head if bleeding. Acute severe anaemia or shock from blood loss: O-negative blood 10–20 mL/kg urgently (emergency uncrossmatched), plus volume. Transfusion thresholds in preterm babies: restrictive thresholds are safe (TOP and ETTNO trials, 2020). Example thresholds by postnatal week and respiratory support: week 1, Hb 100–110 g/L if on support or 70–100 if not, falling to 70–85 later (NICE NG24, BSH 2016). Give 15 mL/kg (up to 20) packed red cells over 3–4 hours. Prevention: Delayed cord clamping (at least 30–60 seconds; cord milking in some settings); Minimise phlebotomy; Iron supplementation for preterm babies from 2–6 weeks (2–3 mg/kg/day until 6–12 months); EPO (not routinely recommended; ROP concerns);",
age: "Newborns and infants", specs: ["neo","paeds"],
keywords: ["neonatal anaemia","anaemia of prematurity","physiological nadir infant","fetomaternal haemorrhage Kleihauer","subgaleal haemorrhage","neonatal haemolysis DAT","G6PD deficiency newborn","preterm transfusion threshold TOP ETTNO","packed red cells 15 mL/kg","delayed cord clamping anaemia","iron supplementation preterm","neonatal blood loss shock"],
related: ["preterm-child","neojaundice-child","rhiso-preg","g6pd-deficiency","haemolytic-anaemia","birth-injury","neoshock-child","anaemia-child","rop-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Newborn pallor: think blood loss (fetomaternal, twin, subgaleal), haemolysis (Rh/ABO with positive DAT, G6PD) or low production (prematurity, infection); FBC, retics, DAT, bilirubin, Kleihauer; shock → O-negative blood 10–20 mL/kg; preterm babies can safely use restrictive transfusion thresholds; prevent with delayed cord clamping, less phlebotomy and iron supplements.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Loss</h4><p>Kleihauer, subgaleal.</p></div>
<div><h4>Haemolysis</h4><p>DAT, G6PD.</p></div>
<div><h4>Preterm</h4><p>Low EPO.</p></div>
<div><h4>Shock</h4><p>O-neg 10–20 mL/kg.</p></div>
<div><h4>Threshold</h4><p>Restrictive.</p></div>
<div><h4>Prevent</h4><p>Delay clamping, iron.</p></div>
</div>
${box("bt", "Bhutan note", `<p>G6PD deficiency and ABO incompatibility are important causes of neonatal haemolysis in Bhutan; delayed cord clamping costs nothing and reduces anaemia; start iron for preterm infants at discharge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in sick and preterm newborns ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shift from fetal to adult Hb; EPO suppression after birth; losses.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact preterm thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pallor, tachycardia, poor feeding, apnoea, shock, jaundice (haemolysis).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shock from sepsis, cyanotic heart disease, polycythaemia (plethora).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, retics, film, DAT, group, bilirubin, Kleihauer, G6PD.</li></ul>
` },

{ id: "staging", title: "Neonatal anaemia tool", html: `
<p>Enter Hb, age and support: the tool interprets and gives transfusion volume.</p>
<div class="calc" data-calc="neoanaemiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; transfuse by threshold.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Packed red cells; ${dr("ferrous")} (iron supplement); ${dr("vitamin_k")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hydrops: exchange transfusion.</li><li>Jehovah's Witness families: early planning.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pale shocked newborn, Hb 80, Kleihauer positive", "Fetomaternal bleed — O-neg 20 mL/kg"],["Boggy scalp after vacuum, falling Hb", "Subgaleal — urgent volume, blood"],["30-week baby, Hb 85, room air, week 4", "Restrictive — observe, iron"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shock, heart failure, poor growth, apnoea.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb at 4–8 weeks; iron to 6–12 months in preterm babies.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonatal anaemia", [F.s("Retics, DAT, bilirubin"), F.a, F.d("High retics?"), F.b([["Yes", F.e("Loss or haemolysis")], ["No", F.e("Underproduction (prematurity, infection)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing subgaleal bleed", "Death", "Examine scalp"],["Liberal transfusion", "No benefit", "Restrictive thresholds"],["Over-sampling", "Iatrogenic anaemia", "Minimise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preterm nadir timing?", "4–8 weeks.")}
${qa("Intern/MO", "Transfusion volume?", "15 mL/kg.")}
${qa("Specialist", "Trials supporting restrictive?", "TOP, ETTNO.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">New HV, et al. BSH neonatal transfusion guideline (2016) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/27265946/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NICE NG24. Blood transfusion (recalled). <a href="https://www.nice.org.uk/guidance/ng24" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Kirpalani H, et al. TOP trial (NEJM 2020) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2020248" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, thresholds, prevention", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "neoanaemiacalc"]], "qc")}
` }
]
});
