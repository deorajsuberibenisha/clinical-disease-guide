/* Metabolic acidosis — NEW (batch N-203, 22 Dec 2026). Related: acidbase-adult, dka-adult, renal-tubular-acidosis, toxic-alcohol-poisoning, salicylate-poisoning, sepsis-adult, aki-adult, ckd-electrolytes, iv-fluid-therapy, hyperosmolar-hyperglycaemic-state. Sources (search summaries): Acid–base reviews and references (PMC11441806; StatPearls Anion gap NBK448090; StatPearls Metabolic acidosis NBK539757; UCSF Hospital Handbook acid-base algorithm; 2-Minute Medicine anion gap calculator with delta ratio; PubMed 9824071 anion gap and hypoalbuminaemia; BMC Emerg Med 8:18 lactic acidosis delta ratio; WikEM): albumin-adjusted AG = observed + 0.25 × (normal − observed albumin g/L) or 2.5 per g/dL (reference 4.0/4.4); hypoalbuminaemia masks high-AG acidosis; delta ratio detects mixed disorders — 0.8–2 or 1–2 pure, &lt; 0.4–1 concurrent normal-AG acidosis, &gt; 2 metabolic alkalosis/chronic respiratory acidosis; lactic acidosis ratio ~1.6–1.8 (ICU mean ~1.2); Winter's expected pCO2 = 1.5 × HCO3 + 8 ± 2. GOLDMARK causes, osmolar gap &gt; 10, urine AG, BICAR-ICU (bicarbonate benefit in AKI subgroup pH ≤ 7.20), KDIGO CKD bicarbonate &lt; 22 oral alkali recalled, marked. Calculator: macalc. */
registerPage({
id: "metabolic-acidosis",
title: "Metabolic acidosis",
subtitle: "Metabolic acidosis is a primary fall in bicarbonate (usually HCO3 < 22 mmol/L) with low or falling pH. Check respiratory compensation with Winter's formula (expected PaCO2 = 1.5 × HCO3 + 8 ± 2 mmHg). Calculate the anion gap (Na − [Cl + HCO3], normal about 8–12), correcting for albumin (add 2.5 per 1 g/dL, or 0.25 per 1 g/L, below normal), because low albumin hides a raised gap. High-gap causes include lactate (shock, sepsis, metformin), ketones (DKA, alcoholic, starvation), renal failure and toxins (methanol, ethylene glycol, salicylate). Use the osmolar gap for toxic alcohols. Normal-gap (hyperchloraemic) causes include diarrhoea, renal tubular acidosis, excess saline, ureteric diversion and carbonic anhydrase inhibitors (urine anion gap helps). In a high-gap acidosis, the delta ratio (ΔAG/ΔHCO3) detects a coexisting normal-gap acidosis (< 1) or metabolic alkalosis (> 2). Treat the cause. IV sodium bicarbonate is reserved for severe acidaemia (pH < 7.1–7.2) with AKI, hyperkalaemia, normal-gap bicarbonate loss or specific poisonings, and oral alkali for CKD acidosis.",
age: "All ages", specs: ["medicine","emerg","neph","picu"],
keywords: ["metabolic acidosis","anion gap","albumin corrected anion gap","delta ratio","Winter's formula","lactic acidosis","high anion gap metabolic acidosis","normal anion gap acidosis","hyperchloraemic acidosis","osmolar gap","sodium bicarbonate","urine anion gap"],
related: ["acidbase-adult","dka-adult","renal-tubular-acidosis","toxic-alcohol-poisoning","salicylate-poisoning","sepsis-adult","aki-adult","ckd-electrolytes","iv-fluid-therapy","hyperosmolar-hyperglycaemic-state"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Correct AG for albumin — low albumin hides high-AG acidosis;${r(1,2)} delta ratio detects mixed disorders;${r(2,3)} Winter's: expected pCO₂ = 1.5 × HCO₃ + 8 ± 2.${r(4)}</p>
<div class="glance">
<div><h4>Step 1</h4><p>pH, HCO₃.</p></div>
<div><h4>Step 2</h4><p>Winter's.</p></div>
<div><h4>Step 3</h4><p>AG (albumin).</p></div>
<div><h4>High AG</h4><p>Lactate, ketones, toxins.</p></div>
<div><h4>Normal AG</h4><p>Diarrhoea, RTA.</p></div>
<div><h4>Treat</h4><p>The cause.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Health Service Standard 2019 laboratory list does not name blood gas analysis, so check what your hospital has; calculate the anion gap from routine sodium, chloride and bicarbonate where gases are unavailable ${LB.loc()}. Ask about home-brewed alcohol (methanol risk) and metformin use ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in sepsis, DKA, AKI, diarrhoea; severity predicts mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acid gain (unmeasured anions → high AG) or bicarbonate loss (chloride retained → normal AG); compensation by hyperventilation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>AG normal range by analyser; bicarbonate therapy thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Kussmaul breathing, vomiting, confusion, hypotension, arrhythmias; features of cause.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Causes: GOLDMARK (glycols, oxoproline, L-/D-lactate, methanol, aspirin, renal failure, ketoacidosis); normal AG: diarrhoea, RTA, saline, Addison, ileal conduit.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG/VBG, U&E, chloride, albumin, glucose, ketones, lactate.</li><li>Serum osmolality (osmolar gap), salicylate, paracetamol, CK.</li><li>Urine pH/anion gap for normal-AG acidosis.</li></ul>
` },

{ id: "staging", title: "Acid–base tool", html: `
<p>Enter values: the tool computes AG (albumin-corrected), Winter's and delta ratio.</p>
<div class="calc" data-calc="macalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause: fluids/antibiotics (sepsis), insulin (DKA), dialysis (AKI, toxic alcohols, metformin), fomepizole/ethanol (methanol).</li><li>Sodium bicarbonate: severe acidaemia with AKI, hyperkalaemia, bicarbonate-loss acidosis, TCA/salicylate poisoning.</li><li>CKD: oral sodium bicarbonate if HCO₃ &lt; 22.</li><li>Avoid excess 0.9% saline; use balanced crystalloids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sodium_bicarbonate")}; ${dr("ringer_lactate")}; ${dr("insulin_soluble")}; ${dr("thiamine")}; fomepizole (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: gastroenteritis, DKA, inborn errors.</li><li>Pregnancy: normal HCO₃ lower (~20).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AG 26, osmolar gap 30, blurred vision", "Methanol — fomepizole/ethanol, dialysis"],["Normal AG after 6 L saline", "Hyperchloraemic — switch to balanced fluid"],["Albumin 20 g/L, AG 12", "Corrected AG ~17 — high"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, reduced cardiac contractility, hyperkalaemia, bone disease (chronic).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat gas; monitor potassium during correction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low HCO₃, low pH", [F.s("Winter's; albumin-corrected AG"), F.a, F.d("AG high?"), F.b([["Yes", F.e("Lactate, ketones, renal, toxins; delta ratio")], ["No", F.e("GI vs renal loss: urine AG")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring albumin", "Missed high AG", "Correct AG"],["Routine bicarbonate in lactic acidosis", "No benefit", "Treat cause"],["Missing osmolar gap", "Missed toxic alcohol", "Measure osmolality"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anion gap formula?", "Na − (Cl + HCO₃).")}
${qa("Intern/MO", "Winter's formula?", "Expected pCO₂ = 1.5 × HCO₃ + 8 ± 2.")}
${qa("Specialist", "Delta ratio &gt; 2 means?", "Coexisting metabolic alkalosis (or chronic respiratory acidosis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Anion gap (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK448090/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Anion gap and hypoalbuminemia (PubMed 9824071) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/9824071/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Delta ratio in lactic acidosis (BMC Emerg Med) (via search summary). <a href="https://link.springer.com/article/10.1186/1471-227X-8-18" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-4">UCSF Hospital Handbook. Acid–base algorithm (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/1251" target="_blank" rel="noopener">UCSF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AG albumin correction, delta ratio, Winter's", "<span class='warn'>Search summary</span>", "StatPearls/UCSF/reviews"],["Bicarbonate indications, BICAR-ICU", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "macalc"]], "qc")}
` }
]
});
