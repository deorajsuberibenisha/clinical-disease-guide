/* Parasomnias in adults, including REM sleep behaviour disorder — NEW (batch N-267, 22 Dec 2026). Related: parasomnias-child, narcolepsy, insomnia-adult, osa-adult, parkinsons-adult, lewy-body-dementia, multiple-system-atrophy, ptsd-adult, epilepsy-adult, restless-legs. Sources: no search run for this topic this batch — content recalled from ICSD-3-TR (AASM 2023), AASM clinical practice guideline for the management of RBD (Howell 2023: melatonin and clonazepam conditional recommendations), Postuma et al. risk and predictors of phenoconversion in idiopathic RBD (Brain 2019: ~6.3%/year, 73.5% at 12 years), MDS prodromal PD criteria, marked. Calculator: parasomniacalc. */
registerPage({
id: "parasomnias-adult",
title: "Parasomnias in adults, including REM sleep behaviour disorder",
subtitle: "Unwanted events or behaviours during sleep. NREM parasomnias (disorders of arousal: sleepwalking, sleep terrors, confusional arousals, sleep-related eating): first third of the night, from deep sleep, with little recall. Often begin in childhood; triggered by sleep deprivation, alcohol, stress, OSA and sedative-hypnotics (zolpidem). REM parasomnias: REM sleep behaviour disorder (RBD): acting out vivid, often violent dreams (punching, kicking, shouting) because the normal REM atonia is lost; later in the night; the patient wakes quickly and recalls the dream. Mostly men over 50. Injuries to self or bed partner; Nightmare disorder (PTSD); Sleep paralysis; Idiopathic or isolated RBD is a strong prodromal marker of alpha-synucleinopathy: over 70–90% develop Parkinson's disease, dementia with Lewy bodies or MSA within 10–15 years (about 6% a year). Secondary RBD: antidepressants (SSRIs, SNRIs, TCAs, mirtazapine), narcolepsy, brainstem lesions, alcohol withdrawal. Diagnosis: history from the bed partner; video-polysomnography (REM sleep without atonia; required for definite RBD, ICSD-3); exclude OSA mimicking RBD (pseudo-RBD) and nocturnal frontal lobe seizures (brief, stereotyped, clustered, any time of night). Management: Safety first: remove sharp or dangerous objects, put the mattress on the floor, pad corners, partner sleeps separately, secure windows and doors (sleepwalking); Treat triggers: sleep deprivation, alcohol, OSA; review and withdraw provoking drugs; RBD: melatonin 3–12 mg at bedtime (first line, fewer side effects); clonazepam 0.25–1 mg (effective; caution with falls, OSA, cognitive impairment); Disclose and discuss the neurodegeneration risk sensitively; follow up for motor or cognitive signs; research (neuroprotection trials); NREM parasomnias: reassurance, sleep hygiene, scheduled awakenings; clonazepam or CBT for frequent dangerous episodes; Nightmares: imagery rehearsal therapy, prazosin (PTSD); Forensic issues: violent acts during sleep (sleepwalking defences) need expert sleep assessment.",
age: "Adults", specs: ["neuro","psych"],
keywords: ["parasomnias adults","REM sleep behaviour disorder","dream enactment","RBD Parkinson's prodrome synucleinopathy","sleepwalking adults","sleep terrors adults","confusional arousals","video polysomnography REM without atonia","melatonin RBD","clonazepam RBD","nocturnal frontal lobe epilepsy vs parasomnia","antidepressant induced RBD"],
related: ["parasomnias-child","narcolepsy","insomnia-adult","osa-adult","parkinsons-adult","lewy-body-dementia","multiple-system-atrophy","ptsd-adult","epilepsy-adult","restless-legs"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dream enactment later in the night in an older man = REM sleep behaviour disorder until proven otherwise — confirm with video-PSG, exclude OSA and nocturnal seizures, make the bedroom safe, use melatonin (or clonazepam), review antidepressants, and follow for Parkinson's/Lewy body/MSA; NREM parasomnias (sleepwalking, terrors) occur early in the night — treat triggers and keep safe.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Early night</h4><p>NREM.</p></div>
<div><h4>Late night</h4><p>RBD.</p></div>
<div><h4>RBD</h4><p>Synuclein prodrome.</p></div>
<div><h4>Confirm</h4><p>Video-PSG.</p></div>
<div><h4>Safety</h4><p>First.</p></div>
<div><h4>Drug</h4><p>Melatonin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Polysomnography is not routinely available in Bhutan — a careful bed-partner history (or a phone video of episodes) distinguishes most parasomnias from seizures; melatonin may need special procurement, while clonazepam is available; RBD may be interpreted spiritually, so explain the condition gently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safety, diagnosis, prognosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>NREM: incomplete arousal from deep sleep; RBD: brainstem (sublaterodorsal nucleus) degeneration → loss of REM atonia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Melatonin vs clonazepam first line.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Timing, recall, stereotypy, age.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nocturnal seizures, OSA arousals, nocturnal panic, dissociative episodes, delirium.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Video-PSG ± EEG; smell test, motor/cognitive exam in RBD.</li></ul>
` },

{ id: "staging", title: "Parasomnia classifier", html: `
<p>Enter features: the tool suggests the likely type and plan.</p>
<div class="calc" data-calc="parasomniacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safety, triggers, melatonin/clonazepam, follow-up.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Melatonin; clonazepam; ${dr("fluoxetine")} and other antidepressants may provoke RBD; prazosin (nightmares in PTSD).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: clonazepam falls/confusion — prefer melatonin.</li><li>Young adults with RBD: consider narcolepsy, antidepressants.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["65-year-old punches wife while dreaming", "RBD — safety, melatonin, PSG, neuro follow-up"],["Sleepwalking after starting zolpidem", "Stop zolpidem"],["Brief stereotyped nightly episodes, clusters", "Consider nocturnal frontal lobe epilepsy — EEG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Injuries, partner injury, relationship strain, neurodegeneration (RBD).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>RBD: annual motor/cognitive review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal behaviour in sleep", [F.s("Timing, recall, stereotypy"), F.a, F.d("Dream enactment late night?"), F.b([["Yes", F.e("RBD — PSG, safety, melatonin")], ["No", F.e("NREM parasomnia vs seizure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing RBD as 'bad dreams'", "Injury; missed prodrome", "Ask the bed partner"],["Clonazepam in OSA", "Worse breathing", "Exclude OSA"],["Ignoring antidepressant trigger", "Persisting RBD", "Medication review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "RBD sleep stage?", "REM.")}
${qa("Intern/MO", "RBD first-line drug?", "Melatonin (or clonazepam).")}
${qa("Specialist", "Idiopathic RBD phenoconversion?", "~6% per year to synucleinopathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Howell M, et al. AASM guideline: management of REM sleep behavior disorder (2023) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/36515157/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Postuma RB, et al. Phenoconversion in idiopathic RBD (Brain 2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30789229/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">AASM. International Classification of Sleep Disorders, 3rd ed, text revision (2023) (recalled). <a href="https://aasm.org/clinical-resources/international-classification-sleep-disorders/" target="_blank" rel="noopener">AASM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, RBD prognosis, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "parasomniacalc"]], "qc")}
` }
]
});
