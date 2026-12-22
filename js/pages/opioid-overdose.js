/* Opioid overdose — NEW (batch N-147, 22 Dec 2026). Related: poisoning-adult, poisoning-child, paracetamol-poisoning, chronic-pain, palliative-care, suicide-self-harm, alcohol-intoxication, serotonin-syndrome. Sources (search summaries): WHO Community management of opioid overdose (2014): naloxone for people likely to witness overdose, with training; bystander naloxone interim, not replacing care. UK Defence CGO opiate toxicity: 400 microgram IV bolus, then 800 micrograms if no response after 60 s; observe ≥ 4 h after last dose and ≥ 6 h from exposure; infusion for re-sedation. NHS SPS: monitor ≥ 4 h after last dose/infusion stop. RCEM Acute opioid toxicity best practice (2024): ≥ 6 h after use, longer for long-acting. Infusion two-thirds rule and titration in small boluses recalled, marked. Calculator: naloxonecalc. */
registerPage({
id: "opioid-overdose",
title: "Opioid overdose",
subtitle: "Pinpoint pupils, slow or absent breathing and reduced consciousness after opioids (heroin, morphine, tramadol, codeine, methadone). Support breathing first, then give naloxone in small titrated doses to restore breathing rather than full waking. Naloxone wears off before most opioids, so observe for re-sedation and consider an infusion.",
age: "Adults and children", specs: ["emerg","medicine","psych","picu"],
keywords: ["opioid overdose","opiate overdose","naloxone","heroin overdose","tramadol overdose","methadone overdose","respiratory depression","take-home naloxone"],
related:["poisoning-adult","poisoning-child","paracetamol-poisoning","chronic-pain","palliative-care","suicide-self-harm"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ventilate first; give naloxone to restore breathing (e.g. 400 micrograms IV, then 800 micrograms if no response after 60 s).${r(2)} Observe at least 4 h after the last dose and 6 h after the opioid.${r(2,3,4)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Pupils, breathing, coma.</p></div>
<div><h4>Airway</h4><p>Bag-mask first.</p></div>
<div><h4>Naloxone</h4><p>Titrate.</p></div>
<div><h4>Goal</h4><p>Breathing, not wide awake.</p></div>
<div><h4>Re-sedation</h4><p>Infusion.</p></div>
<div><h4>Observe</h4><p>≥ 4–6 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Misuse of codeine syrups, tramadol and pharmaceutical opioids (e.g. 'SP' capsules) is reported among young people in Bhutan; naloxone is held in emergency departments ${LB.loc()}. Take-home naloxone programmes are not yet widespread ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
<ul><li>Illicit opioids (heroin, fentanyl-adulterated drugs), prescription opioids, tramadol, codeine, methadone.</li><li>Accidental: children swallowing tablets or methadone; elderly with kidney impairment; palliative dosing errors.</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Mu-receptor agonism suppresses the brainstem response to carbon dioxide, causing hypoventilation, hypoxia and death; naloxone competitively reverses it but is shorter-acting than most opioids.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting doses vary: CGO uses 400 micrograms then 800;${r(2)} many emergency departments start lower (40–100 micrograms) in opioid-dependent patients to avoid precipitated withdrawal ${LB.exp()}. Observation time: 4 h after last dose vs 6 h after use.${r(2,4)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Reduced consciousness, respiratory rate &lt; 10–12, small pupils, cyanosis.</li><li>Needle marks, patches, empty packets; hypothermia, rhabdomyolysis, aspiration.</li><li>Tramadol: seizures, serotonin toxicity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["No response to naloxone", "Other sedative, head injury, hypoglycaemia, hypoxic brain injury"],["Sweating, agitation, clonus", "Serotonin syndrome (tramadol)"],["Alcohol smell", "Alcohol intoxication (may coexist)"],["Fixed small pupils, focal signs", "Pontine stroke"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, gas (CO₂), paracetamol level (combination products), ECG (methadone QT), CK.</li><li>Chest X-ray if aspiration or pulmonary oedema.</li></ul>
` },

{ id: "staging", title: "Naloxone tool", html: `
<p>Enter route, weight and response: the tool gives doses and the infusion rate (CGO doses; infusion rule recalled).</p>
<div class="calc" data-calc="naloxonecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway, bag-valve-mask with oxygen; recovery position.</li><li>Naloxone IV/IM/IN; repeat every 2–3 min; target RR &gt; 10 and adequate oxygenation.${r(2)}</li><li>Re-sedation: infusion of about two-thirds of the effective bolus dose per hour ${LB.exp()}.</li><li>Observe ≥ 4 h after last naloxone dose/infusion stop and ≥ 6 h from exposure; longer for methadone and slow-release.${r(2,3,4)}</li><li>Offer harm reduction, take-home naloxone and addiction services.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("naloxone")}; for precipitated withdrawal, supportive care. Avoid reversing opioids completely in palliative patients — small doses for respiratory depression only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: naloxone 10–100 micrograms/kg per local protocol ${LB.exp()}; methadone exposure needs prolonged observation.</li><li>Opioid-dependent: small boluses to avoid withdrawal and aggression.</li><li>Pregnancy: naloxone is still indicated; avoid withdrawal (fetal distress).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young man found apnoeic, pinpoint pupils", "Bag-mask, naloxone, observe ≥ 6 h"],["Wakes, wants to leave after 30 min", "Explain re-sedation risk; capacity assessment"],["Palliative patient on morphine, RR 6", "Small naloxone doses, review opioid dose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic brain injury, aspiration, non-cardiogenic pulmonary oedema, rhabdomyolysis, compartment syndrome, re-sedation, precipitated withdrawal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Substance-use services, opioid agonist therapy referral, mental health review after intentional overdose.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unresponsive, slow breathing, small pupils", [F.s("Airway, bag-mask, oxygen"), F.a, F.s("Naloxone titrated"), F.a, F.d("Breathing restored?"), F.b([["Yes", F.e("Observe ≥ 4–6 h; infusion if re-sedates")], ["No", F.e("Ventilate; seek other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharge soon after naloxone", "Re-sedation, death", "Observe"],["Large dose in dependent user", "Violent withdrawal", "Titrate"],["Missing paracetamol in combination tablets", "Liver failure", "Paracetamol level"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Coma, pinpoint pupils, respiratory depression.")}
${qa("Intern/MO", "Why observe after naloxone?", "It is shorter-acting than most opioids.")}
${qa("Specialist", "Naloxone infusion rate?", "About two-thirds of the reversing dose per hour.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Community management of opioid overdose (2014) (via search summary). <a href="https://www.who.int/publications/i/item/community-management-of-opioid-overdose" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">UK Defence Clinical Guidelines for Operations: Opiate toxicity (via search summary). <a href="https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/urgent-and-emergency-care-guidelines/opiate-toxicity/" target="_blank" rel="noopener">CGO</a></li>
<li id="ref-3">SPS. Reversing an adult opioid overdose with naloxone in the medical setting (via search summary). <a href="https://www.sps.nhs.uk/articles/reversing-an-adult-opioid-overdose-with-naloxone-in-the-medical-setting/" target="_blank" rel="noopener">SPS</a></li>
<li id="ref-4">RCEM. Acute opioid toxicity best practice guideline v1 (2024) (via search summary). <a href="https://rcem.ac.uk/wp-content/uploads/2024/05/Acute_Opioid_Toxicity_Best_Practice_Guideline_v1.pdf" target="_blank" rel="noopener">PDF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CGO/RCEM/SPS", "<span class='warn'>Search summary</span>", "Doses, observation"],["Infusion rule, paediatric dose", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "naloxonecalc"]], "qc")}
` }
]
});
