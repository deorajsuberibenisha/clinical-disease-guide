/* Functional neurological disorder (functional neurological symptom disorder; conversion disorder; dissociative seizures).
   NEW disease (batch N-91, 9 Dec 2026). Related: somatic-symptom-adult, epilepsy-adult, depression-adult, anxiety-adult, ptsd-adult.
   Sources read: Merck Manual Professional, Functional neurological symptom disorder (Jun 2026: previously conversion disorder; motor or
   sensory symptoms incompatible with known pathophysiology, not intentional; late childhood to early adulthood; 60–80% female; abrupt
   onset, sometimes after stress; weakness, paralysis, sensory loss, seizures/unresponsiveness, blindness, diplopia, deafness, aphonia,
   dysphagia, globus, urinary retention; diagnosis after appropriate exclusion, with inconsistency — plantar flexion weak in bed but
   walks on tiptoe, Hoover sign, tremor entrainment/distractibility, resistance to eye opening during a seizure, tubular visual field;
   DSM-5-TR; treatment: trustful relationship, explanation of diagnosis as genuine, multidisciplinary — psychotherapy/CBT,
   physiotherapy, hypnotherapy; no drug evidence without psychiatric comorbidity; treat depression, anxiety, PTSD). Pritomanova et al.,
   PLoS One 2026 (PMC13102217: FND common, minimum point prevalence 80–140/100,000 — more than MS; adverse life events eight times
   more common but not universal; frequent misdiagnosis as epilepsy or MS; poor treatment access; education, physiotherapy,
   psychological therapy). Bhutan STG 2024 Table 7.2 (seizure vs "pseudoseizure": injury/tongue bite yes vs no; short < 1 min vs long
   > 30 min; confused/drowsy after vs normal sensorium; occurs in sleep vs usually not; EEG at KGUMSB, MRI specialist decision).
   NEML 2025: fluoxetine 20 mg (E), amitriptyline. Physiotherapy-led and psychological approaches named; specific programmes not read. */
