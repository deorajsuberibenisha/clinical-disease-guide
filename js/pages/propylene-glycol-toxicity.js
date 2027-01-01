/* Propylene glycol toxicity — NEW (batch N-459, 22 Dec 2026). Related: metabolic-acidosis, toxic-alcohol-poisoning, antiseizure-drug-toxicity, benzodiazepine-overdose, aki-adult, icu-sedation-analgesia, poisoning-adult, lithium-toxicity, isoniazid-poisoning, mechanical-ventilation. Sources (search summaries): PMC4341412 and PMC5847988 (propylene glycol as a diluent in phenytoin, diazepam and lorazepam; elimination by alcohol dehydrogenase to lactic acid; anion and osmol gap metabolic acidosis with central nervous system toxicity, hyperosmolarity, haemolysis, arrhythmia, seizures and agitation); PubMed 15286548 prospective study (osmol gap the strongest predictor of serum concentrations); PubMed 18657015 (osmol gap of 10 or more with a likelihood ratio of 4.4 for a concentration above 18 mg/dL; screening most useful at lorazepam doses of 1 mg/kg per day or more); studies finding lactate did not correlate with concentrations and that anion gap and lactic acidosis are poor indicators; case reports of prolonged therapeutic infusions with renal dysfunction, dosing errors, resolution with fomepizole and continuous venovenous haemofiltration, and a case after 3 days of intravenous co-trimoxazole; a teaching source listing diluent percentages. Sources are small observational studies and case reports and thresholds are not firmly established. The framing of asking what the drug is dissolved in, the need to request measured osmolality, the explanation for misleading lactate, the management by stopping and switching sedation, and the prevention points recalled, marked. Calculator: pgtcalc. */
registerPage({
id: "propylene-glycol-toxicity",
title: "Propylene glycol toxicity",
subtitle: "Observational studies and case reports (via search summary): propylene glycol is a diluent found in many intravenous and oral medicines including phenytoin, diazepam and lorazepam, one source listing lorazepam at about 80% propylene glycol, phenytoin at 40%, phenobarbital at 67.8% and diazepam at 40%, and co-trimoxazole for intravenous use also contains it, with one case of related lactic acidosis following a 3-day course; it is eliminated by oxidation through alcohol dehydrogenase to form lactic acid, and toxicity classically presents with an anion and osmol gap metabolic acidosis, other reported effects including central nervous system toxicity, hyperosmolarity, haemolysis, cardiac arrhythmia, seizures, agitation and lactic acidosis; in a prospective intensive care study of lorazepam infusions the osmol gap was the strongest predictor of serum propylene glycol concentrations, a later study finding that an osmol gap of 10 or more had a likelihood ratio of 4.4 for predicting a concentration above 18 mg/dL and suggesting that screening may be most useful in patients receiving intravenous lorazepam at 1 mg/kg per day or more; serum lactate concentrations did not correlate with serum propylene glycol concentrations in one study, and an elevated anion gap and lactic acidosis are poor indicators of accumulation, making the osmol gap the more useful check; cases were due to prolonged infusion of therapeutic doses, often in patients with renal dysfunction, severe cases have occurred after dosing errors, and one case resolved after treatment with fomepizole and continuous venovenous haemofiltration; the sources are mostly small observational studies and case reports, so the thresholds are not firmly established. Recalled: the clinical situation this chapter exists for is the intensive care patient on a days-long lorazepam or high-dose phenytoin infusion who develops an unexplained metabolic acidosis, in whom the team searches for sepsis, ischaemic bowel and tissue hypoperfusion while the cause is sitting in the infusion pump, and the key to recognising it is to ask what the DRUG IS DISSOLVED IN rather than what the drug is; the diagnostic move that settles it is calculating the OSMOL GAP, which requires measured osmolality to be requested specifically since it is not on a routine panel, and a gap that rises over days in a patient whose lactate is also rising is close to diagnostic in the right context; the reason lactate behaves oddly is that the lactate produced is largely the D and L mixture from propylene glycol metabolism, so the lactate may be raised without the hypoperfusion that clinicians infer from it, and conversely a normal lactate does not exclude accumulation; the management is simply to STOP THE INFUSION and switch sedation to an agent without this diluent, such as midazolam, propofol or dexmedetomidine, after which the acidosis clears over a day or two, reserving fomepizole to block alcohol dehydrogenase and haemodialysis or continuous haemofiltration for severe or renally impaired cases; and the prevention is to limit the duration of lorazepam infusions, watch the cumulative dose in patients with renal impairment, and remember that the same diluent is in the intravenous co-trimoxazole and phenytoin given on general wards.",
age: "Adults, occasionally children", specs: ["medicine","neph","psych"],
keywords: ["propylene glycol toxicity","diluent not the drug","osmol gap of 10 or more","lorazepam infusion in intensive care","unexplained metabolic acidosis","lactate may mislead","stop the infusion","fomepizole and haemofiltration"],
related: ["metabolic-acidosis","toxic-alcohol-poisoning","antiseizure-drug-toxicity","benzodiazepine-overdose","aki-adult","icu-sedation-analgesia","poisoning-adult","lithium-toxicity","isoniazid-poisoning","mechanical-ventilation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In an intensive care patient with unexplained metabolic acidosis on a days-long lorazepam or phenytoin infusion, ask what the drug is DISSOLVED IN, not what the drug is. Calculate the OSMOL GAP — measured osmolality must be requested specifically — and treat a gap of 10 or more as significant. Lactate may be raised without hypoperfusion, and a normal lactate does not exclude it.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>The diluent.</p></div>
<div><h4>Check</h4><p>Osmol gap.</p></div>
<div><h4>Gap</h4><p>10 or more.</p></div>
<div><h4>Lactate</h4><p>Misleads.</p></div>
<div><h4>Do</h4><p>Stop the infusion.</p></div>
<div><h4>Severe</h4><p>Fomepizole, filter.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, remember that intravenous ${dr("lorazepam")}, ${dr("diazepam")}, ${dr("phenytoin")} and ${dr("cotrimoxazole")} all carry this diluent, so it is a ward problem as well as an intensive care one. Request a MEASURED osmolality, since the osmol gap cannot be calculated without it, and stop or switch the infusion rather than hunting further for sepsis. The acidosis clears over a day or two ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Accumulation of a drug diluent, not of the drug itself ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Propylene glycol is oxidised by alcohol dehydrogenase to lactic acid, so accumulation produces an anion and osmol gap acidosis; renal impairment and prolonged infusion raise the risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds come from small observational studies and are not firmly established.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Unexplained anion and osmol gap metabolic acidosis in a patient on a prolonged infusion.</li><li>Central nervous system depression or agitation, seizures, hyperosmolarity, haemolysis, arrhythmia.</li><li>Acute kidney injury, or a pre-existing renal impairment that precipitated accumulation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sepsis or ischaemic bowel", "Clinical picture, imaging, cultures"],["Methanol or ethylene glycol poisoning", "Ingestion history; crystals, visual loss"],["Metformin-associated lactic acidosis", "Drug history, renal failure"],["Ketoacidosis", "Ketones, glucose or alcohol history"],["Salicylate poisoning", "Salicylate level, tinnitus"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Arterial blood gas, anion gap, and MEASURED osmolality to calculate the osmol gap — request it specifically.</li><li>Lactate, renal function, haemolysis screen; propylene glycol level where available.</li><li>Review the cumulative dose and duration of every infusion containing the diluent.</li></ul>
` },

{ id: "staging", title: "Propylene glycol tool", html: `
<p>Enter osmol gap, lactate, dose and duration: the tool judges accumulation and sets treatment.</p>
<div class="calc" data-calc="pgtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>STOP THE INFUSION and switch sedation to an agent without this diluent, such as midazolam, propofol or dexmedetomidine; the acidosis clears over a day or two.${r(1,2)}</li><li>Fomepizole to block alcohol dehydrogenase, and haemodialysis or continuous haemofiltration, for severe or renally impaired cases.</li><li>Supportive care for seizures, arrhythmia and haemolysis.</li><li>Prevent: limit the duration of lorazepam infusions, watch the cumulative dose in renal impairment, and screen at doses of 1 mg/kg per day or more.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lorazepam")} is about 80% diluent, ${dr("phenytoin")} and ${dr("diazepam")} about 40%, and intravenous ${dr("cotrimoxazole")} also contains it.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Renal impairment: accumulation occurs at therapeutic doses.</li><li>Patients on high-dose lorazepam infusions: screen with the osmol gap.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acidosis with no source found", "Look at the infusion pump"],["Normal lactate", "Does not exclude accumulation — check the osmol gap"],["Severe acidosis with renal failure", "Fomepizole and haemofiltration"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe acidosis, seizures, arrhythmia, haemolysis, acute kidney injury, death after dosing errors.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck gas and osmol gap after stopping; record the reaction for future prescribing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained metabolic acidosis on a prolonged infusion", [F.s("Review every infusion for the diluent; request measured osmolality and calculate the osmol gap; check lactate and renal function"), F.a, F.d("Osmol gap 10 or more on a lorazepam or phenytoin infusion?"), F.b([["Yes", F.e("Stop the infusion and switch agent; fomepizole and haemofiltration if severe")], ["No", F.e("Continue the search for sepsis, ischaemia or another acidosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Looking only at the drug", "The diluent is the poison", "Ask what it is dissolved in"],["Calculating a gap without measured osmolality", "Cannot be done", "Request it specifically"],["Reading lactate as hypoperfusion", "Needless escalation", "The lactate comes from the diluent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which common sedative carries the most diluent?", "Intravenous lorazepam, about 80%.")}
${qa("Intern/MO", "Which test settles it?", "The osmol gap, using measured osmolality.")}
${qa("Specialist", "What is the first treatment?", "Stop the infusion and switch agent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Propylene glycol toxicity in critically ill patients (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4341412" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Osmol gap threshold for monitoring propylene glycol toxicity (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18657015/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diluent content of common drugs, metabolism to lactic acid, clinical effects, osmol gap as best predictor with the threshold and likelihood ratio, poor correlation of lactate, fomepizole and haemofiltration cases", "<span class='warn'>Search summary</span>", "Observational studies/case reports"],["Asking what the drug is dissolved in, requesting measured osmolality, explanation for misleading lactate, stopping and switching sedation, prevention points", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pgtcalc"]], "qc")}
` }
]
});
