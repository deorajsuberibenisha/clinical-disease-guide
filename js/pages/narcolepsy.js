/* Narcolepsy (type 1 and type 2) and other central hypersomnias — adolescents and adults.
   NEW page (batch N-43, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Narcolepsy (Jul 2026: chronic excessive daytime sleepiness (EDS) ± cataplexy;
   incidence 0.2–1.6/1000 (Europe, Japan, US); equal sexes; type 2 commoner than type 1; type 1 = hypocretin deficiency with cataplexy (brief
   weakness triggered by laughter, anger, fear; consciousness kept; reflexes lost), sleep paralysis, hypnagogic hallucinations; type 2 = normal
   hypocretin, no cataplexy; HLA association; twin concordance ~25% in type 1; probable autoimmune loss of hypothalamic hypocretin neurons;
   REM intrusion into wakefulness; Kleine-Levin syndrome (adolescent boys, episodic hypersomnia + hyperphagia); 5 symptoms — EDS, cataplexy,
   hypnagogic/hypnopompic hallucinations, sleep paralysis, disturbed night sleep; all 5 in up to 15%; onset adolescence/young adult, can follow
   illness, stress, sleep deprivation; lifelong; normal life span; sleep attacks; injury risk esp. driving; clinically significant cataplexy in
   ~1/5; sleep paralysis ~25% (also healthy people); hallucinations 30–60%; diagnostic delay ~10 years; overnight polysomnography then MSLT —
   mean sleep latency ≤ 8 min and SOREMs in ≥ 2 of 5 naps (or 1 nap + nocturnal SOREM), PSG otherwise normal; type 1 if cataplexy; MWT
   monitors treatment; other EDS causes — hypothalamic/brainstem lesions, raised ICP, encephalitis, hypothyroidism, hyper/hypoglycaemia,
   anaemia, uraemia, hypercapnia, hypercalcaemia, liver failure, seizures, acute illness, trypanosomiasis; treatment — enough night sleep,
   scheduled naps < 30 min, avoid cataplexy triggers; type 1: oxybate or pitolisant for cataplexy, add modafinil if EDS; type 2: modafinil
   first, solriamfetol second, pitolisant also; modafinil — nausea, headache, reduces oral contraceptive efficacy, rare SJS, avoid in pregnancy
   (congenital anomalies); solriamfetol — no OC interaction, renal dosing, not in ESKD; pitolisant — reduces OC efficacy, QT, renal/hepatic
   dosing; oxybate at bedtime ± 2.5–4 h later, misuse potential, caution respiratory disease, HT, HF; TCAs (clomipramine, imipramine) and
   SSRIs/SNRIs (venlafaxine, fluoxetine) for cataplexy only if pitolisant/oxybate ineffective; methylphenidate/amphetamines 3rd–4th line;
   exercise stress test > 40 y before stimulants). Bhutan STG: no narcolepsy section; NEML 2025: fluoxetine 20 mg, venlafaxine 75 mg ER
   (specialist); no modafinil/methylphenidate listed (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "narcolepsy",
title: "Narcolepsy and Excessive Daytime Sleepiness",
subtitle: "A young person who falls asleep in class, at meals or at the wheel, or whose knees buckle when they laugh, may have narcolepsy — confirm with sleep studies, keep them safe on the road, and treat sleepiness and cataplexy separately",
age: "Adolescent + adult", specs: ["neuro", "psych", "medicine"],
keywords: ["narcolepsy", "narcolepsy type 1", "narcolepsy type 2", "cataplexy", "excessive daytime sleepiness", "EDS", "sleep attacks", "sleep paralysis", "hypnagogic hallucinations", "hypnopompic hallucinations", "hypocretin", "orexin", "MSLT", "multiple sleep latency test", "polysomnography", "SOREMP", "modafinil", "armodafinil", "pitolisant", "sodium oxybate", "solriamfetol", "idiopathic hypersomnia", "Kleine-Levin syndrome", "falling asleep driving", "hypersomnia"],
related: ["osa-adult", "insomnia-adult", "epilepsy-adult", "depression-adult", "thyroid-adult", "parasomnias-child", "adhd-autism-child", "headinjury-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Daily irresistible sleepiness for months, sleep attacks even while eating or talking; <b>cataplexy</b> — knees buckle, jaw drops or head nods with laughter or anger, fully conscious ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Overnight polysomnography then MSLT: mean sleep latency ≤ 8 min plus REM in ≥ 2 naps (or 1 nap + overnight). Cataplexy = type 1 ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>Sleep deprivation, sleep apnoea, depression, drugs/alcohol, hypothyroidism, anaemia, metabolic disease, brain lesions ${r(1)} ${P("osa-adult", "OSA")}.</p></div>
<div><h4>Treat</h4><p>Regular night sleep + short planned naps. EDS: modafinil first. Cataplexy: pitolisant or oxybate. Driving safety advice ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on narcolepsy ${r(2)}. Polysomnography and MSLT require referral abroad ${LB.exp("BHUTAN SLEEP STUDY ACCESS")}. NEML 2025 lists fluoxetine and venlafaxine (specialist), which are older second-line options for cataplexy; modafinil, pitolisant and oxybate are not listed ${r(3)} ${LB.loc()}. Advise patients not to drive until sleepiness is controlled ${LB.exp("BHUTAN RSTA DRIVING FITNESS RULES")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Features"], [
["Type 1", "Hypocretin (orexin) deficiency; EDS <b>with cataplexy</b>; sleep paralysis and hallucinations common " + r(1)],
["Type 2", "Normal hypocretin; EDS without cataplexy; commoner than type 1 " + r(1)],
["Kleine-Levin syndrome", "Rare; adolescent boys; recurrent episodes of hypersomnia with overeating " + r(1)]
])}
<p>Incidence is 0.2–1.6 per 1000 in Europe, Japan and the US; men and women equally. Onset is usually in adolescence or young adulthood and sometimes follows an illness, stress or sleep deprivation. It is lifelong but does not shorten life. Diagnosis is often delayed about 10 years ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Type 1 narcolepsy is probably an autoimmune loss of hypocretin-producing neurons in the lateral hypothalamus, linked to particular HLA types; twin concordance is only about 25%, so environmental triggers matter. Without hypocretin, the switch between wake and REM sleep is unstable: REM features — muscle atonia and dreaming — intrude into wakefulness, producing cataplexy, sleep paralysis and hypnagogic hallucinations ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antidepressants for cataplexy", "Used for years; limited evidence — now only if pitolisant/oxybate fail " + r(1)],
["Stimulants (methylphenidate, amphetamines)", "Third or fourth line after modafinil, solriamfetol, pitolisant " + r(1)],
["Treatment of mild cases", "May not need drugs if symptoms are mild and infrequent " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Excessive daytime sleepiness</b> in all — episodes of minutes to hours, in monotonous settings but also while driving, eating or talking; brief refreshing naps; sleep attacks ${r(1)}.</li>
<li><b>Cataplexy</b> (clinically important in about a fifth, only type 1): sudden weakness with laughter, anger or fear — dropped objects, buckling knees, sagging jaw, slurred speech; consciousness kept ${r(1)}.</li>
<li><b>Sleep paralysis</b> (~25%) and <b>hypnagogic/hypnopompic hallucinations</b> (30–60%) — both also occur in healthy people ${r(1)}.</li>
<li>Broken night sleep with vivid dreams; low mood, poor concentration and school/work failure; road crashes ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Insufficient sleep / shift work", "Short sleep on workdays, catch-up at weekends " + P("insomnia-adult", "Sleep")],
["Obstructive sleep apnoea", "Snoring, witnessed apnoeas, obesity " + P("osa-adult", "OSA")],
["Depression, sedating drugs, alcohol, cannabis", "Mood and drug history " + P("depression-adult", "Depression")],
["Seizures (atonic, absence)", "Cataplexy has preserved awareness and an emotional trigger " + r(1) + " " + P("epilepsy-adult", "Epilepsy")],
["Medical causes", "Hypothyroidism, anaemia, uraemia, hypercapnia, hypercalcaemia, liver failure, hypo/hyperglycaemia " + r(1)],
["Brain lesions", "Hypothalamic or brainstem lesion, raised ICP, encephalitis " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Sleep diary for 1–2 weeks before testing ${LB.exp("SLEEP DIARY / ACTIGRAPHY BEFORE MSLT")}.</li>
<li><b>Overnight polysomnography</b> (excludes sleep apnoea and other causes) followed next day by <b>MSLT</b> (five nap opportunities) ${r(1)}.</li>
<li>Diagnostic: mean sleep latency ≤ 8 min and sleep-onset REM in ≥ 2 naps, or 1 nap plus one in the overnight study ${r(1)}.</li>
<li>Maintenance of wakefulness test — monitors treatment, not diagnosis ${r(1)}.</li>
<li>Blood tests for medical causes (TSH, FBC, glucose, renal, liver, calcium); brain imaging if neurological signs ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Narcolepsy diagnosis and treatment helper", html: `<div class="calc" data-calc="narcoplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Behavioural (everyone)</h4>
<ul>
<li>Enough regular night sleep; short scheduled naps (&lt; 30 min, same time daily, usually afternoon) ${r(1)}.</li>
<li>Avoid cataplexy triggers where possible; school/work adjustments; driving only when sleepiness is controlled ${r(1)}.</li>
</ul>
<h4>Medicines</h4>
<ul>
<li><b>Type 1:</b> oxybate or pitolisant for cataplexy; add modafinil if EDS persists ${r(1)}.</li>
<li><b>Type 2:</b> modafinil (or armodafinil) first; solriamfetol second; pitolisant also an option ${r(1)}.</li>
<li>Modafinil: morning dose (± midday); nausea, headache; reduces oral contraceptive efficacy; rare severe rash/SJS; <b>avoid in pregnancy</b> ${r(1)}.</li>
<li>Pitolisant: on waking; reduces contraceptive efficacy; can prolong QT; adjust in renal/hepatic disease ${r(1)}.</li>
<li>Oxybate: at bedtime in bed (± second dose 2.5–4 h later); misuse potential; caution in respiratory disease, hypertension, heart failure ${r(1)}.</li>
<li>Antidepressants (clomipramine, imipramine, venlafaxine, fluoxetine) for cataplexy only if first-line fails; methylphenidate/amphetamines as third–fourth line (exercise test if &gt; 40 years) ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Modafinil / armodafinil", "EDS, first line " + r(1)],
["Pitolisant", "EDS and cataplexy " + r(1)],
["Sodium oxybate", "Cataplexy and EDS " + r(1)],
["Solriamfetol", "EDS (not cataplexy) " + r(1)],
[dr("venlafaxine") + ", " + dr("fluoxetine"), "Cataplexy — second line " + r(1)],
["Methylphenidate", "Third–fourth line for EDS " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> often mislabelled as lazy or depressed; school support ${r(1)} ${LB.exp("SCHOOL ACCOMMODATIONS")}.</li>
<li><b>Women of childbearing age:</b> modafinil and pitolisant reduce oral contraceptive efficacy — use another method; modafinil avoided in pregnancy ${r(1)}.</li>
<li><b>Drivers and machine operators:</b> highest injury risk ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'Funny turns' when laughing, thought to be seizures", "Ask about preserved awareness and triggers — cataplexy " + r(1)],
["Student sleeping in class, mood low", "Sleep history and diary; screen for depression and narcolepsy both " + r(1)],
["Patient on modafinil starts the pill", "Contraceptive failure risk — switch method " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Road and work accidents, academic and job failure, relationship problems, depression and poor quality of life. Narcolepsy is lifelong but life span is normal ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review sleepiness, cataplexy frequency, side effects, mood, driving status; maintenance of wakefulness test if needed ${r(1)}.</li><li>Blood pressure and heart rate on stimulants; QT monitoring on pitolisant ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Excessive daytime sleepiness ≥ 3 months", [F.s("Sleep hours · snoring · mood · drugs · cataplexy?"), F.a, F.s("Treat insufficient sleep, OSA, depression, medical causes"), F.a, F.s("PSG + MSLT"), F.a, F.b([["MSL ≤ 8 + ≥ 2 SOREMP + cataplexy", F.s("Type 1: pitolisant/oxybate ± modafinil")], ["Same, no cataplexy", F.s("Type 2: modafinil → solriamfetol")]]), F.a, F.e("Naps, sleep hygiene, driving advice")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling cataplexy as epilepsy or conversion", "Wrong drugs, no help", "Emotional trigger + awareness kept " + r(1)],
["Skipping overnight PSG before MSLT", "Missed apnoea, invalid test", "PSG first " + r(1)],
["Modafinil with the pill", "Unplanned pregnancy; fetal harm", "Counsel contraception " + r(1)],
["No driving advice", "Crashes", "Discuss at every visit " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "What is cataplexy?", "Sudden emotion-triggered muscle weakness with preserved consciousness.")}
${qa("Intern/MO", "MSLT criteria for narcolepsy?", "Mean sleep latency ≤ 8 min and sleep-onset REM in ≥ 2 naps (or 1 + nocturnal).")}
${qa("Registrar", "First-line for EDS in type 2 narcolepsy?", "Modafinil (or armodafinil).")}
${qa("Specialist", "Neurochemical deficit in type 1?", "Hypocretin (orexin) loss in the lateral hypothalamus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Narcolepsy. Jul 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/narcolepsy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no narcolepsy section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck narcolepsy", "<span class='pass'>Read</span>", "Jul 2026"], ["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; fluoxetine, venlafaxine listed"], ["Sleep diary, driving rules, school", "<span class='unv'>Unverified</span>", "Marked"]], "qc")}` }
]
});
})();
