/* Suicide risk and self-harm — assessment, safety planning, prevention — NEW (batch N-105, 14 Dec 2026).
   Related: depression-adult, bipolar-adult, psychosis-adult, alcohol-adult, pesticide-poisoning, poisoning-adult, adolescent-health,
   anxiety-adult, ptsd-adult, intimate-partner-violence.
   Sources read: Bhutan STG 2024 mental health chapter — screen all patients with mental illness for suicidal ideation using the ASQ-3
   suicide screening tool (annexure: 4 questions + acuity question); psychoeducation includes crisis management and suicide-prevention
   safety plan; follow-up based on severity; psychological first aid for suicide attempt (medical complications → refer immediately; no
   attempt should be taken lightly; listen, involve family non-critically, refer to doctor, follow up). Merck Manual Professional,
   Suicidal behavior (pesticide self-poisoning common in rural Asia; warning signs; means restriction; emergency psychiatric aid; lithium
   and clozapine reduce suicide; follow-up within first week after discharge; safety planning intervention; family should accompany
   to follow-up; dispense small quantities of medicines). Marked: risk stratification, Bhutan suicide data and services, helplines
   (expert/local). No image used. */
registerPage({
id: "suicide-self-harm",
title: "Suicide risk and self-harm",
subtitle: "Suicide is a leading cause of death among young people in Bhutan, often by hanging or pesticide ingestion. Asking about suicidal thoughts does not plant the idea — it saves lives. Every health worker can screen with the four ASQ questions, make the person safe, restrict access to means, and arrange early follow-up.",
age: "Adolescents and adults", specs: ["psych", "emerg", "medicine", "paeds"],
keywords: ["suicide", "suicidal ideation", "suicide attempt", "self-harm", "deliberate self-harm", "self-poisoning", "suicide risk assessment", "ASQ", "Ask Suicide-Screening Questions", "safety plan", "means restriction", "pesticide suicide", "hanging", "psychological first aid", "suicide prevention"],
related: ["depression-adult", "bipolar-adult", "psychosis-adult", "alcohol-adult", "pesticide-poisoning", "poisoning-adult", "adolescent-health", "anxiety-adult", "ptsd-adult", "intimate-partner-violence"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Screen with the <b>ASQ</b>: wished you were dead? family better off without you? thoughts of killing yourself this week? ever tried? — any 'yes' → ask 'are you thinking of killing yourself right now?' (Bhutan STG).${r(1)} Positive → keep safe, <b>restrict means</b> (pesticides, rope, tablets), safety plan with family, treat the underlying illness, and follow up within the first week (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>ASQ-3, 4 questions.</p></div>
<div><h4>Acute</h4><p>Constant observation.</p></div>
<div><h4>Means</h4><p>Lock pesticides away.</p></div>
<div><h4>Plan</h4><p>Safety plan with family.</p></div>
<div><h4>Treat</h4><p>Depression, alcohol.</p></div>
<div><h4>Follow-up</h4><p>Within 1 week.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 asks that all patients with mental illness be screened for suicidal ideation using the ASQ-3 tool, and gives psychological first aid steps after an attempt ${r(1)}. Bhutan has a National Suicide Prevention Action Plan and suicide is a notifiable event; most deaths are by hanging, followed by poisoning ${LB.loc()}. Support: PEMA (the National Centre for Wellbeing), the national helpline and the psychiatric department at JDWNRH ${LB.loc()}. Young people, students, men, and those using alcohol are at highest risk ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors and warning signs", html: `
${tbl(["Risk factors (Merck)", "Warning signs"], [
["Previous attempt (strongest)", "Talking about dying, being a burden"],
["Depression, bipolar, psychosis, alcohol/drug use", "Giving away possessions, saying goodbye"],
["Recent loss, relationship breakdown, exam failure, debt", "Searching for means (buying pesticide)"],
["Chronic illness, pain", "Sudden calm after severe distress"],
["Access to lethal means", "Withdrawal, hopelessness"],
["Domestic violence, abuse", ""]])}
` },

{ id: "patho", title: "Why people attempt", html: `
${F.chart("Pathway (expert)", [F.e("Stress + vulnerability (illness, alcohol, isolation)"), F.a, F.e("Hopelessness, feeling a burden"), F.a, F.e("Ideation"), F.a, F.e("Access to means + impulse (often < 1 h)"), F.a, F.e("Attempt — lethality depends on the method")])}
<p>Many attempts are impulsive; removing access to lethal means saves lives because people rarely switch methods ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Bhutan STG / Merck", "This guide"], [
["No-suicide contracts", "Common", "Not effective; use safety plans", "Safety plan " + LB.exp()],
["Asking about suicide", "Feared", "Asking is safe and necessary", "Ask everyone at risk"],
["Risk scores to predict suicide", "Used to decide discharge", "Poor prediction", "Use for engagement, not prediction " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>ASQ-3 screen (Bhutan STG) ${r(1)}; if positive, full assessment: ideation, intent, plan, means, preparation, past attempts, protective factors.</li>
<li>Mental state: depression, psychosis, intoxication; alcohol and drugs.</li>
<li>Social: support, violence at home, debt, recent loss.</li>
<li>After self-harm: medical assessment first (poisoning, injury), then psychosocial assessment before discharge.</li>
</ul>
` },

{ id: "ddx", title: "Linked conditions", html: `
${tbl(["Condition", "Page"], [
["Depression", "depression-adult"],
["Bipolar disorder", "bipolar-adult"],
["Psychosis", "psychosis-adult"],
["Alcohol use disorder", "alcohol-adult"],
["Domestic violence", "intimate-partner-violence"],
["Pesticide poisoning", "pesticide-poisoning"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>After self-poisoning: as per the poison (paracetamol level, cholinesterase, INR) ${LB.exp()}.</li><li>Screen for depression (PHQ-9 in the Bhutan STG annexure) and alcohol use ${r(1)}.</li></ul>
` },

{ id: "staging", title: "Suicide risk tool", html: `
<p>Tick the ASQ-3 answers and risk factors: the tool sorts acute versus non-acute positive and builds a safety plan (Bhutan STG; Merck).</p>
<div class="calc" data-calc="suicrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Immediate (Bhutan STG; Merck)</h4>
<ul>
<li>Treat medical injury/poisoning; never leave an acutely suicidal person alone; remove means (belts, ropes, sharps, medicines) ${r(1)}${r(2)}.</li>
<li>Psychological first aid: listen, allow feelings, involve family non-critically.</li>
</ul>
<h4>Before discharge</h4>
<ul>
<li>Safety plan: warning signs, coping, people and places, professional contacts, making the environment safe (lock pesticides; family holds medicines) (Merck).</li>
<li>Treat the underlying illness; dispense antidepressants in small quantities (Merck).</li>
<li>Follow-up within the first week; a family member should accompany (Merck).</li>
</ul>
<h4>Ongoing</h4>
<ul><li>${dr("fluoxetine")} for depression; lithium (bipolar) and clozapine (schizophrenia) reduce suicide — specialist (Merck).</li><li>Psychotherapy (CBT, problem-solving); address alcohol use.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("fluoxetine"), "Depression", "Small supplies; monitor early weeks in youth"],
["Lithium", "Bipolar — reduces suicide (Merck)", "Narrow therapeutic index; specialist"],
["Clozapine", "Schizophrenia with suicidality (Merck)", "Specialist"],
[dr("diazepam"), "Short-term severe agitation", "Avoid large supplies"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Ask confidentially; involve family; school (see adolescent-health)"],
["Older men", "High lethality; chronic illness, loneliness " + LB.exp()],
["Pregnant/postnatal women", "See ppd-preg"],
["Monks, students, migrants", "Specific stressors " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Student swallowed insecticide after exam results", "Treat poisoning; psychosocial assessment; family; lock pesticides"],
["Man says 'I'm fine now' after hanging attempt", "Sudden calm may be danger — full assessment"],
["Patient refuses help, actively suicidal", "Emergency detention under mental health law; psychiatry " + LB.loc()],
["Family wants to hide the attempt", "Confidential support; reduce stigma"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Death; repeat attempt", "Merck"],
["Organ damage from poisoning, hypoxic brain injury", LB.exp()],
["Bereavement for families (postvention)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Within 7 days of discharge, then frequently for 3 months — highest risk period (Merck) ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Screen for suicide risk", [F.s("ASQ-3 questions"), F.a, F.d("Any yes?"), F.a, F.b([["No", F.e("Ask again if circumstances change")], ["Yes", F.d("Thinking of it right now?")]]), F.a, F.b([["Yes (acute)", F.e("Constant observation; means removal; urgent psychiatry")], ["No", F.e("Full assessment; safety plan; follow-up ≤ 1 week")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking", "Missed risk", "ASQ for all at risk"],
["Discharging after medical treatment only", "Repeat attempt", "Psychosocial assessment"],
["Giving a month of tablets", "Overdose", "Small supplies"],
["Ignoring pesticides at home", "Easy lethal means", "Means restriction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Does asking about suicide increase risk?", "No — it allows help (expert; Merck).")}
${qa("Intern/MO", "What tool does the Bhutan STG recommend?", "ASQ-3 suicide screening tool.")}
${qa("Specialist", "Which medicines reduce suicide?", "Lithium (mood disorders), clozapine (schizophrenia) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — Mental health chapter; Annexure: Suicide screening tool (ASQ-3); psychological first aid.</li>
<li id="ref-2">Merck Manual Professional Version. Suicidal behavior. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/suicidal-behavior/suicidal-behavior" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG mental health, ASQ-3, PFA", "<span class='pass'>Read</span>", "Screening and first aid"],
["Merck suicidal behavior", "<span class='pass'>Read directly</span>", "Risk, means, lithium, follow-up"],
["Risk stratification, Bhutan data and services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "suicrisk"]], "qc")}` }
]
});
