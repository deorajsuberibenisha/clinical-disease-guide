/* Enteral tube feeding (nasogastric and gastrostomy) — NEW (batch N-142, 22 Dec 2026). Related: nutrition-adult, sam-child, stroke-adult, palliative-care, dementia-adult, magnesium-adult, potassium-adult, mnd-adult. Sources (search summaries): NPSA Patient Safety Alert 2011/PSA002 and NICE nutrition support (aspiration + pH ≤ 5.5 first, X-ray if no aspirate/unclear; repeat after vomiting, coughing, displacement, new breathing problems); NIHR evidence alert; HSSIB investigation (pH strips potentially unreliable; X-ray misreading commonest cause of errors); BAPEN NG safety position paper; 46–54% need X-ray. Refeeding regimen (NICE CG32/2017 update: start ≤ 10 kcal/kg/day in high risk) — not found in search, marked expert. Calculator: ngcheck. */
registerPage({
id: "enteral-tube-feeding",
title: "Enteral tube feeding (nasogastric and gastrostomy)",
subtitle: "Confirm nasogastric tube position before every use: aspirate pH ≤ 5.5 means stomach; if no aspirate or pH > 5.5, get a chest X-ray read by a trained person. Start feeds slowly in people at refeeding risk and check phosphate, potassium and magnesium.",
age: "Adults and children", specs: ["medicine","surg","gi"],
keywords: ["nasogastric tube","NG tube","enteral feeding","PEG","gastrostomy","tube feeding","NG tube placement pH","refeeding syndrome"],
related:["nutrition-adult","sam-child","stroke-adult","palliative-care","dementia-adult","magnesium-adult","potassium-adult","mnd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Check NG position by <b>aspirate pH ≤ 5.5</b>; if not obtainable or &gt; 5.5, chest X-ray. Repeat checks after vomiting, coughing or new breathing problems.${r(1,2)} Never use auscultation ("whoosh test") ${LB.exp()}.</p>
<div class="glance">
<div><h4>pH ≤ 5.5</h4><p>Stomach.</p></div>
<div><h4>X-ray</h4><p>If not.</p></div>
<div><h4>No whoosh</h4><p>Unsafe test.</p></div>
<div><h4>Refeeding</h4><p>Start slow.</p></div>
<div><h4>PO₄, K, Mg</h4><p>Monitor.</p></div>
<div><h4>Head up</h4><p>30–45°.</p></div>
</div>
${box("bt", "Bhutan note", `<p>pH strips may not be stocked at every hospital; if pH testing is not possible, X-ray confirmation is needed before first use ${LB.loc()}. Home-blended feeds are common for long-term tube-fed patients — dietitian guidance on consistency and hygiene ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Routes", html: `
${tbl(["Route", "Use"], [["Nasogastric", "Short term (&lt; 4–6 weeks)"],["Nasojejunal", "Gastric stasis, pancreatitis"],["Gastrostomy (PEG/RIG)", "Long term — stroke, MND, head and neck cancer"],["Jejunostomy", "Post-operative, gastric outlet problems"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Misplaced NG tubes in the lung cause pneumonia and death when feeds are given; refeeding after starvation shifts phosphate, potassium and magnesium into cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>pH strips are potentially unreliable and harder to read than assumed;${r(3)} antacids/PPIs can raise gastric pH (false "not stomach"); oesophageal placement can give false reassurance.${r(2)}</p>
` },

{ id: "presentation", title: "Indications", html: `
<ul><li>Unsafe swallow (stroke, MND, head and neck cancer), reduced consciousness, inadequate oral intake with functional gut.</li><li>Ethical review in advanced dementia — tube feeding does not prolong life or prevent aspiration ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Refeeding risk", html: `
${tbl(["High risk if", "Note"], [["BMI &lt; 16, or weight loss &gt; 15% in 3–6 months, or little intake &gt; 10 days", "NICE criteria (marked)"],["Low K/PO₄/Mg before feeding", "High risk"],["Alcohol misuse, chemotherapy, insulin, diuretics, antacids", "Additional"]])}
` },

{ id: "invest", title: "Monitoring", html: `
<ul><li>Daily U&amp;E, PO₄, Mg for first 3–5 days in at-risk patients ${LB.exp()}.</li><li>Weight, glucose, fluid balance, tube position marker each shift.</li></ul>
` },

{ id: "staging", title: "NG check tool", html: `
<p>Enter the check result: the tool says whether feeding is safe and the refeeding start rate (NPSA/NICE; refeeding rates expert).</p>
<div class="calc" data-calc="ngcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Measure NEX (nose–ear–xiphisternum), insert, record external length.</li><li>Confirm position before first use and each use.${r(1)}</li><li>High refeeding risk: start ≤ 10 kcal/kg/day, increase over 4–7 days; thiamine before feeding ${LB.exp()}.</li><li>Flush with water to prevent blockage; give drugs as liquids, separately.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("thiamine")} before feeding in at-risk patients; phosphate/potassium/magnesium replacement per levels ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: NG pH confirmation same principle; neonates use specific charts.</li><li>Ventilated patients: pH unreliable on PPIs — X-ray more often.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["NG aspirate pH 6.5, patient on omeprazole", "X-ray before feeding"],["Stroke patient coughing during feed", "Stop; re-check position; chest exam"],["Malnourished alcohol user, BMI 15", "Thiamine; feed at 10 kcal/kg; daily PO₄"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misplacement (pneumonia, pneumothorax), aspiration, refeeding syndrome, diarrhoea, tube blockage, PEG site infection/buried bumper.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dietitian review; long-term gastrostomy care plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Before using NG tube", [F.s("Aspirate"), F.a, F.d("pH ≤ 5.5?"), F.b([["Yes", F.e("Safe to use")], ["No/no aspirate", F.e("Chest X-ray read by trained person")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Whoosh test", "Lung placement missed", "pH/X-ray only"],["Full feeds in starved patient", "Refeeding death", "Start low"],["Misreading X-ray", "Commonest error", "Trained reader, documented"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Safe pH threshold?", "≤ 5.5.")}
${qa("Intern/MO", "No aspirate obtained?", "Chest X-ray.")}
${qa("Specialist", "Key refeeding electrolyte?", "Phosphate (also K, Mg).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NPSA Patient Safety Alert NPSA/2011/PSA002; NICE nutrition support guidance (via NIHR alert summary). <a href="https://evidence.nihr.ac.uk/alert/simple-bedside-check-for-nasogastric-tube-positioning-is-cost-effective-and-prevents-deaths" target="_blank" rel="noopener">nihr.ac.uk</a></li>
<li id="ref-2">BAPEN. A position paper on nasogastric tube safety (via search summary). <a href="https://www.bapen.org.uk/pdfs/ngsig/a-position-paper-on-nasogastric-tube-safety-v2.pdf" target="_blank" rel="noopener">bapen.org.uk</a></li>
<li id="ref-3">HSSIB. Placement of nasogastric tubes — investigation report (via search summary). <a href="https://www.hssib.org.uk/patient-safety-investigations/placement-of-nasogastric-tubes/investigation-report/" target="_blank" rel="noopener">hssib.org.uk</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NPSA/NICE/HSSIB", "<span class='warn'>Search summary</span>", "Placement"],["Refeeding criteria/rates", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ngcheck"]], "qc")}
` }
]
});
