/* Metabolic alkalosis — NEW (batch N-208, 22 Dec 2026). Related: acidbase-adult, metabolic-acidosis, potassium-adult, gitelman-bartter, primary-aldosteronism, gastric-outlet-obstruction, pyloric-stenosis, cyclical-vomiting, hf-adult, eating-disorders. Sources (search summaries): Merck/MSD Manual Professional, Metabolic alkalosis (nephrology and endocrine/metabolic sections; print versions; legacy Merck mmpe): urinary Cl &lt; 20 mEq/L chloride-responsive, &gt; 20 chloride-unresponsive; urinary K &gt; 30 mEq/day normotensive → diuretic abuse, Bartter, Gitelman; hypertensive → hyperaldosteronism/mineralocorticoid excess; chloride-responsive mainly volume depletion from vomiting/NG suction and diuretics; chloride-unresponsive attributed to increased aldosterone effect; treat chloride-responsive with IV 0.9% saline; chloride-unresponsive rarely respond to rehydration, correct hyperaldosteronism with potassium and/or potassium-sparing diuretics; acetazolamide 250–375 mg once or twice daily increases bicarbonate excretion but increases K and phosphate loss — volume-overloaded diuretic alkalosis and post-hypercapnic alkalosis. Compensation 0.7 mmHg per mmol/L, generation/maintenance model, symptoms, HCl/dialysis for severe recalled, marked. Calculator: malkcalc. */
registerPage({
id: "metabolic-alkalosis",
title: "Metabolic alkalosis",
subtitle: "Metabolic alkalosis is a primary rise in serum bicarbonate (> 28 mmol/L) with raised pH. It needs a generating process (H+ loss from vomiting or nasogastric suction, diuretics, alkali load) and a maintaining factor (volume or chloride depletion, hypokalaemia, mineralocorticoid excess) that stops the kidney excreting bicarbonate. Expected respiratory compensation: PaCO2 rises about 0.7 mmHg per 1 mmol/L rise in HCO3 (rarely above 55 mmHg). Urine chloride separates the types. Chloride-responsive (urine Cl < 20 mmol/L): vomiting, NG suction, prior diuretics, post-hypercapnia, chloride-losing diarrhoea and cystic fibrosis. Chloride-unresponsive (urine Cl > 20 mmol/L): with hypertension, primary hyperaldosteronism, Cushing's, renal artery stenosis or liquorice; with normal BP, current diuretics, Bartter/Gitelman or severe hypokalaemia. Symptoms come from the cause and from hypokalaemia: weakness, arrhythmia, cramps, confusion, tetany (low ionised calcium), and hypoventilation in severe cases. Treatment: correct the cause. Give IV 0.9% saline and potassium chloride for chloride-responsive alkalosis, and stop or reduce diuretics. Use acetazolamide for volume-overloaded or post-hypercapnic patients, and potassium-sparing diuretics or treatment of the endocrine cause for mineralocorticoid excess. Rarely, dilute HCl or dialysis is used for life-threatening alkalaemia (pH > 7.6).",
age: "All ages", specs: ["medicine","neph","emerg"],
keywords: ["metabolic alkalosis","urine chloride","chloride-responsive alkalosis","vomiting alkalosis","diuretic alkalosis","contraction alkalosis","hypokalaemic alkalosis","hyperaldosteronism alkalosis","acetazolamide","post-hypercapnic alkalosis","Bartter Gitelman","high bicarbonate"],
related: ["acidbase-adult","metabolic-acidosis","potassium-adult","gitelman-bartter","primary-aldosteronism","gastric-outlet-obstruction","pyloric-stenosis","cyclical-vomiting","hf-adult","eating-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Urine chloride &lt; 20 = chloride-responsive (vomiting, NG suction, prior diuretics) → IV 0.9% saline;${r(1)} urine Cl &gt; 20 + hypertension → mineralocorticoid excess; normotensive → current diuretics, Bartter/Gitelman;${r(1)} acetazolamide for overload or post-hypercapnic alkalosis.${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>HCO₃ &gt; 28.</p></div>
<div><h4>Key test</h4><p>Urine Cl.</p></div>
<div><h4>&lt; 20</h4><p>Saline.</p></div>
<div><h4>&gt; 20</h4><p>Check BP.</p></div>
<div><h4>Always</h4><p>Replace K⁺.</p></div>
<div><h4>Overload</h4><p>Acetazolamide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prolonged vomiting (gastric outlet obstruction from peptic disease or gastric cancer) and diuretic use are the common causes; urine chloride may not be available — volume status and potassium guide treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest acid–base disorder in hospitalised patients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Generation (H⁺ loss, alkali gain) + maintenance (low effective volume, chloride depletion, hypokalaemia, aldosterone).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for acetazolamide use.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually from cause; weakness, cramps, paraesthesia, tetany, arrhythmia, confusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chronic respiratory acidosis with compensatory high HCO₃ (pH low), mixed disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG/VBG, U&E (K⁺), chloride, magnesium.</li><li>Urine chloride and potassium.</li><li>Renin/aldosterone if hypertensive and urine Cl high.</li></ul>
` },

{ id: "staging", title: "Alkalosis tool", html: `
<p>Enter values: the tool classifies and suggests treatment.</p>
<div class="calc" data-calc="malkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Chloride-responsive: IV 0.9% saline + KCl; antiemetics/PPI for NG losses.${r(1)}</li><li>Diuretic-related: reduce diuretic, KCl, add spironolactone/amiloride, or acetazolamide if overloaded.${r(1)}</li><li>Mineralocorticoid excess: spironolactone, treat cause.</li><li>Correct magnesium.</li><li>Severe (pH &gt; 7.6): ICU; consider HCl or dialysis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("kcl")}; ${dr("acetazolamide")}; ${dr("spironolactone")}; ${dr("omeprazole")}; 0.9% saline (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: pyloric stenosis (hypochloraemic hypokalaemic alkalosis).</li><li>Eating disorders: covert vomiting/diuretics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Vomiting, HCO₃ 40, K⁺ 2.6", "Saline + KCl"],["COPD after intubation, HCO₃ 38", "Post-hypercapnic — acetazolamide"],["Hypertension, low K⁺, urine Cl 60", "Primary aldosteronism work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmias, hypoventilation, seizures, tetany.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck electrolytes; address cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High HCO₃ and pH", [F.s("Urine chloride"), F.a, F.d("&lt; 20 mmol/L?"), F.b([["Yes", F.e("Saline + KCl")], ["No", F.e("BP high → aldosterone; normal → diuretic/Bartter")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring hypokalaemia", "Persistent alkalosis", "Replace KCl"],["Saline in mineralocorticoid excess", "Worsens BP", "Check urine Cl/BP"],["Missing covert vomiting", "Recurrence", "Urine Cl low"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key test?", "Urine chloride.")}
${qa("Intern/MO", "Treatment of vomiting alkalosis?", "IV 0.9% saline + KCl.")}
${qa("Specialist", "Expected PaCO₂ rise?", "~0.7 mmHg per 1 mmol/L HCO₃ rise.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Metabolic alkalosis (via search summary). <a href="https://www.msdmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-alkalosis" target="_blank" rel="noopener">MSD Manual</a></li>
<li id="ref-2">Merck Manual Professional. Metabolic alkalosis (via search summary). <a href="https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-alkalosis" target="_blank" rel="noopener">Merck Manual</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Urine Cl classification, causes, saline, acetazolamide", "<span class='warn'>Search summary</span>", "Merck/MSD"],["Compensation formula, severe management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "malkcalc"]], "qc")}
` }
]
});
