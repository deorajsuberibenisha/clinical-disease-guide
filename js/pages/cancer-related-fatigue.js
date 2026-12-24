/* Cancer-related fatigue. NEW page (batch N-137, 22 Dec 2026, scheduled run).
   Sources read directly: ASCO–SIO 2024 guideline update abstract (Bower — 113 RCTs; during treatment: exercise, CBT, mindfulness, tai chi/qigong;
   psychoeducation and American ginseng may be recommended; after treatment: exercise, CBT, mindfulness; yoga, acupressure, moxibustion may be;
   end of life: CBT and corticosteroids; do NOT recommend L-carnitine, antidepressants, wakefulness agents, or routine psychostimulants; other
   supplements ineffective); ASCO 2014 guideline adaptation abstract (Bower — screen all after treatment; comprehensive assessment and treat
   contributing factors for moderate–severe fatigue; physical, psychosocial, mind-body interventions; limited evidence for psychostimulants);
   ESMO 2020 CRF guideline record (Fabi). Bhutan: STG 2024 lists fatigue only as a symptom in other chapters; NEML 2025 dexamethasone 4 mg
   tablet and injection; methylphenidate and modafinil not listed. Marked LB.exp: 0–10 severity bands (NCCN-style), dexamethasone dose and
   duration, exercise prescription details, Bhutan services. */
