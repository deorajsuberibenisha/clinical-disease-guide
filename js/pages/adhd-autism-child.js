/* ADHD and autism — children and young people. NEW page (batch N-15, 4 Dec 2026, session f75a768b).
   Sources read directly: NICE NG87 Attention deficit hyperactivity disorder: diagnosis and management (read 4 Dec 2026: diagnosis only by a
   specialist after full clinical/psychosocial assessment, developmental and psychiatric history, observer reports (1.3.1); not on rating scales alone,
   Conners/SDQ helpful (1.3.2); DSM-5/ICD-11 criteria, at least moderate impairment, ≥2 settings (1.3.3); under 5 — ADHD-focused group parent
   training first; no medication under 5 without a second specialist opinion (1.5.7–1.5.9); 5+ — medication if impairment persists after
   environmental modifications; methylphenidate first line (1.7.7), lisdexamfetamine after a 6-week adequate trial (1.7.8); CBT for young people with
   residual impairment (1.5.14)); NICE CG128 Autism spectrum disorder in under 19s: recognition, referral and diagnosis (1.2.1–1.2.3 consider autism
   with developmental/behaviour concerns, take parents' concerns seriously; 1.3.1–1.3.3 refer under 3 with language/social regression to the
   autism team; regression in language >3 y or motor regression at any age → paediatrician/neurologist; refer on features across settings).
   NEML 2025: risperidone 2 mg; methylphenidate/atomoxetine not found. Autism sign list (CG128 boxes), baseline checks before stimulants, and
   autism management (no drug for core features; risperidone for severe irritability via specialist) are standard — marked.
   Covers remaining-list item 'Childhood mental health: ADHD, autism'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "adhd-autism-child",
title: "ADHD & Autism — Children",
subtitle: "A child who cannot sit still or concentrate at home and school, or one who does not talk, point, play pretend or respond to their name: take parents seriously, check hearing and development, refer for specialist assessment, and start parent training and school support before any medicine",
age: "Child", specs: ["paeds", "psych"],
keywords: ["ADHD", "attention deficit hyperactivity disorder", "hyperactivity", "inattention", "autism", "autism spectrum disorder", "ASD", "speech delay", "no eye contact", "not responding to name", "regression", "parent training", "methylphenidate", "risperidone autism irritability", "neurodevelopmental disorders"],
related: ["devdelay-child", "epilepsy-child", "down-child", "ftt-child", "anxiety-adult", "adolescent-health"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ADHD and autism are common neurodevelopmental conditions that often occur together. Diagnosis needs a specialist and information from more than one setting; support starts before diagnosis ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>ADHD</h4><p>Inattention, hyperactivity, impulsivity in ≥2 settings with at least moderate impairment ${r(1)}.</p></div>
<div><h4>Autism</h4><p>Social communication differences + restricted, repetitive behaviours; concerns about speech, eye contact, response to name, play ${r(2)} ${LB.exp("SIGNS — STANDARD")}.</p></div>
<div><h4>Red flag</h4><p><b>Loss of skills</b> (language, social, motor) — urgent referral ${r(2)} ${P("devdelay-child", "Developmental delay")}.</p></div>
<div><h4>First steps</h4><p>Hearing and vision test, development check; parent training, school adjustments; medicine only via specialist ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Specialist child development and psychiatry services are at JDWNRH ${LB.loc()}. Methylphenidate and atomoxetine were not found on the NEML; risperidone is ${r(3)}. Families often first notice speech delay — check hearing ${LB.exp("STANDARD")}.</p>`)}
` },

{ id: "overview", title: "Features", html: `
${tbl(["Condition", "Core features"], [
["ADHD — inattentive", "Forgetful, easily distracted, loses things, does not finish tasks " + LB.exp("DSM FEATURES STANDARD")],
["ADHD — hyperactive/impulsive", "Fidgets, cannot stay seated, talks excessively, interrupts, cannot wait turn " + LB.exp("STANDARD")],
["Autism — social communication", "Delayed/absent speech, reduced eye contact, not responding to name, not pointing or sharing interest, little pretend play " + LB.exp("CG128 BOX — STANDARD")],
["Autism — restricted/repetitive", "Repetitive movements, insistence on sameness, intense interests, sensory sensitivities " + LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Neurodevelopment", [F.s("Strong genetic contribution + early brain development factors (prematurity, etc.)"), F.a, F.e("Differences in attention, executive function, social communication")])} <p>${LB.exp("STANDARD")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "NICE", "Local reality", "This guide"], [
["ADHD medicine", "Methylphenidate first line (≥5 y)", "Not on NEML", "Specialist decision and supply " + r(1) + " " + r(3)],
["Under 5 with ADHD", "Parent training first; no drugs without second specialist opinion", "Few programmes", "Parent guidance by health worker " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>ADHD: symptoms before age 12, in home and school, causing problems with learning, friendships, safety ${r(1)} ${LB.exp("AGE CRITERION STANDARD")}.</li>
<li>Autism: often noticed at 18–36 months as speech delay or unusual social behaviour; may present later with school or behaviour problems ${LB.exp("STANDARD")}.</li>
<li>Common co-occurring: learning disability, epilepsy, sleep problems, anxiety, constipation, feeding issues ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 2½-year-old boy from Mongar says no words, does not respond to his name, lines up toys and flaps his hands; hearing has not been checked. <b>Possible autism</b>: hearing test, developmental assessment, refer to the child development/autism team; start parent guidance on communication now ${r(2)} ${LB.exp("STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hearing loss", "Speech delay, responds to visual cues " + LB.exp("STANDARD")],
["Global developmental delay / intellectual disability", "Delay in all domains " + P("devdelay-child", "Developmental delay")],
["Epilepsy (absences)", "Staring spells " + P("epilepsy-child", "Epilepsy")],
["Anxiety, trauma, adverse home situation", "Behaviour change with stressors " + LB.exp("STANDARD")],
["Sleep problems, iron deficiency, thyroid disease", "Daytime inattention " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Developmental and family history; reports from parents and school/teachers; rating scales (Conners, SDQ) as aids only ${r(1)}.</li>
<li>Hearing and vision; growth; neurological and skin examination ${LB.exp("STANDARD")}.</li>
<li>No routine blood tests; targeted tests (genetic, EEG) by specialists if indicated ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "ADHD / autism referral helper", html: `<div class="calc" data-calc="adhdasd"></div>` },

{ id: "manage", title: "Management", html: `
<h3>ADHD ${r(1)}</h3>
<ul>
<li>Information, environmental changes at home and school (structure, seating, short tasks, praise).</li>
<li>Under 5: ADHD-focused group parent training first; no medication without a second specialist opinion.</li>
<li>5 and over: medication if impairment persists after environmental changes — methylphenidate first line (specialist), then lisdexamfetamine; CBT for adolescents with residual problems.</li>
<li>Before stimulants: height, weight, BP, heart rate, cardiac history (specialist) ${LB.exp("STANDARD")}.</li>
</ul>
<h3>Autism ${LB.exp("STANDARD")}</h3>
<ul>
<li>Early communication and social-skills support; parent coaching; school support plan.</li>
<li>No medicine treats core autism; manage sleep, anxiety, epilepsy, constipation.</li>
<li>Severe irritability/aggression: ${dr("risperidone")} only via specialist, with weight and metabolic monitoring.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Methylphenidate", "ADHD ≥5 y, first line (specialist) " + r(1), "Not found " + r(3)],
["Lisdexamfetamine", "ADHD second line " + r(1), "Not found"],
[dr("risperidone"), "Severe irritability in autism (specialist) " + LB.exp("STANDARD"), "2 mg"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Girls:</b> often inattentive/quiet presentations, diagnosed late ${LB.exp("STANDARD")}.</li><li><b>Adolescents:</b> risk-taking, substance use ${P("adolescent-health", "Adolescent health")}.</li><li><b>Down syndrome, prematurity, epilepsy:</b> higher rates ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Toddler lost words he had", "Regression — refer urgently " + r(2)],
["Teacher says 'ADHD', parents disagree", "Gather information from both settings; specialist assessment " + r(1)],
["Family wants 'a tablet to calm him'", "Explain behavioural approaches first; no sedatives " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>School failure, injuries, low self-esteem, family stress, anxiety/depression, substance use; isolation in autism ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular review of growth, behaviour, school progress; medication monitoring by specialist ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Concern about attention/behaviour/communication", [F.d("Regression of skills?"), F.a, F.b([["Yes", F.e("Urgent referral")], ["No", F.s("Hearing/vision, development check, information from home + school")]]), F.a, F.s("Refer to child development/psychiatry; parent training and school support meanwhile")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Dismissing parents' worries", "Late diagnosis", "Take concerns seriously " + r(2)],
["Diagnosing on a rating scale alone", "Wrong label", "Specialist assessment " + r(1)],
["Missing hearing loss", "Wrong diagnosis", "Hearing test first"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-line treatment for ADHD under 5 (NICE)?", "ADHD-focused group parent training.")}
${qa("Intern/MO", "Autism red flag needing urgent referral?", "Regression in language or social skills.")}
${qa("Registrar", "ADHD diagnostic requirement about settings?", "Symptoms in 2 or more important settings with at least moderate impairment.")}
${qa("Specialist", "First-line ADHD medicine for ≥5 years (NICE)?", "Methylphenidate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Institute for Health and Care Excellence. Attention deficit hyperactivity disorder: diagnosis and management (NG87). <a href="https://www.nice.org.uk/guidance/ng87" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">National Institute for Health and Care Excellence. Autism spectrum disorder in under 19s: recognition, referral and diagnosis (CG128). <a href="https://www.nice.org.uk/guidance/cg128" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG87", "<span class='pass'>Read</span>", "1.3, 1.5, 1.7"], ["NICE CG128", "<span class='pass'>Read</span>", "1.2–1.3"], ["Feature lists, autism management", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
