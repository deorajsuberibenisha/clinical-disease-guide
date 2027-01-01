/* Pyridoxine-dependent epilepsy — NEW (batch N-434, 22 Dec 2026). Related: neoseizure-child, developmental-epileptic-encephalopathies, epilepsy-child, inborn-errors-metabolism, nonketotic-hyperglycinaemia, molybdenum-cofactor-deficiency, devdelay-child, intellectual-disability-adult, speech-language-delay, genetic-counselling. Sources (search summaries): Consensus guidelines for the diagnosis and management of pyridoxine-dependent epilepsy due to ALDH7A1 deficiency, J Inherit Metab Dis 2021;44(1):178–192 (PubMed 33200442 — enzyme deficiency in lysine oxidation, seizure control by pyridoxine with persisting developmental problems, lysine-restricted diet and pharmacological arginine as adjuncts, improved biochemistry and cognition in many but not all, limited evidence and family burden, guideline group composition); 2014 PDE Consortium recommendation (PubMed 24748525 — eligibility for lysine restriction, start as early as possible, duration undetermined); PMC11078710, PMC4270869. The dramatic response to intravenous pyridoxine with apnoea risk, late and partial responders, the alpha-aminoadipic semialdehyde marker being stable on treatment, the folinic acid-responsive identity, dosing and neuropathy caution, sick-day planning and antenatal pyridoxine recalled, marked. Calculator: pdecalc. */
registerPage({
id: "pyridoxine-dependent-epilepsy",
title: "Pyridoxine-dependent epilepsy",
subtitle: "International consensus guidelines (via search summary): pyridoxine-dependent epilepsy due to ALDH7A1 variants is an autosomal recessive condition caused by deficiency of alpha-aminoadipic semialdehyde dehydrogenase, a key enzyme in lysine oxidation; pyridoxine alone controls seizures, but most patients were reported to have developmental delay and intellectual disability, so a lysine-restricted diet and competitive inhibition of lysine transport using pharmacological doses of arginine have been recommended as adjunct therapies; these lysine-reduction therapies have resulted in improved biochemical parameters and cognitive development in many but not all patients, while the evidence remains limited and lysine restriction burdens families and can conflict with social and cultural traditions; the 2021 guideline was published in the Journal of Inherited Metabolic Disease (44(1):178–192) by a group including paediatric neurologists, biochemical geneticists, clinical geneticists, laboratory scientists and metabolic dietitians from 29 institutions in 16 countries; the 2014 consortium recommendation stated that all patients with confirmed antiquitin deficiency are eligible for adjunct treatment with a lysine-restricted diet unless pyridoxine alone has produced complete symptom resolution including normal behaviour and development, that restriction should start as early as possible, and that the optimal duration remains undetermined. Recalled: the classic presentation is seizures in the first hours to days of life that do not respond to standard antiseizure medicines but stop, often dramatically, within minutes of intravenous pyridoxine — and because apnoea and hypotonia can follow the first dose, it should be given where breathing can be supported; some children present later, up to about three years, and some respond only partially or need repeated doses, so a single negative trial does not exclude the diagnosis; seizures may also recur during febrile illness despite treatment; the biochemical marker is raised alpha-aminoadipic semialdehyde (and piperideine-6-carboxylate) in urine and plasma, which stays raised on treatment and so can be tested at any time, confirmed by ALDH7A1 sequencing; folinic acid-responsive seizures are the same disease, so a separate trial of folinic acid is no longer needed as a different diagnosis but may be added; pyridoxine is continued lifelong, typically 15–30 mg/kg/day in children with a maximum to avoid sensory neuropathy from very high doses; lysine restriction and arginine supplementation are added to improve development; families need a written sick-day plan with an extra pyridoxine dose during illness, and an emergency letter stating the diagnosis since the child may present to staff who do not know it; antenatal maternal pyridoxine has been used in subsequent pregnancies.",
age: "Newborns, infants and children", specs: ["neuro","paeds","neo"],
keywords: ["pyridoxine dependent epilepsy","aldh7a1","antiquitin","neonatal seizures not responding to drugs","vitamin b6 responsive seizures","alpha aminoadipic semialdehyde","lysine restricted diet","folinic acid responsive seizures"],
related: ["neoseizure-child","developmental-epileptic-encephalopathies","epilepsy-child","inborn-errors-metabolism","nonketotic-hyperglycinaemia","molybdenum-cofactor-deficiency","devdelay-child","intellectual-disability-adult","speech-language-delay","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with seizures that will not stop despite loading doses of standard antiseizure medicines should be given intravenous pyridoxine with breathing support ready, because seizures in pyridoxine-dependent epilepsy often stop within minutes — and apnoea can follow the first dose; the confirmatory marker, alpha-aminoadipic semialdehyde, stays raised during treatment so it can be sent at any time, and adding a lysine-restricted diet with arginine aims to protect development, which pyridoxine alone often fails to do.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Drug-resistant fits.</p></div>
<div><h4>Trial</h4><p>IV pyridoxine.</p></div>
<div><h4>Watch</h4><p>Apnoea after dose.</p></div>
<div><h4>Marker</h4><p>AASA in urine.</p></div>
<div><h4>Gene</h4><p>ALDH7A1.</p></div>
<div><h4>Add</h4><p>Lysine diet, arginine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ${dr("pyridoxine")} is cheap and available — give a trial in any newborn with seizures unresponsive to first- and second-line drugs, in a setting where ventilation is possible. Send urine for alpha-aminoadipic semialdehyde when a referral laboratory can be reached; it remains raised on treatment, so timing is not critical. Give the family an emergency letter ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but treatable; autosomal recessive ALDH7A1 deficiency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antiquitin deficiency lets piperideine-6-carboxylate accumulate, which inactivates pyridoxal-5-phosphate, so high-dose pyridoxine is needed to restore the active cofactor.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit, duration and burden of lysine restriction.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Seizures in the first hours to days, resistant to standard drugs.</li><li>Dramatic response to pyridoxine, sometimes with apnoea and hypotonia after the first dose.</li><li>Later or partial presentations; breakthrough seizures during fever.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pyridoxal phosphate-responsive epilepsy (PNPO)", "Responds to pyridoxal-5-phosphate, not pyridoxine"],["Nonketotic hyperglycinaemia", "Raised CSF glycine and ratio"],["Molybdenum cofactor deficiency", "Very low urate, positive urine sulphite"],["Hypoxic-ischaemic encephalopathy", "Birth events, no pyridoxine response"],["Hypocalcaemia or hypoglycaemia", "Corrected by treating the cause"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine and plasma alpha-aminoadipic semialdehyde (stable on treatment).</li><li>ALDH7A1 sequencing.</li><li>Glucose, calcium, ammonia, lactate; EEG and MRI.</li></ul>
` },

{ id: "staging", title: "Pyridoxine-dependent epilepsy tool", html: `
<p>Enter weight and age: the tool sets out the trial dose, maintenance and adjunct therapy.</p>
<div class="calc" data-calc="pdecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Intravenous pyridoxine trial with breathing support available.${r(1,2)}</li><li>Lifelong oral pyridoxine, typically 15–30 mg/kg/day in children.</li><li>Lysine-restricted diet and pharmacological arginine to support development.</li><li>Written sick-day plan with an extra dose during illness; emergency letter.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Very high pyridoxine doses risk sensory neuropathy — use the lowest effective dose and review.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Later-onset cases: a negative neonatal trial does not exclude the diagnosis.</li><li>Subsequent pregnancies: antenatal maternal pyridoxine has been used.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Apnoea after the first dose", "Support ventilation; this supports the diagnosis"],["Partial response", "Repeat doses; test alpha-aminoadipic semialdehyde anyway"],["Seizures during fever", "Extra pyridoxine per the sick-day plan; treat the infection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Developmental delay and intellectual disability despite seizure control; status epilepticus if treatment is interrupted.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly neurology, dietetic and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonatal seizures unresponsive to standard drugs", [F.s("Give intravenous pyridoxine with ventilation available"), F.a, F.d("Seizures stop?"), F.b([["Yes", F.e("Continue pyridoxine; send AASA and ALDH7A1; add lysine diet and arginine")], ["No", F.e("Trial pyridoxal-5-phosphate; pursue other metabolic causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Pyridoxine trial without airway support", "Apnoea unmanaged", "Give where ventilation is possible"],["Stopping after one negative trial", "Treatable epilepsy missed", "Repeat doses; test the marker"],["Assuming seizure control means normal development", "Delay unaddressed", "Consider lysine restriction and arginine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which vitamin?", "Pyridoxine (vitamin B6).")}
${qa("Intern/MO", "Which gene and marker?", "ALDH7A1; alpha-aminoadipic semialdehyde.")}
${qa("Specialist", "Why add lysine restriction and arginine?", "To lower toxic lysine metabolites and protect cognitive development.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Consensus guidelines for pyridoxine-dependent epilepsy due to ALDH7A1 deficiency, 2021 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33200442/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PDE Consortium recommendation on lysine restriction, 2014 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24748525/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme defect, adjunct lysine and arginine therapy, guideline provenance", "<span class='warn'>Search summary</span>", "Consensus guidelines"],["Trial technique and apnoea risk, marker stability, dosing, sick-day planning", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pdecalc"]], "qc")}
` }
]
});
