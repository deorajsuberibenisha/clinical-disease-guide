/* Brief resolved unexplained event (BRUE) and sudden unexpected infant death (SUID/SIDS) — NEW (batch N-99, 14 Dec 2026).
   Related: apnoea-child, breath-holding-spells, child-abuse, pertussis, febinfant-child, inherited-arrhythmia-syndromes, epilepsy-child, breastfeeding, immunisation-schedule.
   Sources read: Bhutan STG 2024 — no BRUE/SIDS section (grep 0). Merck Manual Professional, Brief Resolved Unexplained Events (BRUE):
   definition (< 1 year, < 1 min, resolved, unexplained; cyanosis/pallor, abnormal breathing, tone, responsiveness), ALTE history,
   SIDS vs BRUE differences (age peak, sex ratio, prematurity, sleep), causes (GORD with laryngospasm, seizures, infections incl.
   pertussis, sepsis, cardiac, metabolic, abuse), lower-risk criteria (age > 60 days, GA ≥ 32 and PCA ≥ 45 weeks, single event,
   no CPR by trained provider, no concerning history/exam; 87–94% are higher-risk), low-risk testing (pulse oximetry observation, ECG,
   pertussis), treatment (education, CPR training, no home monitors, review in 24 h), recurrence ~10%. Merck SUID and SIDS: definitions,
   US rate ~1/1000 (41% SIDS, 31% undetermined, 28% ASSB), peak 1–4 months, 90% < 6 months, triple-risk model, serotonin brainstem,
   sibling risk > 4-fold, AAP 2022 safe-sleep recommendations, management of the family. Marked: Bhutan cultural sleeping practices (LB.loc),
   tests list for higher-risk infants partly expert. No image used. */