registerPage({
id: "functional-neurological-disorder",
title: "Functional Neurological Disorder",
subtitle: "Real, involuntary neurological symptoms — weakness, abnormal movements, seizure-like attacks, numbness, speech or vision loss — caused by a problem in how the brain functions rather than by structural damage. It is diagnosed by positive examination signs (such as Hoover sign), not just by normal tests. A clear, respectful explanation, physiotherapy and psychological therapy help many people recover.",
age: "Adolescents and adults (also children)", specs: ["neuro", "psych"],
keywords: ["functional neurological disorder", "FND", "functional neurological symptom disorder", "conversion disorder", "hysteria", "dissociative seizures", "psychogenic non-epileptic seizures", "PNES", "pseudoseizures", "functional weakness", "functional tremor", "functional gait", "Hoover sign", "dissociative disorder", "mass psychogenic illness"],
related: ["somatic-symptom-adult","epilepsy-adult","depression-adult","anxiety-adult","ptsd-adult","ms-adult","syncope-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">FND is common — at least 80–140 per 100,000 people, more than multiple sclerosis (PLoS One 2026).${r(2)} Diagnose it by <b>positive signs</b> such as Hoover sign, tremor entrainment and resisted eye opening during an attack, after appropriate exclusion of other disease (Merck).${r(1)} Treatment starts with a clear explanation; physiotherapy and CBT help; there is no specific drug (Merck).</p>
<div class="glance">
<div><h4>Real</h4><p>Not faked, not intentional (Merck).</p></div>
<div><h4>Who</h4><p>Teens–young adults; 60–80% female.</p></div>
<div><h4>Signs</h4><p>Hoover, tiptoe, entrainment, eye closure.</p></div>
<div><h4>Seizures</h4><p>Long, eyes closed, no confusion after (STG).</p></div>
<div><h4>Treat</h4><p>Explain → physio + CBT.</p></div>
<div><h4>Drugs</h4><p>Only for depression/anxiety.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 Table 7.2 separates epileptic seizures from "pseudoseizures" (injury and tongue biting, duration, post-attack confusion, attacks from sleep) ${r(3)}; the preferred term now is <b>functional or dissociative seizures</b>, and patients should never be told the attacks are "fake". EEG is available at KGUMSB/JDWNRH; psychiatry, clinical psychology and physiotherapy are at referral hospitals ${LB.loc()}. ${dr("fluoxetine")} is on the NEML for comorbid depression.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Definition", "Neurological symptoms incompatible with recognised disease, causing distress or impairment; not intentionally produced (Merck; DSM-5-TR)"],
["Frequency", "Minimum point prevalence 80–140/100,000 (PLoS One 2026)"],
["Who", "Late childhood to early adulthood; 60–80% female (Merck)"],
["Risk factors", "Adverse life events 8× commoner, but many have none (PLoS One 2026); depression, anxiety, PTSD; prior neurological illness or injury"],
["Course", "Single episode, recurrent, or chronic (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Functional neurological disorder", [F.s("Predisposing: stress, trauma, anxiety, other illness"), F.a, F.e("Trigger: injury, illness, panic, life event"), F.a, F.e("Altered brain control of movement/sensation and attention"), F.a, F.e("Maintained by fear, avoidance, deconditioning, misdiagnosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Terminology", "\"Pseudoseizures (fake seizures)\" (Bhutan STG table)", "Use 'functional/dissociative seizures'; never 'fake'"],
["Diagnosis", "After exclusion of disease (Merck)", "Exclusion plus positive signs"],
["Drugs", "No evidence without psychiatric comorbidity (Merck)", "Treat comorbidity only"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Type", "Features (Merck)"], [
["Functional weakness/paralysis", "Arm or leg weakness that varies; Hoover sign; drift without pronation"],
["Functional movement", "Tremor that changes with distraction or entrains; jerks; dystonic posture; dragging gait"],
["Functional (dissociative) seizures", "Shaking or unresponsiveness; long, eyes closed, side-to-side head movements; no confusion after (STG)"],
["Sensory", "Loss not following nerve or root anatomy; splitting at the midline"],
["Special senses, speech", "Blindness, tunnel vision, diplopia, deafness, aphonia, globus, dysphagia"],
["Other", "Urinary retention; often fatigue, pain, poor concentration"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Epilepsy", "Tongue bite, injury, short attacks, confusion after, from sleep (STG Table 7.2); EEG"],
["Multiple sclerosis", "Objective signs, MRI lesions (misdiagnosis common both ways — PLoS One 2026)"],
["Stroke / TIA", "Sudden deficit with objective signs; image"],
["Syncope", "Brief, pale, rapid recovery"],
["Myasthenia, GBS, myelopathy", "Fatigable weakness; areflexia; sensory level"],
["Factitious disorder / malingering", "Intentional; external gain — rare"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Note"], [
["Careful neurological exam", "Positive functional signs + absence of objective signs", "Merck"],
["Video of attacks (phone)", "Shows semiology", "" + LB.exp() + ""],
["EEG / video-EEG", "Normal EEG during typical attack supports dissociative seizures", "STG (EEG KGUMSB)"],
["MRI brain/spine", "Only when red flags", "STG: specialist decision"],
["Glucose, electrolytes", "Exclude metabolic causes", "—"],
["Depression, anxiety, PTSD screening", "Treatable comorbidity", "Merck"]])}
` },

{ id: "staging", title: "Positive signs and red flags", html: `
<p>Tick positive signs and red flags; the tool advises whether FND is likely or other causes must be sought first (Merck; Bhutan STG Table 7.2).</p>
<div class="calc" data-calc="fndsigns"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Explain the diagnosis</b>: name it (FND), say it is real, common and potentially reversible; show the positive signs; avoid "nothing wrong" (Merck).${r(1)}</li>
<li>Stop unnecessary tests and unneeded antiepileptic drugs once the diagnosis is secure ${LB.exp()}.</li>
<li><b>Physiotherapy</b> for functional weakness, gait and movement (Merck; PLoS One 2026).${r(2)}</li>
<li><b>Psychotherapy/CBT</b>; hypnotherapy may help (Merck).</li>
<li>Treat depression, anxiety, PTSD — e.g. ${dr("fluoxetine")} (Merck: drugs only for comorbidity).</li>
<li>Dissociative seizures: teach family first aid (protect, do not restrain, do not give rescue drugs unless epilepsy is also present) ${LB.exp()}.</li>
<li>Coordinated care: neurologist, psychiatrist, primary care, physiotherapist (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("fluoxetine"), "Comorbid depression/anxiety", "NEML; no evidence for FND itself (Merck)"],
[dr("amitriptyline"), "Comorbid pain/sleep", "Low dose " + LB.exp() + ""],
["Antiepileptics", "Only if epilepsy co-exists", "Withdraw if given for dissociative seizures alone " + LB.exp() + ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children/adolescents", "Family-based explanation; school plan; screen for bullying/abuse " + LB.exp() + ""],
["People with epilepsy", "Both may co-exist — video-EEG"],
["Groups (schools, monasteries)", "Clusters of fainting or shaking (mass psychogenic illness) — calm explanation, separate affected people " + LB.exp() + ""],
["Older adults", "First onset after 50 — search harder for disease " + LB.exp() + ""]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["20-year-old woman with 40-minute 'seizure', eyes tightly closed, talks normally after", "Dissociative seizure likely (STG Table 7.2) — avoid repeated diazepam; EEG"],
["Leg paralysis after a minor fall, positive Hoover sign", "Explain FND; physiotherapy; follow up"],
["Patient angry: 'you think I am faking'", "Validate; explain mechanism; show positive signs"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Disability, job loss — comparable to other neurological disorders", "PLoS One 2026"],
["Misdiagnosis, iatrogenic harm (antiepileptic toxicity, intubation)", "PLoS One 2026"],
["Deconditioning, contractures", "" + LB.exp() + ""]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular review by one clinician; track function, not only symptoms; relapse plans; rehabilitation goals (Merck).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained neurological symptom", [F.e("History + full neurological exam"), F.a, F.d("Red flags or objective signs?"), F.a, F.b([["Yes", F.e("Investigate (EEG, MRI, labs)")], ["No", F.d("Positive functional signs?")]]), F.a, F.b([["Yes", F.e("Diagnose FND: explain, physio, CBT")], ["Unclear", F.e("Neurology referral, video-EEG")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosis by exclusion only", "Endless tests", "Look for positive signs"],
["Telling the patient it is 'fake' or 'all in the mind'", "Loss of trust, drop-out", "Explain as real brain-function problem"],
["Repeated benzodiazepines/intubation for dissociative seizures", "Iatrogenic harm", "Recognise pattern (STG Table 7.2)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hoover sign?", "Hip extension of the 'paralysed' leg returns when the other leg lifts against resistance (Merck).")}
${qa("Intern/MO", "Features of dissociative vs epileptic seizure?", "Long, no tongue bite/injury, normal sensorium after, not from sleep (Bhutan STG Table 7.2); eyes closed (Merck).")}
${qa("Specialist", "Drug treatment for FND?", "None proven; treat comorbid depression/anxiety (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Functional neurological symptom disorder. Updated Jun 2026. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/somatic-symptom-and-related-disorders/functional-neurological-symptom-disorder" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Pritomanova et al. The journey to diagnosis and care of functional neurological disorder (FND). PLoS One 2026. doi:10.1371/journal.pone.0328321. PMC13102217. <a href="https://europepmc.org/article/PMC/PMC13102217" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, chapter 7 (epilepsy; Table 7.2). Thimphu; 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Table 7.2; fluoxetine NEML"],
["Merck (Jun 2026), PLoS One 2026", "<span class='pass'>Read directly</span>", "2026"],
["First aid, drug withdrawal, special groups", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fndsigns"]], "qc")}` }
]
});
