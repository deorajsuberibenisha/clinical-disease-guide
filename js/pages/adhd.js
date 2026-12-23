/* Attention deficit hyperactivity disorder (ADHD) — NEW (batch N-185, 22 Dec 2026). Related: adhd-autism-child, autism-spectrum-disorder, learning-disorders, tic-disorders, behaviour-problems-child, sleep-problems-child, anxiety-depression-child, fetal-alcohol-spectrum-disorder, fragile-x-syndrome, personality-disorders. Sources (search summaries): NICE NG87 ADHD: diagnosis and management (2018, updated 2019 and 2023; NICE recommendations, update information, PDF): covers children, young people and adults; DSM-5/ICD-11 alignment, ADHD as neurodevelopmental disorder; diagnosis only by specialist psychiatrist/paediatrician/qualified professional; primary care should not diagnose or start medication in children (1.2.9); adults referred to mental health specialist (1.2.10); group-based ADHD-focused parent support can start before diagnosis; ECG not needed before stimulants/atomoxetine/guanfacine if CV history and exam normal (2019 amendment); medication sections on baseline, choice, titration, monitoring. Methylphenidate first-line ≥ 5 years, lisdexamfetamine/dexamfetamine second, atomoxetine/guanfacine; adults lisdexamfetamine or methylphenidate; under-5 parent training first; height/weight 6-monthly in children, BP/pulse with dose changes; prevalence; misuse/diversion recalled, marked. Calculator: adhdcheck. */
registerPage({
id: "adhd",
title: "Attention deficit hyperactivity disorder (ADHD)",
subtitle: "ADHD is a neurodevelopmental condition with persistent, impairing inattention and/or hyperactivity–impulsivity that starts in childhood and is present in more than one setting. It affects about 5% of children and 2–3% of adults and often comes with learning disorder, autism, tics, anxiety, oppositional behaviour or sleep problems. NICE NG87 says diagnosis is by a specialist using DSM-5/ICD-11 criteria. Offer group parent training (before diagnosis is fine), environmental and school modifications, then medication: methylphenidate first-line in children ≥ 5 and lisdexamfetamine in adults, with height, weight, BP and pulse monitoring. An ECG is not routinely needed.",
age: "Children from 5 years; adolescents; adults", specs: ["psych","paeds"],
keywords: ["ADHD","attention deficit hyperactivity disorder","hyperactivity","inattention","impulsivity","methylphenidate","lisdexamfetamine","atomoxetine","parent training ADHD","school difficulties","adult ADHD","stimulant monitoring"],
related: ["adhd-autism-child","autism-spectrum-disorder","learning-disorders","tic-disorders","behaviour-problems-child","sleep-problems-child","anxiety-depression-child","fetal-alcohol-spectrum-disorder","fragile-x-syndrome","personality-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Specialist diagnosis (DSM-5/ICD-11);${r(1)} group parent support can start before diagnosis;${r(2)} no routine ECG if CV history/exam normal.${r(2)}</p>
<div class="glance">
<div><h4>Core</h4><p>Inattention ± hyperactivity.</p></div>
<div><h4>Settings</h4><p>≥ 2 (home, school).</p></div>
<div><h4>Onset</h4><p>Before 12.</p></div>
<div><h4>First</h4><p>Parent/school support.</p></div>
<div><h4>Drug</h4><p>Methylphenidate.</p></div>
<div><h4>Monitor</h4><p>Growth, BP, pulse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Work with teachers: classroom adjustments (front seating, short tasks, routine) help regardless of medication ${LB.loc()}. Assessment and stimulant prescribing are by psychiatry/paediatrics at JDWNRH; screen for hearing/vision problems, learning disorders and adverse childhood experiences first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Persists into adulthood in ~two-thirds; associated with accidents, school failure, substance use and offending if untreated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Highly heritable (~70–80%); altered dopaminergic/noradrenergic fronto-striatal networks; risk from prematurity, prenatal alcohol/tobacco.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drug choice order and under-5 medication vary between NICE, AAP and other guidance.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Inattention: careless mistakes, not listening, disorganised, loses things, forgetful. Hyperactivity–impulsivity: fidgets, leaves seat, runs about, talks excessively, interrupts, can't wait. Adults: restlessness, disorganisation, job/relationship problems.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Normal developmental variation, hearing/vision impairment, learning disorder, autism, anxiety/depression, trauma, sleep disorder (OSA), absence epilepsy, thyroid disease, substance use.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Structured history from parents and teachers (rating scales e.g. Conners/SNAP-IV), school reports.</li><li>Hearing/vision, growth, BP, cardiovascular history (syncope, family sudden death).${r(2)}</li><li>No routine blood tests/EEG/imaging.</li></ul>
` },

{ id: "staging", title: "ADHD tool", html: `
<p>Enter details and tick features: the tool checks criteria and suggests next steps.</p>
<div class="calc" data-calc="adhdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Psychoeducation; group parent training; school support (individual education plan).${r(2)}</li><li>Under 5: parent training first; medication only by specialist.</li><li>≥ 5 years with persistent impairment: methylphenidate; if inadequate — lisdexamfetamine; then atomoxetine/guanfacine ${LB.exp()}.</li><li>Adults: lisdexamfetamine or methylphenidate; CBT.</li><li>Monitoring: height/weight 6-monthly (children), BP/pulse at dose changes and 6-monthly, sleep, mood, misuse.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Methylphenidate, lisdexamfetamine, atomoxetine, guanfacine (specialist, plain text); ${dr("risperidone")} not for core ADHD.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Autism/tics/epilepsy: ADHD medication can still be used with monitoring.</li><li>Pregnancy: review risk–benefit.</li><li>Substance misuse: prefer long-acting or non-stimulant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teacher says 'he must be ADHD'", "Structured assessment across settings; exclude hearing/learning issues"],["Weight loss and poor appetite on methylphenidate", "Give after breakfast, high-calorie evening meal, review dose"],["Adult with lifelong distractibility, job loss", "Refer for adult ADHD assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>School failure, injuries, substance misuse, depression, criminal justice involvement; medication — appetite loss, insomnia, growth slowing, raised BP/HR.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist review at least yearly; drug holidays considered.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Concern about attention/hyperactivity", [F.s("Parent + teacher reports; exclude mimics"), F.a, F.d("Impairing, ≥ 2 settings, onset &lt; 12?"), F.b([["Yes", F.e("Specialist diagnosis → parent/school support → medication")], ["No", F.e("Support; consider other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosis from one setting", "Over-diagnosis", "Multi-informant"],["Missing hearing loss/learning disorder", "Wrong treatment", "Screen"],["No growth monitoring", "Growth suppression missed", "Chart height/weight"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core domains?", "Inattention and hyperactivity–impulsivity.")}
${qa("Intern/MO", "First non-drug intervention?", "Group parent training.")}
${qa("Specialist", "First-line drug in children ≥ 5?", "Methylphenidate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG87. ADHD: diagnosis and management (via search summary). <a href="https://www.nice.org.uk/guidance/ng87" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG87 recommendations and update information (via search summary). <a href="https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG87 update information (2019, 2023) (via search summary). <a href="https://www.nice.org.uk/guidance/NG87/chapter/update-information" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Specialist diagnosis, parent support, ECG", "<span class='warn'>Search summary</span>", "NICE NG87"],["Drug order, monitoring intervals", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "adhdcheck"]], "qc")}
` }
]
});
