/* Syncope (fainting) in children and adolescents — NEW (batch N-111, 14 Dec 2026).
   Related: epilepsy-child, breath-holding-spells, pots, inherited-arrhythmia-syndromes, anaemia-child, chest-pain-child, innocent-murmur, cardiomyopathy-adult.
   Sources read: Royal Children's Hospital Melbourne clinical practice guideline, Syncope (15% before end of adolescence; most benign autonomic —
   vasovagal or orthostatic; orthostatic hypotension SBP drop > 20/DBP > 10 within 2–3 min; POTS HR rise > 40 (> 30) within 5–10 min; breath-
   holding; cardiac — arrhythmia, long QT, Brugada, CPVT, WPW, structural; mimics — seizure, migraine, hypoglycaemia, toxins, functional,
   narcolepsy; table syncope vs cardiogenic vs seizure; orthostatic HR/BP; ECG in all at least once; BGL, FBE, pregnancy test). Search summaries
   (ACC 2024 case; ED reviews): red flags — exertion, palpitations, chest pain, startle, family sudden death < 50; normal exam/ECG does not exclude;
   QTc > 460 ms with syncope (summary). Marked: fluid/salt advice, counter-pressure manoeuvres, driving/sport advice (expert). No image used. */
registerPage({
id: "syncope-child",
title: "Fainting (syncope) in children and adolescents",
subtitle: "About one child in seven faints before adulthood — usually a simple faint in a hot assembly, at the sight of blood or after standing too long. The job is to recognise the rare child whose faint is caused by a heart rhythm problem: faints during exercise, without warning, or with a family history of sudden death.",
age: "Children and adolescents", specs: ["paeds", "cardio", "emerg"],
keywords: ["syncope child", "fainting child", "vasovagal syncope", "reflex syncope", "faint adolescent", "exertional syncope", "long QT", "orthostatic hypotension child", "POTS", "school assembly faint", "syncope vs seizure"],
related: ["epilepsy-child", "breath-holding-spells", "pots", "inherited-arrhythmia-syndromes", "anaemia-child", "chest-pain-child", "innocent-murmur", "cardiomyopathy-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">~15% of children faint before the end of adolescence; most is <b>vasovagal or orthostatic</b> (RCH).${r(1)} <b>ECG in every child</b> at least once (RCH).${r(1)} Red flags: syncope <b>during exercise</b>, lying down, without prodrome, with palpitations/chest pain, startle trigger, or family history of sudden death &lt; 50 (reviews).${r(2)}</p>
<div class="glance">
<div><h4>Common</h4><p>1 in 7.</p></div>
<div><h4>Usual</h4><p>Vasovagal.</p></div>
<div><h4>ECG</h4><p>All.</p></div>
<div><h4>Exercise</h4><p>Red flag.</p></div>
<div><h4>Family</h4><p>Sudden death?</p></div>
<div><h4>Advice</h4><p>Fluids, salt.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Faints at school assemblies, religious ceremonies (long standing, heat, fasting) and blood tests are common ${LB.loc()}. Ask about breakfast and fluid intake; check Hb in adolescent girls with heavy periods ${LB.loc()}. ECG is available at district hospitals; send tracings to a paediatrician if unsure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (RCH)", html: `
${tbl(["Type", "Examples"], [
["Reflex (vasovagal)", "Standing, heat, hunger, dehydration, emotion, pain"],
["Orthostatic", "Hypovolaemia, anaemia, menorrhagia, drugs"],
["POTS", "HR rise > 40 (> 30) on standing, daily symptoms (see pots)"],
["Breath-holding spells", "Toddlers (see breath-holding-spells)"],
["Cardiac", "Long QT, Brugada, CPVT, WPW, HCM, myocarditis, structural"],
["Mimics", "Seizure, migraine, hypoglycaemia, toxins, functional, narcolepsy"]])}
` },

{ id: "patho", title: "Reflex faint", html: `
${F.chart("Vasovagal (expert)", [F.e("Trigger + pooling of blood in legs"), F.a, F.e("Reflex bradycardia and vasodilatation"), F.a, F.e("Brief cerebral hypoperfusion — faint; recovery when flat")])}
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Practice", "Guidance", "This guide"], [
["Bloods, CT, EEG for all", "Common", "Limited value (reviews)", "ECG ± glucose/Hb only"],
["Holter routinely", "Sometimes", "Only if arrhythmia suspected", "Targeted"]])}
` },

{ id: "presentation", title: "Distinguishing features (RCH)", html: `
${tbl(["Feature", "Reflex", "Cardiac", "Seizure"], [
["Trigger", "Standing, pain, emotion", "Exercise, none", "None/sleep"],
["Prodrome", "Dizzy, vision change", "Usually none", "Aura possible"],
["Duration", "Seconds", "Seconds", "Minutes"],
["Jerks", "Brief if prolonged", "Brief", "Frequent"],
["Confusion after", "No", "No", "20–30 min"]])}
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Flag", "Concern"], [
["During exercise/swimming", "CPVT, long QT, HCM"],
["Lying down / no warning", "Arrhythmia"],
["Startle (alarm, noise)", "Long QT type 2 " + LB.exp()],
["Family sudden death < 50", "Inherited arrhythmia (see inherited-arrhythmia-syndromes)"],
["Abnormal heart exam", "Structural disease"]])}
` },

{ id: "invest", title: "Investigations (RCH)", html: `
${tbl(["Test", "When"], [
["12-lead ECG", "All, at least once — QTc, pre-excitation, Brugada, LVH"],
["Lying/standing BP and HR", "All"],
["Glucose", "Seen soon after event"],
["Hb", "Anaemia suspected"],
["Pregnancy test", "Adolescent girls"],
["Echo, Holter, exercise test", "Red flags — cardiology"]])}
` },

{ id: "staging", title: "Syncope assessment tool", html: `
<p>Tick features and enter QTc if measured: the tool separates reflex syncope from cardiac red flags (RCH; reviews).</p>
<div class="calc" data-calc="syncopechild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reflex: explain; fluids 1.5–2 L/day, salt, regular meals; recognise warning signs — sit/lie, legs up; counter-pressure (cross legs, clench) ${LB.exp()}.</li>
<li>Orthostatic/anaemia: treat cause (${dr("ferrous")}).</li>
<li>Red flags: no competitive sport, no swimming alone until cardiology review ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Oral rehydration / salt", "Reflex syncope", LB.exp()],
[dr("ferrous"), "Iron deficiency", ""],
[dr("propranolol"), "Long QT (specialist)", "Cardiology only " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Toddlers", "Breath-holding spells"],
["Adolescent girls", "Heavy periods, pregnancy, eating disorders"],
["Athletes", "Exertional syncope = cardiac until proven otherwise"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Girl fainted at assembly, felt hot and grey first", "Reflex — ECG, advice"],
["Boy collapsed while running, no warning", "Cardiac — ECG, echo, cardiology, no sport"],
["Fainted, jerked 5 s, recovered at once", "Syncope with brief jerks, not epilepsy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Injury from falls", LB.exp()],
["Sudden cardiac death (cardiac causes)", "Reviews"],
["Misdiagnosis as epilepsy", "Unnecessary drugs"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recurrent reflex syncope: diary, review; cardiology if red flags ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child fainted", [F.s("History, exam, lying/standing BP"), F.a, F.e("ECG"), F.a, F.d("Red flags or abnormal ECG?"), F.a, F.b([["Yes", F.e("Cardiology; restrict sport")], ["No", F.e("Reflex syncope advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No ECG", "Missed long QT/WPW", "ECG in all"],
["Calling every jerk a seizure", "Wrong label", "Use the table"],
["Ignoring family history", "Missed inherited arrhythmia", "Ask about sudden death"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common cause of syncope in children?", "Reflex (vasovagal) (RCH).")}
${qa("Intern/MO", "Which test for every child?", "12-lead ECG (RCH).")}
${qa("Specialist", "Red flags?", "Exertion, supine/no prodrome, palpitations, family sudden death, abnormal exam (reviews).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal Children's Hospital Melbourne. Clinical practice guideline: Syncope. <a href="https://www.rch.org.au/clinicalguide/guideline_index/syncope/" target="_blank" rel="noopener">rch.org.au</a></li>
<li id="ref-2">American College of Cardiology. Pediatric syncope: simple vs sinister (2024) and ED reviews (via search summaries). <a href="https://www.acc.org/education-and-meetings/patient-case-quizzes/2024/05/28/10/56/pediatric-syncope-simple-vs-sinister" target="_blank" rel="noopener">acc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["RCH syncope guideline", "<span class='pass'>Read directly</span>", "Causes, ECG, table"],
["Red flags, QTc", "<span class='warn'>Search summaries</span>", "ACC, reviews"],
["Advice, sport restriction", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "syncopechild"]], "qc")}` }
]
});
