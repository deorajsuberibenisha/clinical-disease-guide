/* Alcoholic ketoacidosis (AKA) — NEW (batch N-314, 22 Dec 2026). Related: alcohol-withdrawal, alcohol-intoxication, wernicke-encephalopathy, metabolic-acidosis, toxic-alcohol-poisoning, dka-adult, refeeding-syndrome, pancreatitis-adult, acidbase-adult, alcohol-adult. Sources (search summaries): StatPearls Alcoholic Ketoacidosis (NBK430922 — thiamine 100–200 mg before/after glucose; do not delay dextrose; BHB not detected by routine assays; BHB ↑↑↑ in AKA vs ↑ in DKA; hold dextrose if severe hypokalaemia); Merck/MSD Manual Alcoholic Ketoacidosis (D5 0.9% saline with vitamins and magnesium, K as needed; insulin only if atypical DKA or glucose > 300 mg/dL; fluids + carbohydrate faster). Mixed acid-base, associations, refeeding recalled, marked. Calculator: akacalc. */
registerPage({
id: "alcoholic-ketoacidosis",
title: "Alcoholic ketoacidosis (AKA)",
subtitle: "A high anion gap ketoacidosis in people with chronic heavy drinking after a binge, followed by vomiting and starvation (recalled). Labs (via search summary): glucose usually normal or low; β-hydroxybutyrate (BHB) markedly raised. Urine nitroprusside ketones can be falsely low because BHB dominates. Recalled: often a mixed picture with metabolic alkalosis from vomiting; alcohol level often low. Treatment (via search summary): IV 5% dextrose in 0.9% saline: dextrose plus fluid corrects faster than fluid alone. Hold dextrose if severe hypokalaemia until potassium is corrected; Thiamine 100 mg IV or more before or with dextrose, without delaying glucose; Replace potassium, magnesium and phosphate; Insulin only if diabetic ketoacidosis is possible or glucose rises above 300 mg/dL (16.7 mmol/L); Recalled: look for concurrent pancreatitis, GI bleeding, sepsis, withdrawal, toxic alcohols and hypoglycaemia; refeeding risk; recurrence common; offer alcohol services.",
age: "Adults with alcohol use disorder", specs: ["emerg","medicine"],
keywords: ["alcoholic ketoacidosis","high anion gap acidosis alcohol binge","beta-hydroxybutyrate normal glucose","urine ketones falsely low","dextrose saline thiamine","vomiting abdominal pain drinker","euglycaemic ketoacidosis alcohol","thiamine before glucose","hypophosphataemia refeeding","mixed acid-base alcohol","toxic alcohol differential","sudden death alcoholic ketoacidosis"],
related: ["alcohol-withdrawal","alcohol-intoxication","wernicke-encephalopathy","metabolic-acidosis","toxic-alcohol-poisoning","dka-adult","refeeding-syndrome","pancreatitis-adult","acidbase-adult","alcohol-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A drinker with vomiting, abdominal pain and a high anion gap acidosis but normal or low glucose has alcoholic ketoacidosis until proven otherwise — measure serum β-hydroxybutyrate (urine ketones may be falsely low), give thiamine and dextrose-saline (not insulin), replace potassium, magnesium and phosphate, and look for pancreatitis, sepsis, bleeding and toxic alcohols.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Setting</h4><p>Binge → vomiting.</p></div>
<div><h4>Glucose</h4><p>Normal/low.</p></div>
<div><h4>Ketone</h4><p>BHB high.</p></div>
<div><h4>Fluid</h4><p>Dextrose-saline.</p></div>
<div><h4>First</h4><p>Thiamine.</p></div>
<div><h4>No</h4><p>Insulin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol-related admissions are common; capillary ketone (BHB) meters, thiamine and dextrose-saline are available at district hospitals — refer to alcohol services after recovery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; can cause sudden death (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Starvation + ethanol metabolism (high NADH) → ketogenesis with BHB predominance; low insulin, high counter-regulatory hormones.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thiamine dose.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nausea, vomiting, abdominal pain, tachycardia, Kussmaul breathing, dehydration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DKA, toxic alcohols, lactic acidosis, starvation ketosis, salicylate.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>VBG, BHB, glucose, U&E, Mg, PO₄, lipase, LFT, lactate, osmolar gap, ethanol level.</li></ul>
` },

{ id: "staging", title: "AKA tool", html: `
<p>Enter labs: the tool interprets.</p>
<div class="calc" data-calc="akacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Thiamine, dextrose-saline, electrolytes.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thiamine")}; ${dr("dextrose")}; ${dr("magnesium_sulfate")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetics who drink: may be DKA — check glucose carefully.</li><li>Malnourished: refeeding risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["pH 7.1, glucose 6, BHB 6", "AKA — dextrose-saline, no insulin"],["K 2.5", "Replace K before dextrose"],["Osmolar gap high", "Exclude toxic alcohols"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Wernicke, arrhythmia, hypoglycaemia, refeeding, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Alcohol cessation support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Drinker + HAGMA", [F.s("Glucose, BHB, osmolar gap, lactate"), F.a, F.d("Glucose < 14 + BHB high?"), F.b([["Yes", F.e("AKA: thiamine + D5 saline")], ["No", F.e("DKA/toxic alcohol/lactate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on urine ketones", "Missed AKA", "Serum BHB"],["Giving insulin", "Hypoglycaemia", "Dextrose instead"],["No thiamine", "Wernicke", "Give first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Glucose in AKA?", "Normal or low.")}
${qa("Intern/MO", "Main fluid?", "5% dextrose in 0.9% saline.")}
${qa("Specialist", "Why urine ketones low?", "BHB predominance (nitroprusside detects acetoacetate).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Alcoholic ketoacidosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK430922/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MSD Manual. Alcoholic ketoacidosis (via search summary). <a href="https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcoholic-ketoacidosis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Merck Manual. Alcoholic ketoacidosis (via search summary). <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcoholic-ketoacidosis" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Labs, treatment", "<span class='warn'>Search summary</span>", "StatPearls/Merck"],["Associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "akacalc"]], "qc")}
` }
]
});
