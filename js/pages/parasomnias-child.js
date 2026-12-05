/* Parasomnias in children: night terrors, sleepwalking, confusional arousals, nightmares (plus adult notes). NEW disease (batch N-39, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Sleep problems in children (Sulkes, May/Oct 2025: NREM phenomena cluster early in
   the night, REM later; nightmares are REM dreams with vivid recall, more with stress or frightening media, diary if frequent; night
   terrors — NREM incomplete awakening with extreme fear in the first hours of sleep, ages 3–8, screaming, fast heart and breathing,
   unaware of parents, cannot be comforted, no detailed recall; one-third also sleepwalk; about 13% of children sleepwalk at least once,
   peak age 10; almost always stop on their own; treatment rarely needed; iron for periodic leg movements; consider OSA if snoring and
   thrashing). Merck — Parasomnias (Schwab, Jul 2026: sleepwalking from N3 sleep, late childhood/adolescence; sleep deprivation, poor
   sleep hygiene, family history, caffeine and stimulants as triggers; protect from injury — door alarms, low bed, remove sharp
   objects, mattress on floor; clonazepam at bedtime if behavioural measures fail, with significant adverse effects; night terrors —
   reassurance mainstay in children; benzodiazepine only if daily activities affected; nightmares — treat underlying distress; REM
   sleep behaviour disorder mainly older adults, linked to Parkinson disease, clonazepam or melatonin). Mainieri et al., Diagnostics
   2023 (full text PMC10093221: NREM parasomnias — disorders of arousal; lifetime prevalence about 7%; identify predisposing, priming and
   precipitating factors; home video recordings; video-polysomnography for red flags — adult onset, stereotyped or repetitive movements,
   high episode frequency, injury, forensic issues — and to separate sleep-related hypermotor epilepsy (FLEP scale); management —
   sleep hygiene and regular sleep, avoid sleep deprivation, safety measures, treat sleep apnoea and periodic leg movements, remove
   inducing drugs, psychotherapy; scheduled awakenings 15–20 min before usual episode for 1–4 weeks in children; clonazepam evidence
   mostly adult case series; melatonin insufficient evidence). Bhutan: STG 2024 no section. NEML 2025: clonazepam 0.5 mg (specialist). */
