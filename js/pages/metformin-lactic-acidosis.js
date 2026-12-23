/* Metformin-associated lactic acidosis (MALA) — NEW (batch N-216, 22 Dec 2026). Related: metabolic-acidosis, dm-adult, aki-adult, sepsis-adult, dka-adult, dialysis-adult, contrast-associated-aki, diabetes-older-adults, poisoning-adult, shock-adult. Sources (search summaries): MALA reviews (Eur J Clin Pharmacol s00228-020-02857-5; PMC11229964; Drug Saf s40264-019-00854-x; MDPI 2813-7914/1/2/12; Int J Clin Pharm s11096-020-01069-2 extracorporeal treatment cohort PMC7239820; StatPearls NBK580485; Calgary CPT pearl metformin-induced hyperlactataemia; PubMed 26773926 causes and risk): pH &lt; 7.35 and lactate &gt; 5 mmol/L with metformin use/overdose; suspect with high anion gap acidosis; metformin level &gt; 4 mg/L associated with worse acidosis, therapeutic peak ~1.5–3 mg/L; stop metformin, supportive care, treat sepsis/DKA; RRT for refractory severe acidosis especially lactate &gt; 20; EXTRIP recommends intermittent haemodialysis as primary elimination (very low quality evidence, 175 articles); 83% treated per EXTRIP; lower thresholds with impaired kidney function (eGFR &lt; 45), shock, decreased consciousness, liver failure. Incidence, mortality, specific EXTRIP numbers, prevention rules recalled, marked. Calculator: malacalc. */
registerPage({
id: "metformin-lactic-acidosis",
title: "Metformin-associated lactic acidosis (MALA)",
subtitle: "Metformin-associated lactic acidosis is rare (about 3–10 per 100,000 patient-years) but has high mortality (about 25–50%). It is usually not caused by metformin alone, but by metformin accumulation (AKI, CKD, overdose) combined with a precipitant: sepsis, hypoperfusion and shock, liver failure, hypoxia, alcohol excess, dehydration, contrast nephropathy or surgery. Metformin inhibits mitochondrial complex I and hepatic gluconeogenesis from lactate. Definition: high anion gap metabolic acidosis (pH < 7.35) with lactate > 5 mmol/L in a patient on metformin. A metformin level > 4 mg/L (therapeutic peak 1.5–3) supports it but is rarely available in time. Features: nausea, vomiting, abdominal pain, malaise, tachypnoea (Kussmaul), hypotension, altered consciousness and hypothermia; hypoglycaemia can occur in overdose. Management: stop metformin; ABCDE resuscitation, fluids, vasopressors as needed; treat the precipitant (sepsis, AKI); check glucose and ketones (coexisting DKA or euglycaemic DKA with SGLT2 inhibitors). EXTRIP recommends intermittent haemodialysis (very low quality evidence) for severe poisoning: lactate > 20 mmol/L, pH ≤ 7.0, shock, failure of standard therapy or decreased consciousness. Thresholds are lower with impaired kidney function (eGFR < 45, lactate > 15, pH < 7.1). Continue until lactate < 3 and pH > 7.35; use CRRT if unstable. Bicarbonate is of limited benefit except as a bridge. Prevention: metformin is contraindicated with eGFR < 30, reduce the dose at 30–45, and follow \"sick day rules\" (pause during dehydrating illness). Hold metformin for iodinated contrast with eGFR < 30 or AKI, and before major surgery.",
age: "Adults", specs: ["medicine","endo","emerg"],
keywords: ["metformin lactic acidosis","MALA","metformin toxicity","metformin overdose","lactic acidosis diabetes","EXTRIP metformin","haemodialysis metformin","high anion gap acidosis metformin","sick day rules metformin","metformin eGFR 30","metformin contrast","metformin AKI"],
related: ["metabolic-acidosis","dm-adult","aki-adult","sepsis-adult","dka-adult","dialysis-adult","contrast-associated-aki","diabetes-older-adults","poisoning-adult","shock-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MALA: pH &lt; 7.35 + lactate &gt; 5 on metformin; stop metformin, resuscitate, treat precipitant; EXTRIP: intermittent haemodialysis for severe cases (lactate &gt; 20, pH ≤ 7.0, shock, reduced consciousness; lower thresholds if eGFR &lt; 45).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>pH &lt; 7.35, lactate &gt; 5.</p></div>
<div><h4>Trigger</h4><p>AKI + sepsis.</p></div>
<div><h4>Stop</h4><p>Metformin.</p></div>
<div><h4>Check</h4><p>Glucose, ketones.</p></div>
<div><h4>Dialyse</h4><p>Severe.</p></div>
<div><h4>Prevent</h4><p>Sick day rules.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Teach sick day rules when prescribing metformin — pause it during vomiting, diarrhoea or fever with poor intake; haemodialysis is available at JDWNRH and some regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mortality reflects the precipitant as much as metformin ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Complex I inhibition, reduced lactate clearance; accumulation with renal failure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dialysis thresholds; evidence very low quality.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>GI upset, Kussmaul breathing, shock, confusion, hypothermia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis-related lactic acidosis, DKA/euglycaemic DKA, toxic alcohols, salicylates.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG, lactate, anion gap, glucose, ketones, U&E, LFT.</li><li>Osmolar gap; metformin level if available; sepsis screen.</li></ul>
` },

{ id: "staging", title: "MALA tool", html: `
<p>Enter values: the tool checks MALA definition and EXTRIP criteria.</p>
<div class="calc" data-calc="malacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop metformin; resuscitate; treat cause.${r(1)}</li><li>Haemodialysis per EXTRIP criteria.${r(2)}</li><li>Monitor lactate/pH; glucose for hypoglycaemia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sodium_bicarbonate")} (bridge); ${dr("dextrose")}; ${dr("noradrenaline")}; ${dr("piptazo")} (if septic).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: renal decline unnoticed.</li><li>Deliberate overdose: hypoglycaemia, early dialysis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lactate 22, pH 6.9, AKI", "Urgent haemodialysis"],["Septic shock, lactate 6, on metformin", "Sepsis care; stop metformin"],["eGFR 28 on metformin 2 g", "Stop/switch"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiovascular collapse, arrhythmia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review diabetes regimen; avoid restarting if eGFR &lt; 30.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acidotic patient on metformin", [F.s("ABG, lactate, glucose, ketones"), F.a, F.d("EXTRIP criteria?"), F.b([["Yes", F.e("Haemodialysis")], ["No", F.e("Supportive, treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing euglycaemic DKA", "Wrong treatment", "Check ketones"],["Relying on bicarbonate", "No survival benefit", "Dialyse"],["Continuing metformin in AKI", "Accumulation", "Sick day rules"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MALA definition?", "pH &lt; 7.35, lactate &gt; 5 on metformin.")}
${qa("Intern/MO", "Metformin contraindicated below?", "eGFR 30.")}
${qa("Specialist", "Elimination therapy?", "Intermittent haemodialysis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Metformin toxicity (NBK580485) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK580485/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Extracorporeal treatment of MALA cohort (PMC7239820) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7239820/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MALA review (Eur J Clin Pharmacol 2020) (via search summary). <a href="https://link.springer.com/article/10.1007/s00228-020-02857-5" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, levels, management, EXTRIP role, kidney threshold", "<span class='warn'>Search summary</span>", "Reviews"],["EXTRIP numeric criteria, eGFR rules, incidence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "malacalc"]], "qc")}
` }
]
});
