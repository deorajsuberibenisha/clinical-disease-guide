/* Palpitations — approach in adults — NEW (batch N-138, 22 Dec 2026). Related: arrhythmia-adult, af-adult, wpw-syndrome, inherited-arrhythmia-syndromes, thyroid-adult, anxiety-adult, syncope-adult, anaemia-adult. Sources (search summaries): AAFP 2017 Palpitations: evaluation in primary care (Wexler) and AAFP 2024 Palpitations: evaluation, management and wearable devices; AAFP 2005 (Holter 24–48 h for daily symptoms, 2-week event recorder for infrequent); Merck/MSD Professional Palpitations (red flags: syncope/near-syncope, structural heart disease, family history of sudden death, exertional symptoms). Marked: Bhutan availability (local), drug details (expert). Calculator: palpwork. */
registerPage({
id: "palpitations-approach",
title: "Palpitations — approach in adults",
subtitle: "Most palpitations are benign (ectopics, sinus tachycardia, anxiety), but palpitations with syncope, exertion, known heart disease or a family history of sudden death need an ECG during symptoms and cardiology review.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["palpitations","heart racing","ectopic beats","Holter","event monitor","SVT symptoms","irregular heartbeat"],
related:["arrhythmia-adult","af-adult","wpw-syndrome","inherited-arrhythmia-syndromes","thyroid-adult","anxiety-adult","syncope-adult","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Palpitations are an awareness of the heartbeat. The resting ECG, thyroid and blood count find most causes; <b>ambulatory monitoring</b> is used when the history, examination and ECG do not explain the symptoms.${r(1,2)}</p>
<div class="glance">
<div><h4>Red flags</h4><p>Syncope, exertion, heart disease.</p></div>
<div><h4>Family</h4><p>Sudden death &lt; 40.</p></div>
<div><h4>ECG</h4><p>Every patient.</p></div>
<div><h4>Bloods</h4><p>TSH, Hb, K, Mg.</p></div>
<div><h4>Monitor</h4><p>Holter vs event.</p></div>
<div><h4>Drugs</h4><p>Stimulants, salbutamol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A 12-lead ECG is available at district hospitals; Holter monitoring and echocardiography are mainly at the national and regional referral hospitals ${LB.loc()}. Ask the patient to come to the nearest health centre for an ECG <b>during</b> an episode ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Cardiac arrhythmia", "Ectopics, AF, SVT, VT, bradycardia"],["Structural heart disease", "Valve disease, cardiomyopathy, RHD"],["Psychiatric", "Panic, anxiety (common)"],["Metabolic", "Thyrotoxicosis, hypoglycaemia, phaeochromocytoma"],["High output", "Anaemia, fever, pregnancy"],["Drugs/substances", "Caffeine, alcohol, salbutamol, decongestants, stimulants, cannabis"]])}
<p>Anxiety, thyroid disease, anaemia and medicines are common non-cardiac causes.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Awareness rises with forceful beats (the beat after an ectopic pause), fast rate, irregular rhythm or heightened attention to body sensations.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Holter (24–48 h) suits daily symptoms; a 2-week event recorder or patch is better and cheaper for less frequent symptoms.${r(1,3)} Consumer smartwatch ECGs can capture episodes but need confirmation ${r(2)}${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Onset/offset: sudden start and stop suggests SVT; gradual suggests sinus tachycardia.</li><li>Regular or irregular (ask the patient to tap it out).</li><li>Associated syncope, chest pain, breathlessness (red flags).</li><li>Triggers: exercise, caffeine, alcohol, drugs.</li><li>Palpitations at work or disturbing sleep make a cardiac cause somewhat more likely.${r(1)}</li><li>Examine: pulse, BP, murmurs, heart failure, thyroid, pallor.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Missed beat then thump", "Ectopics"],["Sudden onset, regular, fast, stops with Valsalva", "SVT"],["Irregular, older patient", "AF"],["With syncope or on exertion", "VT, inherited arrhythmia, HCM, aortic stenosis"],["Tremor, weight loss", "Thyrotoxicosis"],["Fear, tingling, sense of doom", "Panic attack (exclude arrhythmia first)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG in all: pre-excitation (WPW), long QT, Brugada pattern, LVH, Q waves, heart block.${r(1)} Non-specific ST/T changes in a symptomatic patient are not "normal".${r(1)}</li><li>FBC, TSH, electrolytes, glucose.</li><li>Echo if murmur, abnormal ECG or suspected structural disease.</li><li>Holter, event recorder or patch if the cause is still unclear.${r(3)}</li></ul>
` },

{ id: "staging", title: "Risk tool", html: `
<p>Enter the features: the tool sorts urgency and the monitoring choice (AAFP/Merck; cut-offs expert).</p>
<div class="calc" data-calc="palpwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Red flags or abnormal ECG: refer to cardiology the same day or urgently.</li><li>Ectopics with normal heart: reassure; reduce caffeine/alcohol; beta-blocker only if distressing ${LB.exp()}.</li><li>SVT: vagal manoeuvres, adenosine in hospital; see arrhythmia-adult.</li><li>Treat thyroid disease, anaemia; stop offending drugs.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("propranolol")} or ${dr("bisoprolol")} for symptomatic ectopics or sinus tachycardia in a structurally normal heart ${LB.exp()}. Avoid in asthma (propranolol) and bradycardia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: sinus tachycardia and ectopics common; still do ECG.</li><li>Older adults: AF more likely — check stroke risk (see af-adult).</li><li>Young athletes with exertional symptoms: exclude HCM, inherited arrhythmias.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man, 25, fainted while playing football, palpitations", "ECG, echo, cardiology before return to sport"],["Woman, 30, ectopics, normal ECG, anxious", "Reassure, caffeine reduction; event monitor only if persisting"],["Woman, 60, irregular palpitations, ECG normal now", "Event monitor/patch for AF"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depend on cause: stroke (AF), heart failure (tachycardiomyopathy), sudden death (VT/inherited syndromes).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review the monitor result; repeat monitoring if symptoms change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palpitations", [F.s("History, exam, 12-lead ECG"), F.a, F.d("Red flags or abnormal ECG?"), F.b([["Yes", F.e("Urgent cardiology")], ["No", F.e("TSH, FBC; Holter/event monitor if unclear")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as anxiety without ECG", "Missed WPW/long QT", "ECG in every patient"],["24 h Holter for monthly symptoms", "Low yield", "Event recorder"],["Ignoring exertional palpitations", "Missed HCM/VT", "Treat as red flag"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First test for palpitations?", "12-lead ECG.")}
${qa("Intern/MO", "Monitor for weekly symptoms?", "Event recorder or patch (more efficient than Holter).")}
${qa("Specialist", "Red flags?", "Syncope, exertional symptoms, structural heart disease, family history of sudden death.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wexler RK et al. Palpitations: evaluation in the primary care setting. Am Fam Physician 2017;96(12):784–9 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2017/1215/p784.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">Palpitations: evaluation, management, and wearable smart devices. Am Fam Physician 2024 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2024/0900/palpitations.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-3">Abbott AV. Diagnostic approach to palpitations. Am Fam Physician 2005;71:743 (via search summary); Merck Manual Professional, Palpitations. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/palpitations" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP/Merck", "<span class='warn'>Search summary</span>", "Red flags, monitoring"],["Bhutan availability", "<span class='warn'>Local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "palpwork"]], "qc")}
` }
]
});
