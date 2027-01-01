/* Sulfhaemoglobinaemia — NEW (batch N-426, 22 Dec 2026). Related: methaemoglobinaemia, cyanosis-approach, carbon-monoxide, haemolytic-anaemia, poisoning-adult, g6pd-deficiency, drug-eruptions, mpn-polycythaemia, anaemia-adult, cchd-pulse-oximetry-screening. Sources (search summaries): StatPearls NBK482247 and NBK537317 (mechanism, ferrous iron, suspicion when no response to methylene blue); Stony Brook co-oximetry handout (causative agents, four-wavelength co-oximetry, sulfhaemoglobin not detected); Springer Adv Ther 2020 review s12325-020-01282-5 (methaemoglobinaemia causes, spectrophotometer limits); PMC12067997, PMC7467467, PMC5535118, PMC4010018 (case reports — normal PaO₂ with low oximetry, resolution after stopping agent); CDC/ATSDR nitrate-nitrite clinical laboratory tests. Sulfur incorporation, colour of blood, cyanosis threshold, saturation gap, methylene blue ineffectiveness, exchange transfusion, further drug list, differential recalled, marked. Calculator: sulfcalc. */
registerPage({
id: "sulfhaemoglobinaemia",
title: "Sulfhaemoglobinaemia",
subtitle: "Reviews and case reports (via search summary): reported exposures include sulfonamides, acetanilide, phenazopyridine, nitrates, trinitrotoluene and phenacetin; the haem iron remains in the ferrous state (unlike methaemoglobin); pulse oximetry can read falsely, co-oximetry measures absorption at four wavelengths but sulfhaemoglobin is not reliably detected by co-oximetry, and most blood gas spectrophotometers cannot separate methaemoglobin from sulfhaemoglobin; case report pattern — normal PaO₂ with low oximetry readings and no sulfhaemoglobin level reported by the analyser; suspect it when cyanosis occurs with normal PaO₂ and a raised \"methaemoglobin\" on co-oximetry that does not respond to methylene blue; treatment is supportive — give oxygen and stop the offending agent; options limited because the change to haemoglobin is irreversible, so it lasts the red cell lifespan (~90 days); in the case report recovery followed stopping the agent with blood gases normalising over weeks. Recalled: sulfur atom incorporated irreversibly into the porphyrin ring; classic story — slate-grey or blue-grey skin with a well patient, chocolate-brown or greenish-black blood that does not turn red on shaking in air; cyanosis appears at much lower concentrations than methaemoglobin (visible from ~0.5 g/dL, i.e. ~3–5%); saturation gap — SpO₂ low while PaO₂ normal; methylene blue does not work (and may harm in G6PD deficiency); exchange transfusion only for severe symptomatic cases; drugs implicated also include dapsone, metoclopramide, phenacetin and sulfasalazine, plus chronic constipation with hydrogen sulfide-producing gut flora; no specific antidote; prognosis good once exposure stops; differential — methaemoglobinaemia (responds to methylene blue), carboxyhaemoglobinaemia, cyanotic heart disease, polycythaemia, argyria.",
age: "Any age", specs: ["medicine","emerg","resp"],
keywords: ["sulfhaemoglobinaemia","sulfhemoglobinemia","blue grey skin normal oxygen","saturation gap","chocolate brown blood","cyanosis not responding to methylene blue","dark blood dapsone","pulse oximeter low pao2 normal"],
related: ["methaemoglobinaemia","cyanosis-approach","carbon-monoxide","haemolytic-anaemia","poisoning-adult","g6pd-deficiency","drug-eruptions","mpn-polycythaemia","anaemia-adult","cchd-pulse-oximetry-screening"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient who looks slate-grey or blue but is breathing comfortably, whose blood is chocolate-brown and does not redden in air, whose PaO₂ is normal while the oximeter reads low, and whose "methaemoglobin" does not fall after methylene blue, has sulfhaemoglobinaemia; the change to haemoglobin cannot be reversed, so treatment is oxygen, stopping the drug or exposure, and waiting out the red cell lifespan of about 90 days — exchange transfusion only if severely symptomatic.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Slate-grey.</p></div>
<div><h4>Blood</h4><p>Brown, stays brown.</p></div>
<div><h4>Gas</h4><p>PaO₂ normal.</p></div>
<div><h4>Gap</h4><p>SpO₂ low.</p></div>
<div><h4>MB</h4><p>No response.</p></div>
<div><h4>Time</h4><p>~90 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cyanosis with a comfortable patient and normal oxygen on blood gas should prompt a drug history (${dr("cotrimoxazole")}, dapsone, metoclopramide, phenazopyridine) and a methaemoglobin level at JDWNRH; if methylene blue fails, stop the drug, give oxygen and explain that colour takes weeks to clear ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; nearly always drug- or chemical-related (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A sulfur atom is incorporated irreversibly into the haem porphyrin ring; the altered pigment cannot carry oxygen and is not reduced back, so it persists until the red cell dies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether co-oximeters detect it; exact drug list.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Grey-blue skin and mucosae, often with few symptoms.</li><li>Dark brown/greenish blood that does not redden in air.</li><li>Headache, fatigue if higher levels.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Methaemoglobinaemia", "Responds to methylene blue"],["Carbon monoxide", "Cherry-red, raised COHb, exposure"],["Cyanotic heart disease", "Murmur, echo, lifelong"],["Polycythaemia", "High haematocrit"],["Argyria/amiodarone pigment", "Skin only, normal gases"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Arterial blood gas (normal PaO₂) with co-oximetry.</li><li>Trial of methylene blue (response distinguishes methaemoglobin).</li><li>Full blood count, reticulocytes; drug and exposure history.</li></ul>
` },

{ id: "staging", title: "Saturation gap tool", html: `
<p>Enter SpO₂ and PaO₂: the tool measures the saturation gap and guides next steps.</p>
<div class="calc" data-calc="sulfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop the drug or chemical exposure.${r(1,2)}</li><li>Oxygen; observe.</li><li>Severe symptomatic case: exchange transfusion (specialist).</li><li>Explain the ~90-day recovery; avoid the agent in future.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Methylene blue does not work and is harmful in G6PD deficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>G6PD deficiency: avoid methylene blue and oxidant drugs.</li><li>Children: check for accidental ingestion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cyanosis with normal gases", "Co-oximetry, drug history"],["No fall after methylene blue", "Suspect sulfhaemoglobin"],["Severe breathlessness", "Oxygen, consider exchange transfusion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Usually benign; rarely symptomatic hypoxia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat gases/level after a few weeks; document the drug allergy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cyanosis with normal PaO₂", [F.s("Co-oximetry; trial methylene blue"), F.a, F.d("Level falls after methylene blue?"), F.b([["Yes", F.e("Methaemoglobinaemia")], ["No", F.e("Sulfhaemoglobinaemia: stop agent, oxygen, wait")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeating methylene blue", "No benefit, risk of harm", "Recognise non-response"],["Escalating respiratory support", "Unnecessary", "Check PaO₂ is normal"],["Not stopping the drug", "Persisting pigment", "Clear drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key gas finding?", "Normal PaO₂ with low SpO₂ (saturation gap).")}
${qa("Intern/MO", "Does methylene blue help?", "No.")}
${qa("Specialist", "How long does it last?", "The red cell lifespan, about 90 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Sulfhemoglobinemia/methemoglobinemia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482247/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Co-oximetry and dyshaemoglobins (via search summary). <a href="https://renaissance.stonybrookmedicine.edu/sites/default/files/Co-oximetry.pdf" target="_blank" rel="noopener">Stony Brook</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, oximetry limits, supportive care", "<span class='warn'>Search summary</span>", "Reviews/case reports"],["Blood colour, cyanosis threshold, drug list, exchange", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sulfcalc"]], "qc")}
` }
]
});
