/* Endocrine hypertension: primary aldosteronism and phaeochromocytoma — adults. NEW page (batch N-31, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Primary aldosteronism (Grossman, Jan 2026, updated Sept 2026: adenoma (usually
   unilateral), bilateral hyperplasia (older men), carcinoma rare; up to 10% of hypertension even with normal potassium; diastolic HTN, hypokalaemic
   alkalosis, polyuria, weakness, paraesthesia, tetany; oedema uncommon; plasma aldosterone + renin activity, stop thiazide/ACEi/ARB/beta-blocker 4–6
   weeks if possible, morning recumbent; aldosterone > 15 ng/dL with low PRA, ratio > 20 (assay-dependent); confirm with 4-h saline or 3-day salt
   load; low renin + low aldosterone → liquorice, Cushing, Liddle; CT/MRI then adrenal vein sampling (or metomidate PET); laparoscopic adrenalectomy
   for adenoma — K normalises, BP falls in all, cure 50–70%; hyperplasia — spironolactone 50 mg → 50–100 mg/day over 1–3 months, amiloride 5–10 mg,
   eplerenone 50 mg/day–200 mg BD (preferred long-term in men); half need extra drugs; Endocrine Society 2025 guideline cited). Merck,
   Pheochromocytoma (Grossman, Jan 2026/Sept 2026: 90% adrenal, 10% bilateral (20% children), ~10% malignant, paraganglioma 30%; peak 20–40 y; ~50%
   germline; MEN2, NF1, VHL, SDH; HTN paroxysmal in 45%; 0.2–0.6% of hypertensives; headache, sweating, palpitations, pallor, postural drop;
   triggers incl. unopposed beta-blockade, anaesthesia, palpation; plasma free metanephrines up to 99% sensitive, urine metanephrines ~95%;
   interfering drugs (TCAs, SSRIs, SNRIs, MAOI, methyldopa); hyperglycaemia; no provocative tests; CT/MRI after positive biochemistry; Ga-68 dotatate
   PET; genetic testing for all; calcitonin; alpha-blockade first (phenoxybenzamine 20–40 mg TDS or doxazosin 1–32 mg daily) then propranolol
   20–40 mg TDS; BP < 130/80; 10–14 days; nitroprusside or phentolamine 1–5 mg IV for crises; hydrocortisone 100 mg IV BD if bilateral surgery;
   post-op hypoglycaemia). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "endocrine-htn",
title: "Endocrine Hypertension: Primary Aldosteronism and Phaeochromocytoma",
subtitle: "Resistant or young-onset hypertension, low potassium, or spells of headache-sweating-palpitations: aldosterone/renin ratio or plasma metanephrines — curable causes of high BP",
age: "Adult", specs: ["medicine", "endo", "cardio"],
keywords: ["secondary hypertension", "endocrine hypertension", "primary aldosteronism", "Conn syndrome", "hyperaldosteronism", "aldosterone renin ratio", "ARR", "hypokalaemia hypertension", "adrenal adenoma", "adrenal vein sampling", "phaeochromocytoma", "pheochromocytoma", "paraganglioma", "metanephrines", "phenoxybenzamine", "adrenal incidentaloma", "resistant hypertension"],
related: ["htn-adult", "potassium-adult", "cushing-syndrome", "adrenal-insufficiency", "thyroid-cancer", "ckd-adult", "headache-adult", "anxiety-adult", "perioperative-care"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Two adrenal causes of high blood pressure are worth finding because surgery or targeted drugs can cure or control them. Primary aldosteronism may underlie up to 10% of hypertension, even with normal potassium; phaeochromocytoma is rare (0.2–0.6%) but can kill ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Aldosteronism</h4><p>Resistant hypertension, low potassium, metabolic alkalosis, weakness, polyuria. Test: aldosterone + renin ${r(1)}.</p></div>
<div><h4>Phaeochromocytoma</h4><p>Episodes of headache, sweating, palpitations, pallor; paroxysmal or resistant BP; young patient. Test: plasma free (or urine) metanephrines ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Adenoma: laparoscopic adrenalectomy. Hyperplasia: spironolactone/eplerenone. Phaeo: alpha-blocker first, then beta-blocker, then surgery ${r(1)} ${r(2)}.</p></div>
<div><h4>Danger</h4><p>Never start a beta-blocker alone in suspected phaeochromocytoma — unopposed alpha effect can cause a crisis ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Aldosterone, renin and metanephrine assays and adrenal vein sampling are usually sent out or done at referral centres abroad ${LB.exp("LOCAL ASSAY AVAILABILITY")}. Meanwhile, check potassium in every person with hypertension, and treat resistant hypertension with spironolactone where appropriate ${LB.exp("STANDARD")} ${P("htn-adult", "Hypertension")}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Condition", "Causes " + r(1) + " " + r(2)], [
["Primary aldosteronism", "Aldosterone-producing adenoma (usually one side); bilateral hyperplasia (older men); rarely carcinoma, familial forms"],
["Phaeochromocytoma", "Adrenal medulla 90%; 10% bilateral (20% in children); ~10% malignant; paragangliomas (extra-adrenal) 30% malignant; peak 20–40 years; ~50% germline (MEN2, NF1, VHL, SDH)"],
["Mimics", "Low renin + low aldosterone: liquorice, Cushing syndrome, Liddle syndrome. High renin + high aldosterone: secondary (renal artery stenosis, diuretics, heart failure, cirrhosis)"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Adrenal hypertension", [F.b([["Cortex", F.s("Autonomous aldosterone → Na and water retention, K and H loss → renin suppressed")], ["Medulla", F.s("Catecholamine surges → vasoconstriction, tachycardia, glucose rise")]]), F.a, F.e("Hypertension; more cardiovascular damage than BP alone predicts")])}<p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["ARR cut-off", "Merck: aldosterone > 15 ng/dL with ratio > 20 — but depends on assay and units; use the lab's cut-off " + r(1)],
["Stopping drugs before ARR", "Ideally stop thiazides, ACEi, ARB, beta-blockers 4–6 weeks — often unsafe; switch to verapamil/alpha-blocker per specialist " + r(1) + " " + LB.exp("SWITCH DRUG STANDARD")],
["Alpha-blocker", "Phenoxybenzamine or doxazosin (similar efficacy, doxazosin better tolerated) " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>Primary aldosteronism ${r(1)}</h3>
<ul><li>Often only hypertension — mild to severe, resistant to usual drugs.</li><li>Hypokalaemia: weakness, cramps, paraesthesia, transient paralysis, tetany; polyuria and thirst.</li><li>Oedema uncommon.</li></ul>
<h3>Phaeochromocytoma ${r(2)}</h3>
<ul><li>Hypertension in most (paroxysmal in 45%); postural hypotension.</li><li>Spells: severe headache, sweating, palpitations/tachycardia, pallor, tremor, anxiety, chest pain, nausea, sense of doom.</li><li>Triggers: anaesthesia, abdominal pressure, posture change, beta-blocker alone, micturition (bladder tumour).</li><li>Weight loss, high glucose; catecholamine cardiomyopathy.</li></ul>
<h3>The typical patient</h3>
<p>A 38-year-old on amlodipine, losartan and hydrochlorothiazide has BP 168/104 and potassium 2.9 mmol/L. → Suspected primary aldosteronism: correct potassium, aldosterone and renin (lab cut-off), then confirmatory test, adrenal CT and referral ${r(1)}.</p>
` },

{ id: "ddx", title: "Who to test and what else", html: `
${tbl(["Test for", "When " + r(1) + " " + r(2)], [
["Primary aldosteronism", "Hypertension with low potassium (spontaneous or diuretic-induced); resistant hypertension; adrenal incidentaloma with hypertension " + LB.exp("INCIDENTALOMA INDICATION STANDARD")],
["Phaeochromocytoma", "Spells; sudden, severe, paroxysmal or resistant hypertension, especially young; adrenal mass; family syndrome (MEN2, NF1, VHL); BP surge with anaesthesia or beta-blocker"],
["Other secondary causes", "Renal disease, renal artery stenosis, Cushing, thyroid, sleep apnoea, drugs " + P("htn-adult", "Hypertension") + " " + P("cushing-syndrome", "Cushing")],
["Panic / anxiety, thyrotoxicosis, drug use", "Spell mimics " + P("anxiety-adult", "Anxiety")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h3>Primary aldosteronism ${r(1)}</h3>
<ol><li>Correct potassium first ${LB.exp("STANDARD")}. Plasma aldosterone and renin (morning).</li><li>Suggestive: high aldosterone with suppressed renin (ratio above lab cut-off).</li><li>Confirm: saline infusion (4 h) or 3-day salt loading — aldosterone fails to suppress.</li><li>Adrenal CT/MRI, then adrenal vein sampling (or metomidate PET) to separate one-sided adenoma from bilateral hyperplasia.</li></ol>
<h3>Phaeochromocytoma ${r(2)}</h3>
<ol><li>Plasma free metanephrines (up to 99% sensitive) or 24-h urine fractionated metanephrines (~95%). TCAs, SSRIs, SNRIs, MAOIs, methyldopa and stress can raise results.</li><li>Only after positive biochemistry: CT/MRI chest and abdomen; Ga-68 dotatate PET.</li><li>Genetic testing for all; serum calcitonin for MEN2; look for café-au-lait spots.</li><li>Never use provocative (histamine/tyramine) tests.</li></ol>
` },

{ id: "staging", title: "Endocrine hypertension helper", html: `<div class="calc" data-calc="endohtn"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Primary aldosteronism ${r(1)}</h3>
<ul>
<li><b>Unilateral adenoma:</b> laparoscopic adrenalectomy — potassium normalises and BP falls in all; 50–70% need no antihypertensives afterwards.</li>
<li><b>Bilateral hyperplasia</b> (surgery not advised — 70% stay hypertensive): ${dr("spironolactone")} 50 mg daily, up over 1–3 months to ~50–100 mg; or amiloride 5–10 mg daily; or eplerenone 50 mg daily up to 200 mg twice daily (fewer breast/sexual side effects in men). About half need another antihypertensive, e.g. ${dr("amlodipine")} ${LB.exp("ADD-ON CHOICE STANDARD")}.</li>
<li>Monitor potassium and creatinine on mineralocorticoid antagonists ${LB.exp("STANDARD")}.</li>
</ul>
<h3>Phaeochromocytoma ${r(2)}</h3>
<ul>
<li>Alpha-blockade first: phenoxybenzamine 20–40 mg three times daily or doxazosin 1–32 mg once daily; target BP &lt; 130/80; 10–14 days of preparation; liberal fluids/salt ${LB.exp("SALT/FLUID LOADING STANDARD")}.</li>
<li>Then beta-blocker for tachycardia: ${dr("propranolol")} 20–40 mg three times daily — <b>never before alpha-blockade</b>.</li>
<li>Surgery (laparoscopic/robotic) with arterial line; crises — phentolamine 1–5 mg IV or nitroprusside infusion. Bilateral surgery: hydrocortisone 100 mg IV twice daily cover.</li>
<li>After removal: watch for hypotension and hypoglycaemia.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use " + r(1) + " " + r(2)], [
[dr("spironolactone"), "Hyperplasia: 50 → 50–100 mg/day; gynaecomastia, high K"],
["Eplerenone", "50 mg/day to 200 mg BD; preferred long-term in men"],
["Amiloride", "5–10 mg/day alternative"],
["Phenoxybenzamine / doxazosin", "Phaeo alpha-blockade before surgery"],
[dr("propranolol"), "After alpha-blockade only"],
["Hydrocortisone", "100 mg IV BD with bilateral adrenalectomy"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> phaeochromocytoma bilateral in 20%; aldosterone adenoma very rare — think carcinoma/hyperplasia ${r(1)} ${r(2)}.</li>
<li><b>Pregnancy:</b> undiagnosed phaeochromocytoma is dangerous in labour/anaesthesia — specialist care ${LB.exp("NOT IN SOURCES READ")}.</li>
<li><b>Family members</b> of germline-positive patients: genetic counselling and screening ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["BP 240/130 with headache and sweating during induction of anaesthesia", "Suspect phaeo crisis — phentolamine/nitroprusside, stop surgery; do not give beta-blocker alone " + r(2)],
["Potassium 2.6 on thiazide, BP poorly controlled", "Replace K; test ARR " + r(1) + " " + P("potassium-adult", "Potassium")],
["Incidental adrenal mass on CT", "Metanephrines, ARR if hypertensive, cortisol suppression " + LB.exp("INCIDENTALOMA WORKUP STANDARD") + " " + P("cushing-syndrome", "Cushing")],
["Anxiety 'panic attacks' with BP surges", "Plasma metanephrines before labelling as anxiety " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Primary aldosteronism: more stroke, AF, heart and kidney damage than essential hypertension of similar level ${LB.exp("CV RISK STANDARD")}; hypokalaemic paralysis ${r(1)}. Phaeochromocytoma: hypertensive crisis, MI, stroke, cardiomyopathy, arrhythmia; metastasis ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>After adrenalectomy: BP and potassium; reduce antihypertensives ${r(1)}.</li><li>Phaeo: lifelong annual metanephrines, especially germline/SDH-B ${LB.exp("SURVEILLANCE INTERVAL STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hypertension — screen for adrenal cause?", [F.d("Low K / resistant HTN?"), F.a, F.s("Aldosterone + renin → confirm → CT → AVS"), F.a, F.b([["Unilateral", F.s("Adrenalectomy")], ["Bilateral", F.s("Spironolactone / eplerenone")]]), F.a, F.d("Spells / paroxysmal BP / adrenal mass?"), F.a, F.s("Metanephrines → CT/MRI → genetics"), F.a, F.e("Alpha-blocker 10–14 d → beta-blocker → surgery")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Beta-blocker alone for suspected phaeo", "Hypertensive crisis", "Alpha-blocker first " + r(2)],
["Imaging before biochemistry", "Incidentalomas mislead", "Metanephrines/ARR first " + r(1) + " " + r(2)],
["Ignoring normal-potassium resistant HTN", "Missed aldosteronism", "Test ARR " + r(1)],
["Adrenalectomy for bilateral hyperplasia", "No cure", "Adrenal vein sampling " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic electrolyte picture of primary aldosteronism?", "Hypokalaemia with metabolic alkalosis, sodium normal or high.")}
${qa("Intern/MO", "Best screening test for phaeochromocytoma?", "Plasma free metanephrines (or 24-h urine fractionated metanephrines).")}
${qa("Registrar", "Order of drug preparation before phaeo surgery?", "Alpha-blocker first (10–14 days), then beta-blocker.")}
${qa("Specialist", "How to separate adenoma from bilateral hyperplasia?", "Adrenal vein sampling (or metomidate PET).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Primary aldosteronism. Jan 2026 (updated Sept 2026). <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-aldosteronism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Pheochromocytoma. Jan 2026 (updated Sept 2026). <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/pheochromocytoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck PA + phaeo", "<span class='pass'>Read</span>", "2026"], ["Endocrine Society 2025 PA guideline", "<span class='unv'>Not read</span>", "Cited via Merck"], ["Local assay access", "<span class='unv'>Unknown</span>", "Marked"]], "qc")}` }
]
});
})();
