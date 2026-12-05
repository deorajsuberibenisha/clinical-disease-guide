/* Interstitial cystitis / bladder pain syndrome — adults (mainly women).
   NEW page (batch N-46, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Interstitial Cystitis (Shenot; Full Review Mar 2026): noninfectious
   bladder inflammation → suprapubic, pelvic and abdominal pain, frequency, urgency with incontinence; diagnosis by history and exclusion;
   most improve, cure rare; 90% women (demographic patterns may reflect access/referral); cause unknown — loss of protective urothelial
   mucin, urinary potassium penetrating the wall, sensory nerve activation, smooth muscle damage; mast cells may mediate; initially
   asymptomatic, worsens over years; suprapubic/pelvic pressure or pain with frequency (up to 60/day) or urgency; worse as bladder fills,
   relieved by voiding; flares with ovulation, menstruation, seasonal allergy, stress, intercourse; high-potassium foods (citrus,
   chocolate, caffeinated drinks, tomatoes), tobacco, alcohol, spicy food; scarring lowers compliance and capacity; exclude UTI, PID,
   chronic prostatitis/prostatodynia, diverticulitis with urinalysis and culture; baseline symptom scale — GUPI, Interstitial Cystitis
   Symptom Index, VAS; cystoscopy not needed in uncomplicated cases, consider if unclear; may show Hunner ulcers — biopsy needed to
   exclude bladder cancer; urodynamics if outlet obstruction suspected or non-responders; treatment multimodal and individualised —
   education, trigger avoidance, stress management, manual physical therapy (massage, trigger point release) for pelvic floor tenderness;
   Kegel/pelvic floor strengthening NOT recommended; oral amitriptyline (superior to placebo; sedation, nausea), pentosan polysulfate
   (2–4 months to work; macular damage — ophthalmic history before and periodic retinal exams), cimetidine, hydroxyzine; no drug superior;
   NSAIDs; intravesical 15 mL pentosan + heparin + lidocaine for oral non-responders; DMSO retained 15 min; hyaluronic acid under study;
   hydrodistention, Hunner ulcer resection, S3 sacral nerve stimulation; surgery (partial cystectomy, augmentation, neobladder, diversion)
   only for intolerable refractory pain — outcome unpredictable.
   Bhutan STG 2024: no interstitial cystitis section (grep 6 Dec 2026). NEML 2025: amitriptyline, hydroxyzine 25 mg, ibuprofen,
   paracetamol listed; pentosan, cimetidine, DMSO not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "interstitial-cystitis",
title: "Interstitial Cystitis / Bladder Pain Syndrome",
subtitle: "Bladder pain that builds as the bladder fills and eases after voiding, frequency up to 60 times a day, cultures always negative — exclude infection and cancer, then treat in layers: diet and education, amitriptyline, bladder instillations",
age: "Adult", specs: ["uro", "obg", "medicine"],
keywords: ["interstitial cystitis", "bladder pain syndrome", "painful bladder syndrome", "IC/BPS", "chronic pelvic pain", "Hunner ulcer", "Hunner lesion", "sterile cystitis", "urinary frequency urgency pain", "culture-negative cystitis", "pentosan polysulfate", "DMSO instillation", "hydrodistention", "amitriptyline bladder", "GUPI", "interstitial cystitis symptom index", "bladder diet potassium"],
related: ["uti-adult", "pid-adult", "endometriosis-dysmenorrhoea", "ibs-adult", "fibromyalgia-adult", "bladder-kidney-cancer", "stones-adult", "mastocytosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Suprapubic/pelvic pain or pressure that worsens as the bladder fills and eases with voiding; frequency (up to 60/day), urgency; flares with menses, intercourse, stress, citrus, coffee, chocolate, tomatoes, alcohol, spice ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>UTI (urinalysis + culture), PID, chronic prostatitis, diverticulitis; cystoscopy if unclear; biopsy any Hunner ulcer to exclude cancer ${r(1)}.</p></div>
<div><h4>Measure</h4><p>Baseline symptom score: GUPI, Interstitial Cystitis Symptom Index or a 0–10 visual analogue scale ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Education + trigger avoidance + stress management + pelvic-floor <b>relaxation</b> therapy; then ${dr("amitriptyline")}, pentosan, cimetidine or hydroxyzine; instillations; procedures; surgery last ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on interstitial cystitis ${r(2)}. These patients often receive repeated antibiotic courses for "UTI" with negative cultures — send a culture before each course ${r(1)} ${LB.loc()} ${P("uti-adult", "UTI")}. NEML 2025 lists ${dr("amitriptyline")}, hydroxyzine 25 mg, ${dr("ibuprofen")} and ${dr("paracetamol")}; pentosan, cimetidine and DMSO were not found ${r(3)}. Cystoscopy and instillations are done at referral hospitals ${LB.exp("CYSTOSCOPY ACCESS BHUTAN")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Definition", "Noninfectious bladder inflammation causing pain (suprapubic, pelvic, abdominal), frequency and urgency, sometimes incontinence " + r(1)],
["Who", "About 90% women; true incidence unknown and probably higher than thought; may underlie some chronic pelvic pain " + r(1)],
["Course", "Initially silent, worsens over years; most improve with treatment; cure is rare " + r(1)],
["Subtype", "Hunner (ulcer) lesions seen at cystoscopy in some " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Cause unknown. Proposed: loss of the protective mucin (glycosaminoglycan) layer of the urothelium lets urinary potassium and other solutes into the bladder wall, activating sensory nerves and damaging smooth muscle; mast cells may contribute. Scarring later reduces bladder compliance and capacity, worsening frequency and urgency ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Routine cystoscopy", "Not needed in uncomplicated cases; consider if diagnosis unclear " + r(1)],
["Pelvic floor exercises", "Kegel strengthening NOT recommended; manual therapy (massage, trigger-point release) helps if pelvic floor is tender " + r(1)],
["Pentosan polysulfate", "Mechanism unproven; slow (2–4 months); risk of macular damage — eye history and periodic retinal checks " + r(1)],
["Best oral drug", "None superior; choose by tolerance, preference, comorbidities; amitriptyline has placebo-controlled benefit " + r(1)],
["Sex distribution", "90% women — may partly reflect access and referral patterns " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Suprapubic and pelvic pressure or pain; abdominal pain ${r(1)}.</li>
<li>Frequency (up to 60 times/day), urgency, sometimes incontinence ${r(1)}.</li>
<li>Pain worse as the bladder fills, better after voiding ${r(1)}.</li>
<li>Flares: ovulation, menstruation, seasonal allergies, physical or emotional stress, intercourse ${r(1)}.</li>
<li>Food/drink triggers: high-potassium foods (citrus, chocolate, caffeinated drinks, tomatoes), tobacco, alcohol, spicy food ${r(1)}.</li>
<li>Examination may show pelvic floor muscle tenderness ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Urinary tract infection", "Positive culture; responds to antibiotics " + r(1) + " " + P("uti-adult", "UTI")],
["Pelvic inflammatory disease", "Cervical motion tenderness, discharge, fever " + r(1) + " " + P("pid-adult", "PID")],
["Chronic prostatitis / prostatodynia (men)", "Perineal pain, prostate findings " + r(1)],
["Diverticulitis", "Left iliac fossa pain, fever, bowel change " + r(1)],
["Bladder cancer / carcinoma in situ", "Haematuria, smoker, older; biopsy of any lesion " + r(1) + " " + LB.exp("HAEMATURIA RED FLAG IC") + " " + P("bladder-kidney-cancer", "Bladder cancer")],
["Bladder or lower ureteric stone", "Colic, haematuria; imaging " + LB.exp("STONE VS IC") + " " + P("stones-adult", "Stones")],
["Endometriosis", "Cyclical pain, dysmenorrhoea, dyspareunia " + LB.exp("ENDOMETRIOSIS OVERLAP IC") + " " + P("endometriosis-dysmenorrhoea", "Endometriosis")],
["Overactive bladder", "Urgency without pain " + LB.exp("OAB VS IC")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Urinalysis and urine culture</b> (repeat in flares) ${r(1)}.</li>
<li>Pelvic examination / prostate assessment as relevant to exclude PID or prostatitis ${r(1)}.</li>
<li><b>Symptom score at baseline</b> (GUPI, IC Symptom Index, VAS) to track treatment ${r(1)}.</li>
<li><b>Cystoscopy ± biopsy</b> if diagnosis unclear: excludes mimics; may show Hunner ulcers, which must be biopsied to exclude cancer ${r(1)}.</li>
<li><b>Urodynamics</b> only if outlet obstruction suspected or no response to treatment ${r(1)}.</li>
<li>Before pentosan: eye history; periodic retinal examination ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Bladder pain syndrome step planner", html: `<div class="calc" data-calc="icplan"></div>` },

{ id: "manage", title: "Management", html: `
<p>Multimodal and individualised; most improve, few are cured ${r(1)}.</p>
<h4>Step 1 — everyone</h4>
<ul>
<li>Education about normal bladder function and what is known and unknown about IC ${r(1)}.</li>
<li>Avoid triggers: tobacco, alcohol, high-potassium foods, spicy food ${r(1)}.</li>
<li>Stress management and coping strategies ${r(1)}.</li>
<li>Manual physical therapy (massage, trigger-point release) if pelvic floor tender; <b>no Kegel strengthening</b> ${r(1)}.</li>
</ul>
<h4>Step 2 — oral medicines</h4>
<ul>
<li>${dr("amitriptyline")} — proven better than placebo; sedation and nausea limit use ${r(1)} ${LB.exp("AMITRIPTYLINE IC DOSE")}.</li>
<li>Pentosan polysulfate sodium — 2–4 months to work; eye checks for maculopathy ${r(1)}.</li>
<li>Cimetidine (H2 blocker) or hydroxyzine (antihistamine) — mast-cell/histamine route ${r(1)}.</li>
<li>NSAIDs (e.g. ${dr("ibuprofen")}) at standard doses for pain ${r(1)}.</li>
</ul>
<h4>Step 3 — bladder instillations</h4>
<ul>
<li>15 mL of pentosan + heparin + lidocaine if oral treatment fails ${r(1)}.</li>
<li>Dimethyl sulfoxide (DMSO) via catheter, retained 15 minutes ${r(1)}.</li>
</ul>
<h4>Step 4 — procedures</h4>
<ul><li>Cystoscopy with hydrodistention; resection of Hunner ulcer; S3 sacral nerve stimulation ${r(1)}.</li></ul>
<h4>Step 5 — major surgery</h4>
<ul><li>Partial cystectomy, augmentation, neobladder or urinary diversion only for intolerable pain refractory to everything; outcome unpredictable — pain may persist ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("amitriptyline"), "First-line oral option " + r(1)],
["Hydroxyzine 25 mg (NEML)", "Antihistamine; flares with allergy " + r(1)],
["Cimetidine", "H2 blocker — not on NEML " + r(1)],
["Pentosan polysulfate", "Urothelial GAG analogue; eye monitoring " + r(1)],
[dr("ibuprofen") + " / NSAIDs", "Pain " + r(1)],
["Intravesical pentosan + heparin + lidocaine; DMSO", "Refractory symptoms — specialist " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Men:</b> distinguish from chronic prostatitis/prostatodynia ${r(1)}.</li>
<li><b>Women with cyclical flares:</b> symptoms may worsen at ovulation and menstruation ${r(1)}.</li>
<li><b>Older smokers with haematuria:</b> cystoscopy to exclude bladder cancer ${r(1)} ${LB.exp("OLDER PATIENT CYSTOSCOPY THRESHOLD")}.</li>
<li><b>Pregnancy:</b> drug choice limited — specialist advice ${LB.exp("IC IN PREGNANCY")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with 6 'UTIs' this year, all cultures negative, pain relieved by voiding", "Stop empirical antibiotics; diagnose IC/BPS; baseline score; step 1 + amitriptyline " + r(1)],
["Cystoscopy shows a red ulcerated area", "Biopsy to exclude cancer; Hunner ulcer can be resected " + r(1)],
["Patient on pentosan for 3 years notices blurred near vision", "Ophthalmology — pentosan maculopathy " + r(1)],
["Physiotherapist starts Kegel exercises and pain worsens", "Stop strengthening; use relaxation/manual therapy " + r(1)],
["Refractory pain, patient asks for cystectomy", "Last resort; warn pain may persist " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Reduced bladder capacity from scarring; chronic pain; sleep loss from nocturia; sexual dysfunction; anxiety and depression ${r(1)} ${LB.exp("IC PSYCHOSOCIAL BURDEN")}.</li>
<li>Most improve with treatment but cure is rare ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Repeat the same symptom score to judge response ${r(1)}.</li>
<li>Allow 2–4 months before judging pentosan ${r(1)}.</li>
<li>Periodic retinal examination on pentosan ${r(1)}.</li>
<li>Urine culture with any acute change ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Bladder pain + frequency/urgency, worse with filling, better with voiding", [F.s("Urinalysis + culture; exclude PID, prostatitis, diverticulitis"), F.a, F.d("Diagnosis clear and uncomplicated?"), F.a, F.b([["Yes", F.s("Baseline score; education, triggers, stress, manual therapy")], ["No / haematuria / ulcer", F.s("Cystoscopy ± biopsy (exclude cancer)")]]), F.a, F.s("Oral: amitriptyline, pentosan, cimetidine, hydroxyzine, NSAID"), F.a, F.e("Instillations → hydrodistention/S3 stimulation → surgery only if refractory")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics without cultures", "Resistance, missed diagnosis", "Culture first " + r(1)],
["Kegel exercises for bladder pain", "Tight pelvic floor gets worse", "Relaxation/manual therapy " + r(1)],
["Not biopsying a Hunner-like lesion", "Bladder cancer missed", "Biopsy " + r(1)],
["Stopping pentosan at 4 weeks", "Takes 2–4 months", "Explain timeline " + r(1)],
["No baseline score", "Cannot judge response", "GUPI / IC index / VAS " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical pain pattern?", "Worse as the bladder fills, relieved by voiding.")}
${qa("Intern/MO", "Two foods that often trigger flares?", "Citrus, chocolate, caffeinated drinks, tomatoes (high potassium), spicy food.")}
${qa("Registrar", "When is cystoscopy needed?", "When the diagnosis is unclear; biopsy any Hunner ulcer to exclude cancer.")}
${qa("Registrar", "Main adverse effect to monitor with pentosan?", "Macular damage — eye history and periodic retinal exams.")}
${qa("Specialist", "Contents of the common rescue instillation?", "Pentosan, heparin and lidocaine (15 mL); or DMSO retained 15 minutes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Interstitial Cystitis. Shenot PJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/voiding-disorders/interstitial-cystitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no interstitial cystitis section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck interstitial cystitis", "<span class='pass'>Read</span>", "Mar 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; amitriptyline, hydroxyzine listed"],
["Dose of amitriptyline, extra differentials, pregnancy", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
