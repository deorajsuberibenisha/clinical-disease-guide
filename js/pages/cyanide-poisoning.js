/* Cyanide poisoning — NEW (batch N-161, 22 Dec 2026). Related: smoke-inhalation, burns-adult, poisoning-adult, poisoning-child, acidbase-adult, arrest-adult, stimulant-toxicity, benzodiazepine-overdose. Sources (search summaries): European expert consensus 2012 (PubMed 22828651) and empiric management review (PubMed 22336184): early empiric hydroxocobalamin in high-risk smoke victims; 69 ICU smoke victims given 5 g IV; red skin/urine harmless. Toxicology sources (UMEM pearl, LITFL CCC, PMC7066608, PMC4880610): lactate &gt; 8–10 mmol/L supports cyanide (others &gt; 10, or &gt; 7 with acidosis and low AV O₂ gap); empiric criteria — closed-space fire, altered mental status, soot, hypotension; nitrites avoided in smoke inhalation (methaemoglobinaemia worsens O₂ carriage); blood levels unavailable acutely. Utah poison control 2025. Paediatric dose 70 mg/kg, thiosulfate 12.5 g, second dose of hydroxocobalamin, interference with lab colorimetry recalled, marked. Calculator: cncalc. */
registerPage({
id: "cyanide-poisoning",
title: "Cyanide poisoning",
subtitle: "Cyanide stops cells using oxygen. It is most often seen after smoke inhalation in house fires, and also after ingestion of cyanide salts (industry, jewellery, mining), some plants (bitter cassava, apricot kernels) or sodium nitroprusside. Suspect it in a fire victim with coma, hypotension and lactate above about 8–10 mmol/L. Give hydroxocobalamin 5 g IV.",
age: "Adults and children", specs: ["emerg","medicine","picu"],
keywords: ["cyanide poisoning","hydroxocobalamin","Cyanokit","smoke inhalation cyanide","sodium thiosulfate","lactic acidosis poisoning","cassava poisoning","apricot kernel","nitroprusside toxicity"],
related: ["smoke-inhalation","burns-adult","poisoning-adult","poisoning-child","acidbase-adult","arrest-adult","stimulant-toxicity","benzodiazepine-overdose"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Closed-space fire + coma/hypotension + lactate &gt; 8–10 mmol/L → hydroxocobalamin 5 g IV;${r(1,2)} avoid nitrites in smoke inhalation.${r(2)}</p>
<div class="glance">
<div><h4>Source</h4><p>Fire smoke, salts, plants.</p></div>
<div><h4>Signs</h4><p>Coma, seizures, shock.</p></div>
<div><h4>Lactate</h4><p>&gt; 8–10.</p></div>
<div><h4>SpO₂</h4><p>Normal, venous bright.</p></div>
<div><h4>Antidote</h4><p>Hydroxocobalamin 5 g.</p></div>
<div><h4>Oxygen</h4><p>100%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>House fires with wood stoves and closed rooms are a cause of smoke inhalation in winter ${LB.loc()}. Hydroxocobalamin (Cyanokit) is expensive and may not be stocked; sodium thiosulfate may be the only antidote — check pharmacy ${LB.loc()}. High-dose vitamin B12 ampoules for injection (1 mg) are NOT an antidote substitute.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Fire smoke from burning plastics, wool and silk releases hydrogen cyanide alongside carbon monoxide; combined poisoning is common.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Cyanide binds cytochrome c oxidase, halting aerobic metabolism → lactic acidosis despite adequate oxygen delivery; venous blood stays oxygenated.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Lactate threshold: &gt; 7, &gt; 8–10 or &gt; 10 mmol/L.${r(2,3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Early: headache, anxiety, breathlessness, tachycardia.</li><li>Severe: coma, seizures, hypotension, bradycardia, apnoea, arrest.</li><li>No cyanosis; 'bitter almond' smell unreliable.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>CO poisoning (often coexists), hypoxia, sepsis, metformin/toxic alcohol acidosis, hydrogen sulphide.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lactate, VBG/ABG (high anion gap, small AV oxygen gap), carboxyhaemoglobin, ECG.</li><li>Cyanide level (delayed; take before antidote).</li><li>Hydroxocobalamin interferes with colorimetric lab tests and co-oximetry — take bloods first ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Cyanide tool", html: `
<p>Enter features and weight: the tool estimates likelihood and gives antidote dosing.</p>
<div class="calc" data-calc="cncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove from source; 100% oxygen; airway; treat seizures; correct hypotension.</li><li>Hydroxocobalamin 5 g IV over 15 min (children 70 mg/kg); repeat 5 g if severe ${LB.exp()}.${r(1)}</li><li>Sodium thiosulfate 12.5 g IV (children 400 mg/kg) if hydroxocobalamin unavailable or as adjunct ${LB.exp()}.</li><li>Avoid sodium/amyl nitrite in smoke inhalation (methaemoglobin + CO).${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Hydroxocobalamin (Cyanokit) and sodium thiosulfate (plain text — antidotes); ${dr("midazolam")} for seizures; ${dr("noradrenaline")} for shock.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based doses.</li><li>Pregnancy: give antidote — maternal survival first.</li><li>Nitroprusside infusions: limit dose; thiosulfate prophylaxis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fire victim GCS 6, BP 80, lactate 12", "Hydroxocobalamin 5 g now"],["Jeweller ingested cyanide salt, collapsed", "Antidote, oxygen, decontaminate (avoid mouth-to-mouth)"],["Cassava meal, family vomiting", "Supportive; antidote if acidotic/altered"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic brain injury, delayed parkinsonism, cardiac arrest; hydroxocobalamin: red skin/urine (harmless), hypertension, interference with haemodialysis machine colour sensors.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological review; occupational safety; report industrial exposures.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Smoke inhalation victim", [F.s("100% O₂, COHb, lactate"), F.a, F.d("Altered, hypotensive or lactate &gt; 8–10?"), F.b([["Yes", F.e("Hydroxocobalamin 5 g IV")], ["No", F.e("O₂, observe, treat CO")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for cyanide level", "Death", "Treat empirically"],["Nitrites after fire", "Worsens O₂ carriage", "Hydroxocobalamin/thiosulfate"],["Bloods after antidote", "False lab results", "Draw bloods first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is SpO₂ normal in cyanide poisoning?", "Haemoglobin is saturated; cells cannot use oxygen.")}
${qa("Intern/MO", "Adult hydroxocobalamin dose?", "5 g IV over 15 minutes.")}
${qa("Specialist", "Why avoid nitrites in smoke inhalation?", "Methaemoglobinaemia worsens oxygen carriage with CO.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Anseeuw K, et al. Cyanide poisoning by fire smoke inhalation: European expert consensus. 2012 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22828651/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Empiric management of cyanide toxicity associated with smoke inhalation (PubMed 22336184) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22336184/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">LITFL. Cyanide poisoning (via search summary). <a href="https://litfl.com/cyanide-poisoning-ccc/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-4">UMEM educational pearls. Cyanide (via search summary). <a href="https://www.medschool.umaryland.edu/em/cme/umem-educational-pearls/?id=2633" target="_blank" rel="noopener">UMEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Lactate, 5 g, nitrites", "<span class='warn'>Search summary</span>", "Consensus/reviews"],["Paediatric and thiosulfate doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cncalc"]], "qc")}
` }
]
});
