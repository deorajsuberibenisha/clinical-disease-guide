/* Toxic alcohol poisoning (methanol and ethylene glycol) — NEW (batch N-165, 22 Dec 2026). Related: poisoning-adult, acidbase-adult, alcohol-intoxication, alcohol-adult, aki-adult, sudden-vision-loss, salicylate-poisoning, dka-adult. Sources (search summaries): AACT practice guideline on methanol (PubMed 12216995): ethanol and fomepizole effective, fomepizole preferred; IV folinic acid to enhance formate metabolism; selective haemodialysis for severe abnormalities and to remove methanol/formate. EXTRIP ethylene glycol (Crit Care 2023, PubMed 36765419): extracorporeal treatment suggested in severe cases (very low quality evidence); adjust antidote dosing during dialysis. SESLHD fomepizole guideline: 10 mg/kg q4h during intermittent HD; stop when HD started and acid-base/osmolar gap improving. Calgary CPT pearl: folinic/folic acid 50 mg IV q4–6h (methanol); thiamine 100 mg, pyridoxine 100 mg, magnesium 2 g (ethylene glycol); anion gap may be normal early and osmolal gap normal late; EXTRIP avoid systemic anticoagulation in methanol HD. Fomepizole loading 15 mg/kg, ethanol target 100–150 mg/dL, osmolal gap formula recalled, marked. Calculator: osmgap. */
registerPage({
id: "toxic-alcohol-poisoning",
title: "Toxic alcohol poisoning (methanol and ethylene glycol)",
subtitle: "Methanol, found in illicit or adulterated liquor and solvents, and ethylene glycol, found in antifreeze, are harmless until the liver turns them into toxic acids. Expect delayed high anion gap acidosis, blindness from methanol, and kidney failure from ethylene glycol. Block metabolism with fomepizole or ethanol, give cofactors, and dialyse severe cases. Outbreaks from spurious liquor cluster: look for others.",
age: "Adults, adolescents", specs: ["emerg","medicine","picu"],
keywords: ["methanol poisoning","ethylene glycol poisoning","toxic alcohol","spurious liquor","hooch","antifreeze","osmolal gap","fomepizole","ethanol antidote","formic acid","methanol blindness","wood alcohol"],
related: ["poisoning-adult","acidbase-adult","alcohol-adult","aki-adult","sudden-vision-loss","salicylate-poisoning","dka-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fomepizole preferred, ethanol if unavailable;${r(1)} folinic acid for methanol, thiamine/pyridoxine for ethylene glycol;${r(1,3)} haemodialysis for severe acidosis, visual signs or renal failure;${r(1,2)} anion gap may be normal early, osmolal gap normal late.${r(3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Drunk + acidotic.</p></div>
<div><h4>Methanol</h4><p>Blurred vision.</p></div>
<div><h4>Glycol</h4><p>AKI, crystals.</p></div>
<div><h4>Gap</h4><p>Osmolal → anion.</p></div>
<div><h4>Block</h4><p>Fomepizole / ethanol.</p></div>
<div><h4>Remove</h4><p>Haemodialysis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Fomepizole is not available; oral or IV ethanol (pharmacy-grade, or measured spirit via NG tube if nothing else) is the practical antidote while arranging haemodialysis at JDWNRH ${LB.loc()}. Home-brewed ara rarely contains methanol, but adulterated or industrial spirit can — report clusters to public health ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mass poisonings from illicit liquor occur repeatedly in South Asia ${LB.exp()}. Delay to antidote and dialysis drives death and blindness.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Alcohol dehydrogenase converts methanol → formaldehyde → formic acid (retinal and basal ganglia toxicity); ethylene glycol → glycolic and oxalic acid (acidosis, calcium oxalate AKI, hypocalcaemia). Ethanol and fomepizole block ADH.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact dialysis thresholds differ (EXTRIP vs older AACT criteria);${r(1,2)} ethanol vs fomepizole depends on availability.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Early (0–12 h): inebriation, nausea; latent period (longer if ethanol co-ingested).</li><li>Methanol: blurred/"snowfield" vision, photophobia, blindness, fixed dilated pupils, coma, seizures.</li><li>Ethylene glycol: coma, seizures, tachypnoea, flank pain, oliguric AKI, hypocalcaemia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>DKA, alcoholic ketoacidosis, lactic acidosis, salicylates, uraemia, metformin, iron, paraldehyde.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood gas, anion gap, measured osmolality → osmolal gap; ethanol level; glucose, ketones, lactate, U&amp;E, calcium.</li><li>Methanol/ethylene glycol levels where available (rarely).</li><li>Urine microscopy: calcium oxalate crystals (ethylene glycol).</li></ul>
` },

{ id: "staging", title: "Osmolal and anion gap calculator", html: `
<p>Enter blood results: the tool calculates both gaps and suggests action.</p>
<div class="calc" data-calc="osmgap"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ABC; correct acidosis with sodium bicarbonate (pH &lt; 7.3).</li><li>Fomepizole 15 mg/kg IV then 10 mg/kg 12-hourly ${LB.exp()}; or ethanol to blood level 100–150 mg/dL (loading ~0.8 g/kg, then infusion, more during dialysis) ${LB.exp()}.</li><li>Methanol: folinic (or folic) acid 50 mg IV 4–6-hourly.${r(3)}</li><li>Ethylene glycol: thiamine 100 mg and pyridoxine 100 mg IV.${r(3)}</li><li>Haemodialysis for severe acidosis, visual changes, AKI, coma/seizures or high levels; avoid systemic anticoagulation in methanol.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("sodium_bicarbonate")}; ${dr("thiamine")}; ${dr("pyridoxine")}; ${dr("folic_acid")} if folinic acid unavailable; ${dr("calcium_gluconate")} only for symptomatic hypocalcaemia; fomepizole/ethanol (plain text — antidotes).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: ethylene glycol (sweet antifreeze) ingestion; small volumes are dangerous.</li><li>Outbreaks: triage by acidosis and vision; ethanol for all with suspected exposure while awaiting tests.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Several villagers blind after drinking spirit", "Mass methanol — ethanol, bicarbonate, folate, dialysis, alert public health"],["Child drank antifreeze 1 h ago, well", "Ethanol/fomepizole now; observe gaps"],["Osmolal gap normal, anion gap 30, late presentation", "Toxic alcohol still possible — treat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, parkinsonism (putaminal necrosis), AKI, death; ethanol therapy — hypoglycaemia, sedation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology and renal review; alcohol counselling; report outbreak.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected toxic alcohol", [F.s("Gas, anion and osmolal gap, ethanol level"), F.a, F.s("Start fomepizole or ethanol; bicarbonate; cofactors"), F.a, F.d("Severe acidosis, vision loss, AKI or coma?"), F.b([["Yes", F.e("Haemodialysis (continue antidote, adjust dose)")], ["No", F.e("Continue antidote until gaps normalise")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as 'just drunk'", "Missed treatment window", "Check gas and gaps"],["Waiting for a methanol level", "Delay", "Treat empirically"],["Stopping ethanol during dialysis", "Rebound toxicity", "Increase infusion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxic metabolite of methanol?", "Formic acid.")}
${qa("Intern/MO", "Why give ethanol?", "Competitively blocks alcohol dehydrogenase.")}
${qa("Specialist", "Crystals in ethylene glycol poisoning?", "Calcium oxalate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Barceloux DG, et al. AACT practice guidelines on the treatment of methanol poisoning (PubMed 12216995) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/12216995/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Roberts DM, et al. Extracorporeal treatment for ethylene glycol poisoning: EXTRIP. Crit Care 2023 (PubMed 36765419) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36765419/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">University of Calgary CPT pearl. Toxic alcohols (via search summary). <a href="https://cumming.ucalgary.ca/sites/default/files/teams/127/CPT%20Pearl%20Toxic%20Alcohols.pdf" target="_blank" rel="noopener">Calgary</a></li>
<li id="ref-4">SESLHD. Fomepizole for toxic alcohol poisoning (via search summary). <a href="https://www.seslhd.health.nsw.gov.au/sites/default/files/documents/Medicine%20Guideline%20-%20Fomepizole%20for%20treatment%20of%20toxic%20alcohol%20%28methanol%2C%20ethylene%20glycol%29%20poisoning.pdf" target="_blank" rel="noopener">SESLHD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antidotes, cofactors, dialysis role", "<span class='warn'>Search summary</span>", "AACT/EXTRIP/Calgary"],["Fomepizole loading, ethanol targets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "osmgap"]], "qc")}
` }
]
});
