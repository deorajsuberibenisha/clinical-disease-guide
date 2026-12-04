/* Valvular heart disease (aortic stenosis focus; mitral stenosis/regurgitation, aortic regurgitation summary) — adults. NEW page (batch N-16,
   4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Aortic stenosis (Armstrong, Jun 2025, updated Sept 2026: causes bicuspid valve, degenerative
   calcification, rheumatic; exertional syncope, angina, dyspnoea (SAD triad), heart failure, arrhythmia, sudden death; slow-rising low-volume pulse,
   sustained apex, S4, thrill; echo severity: mild Vmax 2.5–2.9 m/s, mean gradient 10–20 mmHg or AVA 1.5–2.0 cm²; moderate 3–4 m/s, 20–40 mmHg,
   1.0–1.5 cm²; severe >4 m/s, >40 mmHg, <1.0 cm²; very severe >5 m/s or >60 mmHg; nothing slows progression, statins ineffective; caution with
   nitrates/vasodilators; HF too high-risk for intervention — cautious digoxin, diuretics, ACE inhibitors; valve replacement when severe AS + symptoms,
   abnormal exercise test or EF <50%; consider if very severe, BNP >3× normal, severe pulmonary hypertension, EF falling <60%, rapid progression
   (low surgical risk); balloon valvuloplasty for congenital AS in children/young adults, otherwise only as a bridge; TAVR vs surgical AVR). This
   app's RHD page covers rheumatic mitral stenosis and secondary prophylaxis. Mitral/aortic regurgitation summaries, endocarditis prophylaxis and
   anticoagulation points are standard — marked. Covers remaining-list item 'Valvular heart disease (mitral stenosis, aortic stenosis)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "valvular-heart-disease",
title: "Valvular Heart Disease (incl. aortic stenosis)",
subtitle: "A murmur with breathlessness, chest pain or fainting on exertion needs an echo: grade the lesion, avoid vasodilators in severe aortic stenosis, give rheumatic prophylaxis where indicated, and refer severe symptomatic valve disease for repair or replacement",
age: "Adult", specs: ["cardio", "medicine", "surg"],
keywords: ["valvular heart disease", "aortic stenosis", "mitral stenosis", "mitral regurgitation", "aortic regurgitation", "heart murmur", "bicuspid aortic valve", "calcific aortic stenosis", "exertional syncope", "TAVR", "TAVI", "valve replacement", "balloon valvotomy", "echocardiography valve", "prosthetic valve anticoagulation"],
related: ["rhd-adult", "rhd-child", "endocarditis-adult", "hf-adult", "af-adult", "syncope-adult", "angina-adult", "chd-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">In Bhutan most valve disease in young adults is <b>rheumatic</b> (mitral first); in older adults <b>calcific aortic stenosis</b> rises. Severity on echo plus symptoms decides intervention ${r(1)} ${P("rhd-adult", "RHD")} ${LB.exp("LOCAL PATTERN — STANDARD")}.</p>
<div class="glance">
<div><h4>Aortic stenosis</h4><p>Exertional syncope, angina, breathlessness; slow-rising pulse, ejection murmur to the neck ${r(1)}.</p></div>
<div><h4>Echo grades AS</h4><p>Severe: Vmax &gt;4 m/s, mean gradient &gt;40 mmHg, or AVA &lt;1.0 cm² ${r(1)}.</p></div>
<div><h4>Intervene</h4><p>Severe AS with symptoms, abnormal exercise test or EF &lt;50% → valve replacement ${r(1)}.</p></div>
<div><h4>Careful</h4><p>Avoid aggressive vasodilators (nitrates) in severe AS; diuretics cautiously ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Echocardiography is at JDWNRH and regional hospitals; valve surgery and TAVI require referral to India ${LB.loc()}. Young patients with mitral disease need <b>benzathine penicillin secondary prophylaxis</b> — see ${P("rhd-adult", "Rheumatic heart disease")}.</p>`)}
` },

{ id: "overview", title: "Main lesions", html: `
${tbl(["Lesion", "Common causes", "Key signs"], [
["Aortic stenosis", "Degenerative calcification, bicuspid valve, rheumatic " + r(1), "Slow-rising pulse, ejection systolic murmur to carotids, soft S2 " + r(1)],
["Mitral stenosis", "Rheumatic " + P("rhd-adult", "RHD"), "Mid-diastolic rumble, loud S1, AF, haemoptysis " + LB.exp("STANDARD")],
["Mitral regurgitation", "Rheumatic, prolapse, ischaemic, dilated LV " + LB.exp("STANDARD"), "Pansystolic murmur to axilla " + LB.exp("STANDARD")],
["Aortic regurgitation", "Rheumatic, bicuspid, aortic root disease, endocarditis " + LB.exp("STANDARD"), "Early diastolic murmur, collapsing pulse " + LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Aortic stenosis", [F.s("Valve narrows over years"), F.a, F.s("LV pressure overload → hypertrophy"), F.a, F.e("Fixed output on exertion → syncope, angina, heart failure, sudden death")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck 2025/26", "Local reality", "This guide"], [
["Asymptomatic severe AS", "Consider intervention if very severe, BNP high, EF falling (low surgical risk)", "Surgery abroad", "Close echo follow-up; refer early " + r(1) + " " + LB.loc()],
["Medical therapy", "Nothing slows AS; statins ineffective", "—", "Treat HF cautiously; no statin just for AS " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>AS: exertional syncope, angina, dyspnoea (SAD); later heart failure, arrhythmias, sudden death ${r(1)}.</li>
<li>Signs: pulsus parvus et tardus, sustained apex, S4, systolic thrill in severe cases ${r(1)}.</li>
<li>Any valve lesion: breathlessness, orthopnoea, AF, embolism, endocarditis ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 72-year-old man from Trongsa fainted while carrying firewood uphill; he has had chest tightness on exertion. Slow-rising pulse, harsh ejection systolic murmur radiating to the neck. Echo: Vmax 4.6 m/s, mean gradient 52 mmHg, AVA 0.7 cm². <b>Severe symptomatic aortic stenosis</b>: avoid nitrates, cautious diuretic if congested, urgent referral for valve replacement ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hypertrophic cardiomyopathy", "Murmur increases on standing/Valsalva " + P("cardiomyopathy-adult", "Cardiomyopathy")],
["Aortic sclerosis", "Murmur, normal pulse, no gradient on echo " + LB.exp("STANDARD")],
["Coronary disease", "Angina without murmur " + P("angina-adult", "Angina")],
["Arrhythmic syncope", "Palpitations, ECG " + P("syncope-adult", "Syncope")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Transthoracic echocardiography with Doppler (jet velocity, gradient, valve area, LV function, other valves) ${r(1)}.</li>
<li>ECG (LVH, AF), chest X-ray ${LB.exp("STANDARD")}.</li>
<li>Exercise testing only in asymptomatic patients, under supervision; BNP ${r(1)}.</li>
<li>Coronary angiography before surgery in older patients ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Aortic stenosis grading helper", html: `<div class="calc" data-calc="asgrade"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Aortic stenosis ${r(1)}</h3>
<ul>
<li>Regular clinical and echo follow-up; treat hypertension carefully; dental hygiene ${LB.exp("INTERVALS STANDARD")}.</li>
<li>Valve replacement (surgical AVR or TAVI) for severe AS with symptoms, abnormal exercise test, or EF &lt;50%; consider earlier in selected asymptomatic patients.</li>
<li>Heart failure while awaiting/unsuitable for intervention: cautious ${dr("furosemide")}, digoxin, ACE inhibitor; avoid nitrates and hypotension.</li>
<li>Balloon valvuloplasty: congenital AS in children/young adults; otherwise only a bridge.</li>
</ul>
<h3>Other valves ${LB.exp("STANDARD")}</h3>
<ul>
<li>Rheumatic disease: secondary prophylaxis, rate control/anticoagulation for AF, balloon mitral valvotomy for suitable MS ${P("rhd-adult", "RHD")} ${P("af-adult", "AF")}.</li>
<li>Severe symptomatic regurgitation or LV dilatation/dysfunction: surgical referral.</li>
<li>Mechanical valves: lifelong warfarin; DOACs are not used for mechanical valves ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("furosemide"), "Congestion (cautious in AS) " + r(1), "Listed"],
["Digoxin, ACE inhibitor", "HF when not fit for intervention " + r(1), "Listed"],
[dr("warfarin"), "Mechanical valve, MS with AF " + LB.exp("STANDARD"), "Listed"],
[dr("benzathine_pen", "Benzathine penicillin"), "Rheumatic secondary prophylaxis " + P("rhd-adult", "RHD"), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy:</b> severe MS or AS is high risk — pre-pregnancy assessment; mechanical valves need specialist anticoagulation planning ${LB.exp("STANDARD")}.</li><li><b>Young adults with AS:</b> bicuspid valve; check aorta ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Severe AS with angina, given GTN, now hypotensive", "Lie flat, fluids cautiously; avoid vasodilators " + r(1)],
["Elderly severe AS, unfit for surgery abroad", "Symptom care, cautious diuretics; palliative discussion " + r(1)],
["New murmur + fever", "Endocarditis — blood cultures " + P("endocarditis-adult", "Endocarditis")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Heart failure, AF, stroke/embolism, endocarditis, sudden death (AS), pulmonary hypertension ${r(1)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Echo interval by severity (more frequent as stenosis worsens) ${LB.exp("STANDARD")}.</li><li>Teach patients to report breathlessness, chest pain, fainting at once ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Murmur ± exertional symptoms", [F.s("Echocardiogram"), F.a, F.d("Severe lesion?"), F.a, F.b([["Severe + symptoms / LV dysfunction", F.e("Refer for valve intervention")], ["Not severe / asymptomatic", F.s("Follow-up echo; treat risk factors; prophylaxis if rheumatic")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Nitrates for angina in severe AS", "Profound hypotension", "Recognise AS first " + r(1)],
["Ignoring exertional syncope", "Sudden death", "Echo and urgent referral"],
["Statin to slow AS", "Ineffective", "Valve intervention when indicated " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic symptom triad of severe AS?", "Syncope, angina and dyspnoea on exertion.")}
${qa("Intern/MO", "Echo criteria for severe AS?", "Vmax >4 m/s, mean gradient >40 mmHg or valve area <1.0 cm².")}
${qa("Registrar", "Indications for valve replacement?", "Severe AS with symptoms, an abnormal exercise test or EF <50%.")}
${qa("Specialist", "Role of balloon aortic valvuloplasty in adults?", "Mainly a bridge to valve replacement; high complications, temporary benefit.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Aortic stenosis (Armstrong GP, Jun 2025, updated Sept 2026).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck aortic stenosis", "<span class='pass'>Read</span>", "4 Dec 2026"], ["MR/AR, anticoagulation, pregnancy", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
