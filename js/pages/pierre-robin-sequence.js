/* Pierre Robin sequence — NEW (batch N-379, 22 Dec 2026). Related: cleft-child, treacher-collins-syndrome, feeding-difficulties-child, stridor-approach-child, apnoea-child, microdeletion-syndromes, retinal-detachment, hearing-loss, newborn-hearing-screening, difficult-airway. Sources (search summaries): Controversies in diagnosis and management of Robin sequence (PubMed 21403570 — 70% positioning, catch-up growth, distraction); Pierre Robin sequence perioperative review (PubMed 25046788 — options by severity); WA neonatal guideline Pierre Robin Sequence (monitoring, prone, NPA/CPAP); feeding series (gastrostomy 42%); Stickler 11–18%. Triad, associations, assessment, feeding methods, palate repair timing, eye/hearing screening recalled, marked. Calculator: prscalc. */
registerPage({
id: "pierre-robin-sequence",
title: "Pierre Robin sequence",
subtitle: "Reviews and WA neonatal guideline (via search summary): about 70% of Robin infants are managed with prone (or side) positioning alone; options by severity — prone positioning, nasopharyngeal airway, CPAP/NIV, tongue–lip adhesion, mandibular distraction osteogenesis, tracheostomy; cardiorespiratory monitoring, nurse prone; nasopharyngeal airway or CPAP if obstruction persists prone; infants expected to have catch-up mandibular growth need only temporary measures, those without may benefit from early distraction; feeding problems common (gastrostomy in 42% of one series); Stickler syndrome is the commonest association (11–18%). Recalled: triad — micrognathia, glossoptosis, upper airway obstruction (usually with U-shaped cleft palate); associations — Stickler (myopia, retinal detachment, hearing loss, joint problems), 22q11 deletion, Treacher Collins; assess with sleep study/oximetry, weight gain; special teats, NG feeding, high-calorie feeds; cleft palate repair around 9–12 months; ophthalmology (retinal detachment risk) and hearing screening; genetic review; mandible often grows by 2 years;",
age: "Newborns and infants", specs: ["neo","paeds","ent","nicu"],
keywords: ["Pierre Robin sequence","Robin sequence","micrognathia newborn","glossoptosis","small jaw baby breathing","cleft palate airway obstruction","Stickler syndrome","mandibular distraction","nasopharyngeal airway infant","tongue-lip adhesion"],
related: ["cleft-child","treacher-collins-syndrome","feeding-difficulties-child","stridor-approach-child","apnoea-child","microdeletion-syndromes","retinal-detachment","hearing-loss","newborn-hearing-screening","difficult-airway"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with a very small lower jaw, a tongue that falls back and noisy or obstructed breathing (usually with a cleft palate) has Pierre Robin sequence — monitor oxygen saturation, nurse the baby on the front or side (enough for most), use a nasopharyngeal airway or CPAP if obstruction continues, and refer severe cases for jaw distraction or tracheostomy; support feeding with special teats or tube feeds, repair the palate later, and screen eyes, hearing and genes because Stickler syndrome is common.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Small jaw, tongue back, obstruction.</p></div>
<div><h4>First</h4><p>Prone/side.</p></div>
<div><h4>Next</h4><p>NPA, CPAP.</p></div>
<div><h4>Severe</h4><p>Distraction.</p></div>
<div><h4>Feeding</h4><p>Tube if needed.</p></div>
<div><h4>Screen</h4><p>Eyes, Stickler.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, babies with micrognathia should be monitored with pulse oximetry at the NICU in JDWNRH before discharge; teach parents prone/side positioning while awake and observed and safe feeding, and coordinate cleft repair through visiting cleft teams ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 8,500–14,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early mandibular hypoplasia keeps the tongue high, blocking palatal shelf fusion (U-shaped cleft) and causing airway obstruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for distraction versus nasopharyngeal airway.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Micrognathia, retrognathia, glossoptosis, cleft palate.</li><li>Snoring, retractions, desaturation, apnoea, worse supine/asleep.</li><li>Feeding difficulty, poor weight gain, reflux.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Treacher Collins, hemifacial microsomia, laryngomalacia, choanal atresia, neuromuscular disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Continuous oximetry; sleep study; blood gas (CO2).</li><li>Airway endoscopy for other levels of obstruction.</li><li>Genetic review; eye exam; hearing screen; echo if syndromic.</li></ul>
` },

{ id: "staging", title: "Airway tool", html: `
<p>Enter findings: the tool suggests the airway step.</p>
<div class="calc" data-calc="prscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prone/side positioning with monitoring.${r(1,2)}</li><li>Nasopharyngeal airway or CPAP if obstruction persists.</li><li>Mandibular distraction or tongue–lip adhesion for severe cases; tracheostomy if multilevel obstruction.</li><li>Feeding: special teats, NG, high-calorie; gastrostomy if prolonged.</li><li>Cleft palate repair ~9–12 months; speech therapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drugs; treat reflux if significant.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Stickler: early ophthalmology — retinal detachment prevention.</li><li>22q11: cardiac, calcium, immune checks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Desaturates supine, fine prone", "Prone positioning with monitoring"],["Obstructs despite prone and NPA, CO2 rising", "Distraction/tracheostomy referral"],["Poor weight gain at 4 weeks", "NG feeds; airway reassessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxia, failure to thrive, aspiration, cor pulmonale, neurodevelopmental delay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly weight early; sleep studies; cleft team; eye and hearing yearly if Stickler.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn micrognathia", [F.s("Oximetry, feeding assessment"), F.a, F.d("Obstruction?"), F.b([["Yes", F.e("Prone → NPA/CPAP → surgery")], ["No", F.e("Monitor, feeding support")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging without sleep oximetry", "Hidden hypoxia", "Monitor asleep"],["Ignoring weight gain", "Sign of airway work", "Weigh weekly"],["No eye check", "Missed Stickler/retinal detachment", "Ophthalmology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Triad?", "Micrognathia, glossoptosis, airway obstruction.")}
${qa("Intern/MO", "First airway measure?", "Prone positioning.")}
${qa("Specialist", "Commonest associated syndrome?", "Stickler syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Controversies in Robin sequence (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21403570/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WA Neonatology guideline — Pierre Robin Sequence (via search summary). <a href="https://www.health.wa.gov.au/-/media/HSPs/CAHS/Documents/Health-Professionals/Neonatology-guidelines/Pierre-Robin-Sequence.pdf?thn=0" target="_blank" rel="noopener">WA Health</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Positioning, airway options, feeding, Stickler", "<span class='warn'>Search summary</span>", "Reviews, WA"],["Associations, palate timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "prscalc"]], "qc")}
` }
]
});
