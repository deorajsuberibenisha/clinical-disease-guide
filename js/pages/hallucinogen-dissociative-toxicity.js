/* Hallucinogens and dissociatives (LSD, psilocybin, ketamine): acute and chronic harms — NEW (batch N-366, 22 Dec 2026). Related: stimulant-toxicity, acute-behavioural-disturbance, psychosis-adult, substance-use-adult, mushroom-poisoning, serotonin-syndrome, interstitial-cystitis, hydronephrosis-adult, ghb-toxicity, cannabis-use. Sources (search summaries): MSD Manual Professional Hallucinogens (hyperthermia and tachydysrhythmias need immediate intervention; benzodiazepines, cooling; restraint last resort; phenethylamine seizures/electrolytes; tryptamine CV effects; adulterants ketamine/PCP/DXM; HPPD); StatPearls LSD toxicity NBK553216; Simon et al. Ann Emerg Med 2024 psychedelic exposures; Systematic review "What urologists need to know about ketamine-induced uropathy" 2020 (PubMed 32212278 — ulcerative cystitis, hydronephrosis with contracted bladder, ureteral stenosis); 2023 review of KIC treatment (PubMed 36780131 — cessation first, then non-invasive, surgery); French Association of Urology 2024 national guidelines (PubMed 39368630). Talk-down, trauma, K-cramps, psychosis recalled, marked. Calculator: hallucalc. */
registerPage({
id: "hallucinogen-dissociative-toxicity",
title: "Hallucinogens and dissociatives (LSD, psilocybin, ketamine): acute and chronic harms",
subtitle: "Acute (via search summary): Hyperthermia and tachyarrhythmia need immediate action; Benzodiazepines for agitation or anxiety; external cooling; restraint only as a last resort; Phenethylamines (e.g. NBOMe) can cause seizures and electrolyte problems; Adulterants are common; Chronic: Hallucinogen persisting perception disorder (flashbacks); Ketamine uropathy: ulcerative cystitis, small contracted bladder, hydronephrosis. Stopping ketamine is first-line; then anti-inflammatories, intravesical treatment, surgery; Recalled: Calm environment (\"talk down\"); Trauma from behaviour; Ketamine also causes abdominal pain (\"K-cramps\") and cholestasis; Psychosis may unmask in those at risk;",
age: "Adolescents and young adults", specs: ["emerg","psych","uro"],
keywords: ["LSD","psilocybin","magic mushrooms","ketamine","hallucinogen toxicity","bad trip","HPPD","flashbacks","ketamine cystitis","ketamine uropathy","NBOMe","dissociative"],
related: ["stimulant-toxicity","acute-behavioural-disturbance","psychosis-adult","substance-use-adult","mushroom-poisoning","serotonin-syndrome","interstitial-cystitis","hydronephrosis-adult","ghb-toxicity","cannabis-use"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most people distressed after LSD, magic mushrooms or ketamine need a quiet room, reassurance and sometimes a benzodiazepine — but check temperature, heart rhythm, glucose and injuries, because hyperthermia, arrhythmias, seizures (especially with NBOMe sold as LSD) and accidents are the real dangers; regular ketamine users develop painful, frequent urination from ketamine cystitis that can shrink the bladder and damage the kidneys, and stopping ketamine is the most important treatment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Most</h4><p>Calm, reassure.</p></div>
<div><h4>Sedate</h4><p>Benzodiazepine.</p></div>
<div><h4>Danger</h4><p>Hyperthermia, VT.</p></div>
<div><h4>Fake LSD</h4><p>NBOMe seizures.</p></div>
<div><h4>Ketamine</h4><p>Bladder damage.</p></div>
<div><h4>Chronic</h4><p>HPPD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, wild psilocybin mushrooms grow in some districts; distinguish intentional use from accidental poisonous mushroom ingestion and ask about ketamine in young people with unexplained bladder symptoms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Growing recreational and therapeutic use (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>5-HT2A agonism (classic psychedelics); NMDA antagonism (ketamine, PCP, DXM).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antipsychotic use for agitation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Perceptual changes, anxiety, mydriasis, tachycardia; dissociation, nystagmus (ketamine).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stimulant/serotonin toxicity, anticholinergic toxidrome, encephalitis, primary psychosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Temperature, ECG, glucose, U&E, CK; urinalysis and renal ultrasound in ketamine users.</li></ul>
` },

{ id: "staging", title: "Hallucinogen tool", html: `
<p>Enter findings: the tool gives the plan.</p>
<div class="calc" data-calc="hallucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; benzodiazepines; cooling; urology for KIC.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diazepam")} or ${dr("lorazepam")}; ${dr("paracetamol")} for cystitis pain (avoid ongoing ketamine).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: safeguarding, education.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Temp 40 °C after 'LSD'", "Cooling, benzodiazepines, CK — likely NBOMe/stimulant"],["Daily ketamine, urinating every 20 min", "Stop ketamine, urology, renal USS"],["Persistent visual trails months later", "HPPD — psychiatry"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Trauma, hyperthermia, seizures, psychosis, bladder contracture, hydronephrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Substance services; urology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hallucinogen exposure", [F.s("Vitals, temp, ECG, glucose"), F.a, F.d("Hyperthermia, arrhythmia, seizure?"), F.b([["Yes", F.e("Resus: cooling, benzodiazepines")], ["No", F.e("Quiet room, reassurance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming benign 'bad trip'", "Missed hyperthermia", "Measure temperature"],["Treating KIC as UTI repeatedly", "Bladder destruction", "Ask about ketamine"],["Physical restraint first", "Hyperthermia, injury", "Sedate, de-escalate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line sedation?", "Benzodiazepine.")}
${qa("Intern/MO", "Ketamine bladder treatment?", "Stop ketamine.")}
${qa("Specialist", "Fake LSD with seizures?", "NBOMe.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual hallucinogens (via search summary). <a href="https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/hallucinogens" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Ketamine uropathy systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32212278/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">French ketamine cystitis guideline 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39368630/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Acute management, KIC", "<span class='warn'>Search summary</span>", "MSD/reviews"],["Talk-down, K-cramps", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hallucalc"]], "qc")}
` }
]
});
