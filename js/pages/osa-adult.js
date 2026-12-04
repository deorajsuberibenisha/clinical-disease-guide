/* Obstructive sleep apnoea/hypopnoea syndrome (OSAHS) and obesity hypoventilation — adults. NEW page (batch N-16, 4 Dec 2026, session f75a768b).
   Source read directly 4 Dec 2026: NICE NG202 (2021) OSAHS and OHS in over 16s — chapter 1 (assess if ≥2 of snoring, witnessed apnoeas, unrefreshing sleep,
   waking headaches, unexplained sleepiness/fatigue, nocturia, choking, fragmented sleep/insomnia, cognitive impairment; higher prevalence with obesity,
   pregnancy, resistant hypertension, T2DM, AF, stroke/TIA, HF, moderate–severe asthma, PCOS, Down syndrome, NAION, hypothyroidism, acromegaly; Epworth +
   consider STOP-Bang; Epworth alone must not decide referral; rapid assessment for vocational drivers, safety-critical jobs, unstable CVD, pregnancy,
   pre-op major surgery, NAION; home respiratory polygraphy first, oximetry if limited; lifestyle advice for all; mild asymptomatic — usually no treatment;
   mild symptomatic — CPAP; moderate/severe — fixed CPAP + lifestyle; MAS if CPAP declined/not tolerated (≥18, good dental health); positional modifier
   mild/moderate positional; tonsillectomy if large tonsils and BMI <35; rhinitis — nasal steroid/antihistamine; CPAP review within 1 month, annual once
   optimised), chapter 2 OHS (BMI ≥30 with OSAHS features or nocturnal hypoventilation — waking headache, oedema, SpO2 <94% on air, polycythaemia;
   priority if PaCO2 >7.0 kPa awake, SpO2 <94%, acute ventilatory failure), terms (AHI mild 5–<15, moderate 15–<30, severe ≥30; apnoea/hypopnoea ≥10 s).
   STOP-Bang item list and cut-offs are standard (not read) — marked. Covers remaining-list item 'Obstructive sleep apnoea (adult)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "osa-adult",
title: "Obstructive Sleep Apnoea — Adults",
subtitle: "Snoring, witnessed pauses, unrefreshing sleep and daytime sleepiness: screen with Epworth ± STOP-Bang, confirm with a sleep study, grade by AHI, then weight loss and CPAP; act fast for drivers, pregnancy and obesity hypoventilation",
age: "Adult", specs: ["resp", "medicine", "ent"],
keywords: ["obstructive sleep apnoea", "OSA", "OSAHS", "sleep apnea", "snoring", "CPAP", "apnoea hypopnoea index", "AHI", "Epworth sleepiness scale", "STOP-Bang", "obesity hypoventilation syndrome", "OHS", "Pickwickian", "mandibular advancement splint", "daytime sleepiness", "drivers sleepiness"],
related: ["obesity-adult", "htn-adult", "af-adult", "hf-adult", "copd-adult", "pulmonary-hypertension", "insomnia-adult", "dm-adult", "allergic-rhinitis", "stroke-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">OSAHS is repeated upper-airway collapse during sleep (apnoeas/hypopnoeas ≥10 s) causing fragmented sleep and daytime symptoms. Severity is by AHI: mild 5–&lt;15, moderate 15–&lt;30, severe ≥30 per hour ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>≥2 of: snoring, witnessed apnoeas, unrefreshing sleep, waking headache, sleepiness/fatigue, nocturia, choking, fragmented sleep, poor memory ${r(1)}.</p></div>
<div><h4>Assess</h4><p>Epworth Sleepiness Scale ± STOP-Bang; never Epworth alone to decide referral ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Home respiratory polygraphy; overnight oximetry if that is not available ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Lifestyle for all; CPAP for moderate–severe and symptomatic mild; splint if CPAP not tolerated ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sleep studies and CPAP are limited and usually need referral or self-purchase ${LB.loc()}. Overnight pulse oximetry can support the diagnosis where polygraphy is unavailable ${r(1)}. At altitude, baseline night-time saturation is lower, so interpret oximetry with care ${LB.exp("ALTITUDE CAUTION — CLINICAL JUDGEMENT")}. Warn sleepy drivers, including taxi and truck drivers.</p>`)}
` },

{ id: "overview", title: "Who gets it", html: `
<p>OSAHS is more common with any of these ${r(1)}:</p>
<ul>
<li>obesity, including obesity in pregnancy</li>
<li>treatment-resistant hypertension</li>
<li>type 2 diabetes</li>
<li>arrhythmia, especially AF</li>
<li>stroke or TIA</li>
<li>heart failure</li>
<li>moderate or severe asthma</li>
<li>PCOS</li>
<li>Down syndrome</li>
<li>non-arteritic ischaemic optic neuropathy</li>
<li>hypothyroidism</li>
<li>acromegaly</li>
</ul>
${tbl(["Related syndrome", "Definition/clue"], [
["Obesity hypoventilation (OHS)", "BMI ≥30 with OSAHS features or nocturnal hypoventilation (waking headache, oedema, SpO2 &lt;94% on air, polycythaemia) " + r(1)],
["COPD–OSAHS overlap", "Both conditions; higher risk of hypoxia/hypercapnia " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("OSAHS", [F.s("Narrow/collapsible pharynx (fat, tonsils, jaw)"), F.a, F.s("Airway collapse in sleep → apnoea/hypopnoea, desaturation"), F.a, F.s("Arousals, sympathetic surges"), F.a, F.e("Sleepiness, hypertension, arrhythmia, accidents")])} <p>${LB.exp("MECHANISM STANDARD")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "NICE NG202", "Practical point"], [
["Sleepiness scale", "Epworth + consider STOP-Bang; Epworth alone must not decide referral", "Many with OSAHS are not sleepy " + r(1)],
["First test", "Home respiratory polygraphy; oximetry if limited", "Oximetry less accurate with HF/lung disease " + r(1)],
["Mild OSAHS", "No treatment if asymptomatic; CPAP if symptoms affect daily life", "Lifestyle for all " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Night-time: loud snoring, witnessed apnoeas, choking, nocturia, fragmented sleep ${r(1)}.</li>
<li>Day-time: unrefreshing sleep, sleepiness, fatigue, morning headache, poor memory/concentration ${r(1)}.</li>
<li>Examination: BMI, neck size, tonsils, jaw, nasal obstruction, BP ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 48-year-old taxi driver (BMI 34) has loud snoring, his wife sees breathing pauses, and he dozes at traffic lights; BP 158/98 on two drugs. NICE features ≥2 + vocational driver → <b>prioritise rapid sleep assessment</b>, advise no driving while sleepy, weight and alcohol advice ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Insufficient sleep / insomnia", "Short sleep, no snoring " + P("insomnia-adult", "Insomnia")],
["Hypothyroidism", "TSH " + P("thyroid-adult", "Thyroid")],
["Depression", "Low mood, anhedonia " + P("depression-adult", "Depression")],
["Sedating drugs / alcohol", "History " + LB.exp("STANDARD")],
["Central sleep apnoea (HF, opioids, altitude)", "Sleep study pattern " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Epworth Sleepiness Scale; consider STOP-Bang ${r(1)}.</li>
<li>Home respiratory polygraphy (first line); home oximetry if access is limited; polysomnography if tests are negative but symptoms persist ${r(1)}.</li>
<li>Referral letter: scores, effect of sleepiness, comorbidities, job/driving risk, SpO2 and blood gases if available ${r(1)}.</li>
<li>Suspected OHS: blood gas (PaCO2), SpO2 on air, haemoglobin ${r(1)}.</li>
<li>Check BP, glucose/HbA1c, TSH where relevant ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "OSA screen, severity and plan", html: `<div class="calc" data-calc="osapath"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All severities ${r(1)}</h3>
<ul><li>Weight loss, stop smoking, reduce alcohol, sleep hygiene; treat rhinitis (nasal steroid or antihistamine) ${P("allergic-rhinitis", "Allergic rhinitis")}.</li></ul>
<h3>By severity ${r(1)}</h3>
${tbl(["Severity (AHI)", "Plan"], [
["Mild 5–&lt;15, no/minor symptoms", "Lifestyle; treatment usually not needed"],
["Mild with symptoms affecting daily life", "Fixed-level CPAP (with lifestyle) if a priority factor applies or lifestyle fails"],
["Moderate 15–&lt;30 / severe ≥30", "Fixed-level CPAP + lifestyle"],
["CPAP declined or not tolerated", "Customised/semi-customised mandibular advancement splint (age ≥18, healthy teeth)"],
["Positional mild/moderate", "Positional modifier if others unsuitable"],
["Large tonsils, BMI &lt;35", "Consider tonsillectomy"]
])}
<h3>Obesity hypoventilation ${r(1)}</h3>
<ul><li>Urgent sleep-service referral if PaCO2 &gt;7.0 kPa awake, SpO2 &lt;94% on air or acute ventilatory failure; specialist non-invasive ventilation/CPAP.</li></ul>
<h3>Avoid</h3>
<ul><li>Sedatives, opioids and alcohol at night worsen apnoea ${LB.exp("STANDARD")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug treats OSAHS. Treat rhinitis with a topical nasal corticosteroid or antihistamine ${r(1)}. Review sedatives and opioids ${LB.exp("STANDARD")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy:</b> priority for rapid assessment ${r(1)}.</li><li><b>Before major surgery:</b> priority — inform anaesthetist ${r(1)}.</li><li><b>Children:</b> snoring with apnoeas is usually from tonsils/adenoids — paediatric ENT ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Bus driver falling asleep at the wheel", "Stop driving until treated; rapid referral " + r(1)],
["Obese patient, SpO2 90% on air, oedema, morning headache", "Suspect OHS: blood gas, urgent referral " + r(1)],
["CPAP abandoned due to dry nose", "Heated humidification, mask change, treat rhinitis " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Road and work accidents, hypertension, AF, stroke, heart failure, pulmonary hypertension, poor diabetes control ${r(1)} ${LB.exp("STANDARD")} ${P("pulmonary-hypertension", "PH")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>CPAP: first review within 1 month, then until symptoms and AHI/ODI are controlled; annual once optimised ${r(1)}.</li><li>Splint: review at 3 months; positional device within 3 months; surgery: polygraphy within 3 months ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Snoring / sleepiness", [F.s("≥2 NICE features? Epworth ± STOP-Bang"), F.a, F.d("Priority factor (driver, safety job, unstable CVD, pregnancy, pre-op)?"), F.a, F.s("Sleep study (polygraphy / oximetry)"), F.a, F.b([["AHI ≥15 or symptomatic mild", F.s("CPAP + lifestyle")], ["Mild, few symptoms", F.s("Lifestyle")]]), F.a, F.e("Review within 1 month")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Using Epworth alone", "Misses non-sleepy OSAHS", "Use NICE features + STOP-Bang " + r(1)],
["Missing OHS", "Hypercapnic failure", "SpO2 on air, blood gas in obese " + r(1)],
["Sedatives for 'insomnia' in a snorer", "Worse apnoea", "Ask about snoring/apnoeas " + LB.exp("STANDARD")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "AHI cut-offs for moderate OSAHS?", "15 to less than 30 events per hour.")}
${qa("Intern/MO", "First-line test?", "Home respiratory polygraphy (oximetry if not available).")}
${qa("Registrar", "Treatment for moderate–severe OSAHS?", "Fixed-level CPAP plus lifestyle advice.")}
${qa("Specialist", "When to consider tonsillectomy?", "Large obstructive tonsils and BMI <35.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Obstructive sleep apnoea/hypopnoea syndrome and obesity hypoventilation syndrome in over 16s (NG202). August 2021. <a href="https://www.nice.org.uk/guidance/ng202" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG202 ch 1, 2, terms", "<span class='pass'>Read</span>", "Recommendations and AHI bands"], ["STOP-Bang items/cut-offs, mechanism", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
