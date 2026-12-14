/* Behaviour problems in young children (tantrums, defiance, aggression, oppositional defiant disorder) — NEW (batch N-107, 14 Dec 2026).
   Related: adhd-autism-child, devdelay-child, breath-holding-spells, adenoid-snoring-child, child-abuse, intimate-partner-violence,
   anxiety-depression-child, parasomnias-child.
   Sources read: Bhutan STG 2024 — no child behaviour section (searched). Merck Manual Professional, Overview of behavioral problems in
   children (circular behaviour patterns; ignore non-disruptive behaviour; consistent rules and limits; time-out technique — sit alone in
   a non-scary place, restart if leaves, praise appropriate behaviour soon after; redirection), Temper tantrums (appear end of first year,
   most common at 2–4, infrequent after 5; persistent if frequent after 5; safe setting to compose), Oppositional defiant disorder
   (DSM criteria ≥ 6 months, 3–5% prevalence, associated ADHD — symptoms often resolve when ADHD treated). Marked: time-out length,
   physical punishment harms, Bhutan context (expert/local). No image used. */
registerPage({
id: "behaviour-problems-child",
title: "Behaviour problems in young children",
subtitle: "Tantrums, refusing, hitting and 'not listening' are part of normal development between 1 and 4 years. Parents often come exhausted and worried. Most problems improve with calm, consistent, positive parenting; a few children have ADHD, developmental problems, oppositional defiant disorder or stress at home that need more help.",
age: "Children 1–10 years", specs: ["paeds", "psych"],
keywords: ["behaviour problems child", "temper tantrums", "terrible twos", "defiance", "aggressive child", "oppositional defiant disorder", "ODD", "time-out", "positive parenting", "discipline", "hitting child", "conduct problems"],
related: ["adhd-autism-child", "devdelay-child", "breath-holding-spells", "adenoid-snoring-child", "child-abuse", "intimate-partner-violence", "anxiety-depression-child", "parasomnias-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Tantrums peak at <b>2–4 years</b> and are infrequent after 5 (Merck).${r(1)} Teach parents: <b>consistent rules</b>, <b>immediate praise</b> for good behaviour, <b>ignore</b> minor attention-seeking, keep the child safe and stay calm, brief <b>time-out</b> (Merck).${r(2)} Look further when problems are severe, persistent after 5, harmful, or with developmental delay, ADHD or stress at home.</p>
<div class="glance">
<div><h4>Normal</h4><p>2–4 years.</p></div>
<div><h4>Praise</h4><p>Catch them being good.</p></div>
<div><h4>Ignore</h4><p>Minor behaviour.</p></div>
<div><h4>Time-out</h4><p>Short, calm.</p></div>
<div><h4>No beating</h4><p>Worsens behaviour.</p></div>
<div><h4>Look for</h4><p>ADHD, delay, home stress.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers child behaviour ${r(3)}. Grandparents often share care; consistent rules across carers matter ${LB.loc()}. Physical punishment is still common though the Child Care and Protection Act 2011 protects children from violence ${LB.loc()}. Parenting education is part of early childhood care and development (ECCD) programmes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Common problems", html: `
${tbl(["Problem", "Normal range"], [
["Tantrums", "From end of first year; most common 2–4; infrequent after 5 (Merck)"],
["Saying 'no', testing limits", "Toddlers and preschool"],
["Hitting, biting", "Toddlers; reduces with language " + LB.exp()],
["Breath-holding spells", "6 months–5 years (see breath-holding-spells)"],
["Oppositional defiant disorder", "≥ 6 months pattern of anger/defiance; 3–5% (Merck)"]])}
` },

{ id: "patho", title: "The vicious circle", html: `
${F.chart("Circular pattern (Merck)", [F.e("Child misbehaves"), F.a, F.e("Parent gives attention (shouting, giving in)"), F.a, F.e("Behaviour is rewarded and repeats"), F.a, F.e("Parent frustrated, less positive time"), F.a, F.e("More misbehaviour")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Traditional", "Merck / evidence", "This guide"], [
["Beating", "Common discipline", "Harms; worsens behaviour", "Avoid " + LB.exp()],
["Time-out", "Debated", "Effective if calm, brief, with praise after", "Use with praise"],
["Medicines", "Requested", "Not for normal tantrums", "Behavioural first"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>What, when, where, how often, how long; triggers (tired, hungry, transitions); what parents do.</li>
<li>Development, speech, hearing, sleep, snoring; school/creche reports.</li>
<li>Family stress, violence, alcohol, new sibling, separation.</li>
</ul>
` },

{ id: "ddx", title: "What else to consider", html: `
${tbl(["Condition", "Page"], [
["ADHD", "adhd-autism-child"],
["Autism, speech delay", "adhd-autism-child, devdelay-child"],
["Hearing loss", "hearing-loss"],
["Sleep-disordered breathing", "adenoid-snoring-child"],
["Abuse, domestic violence", "child-abuse"],
["Anxiety", "anxiety-depression-child"]])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>None routinely; hearing test if speech delay; developmental screening ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Behaviour tool", html: `
<p>Enter age and frequency and tick features: the tool says whether it is likely normal and gives a parenting plan (Merck).</p>
<div class="calc" data-calc="behavplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Routine: regular meals, sleep, play; warn before transitions ${LB.exp()}.</li>
<li>Special time: 10–15 min daily of child-led play with full attention ${LB.exp()}.</li>
<li>Praise specific good behaviour immediately (Merck) ${r(2)}.</li>
<li>Ignore minor behaviour; redirect to a new activity (Merck).</li>
<li>During tantrum: keep safe, stay calm, do not give in.</li>
<li>Time-out: about 1 minute per year of age in a dull, safe place; restart if the child leaves; praise afterwards (Merck; length expert).</li>
<li>All carers agree the same rules.</li>
<li>Refer: harm, ODD/ADHD, developmental concerns, family violence.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicines for normal behaviour problems. ADHD treatment per adhd-autism-child; ${dr("risperidone")} only by specialists for severe aggression with autism ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Developmental delay/autism", "Communication aids, structured routine"],
["Children in stressed families", "Support family; check safety"],
["Grandparent carers", "Include in advice"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3-year-old screams in the shop for sweets", "Calm, no giving in, praise when settled"],
["6-year-old hits classmates daily", "Assess ADHD, home stress; school plan"],
["Father beats child for disobedience", "Explain harms; alternatives; check safety"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Persistence if frequent after 5", "Merck"],
["ODD → conduct problems, substance use", "Merck"],
["Family stress, abuse risk", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review in 4–6 weeks after starting the plan ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Behaviour concern", [F.s("Age, pattern, development, home"), F.a, F.d("Red flags?"), F.a, F.b([["No", F.e("Positive parenting plan")], ["Yes", F.e("Assess ADHD/autism/ODD/home safety; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Only telling parents to be strict", "Escalation", "Praise + consistency"],
["Missing hearing/speech problem", "Frustration persists", "Check development"],
["Ignoring home violence", "Ongoing harm", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When are tantrums most common?", "Ages 2–4 (Merck).")}
${qa("Intern/MO", "Key elements of time-out?", "Brief, dull safe place, restart if leaves, praise afterwards (Merck).")}
${qa("Specialist", "Common comorbidity of ODD?", "ADHD (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Temper tantrums; Oppositional defiant disorder. <a href="https://www.merckmanuals.com/professional/pediatrics/behavioral-problems-in-children/temper-tantrums" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Overview of behavioral problems in children. <a href="https://www.merckmanuals.com/professional/pediatrics/behavioral-problems-in-children/overview-of-behavioral-problems-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Merck behavioural problems, tantrums, ODD", "<span class='pass'>Read directly</span>", "Normal ranges, time-out"],
["Time-out length, punishment, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "behavplan"]], "qc")}` }
]
});
