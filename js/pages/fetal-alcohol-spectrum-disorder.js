/* Fetal alcohol spectrum disorder (FASD) / fetal alcohol syndrome — NEW (batch N-104, 14 Dec 2026).
   Related: alcohol-adult, antenatal-care, devdelay-child, adhd-autism-child, learning-disorders, ftt-child, chd-child, child-abuse.
   Sources read: Bhutan STG 2024 — no FASD section (searched); alcohol chapters cover adult alcohol use. Merck Manual Professional, Fetal
   alcohol syndrome (leading preventable cause of congenital anomalies and intellectual disability; diagnostic criteria: ≥ 2 of short
   palpebral fissures ≤ 10th centile, thin upper lip, smooth philtrum; growth ≤ 10th centile; brain involvement — small head, structural
   anomaly or neurobehavioural deficit; history, examination, brain imaging, developmental assessment; good nutrition; no amount of
   alcohol is safe in pregnancy). Marked: spectrum terms (partial FAS, ARND), associated anomalies, management details, Bhutan
   context (expert/local). No image used. */
registerPage({
id: "fetal-alcohol-spectrum-disorder",
title: "Fetal alcohol spectrum disorder (FASD)",
subtitle: "Alcohol drunk in pregnancy damages the developing brain and face. Children may have small size, a typical face, small head, learning and behaviour problems that last for life — or brain effects alone without the face. It is the leading preventable cause of congenital anomalies and intellectual disability (Merck), and entirely preventable by not drinking in pregnancy.",
age: "Children (diagnosis); lifelong", specs: ["paeds", "neo", "obg", "ph"],
keywords: ["fetal alcohol syndrome", "FAS", "fetal alcohol spectrum disorder", "FASD", "partial FAS", "alcohol in pregnancy", "smooth philtrum", "thin upper lip", "short palpebral fissures", "alcohol-related neurodevelopmental disorder", "ARND", "prenatal alcohol exposure", "ara"],
related: ["alcohol-adult", "antenatal-care", "devdelay-child", "adhd-autism-child", "learning-disorders", "ftt-child", "chd-child", "child-abuse"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fetal alcohol syndrome = <b>≥ 2 facial features</b> (short palpebral fissures, thin upper lip, smooth philtrum) + <b>growth deficiency</b> + <b>brain involvement</b> (small head, brain anomaly or neurobehavioural deficit) (Merck).${r(1)} Many affected children lack the face and are labelled 'naughty' or 'slow'. <b>No amount of alcohol is safe in pregnancy</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Face</h4><p>2 of 3 features.</p></div>
<div><h4>Growth</h4><p>≤ 10th centile.</p></div>
<div><h4>Brain</h4><p>Small head, learning, behaviour.</p></div>
<div><h4>Spectrum</h4><p>Most without the face.</p></div>
<div><h4>Treat</h4><p>Early intervention, school support.</p></div>
<div><h4>Prevent</h4><p>No alcohol in pregnancy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers FASD ${r(2)}. Home-brewed ara and bangchang are widely drunk, including by some women during pregnancy and breastfeeding; antenatal visits are the chance to ask and advise ${LB.loc()}. Developmental assessment and early intervention are available at JDWNRH (paediatrics and the Developmental Disability Clinic) and through special-needs schools ${LB.loc()}. Ask about alcohol in pregnancy for every child with developmental delay, small head or behaviour problems.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The spectrum", html: `
${tbl(["Category", "Features", "Source"], [
["Fetal alcohol syndrome (FAS)", "Face + growth + brain", "Merck"],
["Partial FAS", "Face + brain, growth may be normal", LB.exp()],
["Alcohol-related neurodevelopmental disorder (ARND)", "Brain/behaviour problems with confirmed exposure, no face", LB.exp()],
["Alcohol-related birth defects", "Heart, kidney, skeletal, eye, ear anomalies", LB.exp()]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Prenatal alcohol (expert)", [F.e("Alcohol crosses the placenta freely"), F.a, F.b([["Early (weeks 3–8)", F.e("Facial and organ malformations")], ["Throughout", F.e("Brain growth and neuron loss")]]), F.a, F.e("Lifelong learning, memory, attention, behaviour problems")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Other criteria", "This guide"], [
["Exposure confirmation for FAS", "Not required if full pattern", "Required for ARND", "Ask carefully; record source " + LB.exp()],
["Light drinking in pregnancy", "No safe amount", "Some older advice allowed small amounts", "No alcohol"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Face: short palpebral fissures, smooth philtrum, thin upper lip; also flat midface, epicanthal folds, low nasal bridge, small jaw (Merck) ${r(1)}.</li>
<li>Growth: low birth weight, poor growth.</li>
<li>Brain: microcephaly, seizures, developmental delay, intellectual disability, ADHD-like hyperactivity, poor judgement, memory and social skills.</li>
<li>Other: heart defects (septal), kidney, eye (strabismus), hearing problems ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Down syndrome", "Upslanting fissures, hypotonia, karyotype"],
["Other genetic syndromes (Williams, Noonan, 22q11)", "Specific features; genetic tests " + LB.exp()],
["Maternal phenylketonuria", "Similar face; maternal PKU (see phenylketonuria)"],
["ADHD/autism alone", "No exposure, no dysmorphism"],
["Neglect/malnutrition", "Growth recovers with feeding"]])}
` },

{ id: "invest", title: "Assessment", html: `
${tbl(["Test", "Use"], [
["Growth and head circumference on charts", "Growth criteria (Merck)"],
["Palpebral fissure length, lip-philtrum guide", "Facial criteria " + LB.exp()],
["Developmental, cognitive and behaviour assessment", "Brain criteria (Merck)"],
["Brain imaging", "Structural anomalies (Merck)"],
["Echocardiogram, renal ultrasound, hearing, vision", "Associated defects " + LB.exp()],
["Genetic tests", "If features suggest another syndrome"]])}
` },

{ id: "staging", title: "FASD screen tool", html: `
<p>Tick facial, growth and brain findings and alcohol exposure: the tool says whether the FAS pattern is met and what to do next (Merck criteria).</p>
<div class="calc" data-calc="fasdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>No cure; early diagnosis allows early intervention: physiotherapy, speech and occupational therapy, special education ${LB.exp()}.</li>
<li>Good nutrition for growth (Merck) ${r(1)}.</li>
<li>Treat ADHD symptoms, sleep problems, seizures as usual (see adhd-autism-child).</li>
<li>Structured routines, simple instructions, supervision; parent training.</li>
<li>Support the mother: treat alcohol use (see alcohol-adult), contraception, avoid blame.</li>
<li>Protect: check for neglect; social support.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Methylphenidate", "ADHD symptoms", "Not on NEML " + LB.loc()],
[dr("risperidone"), "Severe aggression", "Specialist " + LB.exp()],
[dr("valproate") + " / " + dr("carbamazepine"), "Seizures", "As per epilepsy pages"],
[dr("folic_acid"), "Mother: future pregnancies", "With alcohol abstinence"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns of heavy drinkers", "Withdrawal signs, poor feeding; follow growth " + LB.exp()],
["Adolescents", "School failure, risk-taking, legal problems"],
["Adults with FASD", "Need supported employment and living"],
["Siblings", "Screen — mother may have drunk in all pregnancies"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["7-year-old hyperactive, small, smooth philtrum", "Measure; ask about alcohol; refer for assessment"],
["Mother denies drinking", "Non-judgemental repeat; diagnosis possible from the full pattern"],
["Pregnant woman drinks ara daily", "Advise stopping; alcohol services; folic acid; follow-up"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Intellectual disability", "Merck"],
["Behaviour, school and social problems", "Merck"],
["Mental illness, substance use in adulthood", LB.exp()],
["Heart defects", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Growth and development every 3–6 months in early childhood; school support plans ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with delay, small size or behaviour problems", [F.s("Ask about alcohol in pregnancy"), F.a, F.d("≥ 2 facial features + growth + brain?"), F.a, F.b([["Yes", F.e("FAS — refer; early intervention")], ["Partial", F.e("Partial FAS/ARND — developmental assessment")], ["No", F.e("Other causes of delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about alcohol", "Missed diagnosis", "Ask every mother of a delayed child"],
["Blaming the mother", "She stops coming", "Supportive, practical approach"],
["Missing siblings", "Untreated children", "Screen siblings"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three cardinal facial features of FAS?", "Short palpebral fissures, thin upper lip, smooth philtrum (Merck).")}
${qa("Intern/MO", "Is a small amount of alcohol safe in pregnancy?", "No — no amount is safe at any time (Merck).")}
${qa("Specialist", "Can FAS be diagnosed without confirmed exposure?", "Yes, when the full pattern of face, growth and brain findings is present (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Fetal alcohol syndrome. <a href="https://www.merckmanuals.com/professional/pediatrics/metabolic-electrolyte-and-toxic-disorders-in-neonates/fetal-alcohol-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no FASD section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section"],
["Merck fetal alcohol syndrome", "<span class='pass'>Read directly</span>", "Criteria, prevention"],
["Spectrum categories, associated defects, management, Bhutan services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fasdcheck"]], "qc")}` }
]
});
