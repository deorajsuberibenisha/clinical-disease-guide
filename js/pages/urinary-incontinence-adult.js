/* Urinary incontinence in adults — stress, urge (overactive bladder), mixed, overflow, functional. NEW page (batch N-27, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Urinary incontinence in adults' (full review Mar 2026, last updated Oct 2026: ~37% of older
   women, ~15% older men; types urge (commonest in older adults), stress (2nd in women; post-prostatectomy in men), overflow (2nd in men), functional,
   mixed; DIAPPERS transient causes; sudden onset + low back pain → cord/cauda compression; ask every adult 'Do you ever leak urine?'; 48–72 h voiding
   diary; PVR <50 mL normal, <100 mL acceptable >65 y, >100 mL suggests detrusor underactivity/obstruction; urinalysis, culture, creatinine/eGFR; cough
   stress test sensitivity 88%, specificity 77%; peak flow <12 mL/s with ≥200 mL voided → obstruction/underactivity; fluids 1500–2000 mL/day, limit 3–4 h
   before bed, avoid caffeine; timed voiding 2–3 h → 3–4 h, prompted voiding 2-hourly for cognitive impairment; Kegel 10 s contract/10 s relax 10–15×
   3×/day — 8 wk improves 70% stress, 40% mixed; urge: bladder training lengthening intervals 30 min every 3 days, antimuscarinics (oxybutynin, tolterodine,
   solifenacin, darifenacin, trospium) supplement not replace, beta-3 agonists (mirabegron, vibegron), botulinum toxin, sacral/tibial nerve stimulation;
   exclude retention before antimuscarinic; stress: weight loss, vaginal estrogen if atrophic, duloxetine, slings/bulking/colposuspension, pessary;
   overflow: treat obstruction (alpha-blocker, 5-ARI), intermittent self-catheterisation, double voiding, Credé; medication table without doses).
   NICE NG123 (2019) Recommendations read: categorise stress/mixed/urgency and treat predominant symptom; urine dipstick all; PVR by bladder scan if voiding
   symptoms or recurrent UTI; bladder diary ≥3 days; caffeine reduction; modify high/low fluid intake; lose weight if BMI >30; supervised pelvic floor
   training ≥3 months first line for stress/mixed, ≥8 contractions 3×/day; bladder training ≥6 weeks first line for urgency/mixed; anticholinergic with
   lowest acquisition cost; no IR oxybutynin in frail older women; no flavoxate/propantheline/imipramine; mirabegron/vibegron if anticholinergic
   unsuitable; transdermal if oral not tolerated; desmopressin for nocturia (avoid >65 y with CVD/HTN); duloxetine not first line; no systemic HRT.
   Bhutan STG 2024: incontinence defined in urology symptom glossary only. NEML 2025: oxybutynin 2.5 mg tablet (supplied to DH with specialist),
   tamsulosin 0.4 mg. Antimuscarinic doses: NOT stated in either source read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "urinary-incontinence-adult",
title: "Urinary Incontinence — Adults",
subtitle: "Ask every adult 'Do you ever leak urine?'; find the type (stress, urge, mixed, overflow, functional), look for reversible causes (DIAPPERS), check residual urine — then pelvic floor training or bladder training first, medicines second",
age: "Adults", specs: ["uro", "obg", "medicine", "rehab"],
keywords: ["urinary incontinence", "stress incontinence", "urge incontinence", "overactive bladder", "mixed incontinence", "overflow incontinence", "functional incontinence", "leaking urine", "pelvic floor exercises", "Kegel", "bladder training", "oxybutynin", "mirabegron", "post-void residual", "bladder diary", "DIAPPERS", "nocturia"],
related: ["prolapse-adult", "bph-adult", "uti-adult", "older-people-health", "dementia-adult", "stroke-rehab", "cord-compression-adult", "menopause-adult", "pressure-ulcer", "dm-adult", "neural-tube-defects", "enuresis-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Involuntary loss of urine — very common (about 37% of older women, 15% of older men), under-reported and often treatable ${r(1)}.</p>
<div class="glance">
<div><h4>Ask</h4><p>"Do you ever leak urine?" — patients rarely volunteer it ${r(1)}.</p></div>
<div><h4>Type</h4><p>Stress (cough/sneeze), urge (sudden need), mixed, overflow (dribbling, full bladder), functional (mobility/cognition) ${r(1)}.</p></div>
<div><h4>Check</h4><p>Urine dipstick, bladder diary ≥3 days, post-void residual if voiding symptoms ${r(1)} ${r(2)}.</p></div>
<div><h4>First line</h4><p>Pelvic floor training ≥3 months (stress/mixed); bladder training ≥6 weeks (urge) ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG defines incontinence only in its symptom glossary ${r(3)}. NEML: oxybutynin 2.5 mg (supplied to district hospitals with a specialist) and tamsulosin 0.4 mg ${r(4)}. Many women after multiple home deliveries never mention leakage — ask at every NCD, ANC follow-up and older-person visit ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features " + r(1)], [
["Urge (overactive bladder)", "Sudden irrepressible urge, moderate–large leak; nocturia; commonest in older adults; worsened by diuretics, atrophic vaginitis"],
["Stress", "Small leaks with cough, sneeze, laugh, lifting; after childbirth, menopause, obesity; men after radical prostatectomy"],
["Mixed", "Urge + stress (commonest combination) — treat the predominant one first " + r(2)],
["Overflow", "Dribbling from an over-full bladder; BPH, stricture, neuropathy, anticholinergics, opioids; 2nd commonest in men"],
["Functional", "Cannot reach or recognise the toilet: dementia, stroke, immobility, distant toilet"]
])}
<h3>Transient causes — DIAPPERS ${r(1)}</h3>
<p><b>D</b>elirium · <b>I</b>nfection (UTI) · <b>A</b>trophic urethritis/vaginitis · <b>P</b>harmaceuticals (diuretics, sedatives, anticholinergics, alpha-agents) · <b>P</b>sychiatric (depression) · <b>E</b>xcess urine (hyperglycaemia, hypercalcaemia) · <b>R</b>estricted mobility · <b>S</b>tool impaction.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
${tbl(["Mechanism", "Result " + r(1)], [
["Outlet incompetence", "Weak pelvic floor/endopelvic fascia → urethral hypermobility → stress incontinence"],
["Detrusor overactivity", "Involuntary bladder contractions (idiopathic, stroke, dementia, obstruction) → urge"],
["Outlet obstruction", "BPH, cancer, stricture, faecal impaction, cystocele → overdistension → overflow"],
["Detrusor underactivity", "Cord/nerve-root injury, neuropathy (diabetes), drugs → retention → overflow"],
["Detrusor–sphincter dyssynergia", "Spinal cord lesions → high pressure, hydronephrosis, CKD"]
])}
<p>Ageing: smaller capacity, more involuntary contractions, larger residual (up to ~100 mL); oestrogen loss thins the urethra ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Imipramine", "Merck lists it for mixed incontinence/nocturia " + r(1) + "; NICE: do not offer " + r(2)],
["Duloxetine for stress incontinence", "Merck lists it " + r(1) + "; NICE: not first line, second line only if surgery unwanted/unsuitable " + r(2)],
["Pelvic floor regimen", "Merck: 10 s squeeze/10 s rest × 10–15, three times daily " + r(1) + "; NICE: ≥8 contractions three times daily, supervised ≥3 months " + r(2)],
["Oxybutynin in older people", "Merck: most effective but anticholinergic effects " + r(1) + "; NICE: avoid immediate-release in frail older women " + r(2)]
])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Pattern, volume (drops/small/soaking), triggers, nocturia, voiding symptoms (hesitancy, poor stream, incomplete emptying), bowels, drugs, deliveries, pelvic surgery, back pain ${r(1)}.</li>
<li><b>Sudden onset with low back pain or saddle numbness → cord/cauda equina compression</b> ${r(1)} ${P("cord-compression-adult", "Cord compression")}.</li>
<li>Neurological: cognition, gait, neuropathy, orthostatic BP, perineal sensation, anal tone, anal wink ${r(1)}.</li>
<li>Pelvic (women): atrophic vaginitis, prolapse (cystocele/rectocele), urethral hypermobility on cough; confirm pelvic floor contraction digitally ${r(1)} ${r(2)} ${P("prolapse-adult", "Prolapse")}.</li>
<li>Rectal: impaction, prostate ${r(1)}.</li>
<li>Cough stress test with full bladder: immediate leak = stress; delayed/persistent leak = detrusor overactivity ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 52-year-old mother of five leaks a little when she coughs, laughs or carries water; no urgency, dipstick normal, good pelvic floor squeeze on examination. → Stress incontinence: supervised pelvic floor training 3 months, weight loss if BMI &gt;30, treat chronic cough ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["UTI", "Dysuria, frequency, new urgency; dipstick leucocytes + nitrites " + r(2) + " " + P("uti-adult", "UTI")],
["Chronic retention (overflow)", "Large PVR, palpable bladder, men with BPH " + P("bph-adult", "BPH")],
["Vesicovaginal fistula", "Continuous leak day and night after obstructed labour or surgery " + LB.exp("NOT IN SOURCE")],
["Polyuria", "Diabetes, hypercalcaemia, diuretics " + r(1) + " " + P("dm-adult", "Diabetes")],
["Bladder cancer/stone", "Haematuria, recurrent UTI — refer " + r(2) + " " + P("bladder-kidney-cancer", "Bladder cancer")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Urine dipstick in all; culture if symptomatic UTI ${r(1)} ${r(2)}.</li>
<li>Creatinine/eGFR; glucose, calcium if polyuria; B12 if neuropathy ${r(1)}.</li>
<li><b>Post-void residual</b> (bladder scan preferred to catheter): &lt;50 mL normal; &lt;100 mL acceptable over 65; &gt;100 mL suggests underactivity or obstruction ${r(1)} ${r(2)}. Exclude retention before starting an antimuscarinic ${r(1)}.</li>
<li>Bladder diary 3 days (Merck 48–72 h): times, volumes, leaks, drinks ${r(1)} ${r(2)}.</li>
<li>Urodynamics only if diagnosis unclear or before surgery ${r(1)}.</li>
<li>Haematuria or recurrent unexplained UTI → suspected cancer pathway ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Type and first-line plan", html: `<div class="calc" data-calc="incontcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All types ${r(1)} ${r(2)}</h3>
<ul>
<li>Treat DIAPPERS causes; review diuretic timing, sedatives, anticholinergics.</li>
<li>Fluids 1.5–2 L/day (not too little — concentrated urine irritates); reduce 3–4 h before bed; cut caffeine; lose weight if BMI &gt;30; treat constipation and chronic cough.</li>
<li>Commode near bed, clear path to toilet; pads only as a supplement, changed often (skin, UTI) ${P("pressure-ulcer", "Pressure injuries")}.</li>
</ul>
<h3>Stress incontinence</h3>
<ul>
<li>Supervised pelvic floor muscle training ≥3 months, ≥8 contractions three times a day ${r(2)}; Merck: 10-second squeeze, 10-second rest, 10–15 times, three times daily — 70% improve in 8 weeks ${r(1)}.</li>
<li>Vaginal oestrogen (estradiol) if atrophic urethritis ${r(1)}; no systemic HRT for incontinence ${r(2)}.</li>
<li>Pessary or occlusive device if surgery unsuitable ${r(1)}.</li>
<li>Surgery (sling, colposuspension, bulking agent; artificial sphincter in men) when conservative treatment fails ${r(1)}. duloxetine only second line if surgery unwanted ${r(2)}.</li>
</ul>
<h3>Urge incontinence / overactive bladder</h3>
<ul>
<li>Bladder training ≥6 weeks: void by the clock, lengthen interval by ~30 min every 3 days; urge suppression (stand still, squeeze pelvic floor) ${r(1)} ${r(2)}.</li>
<li>Then an antimuscarinic — lowest-cost option (oxybutynin on NEML) ${r(2)} ${r(4)}; avoid immediate-release oxybutynin in frail older people ${r(2)}; consider anticholinergic burden in dementia ${r(2)}.</li>
<li>mirabegron if antimuscarinics unsuitable or ineffective (raises BP) ${r(1)} ${r(2)}.</li>
<li>Refractory: botulinum toxin, sacral or tibial nerve stimulation — specialist ${r(1)}.</li>
</ul>
<h3>Overflow incontinence ${r(1)}</h3>
<ul><li>Obstruction in men: ${dr("tamsulosin")} ± ${dr("finasteride")}; stricture dilatation ${P("urethral-stricture", "Urethral stricture")}.</li><li>Underactive detrusor: clean intermittent self-catheterisation; double voiding; Credé; indwelling catheter only if no alternative.</li></ul>
<h3>Functional incontinence ${r(1)}</h3>
<ul><li>Prompted voiding every 2 h for cognitive impairment; mobility aids; toilet access ${P("dementia-adult", "Dementia")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Cautions"], [
["Oxybutynin", "Urge/OAB; most effective antimuscarinic " + r(1), "Dry mouth, constipation, confusion; avoid IR in frail older " + r(2) + "; dose " + LB.exp("NOT IN SOURCES READ")],
["Tolterodine, solifenacin, trospium, darifenacin", "Urge/OAB alternatives " + r(1), "Similar anticholinergic effects; choose lowest cost " + r(2)],
["Mirabegron", "OAB if antimuscarinic unsuitable " + r(1) + " " + r(2), "May raise BP"],
["Estradiol" + " vaginal", "Atrophic urethritis/vaginitis " + r(1), "—"],
["Duloxetine", "Stress, second line " + r(2), "Nausea; withdrawal"],
[dr("tamsulosin"), "Men with outlet obstruction " + r(1), "Postural hypotension"],
[dr("desmopressin"), "Troublesome nocturia " + r(2), "Hyponatraemia; avoid &gt;65 y with CVD/HTN " + r(2)]
])}
<p class="small">Do not offer flavoxate, propantheline or imipramine (NICE) ${r(2)}. Merck's medication table gives no doses; check the formulary entry before prescribing ${LB.exp("DOSES")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> anticholinergic burden → confusion, falls; prefer behavioural measures; urgency raises fall risk ${r(1)} ${P("older-people-health", "Older people")}.</li>
<li><b>After childbirth:</b> pelvic floor training ${r(2)}.</li>
<li><b>Men after prostatectomy:</b> stress incontinence; pelvic floor training, artificial sphincter ${r(1)}.</li>
<li><b>Neurological disease (stroke, MS, SCI, spina bifida):</b> specialist bladder management; self-catheterisation ${r(1)} ${P("stroke-rehab", "Stroke rehab")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Old man 'incontinent' with dribbling day and night", "Check PVR/palpable bladder — chronic retention with overflow; catheter, creatinine, treat BPH " + r(1)],
["New incontinence with back pain and leg weakness", "Emergency: cord/cauda compression — MRI, surgery " + r(1)],
["Bed-bound woman with dementia, wet every night", "Prompted voiding by day, commode, skin care, check impaction and UTI; avoid oxybutynin IR " + r(1) + " " + r(2)],
["Woman ashamed to discuss leaking", "Normalise, private examination, explain cure rates with exercises " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Skin maceration and pressure ulcers, UTIs, falls and fractures (urgency), depression, isolation, carer strain and institutionalisation ${r(1)}. Detrusor–sphincter dyssynergia can cause hydronephrosis and CKD ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review pelvic floor training at 3 months ${r(2)}; bladder training at 6 weeks ${r(2)}; drug response and side effects at ~4 weeks ${LB.exp("INTERVAL")}.</li><li>Recheck PVR after starting antimuscarinic in men or if voiding symptoms ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Adult who leaks urine", [F.d("Red flags? (back pain + neuro signs, haematuria, retention)"), F.a, F.b([["Yes", F.e("Urgent: MRI / cancer pathway / catheter")], ["No", F.s("Dipstick, diary, DIAPPERS, PVR if voiding symptoms")]]), F.a, F.d("Predominant type"), F.a, F.b([["Stress", F.s("Pelvic floor training ≥3 mo → surgery")], ["Urge", F.s("Bladder training ≥6 wk → antimuscarinic → mirabegron")]]), F.a, F.e("Overflow: relieve obstruction / self-catheterise · Functional: prompted voiding, access")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Starting oxybutynin without checking residual", "Precipitates retention", "PVR first " + r(1)],
["Restricting all fluids", "Concentrated urine irritates the bladder", "1.5–2 L/day, less in the evening " + r(1)],
["Pads as the only plan", "Skin breakdown, UTIs; misses cure", "Treat the type " + r(1)],
["Assuming long-standing = irreversible", "Many are treatable", "Full evaluation " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "What does DIAPPERS stand for?", "Delirium, Infection, Atrophic urethritis/vaginitis, Pharmaceuticals, Psychiatric, Excess urine output, Restricted mobility, Stool impaction.")}
${qa("Intern/MO", "First-line treatment for stress incontinence in women?", "Supervised pelvic floor muscle training for at least 3 months.")}
${qa("Registrar", "Post-void residual above which detrusor underactivity/obstruction is suggested?", "More than 100 mL (normal <50 mL; <100 mL acceptable over 65).")}
${qa("Specialist", "Medicines NICE says not to offer for incontinence/OAB?", "Flavoxate, propantheline, imipramine; also no systemic HRT; no IR oxybutynin in frail older women.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Urinary incontinence in adults. Full review Mar 2026, last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/voiding-disorders/urinary-incontinence-in-adults" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Urinary incontinence and pelvic organ prolapse in women: management (NG123), 2019. <a href="https://www.nice.org.uk/guidance/ng123/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — urology symptom definitions.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck adult incontinence", "<span class='pass'>Read</span>", "Oct 2026"], ["NICE NG123", "<span class='pass'>Read</span>", "Women only; men from Merck"], ["Antimuscarinic doses", "<span class='unv'>Not read</span>", "Neither source gives doses — see formulary"], ["Male LUTS guideline (NICE CG97)", "<span class='unv'>Not read</span>", "Merck only for men"], ["Bhutan protocol", "<span class='unv'>None</span>", "Glossary only"]], "qc")}` }
]
});
})();
