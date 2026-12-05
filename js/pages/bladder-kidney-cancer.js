/* Bladder and kidney cancer — warning signs, haematuria work-up, outline of treatment — adults. NEW page (batch N-21, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Bladder cancer' (last updated Feb 2026: usually transitional cell (urothelial) >90%;
   haematuria commonest, irritative voiding symptoms, later obstruction/pain; M:F ~3:1, rises with age; risks: smoking (≥50%), long-term cyclophosphamide,
   chronic irritation (schistosomiasis, chronic catheter, stones), aromatic amines/dyes, rubber, paint, textile; SCC with parasitic infestation/irritation;
   adenocarcinoma; recurrence >40%; spreads to nodes, lungs, liver, bone; anaemia; diagnosis cystoscopy + biopsy, urine cytology, CT urogram or renal US;
   NMIBC (CIS, Ta, T1) 70–80%; T2+ → CT abdomen/pelvis, chest x-ray; treatment: TURBT/fulguration + single post-op instillation of mitomycin C or
   gemcitabine within 24 h; BCG intravesical for CIS/high-grade NMIBC weekly to monthly for 1–3 years; muscle-invasive → radical cystectomy + urinary
   diversion (ileal conduit, neobladder) after cisplatin-based neoadjuvant chemotherapy, or radiation with chemotherapy).
   'Renal cell carcinoma' (last updated Apr 2026: 90–95% of malignant renal tumours; M:F 2:1; 65–74 y; risks: smoking (doubles), obesity, hypertension,
   phenacetin, acquired cystic disease on dialysis, cadmium/asbestos/petroleum, VHL, tuberous sclerosis; renal vein/IVC thrombus; metastases nodes, lungs,
   adrenal, liver, brain, bone; late symptoms: haematuria commonest, flank pain, FUO, mass, weight loss; hypertension; paraneoplastic 20% —
   polycythaemia, anaemia, hypercalcaemia, thrombocytosis; usually incidental on imaging; contrast CT or MRI; biopsy only when it changes management;
   chest x-ray, LFTs, calcium, creatinine; surgery for early disease; systemic therapy for advanced).
   NICE NG12 (read 4 Dec 2026) §1.6.4–1.6.6: ≥45 with unexplained visible haematuria without UTI, or persisting/recurring after treated UTI → suspected
   cancer pathway (bladder and renal); ≥60 with unexplained non-visible haematuria + dysuria or raised WCC → bladder pathway; consider non-urgent referral
   ≥60 with recurrent/persistent unexplained UTI.
   Bhutan STG 2024: haematuria defined in urology symptoms section; no bladder/kidney cancer section (grep). NEML 2025: BCG vaccine listed (vaccine, not
   intravesical product); intravesical agents not checked as NEML items. Schistosomiasis is not known to be endemic in Bhutan — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "bladder-kidney-cancer",
title: "Bladder and Kidney Cancer — Warning Signs",
subtitle: "Painless visible blood in the urine in anyone over 45 is cancer until proven otherwise: treat any UTI, then cystoscopy and kidney imaging — smoking is the main cause",
age: "Adult", specs: ["uro", "onc", "neph"],
keywords: ["bladder cancer", "kidney cancer", "renal cell carcinoma", "RCC", "urothelial carcinoma", "transitional cell carcinoma", "haematuria", "hematuria", "blood in urine", "painless haematuria", "cystoscopy", "CT urogram", "BCG bladder", "TURBT", "cystectomy", "nephrectomy", "renal mass", "Wilms tumour"],
related: ["uti-adult", "stones-adult", "bph-adult", "prostate-cancer-adult", "ckd-adult", "glomerular-adult", "pkd-adult", "dialysis-adult", "cancer-warning-adult", "anaemia-adult", "calcium-adult", "palliative-care"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Bladder cancer (mostly urothelial carcinoma) and renal cell carcinoma both usually show themselves through haematuria. Smoking causes at least half of bladder cancers and doubles the risk of kidney cancer ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Painless visible haematuria; haematuria that persists after a treated UTI; flank mass/pain; unexplained anaemia, fever, high calcium or polycythaemia ${r(1)} ${r(2)}.</p></div>
<div><h4>Refer urgently</h4><p>Age ≥45 with unexplained visible haematuria (NICE) ${r(3)}.</p></div>
<div><h4>Tests</h4><p>Urine (culture, cytology), creatinine, ultrasound/CT urogram, cystoscopy ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Bladder: TURBT ± intravesical BCG/chemo; cystectomy if muscle-invasive. Kidney: nephrectomy if localised ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No bladder or kidney cancer section in the STG 2024 ${r(4)}. Ultrasound is widely available; cystoscopy and CT are at JDWNRH and regional referral hospitals; definitive surgery and systemic therapy may require referral abroad ${LB.loc()}. Do not repeatedly treat haematuria as UTI without a culture ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and risk factors", html: `
${tbl(["Cancer", "Features"], [
["Bladder — urothelial (&gt;90%)", "Papillary (superficial) or sessile (invasive); recurs in &gt;40% " + r(1)],
["Bladder — squamous", "Chronic irritation: long-term catheter, stones, schistosomiasis " + r(1) + " " + LB.exp("SCHISTOSOMIASIS NOT ENDEMIC IN BHUTAN")],
["Renal cell carcinoma", "90–95% of kidney cancers; 65–74 y; M:F 2:1 " + r(2)],
["Wilms tumour", "Children " + r(2)],
["Risk — bladder", "Smoking (≥50%), cyclophosphamide, aromatic amines/dyes, rubber, paint, textile work " + r(1)],
["Risk — kidney", "Smoking, obesity, hypertension, dialysis (acquired cysts), phenacetin, cadmium/asbestos, VHL, tuberous sclerosis " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("From exposure to spread", [F.s("Carcinogens excreted in urine bathe the urothelium (bladder)"), F.a, F.s("Field change → multifocal, recurrent tumours"), F.a, F.s("Invasion: mucosa (Ta/Tis) → lamina propria (T1) → muscle (T2+)"), F.a, F.e("Nodes, lungs, liver, bone; RCC may grow into renal vein/IVC")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Non-visible haematuria", "NICE: bladder pathway if ≥60 with dysuria or raised WCC " + r(3) + "; Merck: risk-stratified work-up " + r(1)],
["Recurrent UTI in older adults", "NICE: consider non-urgent referral ≥60 " + r(3)],
["Kidney mass biopsy", "Only when it changes treatment " + r(2)],
["Muscle-invasive bladder cancer", "Cystectomy after cisplatin neoadjuvant chemo, or bladder-sparing chemoradiation " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Bladder: painless visible or microscopic haematuria; frequency, urgency, dysuria; anaemia; pelvic pain/mass when advanced ${r(1)}.</li>
<li>Kidney: often none (incidental); haematuria, flank pain, palpable mass, fever of unknown origin, weight loss, early satiety; hypertension; left varicocele from renal vein involvement ${r(2)} ${LB.exp("VARICOCELE NOT IN SOURCE")}.</li>
<li>Paraneoplastic (RCC, 20%): polycythaemia or anaemia, hypercalcaemia, thrombocytosis, cachexia ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 64-year-old former painter who smoked for 40 years passes red urine without pain on three occasions; urine culture is negative. → Unexplained visible haematuria at ≥45: urgent urology — ultrasound/CT urogram, cystoscopy, urine cytology ${r(1)} ${r(3)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis of haematuria", html: `
${tbl(["Cause", "Clue"], [
["UTI", "Dysuria, positive culture, clears with treatment " + P("uti-adult", "UTI")],
["Stones", "Colicky loin pain " + P("stones-adult", "Stones")],
["BPH / prostate cancer", "Older man, LUTS " + P("bph-adult", "BPH") + ", " + P("prostate-cancer-adult", "Prostate cancer")],
["Glomerulonephritis", "Proteinuria, red cell casts, oedema, high BP " + P("glomerular-adult", "Glomerular disease")],
["Polycystic kidneys", "Family history, bilateral masses " + P("pkd-adult", "PKD")],
["Anticoagulants", "Still investigate — they unmask lesions " + LB.exp("NOT IN SOURCE")],
["Red urine without RBCs", "Beetroot, rifampicin, myoglobin " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Urine dipstick and microscopy, culture; creatinine, FBC ${r(1)} ${r(2)}.</li>
<li>Imaging: renal ultrasound or CT urogram (risk-stratified) ${r(1)}; contrast CT/MRI for a renal mass ${r(2)}.</li>
<li>Cystoscopy with biopsy/resection + urine cytology for bladder ${r(1)}.</li>
<li>Staging: muscle-invasive bladder → CT abdomen/pelvis, chest x-ray; RCC → chest x-ray, LFTs, calcium; bone scan if ALP high ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Haematuria referral check", html: `<div class="calc" data-calc="haemcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Bladder cancer ${r(1)}</h3>
<ul>
<li>Non-muscle-invasive (CIS, Ta, T1 — 70–80%): complete transurethral resection; single intravesical mitomycin C or gemcitabine within 24 h; repeat resection in 4–8 weeks if needed.</li>
<li>High-grade/CIS: intravesical BCG weekly to monthly for 1–3 years, or early cystectomy.</li>
<li>Muscle-invasive (≥T2): radical cystectomy + urinary diversion (ileal conduit or neobladder) after cisplatin-based neoadjuvant chemotherapy; or radiation with chemotherapy.</li>
<li>Stop smoking — reduces recurrence ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
<h3>Kidney cancer ${r(2)}</h3>
<ul>
<li>Localised: radical or partial (nephron-sparing) nephrectomy.</li>
<li>Advanced: systemic therapy (targeted/immunotherapy), trials or palliation ${P("palliative-care", "Palliative care")}.</li>
<li>Treat hypercalcaemia if present ${P("calcium-adult", "Calcium")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Agent", "Use", "Availability"], [
["BCG (intravesical)", "High-grade NMIBC/CIS " + r(1), "BCG vaccine on NEML is not the intravesical product " + r(5)],
["Mitomycin C / gemcitabine (intravesical)", "Single post-TURBT instillation " + r(1), LB.exp("NEML NOT CHECKED")],
["Cisplatin-based chemotherapy", "Neoadjuvant for muscle-invasive " + r(1), "Specialist"],
[dr("paracetamol"), "Pain", "Listed " + r(5)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Dialysis patients:</b> acquired cystic disease raises RCC risk ${r(2)} ${P("dialysis-adult", "Dialysis")}.</li>
<li><b>Women:</b> haematuria is often attributed to UTI — get a culture; persisting haematuria after treated UTI → refer ${r(3)}.</li>
<li><b>Children:</b> abdominal mass = Wilms tumour until proven otherwise ${r(2)} ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Long-term catheter users:</b> squamous bladder cancer risk ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Haematuria on warfarin", "Check INR, but still investigate fully " + LB.exp("NOT IN SOURCE")],
["Clot retention", "3-way catheter, bladder washout, urgent urology " + LB.exp("NOT IN SOURCE")],
["Incidental renal mass on ultrasound", "Contrast CT/MRI; urology " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Anaemia, clot retention, ureteric obstruction and kidney failure, metastases (nodes, lungs, liver, bone, brain), hypercalcaemia, IVC thrombus; BCG cystitis; stoma problems after cystectomy ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Bladder: regular surveillance cystoscopy — recurrence in &gt;40% ${r(1)}.</li><li>Kidney: imaging surveillance after nephrectomy; monitor renal function and BP ${LB.exp("SCHEDULE NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Haematuria", [F.s("Urine culture; treat UTI if present"), F.a, F.d("Visible, unexplained (or persists after UTI) and age ≥45?"), F.a, F.b([["Yes", F.s("Urgent urology: imaging + cystoscopy + cytology")], ["No", F.s("Non-visible: ≥60 + dysuria/raised WCC → urgent; else renal causes (BP, protein, creatinine)")]]), F.a, F.e("Tumour → stage → TURBT / nephrectomy / oncology")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics for haematuria without culture", "Delayed cancer diagnosis", "Culture; refer if persists " + r(3)],
["Ultrasound alone 'normal' → discharge", "Bladder tumours can be missed", "Cystoscopy for visible haematuria " + r(1)],
["Ignoring unexplained fever/high calcium", "Paraneoplastic RCC", "Image the kidneys " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest presentation of bladder cancer?", "Painless haematuria.")}
${qa("Intern/MO", "Biggest modifiable risk factor for bladder cancer?", "Smoking.")}
${qa("Registrar", "NICE criteria for urgent referral with visible haematuria?", "Age ≥45, unexplained, without UTI or persisting after treated UTI.")}
${qa("Specialist", "Name three paraneoplastic features of RCC.", "Polycythaemia, hypercalcaemia, thrombocytosis (also anaemia, fever).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Bladder cancer. Last updated Feb 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/genitourinary-cancer/bladder-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Renal cell carcinoma. Last updated Apr 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/genitourinary-cancer/renal-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE NG12. Suspected cancer: recognition and referral, §1.6 Urological cancers (2015). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (urology symptoms).</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck bladder + RCC", "<span class='pass'>Read</span>", "2026"], ["NICE NG12 §1.6", "<span class='pass'>Read</span>", "Referral ages"], ["Bhutan STG", "<span class='unv'>No section</span>", "Symptom definition only"], ["Chemotherapy doses", "<span class='unv'>Not given</span>", "Specialist only"]], "qc")}` }
]
});
})();
