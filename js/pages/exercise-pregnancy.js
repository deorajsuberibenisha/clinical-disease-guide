/* Physical activity and exercise in pregnancy and postpartum — NEW (batch N-278, 22 Dec 2026). Related: antenatal-care, exercise-prescription, obesity-pregnancy, dm-pregnancy, preeclampsia-preg, pelvic-girdle-pain-pregnancy, postnatal-care, abdominal-wall-pain, cervical-insufficiency, altitude-adult. Sources (search summaries): ACOG Committee Opinion No. 804: Physical activity and exercise during pregnancy and the postpartum period (Obstet Gynecol 2020; PMID 33481513): in absence of complications/contraindications physical activity is safe and desirable; encourage continuing or initiating safe activity; women previously active/vigorous can continue; observational benefits (less GDM, caesarean, operative delivery, faster postpartum recovery); avoid routine restriction, individualise. Earlier ACOG 267 (2002): ≥ 30 min moderate most days. 150 min/week (WHO 2020), contraindication list, warning signs, activities to avoid and postpartum return recalled, marked. Calculator: pregexcalc. */
registerPage({
id: "exercise-pregnancy",
title: "Physical activity and exercise in pregnancy and postpartum",
subtitle: "In the absence of obstetric or medical complications or contraindications, physical activity in pregnancy is safe and desirable. Women should be encouraged to continue or start safe activity (ACOG Committee Opinion 804, 2020). Women who were active before pregnancy, including vigorous exercise, can usually continue. Benefits (observational and trial data): less gestational diabetes, pre-eclampsia, excessive weight gain, caesarean and operative delivery, low back pain and depression; faster postpartum recovery. Recommendation (WHO 2020, recalled): at least 150 minutes of moderate-intensity aerobic activity per week (e.g. brisk walking, swimming, stationary cycling, low-impact aerobics, prenatal yoga), plus muscle-strengthening and gentle stretching; pelvic floor muscle training daily. \"Talk test\": able to hold a conversation. Activities to avoid: contact sports or high fall risk (horse riding, skiing, gymnastics, cycling on rough terrain), scuba diving (fetal decompression risk), \"hot yoga\" or overheating, and lying flat on the back for long periods after about 20 weeks (supine hypotension). Exercising above 2500 m without acclimatisation is not advised. Absolute contraindications (recalled): haemodynamically significant heart disease, restrictive lung disease, incompetent cervix or cerclage, multiple pregnancy at risk of preterm labour, persistent second- or third-trimester bleeding, placenta praevia after 26 weeks, preterm labour or ruptured membranes, pre-eclampsia or gestational hypertension, severe anaemia. Relative contraindications: anaemia, poorly controlled diabetes, thyroid disease, epilepsy or hypertension; extreme obesity or underweight; fetal growth restriction; heavy smoking; orthopaedic limitations. Stop exercise and seek care if: vaginal bleeding, regular painful contractions, fluid leakage, dizziness or fainting, chest pain, breathlessness before exertion, headache, calf pain or swelling, muscle weakness affecting balance, or reduced fetal movements. Postpartum: gradual return as soon as medically safe (walking and pelvic floor training early; usually higher-impact exercise after 6–12 weeks depending on delivery and pelvic floor). Exercise does not affect breastfeeding volume. Check for diastasis recti.",
age: "Pregnant and postpartum women", specs: ["obg","rehab"],
keywords: ["exercise in pregnancy","physical activity pregnancy 150 minutes","ACOG committee opinion 804","WHO physical activity pregnancy","contraindications exercise pregnancy","warning signs stop exercise pregnancy","scuba diving pregnancy","supine hypotension exercise","pelvic floor muscle training","postpartum return to exercise","gestational diabetes prevention exercise","talk test intensity"],
related: ["antenatal-care","obesity-pregnancy","dm-pregnancy","preeclampsia-preg","pelvic-girdle-pain-pregnancy","postnatal-care","abdominal-wall-pain","cervical-insufficiency","altitude-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Encourage healthy pregnant women to stay active — at least 150 minutes/week of moderate activity (talk test), strength work and daily pelvic floor training; avoid contact/fall-risk sports, scuba diving, overheating and prolonged lying flat after 20 weeks; screen for contraindications (bleeding, placenta praevia, preterm labour risk, pre-eclampsia, significant heart/lung disease) and teach warning signs to stop; resume gradually after birth.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Target</h4><p>150 min/week.</p></div>
<div><h4>Intensity</h4><p>Talk test.</p></div>
<div><h4>Daily</h4><p>Pelvic floor.</p></div>
<div><h4>Avoid</h4><p>Contact, diving.</p></div>
<div><h4>Stop if</h4><p>Bleeding, pain.</p></div>
<div><h4>Benefit</h4><p>Less GDM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese women continue farm work, walking long distances and carrying loads in pregnancy — encourage regular walking and pelvic floor exercises, advise against heavy lifting late in pregnancy and against exertion at high altitude passes without acclimatisation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe and beneficial for most ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Improved insulin sensitivity, cardiovascular fitness; concerns: hyperthermia, uterine blood flow, falls.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vigorous exercise limits; altitude.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>N/A — prescription and screening.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Symptoms during exercise may indicate pre-eclampsia, preterm labour, cardiac disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Screen for contraindications at ANC.</li></ul>
` },

{ id: "staging", title: "Exercise clearance tool", html: `
<p>Tick conditions: the tool gives clearance and advice.</p>
<div class="calc" data-calc="pregexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prescribe, screen, educate.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None; activity as therapy (GDM, weight).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elite athletes: individualised, monitor fetal growth.</li><li>Obesity: start gradually; strong benefit.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Runner at 20 weeks wants to continue", "Continue with modification, talk test"],["Placenta praevia at 28 weeks", "Avoid exercise beyond light activity"],["GDM diagnosed", "Daily walking after meals"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, overheating; rarely bleeding/preterm labour if contraindications ignored.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review activity at each ANC.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant woman — exercise", [F.s("Screen contraindications"), F.a, F.d("Absolute contraindication?"), F.b([["Yes", F.e("Avoid structured exercise; light daily activity")], ["No", F.e("150 min/week + pelvic floor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine activity restriction", "Lost benefits", "Encourage"],["Not screening contraindications", "Harm", "Ask at ANC"],["No warning-sign advice", "Delayed care", "Teach stop signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Weekly target?", "150 minutes moderate activity.")}
${qa("Intern/MO", "Activity to avoid?", "Scuba diving/contact sports.")}
${qa("Specialist", "Benefit shown?", "Reduced gestational diabetes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Committee Opinion 804: Physical activity in pregnancy and postpartum (2020) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33481513/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WHO guidelines on physical activity and sedentary behaviour (2020) (recalled). <a href="https://www.who.int/publications/i/item/9789240015128" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Mottola MF, et al. Canadian guideline for physical activity throughout pregnancy (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30337460/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Safety, benefits, encouragement", "<span class='warn'>Search summary</span>", "ACOG 804"],["150 min, contraindications, stop signs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pregexcalc"]], "qc")}
` }
]
});