registerPage({
id: "brue-sids",
title: "Brief resolved unexplained event (BRUE) and sudden infant death (SIDS)",
subtitle: "A BRUE is a short, frightening episode in a baby under 1 year — colour change, abnormal breathing, floppiness or stiffness, or unresponsiveness — that lasts under a minute, has fully resolved and has no explanation after a careful history and examination. Most are harmless. SIDS is the sudden death of a healthy infant during sleep; safe sleep practices prevent many deaths. The two are separate conditions.",
age: "Infants (< 1 year)", specs: ["paeds", "emerg"],
keywords: ["BRUE", "brief resolved unexplained event", "ALTE", "apparent life-threatening event", "SIDS", "sudden infant death syndrome", "SUID", "sudden unexpected infant death", "cot death", "crib death", "safe sleep", "back to sleep", "bed sharing", "infant apnoea", "baby stopped breathing", "baby turned blue"],
related: ["apnoea-child", "breath-holding-spells", "child-abuse", "pertussis", "febinfant-child", "inherited-arrhythmia-syndromes", "epilepsy-child", "breastfeeding", "immunisation-schedule", "infant-colic"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">If the baby is well now and the event is unexplained, check the <b>lower-risk criteria</b> (age &gt; 60 days, born ≥ 32 weeks and corrected age ≥ 45 weeks, first event, &lt; 1 min, no CPR by a trained provider, no worrying history or examination). Lower-risk infants need only brief monitoring, an ECG, education and review in 24 h (Merck).${r(1)} Prevent SIDS: <b>back to sleep, own firm flat surface in the parents' room, no soft bedding, breastfeed, no smoke</b> (Merck/AAP 2022).${r(2)}</p>
<div class="glance">
<div><h4>BRUE</h4><p>&lt; 1 year, &lt; 1 min, resolved, unexplained.</p></div>
<div><h4>Lower-risk</h4><p>Only 6–13% of BRUEs.</p></div>
<div><h4>Recurrence</h4><p>About 10%.</p></div>
<div><h4>SIDS peak</h4><p>1–4 months; 90% before 6 months.</p></div>
<div><h4>Biggest risks</h4><p>Prone sleep, bed sharing, soft bedding, smoke.</p></div>
<div><h4>Never</h4><p>Home monitors to prevent SIDS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No BRUE/SIDS section in the Bhutan STG 2024 ${r(3)}. In Bhutan babies commonly share the family bed, are swaddled tightly and covered with heavy blankets in cold houses, and some households burn wood or use bukhari stoves indoors — all relevant to sleep safety and carbon monoxide ${LB.loc()}. Teach safe sleep at every postnatal and immunisation visit (MCH handbook visits). Sudden infant deaths should be reported and the family offered support; a police/medico-legal process may be required ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Feature", "BRUE", "SIDS"], [
["Definition", "Infant &lt; 1 year; sudden, brief (&lt; 1 min), resolved event: cyanosis/pallor, absent/irregular breathing, marked tone change, altered responsiveness; no cause found (Merck)", "Sudden unexpected death of an apparently healthy infant &lt; 1 year, unexplained after autopsy, scene investigation and history (Merck)"],
["Old name", "ALTE (apparent life-threatening event)", "Cot/crib death; part of SUID"],
["Age", "Mostly first months", "Peak 1–4 months (Merck)"],
["Sex", "1:1", "Boys 1.5:1"],
["Link to sleep", "Weak; feeding-related events common", "Strong (prone, sofa, night)"],
["Relationship", "Not 'near-miss SIDS' — distinct conditions (Merck)", ""]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("SIDS: triple-risk model (Merck)", [F.b([["Vulnerable infant", F.e("Brainstem serotonin defect, prematurity, gene variants (cardiac/neuro)")], ["Critical age", F.e("1–4 months — developing control of breathing and arousal")], ["Outside stressor", F.e("Prone sleep, soft bedding, overheating, smoke")]]), F.a, F.e("Hypoxia + failure to arouse/auto-resuscitate → death")])}
<p>BRUE causes when one is found: reflux with laryngospasm or swallowing problems, seizures, breath-holding, infections (RSV, pertussis), sepsis, arrhythmia, metabolic disease, and abuse (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck / AAP", "Common practice", "This guide"], [
["Bed sharing", "Not recommended 0–12 months", "Very common in Bhutan and South Asia", "Advise a separate cot/basket beside the parents' bed; if co-sleeping, remove risks (no alcohol, smoke, sofa, pillows)" + LB.exp()],
["Admission after BRUE", "Not needed for lower-risk infants", "Many admit all", "Admit higher-risk infants"],
["Home apnoea monitors", "Do not use to prevent SIDS", "Sometimes requested", "Not recommended"],
["Dummy (pacifier)", "Offer at sleep times", "Often discouraged for breastfeeding", "Offer once breastfeeding is established " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Take the history (Merck)</h4>
<ul>
<li>Exactly what was seen: colour (blue = central cyanosis; red face alone is not a BRUE), breathing, tone, eyes, sounds, duration.</li>
<li>What was done: stimulation, mouth-to-mouth, CPR.</li>
<li>Relation to feeding (choking/vomiting), sleep, crying.</li>
<li>Birth gestation, perinatal problems; feeding, growth, development; recent illness, cough, exposures.</li>
<li>Maternal/caregiver drugs, smoking, alcohol; family history of sudden death, long QT, deafness, early infant deaths.</li>
<li>Features suggesting abuse: story does not match, events only with one carer, bruises, torn frenulum (Merck).</li>
</ul>
<p>Examination should be completely normal (temperature, vital signs, SpO₂, growth, fontanelle, tone, skin, eyes/fundi).</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Cause", "Clue"], [
["Choking on a feed / reflux", "During/after feeds, coughing, gagging — explained, not BRUE"],
["Periodic breathing", "Normal pauses &lt; 20 s in newborns"],
["Breath-holding", "After crying — older infants (see breath-holding-spells)"],
["Seizure", "Rhythmic jerks, eye deviation, recurrent (see epilepsy-child)"],
["Pertussis, RSV, sepsis, meningitis", "Cough, fever, unwell (see pertussis, febinfant-child)"],
["Arrhythmia (long QT, WPW)", "ECG; family history"],
["Non-accidental injury / smothering", "Inconsistent story; bruises; retinal haemorrhage (see child-abuse)"],
["Metabolic disease, hypoglycaemia", "Recurrent, poor feeding"],
["Carbon monoxide", "Indoor stove; several family members unwell (see carbon-monoxide)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Group", "Tests", "Source"], [
["Lower-risk BRUE", "Brief observation (1–4 h) with continuous pulse oximetry; 12-lead ECG; pertussis test if suggested", "Merck"],
["Lower-risk — avoid", "Routine bloods, imaging, EEG, sleep studies, reflux studies", "Merck/AAP"],
["Higher-risk BRUE", "Guided by story: FBC, glucose, electrolytes, gas/lactate, urine, respiratory PCR, ECG ± echo, EEG, skeletal survey + CT head + fundoscopy if abuse possible, metabolic screen if recurrent", "Merck " + LB.exp("list")],
["SIDS", "Full autopsy, scene investigation, review of history (required for the diagnosis)", "Merck"]])}
` },

{ id: "staging", title: "BRUE risk tool", html: `
<p>Enter age and gestation, describe the event and tick concerns: the tool decides whether it is a BRUE and whether the infant is lower or higher risk (AAP 2016 criteria via Merck).</p>
<div class="calc" data-calc="bruerisk"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>BRUE</h4>
<ul>
<li><b>Lower-risk:</b> reassure, teach infant CPR and safe sleep, remove smoke exposure, follow-up within 24 h; no home monitor (Merck) ${r(1)}.</li>
<li><b>Higher-risk:</b> admit for monitoring and targeted tests; treat any cause found; CPR training for carers (Merck).</li>
<li>Suspected abuse: admit, protect the child, follow child-protection procedures (see child-abuse).</li>
</ul>
<h4>Sudden infant death</h4>
<ul>
<li>Resuscitate unless clearly dead for some time; then support the family — allow them to hold the baby, explain the need for autopsy and investigation without blame (Merck) ${r(2)}.</li>
<li>Offer bereavement follow-up; siblings have a &gt; 4-fold higher risk — extra safe-sleep counselling for the next baby (Merck).</li>
</ul>
<h4>Prevention — safe sleep (AAP 2022 via Merck)</h4>
<ul>
<li>On the <b>back</b> for every sleep; firm, flat, non-inclined surface.</li>
<li>Room-share without bed-sharing, ideally for at least 6 months.</li>
<li>No pillows, quilts, toys, bumpers or loose blankets in the sleep space; avoid overheating and covering the head.</li>
<li>Breastfeed; offer a dummy at sleep times; vaccinate on schedule.</li>
<li>No smoking, alcohol or drugs in pregnancy and around the baby.</li>
<li>Supervised tummy time while awake (15–30 min a day by 7 weeks).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No routine medicines for BRUE. Treat the cause if found (e.g. ${dr("azithromycin")} for pertussis; antiseizure medicine for seizures). Reflux medicines (omeprazole) do not prevent BRUE and are not recommended for lower-risk infants ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm infants", "Higher SIDS risk; back sleeping as soon as medically possible in hospital (Merck)"],
["Infants of smoking mothers", "Risk for both SIDS and BRUE (Merck)"],
["Sibling of a SIDS baby", "&gt; 4-fold risk; ECG if family arrhythmia history (Merck)"],
["Cold houses", "Dress the baby in layers/sleep sack rather than heavy quilts; no head covering " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3-month-old, term, went pale and floppy for 20 s during a feed, now well", "Explained (feeding) — feeding advice; not BRUE; if no clear link and lower-risk: ECG, short observation"],
["6-week-old, event lasting 2 min, grandmother gave breaths", "Higher-risk (age, duration) — admit and investigate"],
["Second event in a week, always with the same carer", "Consider abuse — admit, skeletal survey, fundoscopy"],
["Mother asks for an apnoea monitor", "Explain monitors do not prevent SIDS; teach CPR and safe sleep"],
["Infant found dead in the morning in the parents' bed", "Support family; notify; autopsy; counsel for future babies"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Outcome", "Source"], [
["BRUE recurrence ~10%", "Merck"],
["Missed serious diagnosis (seizure, abuse, infection, arrhythmia) — mainly in higher-risk infants", "Merck"],
["Parental anxiety", "Merck"],
["SIDS: death; prolonged family grief; guilt", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review within 24 h after a lower-risk BRUE (Merck) ${r(1)}.</li>
<li>Check growth, feeding and development at the next visits; return at once if another event occurs.</li>
<li>Bereaved families: follow-up visit to discuss the autopsy; mental-health support.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant had a frightening event", [F.d("Unwell now or cause found?"), F.a, F.b([["Yes", F.e("Not BRUE — treat the cause")], ["No", F.e("BRUE: apply lower-risk criteria")]]), F.a, F.b([["Lower-risk", F.e("ECG, 1–4 h oximetry, education, review in 24 h")], ["Higher-risk", F.e("Admit, targeted tests, consider abuse")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling a feed-related choke a BRUE", "Unneeded tests", "BRUE = unexplained"],
["Big work-up for every lower-risk infant", "Harm, false positives, cost", "ECG + brief observation"],
["Forgetting abuse", "Child sent home to danger", "Story vs findings; same carer"],
["Prescribing a home monitor", "False reassurance", "CPR and safe sleep teaching"],
["Advising prone sleep for reflux", "Raises SIDS risk", "Back to sleep always"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the 4 features that can make up a BRUE.", "Cyanosis/pallor; absent/decreased/irregular breathing; marked change in tone; altered responsiveness (Merck).")}
${qa("Student", "Peak age of SIDS?", "1–4 months; 90% before 6 months (Merck).")}
${qa("Intern/MO", "List the lower-risk BRUE criteria.", "Age > 60 days; GA ≥ 32 weeks and corrected age ≥ 45 weeks; first event; < 1 min; no CPR by trained provider; no concerning history or exam (Merck).")}
${qa("Intern/MO", "Which test is recommended for all lower-risk BRUEs?", "12-lead ECG (with brief pulse-oximetry observation) (Merck).")}
${qa("Specialist", "Is BRUE a SIDS precursor?", "No — different age, sex ratio, risk factors and response to back-to-sleep campaigns (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Brief resolved unexplained events (BRUE). <a href="https://www.merckmanuals.com/professional/pediatrics/sudden-unexpected-infant-death-and-brief-resolved-unexplained-events/brief-resolved-unexplained-events-brue" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Sudden unexpected infant death (SUID) and sudden infant death syndrome (SIDS) (AAP 2022 safe-sleep recommendations). <a href="https://www.merckmanuals.com/professional/pediatrics/sudden-unexpected-infant-death-and-brief-resolved-unexplained-events/sudden-unexpected-infant-death-suid-and-sudden-infant-death-syndrome-sids" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no BRUE/SIDS section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["Merck BRUE, Merck SUID/SIDS", "<span class='pass'>Read directly</span>", "Lower-risk criteria, safe-sleep list"],
["Co-sleeping adaptation, higher-risk test list, dummy timing", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "bruerisk"]], "qc")}` }
]
});
