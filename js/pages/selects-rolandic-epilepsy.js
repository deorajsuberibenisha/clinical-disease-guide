/* Self-limited epilepsy with centrotemporal spikes (SeLECTS, rolandic epilepsy) — NEW (batch N-324, 22 Dec 2026). Related: epilepsy-child, childhood-absence-epilepsy, juvenile-myoclonic-epilepsy, eeg-interpretation, developmental-epileptic-encephalopathies, parasomnias-child, learning-disorders, adhd, statusep-child, sleep-problems-child. Sources (search summaries): NICE epilepsies guideline evidence review (GID-NG10453 — lamotrigine or levetiracetam first line for SeLECTS; carbamazepine/oxcarbazepine second line; sultiame UK licence Jan 2025); StatPearls; SCHN epilepsy clinician handbook (often no treatment; wean after 18 months–2 years seizure-free); review (PMC8087164 — remission by 16; CTS features do not predict prognosis); Cochrane CD006779 (sulthiame vs placebo remission); NIHR sulthiame briefing 2024. Age, semiology, EEG, atypical variants, MRI, comorbidity recalled, marked. Calculator: selectscalc. */
registerPage({
id: "selects-rolandic-epilepsy",
title: "Self-limited epilepsy with centrotemporal spikes (SeLECTS, rolandic epilepsy)",
subtitle: "The commonest childhood focal epilepsy (recalled). Recalled presentation: Age 4–10 years with brief nocturnal or awakening seizures: one-sided face twitching, drooling, guttural sounds, speech arrest with retained awareness, sometimes generalising; Normal development and examination; EEG: centrotemporal spikes activated by sleep; Course and treatment (via search summary): Almost all remit by age 16; Treatment is often not needed for infrequent seizures; NICE: lamotrigine or levetiracetam first line, then carbamazepine or oxcarbazepine; sulthiame licensed in the UK 2025 with RCT support; Wean after 18–24 months seizure-free; Recalled: atypical features (daytime seizures, cognitive regression, continuous spike-wave in sleep) need specialist review; MRI only if atypical; learning and attention problems can occur.",
age: "Children (4–10 years)", specs: ["paeds","neuro"],
keywords: ["self-limited epilepsy centrotemporal spikes","rolandic epilepsy","benign childhood epilepsy","nocturnal seizure child drooling","hemifacial twitching speech arrest","centrotemporal spikes EEG sleep","remission by adolescence","no treatment infrequent seizures","levetiracetam lamotrigine child","sulthiame","carbamazepine worsening atypical","EEG sleep deprived child"],
related: ["epilepsy-child","childhood-absence-epilepsy","juvenile-myoclonic-epilepsy","eeg-interpretation","developmental-epileptic-encephalopathies","parasomnias-child","learning-disorders","adhd","statusep-child","sleep-problems-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A healthy school-age child with brief seizures from sleep — one side of the face twitching, drooling, gurgling and unable to speak while aware — has self-limited epilepsy with centrotemporal spikes until proven otherwise: confirm with a sleep EEG, reassure that it remits by adolescence, often avoid medication for infrequent seizures, use levetiracetam, lamotrigine or sulthiame when needed, and refer atypical cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Age</h4><p>4–10 y.</p></div>
<div><h4>When</h4><p>Sleep/waking.</p></div>
<div><h4>Seizure</h4><p>Face, drool, speech.</p></div>
<div><h4>EEG</h4><p>CT spikes.</p></div>
<div><h4>Course</h4><p>Remits by 16.</p></div>
<div><h4>Drugs</h4><p>Often none.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, EEG is available at JDWNRH; reassure families strongly — many children need no drugs; levetiracetam and carbamazepine are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~15–25% of childhood epilepsy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Age-related cortical hyperexcitability of the rolandic region; genetic susceptibility.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether to treat; carbamazepine worsening atypical forms.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hemifacial sensorimotor seizures, hypersalivation, speech arrest, nocturnal GTCS.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parasomnias, structural focal epilepsy, atypical/encephalopathic variants, Panayiotopoulos syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Sleep/sleep-deprived EEG; MRI only if atypical.</li></ul>
` },

{ id: "staging", title: "SeLECTS tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="selectscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; treat if frequent; wean.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("lamotrigine")}; ${dr("carbamazepine")}; sulthiame.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Learning concerns: school support, assess.</li><li>Atypical evolution: urgent neurology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Single nocturnal seizure", "No drug; safety advice"],["Weekly seizures, distressed family", "Levetiracetam/lamotrigine/sulthiame"],["School decline, frequent daytime seizures", "Sleep EEG for ESES; specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rarely atypical evolution; learning/attention problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 monthly; stop drugs after 18–24 months seizure-free.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nocturnal facial seizure, child", [F.s("Sleep EEG"), F.a, F.d("Typical SeLECTS?"), F.b([["Yes", F.e("Reassure ± drug if frequent")], ["No", F.e("MRI, specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating every child", "Side effects", "Shared decision"],["Awake EEG only", "Missed spikes", "Sleep EEG"],["Ignoring school decline", "Missed ESES", "Re-EEG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest childhood focal epilepsy?", "SeLECTS.")}
${qa("Intern/MO", "EEG finding?", "Centrotemporal spikes.")}
${qa("Specialist", "Prognosis?", "Remission by 16.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE epilepsies evidence review (via search summary). <a href="https://www.nice.org.uk/guidance/GID-NG10453/documents/evidence-review" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">SCHN SeLECTS handbook (via search summary). <a href="https://www.schn.health.nsw.gov.au/epilepsy-clinician-handbook-pennsw/syndromes/self-limited-epilepsy-centrotemporal-spikes-epilepsy" target="_blank" rel="noopener">SCHN</a></li>
<li id="ref-3">SeLECTS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8087164/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drugs, prognosis", "<span class='warn'>Search summary</span>", "NICE/reviews"],["Semiology, variants", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "selectscalc"]], "qc")}
` }
]
});
