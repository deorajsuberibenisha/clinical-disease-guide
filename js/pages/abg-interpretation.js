/* Blood gas interpretation (ABG and VBG) — NEW (batch N-217, 22 Dec 2026). Related: metabolic-acidosis, metabolic-alkalosis, renal-tubular-acidosis, dka-adult, copd-adult, non-invasive-ventilation, metformin-lactic-acidosis, toxic-alcohol-poisoning, salicylate-poisoning, sepsis-adult. Sources (search summaries): Blood gas interpretation resources (Habib et al. S Afr Fam Pract 2025 primary care ABG review scielo safp v67n1/39 and PMC12067511; LITFL acid-base disorders / blood gas interpretation; University of Washington MED 610 ABG primer (Luks); ATS Kaufman ABG interpretation; Gangwar/Bhatti slides; PICU slides): stepwise approach, confirm arterial sample; AG = Na − (Cl + HCO3), normal 12 ± 4; albumin correction +0.25 × (40 − albumin g/L) (or 2.5 per 1 g/dL); delta ratio (AG − 12)/(24 − HCO3): &lt; 0.4 pure NAGMA, 0.4–0.8 mixed, 0.8–2.0 pure HAGMA (Kaufman 1–2); Winter's formula 1.5 × HCO3 + 8 ± 2; VBG practical alternative, less precise for oxygenation/ventilation, valuable for pH and HCO3. Compensation rules for other disorders, causes, A–a gradient, unit conversion recalled, marked. Calculator: abgcalc. */
registerPage({
id: "abg-interpretation",
title: "Blood gas interpretation (ABG and VBG)",
subtitle: "Blood gases give pH, PaCO₂, HCO₃⁻, base excess, PaO₂, lactate and electrolytes. Stepwise approach: Clinical context; check the sample (arterial vs venous) and internal consistency; Oxygenation: PaO₂ against FiO₂ (P/F ratio; A–a gradient); pH: acidaemia < 7.35, alkalaemia > 7.45; Primary process: respiratory (PaCO₂) or metabolic (HCO₃⁻); Compensation. Metabolic acidosis, Winter's formula: expected PaCO₂ (mmHg) = 1.5 × HCO₃⁻ + 8 ± 2; higher means additional respiratory acidosis, lower means respiratory alkalosis. Metabolic alkalosis: PaCO₂ rises about 0.7 per 1 mmol/L HCO₃⁻. Respiratory acidosis: HCO₃⁻ rises 1 (acute) or 3.5–4 (chronic) per 10 mmHg PaCO₂. Respiratory alkalosis: HCO₃⁻ falls 2 (acute) or 5 (chronic); Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻), normal about 12 ± 4. Correct for albumin: add 0.25 × (40 − albumin g/L); If high anion gap: the delta ratio = (AG − 12)/(24 − HCO₃⁻): < 0.4 pure normal-anion-gap acidosis; 0.4–0.8 mixed; 0.8–2 pure high-anion-gap acidosis; > 2 with coexisting metabolic alkalosis. Also the osmolar gap (toxic alcohols); Synthesise the diagnosis and cause; High anion gap causes are lactate, ketones (DKA, alcoholic, starvation), renal failure, and toxins (methanol, ethylene glycol, salicylate, metformin). Normal anion gap: GI bicarbonate loss (diarrhoea), renal tubular acidosis, saline infusion, acetazolamide. Venous blood gas is acceptable for pH, HCO₃⁻, lactate and electrolytes in most stable patients, but not for oxygenation, and VBG PCO₂ is useful only to screen out hypercapnia. Convert units: kPa × 7.5 = mmHg.",
age: "All ages", specs: ["medicine","emerg"],
keywords: ["arterial blood gas","ABG interpretation","venous blood gas","acid base","anion gap","delta ratio","Winter's formula","metabolic acidosis compensation","respiratory acidosis","A-a gradient","base excess","osmolar gap"],
related: ["metabolic-acidosis","metabolic-alkalosis","renal-tubular-acidosis","dka-adult","copd-adult","non-invasive-ventilation","metformin-lactic-acidosis","toxic-alcohol-poisoning","salicylate-poisoning","sepsis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Stepwise: oxygenation → pH → primary process → compensation (Winter's 1.5 × HCO₃⁻ + 8 ± 2) → anion gap (12 ± 4, correct for albumin) → delta ratio; VBG fine for pH/HCO₃⁻, not oxygenation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>pH</h4><p>7.35–7.45.</p></div>
<div><h4>CO₂</h4><p>Respiratory.</p></div>
<div><h4>HCO₃⁻</h4><p>Metabolic.</p></div>
<div><h4>Winter's</h4><p>1.5×HCO₃+8.</p></div>
<div><h4>AG</h4><p>12 ± 4.</p></div>
<div><h4>Delta</h4><p>Mixed disorders.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Blood gas analysers in Bhutan may report kPa or mmHg — check units (kPa × 7.5 = mmHg); a venous gas is adequate for DKA monitoring ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Systematic reading finds mixed disorders ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Henderson–Hasselbalch: pH depends on HCO₃⁻/PaCO₂ ratio.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Normal AG range and delta-ratio cut-offs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Kussmaul breathing (acidosis), drowsiness (hypercapnia), tetany (alkalosis).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lab error, venous sample, air bubble.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG/VBG with electrolytes, lactate, albumin.</li><li>Ketones, osmolality, toxicology as indicated.</li></ul>
` },

{ id: "staging", title: "Blood gas tool", html: `
<p>Enter values: the tool works through the steps.</p>
<div class="calc" data-calc="abgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause.</li><li>Ventilatory support for hypercapnic acidosis.</li><li>Bicarbonate only in selected cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sodium_bicarbonate")}; insulin (DKA); ${dr("acetazolamide")} (cause of NAGMA).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>COPD: chronic compensation.</li><li>Pregnancy: normal PaCO₂ lower (~30 mmHg).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["pH normal, HCO₃⁻ 12, PaCO₂ 20", "Mixed metabolic acidosis + respiratory alkalosis (salicylate?)"],["High AG, high osmolar gap", "Toxic alcohol"],["DKA monitoring", "VBG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arterial puncture: haematoma, ischaemia (Allen test).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat gases to track treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blood gas", [F.s("Oxygenation, pH"), F.a, F.d("Primary disorder?"), F.b([["Metabolic acidosis", F.e("Winter's, AG, delta")], ["Other", F.e("Compensation rules")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not correcting AG for albumin", "Missed HAGMA", "Correct"],["Ignoring compensation", "Missed mixed disorder", "Winter's"],["Using VBG for oxygenation", "Wrong", "SpO₂/ABG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Winter's formula?", "PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2.")}
${qa("Intern/MO", "Albumin correction?", "+0.25 × (40 − albumin g/L).")}
${qa("Specialist", "Delta ratio &gt; 2?", "Coexisting metabolic alkalosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LITFL. Blood gas interpretation / acid-base disorders (via search summary). <a href="https://litfl.com/acid-base-disorders/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-2">ATS. Interpretation of ABGs (Kaufman) (via search summary). <a href="https://thoracic.org/professionals/clinical-resources/critical-care/clinical-education/abgs.php" target="_blank" rel="noopener">ATS</a></li>
<li id="ref-3">Habib et al. ABG interpretation in primary care (S Afr Fam Pract 2025) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12067511" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AG, albumin correction, delta ratio, Winter's, VBG role", "<span class='warn'>Search summary</span>", "LITFL/ATS/review"],["Other compensation rules, causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "abgcalc"]], "qc")}
` }
]
});
