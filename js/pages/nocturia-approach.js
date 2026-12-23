/* Nocturia: approach in adults — NEW (batch N-235, 22 Dec 2026). Related: bph-adult, urinary-incontinence-adult, polyuria-thirst, osa-adult, hf-adult, diabetes-insipidus, uti-adult, falls-older-adults, prostate-cancer-adult, insomnia-adult. Sources (search summaries): Hashim H, et al. ICS report on the terminology for nocturia and nocturnal lower urinary tract function (Neurourol Urodyn 2019; ICS download; Bristol research portal): nocturia = waking to pass urine during main sleep period, first void preceded by sleep, QoL impact not in definition; nocturnal polyuria quantified by 3-day bladder diary; review (PMC5209574/PMC6583713): NPI = nocturnal/24-h voided volume, age &gt; 65 NPI &gt; 0.33, age &gt; 20 NPI &gt; 0.2; no optimal general-population definition; some studies use ≥ 0.33 for all ages; age- and sex-specific cut-offs proposed (PubMed 30070389). Cause lists, global polyuria cut-off, assessment, treatments, desmopressin dosing and sodium monitoring recalled (not returned by search), marked. Calculator: noctcalc. */
registerPage({
id: "nocturia-approach",
title: "Nocturia: approach in adults",
subtitle: "Nocturia means waking to pass urine during the main sleep period, with each void preceded and followed by sleep (ICS 2019). Two or more voids a night is usually bothersome. It is common in older adults and associated with falls, poor sleep and mortality. Mechanisms (use a 3-day frequency–volume chart / bladder diary): Nocturnal polyuria (the commonest in older adults): the nocturnal polyuria index (NPI, night volume ÷ 24-hour volume) is over 0.33 in those over 65 (over 0.20 in younger adults). Causes include evening fluid, alcohol or caffeine, heart failure, peripheral oedema (fluid redistributed when lying), obstructive sleep apnoea, CKD, poorly controlled diabetes, late diuretic dosing, and age-related loss of nocturnal ADH; Global polyuria: over 40 mL/kg per 24 hours. Causes include diabetes mellitus, diabetes insipidus, primary polydipsia, hypercalcaemia, and diuretics; Reduced bladder capacity: overactive bladder, BPH or bladder outlet obstruction, incomplete emptying, UTI, bladder cancer or stones, prostatitis, interstitial cystitis; Sleep disorders: insomnia, OSA, pain, depression; Often mixed; Assessment: history and drug review, examination (oedema, prostate, bladder, neurological), urinalysis, glucose or HbA1c, creatinine, calcium, sodium, PSA (men, after counselling), post-void residual, STOP-BANG. Treatment by cause: Behavioural: limit evening fluid, caffeine and alcohol, take diuretics in the morning, elevate legs or wear compression stockings in the evening for oedema, sleep hygiene; Treat OSA, heart failure, diabetes; OAB: antimuscarinic or mirabegron. BPH: α-blocker ± 5-ARI; Nocturnal polyuria: low-dose desmopressin (25 µg women, 50 µg men sublingual) only after excluding contraindications. Monitor sodium at baseline, day 3–7, 1 month and periodically; avoid if sodium is low, in heart failure, or with polydipsia. Hyponatraemia risk is highest in those over 65;",
age: "Adults (older adults especially)", specs: ["uro","medicine"],
keywords: ["nocturia","nocturnal polyuria","nocturnal polyuria index 0.33","frequency volume chart","bladder diary","global polyuria 40 mL/kg","nocturia older adults falls","desmopressin nocturia hyponatraemia","OSA nocturia","BPH nocturia","overactive bladder nocturia","ICS nocturia definition"],
related: ["bph-adult","urinary-incontinence-adult","polyuria-thirst","osa-adult","hf-adult","diabetes-insipidus","uti-adult","falls-older-adults","prostate-cancer-adult","insomnia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nocturia (waking to void at night) → 3-day bladder diary: NPI &gt; 0.33 (&gt; 65 y) = nocturnal polyuria (fluids, oedema, OSA, HF); 24-h volume &gt; 40 mL/kg = global polyuria (diabetes, DI, calcium); small voids = bladder (OAB, BPH); treat cause; desmopressin only with sodium monitoring.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Diary</h4><p>3 days.</p></div>
<div><h4>NPI</h4><p>&gt; 0.33.</p></div>
<div><h4>Global</h4><p>&gt; 40 mL/kg.</p></div>
<div><h4>Bladder</h4><p>OAB, BPH.</p></div>
<div><h4>Sleep</h4><p>OSA.</p></div>
<div><h4>Desmopressin</h4><p>Check Na.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Evening butter tea and ara (alcohol) intake contribute to nocturia; ask about these and advise reducing evening fluids — nocturia also raises fall risk on dark stairs, so suggest a night light ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A symptom with multiple mechanisms ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Excess nocturnal urine production, reduced bladder capacity, or sleep disturbance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NPI cut-offs by age.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Night voiding, daytime tiredness, falls.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nocturnal polyuria, global polyuria, OAB, BPH, OSA, insomnia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bladder diary, urinalysis, glucose, creatinine, calcium, sodium.</li><li>PVR, PSA (counselled), sleep assessment.</li></ul>
` },

{ id: "staging", title: "Bladder diary tool", html: `
<p>Enter diary volumes and weight: the tool identifies the mechanism.</p>
<div class="calc" data-calc="noctcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat mechanism.${r(1)}</li><li>Behavioural measures first.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("desmopressin")} (sodium monitoring); ${dr("tamsulosin")}; mirabegron (plain text); ${dr("furosemide")} timing review.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: desmopressin hyponatraemia risk.</li><li>Heart failure: optimise therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["NPI 0.45, ankle oedema", "Afternoon leg elevation, stockings, assess HF"],["24-h volume 3.8 L, 60 kg", "Global polyuria — glucose, calcium, DI work-up"],["Small frequent voids, urgency", "OAB treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, sleep loss, hyponatraemia (desmopressin).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat diary after interventions; sodium checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nocturia", [F.s("3-day bladder diary"), F.a, F.d("24-h > 40 mL/kg?"), F.b([["Yes", F.e("Global polyuria work-up")], ["No", F.e("NPI > 0.33 → nocturnal polyuria; else bladder/sleep")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming BPH in all men", "Missed polyuria", "Diary"],["Desmopressin without Na checks", "Hyponatraemia", "Monitor"],["Ignoring OSA", "Persistent nocturia", "STOP-BANG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key tool?", "Bladder diary.")}
${qa("Intern/MO", "NPI cut-off over 65?", "&gt; 0.33.")}
${qa("Specialist", "Desmopressin risk?", "Hyponatraemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hashim H, et al. ICS nocturia terminology (2019) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30070389/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Review: nocturnal polyuria definitions (PMC5209574) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5209574" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Nocturnal polyuria cut-offs (PMC6583713) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6583713/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, NPI, diary", "<span class='warn'>Search summary</span>", "ICS/reviews"],["Causes, treatment, desmopressin monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "noctcalc"]], "qc")}
` }
]
});
