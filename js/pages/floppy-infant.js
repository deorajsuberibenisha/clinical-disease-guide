/* The floppy infant (infant hypotonia): approach — NEW (batch N-354, 22 Dec 2026). Related: neuromuscular-child, spinal-muscular-atrophy, prader-willi-syndrome, down-child, asphyxia-child, thyroid-child, devdelay-child, cerebral-palsy, myotonic-dystrophy, neosepsis-child. Sources (search summaries): NHS GGC neonatal guideline "Evaluation of the floppy infant" (central vs peripheral; history incl. Apgar, onset timing); StatPearls NBK562209 (Down syndrome commonest genetic central cause, then PWS; newborn screening for IEM/SMA); PMC4862282 (localisation; antigravity movement absent strongly peripheral; central postural reflexes preserved); AMBOSS hypotonia in infants (scarf sign; HIE vs metabolic timing); HKU teaching notes; KAU infant hypotonia review. Sepsis/glucose/thyroid exclusion, test list, SMA treatability recalled, marked. Calculator: floppycalc. */
registerPage({
id: "floppy-infant",
title: "The floppy infant (infant hypotonia): approach",
subtitle: "Reduced muscle tone in a baby. First decide central (brain: Down syndrome, Prader-Willi, HIE, metabolic, genetic) versus peripheral (anterior horn cell, nerve, junction, muscle: SMA, myotonic dystrophy, congenital myopathies). Central causes are commonest (via search summary). Central: Strength relatively preserved, reflexes normal or brisk, poor social responsiveness, dysmorphism; Peripheral: No antigravity movement, absent reflexes, tongue fasciculation (SMA); Timing (via search summary): Hypotonia with a low Apgar suggests HIE; Onset at 12–24 h suggests a metabolic cause; Recalled: Always exclude sepsis, hypoglycaemia and hypothyroidism; Tests: glucose, CK, TFT, gas, ammonia, lactate, microarray or methylation (PWS), SMN1 test; SMA is now treatable, so test early;",
age: "Neonates and infants", specs: ["neo","paeds","neuro","nicu"],
keywords: ["floppy infant","infant hypotonia","central hypotonia","peripheral hypotonia","spinal muscular atrophy","Prader-Willi syndrome","Down syndrome hypotonia","congenital myotonic dystrophy","scarf sign","SMN1 testing","metabolic hypotonia","neonatal sepsis"],
related: ["neuromuscular-child","spinal-muscular-atrophy","prader-willi-syndrome","down-child","asphyxia-child","thyroid-child","devdelay-child","cerebral-palsy","myotonic-dystrophy","neosepsis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In a floppy baby, first exclude sepsis, hypoglycaemia and hypothyroidism, then localise: a baby who is floppy but still moves against gravity with normal or brisk reflexes, poor alertness or dysmorphic features has central hypotonia (Down syndrome, Prader-Willi, HIE, metabolic, genetic); a weak baby with no antigravity movement, absent reflexes or tongue fasciculation has peripheral hypotonia — test early for spinal muscular atrophy, which is now treatable, and check CK and maternal myotonia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Exclude</h4><p>Sepsis, glucose.</p></div>
<div><h4>Central</h4><p>Strength OK.</p></div>
<div><h4>Peripheral</h4><p>No antigravity.</p></div>
<div><h4>Reflexes</h4><p>Absent = LMN.</p></div>
<div><h4>Test</h4><p>SMN1 early.</p></div>
<div><h4>Common</h4><p>Down, PWS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, genetic tests (SMN1, methylation, microarray) need referral abroad; careful examination, glucose, TFT and CK at JDWNRH guide which test to send ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Central causes most common (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tone depends on brain, spinal cord, nerve, junction and muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of genetic tests.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Frog-leg posture, head lag, slip-through on vertical suspension, poor feeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, hypoglycaemia, hypothyroidism, drugs (maternal magnesium/opioids), benign congenital hypotonia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, CRP/cultures, TFT, CK, gas, ammonia, lactate; genetics; MRI brain; EMG selectively.</li></ul>
` },

{ id: "staging", title: "Floppy infant tool", html: `
<p>Enter findings: the tool localises the likely level.</p>
<div class="calc" data-calc="floppycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; feeding and respiratory support; refer.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzylpenicillin")} plus gentamicin if sepsis suspected; SMA gene therapy (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm infants: normal lower tone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tongue fasciculations, areflexia", "Urgent SMN1 test"],["Mother cannot release grip", "Congenital myotonic dystrophy"],["Encephalopathy at 24 h", "Ammonia, metabolic screen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, respiratory failure, feeding failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurodevelopmental follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floppy infant", [F.s("Sepsis, glucose, thyroid"), F.a, F.d("Antigravity movement + reflexes?"), F.b([["Yes", F.e("Central — genetics, MRI")], ["No", F.e("Peripheral — SMN1, CK")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing sepsis", "Fatal", "Screen first"],["Late SMA test", "Lost treatment window", "Test early"],["Not examining mother", "Missed myotonic dystrophy", "Grip/face"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest genetic central cause?", "Down syndrome.")}
${qa("Intern/MO", "Peripheral sign?", "No antigravity movement.")}
${qa("Specialist", "Treatable peripheral cause?", "SMA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS GGC floppy infant guideline (via search summary). <a href="https://www.clinicalguidelines.scot.nhs.uk/nhsggc-guidelines/nhsggc-guidelines/neonatology/evaluation-of-the-floppy-infant/" target="_blank" rel="noopener">NHS GGC</a></li>
<li id="ref-2">StatPearls infant hypotonia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK562209/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Hypotonic infant review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4862282/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Localisation, causes", "<span class='warn'>Search summary</span>", "Guideline/reviews"],["Tests", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "floppycalc"]], "qc")}
` }
]
});
