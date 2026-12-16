/* Neonatal abstinence syndrome (neonatal withdrawal) — NEW (batch N-132, 16 Dec 2026). Related: substance-use-adult, neosepsis-child, preterm-child, breastfeeding, neojaundice-child. Sources (search summaries): Indiana Perinatal Quality Improvement Collaborative non-pharmacologic and pharmacologic protocols (Finnegan or Eat, Sleep, Console; score from 2 h of age; morphine 0.05–0.1 mg/kg every 3–4 h for severe withdrawal, wean), PMC7780959 and PMC6451877 reviews (non-pharmacological first — low stimulation, swaddling, cuddling; Finnegan validated in term opioid-exposed infants; scoring inconsistent), SESLHD NSW neonatal withdrawal procedure (breastfeeding/expressed milk reduces adaptation problems), University of Iowa guideline (score within 3 h). Marked: onset times by drug, phenobarbital for non-opioid withdrawal, breastfeeding conditions, Bhutan drug context (expert/local). No image used. */
registerPage({
id: "neonatal-abstinence-syndrome",
title: "Neonatal withdrawal (neonatal abstinence syndrome)",
subtitle: "Babies born to mothers using opioids (including tramadol, codeine syrups and 'SP+'), benzodiazepines or alcohol can withdraw after birth: irritable, crying, poor feeding, tremor, diarrhoea. Keep mother and baby together, use calm, skin-to-skin care and breastfeeding, score regularly, and use morphine only when that is not enough.",
age: "Newborns", specs: ["neo","nicu"],
keywords: ["neonatal abstinence syndrome","NAS","neonatal opioid withdrawal","NOWS","Finnegan score","Eat Sleep Console","baby withdrawal","tramadol pregnancy baby"],
related: ["substance-use-adult","neosepsis-child","preterm-child","breastfeeding","neojaundice-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Score withdrawal from 2–3 hours of age with <b>Finnegan</b> or <b>Eat, Sleep, Console</b> (protocols).${r(1)} <b>Non-drug care first</b> — low stimulation, swaddling, cuddling, rooming-in, breastfeeding (reviews); morphine 0.05–0.1 mg/kg every 3–4 h for severe withdrawal, then wean (protocol).${r(1)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Mother's drugs.</p></div>
<div><h4>Score</h4><p>ESC/Finnegan.</p></div>
<div><h4>First</h4><p>Mother + baby.</p></div>
<div><h4>Feed</h4><p>Breast milk.</p></div>
<div><h4>Severe</h4><p>Morphine.</p></div>
<div><h4>Exclude</h4><p>Sepsis, glucose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Misuse of tramadol, codeine-containing cough syrups ('Corex', 'Phensedyl'), 'SP+' and nitrazepam ('N10') is reported among young people in Bhutan (see substance-use-adult) ${LB.loc()}. Ask every pregnant woman non-judgementally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Signs", html: `
${tbl(["System", "Signs"], [["CNS", "Irritability, high-pitched cry, tremor, hypertonia, poor sleep, seizures"],["GI", "Poor feeding, vomiting, diarrhoea"],["Autonomic", "Sweating, sneezing, yawning, fever"]])}<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Sudden loss of the drug at birth ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Scoring tools", html: `
<p>Eat, Sleep, Console is a valid alternative to Finnegan; Finnegan scoring is inconsistent between nurses (summaries).</p>
` },

{ id: "presentation", title: "Timing", html: `
<ul><li>Short-acting opioids: 24–48 h; methadone/buprenorphine: days; benzodiazepines: may be delayed ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Exclude", html: `
${tbl(["Condition", "Test"], [["Sepsis", "Cultures (see neosepsis-child)"],["Hypoglycaemia", "Glucose"],["Hypocalcaemia", "Calcium"],["Intracranial bleed", "Ultrasound"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Glucose, calcium, infection screen if unwell; maternal hepatitis B/C, HIV ${LB.exp()}.</p>
` },

{ id: "staging", title: "Neonatal withdrawal tool", html: `
<p>Choose maternal drug and tick Eat-Sleep-Console items: the tool guides care (protocols).</p>
<div class="calc" data-calc="naschk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rooming-in, skin-to-skin, swaddling, quiet room (reviews).</li><li>Breastfeeding when mother is stable (NSW).</li><li>${dr("morphine")} oral 0.05–0.1 mg/kg 3–4-hourly, wean (protocol).</li><li>${dr("phenobarbital")} for non-opioid withdrawal/seizures ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("morphine"), "Opioid withdrawal"],[dr("phenobarbital"), "Benzodiazepine/alcohol " + LB.exp()]])}
` },

{ id: "populations", title: "Preterm babies", html: `
<p>Finnegan validated mainly in term babies (review).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Mother on tramadol, baby jittery day 2", "ESC, non-drug care"],
["Cannot feed or sleep despite care", "Morphine"],
["Seizure day 3", "Exclude glucose, calcium, sepsis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Poor weight gain, seizures, prolonged stay ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Social support, maternal treatment, developmental follow-up ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exposed newborn", [F.s("Score from 2–3 h"), F.a, F.e("Non-drug care with mother"), F.a, F.e("Morphine if not eating/sleeping/consoling")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Separating mother and baby", "Worse withdrawal", "Room-in"],
["Judgemental questions", "Hidden use", "Non-judgemental"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two scoring approaches?", "Finnegan, Eat-Sleep-Console.")}
${qa("Intern/MO", "First-line care?", "Non-pharmacological (review).")}
${qa("Specialist", "Morphine dose?", "0.05–0.1 mg/kg 3–4-hourly (protocol).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Indiana IPQIC NAS protocols; PMC7780959; PMC6451877; SESLHD neonatal withdrawal procedure; University of Iowa NAS guideline — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Protocols, reviews", "<span class='warn'>Search summaries</span>", "Core"],
["Onset times, phenobarbital", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "naschk"]], "qc")}
` }
]
});
