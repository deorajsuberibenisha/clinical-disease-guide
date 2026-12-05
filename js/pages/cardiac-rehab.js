/* Cardiac (cardiovascular) rehabilitation — after MI, CABG, with CAD or heart failure — adults. NEW page (batch N-23, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Cardiovascular rehabilitation' (last updated Dec 2025: for CAD, heart failure, recent MI or
   CABG, especially those independent before; aim to maintain/regain independence; start with light activity, individual progression, ECG monitoring
   often; high-risk patients only in equipped supervised facility; hospital gym walking/treadmill/bike → stairs; stop immediately for dyspnoea,
   light-headedness or chest pain and reassess; METs — 1 MET ≈ 3.5 mL O2/kg/min; daily living rarely >6 METs; light–moderate housework 2–4, heavy 5–6;
   inpatients HR <60% of age-predicted maximum (e.g. ~160 at 60 y), at home <70%; 2-MET test early after uncomplicated MI; 4–5-MET test before
   discharge; tolerating 5 METs for 6 min → light housework with rests; unnecessary restriction harmful; home activity programme; resume sex — couples
   ~5–6 METs; MET table: low 2–4 (walking 3–5 km/h, cycling 10 km/h), moderate 5–6 (walking 6 km/h, heavy housework), high 7–8 (jogging 8 km/h, hiking)).
   Merck 'Overview of rehabilitation' (May 2026: referral states precautions such as heart-rate limits). Merck 'Pulmonary rehabilitation' (Jul 2026: some
   programmes combine cardiac and pulmonary rehabilitation). Merck example: maximum about 160/min at age 60 — consistent with 220 − age, which the calculator uses (formula itself not stated; marked). No Bhutan cardiac rehab protocol found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cardiac-rehab",
title: "Cardiac Rehabilitation",
subtitle: "After a heart attack, bypass surgery or with heart failure: walk early, progress by METs with heart-rate limits, stop for chest pain or breathlessness — and avoid needless restriction",
age: "Adult", specs: ["cardio", "rehab", "medicine"],
keywords: ["cardiac rehabilitation", "cardiovascular rehabilitation", "after heart attack exercise", "post MI rehabilitation", "CABG rehabilitation", "heart failure exercise", "METs", "metabolic equivalent", "target heart rate", "exercise after MI", "sex after heart attack", "return to work after MI", "secondary prevention"],
related: ["acs-adult", "angina-adult", "hf-adult", "lipids-adult", "htn-adult", "dm-adult", "depression-adult", "obesity-adult", "pulmonary-rehab", "ed-adult", "af-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cardiac rehabilitation helps people with coronary disease or heart failure, and those recovering from MI or bypass surgery, regain independence through graded exercise, education and support ${r(1)}.</p>
<div class="glance">
<div><h4>Start</h4><p>Light activity once stable; walk → treadmill/bike → stairs ${r(1)}.</p></div>
<div><h4>Limits</h4><p>Heart rate &lt;60% of age maximum in hospital, &lt;70% at home ${r(1)}.</p></div>
<div><h4>Stop if</h4><p>Chest pain, breathlessness or light-headedness — reassess ${r(1)}.</p></div>
<div><h4>Don't over-restrict</h4><p>Most daily life is ≤6 METs; sex ≈ 5–6 METs ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No formal cardiac rehabilitation programme was found in national guidance. Use a home walking programme with heart-rate limits, taught before discharge, and review at the NCD clinic ${LB.loc()}. At altitude, start more gently ${LB.exp("NOT IN SOURCE")}.</p>`)}
` },

{ id: "overview", title: "Activity levels (METs)", html: `
${tbl(["Intensity", "METs", "Examples " + r(1)], [
["Low", "2–4", "Walking 3–5 km/h, level cycling 10 km/h, light stretching, light–moderate housework"],
["Moderate", "5–6", "Walking 6 km/h, cycling 13 km/h, heavy housework/yard work, light calisthenics; sexual activity ~5–6"],
["High", "7–8", "Jogging 8 km/h, cycling 18–19 km/h, hiking, recreational tennis"]
])}
<p>1 MET ≈ 3.5 mL O₂/kg/min (resting) ${r(1)}.</p>
` },

{ id: "patho", title: "Why it helps", html: `${F.chart("Rehab effects", [F.s("Graded aerobic exercise"), F.a, F.s("Better fitness, lower heart rate for the same work"), F.a, F.s("Confidence, mood, risk-factor control"), F.a, F.e("Return to independence and work")])} <p>${r(1)} ${LB.exp("MECHANISMS NOT DETAILED IN SOURCE")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Who needs a supervised facility", "High-risk patients only in equipped, supervised settings " + r(1)],
["Combined cardiac–pulmonary programmes", "Exist and are acceptable " + r(3)],
["Max heart rate formula", "Merck example ~160/min at age 60; referral should state HR limits " + r(2) + "; 220 − age used in the calculator " + LB.exp("FORMULA NOT IN SOURCE")]
])}
` },

{ id: "presentation", title: "Before starting", html: `
<ul>
<li>Was the patient independent and walking before the event? (best candidates) ${r(1)}.</li>
<li>Stability: no ongoing angina, uncontrolled arrhythmia or decompensated heart failure ${LB.exp("CONTRAINDICATIONS NOT LISTED IN SOURCE")}.</li>
<li>Uncomplicated MI: 2-MET test once stable; 4–5-MET test before discharge ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old man is day 4 after an uncomplicated MI treated with PCI. He walks the ward without symptoms. → Pre-discharge 5-MET test for 6 minutes; home programme of daily walking at a heart rate below 70% of his age maximum; resume light housework and, when comfortable, sex ${r(1)} ${P("acs-adult", "ACS")}.</p>
` },

{ id: "ddx", title: "Stop and reassess if", html: `
${tbl(["Symptom during exercise", "Possible cause"], [
["Chest pain", "Ischaemia " + r(1) + " " + P("angina-adult", "Angina")],
["Breathlessness out of proportion", "Heart failure " + r(1) + " " + P("hf-adult", "Heart failure")],
["Light-headedness, palpitations", "Arrhythmia, hypotension " + r(1) + " " + P("af-adult", "AF")]
])}
` },

{ id: "invest", title: "Tests", html: `<ul><li>ECG monitoring during early sessions; exercise testing (2-MET, 4–5-MET) to guide activity ${r(1)}.</li></ul>` },

{ id: "staging", title: "Heart-rate limit and MET guide", html: `<div class="calc" data-calc="cardiorehab"></div>` },

{ id: "manage", title: "Programme", html: `
<h3>In hospital ${r(1)}</h3>
<ul><li>Light activities progressing individually; walking, treadmill, bike, then stairs; HR &lt;60% of maximum; ECG monitoring as needed.</li></ul>
<h3>Home ${r(1)}</h3>
<ul>
<li>Written home activity programme; HR &lt;70% of maximum; low-intensity activities with rests after tolerating 5 METs for 6 minutes.</li>
<li>Explain clearly what can and cannot be done; avoid unnecessary restriction; psychological support.</li>
<li>Sexual activity can resume — stop and rest if needed ${r(1)} ${P("ed-adult", "ED (nitrates and PDE5 inhibitors)")}.</li>
</ul>
<h3>Secondary prevention</h3><ul><li>Smoking cessation, BP, lipids, diabetes, weight ${P("lipids-adult", "Lipids")}, ${P("htn-adult", "Hypertension")} ${LB.exp("NOT IN REHAB SOURCE")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Continue secondary-prevention drugs per ${P("acs-adult", "ACS")} and ${P("hf-adult", "Heart failure")}; beta-blockers blunt heart-rate response — use symptoms/effort as a guide too ${LB.exp("NOT IN SOURCE")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Heart failure:</b> benefits; start low ${r(1)}.</li>
<li><b>Older adults:</b> can resume sexual activity; rest as needed ${r(1)}.</li>
<li><b>High risk (arrhythmia, low EF, residual ischaemia):</b> supervised facility only ${r(1)} ${LB.exp("HIGH-RISK DEFINITION")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient too afraid to walk after MI", "Explain safety, supervised start, gradual progression; treat anxiety/depression " + r(1)],
["Chest pain during a session", "Stop, assess, ECG; reassess cardiac status " + r(1)],
["Farmer asks about ploughing", "Heavy work &gt;6 METs — build up gradually after a satisfactory exercise test " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "complications", title: "Risks", html: `<p>Exercise-induced ischaemia, arrhythmia, falls — minimised by stability checks, heart-rate limits and supervision for high-risk patients ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review progress, symptoms and risk factors at each visit; increase activity stepwise ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("After MI/CABG", [F.s("Stable → light ward activity, HR &lt;60% max"), F.a, F.s("2-MET then 4–5-MET test"), F.a, F.d("Tolerates 5 METs for 6 min?"), F.a, F.b([["Yes", F.s("Home programme, HR &lt;70% max; light housework, sex")], ["No", F.s("Supervised programme; reassess")]]), F.a, F.e("Long-term exercise + risk-factor control")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Weeks of bed rest", "Deconditioning, slower recovery", "Early graded activity " + r(1)],
["No written home plan", "Fear or overexertion", "Give a programme " + r(1)],
["Ignoring symptoms during exercise", "Ischaemic events", "Stop and reassess " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Heart-rate limit for inpatient cardiac rehab (Merck)?", "Below 60% of the age-predicted maximum (home &lt;70%).")}
${qa("Intern/MO", "Approximate METs for sexual activity?", "5–6 METs.")}
${qa("Registrar", "What test result allows light housework after discharge?", "Tolerating a 5-MET exercise test for 6 minutes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cardiovascular rehabilitation. Last updated Dec 2025. <a href="https://www.merckmanuals.com/professional/special-subjects/rehabilitation/cardiovascular-rehabilitation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Overview of rehabilitation. Last updated May 2026.</li>
<li id="ref-3">Merck Manual Professional. Pulmonary rehabilitation. Last updated Jul 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck cardiovascular rehab", "<span class='pass'>Read</span>", "Dec 2025"], ["Second guideline (e.g. NICE/AHA)", "<span class='unv'>Not read</span>", "Merck only"], ["220 − age formula", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
