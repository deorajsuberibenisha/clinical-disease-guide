/* Bullying and cyberbullying in children and adolescents — NEW (batch N-122, 16 Dec 2026).
   Related: anxiety-depression-child, suicide-self-harm, child-abuse, adolescent-health, functional-abdominal-pain-child, headache-child,
   learning-disorders, obesity-child.
   Sources read: WHO fact sheet Violence against children — bullying (including cyber-bullying) is deliberate, unwanted aggressive behaviour by
   another child or group (not siblings or romantic partners), with repeated harm and an imbalance of power; physical, psychological or social;
   in schools and online; youth violence includes bullying. WHO fact sheet Adolescent mental health — 1 in 7 10–19-year-olds has a mental
   disorder; suicide third leading cause of death 15–29; violence (especially sexual violence and bullying) is a recognised risk to mental
   health. Marked: clinical presentations (somatic complaints, school refusal), screening questions, school-based programmes (e.g. whole-school
   approaches), safety planning, cyberbullying steps, Bhutan school counselling and helplines (local). */
registerPage({
id: "bullying-child",
title: "Bullying and cyberbullying in children",
subtitle: "Bullying — repeated, deliberate harm by peers with an imbalance of power, in person or online — often reaches the clinic disguised as tummy aches, headaches, poor sleep or refusing school. Ask directly, assess for depression and self-harm, and work with the family and school. Children who bully also need help.",
age: "Children 5–18 years", specs: ["paeds", "psych", "ph"],
keywords: ["bullying", "cyberbullying", "cyber bullying", "school bullying", "peer victimisation", "teasing", "school refusal bullying", "online harassment", "bully victim", "ragging"],
related: ["anxiety-depression-child", "suicide-self-harm", "child-abuse", "adolescent-health", "functional-abdominal-pain-child", "headache-child", "learning-disorders", "obesity-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Bullying is deliberate, unwanted aggression by another child or group, with <b>repeated harm and an imbalance of power</b> — physical, psychological or social, at school or online (WHO).${r(1)} Bullying is a recognised risk to adolescent mental health; 1 in 7 adolescents has a mental disorder and suicide is a leading cause of death in young people (WHO).${r(2)} Ask about it whenever a child has unexplained symptoms or school avoidance ${LB.exp()}.</p>
<div class="glance">
<div><h4>Definition</h4><p>Repeated, power imbalance.</p></div>
<div><h4>Forms</h4><p>Physical, verbal, social, online.</p></div>
<div><h4>Presents as</h4><p>Aches, school refusal.</p></div>
<div><h4>Ask</h4><p>Directly, privately.</p></div>
<div><h4>Screen</h4><p>Depression, self-harm.</p></div>
<div><h4>Act</h4><p>Family + school.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most secondary schools have school guidance counsellors; the Ministry of Education and Skills Development has anti-bullying guidance and RENEW and other services support children experiencing violence ${LB.loc()}. Ragging of junior students and hostel bullying are specific risks in boarding schools ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Forms of bullying", html: `
${tbl(["Form", "Examples"], [
["Physical", "Hitting, pushing, damaging belongings (WHO: physical)"],
["Verbal/psychological", "Name-calling, threats, mocking appearance, disability, ethnicity (WHO)"],
["Social/relational", "Exclusion, rumours (WHO: social)"],
["Cyberbullying", "Messages, posts, sharing images, group exclusion online (WHO)"],
["Sexual", "Sexual comments, image sharing — overlaps abuse " + LB.exp()]])}
` },

{ id: "patho", title: "Why it harms", html: `<p>Repeated victimisation with a power imbalance produces chronic stress, shame and isolation; it is linked to anxiety, depression, self-harm and poorer school outcomes (WHO mental-health determinants; outcomes expert).${r(2)}</p>` },

{ id: "conflicts", title: "Where approaches differ", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Tell child to 'fight back'", "Common advice", "Escalates harm", "Do not advise " + LB.exp()],
["Mediation between bully and victim", "Used", "Can re-traumatise when power imbalance", "School-led, whole-school approach " + LB.exp()]])}
` },

{ id: "presentation", title: "Clues", html: `
<ul>
<li>Recurrent abdominal pain, headaches, sleep problems, bedwetting, poor appetite ${LB.exp()}.</li>
<li>School refusal, falling grades, lost belongings, unexplained injuries ${LB.exp()}.</li>
<li>Withdrawal, sadness, anxiety, avoiding phone/online or obsessive checking ${LB.exp()}.</li>
<li>Higher risk: disability, obesity, LGBTQ+ youth, new students, minority groups ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Consider also", html: `
${tbl(["Condition", "Clue"], [
["Child abuse at home", "Injuries, fear of caregivers"],
["Depression/anxiety disorder", "Persisting beyond situation"],
["Learning disorder", "School avoidance from difficulty"],
["Organic illness", "Weight loss, night symptoms, red flags"]])}
` },

{ id: "invest", title: "Assessment", html: `${tbl(["Step", "Detail"], [
["Ask privately", "'Is anyone at school or online being mean to you or hurting you?' " + LB.exp()],
["Mood and risk", "Depression screen (e.g. PHQ-A), self-harm and suicidal thoughts " + LB.exp()],
["Safety", "Physical injury, sexual content, threats " + LB.exp()],
["Impact", "School attendance, sleep, function " + LB.exp()]])}` },

{ id: "staging", title: "Bullying risk and action tool", html: `
<p>Tick the findings: the tool grades urgency and lists the actions (WHO definition; actions expert).</p>
<div class="calc" data-calc="bullyrisk"></div>
` },

{ id: "manage", title: "What to do", html: `
<ul>
<li>Believe and praise the child for telling; no blame ${LB.exp()}.</li>
<li>With consent, involve parents and the school counsellor/principal; schools should have a plan ${LB.exp()}.</li>
<li>Cyberbullying: save evidence (screenshots), block/report, do not reply; involve school/police for threats or sexual images ${LB.exp()}.</li>
<li>Treat anxiety/depression; refer to mental health services if moderate–severe or any self-harm ${LB.exp()}.</li>
<li>Build protective factors: friendships, activities, trusted adults ${LB.exp()}.</li>
<li>Children who bully: assess for home violence, behaviour disorders; positive behaviour support ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>None for bullying itself; treat depression/anxiety per those chapters (e.g. ${dr("fluoxetine")} with psychological therapy in moderate–severe adolescent depression) ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children with disabilities", "Higher risk " + LB.exp()],
["Boarding/hostel students", "Ragging " + LB.exp()],
["Adolescents online", "Cyberbullying, sextortion " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["12-year-old with daily morning stomach aches", "Ask about school and bullying"],
["Teen with images shared online, suicidal thoughts", "Same-day risk assessment, safety plan, police/school"],
["Parent wants to confront the other family", "Advise school-led process"]])}
` },

{ id: "complications", title: "Consequences", html: `${tbl(["Consequence", "Note"], [
["Depression, anxiety, self-harm", "WHO: risk to mental health"],
["School failure, dropout", LB.exp()],
["Long-term mental health effects", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 2–4 weeks; confirm the bullying has stopped and mood has improved ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected bullying", [F.s("Ask privately"), F.a, F.d("Self-harm / threats / sexual?"), F.a, F.b([["Yes", F.e("Urgent safety plan, referral")], ["No", F.e("Family + school plan, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Only investigating tummy pain", "Cause missed", "Ask about school"],
["'Ignore them'", "Child feels unheard", "Act with school"],
["Skipping suicide question", "Risk missed", "Always ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three features in WHO definition?", "Deliberate, repeated harm, imbalance of power.")}
${qa("Intern/MO", "Common presentations?", "Somatic complaints, school refusal, mood change.")}
${qa("Specialist", "Cyberbullying first steps?", "Save evidence, block/report, involve school; police if threats/sexual images.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Violence against children — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/violence-against-children" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">World Health Organization. Mental health of adolescents — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO definitions", "<span class='pass'>Read directly</span>", "Definition, mental-health risk"],
["Clinical actions", "<span class='warn'>Expert</span>", "—"],
["Calculator", "<span class='pass'>Tested</span>", "bullyrisk"]], "qc")}` }
]
});
