/* Anxiety and depression in children and adolescents (including separation anxiety and school refusal) — NEW (batch N-107, 14 Dec 2026).
   Related: adolescent-health, suicide-self-harm, depression-adult, anxiety-adult, functional-abdominal-pain-child, adhd-autism-child,
   child-abuse, cannabis-use, behaviour-problems-child.
   Sources read: Bhutan STG 2024 mental health (screening tools PHQ-9 and ASQ-3; adult-focused; no child section). Merck Manual Professional,
   Depressive disorders in children and adolescents (irritability; family/social stressors; psychotherapy plus SSRI with close
   monitoring; brief hospitalisation for suicidal crises; boxed warning context), Overview of anxiety disorders in children (behavioural
   therapy with exposure and response prevention, sometimes SSRI; somatic complaints especially abdominal pain), School avoidance
   (return to school; anxiety, depression, bullying). Marked: fluoxetine doses, review intervals, Bhutan services (expert/local). No image used. */
registerPage({
id: "anxiety-depression-child",
title: "Anxiety and depression in children and adolescents",
subtitle: "Children and teenagers get anxiety and depression too, but often show it as irritability, stomach aches, school refusal or falling grades rather than sadness. Early recognition, talking therapy, family and school support, and sometimes fluoxetine help most young people recover; suicide risk must always be asked about.",
age: "Children 5–18 years", specs: ["paeds", "psych"],
keywords: ["childhood depression", "adolescent depression", "child anxiety", "separation anxiety", "school refusal", "school avoidance", "social anxiety child", "irritability", "somatic complaints child", "fluoxetine child", "CBT child"],
related: ["adolescent-health", "suicide-self-harm", "depression-adult", "anxiety-adult", "functional-abdominal-pain-child", "adhd-autism-child", "child-abuse", "cannabis-use", "behaviour-problems-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Depression in young people often shows as <b>irritability</b>, withdrawal and falling grades; anxiety as worry, avoidance and <b>stomach aches</b> (Merck).${r(1)}${r(2)} Treat with <b>CBT/exposure therapy</b> plus family and school support; add ${dr("fluoxetine")} for moderate–severe illness with close monitoring for suicidal thoughts (Merck).${r(1)} Always ask about self-harm.</p>
<div class="glance">
<div><h4>Mood</h4><p>Sad or irritable ≥ 2 weeks.</p></div>
<div><h4>Anxiety</h4><p>Worry, avoidance, aches.</p></div>
<div><h4>School</h4><p>Refusal = red flag.</p></div>
<div><h4>Therapy</h4><p>CBT, exposure.</p></div>
<div><h4>Fluoxetine</h4><p>With monitoring.</p></div>
<div><h4>Ask</h4><p>Suicide, abuse, bullying.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 mental health chapter is adult-focused; it uses PHQ-9 and ASQ-3 screening tools ${r(3)}. School counsellors (Ministry of Education), PEMA and the JDWNRH child psychiatry service support young people ${LB.loc()}. Exam stress, bullying, family alcohol use and migration of parents are common stressors ${LB.loc()}. ${dr("fluoxetine")} is on the NEML; sertraline is not ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Disorder", "Features (Merck)"], [
["Major depression", "≥ 2 weeks low/irritable mood or loss of interest + sleep, appetite, energy, concentration, guilt, suicidal thoughts"],
["Generalised anxiety", "Excessive worry about many things"],
["Separation anxiety", "Distress away from carers beyond developmental age"],
["Social anxiety", "Fear of embarrassment, avoids speaking/school"],
["Panic disorder", "Sudden attacks of fear (adolescents)"],
["School avoidance", "Often anxiety, depression or bullying (Merck)"]])}
` },

{ id: "patho", title: "Contributors", html: `
${F.chart("Risk (Merck; expert)", [F.b([["Genetic", F.e("Family history")], ["Environment", F.e("Abuse, bullying, loss, family conflict, exam pressure")], ["Child", F.e("Temperament, chronic illness, substance use")]]), F.a, F.e("Anxiety/depression")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Concern", "Merck", "This guide"], [
["SSRIs and suicidality", "Avoided", "Benefit outweighs risk with monitoring; fewer prescriptions did not reduce suicide", "Use with weekly monitoring early"],
["SSRI choice", "Any", "Fluoxetine best evidence; sertraline/escitalopram used", "Fluoxetine (NEML)"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Interview child alone and with parents; ask mood, sleep, appetite, school, friends, bullying, abuse, substances, self-harm (Merck) ${r(1)}.</li>
<li>PHQ-9 (adolescents) and ASQ for suicide (Bhutan STG tools) ${r(3)}.</li>
<li>Examine: growth, thyroid, signs of self-harm.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Hypothyroidism, anaemia", "Tiredness — check TSH, Hb"],
["ADHD", "Inattention since early childhood"],
["Bipolar disorder", "Episodes of elevated mood " + LB.exp()],
["Substance use", "Cannabis, alcohol"],
["Abuse/trauma", "PTSD features"]])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>TSH, Hb if fatigue; otherwise clinical ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Mood and anxiety tool", html: `
<p>Tick symptoms and context: the tool suggests the likely disorder and treatment step (Merck).</p>
<div class="calc" data-calc="childmood"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Mild: support, problem-solving, sleep, exercise, school liaison; review in 2–4 weeks ${LB.exp()}.</li>
<li>Psychological therapy: CBT; for anxiety, graded exposure (Merck) ${r(2)}.</li>
<li>Family and school involvement, educational accommodations (Merck) ${r(1)}.</li>
<li>Moderate–severe: ${dr("fluoxetine")} plus therapy; monitor weekly for 4 weeks ${LB.exp()}.</li>
<li>Suicidal crisis: brief hospitalisation may be needed (Merck).</li>
<li>School refusal: early graded return (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("fluoxetine"), "Child 5–10 mg; adolescent 10 mg → 20 mg daily", "Monitor suicidality " + LB.exp("dose")],
["Sertraline / escitalopram", "Specialist", "Not on NEML (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Higher suicide risk; confidentiality (see adolescent-health)"],
["Chronic illness", "Higher risk"],
["Monastic students, boarders", "Separation stress " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["14-year-old irritable, grades falling, cuts on arm", "Depression + self-harm — ASQ, safety plan, CBT ± fluoxetine"],
["8-year-old with daily stomach aches on school days", "Anxiety — graded return, CBT"],
["Parents refuse medication", "Therapy first; revisit"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Suicide, self-harm", "Merck"],
["School failure", "Merck"],
["Substance use", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Weekly for the first month on SSRI; continue 6–12 months after remission ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low mood or anxiety in a young person", [F.s("Ask about suicide"), F.a, F.d("Severity?"), F.a, F.b([["Mild", F.e("Support, watchful waiting")], ["Moderate–severe", F.e("CBT + fluoxetine, monitor")], ["Suicidal", F.e("Urgent safety plan, referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Just a phase'", "Missed illness", "Screen"],
["Letting child stay home", "Avoidance grows", "Graded return"],
["SSRI without follow-up", "Missed suicidality", "Weekly review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How might depression show in a child?", "Irritability, withdrawal, school decline (Merck).")}
${qa("Intern/MO", "First-line treatment for childhood anxiety?", "Behavioural therapy with exposure (Merck).")}
${qa("Specialist", "Why monitor SSRIs closely in youth?", "Possible early increase in suicidal thoughts (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Depressive disorders in children and adolescents. <a href="https://www.merckmanuals.com/professional/pediatrics/mental-disorders-in-children-and-adolescents/depressive-disorders-in-children-and-adolescents" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Overview of anxiety disorders in children and adolescents; School avoidance. <a href="https://www.merckmanuals.com/professional/pediatrics/mental-disorders-in-children-and-adolescents/overview-of-anxiety-disorders-in-children-and-adolescents" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — mental health, PHQ-9, ASQ-3; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Screening tools; fluoxetine listed"],
["Merck child depression, anxiety, school avoidance", "<span class='pass'>Read directly</span>", "Therapy, SSRI monitoring"],
["Doses, review intervals, Bhutan services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "childmood"]], "qc")}` }
]
});
