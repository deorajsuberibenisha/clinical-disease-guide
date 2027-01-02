/* Breath-holding spells in infants and young children. NEW disease (batch N-39, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Breath-holding spells (Sulkes, May 2025: involuntary apnoea and brief loss of
   consciousness after an upsetting, frightening or painful event; 0.1–5% of healthy children; begin in first year, peak at 2 years;
   resolve by age 4 in > 50% and by 8 in almost all; not a risk factor for epilepsy; possibly more fainting later; cyanotic form most
   common — cries, exhales, does not inhale, turns blue, loses consciousness, rarely brief seizure, recovers in seconds; cold cloth on
   the face at onset may interrupt; avoid reinforcing; iron therapy helps even without anaemia; treat obstructive sleep apnoea; pallid
   form after pain or fright — vagal bradycardia, pale and limp, may have seizure and incontinence; rare; recurrent pallid spells may
   need simultaneous ECG and EEG; duration 10–60 seconds). Leung et al., Curr Pediatr Rev 2019 (full text PMC6696822: 0.1–4.6% of
   children 6 months–5 years; onset 6–18 months, almost always before 2; iron deficiency link; Cochrane review — iron reduces spells;
   Jain et al. elemental iron 3 mg/kg/day single dose for 12 weeks, 73% complete remission, similar response without anaemia;
   features distinguishing from epilepsy — trigger, crying first, colour change before stiffening, short, no postictal phase;
   ECG in frequent or atypical pallid spells (long QT); atropine/belladonna for severe pallid spells, pacemaker for severe
   cardioinhibition, piracetam studies — specialist only; anticonvulsants not indicated; reassurance and frank explanation are the
   cornerstones). Bhutan: STG 2024 no section. NEML 2025: ferrous sulphate + folic acid tablets; paediatric iron syrup not listed. */