registerPage({
id: "parasomnias-child",
title: "Night Terrors, Sleepwalking and Nightmares (Parasomnias)",
subtitle: "Night terrors and sleepwalking happen in the first hours of sleep: the child screams or wanders, cannot be comforted and remembers nothing. Nightmares come later in the night and the child wakes and remembers the dream. Both are common and usually outgrown. Keep the child safe, avoid sleep deprivation, do not wake them during a terror, and try scheduled awakenings. Stereotyped, very frequent or injurious episodes need assessment for epilepsy",
age: "Children 3–12 years mainly; notes for adolescents and adults", specs: ["paeds", "neuro", "psych"],
keywords: ["night terrors", "sleep terrors", "pavor nocturnus", "sleepwalking", "somnambulism", "confusional arousal", "nightmares", "parasomnia", "child screaming at night", "sleep talking", "NREM parasomnia", "disorder of arousal", "scheduled awakenings", "REM sleep behaviour disorder", "sleep-related epilepsy"],
related: ["insomnia-adult", "epilepsy-child", "adenoid-snoring-child", "restless-legs", "ptsd-adult", "adhd-autism-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Parasomnias are unwanted behaviours during sleep. In children the common ones are <b>night terrors</b> and <b>sleepwalking</b> (partial arousals from deep non-REM sleep) and <b>nightmares</b> (frightening REM dreams) (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Night terrors</h4><p>Ages 3–8; first hours of sleep; screaming, fear, sweating, cannot be comforted; no memory.</p></div>
<div><h4>Sleepwalking</h4><p>About 13% of children at least once, peak around 10 years; a third of children with terrors also sleepwalk.</p></div>
<div><h4>Nightmares</h4><p>Later in the night; child wakes fully, is scared and remembers the dream.</p></div>
<div><h4>Triggers</h4><p>Too little sleep, irregular bedtimes, illness, stress, snoring (sleep apnoea), restless legs.</p></div>
<div><h4>Treat</h4><p>Reassure, regular sleep, safe bedroom; <b>scheduled awakenings</b> if episodes occur at a set time.</p></div>
<div><h4>Refer</h4><p>Stereotyped, several per night, injuries, daytime episodes or onset in adulthood — think epilepsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no parasomnia section. NEML 2025 has clonazepam 0.5 mg, but drug treatment is rarely needed in children and should be specialist-led (Merck). Families often share a room, which helps parents notice and film episodes; secure stairs, balconies, windows, fireplaces and stoves (bukhari) for sleepwalkers. Night terrors are not spirit possession or a mental illness — explain this kindly. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Feature", "Night terror / confusional arousal / sleepwalking", "Nightmare"], [
["Sleep stage", "Deep non-REM (N3) — disorder of arousal", "REM (dream) sleep"],
["Time of night", "First third (first few hours)", "Last third, early morning"],
["Behaviour", "Screams, thrashes, sits up or walks; eyes open; looks terrified; fast heart and breathing", "Wakes crying or frightened"],
["Responds to parent", "No — confused, cannot be comforted", "Yes — seeks comfort"],
["Memory", "None or fragments", "Vivid recall of the dream"],
["Age", "Terrors 3–8 years; sleepwalking peak ~10 years", "Any age; common in children"]])}
<p>Sources: Merck sleep problems in children; Mainieri 2023.${r(1)}${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Disorder of arousal", [F.s("Predisposed child (family history)"), F.a, F.e("Priming: sleep deprivation, irregular sleep, fever, stress"), F.a, F.e("Trigger: noise, full bladder, snoring/apnoea, leg movements"), F.a, F.e("Partial arousal from deep sleep: body awake, mind asleep"), F.a, F.ok("Terror, confusion or walking; returns to sleep; no memory")])}
<p>Deep non-REM sleep is greatest early in the night, which is why terrors and sleepwalking cluster in the first hours, while REM and nightmares increase towards morning (Merck; Mainieri).${r(1)}${r(3)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025–26", "Mainieri 2023", "This guide"], [
["Medicines in children", "Rarely needed; benzodiazepine or some antidepressants if daily life affected", "Evidence mainly from adult case series; melatonin evidence insufficient", "Non-drug first; specialist for any medicine"],
["Scheduled awakenings", "Not mentioned", "15–20 min before the usual episode for 1–4 weeks", "Try when episodes occur at a predictable time"],
["Video-polysomnography", "Polysomnography if diagnosis unclear", "For red flags and atypical cases; home video useful", "Home video first; refer if red flags"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Night terror</b>: sudden scream in the first few hours after falling asleep, sits up, terrified face, sweating, fast breathing; cannot be woken or comforted; settles after a few minutes and goes back to sleep; no memory in the morning (Merck).${r(1)}</li>
<li><b>Sleepwalking</b>: sits, walks or does complex acts with eyes open but without recognition; may mumble; may injure self on stairs or obstacles (Merck).${r(2)}</li>
<li><b>Confusional arousal</b>: sits up confused, moaning or crying, without leaving the bed (Mainieri).</li>
<li><b>Nightmare</b>: wakes from a frightening dream, fully alert, remembers it, needs comfort (Merck).</li>
<li>Ask about snoring, pauses in breathing, restless legs, bedtime, screen use, stress at home or school.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (Mainieri; Merck)"], [
["Sleep-related hypermotor (frontal lobe) epilepsy", "Brief, stereotyped episodes, often several a night, any time of night, sometimes from light sleep; dystonic postures; persists"],
["Nightmares, PTSD", "REM timing, full waking, recall"],
["Obstructive sleep apnoea", "Snoring, pauses, thrashing — can trigger arousals"],
["Restless legs / periodic leg movements", "Leg discomfort, kicking; iron deficiency"],
["Nocturnal panic attack", "Wakes fully with fear and remembers"],
["REM sleep behaviour disorder", "Acts out dreams; older adults; link with Parkinson disease (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Usually none: diagnosis from the history (Merck).${r(2)}</li>
<li><b>Home video</b> of an episode helps confirm the type (Mainieri).${r(3)}</li>
<li><b>Video-polysomnography</b> (with extended EEG) for red flags: stereotyped or repetitive movements, very frequent episodes, injury, onset in adulthood, or suspected epilepsy (Mainieri).</li>
<li>Ferritin if restless legs or periodic leg movements are suspected (Merck).</li>
<li>Sleep study or ENT review if snoring with pauses (Merck).</li>
</ul>
` },

{ id: "staging", title: "Night-time episode tool", html: `
<p>Answer about the episodes; the tool suggests the likely type, red flags and a plan.</p>
<div class="calc" data-calc="nightplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Night terrors, sleepwalking, confusional arousals</h4>
<ol>
<li><b>Reassure</b>: common, not harmful to the brain, not a psychiatric illness, almost always outgrown (Merck).${r(1)}</li>
<li><b>During an episode</b>: stay calm, keep the child safe, do not try to wake or restrain; guide a sleepwalker back to bed gently.</li>
<li><b>Regular, sufficient sleep</b>: avoid sleep deprivation and late irregular bedtimes; avoid caffeine and stimulants (Merck; Mainieri).${r(2)}${r(3)}</li>
<li><b>Safe bedroom</b>: lock windows and outside doors, gate stairs, door alarm or bell, low bed or mattress on the floor, remove sharp objects (Merck).</li>
<li><b>Scheduled awakenings</b>: if episodes happen at a predictable time, gently wake the child 15–20 minutes before it, every night for 1–4 weeks (Mainieri).</li>
<li><b>Treat triggers</b>: sleep apnoea, restless legs or periodic leg movements (iron if ferritin is low), stress; stop medicines that may induce episodes (Merck; Mainieri).</li>
<li><b>Medicine</b> only for frequent, dangerous or disruptive episodes that persist despite the above — specialist decision; clonazepam has the most experience, mainly in adults, with significant side effects (Merck; Mainieri).</li>
</ol>
<h4>Nightmares</h4>
<p>Comfort the child; calm bedtime routine; avoid frightening films or games before bed; keep a diary of the day before nightmares to find triggers if frequent; look for stress, trauma or anxiety (Merck).${r(1)}</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
["Clonazepam (NEML 0.5 mg)", "Specialist only — persistent, dangerous disorders of arousal; REM sleep behaviour disorder in adults (Merck)", "Sedation, dependence; dose not given here (<span class='unv'>Not read</span> for children)"],
[dr("ferrous"), "Iron deficiency with restless legs or periodic leg movements (Merck)", "Dose as for iron deficiency"],
["Melatonin (not NEML)", "Evidence insufficient for NREM parasomnias (Mainieri); used for adult REM sleep behaviour disorder (Merck)", "—"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Toddlers and preschool", "Terrors common; reassure"],
["School-age", "Sleepwalking peaks around 10 years (Merck)"],
["Adolescents and adults", "Persistent disorders of arousal more common than thought (Mainieri); alcohol, stress and sleep loss as triggers; adult night terrors may link with psychological problems or alcohol (Merck)"],
["Children with autism or ADHD", "Sleep problems common; same principles"],
["Older adults acting out dreams", "REM sleep behaviour disorder — neurology review (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["5-year-old screams every night at 10 pm and remembers nothing", "Night terrors — reassure; regular bedtime; scheduled awakenings at 9.40 pm for 1–4 weeks"],
["12-year-old found walking outside at night", "Safety first: locks, alarms; regular sleep; review triggers; refer if persists"],
["Child has 5 brief stiffening episodes a night with the same posture", "Suspect sleep-related epilepsy — EEG / video-polysomnography"],
["Child with loud snoring and night terrors", "Treat sleep apnoea (adenotonsillar review)"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Injury from falls, windows, stairs, fire</li><li>Family sleep disruption and anxiety</li><li>Embarrassment (sleepovers, school trips)</li><li>Missed epilepsy or sleep apnoea</li><li>Side effects of sedative medicines</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review after trying sleep regularisation and scheduled awakenings. Refer to paediatric neurology or a sleep service if red flags appear or episodes persist and cause harm.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Sleep stages through one night (hypnogram)", src: "images/sleep-hypnogram.svg", mod: "Diagram", ctx: "Typical adult night from midnight to morning", loc: "Sleep stages", find: "Deep NREM 3 (slow wave) sleep mainly in the first cycles; REM periods longer towards morning", interp: "Night terrors and sleepwalking come from deep NREM sleep early in the night; nightmares from REM sleep later", by: "RazerM", page: "https://commons.wikimedia.org/wiki/File:Sleep_Hypnogram.svg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child frightened or moving at night", [F.d("Stereotyped, several per night, injuries or daytime episodes?"), F.a, F.b([["Yes", F.e("Possible epilepsy — EEG / video-polysomnography")], ["No", F.d("Wakes fully and remembers a dream?")]]), F.a, F.b([["Yes", F.ok("Nightmare: comfort, routine, look for stress")], ["No", F.s("Night terror / sleepwalking")]]), F.a, F.ok("Reassure, regular sleep, safe room, scheduled awakenings, treat snoring or restless legs")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waking or shaking a child in a night terror", "Prolongs confusion and agitation", "Stay close, keep safe"],
["Confusing terrors with nightmares", "Wrong advice", "Timing and recall"],
["Sedatives as first-line", "Side effects; rarely needed", "Sleep hygiene, safety, scheduled awakenings"],
["Missing nocturnal frontal lobe epilepsy", "Untreated seizures", "Video; refer stereotyped episodes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "From which sleep stage do night terrors arise?", "Deep NREM (N3, slow-wave) sleep, early in the night.")}
${qa("Intern/MO", "How do nightmares differ from night terrors?", "Nightmares are REM, later in the night, with full waking and recall.")}
${qa("Intern/MO", "Non-drug treatment for predictable night terrors?", "Scheduled awakenings 15–20 minutes before the usual time for 1–4 weeks.")}
${qa("Specialist", "Red flags needing video-polysomnography?", "Stereotyped or repetitive movements, high frequency, injury, adult onset, suspected epilepsy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sulkes SB. Sleep problems in children. Merck Manual Professional Version. 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/behavioral-problems-in-children/sleep-problems-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Schwab RJ. Parasomnias. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/parasomnias" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Mainieri G, Loddo G, Provini F, Nobili L, Manconi M, Castelnovo A. Diagnosis and management of NREM sleep parasomnias in children and adults. Diagnostics (Basel) 2023;13(7):1261. <a href="https://doi.org/10.3390/diagnostics13071261" target="_blank" rel="noopener">doi:10.3390/diagnostics13071261</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck (2 chapters)", "<span class='pass'>Read directly</span>", "Sleep problems in children; Parasomnias"],
["Mainieri 2023", "<span class='pass'>Read directly</span>", "Full text PMC10093221"],
["Timing and age facts", "<span class='pass'>2 sources</span>", "Merck + Mainieri"],
["Scheduled awakenings 15–20 min, 1–4 weeks", "<span class='unv'>Not read</span>", "Mainieri only"],
["Clonazepam dose in children", "<span class='unv'>Not read</span>", "Not given; specialist"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "nightplan"]], "qc")}` }
]
});
