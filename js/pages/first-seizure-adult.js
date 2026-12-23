/* First seizure in adults — NEW (batch N-239, 22 Dec 2026). Related: epilepsy-adult, syncope-adult, statusep-child, alcohol-withdrawal, hyponatraemia-adult, hypoglycaemia-adult, brain-tumour-adult, meningitis-adult, driving-medical-fitness, neurocysticercosis. Sources (search summaries): NICE NG217 Epilepsies in children, young people and adults (2022): refer urgently (appointment within 2 weeks) after first suspected seizure to a specialist in first seizures; EEG ideally within 72 h if requested; normal EEG does not rule out epilepsy and EEG must not be used to exclude it; MRI imaging of choice (CT if MRI unsuitable); start treatment after a first unprovoked seizure only in specific circumstances (e.g. neurological deficit, unequivocal epileptiform EEG); Patient.info First seizure: stop driving while awaiting specialist; driving rules vary (1 year cited for UK unprovoked seizure). Recurrence figures (AAN/AES 2015), provoked causes, CT triggers, drug choice, safety advice recalled, marked. Calculator: fseizcalc. */
registerPage({
id: "first-seizure-adult",
title: "First seizure in adults",
subtitle: "A first seizure in an adult is common: about 8–10% of people have a seizure in their lifetime. Is it a seizure? Seizure: tongue bitten at the side, post-ictal confusion, stereotyped onset; Syncope: pallor, brief jerks, rapid recovery, a trigger; Functional (dissociative) seizures; Is it provoked (acute symptomatic)? Hypoglycaemia, hyponatraemia, hypocalcaemia; Alcohol or benzodiazepine withdrawal; Drugs (tramadol, bupropion, stimulants); Head injury, stroke, CNS infection (meningitis, encephalitis, neurocysticercosis: important in South Asia), eclampsia, sleep deprivation; ED assessment: Glucose, Na, Ca, Mg, FBC, renal and liver function, pregnancy test, ECG (QT, Brugada, heart block: cardiac syncope), drug screen if indicated; Urgent CT if there is a focal deficit, persistent confusion, head injury, anticoagulation, fever, cancer or HIV, or age over 40; Lumbar puncture if CNS infection is suspected; NICE NG217: refer urgently to a first-seizure or epilepsy specialist (seen within 2 weeks). Do an EEG ideally within 72 hours if requested. MRI is the imaging of choice. A normal EEG does not exclude epilepsy. Recurrence after a first unprovoked seizure is about 21–45% at 2 years. Risk is higher with an epileptiform EEG, a brain lesion on imaging, nocturnal seizures or a prior brain insult. Immediate antiseizure medication lowers early recurrence but does not change long-term remission. Start it when there are high-risk features (neurological deficit, unequivocal epileptiform EEG, structural lesion) or by patient preference. Levetiracetam and lamotrigine are commonly used. Avoid valproate in people who can become pregnant. Safety advice: no driving (local rules; commonly 6–12 months seizure-free), no swimming or bathing alone, care with heights, fires and cooking. Status epilepticus means a seizure lasting over 5 minutes: give a benzodiazepine.",
age: "Adults", specs: ["neuro","medicine","emerg"],
keywords: ["first seizure adult","first unprovoked seizure","provoked seizure causes","seizure vs syncope","NICE NG217 first seizure 2 weeks","EEG within 72 hours","MRI first seizure","recurrence risk after first seizure","when to start antiseizure medication","driving after first seizure","neurocysticercosis seizure","status epilepticus 5 minutes"],
related: ["epilepsy-adult","syncope-adult","statusep-child","alcohol-withdrawal","hyponatraemia-adult","hypoglycaemia-adult","brain-tumour-adult","meningitis-adult","driving-medical-fitness","neurocysticercosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm it was a seizure (not syncope); exclude provoking causes (glucose, sodium, alcohol withdrawal, drugs, infection, stroke, neurocysticercosis); CT if red flags; refer to a first-seizure clinic within 2 weeks, EEG and MRI; medication usually only with high-risk features; give driving and safety advice.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Seizure?</h4><p>vs syncope.</p></div>
<div><h4>Provoked?</h4><p>Glucose, Na, alcohol.</p></div>
<div><h4>CT</h4><p>Red flags.</p></div>
<div><h4>Clinic</h4><p>≤ 2 weeks.</p></div>
<div><h4>Treat</h4><p>High risk only.</p></div>
<div><h4>Safety</h4><p>Driving, water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol withdrawal and neurocysticercosis are important causes of first seizures in Bhutan; CT is available at JDWNRH and regional hospitals, EEG and MRI mainly at JDWNRH; levetiracetam availability is limited — check the National Essential Medicines List ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most first seizures do not need immediate long-term medication ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal synchronous neuronal discharge from a lowered threshold or focal lesion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Driving restrictions vary by country; treat-or-wait decisions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Witness account, tongue biting, incontinence, post-ictal state, aura.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Syncope, functional seizures, TIA, migraine, hypoglycaemia, sleep disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, electrolytes, ECG, pregnancy test.</li><li>CT if red flags; EEG, MRI via clinic.</li></ul>
` },

{ id: "staging", title: "First seizure tool", html: `
<p>Tick features: the tool flags provoked causes, imaging need and recurrence risk.</p>
<div class="calc" data-calc="fseizcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat provoking cause.${r(3)}</li><li>Specialist review; shared decision on medication.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("lamotrigine")}; ${dr("carbamazepine")}; ${dr("lorazepam")} or ${dr("diazepam")} or ${dr("midazolam")} for prolonged seizures; ${dr("thiamine")} in alcohol use.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: eclampsia — magnesium; avoid valproate.</li><li>Older adults: stroke, tumour, drugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Seizure during alcohol withdrawal", "Benzodiazepine, thiamine; no long-term ASM"],["Seizure + fever + confusion", "LP, aciclovir/antibiotics"],["Normal tests, wants to drive", "Explain local restriction"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Injury, status epilepticus, SUDEP (rare), driving accidents.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>First-seizure clinic; review results.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Transient event", [F.s("Seizure or syncope?"), F.a, F.d("Provoked cause?"), F.b([["Yes", F.e("Treat cause; usually no ASM")], ["No", F.e("Clinic ≤ 2 weeks, EEG, MRI")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing cardiac syncope", "Sudden death", "ECG every case"],["Normal EEG = not epilepsy", "False reassurance", "Clinical diagnosis"],["No driving advice", "Accidents", "Document advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key ED tests?", "Glucose, sodium, calcium, ECG.")}
${qa("Intern/MO", "EEG timing?", "Ideally within 72 h.")}
${qa("Specialist", "Start ASM when?", "Deficit, epileptiform EEG, lesion, or preference.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG217. Diagnosis and assessment of epilepsy (via search summary). <a href="https://www.nice.org.uk/guidance/ng217/chapter/diagnosis-and-assessment-of-epilepsy" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Patient.info. First seizure (via search summary). <a href="https://patient.info/doctor/first-seizure" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-3">NICE NG217. Principles of treatment (via search summary). <a href="https://www.nice.org.uk/guidance/NG217/chapter/4-Principles-of-treatment" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Referral, EEG, MRI, treatment criteria", "<span class='warn'>Search summary</span>", "NICE NG217"],["Recurrence data, provoked causes, CT triggers", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fseizcalc"]], "qc")}
` }
]
});