registerPage({
id: "breath-holding-spells",
title: "Breath-Holding Spells",
subtitle: "A toddler cries after a fright, fall or telling-off, stops breathing, turns blue or pale, goes limp or stiff and may briefly jerk — then recovers within a minute. Frightening but harmless; almost all stop by school age and they do not cause epilepsy. Check for iron deficiency and give iron. An ECG is needed for pallid spells or atypical features, because long QT and seizures can mimic them",
age: "6 months to 5 years (onset usually 6–18 months)", specs: ["paeds", "neuro", "emerg"],
keywords: ["breath-holding spells", "breath holding attack", "cyanotic breath-holding", "pallid breath-holding", "reflex anoxic seizure", "child stops breathing when crying", "turns blue when crying", "toddler faints when upset", "blue spells", "iron breath-holding", "sobbing spasm"],
related: ["epilepsy-child", "anaemia-child", "apnoea-child", "syncope-adult", "adenoid-snoring-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A breath-holding spell is an <b>involuntary</b> pause in breathing with brief loss of consciousness, triggered by anger, frustration, fear or a painful knock. The child is not doing it on purpose (Merck; Leung).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>0.1–5% of healthy young children; start 6–18 months, peak around 2 years.</p></div>
<div><h4>Two types</h4><p><b>Cyanotic</b> (blue, after crying or anger — common) and <b>pallid</b> (pale, after pain or fright).</p></div>
<div><h4>Key clue</h4><p>Always a trigger, then crying, then colour change, <b>then</b> limpness or stiffening.</p></div>
<div><h4>Outlook</h4><p>Stop by age 4 in over half and by 8 in almost all; no brain damage; not epilepsy.</p></div>
<div><h4>Treat</h4><p>Reassure; lay the child on the side; check haemoglobin; <b>iron</b> 3 mg/kg once a day, maximum 60 mg, for 12 weeks.</p></div>
<div><h4>Investigate</h4><p>ECG for pallid, frequent or atypical spells; EEG only if seizure features.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section. Iron deficiency is common in young children, and the peak age of breath-holding spells (6–24 months) overlaps with the peak of iron deficiency anaemia (Leung). NEML 2025 has ferrous sulphate + folic acid tablets; a paediatric iron syrup is not listed, so dose a crushed tablet carefully by weight (one tablet has 60 mg of elemental iron${r(4)}; 10 kg needs 30 mg, half a tablet) or use what the hospital stocks (see the Anaemia in children page). Do not start anti-epileptic drugs for typical spells. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Feature", "Cyanotic (common)", "Pallid (less common)"], [
["Trigger", "Anger, frustration, scolding, temper tantrum (Merck)", "Sudden pain (bump on head) or fright (Merck)"],
["Sequence", "Vigorous cry → breath held in expiration → blue → limp or stiff → unconscious", "Little or no cry → pale → limp → unconscious"],
["Mechanism", "Apnoea and low oxygen", "Vagal reflex slows or stops the heart"],
["Possible extras", "Rarely a brief seizure", "Stiffening, jerks, incontinence if longer"],
["Recovery", "Seconds; breathing restarts by itself", "Heart rate recovers, breathing restarts"]])}
<p>Spells last about 10–60 seconds (Merck). A child who holds the breath on purpose to get something always starts breathing again when uncomfortable and does not lose consciousness.${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cyanotic spell", [F.s("Upsetting event"), F.a, F.e("Crying → forced breath out → no breath in"), F.a, F.e("Low oxygen → blue, limp or stiff, unconscious"), F.a, F.ok("Breathing restarts automatically → recovery in seconds")])}
<p>Autonomic dysregulation underlies both types; iron deficiency may worsen it because iron is needed for neurotransmitter function, and iron treatment reduces spells (Leung).${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "Leung 2019", "This guide"], [
["Iron without anaemia", "Responds even without anaemia", "Similar response in one study; needs RCTs", "Check Hb and ferritin; give iron if deficient; consider if frequent spells"],
["Iron dose", "Not given", "Elemental 3 mg/kg/day once daily for 12 weeks (Jain)", "3 mg/kg once a day, maximum 60 mg, for 12 weeks. The maximum is this app's safety limit: one Bhutan tablet"],
["Cold cloth to the face", "May interrupt a spell at onset", "—", "Optional; never shake or put water in the mouth"],
["Testing", "ECG + EEG for recurrent pallid spells", "ECG for frequent or atypical pallid spells", "ECG for any pallid or atypical spell"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Age 6 months to 5 years; onset almost always before 2 years (Leung).${r(2)}</li>
<li><b>Always provoked</b> — upset, anger, fear or minor injury (Merck).</li>
<li>Crying (cyanotic) → silent breath-hold → colour change → loss of tone or stiffening → recovery within a minute, sometimes followed by sleepiness.</li>
<li>Often a family history of breath-holding spells or fainting (Leung).</li>
<li>Normal development and examination between spells.</li>
</ul>
${tbl(["Warning features (not typical)", "Think of"], [
["No trigger, or occurs during sleep", "Seizure, cardiac arrhythmia"],
["Convulsion before colour change, or long confusion afterwards", "Epilepsy"],
["Onset after exercise or a startle, family history of sudden death or deafness", "Long QT syndrome"],
["Onset under 6 months or after 5 years, developmental delay", "Neurological or metabolic disease"],
["Lasting more than a minute or needing resuscitation", "Not a simple spell — urgent assessment"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Epileptic seizure", "Unprovoked; stiffening or jerks before colour change; postictal drowsiness; abnormal EEG (Leung)"],
["Long QT and other arrhythmias", "Triggered by exercise, fright or noise; family history of sudden death; abnormal ECG"],
["Choking or foreign body", "Eating or playing with small objects; cough"],
["Gastro-oesophageal reflux with apnoea", "Young infant, after feeds"],
["Febrile seizure", "Fever; no crying trigger"],
["Head injury", "Loss of consciousness after the fall itself rather than after crying"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Haemoglobin and iron studies</b> (or a therapeutic iron trial) — iron deficiency is common in these children (Leung).${r(2)}</li>
<li><b>ECG (with QTc)</b> for pallid, frequent or atypical spells (Leung); simultaneous ECG and EEG can separate cardiac from neurological causes in recurrent pallid spells (Merck).</li>
<li><b>EEG</b> only if the story suggests epilepsy — EEG and ECG are overused in typical spells (Merck reference).</li>
<li>Ask parents to <b>film an episode</b> on a phone — this often makes the diagnosis.</li>
<li>Sleep study or ENT review if loud snoring and pauses suggest obstructive sleep apnoea (Merck).</li>
</ul>
` },

{ id: "staging", title: "Spell check and iron dose tool", html: `
<p>Enter the features and the child's weight; the tool checks for typical features and warning signs and calculates the iron dose (3 mg/kg/day elemental iron, maximum 60 mg).</p>
<div class="calc" data-calc="bhscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>During a spell (advice for parents)</h4>
<ol>
<li>Stay calm. Lay the child on the side on a safe surface; do not put anything in the mouth; do not shake the child.</li>
<li>A cold cloth on the face at the start may interrupt a cyanotic spell (Merck).${r(1)}</li>
<li>Most spells end within a minute. Call for help if breathing does not restart or the child stays blue or unresponsive.</li>
</ol>
<h4>Between spells</h4>
<ul>
<li><b>Reassure</b> with a clear explanation — this is the cornerstone of treatment (Leung).${r(2)}</li>
<li>Avoid reinforcing the behaviour: after recovery, carry on normally; do not give in to demands to prevent a spell (Merck). Be consistent with discipline.</li>
<li>Avoid known triggers where reasonable, but do not overprotect.</li>
<li><b>Iron</b>: elemental iron 3 mg/kg once a day, maximum 60 mg, for 12 weeks (11 kg: 33 mg; 20 kg or more: 60 mg); in one study 73% stopped completely (Leung). Treat iron deficiency anaemia fully (Anaemia in children page).</li>
<li>Treat obstructive sleep apnoea if present (Merck).</li>
<li><b>No anti-epileptic drugs</b> for breath-holding spells (Leung).</li>
</ul>
<h4>Severe or frequent pallid spells (specialist)</h4>
<p>Cardiology and neurology review; atropine, piracetam or a pacemaker for severe cardioinhibition have been used in selected cases (Leung).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Notes"], [
[dr("ferrous"), "Elemental iron 3 mg/kg once a day, maximum 60 mg, for 12 weeks (Leung; same as the iron-deficiency treatment dose on the Anaemia in children page)", "Dark stools, constipation; keep out of reach — iron overdose is dangerous"],
["Atropine, piracetam", "Specialist use only for severe pallid spells (Leung)", "Not for routine use"],
["Anti-epileptic drugs", "Not indicated (Leung)", "—"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Iron-deficient children", "Iron reduces spells (Leung)"],
["Children with snoring and pauses", "Assess for obstructive sleep apnoea (Merck)"],
["Children with developmental delay", "Consider other causes; specialist review"],
["Family history of sudden death, deafness or fainting", "ECG (long QT)"],
["Older children and adults", "Some continue spells; later fainting may be more likely (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["18-month-old turns blue and jerks after a tantrum; mother fears epilepsy", "Typical cyanotic spell — explain, check Hb, iron, no EEG needed"],
["2-year-old goes white and limp after bumping head, several times a month", "Pallid spells — ECG; iron if deficient; reassure"],
["Spell during sleep, no trigger", "Not a breath-holding spell — EEG and ECG"],
["Grandparents give in to every demand to avoid spells", "Explain spells are involuntary but consistent limits are safe"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Brief seizure-like movements (usually harmless)</li><li>Injury from falling</li><li>Parental anxiety and over-indulgence</li><li>Misdiagnosis as epilepsy and unnecessary anti-epileptic drugs (Leung)</li><li>Missed long QT or arrhythmia in atypical cases</li><li>Possibly more fainting later in life (Merck)</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review after the 12-week iron course with the haemoglobin and a record of spells. Reassess if the pattern changes, spells occur without triggers or after age 5, or development is not normal.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "A crying infant", src: "images/crying-infant.jpg", mod: "Photograph", ctx: "Young child crying", loc: "—", find: "Intense crying, flushed face", interp: "A cyanotic spell starts with vigorous crying like this, followed by a silent breath-hold and colour change", by: "KAI Productions (Hà Nội, Việt Nam)", page: "https://commons.wikimedia.org/wiki/File:Crying_infant_(43101898172).jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child stops breathing and loses consciousness", [F.d("Clear trigger, crying or pain first, colour change before stiffening, recovery < 1 min?"), F.a, F.b([["No", F.e("Atypical: ECG + EEG; specialist")], ["Yes", F.s("Breath-holding spell")]]), F.a, F.d("Pallid type or family history of sudden death?"), F.a, F.b([["Yes", F.e("ECG (QTc)")], ["No", F.ok("Reassure, Hb, iron 3 mg/kg/day (max 60 mg) × 12 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it epilepsy", "Unnecessary drugs and stigma", "Look for trigger → cry → colour change sequence"],
["Ordering EEG for every spell", "Overuse; no benefit", "EEG only for atypical features"],
["Missing iron deficiency", "Spells continue", "Check Hb; give iron"],
["No ECG in pallid or exercise-triggered spells", "Missed long QT", "ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common type of breath-holding spell?", "Cyanotic, triggered by anger or frustration during crying.")}
${qa("Intern/MO", "Mechanism of pallid spells?", "Vagally mediated bradycardia or asystole after pain or fright.")}
${qa("Intern/MO", "Which treatment reduces spell frequency even in some children without anaemia?", "Iron supplementation.")}
${qa("Specialist", "Which test is needed in pallid or atypical spells?", "ECG with QTc to exclude long QT and other arrhythmias.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sulkes SB. Breath-holding spells. Merck Manual Professional Version. 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/behavioral-problems-in-children/breath-holding-spells" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Leung AKC, Leung AAM, Wong AHC, Hon KL. Breath-holding spells in pediatrics: a narrative review of the current evidence. Curr Pediatr Rev 2019;15(1):22-29. <a href="https://doi.org/10.2174/1573396314666181113094047" target="_blank" rel="noopener">doi:10.2174/1573396314666181113094047</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: ferrous sulphate + folic acid tablet (60 mg + 0.4 mg).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Full chapter"],
["Leung 2019", "<span class='pass'>Read directly</span>", "Full text PMC6696822"],
["Iron 3 mg/kg/day", "<span class='pass'>2 sources</span>", "Leung (Jain study) + iron-deficiency dose on Anaemia in children page; duration 12 weeks from Leung only. The 60 mg maximum is the app's safety limit, as on the anaemia page"],
["Age and prognosis", "<span class='pass'>2 sources</span>", "Merck + Leung"],
["Atropine, piracetam doses", "<span class='unv'>Not read</span>", "Specialist only; not given here"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "bhscheck"]], "qc")}` }
]
});
