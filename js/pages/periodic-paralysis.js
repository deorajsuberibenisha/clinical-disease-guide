/* Periodic paralysis — hypokalaemic (CACNA1S/SCN4A), hyperkalaemic (SCN4A), thyrotoxic (Asian men), Andersen-Tawil (KCNJ2, long QT,
   dysmorphic); episodic flaccid weakness with normal consciousness; potassium during attack; long exercise test; oral K dosing,
   mannitol-based IV K, avoid glucose/saline; acetazolamide/dichlorphenamide prevention; euthyroid + propranolol for TPP.
   NEW page (batch N-78, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Familial Periodic Paralysis (Rubin M; Full Review Jan 2024): rare AD with variable penetrance;
     flaccid paralysis, lost reflexes; 4 forms hypo-, hyperkalaemic, thyrotoxic, Andersen-Tawil; HypoPP 70% calcium channel (1q),
     prevalence 1/100,000; TPP highest in Asian men; HypoPP onset < 16 y, wakes with weakness day after exercise, triggers
     carbohydrate meals, stress, alcohol, cold; ocular, bulbar, respiratory spared; up to 24 h; HyperPP earlier, shorter, more frequent,
     triggered by rest after exercise, fasting; myotonia (eyelid); TPP lasts hours–days; thyroid features may follow or coincide
     (60%/17%); ATS triad — paralysis, long QT/ventricular arrhythmia, dysmorphic (short, low ears, micrognathia, clinodactyly,
     syndactyly); exercise test CMAP fall ≥ 40%; provocation tests abandoned (dangerous); ECG all; HypoPP KCl 2–10 g oral or IV;
     prevent — low-carb, low-sodium diet, acetazolamide; HyperPP — light exercise + 2 g/kg oral carbohydrate; thiazide,
     acetazolamide, inhaled beta-agonist; severe — calcium gluconate, insulin–dextrose; TPP — KCl, monitor K closely, euthyroid +
     propranolol; ATS — acetazolamide, pacemaker/ICD.
   - Statland JM, Fontaine B, Hanna MG, Johnson NE, Kissel JT, Sansone VA, et al. Review of the diagnosis and treatment of periodic
     paralysis. Muscle Nerve 2018;57(4):522–530 (PMC5867231): prevalence HyperPP 1/200,000, HypoPP 1/100,000, ATS 1/1,000,000; no
     mutation found in ~30%; long exercise test ≥ 40% CMAP fall abnormal in > 70%; KCNJ2 in ~60% ATS; permanent weakness 68% in
     survey, > 80% of HyperPP over 40, late proximal myopathy; anaesthetic weakness risk; HypoPP acute — mild exercise; low serum K is
     a shift, not total-body deficit; oral K 0.2–0.4 mEq/kg every 30 min, max 200–250 mEq/day, avoid slow-release; IV only if cannot
     swallow — 40 mEq/L in 5% mannitol ≤ 20 mEq/h, ≤ 200 mEq/day, ECG monitoring; avoid glucose/saline IV fluids; prevention —
     avoid high-carb/high-salt meals, alcohol, stress; acetazolamide ~50% respond (may worsen SCN4A HypoPP); dichlorphenamide 50 mg
     twice daily (RCT-proven, max 200 mg); triamterene/spironolactone/eplerenone for HypoPP; nephrolithiasis 15% on acetazolamide;
     HyperPP — salbutamol 1–2 puffs (0.1 mg), carbohydrate snacks, hydrochlorothiazide 25–75 mg, avoid K-sparing diuretics; ATS —
     long QTc/QU without hypokalaemia; antiarrhythmics. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "periodic-paralysis",
title: "Periodic paralysis (hypokalaemic, hyperkalaemic, thyrotoxic)",
subtitle: "Waking up unable to move the limbs after a heavy meal or hard exercise, fully alert and breathing — check potassium and thyroid during the attack and replace potassium carefully",
age: "Teens and young adults; thyrotoxic form in young Asian men", specs: ["neuro", "endo", "emerg", "medicine"],
keywords: ["periodic paralysis", "hypokalaemic periodic paralysis", "hypokalemic periodic paralysis", "HypoPP", "hyperkalaemic periodic paralysis", "HyperPP", "thyrotoxic periodic paralysis", "TPP", "Andersen-Tawil syndrome", "channelopathy", "sudden weakness low potassium", "paralysis after carbohydrate meal", "long exercise test", "acetazolamide periodic paralysis", "dichlorphenamide"],
related: ["thyroid-adult", "ckd-electrolytes", "gbs-adult", "myasthenia-adult", "arrhythmia-adult", "botulism", "myotonic-dystrophy"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jan 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Attack</h4><p>Flaccid limb weakness for hours, alert; eyes, swallowing, breathing usually spared ${r(1)}.</p></div>
<div><h4>Test now</h4><p>K⁺, TSH/free T4, ECG during the attack ${r(1)}.</p></div>
<div><h4>Low K⁺</h4><p>Oral KCl 0.2–0.4 mmol/kg every 30 min; avoid glucose/saline drips ${r(2)}.</p></div>
<div><h4>Prevent</h4><p>Avoid carbohydrate/salt loads, alcohol; acetazolamide; treat thyrotoxicosis ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Thyrotoxic periodic paralysis is the form most often seen in young Asian men — always check thyroid ${r(1)}. Rice-heavy meals and alcohol are common triggers ${LB.exp("LOCAL")}. ${dr("kcl")} by mouth is safer than IV in a district hospital ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "K⁺ in attack", "Clues"], [
["Hypokalaemic", "Low", "Onset < 16 y, morning after exercise or carb meal " + r(1)],
["Hyperkalaemic", "High/normal", "Younger, short frequent attacks, myotonia, fasting " + r(1)],
["Thyrotoxic", "Low", "Asian men, thyrotoxic features " + r(1)],
["Andersen-Tawil", "Any", "Long QT, arrhythmia, dysmorphism " + r(1)]
])}
<p>Prevalence ~1/100,000 (hypo), 1/200,000 (hyper) ${r(2)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>Ion-channel mutations make the muscle membrane inexcitable; in the hypokalaemic form potassium shifts into cells — total body potassium is normal ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Acetazolamide", "~50% respond; may worsen SCN4A HypoPP " + r(2)],
["KCl dose", "Merck 2–10 g; Statland 0.2–0.4 mEq/kg every 30 min " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Wakes weak after exercise/carbohydrate; lasts up to 24 h ${r(1)}.</li>
<li>Reflexes lost during attack ${r(1)}.</li>
<li>Many develop permanent proximal weakness later ${r(2)}.</li>
<li>TPP: tremor, palpitations, weight loss — may appear after the paralysis ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["GBS", "Ascending, sensory, persistent " + P("gbs-adult", "GBS")],
["Secondary hypokalaemia", "Diarrhoea, diuretics, renal loss " + P("ckd-electrolytes", "Electrolytes")],
["Myasthenia", "Fatigable, ocular " + P("myasthenia-adult", "Myasthenia")],
["Botulism", "Cranial nerves first " + P("botulism", "Botulism")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>K⁺ during attack; urine K⁺ ${r(1)}.</li>
<li>TSH, free T4 ${r(1)}.</li>
<li>ECG (U waves, long QT — Andersen-Tawil) ${r(1)} ${r(2)}.</li>
<li>Long exercise test: CMAP fall ≥ 40% ${r(2)}; genetics ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Periodic paralysis type and potassium dose", html: `<div class="calc" data-calc="ppsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>HypoPP: oral ${dr("kcl")} 0.2–0.4 mmol/kg every 30 min (max 200–250/day); IV only if unable to swallow, in mannitol, ≤ 20 mmol/h, ECG ${r(2)}.</li>
<li>HyperPP: light exercise, carbohydrate snack, inhaled ${dr("salbutamol")}; severe → ${dr("calcium_gluconate")}, insulin–glucose ${r(1)} ${r(2)}.</li>
<li>TPP: KCl with close K⁺ monitoring; ${dr("propranolol")}; treat thyroid (${dr("carbimazole")}) ${r(1)} ${P("thyroid-adult", "Thyroid")}.</li>
<li>Prevention: ${dr("acetazolamide")}, dichlorphenamide; HypoPP — K-sparing diuretics; HyperPP — thiazide ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("kcl"), "HypoPP/TPP attack " + r(2)],
[dr("acetazolamide"), "Prevention (stones 15%) " + r(2)],
[dr("propranolol"), "TPP " + r(1)],
[dr("salbutamol"), "HyperPP attack " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Anaesthesia:</b> risk of peri-operative weakness ${r(2)}.</li>
<li><b>Children:</b> same approach as adults ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young man, K⁺ 1.9, tachycardic", "TPP — oral KCl, propranolol, TFT; watch rebound " + LB.exp("REBOUND")],
["IV KCl in dextrose given, weaker", "Glucose worsens — switch to oral/mannitol " + r(2)],
["Attacks + long QT + small jaw", "Andersen-Tawil — cardiology " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Arrhythmia, permanent myopathy, sudden death (ATS) ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Attack diary, trigger avoidance, strength review ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Episodic flaccid weakness", [F.s("K⁺, ECG, TFT"), F.a, F.d("K⁺ low?"), F.a, F.b([["Yes", F.s("Oral KCl")], ["No/high", F.s("Carb snack, salbutamol")]]), F.a, F.e("Prevent triggers")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Large IV KCl", "Rebound hyperkalaemia (K⁺ is shifted, not lost)", "Oral small doses " + r(2)],
["Missing thyroid", "Recurs", "TFT every case " + r(1)],
["Provocation tests", "Dangerous", "Long exercise test " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Muscles spared?", "Ocular, bulbar, respiratory.")}
${qa("Intern/MO", "Which form in Asian men?", "Thyrotoxic.")}
${qa("Registrar", "Fluids to avoid with IV K?", "Glucose and saline.")}
${qa("Specialist", "Long exercise test cut-off?", "CMAP fall ≥ 40%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Familial periodic paralysis. Rubin M. Jan 2024. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-muscular-disorders/familial-periodic-paralysis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Statland JM, Fontaine B, Hanna MG, Johnson NE, Kissel JT, Sansone VA, et al. Review of the diagnosis and treatment of periodic paralysis. Muscle Nerve 2018;57(4):522–530. <a href="https://europepmc.org/article/PMC/PMC5867231" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck familial periodic paralysis", "<span class='pass'>Read</span>", "Jan 2024"],
["Statland 2018", "<span class='pass'>Read</span>", "K dosing, prevention"],
["TPP rebound, local triggers", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
