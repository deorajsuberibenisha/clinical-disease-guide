/* Erectile dysfunction — adults. NEW page (batch N-17, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: Merck Manual Professional, Erectile dysfunction (full review Oct 2026: prevalence 25–33% at 45–64 y, ≥50% >65 y; primary vs
   secondary; psychological factors in every case; organic causes vascular, neurological (diabetes, MS, pelvic surgery/radiation, spinal), hormonal
   (hypogonadism, Cushing, thyroid), Peyronie, drugs (beta-blockers, thiazides, spironolactone, SSRIs, TCAs, opioids, benzodiazepines, alcohol, 5-ARIs,
   alpha-blockers, ADT), hypoxaemia, tobacco; history incl. drugs/herbals, alcohol, pelvic surgery, smoking, DM, HTN; screen depression; examine genitals,
   rectal tone/perineal sensation, pulses; psychogenic suggested by young, abrupt, situational, preserved nocturnal/morning erections; vasculogenic ED may be
   first sign of CVD → cardiovascular evaluation; morning testosterone (confirm low on two mornings; LH, FSH, prolactin), glucose, lipids, thyroid as indicated;
   treat causes, change culprit drugs, lifestyle/weight loss; oral PDE5 inhibitor first line (~70% vs 35% placebo); sildenafil onset 60 min, ~4 h; tadalafil
   60 min, 24–36 h, low-dose daily option also for BPH LUTS; fatty food reduces absorption except tadalafil; NITRATES CONTRAINDICATED; alpha-blocker — lower
   start dose, wait ≥4 h; AEs flushing, headache, dyspepsia, visual change, hearing loss, priapism rare; testosterone only if documented deficiency;
   intracavernosal alprostadil (priapism 1–4%), vacuum device, constriction ring, penile prosthesis; sex therapy for psychogenic ED; Li-SWT investigational).
   NICE NG12 §1.6.2 (consider PSA + DRE in men with ED). NEML 2025: sildenafil not found. PDE5 doses not given in source — marked.
   Covers remaining-list item 'Erectile dysfunction'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ed-adult",
title: "Erectile Dysfunction — Adults",
subtitle: "Common, often the first sign of vascular disease or diabetes: look for heart risk, drugs, low testosterone and depression; PDE5 inhibitors first line — never with nitrates",
age: "Adult", specs: ["uro", "medicine", "endo"],
keywords: ["erectile dysfunction", "ED", "impotence", "sexual dysfunction male", "sildenafil", "tadalafil", "PDE5 inhibitor", "nitrates contraindication", "testosterone deficiency", "hypogonadism", "Peyronie", "vacuum erection device", "alprostadil", "priapism", "performance anxiety"],
related: ["dm-adult", "htn-adult", "angina-adult", "lipids-adult", "depression-adult", "prostate-cancer-adult", "bph-adult", "neuropathy-adult", "pituitary-disorders", "obesity-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ED is the inability to get or keep an erection good enough for sex. It affects a quarter to a third of men aged 45–64 and half of those over 65. Most acquired ED has a physical cause, usually with a psychological component ${r(1)}.</p>
<div class="glance">
<div><h4>Look for</h4><p>Diabetes, hypertension, smoking, lipids, heart disease, culprit drugs, alcohol, depression, low testosterone ${r(1)}.</p></div>
<div><h4>Heart warning</h4><p>Vascular ED can be the first sign of cardiovascular disease — assess CV risk ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Fix causes, lifestyle, oral PDE5 inhibitor; device/injection/implant if needed; sex therapy if psychogenic ${r(1)}.</p></div>
<div><h4>Never</h4><p>PDE5 inhibitor with any nitrate (GTN, ISMN) ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sildenafil and tadalafil were not found on the NEML 2025, so patients usually buy them privately ${r(3)} ${LB.loc()}. Ask about nitrate use before advising them. Men may present with "weakness" or ask for tonics — ask directly and privately ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples " + r(1)], [
["Vascular", "Atherosclerosis, PAD; venous leak (erection not sustained)"],
["Neurological", "Diabetic neuropathy, MS, spinal cord disease, pelvic surgery/radiotherapy (e.g. prostatectomy), stroke"],
["Hormonal", "Hypogonadism, Cushing, thyroid disease, high prolactin"],
["Structural", "Peyronie disease"],
["Drugs", "Beta-blockers, thiazides, spironolactone, SSRIs, tricyclics, opioids, benzodiazepines, alcohol, finasteride, alpha-blockers, prostate cancer hormones"],
["Other", "Smoking, chronic hypoxaemia (COPD), depression, performance anxiety"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Erection", [F.s("Sexual stimulus → nitric oxide in penile nerves/endothelium"), F.a, F.s("cGMP rises → smooth muscle relaxes → inflow"), F.a, F.s("Veins compressed → erection sustained"), F.a, F.e("PDE5 breaks down cGMP — PDE5 inhibitors prolong it")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Testosterone", "Only for documented deficiency (two low morning levels); normalising testosterone may help little " + r(1)],
["Shockwave therapy", "Investigational (AUA) " + r(1)],
["PSA in ED", "NICE: consider PSA + DRE in men with ED " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Primary (never had erections, rare) or secondary (acquired, common) ${r(1)}.</li>
<li>Psychogenic clues: young, sudden onset, situational, normal morning/night erections ${r(1)}.</li>
<li>Organic clues: gradual, constant, no morning erections, vascular risk factors, diabetes ${r(1)}.</li>
<li>Low libido, small testes, gynaecomastia → hypogonadism ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 52-year-old smoker with diabetes (HbA1c 9%) and hypertension on atenolol has 2 years of gradually worsening erections and no morning erections. → Vasculogenic/neuropathic ED: CV risk assessment, diabetes and BP optimisation (consider changing atenolol), stop smoking, morning testosterone, PSA/DRE discussion; PDE5 inhibitor if no nitrates ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Low libido / hypogonadism", "Low desire is the main problem " + P("pituitary-disorders", "Pituitary")],
["Premature ejaculation", "Erection normal, ejaculation early " + LB.exp("STANDARD")],
["Depression", "Low mood, anhedonia " + P("depression-adult", "Depression")],
["Peyronie disease", "Curvature, plaque " + r(1)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>History: onset, morning erections, libido, relationship, drugs (incl. herbal), alcohol, smoking, pelvic surgery/trauma ${r(1)}.</li>
<li>Screen for depression ${r(1)}.</li>
<li>Examine: genitals (testes, plaques), pulses, BP, perineal sensation, rectal tone; DRE (prostate) ${r(1)} ${r(2)}.</li>
<li>Tests: morning testosterone (repeat if low; LH, FSH, prolactin), glucose/HbA1c, lipids; thyroid as indicated; PSA if appropriate ${r(1)} ${r(2)}.</li>
<li>Penile duplex ultrasound — specialist only ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "ED cause and safety check", html: `<div class="calc" data-calc="edcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>First steps ${r(1)}</h3>
<ul>
<li>Treat diabetes, BP, lipids; stop smoking, lose weight, cut alcohol ${P("dm-adult", "Diabetes")} ${P("htn-adult", "Hypertension")}.</li>
<li>Replace a culprit drug where possible (e.g. beta-blocker or thiazide in uncomplicated hypertension) ${LB.exp("SWITCH CHOICE CLINICAL JUDGEMENT")}.</li>
<li>Treat depression; reassure and educate both partners.</li>
</ul>
<h3>PDE5 inhibitors ${r(1)}</h3>
<ul>
<li>${dr("sildenafil")}: works in ~60 min, lasts ~4 h; fatty food slows it. Tadalafil: ~60 min, lasts 24–36 h; daily low dose also helps BPH symptoms.</li>
<li>Response ~70% vs 35% with placebo; sexual stimulation is still needed ${LB.exp("STIMULATION NOTE STANDARD")}.</li>
<li><b>Contraindicated with nitrates</b>; with alpha-blockers (e.g. ${dr("tamsulosin")}) start low and leave ≥4 h gap.</li>
<li>Side effects: flushing, headache, dyspepsia, visual change (blue tinge), hearing loss; rarely priapism.</li>
<li>Dose: per drug library / product label ${LB.exp("DOSES NOT IN SOURCE")}.</li>
</ul>
<h3>Second line ${r(1)}</h3>
<ul><li>Vacuum erection device ± constriction ring; intracavernosal alprostadil (priapism 1–4%); penile prosthesis for severe ED (highest satisfaction).</li><li>Testosterone only for proven deficiency.</li><li>Sex therapy for psychogenic ED.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("sildenafil"), "On-demand ED (and PAH) " + r(1), "Not found"],
["Tadalafil", "On-demand or daily low dose; BPH LUTS " + r(1), "Not found"],
["Alprostadil (intracavernosal)", "Second line (specialist) " + r(1), "Not found"],
["Testosterone", "Documented deficiency only " + r(1), LB.exp("NOT CHECKED")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Angina on nitrates:</b> no PDE5 inhibitor; cardiology advice ${r(1)} ${P("angina-adult", "Angina")}.</li><li><b>After prostate surgery/radiotherapy:</b> nerve injury common ${r(1)} ${P("prostate-cancer-adult", "Prostate cancer")}.</li><li><b>Diabetes:</b> neuropathy + vascular disease ${P("neuropathy-adult", "Neuropathy")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Erection lasting &gt;4 hours after injection or tablet", "Priapism — urological emergency " + r(1) + " " + LB.exp("4-HOUR CUT-OFF STANDARD")],
["Man with chest pain who took sildenafil", "No nitrates — use other anti-anginal treatment " + r(1)],
["ED with new exertional breathlessness", "Cardiovascular evaluation " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Relationship strain, depression; missed cardiovascular disease; treatment-related priapism, hypotension with nitrates/alpha-blockers ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review response after several attempts on adequate dose; reassess CV risk and diabetes control ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Erectile dysfunction", [F.s("History, depression screen, exam, testosterone, glucose, lipids"), F.a, F.s("Treat causes; change culprit drugs; lifestyle; CV risk"), F.a, F.d("On nitrates?"), F.a, F.b([["No", F.s("PDE5 inhibitor")], ["Yes", F.s("Vacuum device / injection / specialist")]]), F.a, F.e("Not working → urology")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing sildenafil without asking about nitrates", "Severe hypotension", "Always ask " + r(1)],
["Treating ED alone", "Missed heart disease/diabetes", "CV risk work-up " + r(1)],
["Testosterone for all", "No benefit if normal", "Measure first " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Absolute contraindication to PDE5 inhibitors?", "Nitrates.")}
${qa("Intern/MO", "Feature suggesting psychogenic ED?", "Normal morning/nocturnal erections, sudden situational onset.")}
${qa("Registrar", "Why assess cardiovascular risk?", "Vasculogenic ED can be the first sign of cardiovascular disease.")}
${qa("Specialist", "Main risk of intracavernosal alprostadil?", "Priapism (1–4%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Erectile dysfunction. Full review Oct 2026 (cites AUA guideline 2018). <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/male-sexual-function-and-dysfunction/erectile-dysfunction" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Suspected cancer: recognition and referral (NG12), recommendation 1.6.2. <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck ED", "<span class='pass'>Read</span>", "Oct 2026"], ["PDE5 doses", "<span class='unv'>Not in source</span>", "Marked"], ["EAU/AUA full text", "<span class='unv'>Not read</span>", "—"]], "qc")}` }
]
});
})();