registerPage({
id: "cancer-related-fatigue",
title: "Cancer-Related Fatigue",
subtitle: "Fatigue is the commonest and most disabling symptom of cancer and its treatment, and it is not relieved by rest. Screen at every visit, treat what adds to it (anaemia, pain, low mood, poor sleep, thyroid, drugs), and prescribe exercise and CBT-type help — not stimulants or supplements",
age: "Adults", specs: ["onc", "pall"],
keywords: ["cancer related fatigue", "cancer fatigue", "tiredness cancer", "chemotherapy fatigue", "radiotherapy fatigue", "fatigue survivors", "exercise cancer", "CBT fatigue", "mindfulness cancer", "dexamethasone fatigue", "methylphenidate fatigue", "energy conservation", "ginseng cancer fatigue"],
related: ["cancer-survivorship","chemo-symptoms","palliative-care","last-days-of-life","anaemia-adult","depression-adult","insomnia-adult","thyroid-adult","sarcopenia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cancer-related fatigue is a persistent, distressing sense of physical, emotional or mental tiredness, out of proportion to activity and not relieved by rest ${LB.exp("definition wording")}. It is prevalent in survivors and disrupts function and quality of life (ASCO).${r(2)} Based on 113 trials, <b>exercise, CBT and mindfulness programmes</b> help both during and after treatment (ASCO–SIO 2024).${r(1)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Ask "How tired, 0–10?" at every visit.${r(2)}</p></div>
<div><h4>Moderate–severe</h4><p>Full assessment; treat contributing causes.${r(2)}</p></div>
<div><h4>Prescribe</h4><p>Exercise — walking and resistance.${r(1)}</p></div>
<div><h4>Mind</h4><p>CBT, mindfulness, tai chi/qigong.${r(1)}</p></div>
<div><h4>End of life</h4><p>CBT; short corticosteroid trial.${r(1)}</p></div>
<div><h4>Do not use</h4><p>Antidepressants, modafinil, L-carnitine for fatigue; routine stimulants.${r(1)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no fatigue chapter. NEML 2025 lists ${dr("dexamethasone")} 4 mg tablets and injection; methylphenidate and modafinil are not listed — and are not recommended for this anyway ${r(4)}. Most patients receive chemotherapy at JDWNRH and then travel long distances home; plan short daily walks, rest times and family help with farm and household work ${LB.loc()}. Many people use traditional medicine (Sowa Rigpa) — ask about it, as supplements do not help fatigue and may interact ${r(1)} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "When it happens", html: `
${tbl(["Phase", "Pattern", "Evidence-based help (ASCO–SIO 2024)"], [
["During chemotherapy/radiotherapy", "Peaks after each cycle; builds through radiotherapy " + LB.exp(), "Exercise, CBT, mindfulness, tai chi/qigong; psychoeducation; American ginseng may be"],
["After treatment (survivors)", "Can persist months to years", "Exercise, CBT, mindfulness; yoga, acupressure, moxibustion may be"],
["Advanced disease / end of life", "Often severe, multifactorial", "CBT and corticosteroids"]])}
` },

{ id: "patho", title: "Why it happens", html: `
${F.chart("Contributors", [F.s("Cancer: inflammatory cytokines, cachexia, muscle loss " + LB.exp()), F.a, F.s("Treatment: chemotherapy, radiotherapy, surgery, hormone therapy, immunotherapy (thyroiditis)"), F.a, F.s("Treatable factors: anaemia, pain, depression/anxiety, poor sleep, hypothyroidism, infection, poor nutrition, sedating drugs, inactivity"), F.a, F.e("Deconditioning → more fatigue → less activity (vicious circle)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "ASCO–SIO 2024", "Older practice / other views", "This guide"], [
["Psychostimulants (methylphenidate)", "Do not routinely recommend", "Sometimes used in advanced cancer " + LB.exp(), "Avoid; not on NEML"],
["Antidepressants for fatigue", "Do not recommend", "Used if depressed", "Only when depression is present — for the depression"],
["Ginseng", "American ginseng may be recommended during treatment", "Other supplements no benefit", "Not available reliably; do not push supplements"],
["Corticosteroids", "End of life only", "—", "Short trial in last weeks to months"],
["Rest", "—", "Traditional advice to rest", "Activity, not rest, is the treatment"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Tiredness not relieved by sleep; heavy limbs; needing to lie down during the day.</li>
<li>Poor concentration and memory ("chemo brain"), low motivation.</li>
<li>Reduced work, farming, household and social activity.</li>
<li>Often with pain, poor sleep, low mood, breathlessness, anorexia.</li>
</ul>
<h3>The typical patient</h3>
<p>Ama Sangay, 46, finished chemotherapy and radiotherapy for breast cancer 4 months ago. She sleeps 10 hours but cannot work in her kitchen garden; fatigue score 7/10. Hb 108 g/L, TSH normal, PHQ-2 positive, she wakes at 3 a.m. worrying about recurrence, and she takes chlorphenamine at night for itch. <b>Severe post-treatment cancer-related fatigue with low mood and poor sleep</b>. Plan: stop the sedating antihistamine, a graded walking programme (10 min daily, building to 30 min, 5 days a week), sleep hygiene, CBT-based counselling through the hospital, depression follow-up, and review in 4 weeks.</p>
` },

{ id: "ddx", title: "Treatable causes to check", html: `
${tbl(["Cause", "Check", "Action"], [
["Anaemia", "FBC", "Treat cause; transfuse if symptomatic and low (see anaemia-adult)"],
["Hypothyroidism (neck radiotherapy, immunotherapy)", "TSH", "Thyroxine"],
["Depression / anxiety", "PHQ-2/9, GAD-2", "Treat (see depression-adult)"],
["Insomnia, sleep apnoea", "Sleep history", "CBT-I (see insomnia-adult)"],
["Pain", "Pain score", "Analgesia"],
["Drugs", "Opioids, antiemetics, antihistamines, benzodiazepines", "Reduce or change"],
["Metabolic", "Glucose, calcium, sodium, renal, liver", "Correct; hypercalcaemia (see oncology-emergencies)"],
["Infection, recurrence", "Fever, weight loss, new symptoms", "Investigate"],
["Malnutrition, muscle loss", "Weight, intake", "Nutrition + exercise (see sarcopenia)"]])}
` },

{ id: "invest", title: "Assessment", html: `
${tbl(["Step", "How"], [
["Screen", "0–10 scale at first visit and regularly: 0–3 mild, 4–6 moderate, 7–10 severe " + LB.exp("bands")],
["History", "Onset, pattern, impact on function, sleep, mood, pain, intake, medicines, activity"],
["Examination", "Pallor, thyroid, weight, signs of recurrence"],
["Blood tests", "FBC, TSH, glucose, calcium, electrolytes, renal and liver function " + LB.exp()],
["Treatment phase", "During, after, or end of life — changes the advice (ASCO–SIO)"]])}
` },

{ id: "staging", title: "Cancer-related fatigue tool", html: `
<p>Enter the fatigue score, phase and haemoglobin, and tick contributing factors: the tool lists causes to treat and evidence-based measures for the phase.</p>
<div class="calc" data-calc="crfplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Educate everyone</h3>
<p>Explain fatigue is expected, real and treatable; activity helps more than rest; offer information and strategies (ASCO 2014).${r(2)}</p>
<h3>2. Treat contributing factors</h3>
<p>For moderate–severe fatigue, do a comprehensive assessment and address medical and treatable contributors (ASCO).${r(2)}</p>
<h3>3. Prescribe</h3>
${tbl(["Intervention", "During treatment", "After treatment", "End of life"], [
["Exercise (aerobic + resistance)", "Recommended", "Recommended", "As tolerated " + LB.exp()],
["CBT", "Recommended", "Recommended (moderate–severe)", "May be offered"],
["Mindfulness programmes", "Recommended", "Recommended (moderate–severe)", "—"],
["Tai chi / qigong", "Recommended", "—", "—"],
["Yoga, acupressure, moxibustion", "—", "May be recommended", "—"],
["Psychoeducation", "May be recommended", "—", "—"],
["Corticosteroids", "—", "—", "May be offered"]])}
<p>All from ASCO–SIO 2024.${r(1)} Practical exercise ${LB.exp()}: start with 10 minutes of walking daily and build towards 150 minutes a week plus resistance exercises twice a week; avoid exercise during fever, with platelets very low or severe anaemia.</p>
<h3>4. Energy conservation</h3>
<p>Plan the day, do important tasks at peak-energy times, delegate, short rests ${LB.exp()}.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Source"], [
[dr("dexamethasone"), "End of life: short trial, e.g. 4 mg daily (morning) for 1–2 weeks, stop if no benefit " + LB.exp("dose"), "ASCO–SIO 2024 (corticosteroids)"],
["Methylphenidate", "Do not routinely recommend (not on NEML)", "ASCO–SIO 2024"],
["Modafinil", "Do not recommend (wakefulness agent)", "ASCO–SIO 2024"],
["Antidepressants", "Do not recommend for fatigue; treat depression if present", "ASCO–SIO 2024"],
["L-carnitine, other supplements", "Do not recommend / no benefit", "ASCO–SIO 2024"],
["Iron, transfusion, thyroxine", "Only for a proven cause", "Expert"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Overlaps with sarcopenia and frailty — exercise and protein " + LB.exp()],
["Bone metastases", "Exercise programme adapted by physiotherapy " + LB.exp()],
["Children/adolescents", "Not covered by adult guidelines — paediatric oncology"],
["Working adults", "Phased return to work; workplace adjustments " + LB.exp()],
["Palliative", "Goals change: comfort, prioritise meaningful activities (see palliative-care)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Family insists she must rest in bed", "Explain activity reduces fatigue; involve family in walks"],
["Asks for 'energy injection' or vitamins", "Supplements do not help (ASCO–SIO); explain what does"],
["Fatigue 2 years after treatment", "Check thyroid, mood, sleep, recurrence; CBT and exercise still help"],
["Last weeks of life, wants to attend a family puja", "Short dexamethasone trial; plan rest around the event"],
["Severe anaemia on chemotherapy", "Transfuse per oncology thresholds; then exercise " + LB.exp()]])}
` },

{ id: "complications", title: "Impact", html: `${tbl(["Impact", "Note"], [
["Loss of function, work and income", "ASCO 2014"],
["Reduced quality of life", "ASCO 2014"],
["Depression and isolation", LB.exp()],
["Deconditioning and muscle loss", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Re-screen at every visit and after treatment ends (ASCO).${r(2)} Review exercise and sleep plans at 4–6 weeks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cancer patient: tired", [F.s("Score 0–10"), F.a, F.d("Moderate–severe (≥ 4)?"), F.a, F.b([["No", F.e("Education, activity, rescreen")], ["Yes", F.s("Assess and treat causes: anaemia, thyroid, mood, sleep, pain, drugs")]]), F.a, F.e("Exercise + CBT/mindfulness (tai chi in treatment); end of life: CBT ± corticosteroid")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Advising rest", "Deconditioning worsens fatigue", "Prescribe exercise"],
["Not asking", "Unreported symptom", "Score every visit"],
["Stimulant or antidepressant for fatigue", "No benefit, side effects", "ASCO–SIO advises against"],
["Missing hypothyroidism after neck RT", "Treatable", "TSH"],
["Long-term steroids", "Myopathy, infection, diabetes", "Short trial at end of life only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which interventions help fatigue both during and after cancer treatment?", "Exercise, CBT and mindfulness-based programmes (ASCO–SIO 2024).")}
${qa("Intern/MO", "List five treatable contributors to check.", "Anaemia, hypothyroidism, depression, insomnia, pain, sedating drugs, electrolyte/metabolic problems.")}
${qa("Intern/MO", "Should modafinil be used?", "No — ASCO–SIO 2024 advises against wakefulness agents and antidepressants for fatigue.")}
${qa("Specialist", "What can be offered at the end of life?", "CBT and corticosteroids.")}
${qa("Specialist", "Which supplement may be recommended during treatment?", "American ginseng; other supplements did not help.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bower JE, Lacchetti C, Alici Y, et al. Management of fatigue in adult survivors of cancer: ASCO–Society for Integrative Oncology guideline update. J Clin Oncol 2024;42:2456–2487. doi:<a href="https://doi.org/10.1200/JCO.24.00541" target="_blank" rel="noopener">10.1200/JCO.24.00541</a></li>
<li id="ref-2">Bower JE, Bak K, Berger A, et al. Screening, assessment, and management of fatigue in adult survivors of cancer: an ASCO clinical practice guideline adaptation. J Clin Oncol 2014;32:1840–1850. doi:<a href="https://doi.org/10.1200/JCO.2013.53.4495" target="_blank" rel="noopener">10.1200/JCO.2013.53.4495</a></li>
<li id="ref-3">Fabi A, Bhargava R, Fatigoni S, et al. Cancer-related fatigue: ESMO Clinical Practice Guidelines for diagnosis and treatment. Ann Oncol 2020;31:713–723. doi:<a href="https://doi.org/10.1016/j.annonc.2020.02.016" target="_blank" rel="noopener">10.1016/j.annonc.2020.02.016</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["ASCO–SIO 2024", "<span class='pass'>Abstract read</span>", "All recommendations"],
["ASCO 2014", "<span class='pass'>Abstract read</span>", "Screening, assessment"],
["ESMO 2020", "<span class='warn'>Record only</span>", "Not read"],
["Dexamethasone dose, severity bands, exercise dose", "<span class='warn'>Not read</span>", "Marked expert"],
["Bhutan NEML", "<span class='pass'>Read directly</span>", "Dexamethasone listed; no stimulants"],
["Calculator", "<span class='pass'>Tested</span>", "crfplan"]], "qc")}` }
]
});
