/* Parenteral nutrition (PN) in adults — NEW (batch N-265, 22 Dec 2026). Related: nutrition-adult, enteral-tube-feeding, short-bowel-syndrome, refeeding-syndrome, central-venous-catheter, central-line-infection, malnutrition-older, iv-fluid-therapy, inpatient-hyperglycaemia, abdominal-wall-child. Sources: no search run for this topic this batch — content recalled from NICE CG32 Nutrition support for adults (2006, updated 2017), ESPEN guidelines on home PN (2020) and clinical nutrition in the ICU (2019/2023), ASPEN/SCCM critical care nutrition guidelines (2016/2022), NICE refeeding criteria, marked. Calculator: pncalc. */
registerPage({
id: "parenteral-nutrition",
title: "Parenteral nutrition (PN) in adults",
subtitle: "IV feeding when the gut cannot be used or cannot meet needs. Indications: intestinal failure (short bowel, high-output fistula, obstruction, severe dysmotility), prolonged ileus, severe mucositis, or failure of enteral nutrition. \"If the gut works, use it\": enteral nutrition is preferred (cheaper, fewer infections). When to start (ESPEN/ASPEN, NICE CG32): Malnourished or high-risk patients unable to meet needs enterally within 3–7 days; Well-nourished ICU patients: consider supplemental PN after about 1 week if enteral intake is inadequate (ESPEN: earlier, 3–7 days, in severe malnutrition); Requirements (stable adults): Energy 25–30 kcal/kg/day (start at 10–20 kcal/kg/day if refeeding risk); Protein 0.8–1.5 g/kg/day (1.3–2 g/kg/day in critical illness or burns); Fluid 30–35 mL/kg/day; Sodium and potassium about 1 mmol/kg/day each; Glucose not over 4–5 mg/kg/min; Lipid 1–1.5 g/kg/day; Daily vitamins and trace elements; Access: central venous catheter (PICC, tunnelled line, or dedicated lumen) because of high osmolarity. Peripheral PN only if under about 850–900 mOsm/L and short-term. Refeeding syndrome risk (NICE): BMI under 16, weight loss over 15% in 3–6 months, little intake for over 10 days, or low K/PO₄/Mg before feeding. Give thiamine before starting, start slowly, and replace phosphate, potassium and magnesium. Monitoring: Daily: weight, fluid balance, glucose (every 4–6 hours initially), U&E, phosphate, magnesium (daily until stable, then 2–3 times a week); Weekly: LFT, calcium, FBC, triglycerides; Periodically: zinc, copper, selenium, vitamins, bone health (long-term); Complications: Catheter-related bloodstream infection (fever or rigors on connecting PN: blood cultures from the line and peripherally). Aseptic technique; dedicated lumen; Line thrombosis or occlusion; pneumothorax at insertion; Hyperglycaemia (insulin), hypoglycaemia on abrupt stopping, refeeding syndrome, electrolyte imbalance, fluid overload; PN-associated liver disease (steatosis, cholestasis): reduce lipid or use fish-oil lipids, cycle PN, encourage some enteral intake; Metabolic bone disease;",
age: "Adults (neonatal/paediatric PN is specialist)", specs: ["gi","medicine"],
keywords: ["parenteral nutrition","TPN indications","intestinal failure","PN energy protein requirements","refeeding syndrome PN","central line PN","peripheral parenteral nutrition osmolarity","PN monitoring","catheter related bloodstream infection PN","PN associated liver disease","NICE CG32 nutrition support","ESPEN ICU nutrition"],
related: ["nutrition-adult","enteral-tube-feeding","short-bowel-syndrome","refeeding-syndrome","central-venous-catheter","central-line-infection","iv-fluid-therapy","inpatient-hyperglycaemia","abdominal-wall-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use PN only when the gut cannot be used or is insufficient (expected &gt; 5–7 days); prescribe ~25–30 kcal/kg, protein 0.8–1.5 g/kg (more if critically ill), fluid 30–35 mL/kg; start low (10–20 kcal/kg) with thiamine and electrolyte replacement if refeeding risk; give via a dedicated central line; monitor glucose, electrolytes, phosphate and LFT; suspect line sepsis with fever.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Prefer</h4><p>Enteral.</p></div>
<div><h4>Energy</h4><p>25–30 kcal/kg.</p></div>
<div><h4>Protein</h4><p>0.8–1.5 g/kg.</p></div>
<div><h4>Refeeding</h4><p>Start low.</p></div>
<div><h4>Access</h4><p>Central line.</p></div>
<div><h4>Fever</h4><p>Line sepsis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Commercial 3-in-1 PN bags are available mainly at JDWNRH surgical and ICU units; elsewhere prioritise enteral feeding (nasogastric or nasojejunal) — PN needs aseptic line care, daily electrolytes and phosphate monitoring ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Life-saving in intestinal failure, risky if misused ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bypasses gut: loss of gut barrier and trophic effects; metabolic load on liver.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of PN in ICU (early vs late).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indication assessment: gut function, nutrition status, expected duration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Enteral routes: NG, NJ, PEG/PEJ.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline U&amp;E, PO₄, Mg, LFT, glucose, TG, FBC, weight.</li></ul>
` },

{ id: "staging", title: "PN requirement tool", html: `
<p>Enter weight and risk: the tool estimates daily requirements.</p>
<div class="calc" data-calc="pncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nutrition team, gradual build-up, monitoring.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>PN bag (glucose, amino acids, lipid); ${dr("thiamine")}; electrolyte replacement; insulin if hyperglycaemic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Renal/liver failure: adjust protein and fluid.</li><li>Home PN: specialist intestinal failure units.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BMI 15, no intake 2 weeks, needs PN", "10 kcal/kg, thiamine, K/PO₄/Mg replacement"],["Rigors when PN connected", "Line sepsis — cultures, antibiotics, consider line removal"],["Rising ALP/bilirubin on long PN", "PNALD — reduce lipid, cycle, enteral trophic feeds"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Line sepsis, thrombosis, metabolic derangement, liver disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily review until stable; wean as enteral intake rises.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nutrition support needed", [F.s("Gut functional and accessible?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Enteral feeding")], ["No", F.e("PN via central line")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["PN when gut works", "Infection, cost", "Enteral first"],["Full calories in refeeding risk", "Refeeding syndrome", "Start low"],["Using PN lumen for bloods/drugs", "Line infection", "Dedicated lumen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main principle?", "If the gut works, use it.")}
${qa("Intern/MO", "Refeeding starting energy?", "10–20 kcal/kg/day.")}
${qa("Specialist", "Max glucose infusion?", "4–5 mg/kg/min.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG32. Nutrition support for adults (recalled, not searched). <a href="https://www.nice.org.uk/guidance/cg32" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Singer P, et al. ESPEN guideline on clinical nutrition in the ICU (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30348463/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Pironi L, et al. ESPEN guideline on home parenteral nutrition (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32359933/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, requirements, monitoring", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pncalc"]], "qc")}
` }
]
});
